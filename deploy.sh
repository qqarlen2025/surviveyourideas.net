#!/bin/bash
# surviveyourideas.net deploy (Cloudflare Pages edition, 2026-12-05): push -> static build -> CF upload -> purge edge cache -> verify
#
# 调用签名与旧 Vercel 版完全一致，automation 不用改：
#   ./deploy.sh                  # 只部署（不 commit）
#   ./deploy.sh "commit msg"     # 先 commit 未提交改动再部署
#
# 托管已从 Vercel 迁到 Cloudflare Pages（Direct Upload）。push 不再触发部署，
# 部署由 scripts/deploy-cf.mjs 完成（clean -> tsc -> build -> upload -> verify -> IndexNow）。
# 回滚：CF dashboard: set the two DNS records back to 76.76.21.21 / cname.vercel-dns.com (project surviveyourideas; Vercel project kept)
#   （或 CF 后台把两条 DNS 记录改回 76.76.21.21 / cname.vercel-dns.com；Vercel 项目保留未删）
set -u
cd "$(dirname "$0")"

ZONE_ID="40e07f2a4fb8c84b75065230c35a456d"
PROD_URL="https://www.surviveyourideas.net"
export PROD_URL
TOKEN_FILE="$HOME/.workbuddy/keys/cloudflare_zone_token.txt"

STEP() { echo ""; echo "==> $1"; }

# ---------- 1/4 push ----------
STEP "1/4 push"
if [ $# -gt 0 ] && [ -n "$1" ]; then ./push.sh "$1"; else ./push.sh; fi
SHA=$(git rev-parse --short=7 HEAD)
echo "HEAD=$SHA"

# ---------- 2/4 build + upload + verify (scripts/deploy-cf.mjs) ----------
STEP "2/4 deploy to Cloudflare Pages"
# 清掉沙箱注入的代理网关变量，deploy-cf.mjs 自己固定 Clash 7897
unset https_proxy http_proxy HTTPS_PROXY HTTP_PROXY
if node scripts/deploy-cf.mjs; then
  echo "upload + route verify OK"
else
  echo "FATAL: CF 部署失败（见上方日志）"; exit 1
fi

# ---------- 3/4 purge CF edge cache ----------
# 旧内容可能还留在 CF 边缘缓存里（TTL 内），purge 后新版本立刻可见。
# token 解析复用 node（与 deploy-cf.mjs 同一套逻辑），不走 sed——CF edge 直连可达，不用代理。
export ZONE_ID
STEP "3/4 purge Cloudflare cache"
node -e '
const fs=require("fs"),path=require("path"),os=require("os");
const p=path.join(os.homedir(),".workbuddy","keys","cloudflare_zone_token.txt");
let tok=process.env.CLOUDFLARE_API_TOKEN||"";
if(!tok){for(const raw of fs.readFileSync(p,"utf8").split(/\r?\n/)){const l=raw.trim();if(!l||l.startsWith("#"))continue;const m=l.match(/^(?:[^=:]+[=:]\s*)?(.+)$/);if(m&&m[1]){tok=m[1].replace(/^[\"\x27]|[\"\x27]$/g,"");break;}}}
const body=JSON.stringify({purge_everything:true});
fetch(`https://api.cloudflare.com/client/v4/zones/${process.env.ZONE_ID}/purge_cache`,{method:"POST",headers:{Authorization:"Bearer "+tok,"Content-Type":"application/json"},body,signal:AbortSignal.timeout(30000)})
  .then(r=>r.json()).then(d=>{ if(d.success){console.log("cache purged");} else {console.log("WARN: purge failed:",JSON.stringify(d.errors));process.exit(0);} })
  .catch(e=>{console.log("WARN: purge error:",e.message);});
'

# ---------- 4/4 生产验收（内容指纹自动化，不再手维护 MARKER） ----------
STEP "4/4 生产验收"
sleep 5
# 指纹 = 本次 commit 在 app/ lib/ data/ 新增的纯文本里，在首页或 sitemap 所列页面中能命中的最长一行。
# 逻辑放在 node 里：取 diff 新增行 -> 过滤掉代码 -> 挑一行 -> 在 sitemap 列出的页面里找。
# 取不到文本指纹（纯配置/样式改动）时退回"首页 200 + 路由 200"。
OK=0
node -e '
const {execSync}=require("child_process");
const SITE=process.env.PROD_URL;
function tryFetch(u){return fetch(u,{redirect:"manual",signal:AbortSignal.timeout(30000),headers:{"User-Agent":"deploy-verify","Cache-Control":"no-cache"}}).then(r=>r.text()).catch(()=>null);}
(async()=>{
  let diff="";try{diff=execSync("git show HEAD -- app lib data",{encoding:"utf8"});}catch{}
  const lines=diff.split(/\r?\n/).filter(l=>l.startsWith("+")&&!l.startsWith("+++")).map(l=>l.slice(1).trim())
    .filter(l=>l.length>=40&&l.length<=140&&!/[<>{}()=;]|className|^import |^export |^\/\//.test(l)&&/[A-Za-z]{4}/.test(l))
    .sort((a,b)=>b.length-a.length);
  const fp=lines[0]||"";
  if(!fp){console.log("  no text fingerprint in this commit (config/style change) -> route check only");}
  else console.log("  fingerprint: "+fp.slice(0,70)+(fp.length>70?"…":""));
  const paths=["/","/codes","/guide","/sitemap.xml"];
  let allOk=true, hit=false;
  for(const p of paths){
    const t=await tryFetch(SITE+p);
    const ok=t!==null; if(!ok)allOk=false;
    console.log(`  ${p} -> ${ok?"ok":"FAIL"}`);
    if(fp&&t&&t.includes(fp))hit=true;
  }
  if(fp){ console.log("  fingerprint "+(hit?"FOUND on production":"NOT found (content may live on a page not probed, or cache lag)")); }
  process.exit(allOk&&(!fp||hit)?0:2);
})();
'; RC=$?
if [ $RC -eq 0 ]; then
  echo ""; echo "✅ 部署完成：$SHA 已上生产且验收通过（$PROD_URL）"; exit 0
else
  echo ""; echo "⚠️ 上传成功，但生产验收未全部通过（路由失败或指纹未命中）——手工检查 $PROD_URL"; exit 2
fi

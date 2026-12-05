#!/bin/bash
# surviveyourideas.net push: fetch -> rebase -> commit check -> push (直连/代理回退)
cd "$(dirname "$0")"
git fetch origin 2>/dev/null
if [ -n "$(git status --porcelain 2>/dev/null | head -1)" ]; then
  git add -A
  git -c user.name="qqarlen2025" -c user.email="qqarlen2025@163.com" commit -m "${1:-auto update}" >/dev/null 2>&1 || true
fi
LOCAL=$(git rev-parse main)
REMOTE=$(git rev-parse origin/main 2>/dev/null)
if [ "$LOCAL" = "$REMOTE" ]; then echo "no changes to push"; exit 0; fi
git push origin main 2>/dev/null && { echo "pushed OK"; exit 0; }
# 回退: git -c 内联代理（最稳形式——env 导出会被沙箱预设的小写变量压掉，libcurl 优先读小写）
git -c http.proxy=http://127.0.0.1:7897 -c https.proxy=http://127.0.0.1:7897 push origin main \
  && echo "pushed OK (proxy)" || { echo "PUSH FAILED"; exit 1; }

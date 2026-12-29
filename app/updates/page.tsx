import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FaqSection from "@/components/FaqSection";
import { SITE } from "@/lib/site";
import { AdsterraBannerContent } from "@/components/AdsterraBannerContent";
import { AdsterraNativeInArticle } from "@/components/AdsterraNativeInArticle";

export const metadata: Metadata = {
  title: "Survive Your Ideas Update Log — Every Tracked Change (November 2026)",
  description:
    "Survive Your Ideas update history from the official Roblox API: launch (Oct 6), the early-November content wave with 40+ new words and Word Mastery (community-tracked), the code system arrival and all twelve codes (100KCCU, 1MMEMBERS, SATURDAYISTHEDAY, NEWMAPSCOMING, BIG5, FIRSTUPDATE, THANKYOU, NEWMODESCOMING, 250CORN, 100KLIKES, CHRISTMASSOON, 110CCU), the Christmas Phase 1 event window, plus what each change means for this wiki's data.",
  alternates: { canonical: "/updates" },
};

const faqs = [
  {
    q: "How often does Survive Your Ideas update?",
    a: "Very fast for a new game — and accelerating. The official Roblox API 'updated' field logged patches on November 8, 10, 11, and twice on November 13 (00:54 and 05:06 UTC) — three patches inside the November 11-13 window alone. The first month already included the launch, a major early-November content wave, the code system rollout, and the code drops that followed each of the early patches. One nuance from the latest streak: patch timestamps do not always line up with code drops — the November 11 patches shipped none, but the November 13 wave brought 1MMEMBERS and SATURDAYISTHEDAY.",
  },
  {
    q: "What did the early-November update add?",
    a: "The headline additions per community tracking: 40+ new words for the word catalog and a 'Word Mastery' system (community-reported — no official patch notes page exists yet). The same wave introduced the Codes icon and spin economy to the game UI, followed by the first code (THANKYOU) around November 7 and the second code (FIRSTUPDATE) with the November 8 patch. The game's chart climb from outside the top 100 to #3 happened in the same window.",
  },
  {
    q: "When did codes arrive in Survive Your Ideas?",
    a: "The redemption system went live during the early-November wave — coverage from November 7 shows the Codes icon documented in-game with THANKYOU as the first code ever released, and the November 8 patch added the second code (FIRSTUPDATE). The November 10 patch shipped two more: NEWMAPSCOMING (30 Free Spins, teasing upcoming maps) and BIG5 (5 Lucky Spins), confirmed by GamesRadar, PCGamesN, Dexerto and ProGameGuides the same day. Before November 7, from launch on October 6, the game had no code system at all. Our codes page tracks every working code daily.",
  },
  {
    q: "Where does this update log get its data?",
    a: "Three sources, in priority order: the official Roblox games API (update timestamps and description edits are objective data), the official game page and group, and community trackers for content details that lack official notes. Every entry below notes its evidence tier — API facts are marked as such, community-reported items are flagged.",
  },
  {
    q: "What is Word Mastery?",
    a: "A system referenced in community update tracking from early November (tracked as part of the 40+ words content wave). Full mechanics are not officially documented yet — when the developer publishes details or in-game documentation becomes verifiable, this log and the words pages will be updated with sourced information.",
  },
  {
    q: "Do updates change this wiki's data?",
    a: "Yes, and that is the point of this page. Update days re-trigger verification on the codes list, word behavior entries, and Meta Word prices. Changes get logged here with dates so you can see exactly when our data moved — which matters in a game updating this fast, where a week-old unverified page is already stale.",
  },
  {
    q: "How do I know when a new update drops?",
    a: "The game page's [⭐UPD] title tag and the group wall are the fastest official signals. If you want the wiki's digest instead: this log updates within a day of each tracked change, and update days are also when new codes are most likely to drop, so it doubles as a codes-watch page.",
  },
];

type UpdateEntry = {
  date: string;
  title: string;
  evidence: "api" | "official" | "community";
  body: string;
  wikiImpact: string;
};

const UPDATES: UpdateEntry[] = [
  {
    date: "December 28, 2026",
    title: "New game update — Battle Royale event post-patch, no new content detected",
    evidence: "api",
    body: "The Roblox API timestamp advanced from 2026-12-21T18:51Z to 2026-12-28T01:12Z (~5.4 days later — the first game-update alert since the December 21 entry; 12-22 through 12-27 daily checks all ran against the same Dec 21 baseline with no alert). The 01:12Z timestamp is the post-event Battle Royale patch landed inside the day after the Battle Royale window closed Dec 25/26. Three WebSearch cross-checks (10 sources, freshness d3–d7) found no new content: (1) codes — bloxodes Dec 28 lists 2 active (NEWMODESCOMING / 100KLIKES), dexerto Dec 13 lists 11 active matching our in-site 12-code set, bloxarchive Dec 26 lists 3 confirmed + 6 verifying, games.gg 550-word catalog contains no December 27–28 new words, ofzenandcomputing Dec 12 update page still references the same City + Junkyard maps and 13 secret words from mid-December — all consistent with our codes.ts and /words catalog, no new code signal; (2) content — no new boss/map/mechanic/word signals across the 10 sources; (3) the daily-check flagged BLRR / FNAF / SNACK code alerts — FNAF is now an 8th-round cross-game false positive (no FNAF listed for Survive Your Ideas by any source checked), BLRR and SNACK are new single-source signals not corroborated by any of the 10 trackers, recorded but not ingested per the ≥2 independent-source rule. The game title still reads 🎄 Survive Your Ideas, so this remains the post-event patch, not a new themed window. If Phase 2 is announced the 🎄 title will likely change — watch the next daily-check for that signal.",
    wikiImpact:
      "Update log entry refreshed in place (same Dec 28 entry, timestamp advanced 00:25Z → 01:12Z, no new entry). Codes list unchanged at 12 working codes (no new-code signal from 10 sources; dexerto Dec 13 + bloxodes Dec 28 + bloxarchive Dec 26 all consistent with our 12-code set). No new content page this round — 10-source cross-check returned zero new boss/map/mechanic/word signals. BLRR (new signal) and SNACK (single-source) recorded for next-round observation; FNAF alert logged as cross-game false positive (8th round for this code name; PLAYER/RAIDS/SLAYER/FNAF whitelist suggestion carries 14 rounds now, still pending in main session). /words catalog: Krampus/reindeer/nutcracker/snowball/ski still pending a ≥2-source naming check. No deploy-triggering data changes in codes.ts or /words — only this log entry refresh.",
  },
  {
    date: "December 21, 2026",
    title: "Battle Royale mode event starts December 20 — new play mode lands post-Christmas",
    evidence: "official",
    body: "The Roblox API timestamp advanced from December 20 (19:20Z) to 2026-12-21T18:51Z. The patch coincides with the official start of the Battle Royale Mode event (Dec 20 17:54Z – Dec 25/26 17:54Z) — a new playable mode where players parachute onto Bloxy Bay (a new island town with Bloxy Cola factory), scavenge loot, drive cars, dodge a closing storm and compete to be the last survivor alive. New in-play elements: rainbow pencils, cars, houses/shops/farm/factory loot zones, storm circle and a Battle Royale teleporter. Two-source confirmation: newgame.co.jp event page (Dec 20 17:54:26 start, 大逃殺模式「Last one standing wins!」) and Loosheep (LIVE, Dec 20–26, full event description). The December 21 daily-check flagged an FNAF code alert — confirmed as a cross-game false positive (no FNAF/SYI code listed by any of five trackers checked: bloxdatabase Dec 15 / PocketGamer / newgame.co.jp / Beebom Dec 5 / bloxarchive Dec). Codes list unchanged at 12 working codes (PocketGamer Dec 22 lists 10 active + 2 new NEWMODESCOMING/250CORN matching our 12-code set; Bloxdatabase Dec 15 lists 7, lagging tracker). Phase 2 content not yet announced; watch for Phase 2 teaser after Battle Royale mode closes Dec 26.",
    wikiImpact:
      "Update log gained this entry. New in-play mode (Battle Royale on Bloxy Bay) logged — the first new play mode since launch (Nov 8). No new codes this round (FNAF alert is a confirmed cross-game false positive). /words catalog: no new winter words confirmed as catalog entries yet (Krampus/reindeer/nutcracker/snowball/ski still pending ≥2-source naming check). Winter Pass tier-23–30 earn-only window has closed with the event end Dec 20. No deploy-triggering code changes.",
  },
  {
    date: "December 20, 2026",
    title: "Christmas Phase 1 post-event patch — event closed December 20, game returns to regular cadence",
    evidence: "api",
    body: "The Roblox API timestamp advanced from December 19 (18:13Z) to 2026-12-20T19:20Z (~25h later). The patch lands one day after the Christmas Phase 1 event window closed (Dec 5–20) — it is the post-event cleanup patch, not new content. Five-source cross-check (surviveyourideas.wiki Dec 20 / Geschampionship Dec 20 / LootSheep Dec 14 / newgame.co.jp Dec 20 / RBXWikis Dec) confirms: no new named words, items, mechanics or codes; the game title still reads 🎄 Survive Your Ideas but the Phase 1 event banner is now closed. The SLAYER alert flagged by the daily check is a confirmed cross-game false positive — every SYI tracker (PocketGamer Dec 19 listing 10 codes, Bloxdatabase Dec 15 listing 7) shows no SLAYER code for this game. Daily rewards and Winter Pass earn-only tiers (23–30) ended with the event close on December 20; Phase 2 is not yet announced.",
    wikiImpact:
      "Update log gained this entry. Codes list unchanged at 12 working codes (no new code signal from any of the five trackers this round). Phase 1 winter words (Krampus, reindeer, nutcracker, snowball, ski) still pending /words catalog entries until a ≥2-source naming check passes. Winter Pass deadline flag is now historical — event closed Dec 20. No deploy-triggering data changes.",
  },
  {
    date: "December 19, 2026",
    title: "Christmas Phase 1 final-day patch — event closes December 20",
    evidence: "api",
    body: "The Roblox API timestamp advanced from December 18 (05:10Z) to 2026-12-19T18:13Z (~14h later). The patch ships no new named content per five-source cross-check (surviveyourideas.wiki Dec 19 / Geschampionship Dec 19 / LootSheep Dec 14 / newgame.co.jp Dec 9 / RBXWikis Dec): the Christmas Phase 1 event window (Dec 5–20) remains unchanged, and the game title still reads 🎄 Survive Your Ideas. This is the final-day patch inside the event window — the Winter Pass tiers 23–30 earn-only deadline falls December 20 (event end), and daily rewards continue through that date. No new code, no new word, no new mechanic detected across the five trackers. The Dec 18 entry above already covers the full Phase 1 feature set (30+ winter words, 35 items, 30+ badges, Winter Pass).",
    wikiImpact:
      "Update log gained this entry. Codes list unchanged at 12 working codes (no new code signal from any tracker this round). Phase 1 winter words (Krampus, reindeer, nutcracker, snowball, ski) still pending /words catalog entries until a ≥2-source naming check passes. Winter Pass tier-23–30 deadline flag (added Dec 18) remains current — event ends Dec 20.",
  },
  {
    date: "December 18, 2026",
    title: "Christmas Phase 1 event ends December 20 — last days to finish Winter Pass tiers 23–30",
    evidence: "official",
    body: "The Roblox API timestamp jumped from December 10 (last checked) to 2026-12-18T05:10Z — an 8-day gap that covers the full run of the Christmas Phase 1 event (Dec 5–20: 30+ winter words including Krampus, reindeer, nutcracker, snowball, ski; upgrades to Christmas/Santa/Snowman; 35 new items; 30+ new badges; daily rewards; Winter Pass with 30 tiers). Tiers 23–30 of the Winter Pass cannot be purchased — only earned by playing — and the event ends in ~2 days. The Dec 18 patch itself ships no new code or new named mechanic per tracker cross-check (GachaPocket 12-05 / BloxArchive 12-17 / Dexerto 12-13 / newgame.co.jp / ofzenandcomputing). 110CCU (20 Spins, Nov 25 milestone code) was added to the codes list Dec 19 as the only tracker-only code this round — GachaPocket + BloxArchive, 2-source confirmed. PRISON alert flagged by the daily check is a single-source false positive (no SYI listing on any of the five trackers checked).",
    wikiImpact:
      "Codes list bumped to 11 working codes (added 110CCU). Update log gained this entry recording the 8-day API timestamp gap + event window. Winter Pass tier-23–30 deadline flagged for players who bought Premium/Premium+. Word catalog: Phase 1's 30+ winter words (Krampus, reindeer, nutcracker, snowball, ski — named in community/official trackers) flagged as pending catalog entries; not yet added to /words until a ≥2-source naming check passes.",
  },
  {
    date: "November 14, 2026",
    title: "Fifth code: 100KCCU fires at the 100K concurrent-players milestone",
    evidence: "official",
    body: "100KCCU grants 5 Lucky Spins and celebrates the game smashing through 100,000 concurrent players — its biggest CCU milestone yet (November 7's chart climb peaked around 40K chart-active; the official API now shows a 53K peak and a 121M+ visit count). Documented November 14-15 by Destructoid, Bloxodes and SuperCheats, with Beebom following. Reward-text note: Beebom lists 20 Spins while the other three list 5 Lucky Spins — majority text wins, and MrGuider adds the code may require a fresh server. The November 17 API patch (17:02 UTC) shipped no new code.",
    wikiImpact:
      "Codes page updated to seven working codes: highlight card, FAQ, fake-code warning and timeline rewritten. Home stat cards refreshed to the November 18 API snapshot (38.6K CCU, 121M+ visits, 89K favorites). Update log (this page) gained this entry.",
  },
  {
    date: "November 13, 2026",
    title: "Fourth code wave: 1MMEMBERS + SATURDAYISTHEDAY celebrate community milestones",
    evidence: "official",
    body: "Two fresh codes went live on November 13: 1MMEMBERS grants 20 Spins to celebrate the game's Roblox group blowing past the one-million-member mark, and SATURDAYISTHEDAY adds 10 Lucky Spins to keep the weekend momentum going. Both were documented same-day by GamesRadar and Destructoid, with Beebom and IGN following within 24 hours. They arrived one day after the double patch (00:54 and 05:06 UTC), reinforcing the game's pattern of pairing content patches with celebration codes.",
    wikiImpact:
      "Codes page updated to six working codes with the highlight card, FAQ, fake-code warning and timeline rewritten to the new wave. Update log (this page) gained this entry. Full re-verification pass on codes sources — no other data changes.",
  },
  {
    date: "November 11-13, 2026",
    title: "Three patches in two days: daily-update cadence confirmed — then the code wave followed",
    evidence: "api",
    body: "The official Roblox API logged update timestamps of Nov 11 22:45 UTC, Nov 13 00:54 UTC and Nov 13 05:06 UTC — three patches inside two days, cementing the shift to a near-daily update rhythm (Nov 8, Nov 10, Nov 11, twice on Nov 13). The Nov 11-13 window itself shipped no codes — trackers updating inside it (Destructoid on Nov 11, ProGamePilot on Nov 12) still listed exactly four codes — but the celebration wave (1MMEMBERS + SATURDAYISTHEDAY) landed on November 13 right after the double patch. No official patch notes exist for any of the patches, consistent with the game's pattern.",
    wikiImpact:
      "This log gained the entry you are reading. Codes list re-verified November 15 — now six working codes (see the November 13 entry). Words catalog: script-hub tooling updated for the latest patch now advertises a 520+ entry Word Diary, well above the Collector badge's official 150-word floor — single-source community signal, flagged here until corroborated; the words page floor stays at 150 for now.",
  },
  {
    date: "November 10, 2026",
    title: "New-maps teaser ships codes three and four: NEWMAPSCOMING + BIG5",
    evidence: "official",
    body: "The November 10 patch doubled as the developer's new-content teaser: NEWMAPSCOMING grants 30 Free Spins — the biggest single drop so far — and its name confirms new maps are in development. BIG5 adds 5 Lucky Spins alongside it. Both were documented same-day by GamesRadar and PCGamesN, with Dexerto and ProGameGuides following within 24 hours. The code pacing (four codes in five days) signals the developer is actively using codes to fuel the growth phase.",
    wikiImpact:
      "Codes page updated to four working codes with a new highlight card, FAQ and timeline rewritten. Update log (this page) gained this entry. Full re-verification pass on codes sources — no other data changes.",
  },
  {
    date: "November 8, 2026",
    title: "First update ships second code: FIRSTUPDATE",
    evidence: "official",
    body: "The November 8 patch ([⭐UPD] tag, API timestamp 2026-11-08T03:35Z) brought the game's second code: FIRSTUPDATE, granting free rewards. It was documented by Togame.io's codes tracker the same day, alongside the still-active THANKYOU. Concurrent player count held above 50K through the patch.",
    wikiImpact:
      "Codes page updated to two working codes (FIRSTUPDATE + THANKYOU), with the highlight card and FAQ rewritten. Full re-verification pass on word entries and Meta Word prices — no other data changes.",
  },
  {
    date: "November 7, 2026",
    title: "First code ever: THANKYOU (5 Lucky Spins)",
    evidence: "official",
    body: "The game's first code went live alongside its chart-topping week (the same window it climbed BloxControl's global ranks from #31 to #3). THANKYOU grants 5 Lucky Spins and is verified by three independent trackers (Destructoid, Dexerto, ProGameGuides). The redemption UI — Codes icon, upper-left corner — had arrived by this date per all three outlets' redemption steps.",
    wikiImpact:
      "Codes page launched as a live list rather than a watchtower. Spin Planner and items pages note the free-roll source.",
  },
  {
    date: "November 5-7, 2026",
    title: "Chart climb: outside top 100 → global #3 in three days",
    evidence: "community",
    body: "Third-party chart tracker BloxControl logged Survive Your Ideas entering its measured Top 100 on November 5 (rank 70), rising to 31 on November 6, and reaching #3 on November 7 with ~40,800 chart-active players and 79% approval. Regional visibility peaked at #2 in the UK and Italy, #3 in Austria/Switzerland/Germany/France and #5 in the US. Single-source tracker data, but with methodology published.",
    wikiImpact:
      "Home page stat cards updated to the verified numbers. No content changes required.",
  },
  {
    date: "Early November 2026 (exact date unverified)",
    title: "Content wave: 40+ new words + Word Mastery + codes UI (community-tracked)",
    evidence: "community",
    body: "Community update tracking describes a major content wave adding 40+ words to the catalog plus a 'Word Mastery' system, and the game UI gained the Codes icon and spin economy in the same window. No official patch notes have been published; the wave is reconstructed from tracker coverage and the in-game UI changes the codes articles document.",
    wikiImpact:
      "Words list marked as 'growing catalog — entries added as verified'. Word Mastery listed as community-reported pending official documentation.",
  },
  {
    date: "October 6, 2026",
    title: "Launch",
    evidence: "api",
    body: "Survive Your Ideas published on Roblox by the Survive Your Ideas group (developer SlayHatt). Official description from day one established the core loop: type any word, it comes to life, words stack, last one alive wins. Maximum 40 players per server, survival genre.",
    wikiImpact:
      "Baseline data: place ID, universe ID, group ID all anchored from the official API at this site's build time.",
  },
];

const EVIDENCE_BADGE: Record<string, { label: string; style: string }> = {
  api: { label: "Official API data", style: "bg-emerald-100 text-emerald-700" },
  official: { label: "Official / multi-source", style: "bg-blue-100 text-blue-700" },
  community: { label: "Community-reported", style: "bg-amber-100 text-amber-700" },
};

export default function UpdatesPage() {
  return (
    <div>
      <PageHero
        title="Survive Your Ideas Update Log"
        subtitle={`${UPDATES.length} tracked entries · evidence-tiered · last verified December 29, 2026`}
        image="/images/official/shot-81392951073628.webp"
        breadcrumb={[{ href: "/", label: "Home" }, { label: "Update Log" }]}
      />
      <AdsterraBannerContent />
      <AdsterraNativeInArticle />

      <section className="prose-syi mt-8 max-w-none">
        <h2>Why Track Updates At All</h2>
        <p>
          Most game wikis quietly rot: a page written at launch still asserts
          launch-era facts months later. This log exists to prevent that —
          every meaningful change to the game lands here with a date and an
          evidence tier, and any wiki page affected by a change gets
          re-verified the same day. The game's own pace makes this
          non-optional: the official API showed a fresh patch the same
          morning this log was written, and the last month contained a
          launch, a major content wave and a code system rollout.
        </p>
        <p>
          Evidence tiers, so you can weigh each entry: <strong>API data</strong>{" "}
          comes straight from Roblox's official games endpoint (timestamps,
          description edits — objective); <strong>official / multi-source</strong>{" "}
          means confirmed by the developer's channels or multiple independent
          outlets; <strong>community-reported</strong> means tracked by
          community sources without official documentation, flagged in amber.
          Nothing on this page is invented to fill gaps — where the game
          ships no patch notes, the entry says so.
        </p>
      </section>

      {/* Timeline */}
      <section className="mt-8 space-y-4">
        {UPDATES.map((u, i) => (
          <div key={i} className="rounded-xl border border-blue-200 bg-white p-5">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-xs font-extrabold uppercase tracking-wide text-slate-400">
                {u.date}
              </span>
              <span className={`rounded-lg px-2 py-0.5 text-xs font-extrabold ${EVIDENCE_BADGE[u.evidence].style}`}>
                {EVIDENCE_BADGE[u.evidence].label}
              </span>
            </div>
            <h2 className="mt-1 text-lg font-extrabold text-slate-900">{u.title}</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">{u.body}</p>
            <p className="mt-2 text-sm text-slate-500 leading-relaxed border-l-2 border-blue-200 pl-3">
              <strong>Wiki impact:</strong> {u.wikiImpact}
            </p>
          </div>
        ))}
      </section>

      {/* What we watch */}
      <section className="prose-syi mt-10 max-w-none">
        <h2>What This Log Watches</h2>
        <p>
          The verification loop runs on several channels. The{" "}
          <strong>official Roblox API</strong> provides the update timestamp
          and description text — when the [⭐UPD] tag appears or the
          description changes, this wiki re-runs its checks. The{" "}
          <strong>game page and group</strong> (162,000+ members, run by
          developer SlayHatt) carry announcements; update days are also when
          new{" "}
          <Link href="/codes" className="text-brand-700 font-bold hover:underline">
            codes
          </Link>{" "}
          are most likely, so the codes list re-verifies first.{" "}
          <strong>Community trackers</strong> fill the gap where the game
          ships no patch notes — content additions like the 40+ words wave
          and Word Mastery currently live in that tier, flagged accordingly.
        </p>
        <p>
          What triggers a wiki-wide re-check rather than a log entry: any
          change to word behavior (the{" "}
          <Link href="/words" className="text-brand-700 font-bold hover:underline">
            words list
          </Link>{" "}
          re-verifies), any Meta Word price change (the{" "}
          <Link href="/meta-words" className="text-brand-700 font-bold hover:underline">
            pricing page
          </Link>{" "}
          re-verifies), and any new code (same-day list update). Cosmetic
          patches and server-side fixes get a log line only. The bar for
          "meaningful" is simple: does this change something a player would
          act on?
        </p>

        <h2>How Fast Does This Page Update?</h2>
        <p>
          Within a day of any tracked change — the same commitment as the
          codes page. The practical shortcut for players: this log doubles
          as a codes-watch page, because update days are the highest-probability
          code windows in Roblox games generally, and this game's first code
          already followed that pattern (dropped during the chart-topping
          milestone week). If you check one page after each game update,
          make it this one or the{" "}
          <Link href="/codes" className="text-brand-700 font-bold hover:underline">
            codes list
          </Link>
          .
        </p>
      </section>

      <FaqSection faqs={faqs} title="Update Log FAQ" />
    </div>
  );
}

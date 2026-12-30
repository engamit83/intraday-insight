# V0.4 "STRATEGIES" - start here
**FIRST READ v04/RULES.md (one page: the goal, the 17 rules, how to answer) - before every answer, test or report.**
**WHO WORKS ON V0.4 (Amit 28 Dec 12:26): the HQ chat "nazdaq" does ALL V0.4 work (and is also HQ for now). The separate V0.4 chat does NOT work on V0.4.**
**THE RULES = the 'S1 FINAL' block at the top of v04/STRATEGIES.md (Amit 12:24).**
 (owner Amit, created by HQ 28 Dec 2026 00:34 IST)
New V0.4 chat: Amit types `read v04/START-HERE.md in engamit83/intraday-insight`. Read this file fully, then CLAUDE.md (rules 0, 0c, 0f, 0i, 0q, 0z1, 0z2, usage rule 18 Dec, the V0.4 owner lines), then v04/STRATEGIES.md, v04/S1-SOURCE-NOTES.md, v04/LOG.md and hq/mailbox/V04.md (act on OPEN items).

## 1. What V0.4 is
V0.4 "Strategies" tests trading STRATEGIES that Amit brings from outside (videos, podcasts, books), one by one, honestly, on paper.
Each strategy gets an id (S1, S2, ...), a written spec, a past-data check and a live paper test. Amit + Claude work as partners:
Amit brings the strategy and decides; Claude is the market expert + engineer (reads the source, writes exact rules, flags what is unclear, builds, tests, reports).
First strategy = S1: the "09:15 first 30-second candle, stock options" strategy (review video of Rajesh Jain's method), spec in v04/STRATEGIES.md.

## 2. Fixed limits (do not change without Amit)
- PAPER ONLY. Never real orders, never money. Amit's own real-money decision only (CLAUDE.md).
- Indian market (NSE), intraday. Data: Zerodha (Kite Connect) via the existing setup; never open .env / kite-token files; never delete laptop files; laptop code changes only outside 09:00-15:30 IST.
- V0.4 MARKET-HOURS RULE (refined by Claude as lead, Amit 28 Dec 12:58 "u can change the rule for our version - u have to guide it as a market expert, u are the lead"):
  09:00-15:30 NO change to anything live: v04\app (s1-live.mjs, its run/install files, the V04-S1-Live task) and nothing V0/V0.1/V0.2 use.
  Past-test / research programs (v04\tools) and data downloads MAY be changed and run any time - they do not touch live trading.
- V0, V0.1, V0.2 are never changed. V0.4 may READ their data (e.g. V0's recorded stock ticks) - copies only.
- Nothing is taken from other versions blindly (Amit 25 Dec): other versions' rules/findings are information, not rules for V0.4.
- RULE 0z1 applies fully: before any task, write back in 1-3 lines what you understood; anything unclear -> ask Amit first.
- Usage rule (18 Dec): warn Amit before heavy jobs; heavy work in parts, evenings.
- Tell Amit every change (0f); log in v04/LOG.md.
- RULE 0z2: when a step needs Amit's hands, say in ONE line what Claude cannot do + the exact action for him; keep 'WAITING FOR AMIT' items in v04/LOG.md.

## 3. How every strategy is tested (honest testing)
1. Spec + pass mark written in v04/STRATEGIES.md BEFORE any result is seen; assumptions marked as assumptions; every variant counted.
2. Past data first (hint): exactly as live, minute by minute, no future data, real costs (brokerage, STT, exchange, GST, stamp) + spread allowance.
3. Live paper test (decides): live ticks, the strategy runs as its own app, fills at the real bid/ask, full costs.
4. Results: trades, win %, average win/loss, net after costs, losing days, worst day; what was NOT tested.
5. Change a rule only with Amit's OK; a change = new variant id, judged on fresh data.

## 3b. WORKING METHOD (Amit 28 Dec 01:49)
First test every strategy EXACTLY AS GIVEN (baseline). Then study every losing trade (why it lost), fix ONE flaw at a time, check each fix on UNSEEN days
(and live paper) and keep only what holds.
LIVE REVIEW POINTS (Amit 01:53): review S1 live paper at 15 trading days and at 30 trading days (full numbers + flaws + side-by-side fixes); then Amit decides
whether more days are needed before changing rules. Fixes run side by side (shadow) meanwhile; S1 itself unchanged until a review decides; one change at a time -> -> step by step towards 95-100% (Rule 0 direction). Never tune on the same days until it looks perfect (that gives a fake 100%).

## 4. Reports to Amit
Short, simple English: done / result (numbers) / next step + one real example trade. No long tables.

## 5. First steps for S1 (in order; each needs Amit's go where marked)
1. Confirm S1 spec v1 with Amit (v04/STRATEGIES.md).
2. STARTED 28 Dec 01:08 (December, see section 6) - Download 1-minute candles of the ACTIVE stock option contracts (December expiry first - its data is lost at expiry) + the stocks, for the S1 stock list. Zerodha keeps no data for expired options.
3. Run the 1-minute past check of S1 (hint only) -> report.
4. DECIDED (Amit 00:41): a SEPARATE V0.4 recorder for live option ticks 09:14-09:35 (all F&O stocks + ATM CE/PE +/-2 strikes, full depth). Build 30-second candles from them.
5. STARTED Mon 28 Dec (section 7): live paper S1 every market day; daily short report; judge after ~20-30 days against the pass mark.

## 6. CURRENT STATE (HQ, 28 Dec 01:20 IST) - read this before step 1
- LATEST (HQ, 28 Dec 17:0x) - READ THIS FIRST, all labelled (rule 0z3):
- PENDING 30 Dec after 15:30 (AMIT 12:25: exact copy of the expert first, tailor later): (1) buyers/sellers check: if the ATM option's gap is too wide, take the next strike (his WAAREE example), none good -> no trade; the 5% limit is CLAUDE'S number, he gave none; (2) the 4 other podcast differences - question put to Amit 12:2x (podcast version as main, or keep the mix), WAIT for his words. Keep the old rules running in the report for comparison. Live code only after 15:30, backup + undo.
- FULL-DAY OPTION TICKS (Amit 29 Dec 17:19), from 30 Dec: v04\app\day-recorder.mjs, started by run-s1-live.bat next to S1, own process, record only. Files in v04\data\live\DAY: ticks-DAY.csv.gz (S1, 09:00-09:40) + opt-ticks-DAY-HH.csv.gz (09:39:50-15:30, one per hour, same columns; drop the ~10 s overlap by token+ex_ts+vol) + contracts-DAY.csv + day-recorder-DAY.log. ~0.9 GB a day (estimate). Zerodha sends about 1 update a second per instrument, not every exchange trade. Not covered: strikes far from the price, index options, other expiries. Stops itself below 10 GB free. Undo: run-s1-live-before-dayrec.bat. Daily check: log says Connected / DONE, disk free.
  * AMIT 12:24: S1 FINAL rules are the ONLY rules (STRATEGIES.md top block). Keep it simple, no variants unless Amit asks. Live paper daily; 15-day review 19 Jan, 30-day review.
  * Past test DONE (hint, 1-min, 19 days 25 Nov-21 Dec): 89 trades, 58% wins, NET +20,589 at 0.5% slippage / -1,972 at 1%; losing days 10/19; worst day -7,537.
  * AMIT 16:46: LOSS GROUPS agreed - before entry: loser list / stop > 20% / candle vs list; after entry: false break / small rise then fell / gave back profit.
    Every live losing trade tagged daily; at the review Amit + Claude both suggest fixes; a rule is made only then, by Amit.
  * AMIT 16:58: live S1 unchanged (all trades); report ALSO shows the Rs 1 lakh capital version (biggest movers first, skip trade > Rs 40k, stop at Rs 1 lakh). Past: avg Rs 1.13 lakh/day, max 2.19 lakh.
  * AMIT 17:00: "make sure we dnt ruin other things" -> report extras are REPORT-ONLY in function angles() (try/catch; trades CSV written before the report). Laptop s1-live.mjs md5 fa187696; backups s1-live-before-final / -before-angles / -before-1lakh.mjs.
  * AMIT 17:01: "write all this things so u dnt miss or assume anything - never divert from the goal and rules".
  * CLAUDE SUGGESTIONS - NOT DECIDED (for the 15-day review): fixes per loss group (STRATEGIES.md FIX IDEAS + LOSER GROUPS), capital ~Rs 2.5-3 lakh at 1 lot, lot-size check from live depth.
  * 29 Dec 15:4x: report-only change installed (AMIT 10:33/10:37/10:43): MAIN and BACKGROUND parts separately, one group per losing trade (F price gap, A, C, D, E), per-trade reason numbers, count of gap > 3% / > 5%.
    Trading class S1Engine unchanged (diff = none). Backup s1-live-before-bggroups.mjs (= md5 fa187696), undo = copy it back. Phone/Lovable login works for this recorder (29 Dec).
  * AMIT 29 Dec 15:48: early time exit test (09:20) runs daily in the report as a background test; update v04/results/live/GROUPS.md + WHATIF.md every day with the report. AMIT 16:42: 4 more fixes run daily as SEPARATE tests from 30 Dec (GAP5, SIDE, BE5, CAP10; rules + pass marks in STRATEGIES.md). Undo = s1-live-before-4fixes.mjs.
  * AMIT 29 Dec 17:00: ONE DETAILED REPORT PER RULE -> v04/results/live/RULE-REPORTS.md. DAILY JOB with the 09:46 report: stage s1-report + s1-tests CSV, add the day's row + example + dated Claude thought to every rule, update WHATIF.md + GROUPS.md, copy the CSV to v04/results/live, record anything Amit says under AMIT'S THOUGHT. Full reports to Amit at 15 counted days (19 Jan) and 30 (10 Feb).
  * Open checks: tomorrow 09:46 report = first real run of the new report lines (check it first); 17:30 today: Jan download + last-candle download + final-week past days.
  * Amit's part (rule 0z2): Zerodha login every market day before 09:15; laptop on from 08:50.
- LATEST (HQ, 28 Dec 11:00): December download DONE 04:02 (218 stocks, 0 errors). Past test (v04\tools\s1-past.bat) NOT run yet - laptop was locked /
  computer access lapsed -> run it first (needs Amit to unlock the laptop). Live day 1 (Mon 28 Dec): task started 08:50 but NO Zerodha login by 09:20 -> no data.
  Pending ideas for Amit: daily 08:40 login reminder (if no login, one line + link); Jan + Feb downloads after his next login.
  The lines below about the download "running" are history.
- Step 2 STARTED by HQ (one-time exception, Amit 00:46): December contracts (expiry Tue 29 Dec) downloading on the laptop since 01:08,
  ALL 218 F&O stocks (not top 20), ATM +/-3 strikes CE+PE, 1-min candles + OI for 09:14-09:40, and the stocks' day + 09:14-09:40 minute candles,
  ~3 months back. Folder: D:\intraday\intraday-insight\v04\data\s1\2026-12-29\ (progress.log, manifest.json, ranking.csv, stocks\, options\).
  Tool: v04\tools\s1-download.bat (double-click; skips files already saved, safe to re-run; --expiry=YYYY-MM-DD for Jan/Feb). HQ checks it ~02:40.
- Step 4 DECIDED (Amit 00:41): a SEPARATE V0.4 recorder (V0 feed untouched). Not built yet; first check the Kite WebSocket connection limit.
- FINDINGS tonight: (1) at night Zerodha quote volume = 0, so the "top 20 by option volume" list (A2) cannot be made at night -> all stocks downloaded;
  (2) many stock options are illiquid (e.g. 360ONE: flat candles, 0 volume most minutes). So A2 must be RE-DEFINED with Amit: choose the S1 stocks from
  the downloaded data itself (real option volume at 09:15-09:16 on EARLIER days only - no look-ahead).
- ZERODHA LOGIN that works from Amit's phone: run D:\intraday\live-feed\kite-login.bat on the laptop (it waits 10 min); Amit logs in with
  https://kite.zerodha.com/connect/login?v=3&api_key=cvowbuc7chh6ajz2 ; the phone then shows "cannot reach 127.0.0.1" - Amit pastes that address in
  the chat and Claude opens it in the laptop's built-in browser -> "Login done". (Login lasts until ~6 AM next day.)
- DECIDED WITH AMIT 28 Dec 01:26-02:03 (details in v04/STRATEGIES.md): podcast stock picking (top gainers/losers) = main candidate; from live day 1:
  skip slow stocks (Concor anchor, cut-off set on past data), skip illiquid options (nearest liquid strike), no entry before 09:15:30, stock options only;
  P4 gap filter tested with + without; fixes F1 spread (live only) + F2 stop-size (past + live) side by side; reviews at 15 + 30 live days; working method 3b.
- STILL OPEN - ASK AMIT FIRST (rule 0z1): (1) stock picking: podcast / busiest options / both; (2) how many a day (HQ: top 5 gainers + 5 losers);
  (3) also test the full podcast version next to S1?; (4) confirm the P4 definition; (5) pass mark; (6) OK on spec v1 as now written.
  Then: Jan + Feb downloads (next login), the 1-min past check, the separate recorder (check WebSocket limit first).
- WAITING FOR AMIT: laptop on until the December download finishes (~02:30).

## 7. LIVE S1 PAPER TRADING - RUNNING FROM MON 28 DEC 2026 (built + installed by HQ 02:08-02:20, Amit 02:08 "build it now ... daily from tomorrow")
- Program v04\app\s1-live.mjs (PAPER / RECORD ONLY, no orders). Windows task "V04-S1-Live" Mon-Fri 08:50 (hidden). Undo = v04\app\uninstall-v04-live.bat.
- It waits for TODAY's Zerodha login (kite-login.bat or phone login; same token file as V0, read by the program only), own websocket (V0 feed untouched;
  Zerodha allows 3 connections x 3000 instruments per key). Expiry = A3 (28 Dec -> 26 Jan 2027 contracts). ~217 F&O stocks + ATM +/-2 CE/PE (~2,400 instruments),
  re-centred on the live price at 09:15:20. Records every tick (all fields incl. 5-level depth) 09:10-09:40 -> v04\data\live\DAY\ticks-DAY.csv.gz.
- S1 engine on the same ticks, exact 30-s version: stock first candle 09:15:00-09:15:30, colour -> CE/PE, nearest strike (or next liquid of the 3 nearest, rule b),
  entry 09:15:30-09:16:00 above the option first-candle high at the ASK, stop first-candle low / target +10% / 09:30, sells at the BID, 1 lot, full 2026 costs (STT 0.15%).
  It simulates S1 on ALL stocks (independent 1-lot trades), then applies the selection with data known at 09:15:30 -> s1-all-DAY.csv + s1-report-DAY.txt:
  BASE (PROVISIONAL until Amit confirms section 6) = podcast top 5 gainers + top 5 losers, slow cut 1.5% avg 10-day range; variants: +P4, +F1 (spread <= 2%),
  +F2 (stop <= target), top 1+1 / 3+3, no slow filter, all stocks.
- Tested 28 Dec 02:15: connection test OK (2,383 instruments, snapshot ticks parsed + recorded); engine selftest OK (entry at ask, target/stop at bid, no entry after 09:16).
- Known limits: strikes added at 09:15:20 (big gaps) may miss part of their first candle (counted in the report); laptop must be on at 08:50; no login by 09:20 = no day.
- Daily: the V0.4 chat (or HQ until it is opened) reads s1-report-DAY.txt after 09:45 and reports to Amit; reviews at 15 + 30 live days (3b).

- UPDATED 28 Dec 15:40 to S1 FINAL: report BASE = S1 FINAL (Concor ruler for slow, P4 = open inside yesterday's LAST candle -> skip, top 5+5) + 'all qualifying stocks' line;
  other variants removed from the report (keep it simple). Laptop backup v04\app\s1-live-before-final.mjs (undo = copy it back over s1-live.mjs).

## 7b. DATA RULE (Claude decided as lead, Amit 28 Dec 14:06 "u decide ... because of this our trades shd not be lost")
- Each monthly contract is downloaded BEFORE its expiry (Zerodha deletes expired option data): s1-download.mjs --expiry=... (Jan 2027 = 2027-01-25, started 28 Dec 14:1x).
- Any market day the live recorder missed (no login / laptop off) -> that evening download that day's 1-minute option + stock candles (as far as Zerodha still has them) and log it.
- Amit is only told what was done (he does not need to decide downloads).

## 8. PAST-DATA TEST (built by HQ 28 Dec 02:4x, Amit 02:37) - HINT ONLY
- v04\tools\s1-past.mjs / s1-past.bat (no network, no orders): S1 on the downloaded 1-minute candles, same rules mapped to 1 minute (entry only in the 09:16 candle,
  stop first if stop+target in one minute, entry minute = stop only), slippage 0.5% and 1% each side + full costs; BASE + F2 + top 1/3/10 + no-slow + all + RANK CUT-OFF table.
- Days: only where the contract is the CURRENT month (Dec contract: 25 Nov - 21 Dec = 19 days); final-week days separate. P4 not testable yet (needs 15:29 candles), F1 live only.
- Checked: selftest OK; real-data check on DLF (19 days, 8 trades) runs correctly. Full run after the December download finishes.

# V0.4 "Strategies" - log (one line per action: date time | what | why | undo)
- 2026-12-28 00:3x | V0.4 created by HQ (Amit: "we make this as v0.4 - name as strategies"). Files: START-HERE.md, STRATEGIES.md (S1 spec v1 draft), S1-SOURCE-NOTES.md (copy of hq/ideas/IDEA-01), this log; mailbox hq/mailbox/V04.md. Nothing built or run. | Amit asked | delete v04/ + mailbox + CLAUDE.md line
- 2026-12-28 00:5x | HQ (Amit's one-time exception 00:46 "I allow u to do it for the starting of this version") wrote v04/tools/s1-download.mjs + .bat: Zerodha 1-min candles 09:14-09:40 of the nearest-expiry stock options (top 30 F&O stocks by last-session option volume, ATM +/-3 strikes of each day's open) + the stocks' day and morning minute candles -> v04\data\s1\EXPIRY\. Read-only use of Zerodha; login read from V0's folder by the program (not opened by Claude); V0 files unchanged. Offline self-test OK. Run by Amit's double-click after kite-login. | Amit asked | delete v04\tools\s1-download.* and v04\data\s1
- 28 Dec 01:09 (HQ) S1 December (expiry 29 Dec) download running on the laptop: all 218 stocks, ATM +/-3 strikes, 09:14-09:40 minutes, 1-min candles + OI. Finding: illiquid stock options show flat candles with 0 volume -> S1 universe must be picked by real option volume in these files.
- 28 Dec 01:42 (HQ) Stock selection talk with Amit recorded in STRATEGIES.md: podcast top gainers/losers = main candidate; SKIP SLOW STOCKS (Concor example) - cut-off to be measured from data and confirmed; count (5+5?) and choice 1/2/3 still open.
- 28 Dec 01:47 (HQ) Podcast no-entry filter P4: test with + without, decide on data (Amit). Podcast-version test suggested, not yet decided.
- 28 Dec 01:49 (HQ) Working method (Amit): test as given first, then fix flaws one by one on unseen days towards 95-100%. In START-HERE 3b.
- 28 Dec 01:53 (HQ) Live review points: 15 and 30 trading days, then Amit decides on more days (START-HERE 3b).
- 28 Dec 01:54 (HQ) Slow-stock rule settled in past-data test, active from live day 1 (Amit).
- 28 Dec 01:59 (HQ) Agreed: (a) slow stocks (b) illiquid options (c) no entry before 09:15:30 (d) stock options only = from live day 1; fixes F1 spread filter, F2 stop-size filter = side-by-side, judged at 15/30 days.
- 28 Dec 02:01 (HQ) F1/F2 tested past + live then tailored (Amit); F1 spread = live only (no bid/ask in past data).
- 28 Dec 02:20 (HQ) S1 LIVE paper recorder built + installed (task V04-S1-Live Mon-Fri 08:50, first run today). Connection test OK. START-HERE section 7. WAITING FOR AMIT: Zerodha login after 06:00 (before 09:15), laptop on.
- 28 Dec 02:32 (HQ) Rank cut-off study (Amit): background trades of all qualifying stocks -> find the rank where stocks stop earning; decide at 15/30 days.
- 28 Dec 02:45 (HQ) Past-test program built (v04/tools/s1-past.mjs), checked on DLF; full run after the download. START-HERE section 8.
- 28 Dec 04:00 HQ check: December download 216/218 stocks, 0 errors, ~10,700 option files saved; finishing in ~2 min. Past test run at 04:05.
- 28 Dec 04:06 HQ: December download DONE 04:02 (218 stocks, 22,114 requests, 0 errors). Past test NOT run - laptop screen locked; retry 08:35. WAITING FOR AMIT: unlock + Zerodha login before 09:15.
- 28 Dec 09:20 V0.4 S1 live day 1: task started 08:50 OK, but NO Zerodha login by 09:20 -> nothing recorded today (program exits by design). Past test also not run (laptop locked / access expired). WAITING FOR AMIT: daily Zerodha login before 09:15 + laptop unlocked.
- 28 Dec 11:46 (V0.4 chat) Amit answered the 6 open points -> written into STRATEGIES.md (D1-D6) BEFORE the past test was run. S1-P (podcast version) needs a stop level from Amit before it can be built. | Amit asked | git revert
- 28 Dec 11:48 (V0.4 chat) S1 past test run on the laptop (s1-past.bat, no code change). Hint: +13,725 at 0.5% slippage, -9,820 at 1.0%, 94 trades, 19 days = not proven. Finding: slow cut 1.5% does not skip Concor. Details STRATEGIES.md RESULT 1. | Amit asked | -
- 28 Dec 11:48 WAITING FOR AMIT: (1) slow-stock cut-off, (2) stop level + exit minute for S1-P, (3) 08:40 login reminder yes/no, (4) Zerodha login 29 Dec after 06:00 and before 09:15, laptop on by 08:50.
- 28 Dec 12:26 HQ: S1 FINAL decided by Amit 12:24 ('make this rules') - written to v04/STRATEGIES.md (top block), CLAUDE.md owner line, mailbox HQ-20261228-8 (V0.4 to update live code after 15:30 + re-run past test).
- 28 Dec 12:28 HQ: AMIT 12:26 - HQ chat now does ALL V0.4 work (+ stays HQ); V0.4 chat told to STOP (HQ-20261228-9).
- 28 Dec 12:52 HQ: lot-size note added to S1 FINAL (liquidity limit, measure lots fillable from recorded depth at the 15-day review); reminder scheduled.
- 28 Dec 12:55 HQ: AMIT 12:54 'yes pl send me the report at 9:45' -> daily S1 report 09:46 every market day (self-chaining scheduled task, first Tue 29 Dec). Amit pasted the STOP to the V0.4 chat.
- 28 Dec 13:1x HQ: past test switched to S1 FINAL (Concor ruler + gap filter), new s1-1529-download for the gap-filter candles (v04/tools only - allowed in market hours, Amit 12:58).
- 28 Dec 13:33 (HQ = V0.4 worker) S1 FINAL past test DONE [OLD DATA - hint only, 1-min, 19 days 25 Nov-21 Dec, Dec contract]: 89 trades, 58% wins; NET +Rs 20,589 at 0.5% slippage / -Rs 1,972 at 1%; losing days 10/19; avg win 2,314 vs avg loss -2,695; worst day -7,537. Report v04/results/s1-final-past-2026-12-29.txt.
  FINDING: Zerodha's minute data ends at 15:14 on days before 7 Dec 2026 (15:29 after) -> the gap filter uses each day's LAST candle (v04/tools/s1-1529-download.mjs, 10-day pieces).
- 28 Dec 14:01 HQ: fix ideas 1a-c / 2a-c written (CLAUDE SUGGESTION - NOT DECIDED), to be re-checked on live data at the 15-day review (reminder).
- 28 Dec 15:40 (HQ = V0.4) live program updated to S1 FINAL report (Concor ruler + last-candle gap filter + top 5+5); backup s1-live-before-final.mjs; selftest + selection test OK. Live from Tue 29 Dec.
- 28 Dec 16:3x HQ: losing trades grouped into 4 unique groups (E false break 16/-50,781; D faded+wide stop 10/-29,219; C gave back 6/-11,886; A against day move 5/-7,830) - suggestions only, in STRATEGIES.md.
- 28 Dec 16:4x HQ: live report now tags every losing trade with group (A/C/D/E), list+rank, stop size, option price (Amit 16:37 method). Backup s1-live-before-angles.mjs. Selftests OK.
- 28 Dec 16:4x HQ: past test angles (10 angles, 89 trades) added to STRATEGIES.md; strong: list, stop size, candle vs list.
- 28 Dec 16:46 AMIT: loss groups agreed; live losers tagged daily; fixes discussed at review.
- 28 Dec 16:5x HQ: live report adds Rs 1 lakh capital version (Amit 16:58). Backup s1-live-before-1lakh.mjs. Selftests OK.
- 28 Dec 17:0x HQ: report angles moved into a safe function (error -> only those lines skipped; trades CSV written before the report anyway). Mock test OK (ranks, groups, Rs 1 lakh math checked by hand).
- 28 Dec 17:0x HQ: all today's V0.4 decisions written to START-HERE LATEST + CLAUDE.md (Amit 17:01).
- 28 Dec 17:3x HQ: Jan download DONE 16:49 (217 stocks); Jan last-candle download DONE 17:35; S1 FINAL past test on final week 22-28 Dec (Jan contract): 6 trades, NET -2,655. All past days: 23 days, 95 trades, +17,934.
- 28 Dec 21:1x HQ: Amit asked if options feed works with the Lovable/phone Zerodha login. Answer: V0.4 recorder reads the same login file the V0 feed writes when it picks up the phone login - should work; real proof only tomorrow morning (tonight's login expires 06:00). Check scheduled 29 Dec 09:12 (trig_01MnzcP3ZN8CkJQQKKXb28K1).
- 29 Dec 09:03 HQ: phone/Lovable login WORKED. V0 feed 09:00:09 'Using today's Zerodha login made on the phone' + connected (515). V0.4 09:00:22 login found, 2,383 instruments, ticks growing (19,277 by 09:02).
- 29 Dec 09:12 HQ: V0.4 options feed still running (98,253 ticks by 09:12).
- 29 Dec 09:4x LIVE DAY 1 (S1 FINAL, 30-s): 2 trades (INDIGO PE -1,467 wrong side; MCX CE -2,451 gave back), NET -3,918; running total -3,918. All qualifying 20 trades -17,039. Many stocks: 'no liquid strike in first 30 s' (Jan contract, expiry day of Dec). Report copied to v04/results/live. Next report Wed 30 Dec 09:46.
- 29 Dec 10:3x HQ: background losers grouped by hand (Amit 10:33): A wrong side 6 tr -9,188 | E false break 7 tr -8,713 | D 1 tr -3,033 | C 1 tr -2,451. Report code to tag background too after 15:30 (scheduled 15:40).
- 29 Dec 10:37 AMIT: daily report = main and background separately, each in loss groups. Board v04/results/live/GROUPS.md started. CORRECTION: my 10:18 message said 'those 16 trades lost -13,121'; -13,121 is all 18 background trades.
- 29 Dec 10:4x HQ: per-trade reasons for 15 losers; 7 lost to the bid-ask gap (-7,887). Suggested new group F (NOT DECIDED), asked Amit.
- 29 Dec 10:43 AMIT: new group only when a failure fits none; group F 'price gap' added, day 1 regrouped. 15:40 report-code job must include F.
- 29 Dec 15:4x HQ: report-only: main/background parts + groups F/A/C/D/E for every loser; selftest OK, day 1 reproduced exactly, engine class unchanged. Backup s1-live-before-bggroups.mjs. Time-to-+10% study in STRATEGIES.md (Amit 15:40).
- 29 Dec 15:5x HQ: early time exit past test (09:20 +36,870 vs +17,932, passes marks, 1.5 SE) + daily background test added to the report (engine unchanged, selftest OK). Boards GROUPS.md + WHATIF.md. Backup s1-live-before-early.mjs.
- 29 Dec 15:5x HQ: path +5% -> +10% checked (Amit 15:54), numbers in STRATEGIES.md.
- 29 Dec 16:2x HQ: dip-then-rise angle checked (Amit 16:19): dips to -10% often recover (19 of 30), below -10% none of 22. Numbers in STRATEGIES.md.
- 29 Dec 16:4x HQ: 4 separate daily background tests installed (Amit 16:42), report only, engine unchanged, selftest OK, replay = live 20/20 on day 1. Backup s1-live-before-4fixes.mjs (6665d6ff).
- 29 Dec 17:0x HQ: RULE-REPORTS.md started, one report per rule (Amit 17:00). Report now also saves s1-tests-DAY.csv (per-trade test results; report only, engine unchanged). Backup s1-live-before-testcsv.mjs (90307a7c).
- 29 Dec 17:1x HQ: early exit test extended to 09:20-09:25 (Amit 17:10); past: 09:21 +44,203, 09:22 +42,927, 09:23 +41,725 vs 09:30 +17,932. Report only, engine unchanged. Backup s1-live-before-minutes.mjs (63bbd6ea).
- 29 Dec 17:13 AMIT: agrees with the 3-neighbouring-minutes check; test 15 + 30 days, put it into the report, decide then. Added to RULE-REPORTS.md rule 5.
- 29 Dec 17:1x HQ: separate report for every minute 09:20-09:25 (Amit 17:15), 5.1-5.6 in RULE-REPORTS.md. No program change.
- 29 Dec 17:2x HQ: s1-past-all-tests built (all rules, main + background, past); main 95/95 reproduced. WAITING FOR AMIT: laptop locked - unlock it, or double-click D:\intraday\intraday-insight\v04\tools\s1-past-all-tests.bat (654 background trades).
- 29 Dec 17:4x HQ: full-day option recorder built, tested on a fake server, installed (run-s1-live.bat line added, backup run-s1-live-before-dayrec.bat). S1 program unchanged (f2fb7f20). First run 30 Dec.
- 30 Dec 09:5x HQ: daily S1 report sent. MAIN 6 trades, 2 wins, -9,948 (running -13,866 in 2 days, 8 trades, 2 wins); BACKGROUND 64, 33 wins, -7,073 (running -20,194); replay = live 70/70; Rs 1 lakh version -2,254 (running -6,172). Day 1 of 15 counted. Full-day recorder connected 09:39:51, disk 795 GB free.
- 30 Dec 12:2x HQ: Amit 12:25 = exact replica first, tailor later. Differences listed, pending block in START-HERE; install after 15:30.
- 30 Dec 12:4x AMIT 12:26: S1 must be an EXACT copy of Rajesh first, tailor later. HQ re-read the full podcast: 5 differences (first script only, one trade, break of open price, depth check, option 1-minute high / later entry). Live program not changed; waiting for Amit's answers on 4 points he never states.
- 30 Dec 12:5x AMIT 12:47: no trading questions, tell him what to do. HQ builds S1-R (exact Rajesh) today 15:35; Claude's own choices labelled.
- 30 Dec 12:5x AMIT 12:53: the 3 gaps in Rajesh's rules are filled from TEST RESULTS, not Claude's opinion. Part of the 15:35 S1-R build.
- 30 Dec 14:2x AMIT 14:16: also test the gainers mirror of S1-R, separately. 30 Dec by his rules: losers no trade, gainers INDIGO +173.
- 30 Dec 14:3x HQ CORRECTION: gainers pick by his rules today is open (IRFC came before INDIGO); INDIGO +173 not confirmed. Told Amit.
- 30 Dec 14:4x HQ: last-candle rule checked for all 90 live trades: main 8/8 OK, background NOT filtered (22 of 82 inside). Fix + recount after 15:30.
- 30 Dec 14:4x AMIT 14:40: wants the strategy tested properly without forgotten rules. v04/RULES.md (one page) created, read before every answer.
- 30 Dec 14:5x AMIT 14:52: ONE strategy from both scripts (podcast overall + reviewer exact), then check + remove the reviewer's cons. RULES.md rebuilt (13 rules, 5 open points, 5 cons). S1-R (Rajesh only) dropped.
- 30 Dec 15:1x AMIT 15:00: all scripts re-analysed. Same strategy, repair needed. NEW FAULT F1: first option candle wrong in 44 of 90 live trades. RULES.md updated; fixes after 15:30.
- 30 Dec 15:1x AMIT 15:06-15:08: 10 rules LOCKED in RULES.md; repeat every check until two results match.
- 30 Dec 15:1x AMIT 15:12: 10 rules put at the top of CLAUDE.md (loaded automatically), every V0.4 answer ends with a '10 rules' line.

30 Dec 15:4x - 10-RULE REPAIR (Amit 14:52, 15:34): new app/s1-rules10.mjs, run-s1-live.bat starts it after s1-live.mjs, s1-live.mjs only chooseExpiry changed (nearest expiry). Selftests OK, JS = Python on 20 of 20 stocks. Results in RULES.md. Undo: s1-live-before-10rules.mjs, run-s1-live-before-10rules.bat.
30 Dec 15:4x - FULL-DAY RECORDER first full day: 09:39:51-15:30:30, 14,054,038 ticks, 7 hourly files, ~1.2 GB (+0.1 GB S1), 792.9 GB free = ~600 market days. Two internet breaks on the laptop: 11:20-11:40 and ~14:06-14:09 (V0's feed dropped at the same times; no V0 disconnect at 09:39-09:41). From 10:14 the 3000-instrument limit was reached: no more strikes added after that.
30 Dec 16:1x - AMIT 16:02: 10 rules = the correct ones, test past + new data, cons noted from the script, loss groups. Built r10-past.mjs/.bat (on laptop, WAITING FOR AMIT: double-click), cons + groups added to s1-rules10.mjs (installed, selftest OK; previous copy in git). Did not take over his screen (Zoom/Chrome in use).
31 Dec 09:4x - programs did not start by themselves (laptop awake ~09:05), Claude started both 09:11. 10-rule day 31 Dec: Test 1 CUPID +3,224, first gainer POLYCAB +1,528, 5+5 5/5 +10,780. Candle fix in repo, INSTALL AFTER 15:30 (with the auto-start fix, 15:36). Boards updated (R10.md new).
31 Dec 10:2x - AMIT 10:11: daily test C (1 vs 2 lots + money used) added to s1-rules10.mjs in the repo; INSTALL AFTER 15:30 together with the candle fix and tests A/B.
31 Dec 15:4x - AUTO START (Amit 09:14): laptop was off/asleep until ~09:05, the 08:50 and 09:00 tasks have no catch-up, V0's watchdog first ran 10:50. New: app/start-check.mjs + Windows task V04-Start-Check (28 fixed times 08:47-14:33 weekdays, also on battery, only starts what is missing: S1 from 08:51 to 09:14, recorder from 09:21, V0's own auto-feed.bat from 08:57). Undo app/uninstall-start-check.bat. Installed by tools/evening-31dec.bat, which also runs the old-days test and the candle check.
1 Jan 09:4x - programs started by themselves (08:50 / 09:00, phone login used). 10-rule day: no trade in Test 1, first gainer and 5+5; all stocks 9/2/-6,069; second program agrees. New s1-rules10.mjs ran on the laptop for the first time. Report given 09:5x, boards updated.
1 Jan 10:3x - Amit 10:12: buyers/sellers per stock for 4 days in trading time (tools/r10-depth-by-stock.py, DEPTH-BY-STOCK.csv, R10.md). No rule changed.
2 Jan 12:5x - auto-start install NOT done: Amit's Allow came Sat 11:45 / 12:39, laptop screen was locked. New: tools/0-install-start-check.bat (start check task + one-time task V04-OldDays-Once Mon 4 Jan 15:45, because Friday's Zerodha login has ended and the test needs a login). Use this instead of evening-31dec.bat. Busy-stock test run (R10.md).
2 Jan 13:5x - AMIT 13:50: measure buyers/sellers every day and infer 'enough' from tests. New tools/r10-enough-infer.py, daily from Mon 4 Jan; CLAUDE.md + R10.md updated. No rule changed.
2 Jan 13:5x - AMIT 13:54: show numbers of buyers/sellers, not only lots. tools/r10-orders-count.py, daily from Mon. No rule changed.
2 Jan 14:0x - AMIT 14:00: definition of enough buyers from tests. tools/r10-enough-strike.mjs: 7 buyers best on 4 days (+17,823 vs -8,778 all stocks). Daily from Mon 4 Jan. No rule changed.
2 Jan 15:0x - AMIT 14:59-15:00: realism checks for 7 buyers (walk-forward +4,092, 1 lot taken +13,671, 1 s late -2,264). R10.md. No rule changed.
2 Jan 17:4x - AMIT 17:31: rule 6 = 7 or more buyers, else next strike. app/s1-rules10.mjs changed (old rule 6 kept as daily test), selftest + 2-program check OK, installed on the laptop (market closed), first day Mon 4 Jan. Undo: copy app\s1-rules10-before-7buyers.mjs back.
2 Jan 17:5x - AMIT 17:50: 7 = floor; 7/8/9/10/11/12+ tested daily for the safest number. app/s1-rules10.mjs report line changed (test only), installed (market closed).
2 Jan 18:0x - AMIT 17:58 solve the losses: step 1 big stops tested (14 versions), none passes; candidate puts max 5% stop goes to the daily test. No rule changed.
2 Jan 18:0x - AMIT 18:07 "Ok do it": FREEZE to 19 Jan + report format with titles. v04/FREEZE.md.

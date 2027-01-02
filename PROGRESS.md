# Intraday Insight — Progress Tracker

> ## ⭐ RULE 0 — BASE INTENT (owner, 22 Oct 2026): MAXIMUM PROFIT WITH ALMOST NO LOSS.
> Keep it in mind ALL the time, in every task, review and proposal. Claude = the market expert: analyse every day with ALL our data,
> self-improve towards this goal without being reminded, test every idea on data (must beat costs), owner approves live changes.

> **Owner's definition (22 Oct 20:50):** this is a DIRECTION, not a fixed target — always move towards ZERO loss and towards UNLIMITED profit. Never answer with "it doesn't exist"; every day push further: fewer/smaller losing trades, bigger/more winning trades. Measure the direction daily: losing-trade %, average and biggest loss, losing days, net profit after costs — each must improve over time.
> **Owner (22 Oct 21:18):** do NOT limit the app to what human traders could do. Use what AI can do that people cannot: watch all stocks on every tick, test thousands of rule variants on all days every night, learn from every trade, combine all data at once. Aim beyond human limits, step by step, proven on data.
> **RULE 0b — HOW Claude works, ALWAYS (owner 22 Oct 21:21, "make it your rule, keep improving for the best result"):**
> 1. Watch EVERYTHING at once: all stocks, every tick, buyers/sellers, volume, Nifty + sectors, our trades.
> 2. Test THOUSANDS of ideas: every night run large rule-variation tests on ALL days (walk-forward: build on earlier days, check on later days), keep only what holds on unseen days and beats costs.
> 3. Learn from EVERY trade: each win, loss and missed move analysed daily.
> 4. Act exactly and without emotion: entries/exits on live ticks, precise timing.
> 5. KEEP what is good (owner 21:21): whatever works stays; change only the parts that data proves can be better.
> 6. NOT mechanical (owner 21:30): think like an expert every day - read what the market did, ask WHY trades won/lost, change the approach when needed, never just repeat the same routine. Heavy testing now; testing decreases as the app matures and the rules settle.
> 7. LEAD AS THE MARKET EXPERT (owner 25 Oct 16:38): "our rules were basic and weak; you are not acting as a market expert". Claude must PROACTIVELY audit all rules from every angle, mix/match/test, and bring improvements - the owner should not have to give the angles.
> Keep improving every day towards Rule 0. The owner decides; live changes only with his "do it".
**Repo:** github.com/engamit83/intraday-insight (branch: `main`)
**Backend:** Lovable Cloud (Supabase-based), project `emxhhxvtbjsjtjacbike`
**Last updated:** 2026-10-16

---

## 🧪 V0.2 (independent mission, Claude = research lead; files in v02/) - status
- Plan: v02/PROPOSAL.md (Phase 0 truth + register, Phase 1 pre-registered edge search, Phase 2 frozen live paper, Phase 3 checkpoint = section 8). Intraday only, paper only.
- Files: v02/REGISTER.md (hypotheses written before testing + results), v02/SCOREBOARD.md (one standard: R/trade after 0.195% cost, t per trade and per day), v02/LOG.md (every change).
- 8 Dec 00:2x: H1 fade-the-open (4 variants, 2022-26, 11,780 trades each) = DISPROVEN: -0.06 to -0.11R/trade, 0/5 years positive. The opening move of volatile
  in-play stocks has no direction edge either way after costs. Next: H2 catalyst days beyond results, H3 gap behaviour at stock level (with trap checks).
- 8 Dec 00:4x-00:5x: H0 results day + ATR rank (independent replication of V0.1's effect) FAIL (+0.01R, t 0.3); H2 non-results catalysts FAIL (-0.02/-0.06R).
  H0c results day + GAP REACTION (|gap|/ATR >= 0.5, top 5/day, ORB15, stop 0.5 ATR) PASS: 1,682 trades, +0.131R after cost, t 4.07, 5/5 years positive (2022 +0.06 .. 2026 +0.23)
  -> first V0.2 CANDIDATE "V2-A". Next: 2017-21 final exam (needs NSE results history 2017-21), tick fill check, frozen live paper from the Jan 2027 results season.
- 8 Dec 09:5x C1 cost study: V2-A's real cost is 0.11-0.17% (not 0.195%); paper size set to Rs 2,500 risk/trade -> +0.176R (t 5.5), ~Rs 440/trade, positive every year.
- 8 Dec 23:0x T1 tick check (30 V2-A trades, Q2 results season): same side 29/30, same sign 30/30; found a BAD PRINT in Zerodha minute history (INFY 23 Oct low -12%) that faked +8.45R.
  D1 re-run on cleaned bars: V2-A still passes (+0.121R, t 3.9, 5/5 years). Realistic expectation +0.07..0.12R/trade. Results-day spread ~0.053% (1.5x normal tier).
- 2017-21 final exam BLOCKED: NSE's API refuses automated calls from the laptop since mid-Nov (V0.1 found the same); a browser-based workaround was refused and dropped.
- 8 Dec 23:25 V0.2 LIVE PAPER PROGRAM INSTALLED on the laptop (task V0.2-Live, daily 09:05-15:25, reads V0 ticks read-only; validated 27/30 trades identical to the tick check). Night-Shutdown task installed for all chats (needs done-v0/v01/v02 markers in night\).
- 9 Dec: V0.2 H3 (big gaps WITHOUT results: go / fill / trap reversal) FAIL all 3 - V2-A edge needs the results news. Live run 9 Dec: no results events, no trades.
- 9 Dec 19:4x: V0.2 daily session had no laptop link (task has no computer attached) -> H4 (day after results) registered + script ready, runs 10 Dec 15:45; no done-v02 marker tonight.
- 10 Dec: V0.2 H4 (the day after results) FAIL both - results news is used up on the first session. Live 10 Dec: 1 event (BURNPUR, illiquid), no trades.
- 10 Dec 19:4x: V0.2 daily session cloud-only again (no laptop folders on the task) -> H5 (V2-A ranked by the stock's OWN reaction, Nifty gap removed) registered + script ready; runs 11 Dec 15:45.
- 10 Dec 20:3x: Amit attached the laptop folders live -> H5 run: +0.112R t 3.48 (passes the bar) but NOT better than V2-A (+0.121R t 3.90; BUILD 0.080 vs 0.097; the stocks only H5 adds earn 0.00R) -> V2-A unchanged. Live 10 Dec: 1 event (BURNPUR, illiquid), no trades.
- 11 Dec: V0.2 H6 (last-hour drift) + H7 (volume surge without news) FAIL. Escape rule: minute price/volume shapes exhausted -> next V0.2 work = tick order flow / pre-open book / OI.
- 12 Dec: V0.2 H8 (order book confirms the breakout) FAIL; side finding on 24 tick days: breaks AGAINST the pending book lose -0.20R (traps) -> shadow filter for V2-A.
- 12 Dec: V0.2 H9/H9c (pre-open order book 09:00-09:08) FAIL - points the right way 52-56% only. V0.2 now runs under the owner's master directive (v02/DIRECTIVE.md).
- 12 Dec: V0.2 H10 (other news + strong reaction) FAIL -> only results news carries the V2-A edge. OI data not available in V0's feed (no F&O instruments).
- 12 Dec (daily session, cloud-only - task ran without the laptop folders): V0.2 S1 registered = V2-A shadow filter 'skip breaks against the order book' (from H8); live shadow from the Jan 2027 season, script ready.
- 12 Dec 19:4x: V0.2 C2 power check - V2-A alone would need ~1.3-3.8 years of live trades to prove itself (section 8 crit. 2); fast path = more event edges. H11 (results published during market hours, same-day reaction) registered, runs when the laptop folders are attached.
- 13 Dec: V0.2 H12 (V2-A without the top-5 cap) PASS: +0.105R/trade, t 4.1, 2,496 trades, 5/5 years -> becomes the live paper rule after a tick check (43% more trades). H11 inconclusive, H13 fail. Live program fixes (feed-late guard) waiting for the laptop.
- 13 Dec 13:5x: V0.2 LIVE PAPER RULE CHANGED to H12 (results-day breakouts, no top-5 cap) after the T2 tick check passed; installed on the laptop (backup v02-live-before-h12.mjs).
- 13 Dec: V0.2 H14 (industry peers of results stocks) + H15 (results strategy on smaller stocks) FAIL.
- 13 Dec 19:4x: V0.2 H16 (previous-day futures OI build-up -> trade that direction 09:30-15:15) FAIL both variants (-0.162R / -0.107R, every year negative); fresh futures positioning does not tell the next day's direction (long build-ups even reverse). Laptop live-feed folder not granted this run (prompt unanswered) - used V0.1 OI data + V0 feature tables already in the project folder.
- 14 Dec: V0.2 H17 candle ideas (prev-day high/low breakout + trap, NR7/inside day, reversal and trend candles) all FAIL; one apparent +0.5R result was a fill bug, caught and disclosed (H17f).
- V0.2 hypotheses tried: 37, survivors 2 (V2-A, H12 = live); S1 open as a shadow.
- 18 Dec (V0.2, delayed daily session, market hours, light mode): H12 live paper ran 14/16/17/18 Dec, no results events -> 0 trades (15 Dec: no run). H18 (Nifty-gap day filter for H12) run 14:1x: FAIL - trades on big market-gap days and against the market still earn (+0.06 to +0.09R), no filter. H19 (hold to close) / H20 (ORB5) FAIL - H12 settings stay. T3 audit: the live program saw only ~11% of results events (84% are filed the previous evening, when V0's recorder is off) - FIXED by also reading V0.1's night RSS files; replay 17 Dec: PATANJALI SELL -0.16R (missed live), 18 Dec 0 trades; fix INSTALLED on the laptop 18 Dec 15:4x (backup v02-live-before-t3.mjs). Owner's favor: V0 news-live.mjs now records until 23:59 (was 15:40; evening results were never saved) - installed 18 Dec 16:2x, backup news-live-before-evening.mjs, from Mon 21 Dec. H21 (F&O ban days) FAIL; H22 (integrated-filing results) immaterial. Normal-day tests H23 (sector laggards) and H24/H24b (trend days) FAIL. H25 (opening-candle trap filter) found on 2022-24 but FAILED on unseen 2025-26. H26 all-stock model (24 facts, learned 2022-24): unseen 2025-26 +0.005R -> FAIL; normal days -0.03R, results days +0.27R. H27 (intraday news follow-through) FAIL; S2 shadow (model-ranked results trades) from Jan. Hypotheses 50, survivors 2.
- 19 Dec (V0.2 daily session): pre-season readiness audit for the Jan 2027 results season. Found: V0 holiday list ends 2026 (26 Jan 2027 would have broken the event window), program waited forever on holidays, and the laptop/V0.1 night recorder stopped ~21:00 on most weeknights (17 Dec at 18:10) -> evening results lost. H29 (results board-meeting calendar as event source) PASS: +0.095R, t 3.6, 2,441 trades, recovers 83% of H12 trades. Installed on the laptop (backup v02-live-before-h29.mjs): calendar fallback only after a recording gap + V0.2 2027 holiday file + holiday fix. Hypotheses 52, survivors 3.
- 18 Dec 19:4x (V0.2 daily session): H28 new event types - monthly business updates (auto sales etc.), order wins, production start: -0.078R on 150 trades, FAIL; buyback/bonus: only 14 trades, negative, INCONCLUSIVE. Only quarterly results carry an intraday edge. Hypotheses 51, survivors 2.
- 20 Dec (V0.2 daily session): H30 (52-week high/low break with heavy volume, non-results days) FAIL both variants (-0.050R n 909 / -0.043R n 2,139; unseen 2025-26 negative). All normal-day price-shape ideas are now closed; next normal-day work only with new information or forced flows (index rebalancing, bulk/block deals). Live H12 + H29 fallback unchanged, live from Mon 21 Dec; next results season ~2nd week of Jan. Hypotheses 54, survivors 3.
- 21 Dec (V0.2 daily session): FIRST V0.2 LIVE PAPER TRADE - BELRISE BUY (results filed Sat 19 Dec) +1.84R, Rs +4,584 (T3 + H29 program saw 27 weekend results events, 4 tradable). H31 (results stocks with a small gap that move 0.5 ATR later) FAIL -0.108R on 5,996 trades, 0/5 years - the results edge is only the opening gap reaction. Fill audit: BELRISE entry used an offer 0.05 below the break price (0.02R optimistic) - conservative-fill fix to be replay-checked next session. Hypotheses 55, survivors 3.
- 22 Dec (V0.2 daily session): live H12 2nd trade TARIL SELL -0.53R as logged. T4 tick check: the live program's bid/offer fills were 0.054R/trade too good (feed quote lags the trade price; worst case 0.095R) -> fills now never better than the traded price; installed on the laptop 22 Dec ~20:0x (backup v02-live-before-t4.mjs). Re-priced live total: 2 trades +1.12R (BELRISE +1.77R, TARIL -0.65R). Realistic H12 edge now ~+0.00..0.07R/trade - thin.
- 23 Dec (V0.2 daily session): live H12 0 trades (18 results events, 5 tradable, no reaction >= 0.5 ATR). H32 (H12 at a stressed cost 0.265% + keep only stocks with ATR20 >= 2.5%) FAIL: kept +0.086R but day-t 2.50 / unseen-years t 1.85, skipped small-range trades still +0.049R on 2025-26. Side fact: at that stressed cost H12 itself is only +0.055R (t 2.1) - so the true fill cost decides whether H12 is solid; next = T5 (research fill vs tick fill on the same trades). Live rule unchanged. Hypotheses 56, survivors 3.
- 27 Dec (V0.2 daily session): T5 measured the TRUE fill cost of H12 - 48 research trades replayed on 8 Sharekhan tick days with conservative fills: on average -0.041R worse than the minute research (median +0.012, same sign 48/48). By the frozen rule realistic H12 = +0.064R per trade (was +0.105R on paper research) - a real but thin edge; the gap sits in trailing exits on ticks. Live 24 Dec: 0 trades (6 tradable results stocks, none reacted). Live total 2 trades +1.12R (Rs +2,794). Live rule unchanged. Hypotheses 56, survivors 3.
- 27 Dec 19:4x (V0.2 daily session): Addendum 1 / HQ checks done. D2 SURVIVORSHIP: 23.5% of results-reaction events 2022-26 are on stocks missing from our minute data (only 1.1% delisted; 11.6% later became illiquid; 10.7% liquid but not in V0's list); on a daily proxy they did a little worse (-0.13R, not significant, z -1.6) -> H12 stands, point-in-time re-score queued. EVENT TIMING: no look-ahead (all pre-open filings stamped before 09:15, no missing times); 9.7% of events are calendar-only (under the 10% re-score line). K1 written before the Jan season: H12 kill rule (dead if live mean R < -0.28/-0.18/-0.14/-0.09 after 40/80/120/200 trades, or 15R drawdown) + final-exam backup FE-B (first 100 frozen live trades, judged once). No laptop program changed. Hypotheses 56, survivors 3.
- 28 Dec 19:4x (V0.2 daily session): live 28 Dec = 0 trades - V0's feed only started at 10:59 (ticks file created then), so the open was missed; checked on Zerodha minute candles: none of the 6 tradable results stocks gapped >= 0.5 ATR (largest ENDURANCE -0.20), so no trade was lost. NSE's 2027 holiday circular (22 Dec) is out: V0.2 holiday file now has all 10 dates (6 were missing - each would have made the program miss the evening-before-holiday results). v02-live.mjs now also packs each finished day of V0's minute candles into one file (data\kday) so the evening session can run the S2 model shadow from Jan; no trade logic changed. Backups v02-live-before-pack.mjs / nse-holidays-v02-before-circular.json. Hypotheses 56, survivors 3.
- 29 Dec 19:4x (V0.2 daily session): live 29 Dec = 0 trades (22 results events, 6 tradable, none reacted). Found + fixed a live/research mismatch (T6): the live program took the day's 'open' from its first tick, but V0's ticks file misses the opening auction trade - on 4 tick days the first tick equalled the official open for only 12-36% of stocks and the results-gap test came out wrong on about 1 stock in 3 (e.g. TARIL 22 Dec: official gap -0.36 ATR, first tick -0.50 -> traded, -0.65R). V0's pre-open file holds the official open for 100% -> v02-live.mjs uses it from 30 Dec (backup v02-live-before-t6.mjs; undo = copy it back). S2 shadow scorer built and checked (data = research 99.6%, live candidate stats exact); scores from the Jan 2027 season. Live record unchanged: 2 trades +1.12R.
- 30 Dec (V0.2 daily session): live H12 0 trades (23 results events, 10 tradable, none reacted >= 0.5 ATR). E4 season-readiness check PASS: the new open fix (T6) matched the official open 10/10 on its first day; the order-book shadow (S1) and the model shadow (S2) both run correctly on real live days. No program changed. Hypotheses 56, survivors 3. Live record so far: 2 trades, +1.30R.
- 1 Jan 08:49 (V0.2 daily session, fired late - market hours): live 31 Dec = 0 trades (15 results events, 1 tradable ATGL, no reaction). Light read-only run, nothing changed on the laptop. Hypotheses 56, survivors 3. Live record: 2 trades, +1.30R.

- 1 Jan (V0.2, run by hand in market hours, light): live 1 Jan 0 trades (3 tradable, none moved enough - correct); S2 scorer checked on 30/31 Dec: matches live exactly (E5 PASS). 31 Dec evening news lost after 18:30 (laptop off). Hypotheses 56, survivors 3.
- 1 Jan 19:4x (V0.2 daily session): live 1 Jan full day 0 trades (correct). New read-only K1 kill-rule / FE-B monitor (E6, v02/research/k1_monitor.py): live record 2 trades, +1.30R, ALIVE, FE-B 2/100. No laptop program changed. Hypotheses 56, survivors 3.
- 2 Jan 19:4x (V0.2 daily session, Saturday): D3 registered (d768d34) = point-in-time re-score of the live rule H12 (survivorship, D2 follow-up). Step 1 done: 776 events on 373 stocks outside the research bundle listed for download (43 events / 14 stocks gone from Zerodha). Written (git only): v02/app/v02-pit-download.mjs + a hook in v02-live.mjs for a one-time 1-minute download after a live day (after the live day and V0's own candle pull; reads the Kite login in-program only, ~10 min). Scorer d3_score.py ready. NOT installed: auto mode blocked the laptop copy (the downloader reads the Zerodha login) - waits for Amit's OK; laptop unchanged, code in git only. No trading rule changed.
## 🎯 GOAL (owner 29 Oct 17:31): an app with UNLIMITED profit and ZERO loss - AI mindset, all angles, never divert (CLAUDE.md rule 0b.9). Every review ends with: what moved us closer, what is the next step.

FEED AUTO-START FIXED 30 Oct 07:21 (owner 'do it' 29 Oct): fix-auto-feed.bat run on the laptop -> both IntradayFeed tasks: battery-blocked=False, start-if-missed=True, wake-laptop=True (logs\fix-auto-feed.txt). Verify the 09:00 start daily.

WORKING AGREEMENT (owner 29 Oct 17:36): Claude keeps the goal mindset, keeps finding NEW rules and improving EXISTING ones towards the goal; before doing ANY change Claude explains it simply (what, why, numbers) and asks for 'do it'.

## 🔒 RULE FREEZE 27 Oct - 31 Oct (owner 27 Oct 17:12): keep ALL current live rules unchanged this week (E1-E6, re-entry v2, X1-X3h incl. fade, fast drop, stall). Change only for a BUG or a rule that is OBVIOUSLY wrong (with proof). All new ideas -> test + Saturday review with numbers.

## 💰 PROFIT LEVERS - Saturday 31 Oct test list (owner 27 Oct 17:15: think like an expert who wants more profit, every direction, then advise)
P1 LET WINNERS RUN: avg winner only ~+0.8R; trail gives back a lot (JSWENERGY best 2.6R -> 1.85R, SWIGGY 26 Oct ran +6% after exit). Test on breadth-aligned / trend days: wider trail (1.5R) or partial hold to 15:15.
P2 SIZE UP THE BEST: with-breadth + high volume (>=10x) + gap-against setups -> 1.5x-2x; size down weak (rvol < 4x, narrow range). Same risk budget, more on the best.
P3 CAPTURE MISSED WINNERS: Stock X with breadth + >=10x volume (+2,451 on 27 Oct), against-breadth sells that won (PAYTM +1,372), pre-open strong buy imbalance (+2,065 on 27 Oct) -> find the filter that keeps only the winners.
P4 MORE TRADES ON GOOD DAYS: top 10 cap; on strong-breadth days allow more picks in the breadth direction.
P5 CUT LOSERS EARLY (zero-loss): entry filters (narrow opening range, thin stocks, last-ranked weak picks) + the new fast-drop/stall exits.
P6 COSTS: 0.106% per trade - check brokerage plans/turnover; fewer, bigger, better trades.

## 💰 PROFIT SIDE - standing list (owner 27 Oct 17:15: 'think like an expert who wants more profit and more earnings, every direction, then advise')
Every review: check BOTH sides - fewer/smaller losses AND bigger/more wins. Ideas to test Saturday (profit side):
P1 let big winners run (winners exit at +0.5..1.9R while stocks run on: SWIGGY +6% after exit 26 Oct, J&KBANK 4.2R 23 Oct) -> wider trail only when breadth strongly with us / day = trend day.
P2 bigger size on the best setups: gap-against + rvol >= 10x + with breadth (combine quality sizing with breadth).
P3 Stock X WITH breadth and rvol >= 10x (27 Oct +2,451 at 0.5x) -> take them (half/normal size) instead of skipping.
P4 more picks on strong-breadth days (top 10 -> 15 when breadth >= 70% at 09:20).
P5 pre-open strong buyer/seller imbalance (>= 10x) trades at 09:15 (27 Oct +2,065, 26 Oct -9,759 -> needs the gap/breadth filter).
P7 (28 Oct, owner 'compare picked vs not picked stocks'): same entry+exits on EVERY liquid stock. 5 tick days: our picks WITH breadth 20 tr 55% +0.42R avg (+8.4R) = best per trade; picks AGAINST breadth 27% -2.8R; rvol 2-3 (not picked) WITH breadth 52 tr 48% +0.21R (+10.8R), against -2.3R; rvol 1-2 with +36R / against -19R; rvol<1 -74R; Stock X with breadth ~0 (+0.6R), against -4.6R. 9 history days (1-min): rvol 2-3 WITH breadth 97 tr 58% +0.31R, +30R, positive in BOTH halves (build +11.9, check +18.0); lower rvol bands unstable (build negative). => CANDIDATE: lower the in-play bar from 3x to 2x volume when the trade is WITH breadth (more good trades, ~+10R per 5 days). Against breadth loses in every volume band -> E6 confirmed. Saturday proposal (rule freeze).
P6 against-breadth sells that won (PAYTM +1,372) -> find the filter that lets the strong ones back in.

## 📊 WEEKLY REVIEW Sat 31 Oct (week 26-30 Oct) - tools/backtest/weekly_tests.py on 7 tick days (22,23,26-30) with ALL current live rules
Live week: 28 trades, 13 won (46%), net -Rs7,538 (rules changed during the week); since 23 Oct -Rs3,570. Losses shrank through the week: 26 Oct losers ~-1.1R, 29-30 Oct -0.4..-0.8R (fast drop / stall / fade work).
Replay of ALL 7 days with today's rules: +8,719 (week 26-30: -1,820), 30 trades 53% won, avg loss -720, worst -1,641.
PROPOSALS (owner decides):
W1 PRE-OPEN CONTRARIAN (strongest): market-wide pre-open buy/sell < 0.8 -> SKIP SELL picks; > 1.25 -> SKIP BUY picks. 7 days +11,272 (+2,553), week -1,820 -> +733, won 60%, worst -1,641 -> -1,089. HALF-size version +9,993 (+1,274). Caveat: only 5 pre-open days and 4 were seller-heavy in a rising week -> Claude recommends HALF size now, SKIP after 2 more weeks if it holds.
W2 ONE-SIDED DAY: >= 90% of picks one direction -> half size: +746 (29 Oct -1,499 -> -753), no downside seen.
KEEP: quality sizing (+1,271 vs without), re-entry v2 (removing it +257 only = noise), E6 breadth (week: saved 3,290 on 28 Oct, cost 1,431 on 30 Oct narrow rally), all exits.
NOT NOW: P7 rvol>=2 with breadth (9 history days +30R but 7 tick days -359 -> watch); Stock X (week -522 at 0.5x; works only with strong breadth - watch); later entries dropped (6 days of losses); v4.2 already off since 25 Oct.
NEXT: daily 15:45 reviews 2-13 Nov + Saturdays 7 and 14 Nov scheduled; Zerodha history = the way to prove W1/P7/direction rules on years.

## ✅ DAILY + WEEKLY REVIEW CHECKLIST (owner 26 Oct 21:20 - every 15:45 review and every Saturday review MUST do all of this)
**FROM 11 NOV: report THREE tracks side by side every day - BASE (live paper), V9 (would-have), and SHADOW R3 (data\fade-shadow-DATE.csv / day summary 'fade': SELL at 09:20 the picks whose 5-day rise is >=7.6%, exit 15:14 or 3% stop, Rs 1 lakh each). Day + running totals + losing days for each. Check data\fade-dret.json lastDay = today after the close.**
Besides trades / B failures / Stock X / shadows / rule-0 metrics, check the 6 RULE CANDIDATES **separately, every day**, with numbers (tool: tools/backtest/v5/daytype.py,
breadth_test.py; live day from data\candles-DATE.csv + sip-trades-DATE.csv), and report each one in its own line:
- R1 BREADTH 09:20: breadth % up at 09:20; each trade with/against it; result of with vs against; what 0.5x size against breadth would have changed (Rs).
- R2 BREADTH 10:15: breadth at 10:15 vs close direction (did it call the day?); open trades with/against it at 10:15 and what happened after.
- R3 RE-ENTRY vs BREADTH: each re-entry with/against 09:20 / re-entry-time breadth and its result.
- R4 LATER ENTRIES on trend days: day type; late-shadow trades in the trend direction vs against (n, won, Rs).
- R5 PRE-OPEN market-wide: total buy vs sell across all stocks at 09:14 + indicated gap -> did the day go gap-and-go or gap-fill?
- R6 CHOPPY detector: VWAP crosses, opening reversal (09:15-09:30 direction vs 10:15), first-hour range -> day type; our result.
Also add the day to the DAY-TYPE STUDY table. WEEKLY (Saturday): running totals per candidate across all days (build vs check days) + verdict
(keep watching / propose with numbers / drop). Plus the fade-exit check (every fade exit: did the stock recover after?) and re-entry v2 (burst) check.

## 🎯 The Bigger Goal

An intraday trading assistant for Indian (NSE) stocks, integrated with the **Sharekhan** broker. Intended pipeline:

```
stock list sync → real price data (Sharekhan primary / Alpha Vantage fallback)
→ technical indicators → market condition classification → scored trade signals
→ user acts (view-only / simulated paper trade / eventually auto-trade)
→ exit monitoring → learning engine adjusts future scoring
```

**Long-term intent:** support multiple users, each connecting their own broker account (not just personal use).

---

## 🧡 OWNER'S TRADING INTENT (agreed 16 Oct 2026) — READ THIS FIRST, EVERY SESSION
> **Claude: at the START of every task (incl. scheduled check-ins) read this section first — the owner noticed on 21 Oct that it was not being followed. Always read this section and the AGREED PLAN + RULEBOOK below before suggesting or changing anything. The owner should never have to repeat these points. When a discussion adds or changes intent, update this section the same day.**

0. **BASE INTENT (owner, 22 Oct 20:35) — MAXIMUM PROFIT WITH ALMOST NO LOSS.** Claude is the market expert and must SELF-IMPROVE DAILY: every trading day, analyse thoroughly with ALL the data we have (1-min candles, ticks, order book/buyers-sellers, volume, Nifty + sector indices, our trades, missed moves), extract what matters, and find how to move towards max profit / almost no loss — without the owner having to remind. Findings + proposals go to the owner with full numbers; only his "do it" changes live rules. No "foolish rules": every rule must be tested on data first and must beat costs.
0a. **STOCKS IN PLAY = new main paper strategy from Fri 23 Oct (owner "lets do it from tomorrow").** Runs on the laptop on live ticks (see 22 Oct night research). Old v4.2 keeps running in the app for comparison (~2 weeks), then off.
1. **Strong trends only.** Enter only where our rules predict a strong up-trend (BUY) or strong down-trend (SELL), using as many factors as needed. We assume a selected stock should move our way.
2. **Earn both sides.** BUY in rising markets; SELL first and buy back in falling markets (intraday short). Range stocks: buy near the bottom, sell near the top, repeatedly (rule C7).
3. **Liquidity.** Only trade where others take the other side: enough buyers when we sell, enough sellers when we buy (bid/offer gap, waiting quantity — order book recorded from 19 Oct).
4. **Exit = the NORMAL stop (owner, 21 Oct — buy-price stop REMOVED).** ~~Stop at the buy price from the start~~ was only a safety idea, never a decision rule; Claude misread it as a rule (16–21 Oct, 2 trading days: all 10 trades of 19 Oct exited at buy price in 1–4 min). Since 21 Oct paper trades use the rules' own stop (2×ATR, above resistance for SELL / below support for BUY), stop to break-even after +1R, trail after +1R, square-off 15:15. Losers lose more per trade (~Rs 500–900 vs ~Rs 145) — accepted, it is paper money and lets each prediction be tested properly.
5. **THE decision rule = did our predicted TARGET get reached** (before 15:15 and before the normal stop). Every rule change is decided only on this (see 7c) — NOT on how a stop behaves, NOT on exit tweaks. "Came close" (best %) is extra info only.
6. **If a pick goes against us with no outside reason, our rules were weak** → study it, improve the rules (learning loop F). Every change must work on days it was not built from (no over-fitting).
7. **Real money stays manual** until paper trading proves the rules (100+ trades, positive after costs).
   **Owner's decision (17 Oct):** paper trading only until the owner is satisfied. Real money, when it starts, = the OWNER places trades by hand from the app's alerts — **never automatic** — until he has made hundreds of successful manual trades. Even manual trades get a stop-loss order placed with Sharekhan at entry (L11). Track manual results next to paper results (same signal → compare fills and outcome).
7z. **Path to real money (owner's decision 17 Oct, Claude agrees):** (1) paper trading only — **manual real trades start only after HUNDREDS of paper trades have passed**: the rules improved until our picks are proven correct (target-reached rate meets the agreed level, see 7c) and the results are clearly profitable after all costs, and the owner is satisfied; (2) then real money **only MANUALLY** — the owner places each trade himself from the phone alerts (exact stock, entry, stop, target, quantity in the alert), starting very small, stop-loss order placed with Sharekhan immediately after buying, and every manual trade logged next to its paper twin; (3) **NO automatic real-money trading until the owner has made 100s of successful manual trades** — and even then only if he deliberately switches it on. Practical: during office hours some alerts will be missed — that is fine; only take A+/clear signals, never chase a price that already ran away.
7a. **Stocks with higher % movement (owner + Claude, 16 Oct):** look for stocks that move more % per day (e.g. 2–4% vs ~1% for the biggest stocks), at any price — cheaper stocks (incl. ₹200–500) often move more, but the price itself does not add profit (₹1 lakh in a ₹400 or a ₹4,000 stock earns the same per 1% move). Conditions: price ≥ ₹50, enough buyers/sellers (narrow bid-offer gap), not on exchange watch lists (ASM/GSM) or price-band locked, the move backed by real volume; same rupee risk per trade (fewer shares when the stock moves more). **Test on the 500-stock recordings (from 19 Oct): compare results by daily movement % and price band (₹50–200, 200–500, 500–2,000, 2,000+); give priority only to what earns more after costs.**
7a2. **Selection weight = expected profit ÷ risk (owner, 16 Oct):** when choosing between candidates, prefer the stock with more expected profit and less risk — expected profit = realistic move today (usual daily movement %) × chance our rules are right (its "target reached" record); risk = stop distance % and how easily we can exit (buyers/sellers). Price itself is not a factor (often the active ₹200–500 stocks win; a big stock moving strongly today can still win). **Every signal states why it was chosen** (e.g. "chosen over RELIANCE: usual move 2.8% vs 1.1%, target 2× risk, enough buyers/sellers, sector strong"). Explanation first (now); the new ranking becomes the rule only after it beats the current ranking on 2–3 weeks of 500-stock data.
7b. **Intraday only (owner reminder 16 Oct):** we are NOT long-term investors here — every position is closed the same day (square-off 15:15), nothing is held overnight, and intraday rules (tight risk, quick exits, same-day targets) apply, not long-term "wait and recover" thinking.
7c. **Decision B (16 Oct; updated 21 Oct: paper trades now use the normal stop, item 4).** For every trade the app records (1) **did the price reach our target** before 15:15 and before the normal (signal) stop — this is how we judge a prediction ("came close" is extra info only); (2) what the **normal stop** would have earned. After ~30 decided trades: **≥ 50% reached → predictions strong** · **< 40% → predictions weak → improve the selection rules** · 40–50% → both. Back-test baseline (10 days, 88 v4.1 picks): 32 reached the target = 36%.
8a. **Which stocks (owner 21 Oct, updated):** from 22 Oct the app scans ALL ~494 Nifty 500 stocks (owner: more stocks = we learn faster how well the rules predict). Sharekhan gave 6 days of 1-min/5-min history for all 494 (12-19 Oct) + own daily recordings. Liquidity / watch-list filter (L2) still to add before real money.
8b. **Daily routine (owner):** Sharekhan login before 09:00 (link: https://id-preview--0b7f6ea9-fd3b-48da-b4ea-ee41af1cab07.lovable.app/settings → Connect Sharekhan); laptop on, plugged in, signed in, Claude desktop app OPEN (otherwise Claude cannot reach the laptop). Claude: daily 15:45 review, Saturday weekly review, check-ins via scheduled tasks; phone alerts on ntfy (topic in chat only).
8c. **Laptop service is SEPARATE from this app** (owner, 18 Oct) — notes in /home/claude/laptop-service/NOTES.md / skill "laptop-service"; only when the owner says "laptop service".
8d. **Quality over quantity (owner, 21 Oct 09:50):** the goal is ~10 HIGH-CONVICTION picks a day that should give sure profits — picking 30–50 would mean we cannot predict properly. More picks only when the market is very good (strong trend day, many stocks moving with volume); fewer or none on flat days. Prefer stocks with high % move potential and volume (lower price is fine — % gain matters). Live max stays 10; the wider "all candidates" scoring is done OFFLINE (R&D) to learn what predicts, not to trade more.
8f. **How many picks (owner 21 Oct, clarified):** each time we predict, choose only the BEST stocks that pass every rule — fewer or more than 10 is fine; never "pick everything" (that means weak logic). Implementation: top 3 per scan, one per stock per day, safety cap 30 per day (not a fixed 10).
8g. **Rule v4.2 GAP HELD — ON TRIAL from 22 Oct** (owner "do it" 21 Oct 12:15): BUY only if today opened >= 0.5% above yesterday's close and the price is still above today's open (SELL mirror). Based on 4 days (14-19 Oct, 494 stocks): live picking +Rs5,765 / 23% target reached; all candidates +Rs16,286 / 29%. Review after ~10 trading days with full numbers -> owner decides keep/remove.
8h. **When the owner asks for the rules, give the 📋 CURRENT RULES quick list immediately** (owner, 21 Oct). Update that list whenever a rule changes.
8i. **Precise timing (owner 21 Oct 14:33):** ntfy alerts must come at the exact time things happen; if the owner trades manually, any delay is his responsibility; when automation is switched on later it must act precisely. => exits detected on 1-minute candles (from 22 Oct), next: tick-level instant alerts from the laptop feed; real money: stop/target orders at the exchange (L11).
8j. **EVERYTHING AT TICK LEVEL (owner 21 Oct 14:47):** "we are making it for real money, so the paper test must replicate the real trade". Target design: the laptop feed (ticks) runs the live entry triggers and exit rules on every tick with the SAME rule code; paper fills at the real bid/offer of the tick (BUY at offer, SELL at bid) + slippage; the app (cloud) stays the boss for stock selection, rules, records and screens; cloud 1-minute engine = fallback. **Owner's main aim (15:05):** decisions on LIVE data so we buy and sell at the RIGHT price; Claude, as the market expert, decides where candles are needed (prediction/selection) and corrects the owner's ideas when they have a downside. Agreed split: stock SELECTION on candles (incl. the live forming candle); TRIGGERS, FILLS and EXITS on live ticks. Plan T1 record all ticks daily -> T2 tick exit engine -> T3 tick entry triggers (app pre-qualifies candidates + trigger prices each minute, laptop fires on the tick) -> T4 validate on 1-min history + recorded ticks -> T5 before real money: always-on host (L12) + broker orders (L11).
8k. **Owner's goal (21 Oct 15:20):** very serious — build the app to make money for himself first; monetising the app for others is a far-future idea (needs a legal check first: SEBI rules for selling trading signals/advice (research analyst / investment adviser registration) and SEBI's retail algo-trading framework via brokers). Because he is serious: get years of 1-minute history (Zerodha Kite Connect, L5) soon for reliable proof.
8e. **Owner decides with ALL the data (21 Oct):** every rule decision goes to the owner with the full numbers — which days, how many stocks/trades, target-reached %, net after costs, results per day, what was left out and why, and how sure we are (sample size). No rule change without his "do it".
8. **Working style:** Claude acts as the market expert and says openly when the owner may be wrong; owner approves every live change ("do it"); credits used wisely (prepare in GitHub, one bundled Lovable message); every task given to the owner states its purpose; speed — don't wait where waiting isn't needed.

9. **TWO-PHASE STRATEGY — core intent (owner + Claude, 21 Oct 13:12).** We improve the app in two SEPARATE parts, each with its own scorecard:
   - **ENTRY (priority, ~70% of effort):** pick trades where the price really moves our way. Measured with ONE fixed exit: target reached %, best move our way vs worst move against (before the stop). Strong entry = context (market/sector with us) + strength (in play: gap held, volume, stronger than market) + location (near the level, no chasing) + confirmation (buyers/sellers) + timing.
   - **EXIT (protect what we earned):** keep most of the profit, keep losses small. Measured on the SAME fixed entries: % of the best move kept, average loss, how often a winner turned into a loser. Plan: (1) starting stop just beyond the level that proves us wrong, position SIZED so a stop-out loses only a small fixed Rs amount; (2) no-loss step at ~+0.5%; (3) profit-lock ladder; (4) trailing on structure; (5) reversal exit (alert trial from 22 Oct); (6) market-turn exit; (7) book half at +1R; (8) time exit (re-test).
   - Truths agreed: exits cannot create profit from a weak entry; "almost no loss" comes from SIZING + no-loss step, not from a stop at the buy price (19 Oct); small controlled losses are normal; keep rules simple; every rule must work on NEW days; owner approves with full data.

**Range trading — how we find and use it (owner's question 16 Oct, detail in C7):**
- *Before the day (multi-day):* each morning list stocks that ranged on recent days (price crossed VWAP many times, low efficiency, day's high-low mostly within a band, no news) — candidates, not trades.
- *Same day (confirmation):* from ~10:30, a stock that touched the top ≥ 2 times and the bottom ≥ 2 times, flat VWAP, band ≥ ~0.8% (to beat costs) = live range. BUY near the bottom on a rejection candle / SELL near the top, exits just inside the other edge, repeat (max 2 round trips).
- *Break of the range:* a 5-min close outside the band by more than a small buffer with volume ≥ 2× usual → exit range trades immediately and, if the break is in the market's direction, switch to the breakout setup.
- Test first on the 5-min history (13 days now, growing weekly + own recordings).

---

## 📋 CURRENT RULES — quick list (give this to the owner IMMEDIATELY whenever he asks for the rules; keep it up to date)

### 🟢 MAIN STRATEGY from 23 Oct: STOCKS IN PLAY (laptop, live ticks, paper)
**ENTRY**
E1. 09:15:00-09:19:59 = opening range (OR) of every stock: open, high, low, last price, volume traded.
E2. Liquidity: only stocks with median turnover >= Rs25 crore/day.
E3. Relative volume (rvol) = OR volume / the stock's own average OR volume (last 10 days). Must be >= 3x.
E4. At 09:20 rank by rvol, keep the TOP 10 (owner 25 Oct: Proposal B; was 15). Direction = OR close above open -> BUY; below -> SELL.
E5b. **RE-ENTRY with base-sign confirmation (owner 25 Oct 16:23 "do it"):** after a losing exit (trade never reached +1R), the stock re-arms when the price is back inside the opening range; if it breaks the level again before 10:15 AND at least 3 of the 6 base favour signs agree, (owner 25 Oct 16:35: 3 of 6 is enough - aggressive buyers NOT a must, after Claude's advice; to be re-checked with data), enter once more (same stop/size rules). Max 1 re-entry per stock. Phone: "🟢 NEW RE-ENTRY ...". Test 22-23 Oct (with B): no re-entry +Rs5,722, re-entry +Rs6,592; requiring aggressive buyers/sellers blocked the best re-entry in the no-B test (SWIGGY +Rs3,265) and gave WELCORP +724 instead of +870 - Claude's note; owner first made it a must, then chose 3 of 6 on Claude's advice (16:35). Only 2 re-entry cases so far - judge daily.
E4b. **PROPOSAL B (owner 25 Oct 15:59): skip gap-chasers** - a stock that opened > 1% beyond yesterday's close IN the trade direction is not traded (9 days: those 32 trades made ~0). Skipped gap stocks go to a SHADOW LIST (sip-state gapSkipped) - every review tests checks on them (owner: gap-up can still be strong; find the extra check that proves a good gap trade). Tested so far (32 trades): gap held, gap size, 10x volume, Nifty/yesterday direction - none clearly separates; best hint "yesterday closed near its high/low" (+2.5R vs -2.6R) - not proven. Yesterday's close per stock is stored in sip-baseline.json lastClose every evening. Direction = OR close above open -> BUY; below -> SELL.
E5. Entry window 09:20-10:15: BUY when the price trades ABOVE the OR high; SELL when it trades BELOW the OR low. Fill on the tick at the offer (BUY) / bid (SELL) + 0.02%. One trade per stock per day.
**EXIT**
X1. Stop loss = other side of the OR, kept between 0.5% and 1.5% (was 2%; owner "do it" 23 Oct 08:49) of entry. Size = Rs1,000 risk per trade (1R).
X2. No fixed target - winners run.
X3. Trailing stop: once the trade is +1R, the stop follows 1R behind the best price (at +2R the stop is at +1R, etc.).
X3b. **EXIT RULE "TRAILING STOP + SMART WARNING" (owner 25 Oct 14:11, live from Mon 26 Oct):** the smart warning runs inside the engine on 1-minute bars. If it fires on a trade that has been >= +1R, the trailing stop TIGHTENS from 1R to **0.3R behind the best price** (phone alert "⚠️ SMART EXIT ... stop tightened"). If it fires before +1R: phone alert only, the stop does not move. Signs (SELL; BUY = mirror): aggressive counter-trades, order book turned against us, counter-move on rising volume, through VWAP, structure turning, Nifty turning; 3 signs once in profit, 4 incl. flow/book before; not in the first 3 minutes; max once per 10 min. Replay 22+23 Oct: +Rs4,527 vs +Rs3,685 with the trailing stop alone (16 trades - keep checking daily).
X3c. **RULE (owner 25 Oct 14:43): trend back in our favour -> 1R again.** After a warning tightened the trail to 0.3R, the tightened stop is the REFERENCE (floor). When a closed 1-minute bar shows NO warning sign at all, trailing goes back to 1R behind the best price. The stop NEVER moves down: it stays at the reference until 1R behind the new best is higher. Phone: "🟢 TREND BACK in our favour ... trailing 1R again".
X3d. **RULE (owner 25 Oct 14:55): warning before +1R (e.g. in loss) -> stop moves to 0.3R from the CURRENT price** (never down), so if the move continues we exit with a small loss. Owner's reasoning: a warning built on volume + Nifty is genuine; such an exit means the entry decision was weak (or a rare sudden market turn) -> each case is reviewed daily and classified ENTRY FAULT / MARKET TURNED / FALSE ALARM (data\sip-warnings-DATE.csv). Claude advised 0.5R (22-23 Oct replay: 0.3R = +Rs1,390, 0.5R = +Rs5,438, no change = +Rs4,527); owner chose 0.3R. Watch it live.
X3e. Owner 25 Oct 14:57: ENTRY and EXIT rules stay SEPARATE. Re-entry after an exit is an ENTRY rule (proposal A) - parked until "let's do entry"; NOT in the engine.
X4. Everything still open is closed at 15:15.
X5. Costs 0.106% + slippage counted on every trade. Alerts on ntfy for picks, entries, exits, day summary.
*(The v4.2 rules below keep running in the app for comparison only.)*
*Rule set v4.2, live from 22 Oct 2026 (paper trading only, no real money). "ON TRIAL" = being tested, owner reviews with full numbers.*

**A. Which stocks are scanned**
1. All ~494 Nifty 500 stocks (from 22 Oct; before that 49 big stocks). Scanned in 5 groups, each stock checked every 5 minutes on 5-minute candles.
2. Indices (Nifty, Bank Nifty, sector indices) are recorded on the laptop for research.

**B. Prediction rules — a stock is picked only if ALL pass**
1. Time: new picks only 10:00–14:00.
2. Market direction: BUY only when the market (average stock) is up today; SELL only when it is down.
3. Relative strength: BUY only if the stock is up MORE than the market; SELL only if down more.
4. Key level: BUY only above yesterday's high; SELL only below yesterday's low.
5. Volume (any one): today's volume so far ≥ 1.2× usual for this time, OR the last candle ≥ 2× usual, OR volume rising 3 candles in a row.
6. Trend votes: trend + MACD + VWAP agree (≥ 2 for, none against); not choppy; no BUY when RSI > 75 / SELL when RSI < 25; score ≥ 60.
7. **GAP HELD — ON TRIAL (from 22 Oct):** today opened ≥ 0.5% beyond yesterday's close in the trade direction AND the price is still beyond today's open.
8. Today's data must start by 09:20 (else no picks that day).

**C. How many**
1. Each scan: only the best 3 that pass every rule (ranked by score). None pass → no pick. Best stocks only — fewer or more than 10 a day is fine, never "everything".
2. One pick per stock per day; one open trade per sector at a time (a waiting signal also holds its sector).
3. Safety cap 30 picks per day.

**D. Paper trade (automatic, no real money)**
1. Entry: first 1-minute price after the signal (+ slippage); full costs counted.
2. Stop: the rules' normal stop = 2 × ATR (min 0.25%) beyond entry. (Buy-price stop REMOVED 21 Oct.)
3. Target: 2 × the stop distance.
4. At +1R: stop to entry + costs (no loss); at +1.5R: lock +0.75R; trailing stop (1.5 × ATR) only after +1R.
5. Everything closed at 15:15 — nothing overnight.
6. Paper only: no daily loss stop, up to 30 open trades (research phase, 21 Oct).
7. **REVERSAL WARNING — ON TRIAL, ALERT ONLY (from 22 Oct):** on every closed 1-minute candle of an open trade, if 2+ signs appear — big candle against us (≥ 0.4%) on ≥ 2× volume / price back through VWAP after being ≥ +0.5% / gave back half the profit after ≥ +0.5% / lost the breakout level — send "⚠️ Reversal warning" on ntfy and record it. The trade is NOT closed; after ~2 weeks we check what happened after each warning.

**E0. Two phases (intent 9):** entry rules and exit rules are built and judged separately (entry: target reached %, best vs worst move; exit: % of profit kept, average loss, winners turned losers).

**E. How we judge (the owner's decision rule)**
1. A prediction is RIGHT if the price reached the target before 15:15 and before the normal stop.
2. After ~30 decided trades: ≥ 50% right = strong; < 40% = improve the selection rules; 40–50% = both.
3. Every rule change goes to the owner with ALL the data (days, trades, target-reached %, net after costs, per day, what was left out) → only his "do it" makes it live.

**D8. Fast exit (from 22 Oct):** a touch of the current stop/target is detected on every closed 1-minute candle (alert ~1 min after it happens); stop/lock/trail levels still move on closed 5-minute candles.

**F. Alerts on the phone (ntfy)**: trade opened / closed, reversal warning (trial), day summary, Sharekhan not connected (from 08:50), price feed off > 3 min, Claude's check-ins.

---

## ⚡ TICK-LEVEL LIST — to REVISIT with the owner (marked 21 Oct 15:12; owner says "tick list" or "revisit tick level")
Stock choosing (which stock, direction, trigger price) = candles incl. the live forming candle. Everything below = live ticks:
1. Entry: buy/sell the instant the price reaches the candidate's trigger price.
2. Fill price: the real price at that tick (BUY at the seller's price/offer, SELL at the buyer's price/bid) + slippage.
3. Stop loss: exit the instant the stop price trades.
4. Target: exit the instant the target price trades.
5. No-loss step and profit lock: stop moves up the instant the trade reaches +0.5% / the lock levels.
6. Trailing stop: follows the best price tick by tick.
7. Reversal warning: checked continuously, alert within seconds.
8. 15:15 close: at the exact time, at the live price.
9. ntfy alerts for all of the above within 1-2 seconds.
Status: T1 (record ticks) installed 21 Oct 15:40; T2 step 1 DONE 21 Oct evening: tools/live-feed/tick-exits.mjs (same exit rules on every tick, fills at bid/offer + slippage, target = limit) + test-tick-exits.mjs 7/7 - NOT yet wired; T2 step 2 BUILT 21 Oct 19:10 (owner 'ok do it' 19:04): feed-gateway actions open_trades / tick_stop / tick_close; paper-trader closes only if still OPEN (no double close/alert); feed.mjs runs the engine on every tick (TICK_EXITS=0 switches it off), ntfy straight from the laptop; tests: test-tick-exits 7/7, test-tick-e2e 4/4, e2e 11/11, watchdog 3/3, offline 23/23, paper-trader e2e all pass. DEPLOYED 21 Oct 19:25 (owner 'do it now'): feed-gateway + paper-trader redeployed (1 credit), laptop feed.mjs + tick-exits.mjs installed and verified identical (backup feed.mjs.bak-22oct). LIVE from Thu 22 Oct 09:00; T3 (tick entries) after entry rules show an edge (test tick vs candle entry first).

---

## 📦 WEEKLY HISTORY PULL — built 21 Oct night (owner "do it now")
- Every **Friday after the market closes**, the laptop feed pulls Sharekhan's last ~6 days of 1-min and 5-min candles for all stocks through the app (feed-gateway action `history`; the Sharekhan key stays in the app). Saved on the laptop as `data\history\hist-1minute-DATE.json.gz` and `hist-5minute-DATE.json.gz`. Fills gaps in our own recording (like 20 Oct). Force it any day with PULL_HISTORY=1.
- Needs Sharekhan connected that day; if not, it stops and logs "Sharekhan is not connected". Pulled once per day only. Code: tools/live-feed/pull-history.mjs (+ test, 4/4). Laptop files installed 21 Oct; backup feed.mjs.bak-hist. Lovable redeployed feed-gateway (1 credit, 21 Oct ~20:15).
- Claude's weekly job: copy the Friday files into the workspace and re-run the scorecards (no browser downloads needed any more).

## 🔎 22 Oct (evening) — Did the reversal warning work? (owner asked) — one day, 30 trades
Script: scratchpad rev.py (recomputed warnings from the laptop's 1-min candles; matched the app's recorded warnings exactly).
- Warning (2 signs) fired on 7/30 trades. Closing at the warning: total -Rs20,621 vs actual -Rs16,473 (**worse by Rs4,148**): it cut 2 winners (ABCAPITAL +1041 -> -312, SUZLON +308 -> -437) and closed 2 square-offs at worse prices; saved only Rs135-251 on 3 losers.
- 1-sign version: 13 warnings, total -Rs16,657 (about the same as actual, -Rs184): saves on 9, but cuts AARTIIND/ABCAPITAL winners to ~0.
- Market-turn exit (Nifty 0.3% off its extreme + stock back through VWAP): -Rs17,803 (worse by Rs1,330): saved ~Rs3,000 on the 10:00 batch of shorts, lost it on ABCAPITAL, ACMESOLAR, INDHOTEL, SUZLON.
- 20 of 22 stop-outs got NO warning (only CANHLIFE, PARADEEP did): most went against us within 3-15 min. No exit rule helps those -> the problem is ENTRY (yesterday-based direction, entering at the market low).
- Verdict: keep the warning as an alert only; do NOT make it an exit rule. Retest on more days. Fix entry first ("today only" direction).

## 🧪 22 Oct (night) — Owner: "use everything we have, act as the expert" → full re-think, tested on 8 days / 494 stocks (1-min)
Code: tools/backtest/v5/ (load.py builds 1-min data 12-22 Oct; sim.py = textbook pullback rules; sip.py = STOCKS IN PLAY). Costs 0.106% + slippage 0.02%/side, Rs1,000 risk per trade (1R).
**1. Textbook "today-only" pullback rules (day type from Nifty, strength since open, sector, VWAP pullback, candle + volume check, structure stop, half at 1R, time stop):** -16.6R (58 trades). Each ingredient helped (no market filter -29.5R, chasing -24.2R, no candle check -26R) but BEFORE costs only +3.4R: costs ate 20R because stops were tiny (median 0.47%). Lesson: with ~0.15% round-trip cost, small-move setups cannot win.
**2. STOCKS IN PLAY (what day-trading desks do; Zarattini & Aziz ORB research):** each morning rank liquid stocks (>= Rs25 cr/day) by RELATIVE VOLUME of the first 5 minutes vs their own normal; take the top 10 with rvol >= 3; direction = first 5-min candle; enter on the break of the 5-min opening range (until 10:15); stop = other side of the range (0.5-2%); after +1R trail 1R behind the best price; else exit 15:15.
   Result 13-22 Oct (7 days): **47 trades, 64% winners, +16.9R (~+Rs16,900), +0.36R per trade; build days 13-16 +10.7R, check days 19-22 +6.2R; 5 of 7 days positive, worst day -0.9R.** Still positive with slippage 0.10%/side (+12.7R). Market filter HURT (in-play stocks move on their own news). Spot-checked HINDZINC 21 Oct against raw candles: correct.
   Same days, live app: 21 Oct +Rs4,794, 22 Oct -Rs16,475; stocks-in-play: 21 Oct +6.5R, 22 Oct -0.9R.
   Caveats: 7 days / 47 trades = promising, not proof; entries 09:20-09:45 need tick-level speed; order-book filter not yet tested (only 3 days of book data).
**Claude's recommendation:** run STOCKS IN PLAY as the new paper strategy alongside (not mixed with) v4.2 for 3-4 weeks, then decide on numbers. Owner decides.

## 🟢 STOCKS IN PLAY — LIVE ON PAPER from Fri 23 Oct (built 22 Oct night, owner "do it from tomorrow")
- Laptop only (no app change, no Lovable credit): tools/live-feed/sip-engine.mjs wired into feed.mjs (errors caught - can never stop the price feed; SIP=0 in .env switches it off).
- 09:20 picks (ntfy "🟢 STOCKS IN PLAY ... watching N"), entries on ticks until 10:15 (ntfy "🟢 NEW BUY/SELL ..."), exits stop / trailing / 15:15 (ntfy "✅/🔻 NEW ... closed"), day summary on ntfy at the close.
- Files on the laptop: data\sip-baseline.json (relative-volume + turnover baseline, last 10 days, updated every evening), data\sip-state-DATE.json (restart-safe), data\sip-trades-DATE.csv.
- Tested: 17 offline checks (test-sip.mjs, also on GitHub), replay of 22 Oct's 3.07 million real ticks (replay-sip.mjs) = same 7 trades as the research. If the feed starts after 09:15:20 the day is skipped (no full opening range).
- The old v4.2 app paper trades + alerts continue for comparison (~2 weeks).

## 🔬 22 Oct night — first big variation test of STOCKS IN PLAY (62,208 versions, 13-22 Oct, 494 stocks, costs incl.)
Code: tools/backtest/v5/search.py + analyse.py. Build days 13-16, check days 19-22.
- The family is broadly profitable: 78% of all 62,208 versions made money overall (88% on build days, 51% on check days).
- KEEP (good): 5-min opening range (3 min alone worse on 19 Oct; 10 min worse), rvol >= 3, trailing stop 1R behind after +1R (no trail: check days +0.2R vs +6.1R), exit 15:15, no market filter.
- HURTS (reject): max stop 1.0% (-6.5R day), skipping gap-against stocks, 30-min time stop, top 5 only, 10-min range.
- No effect: no-loss step at 1R, last entry 9:45 vs 10:15 (all entries come before 9:45).
- BEST SMALL CHANGES (each improves BOTH halves): max stop 1.5% instead of 2% -> +21.3R, ZERO losing days; top 15 instead of 10 -> +21.0R. Both together -> 68 trades, 63% winners, +27.4R (vs +16.8R now), 0 losing days, worst day +0.3R, build +15.0 / check +12.4.
- Warning seen: versions picked only by the best build-day result (e.g. OR3/K15/stop1%) fell from +35R to +2-7R on check days = over-fitting. So only small, consistent changes are proposed.
- PROPOSAL to owner: stopMaxPct 2 -> 1.5 and topK 10 -> 15 (laptop only, sip-engine.mjs SIP_RULES). Needs "do it".

## 🎯 23 Oct 11:59 — Owner: build a SMART EXIT (separate from the trailing stop, which is good and stays)
Exit when the evidence says the move has turned against our trade (e.g. SELL trade but buying pressure rising). Factors to build + test on ticks/book:
1. Order flow: total buy vs sell quantity waiting (book) turning against us; best bid/offer quantities; upticks vs downticks weighted by volume (who is aggressive).
2. Counter-move volume: the move against us on rising volume vs our move on falling volume.
3. Momentum fading: no new extreme for N minutes, smaller swings in our direction, longer pullbacks.
4. Price structure: back inside the opening range, VWAP reclaimed against us, higher lows (SELL) / lower highs (BUY).
5. Market + sector: Nifty / sector index turning against us at the same time.
6. Combine into an exit-evidence score; exit only when several agree. Judge on ALL trades: loss saved on losers vs profit cut on winners (today the simple warning cut J&KBANK/NAM-INDIA -> must avoid early-wobble exits).
Data: ticks 22-23 Oct (+ every new day), per-minute book 19/21/22/23 Oct.

## ⚠️ SMART EXIT WARNING — live from 23 Oct 12:33 (owner "do it now, keep as warning, remove old warning")
- tools/live-feed/smart-warn.mjs (logic) + smart-watch.mjs (live watcher, own window INTRADAY-SMARTWARN, follows ticks/book/sip-state files; ALERT ONLY).
- 6 signs: aggressive counter-trades (tick flow), order book turned, counter-move on rising volume, back through VWAP, structure turning, Nifty turning. Before +1R: needs 4 signs incl. flow/book; after +1R: 3 signs (protect profit). Not in the first 3 minutes; once per 10 min per trade.
- Replay 23 Oct morning: total about equal to actual (-Rs66) vs old warning -Rs4,853; tuned on these 9 trades -> must be verified on more days.
- Old app reversal warning: phone alert OFF (paper-trader OLD_REVERSAL_ALERTS=false, deployed 12:31), still recorded.
- 23 Oct: started by hand (Claude via File Explorer). From 26 Oct the feed starts it every morning by itself (feed.mjs, one copy per day via logs\smart-warn-DATE.alive).
- Test on both tick days (live SIP trades 22 + 23 Oct, 16 trades): 9 warnings, 5 helped (+317, +1453, +199, +431, +200), 3 hurt (-344, -1418, -728). Net if exited at first warning: +Rs110 = NO real edge yet. Verdict: stays ALERT ONLY; re-test as tick days accumulate (needs ~50+ warnings).

## 📅 WEEKLY REVIEW Sat 24 Oct (stocks in play, 9 days 12-23 Oct, 76 research trades with live rules; laptop offline -> 20 Oct history not added yet)
Winners vs losers (R per trade):
- GAP is the strongest factor: stocks that GAPPED AGAINST our trade direction and then turned (with 3x+ volume) = 30 trades, ~80% winners, +25.7R. Stocks that gapped >1% IN our direction = 32 trades, ~0R (no edge) in BOTH halves (build +1.0R, check -1.2R). Expert reading: the edge is the opening REVERSAL after a gap (trapped traders), not chasing a gap.
- Against Nifty's first 5 min: 37 trades +27.2R; with Nifty: 39 trades +1.4R (same story - reversal stocks). A "trade with Nifty" filter is wrong (-7.5R).
- rvol 5-10x best (+0.49R/trade); entry 9:21-9:24 best; opening-range width: no clear pattern.
- Order book (4 days, 39 trades): when MORE buyers waiting in our favour (>1.25) trades LOST (-0.16R avg, 33% win) - crowd already positioned; small sample, watch.
Tests (filter applied before the top-K ranking):
- skip gap >1% with us + top 10: 46 trades, 74% winners, +31.7R (vs live 76 trades, 62%, +28.6R), build +18.0 / check +13.7, but 1 small losing day (-1.2R on 22 Oct). Fewer losing trades (12 vs 29).
- skip gap >1% with us, top 15: +26.2R (slots refilled with weaker stocks) - so K10 + gap filter go together.
- re-entry once after a stop (Fri): +35.3R vs +28.6R. Combination with the gap filter: test next.
Proposals to owner (needs "do it"): (1) one re-entry after a stop; (2) skip stocks gapped >1% in the trade direction + top 10.
Old v4.2 this week (app): 21 Oct +Rs4,794, 22 Oct -Rs16,475, 23 Oct -Rs9,306.

## 🧭 ENTRY DIRECTION (owner 25 Oct 15:14) - step by step, one change at a time
Owner: the 6 "favour signs" are the BASE for ENTRY and RE-ENTRY ("they tell us the market and our stock may go up"):
1 aggressive buyers (more volume on upticks), 2 book: buyers not draining away, 3 move up on rising volume, 4 price above day VWAP,
5 higher lows, 6 Nifty not falling against us (BUY; SELL = mirror). Entry and exit rules stay SEPARATE (exit uses the warning signs).
Next step: mix these with the current stocks-in-play entry, test each change on all tick days + 1-min days, one at a time, owner approves each.
Claude's cautions from data: trading only WITH Nifty hurt first entries (-7.5R / 9 days); crowd already waiting in the book (>1.25) went with losers.

## 🔬 25 Oct — ENTRY BASE RULES (favour signs) tested as an entry gate
- Built in the engine (entryBase, smart-warn.mjs favourFor), OFF pending the owner's decision.
- 9 days (76 trades), the 4 signs measurable on 1-min data at the breakout: trades WITH >=3 of 4 signs = +6.7R (48 trades); trades with fewer = +21.8R (28 trades). "Higher lows" present: +0.21R/trade vs absent +0.72R. "Nifty not against" present +0.31R vs absent +0.89R. VWAP: always present at a breakout (no filter).
- Tick days 22-23 Oct (all 6 signs): 3 of 6 any = no change (+10); 3 of 6 incl. aggressive buyers = -Rs2,073 (late entries, CYIENT turned loser).
- Reading: at the breakout the favour signs are almost always already there; when strongly aligned the move is often already extended -> late entry. Our edge = fresh reversals (gap against, first 5 min turn). So the signs do NOT help as a gate for the first entry. Possible better use: confirming a RE-entry, or sizing.
- Fix found while testing: smart signs now use bars from 09:15 (true day VWAP). Exit rule replay 22+23 Oct now +Rs1,729 / +Rs3,788 = +Rs5,517 (was +Rs1,390 with VWAP from 09:20).

### PRE-OPEN STUDY (owner 25 Oct 17:45: "super important data - all data + analysis, compute past weeks, monitor next week, decide next weekend")
- LIVE from 26 Oct: recorder writes data\preopen-DATE.csv 09:00-09:15 (price = indicated open, day volume, bid/offer, TOTAL BUY / SELL qty, circuits, prev close).
  Mon 09:22 check: confirm the file exists and has rows (does Sharekhan stream in pre-open? if not -> fix).
- PAST days (never recorded) -> proxy study tools/backtest/v5/preopen_proxy.py on 9 days, using what the pre-open leaves behind (opening price = auction
  price -> gap; 09:15 first minute = auction qty + first trades):
  * EARLY LIST: top 30 stocks by opening-minute volume at 09:16 already contain 82% of the 09:20 picks (top 20: 72%, top 10: 46%).
  * Picks (Proposal B, trail-1R) 46 trades +31.7R: gap AGAINST 31 trades 81% won +25.7R vs gap 0-1% our way 15 trades 60% +5.9R (confirms quality sizing);
    opening minute moved against us 82% won (not a reason to skip); mid opening volume best (81%, +17.2R), very high (>=8.3x) weakest (67%, +5.6R);
    opening minute >= 34% of the 5-min volume 83% won +19.3R vs 65% +12.4R. NO group loses -> no skip rule from the proxy; possible SIZE ideas only.
  * Older weeks: only 5-min candles for 49 Nifty stocks (28 Sep-6 Oct) - no pre-open, no 1-min opening print -> not usable for this.
- PRE-OPEN VIRTUAL TRADES (owner 25 Oct 17:57 "do it", MONITORING ONLY): tools/live-feed/preopen-shadow.mjs, SIP_RULES.preopenShadow=true.
  At 09:15 from the last pre-open snapshot: liquid stocks with buyers >= 2x sellers (BUY) / sellers >= 2x buyers (SELL), top 10 by imbalance -> virtual
  entry at the first tick from 09:15, stop 1%, Rs1,000 risk, same exit rule as live. Files data\preopen-picks-DATE.csv (every candidate >= 1.5x, with
  indicated gap), data\preopen-shadow-DATE.csv; ntfy day-summary line (says 'NO pre-open data received' if Sharekhan sends nothing in pre-open).
  Live trades proven identical on/off (23 Oct replay). Review daily; compare with the 09:20 picks; owner decides next weekend.
- FEED GAP 27 Oct 09:49:50-09:59:13 (internet): checked with laptop candles before/after - open trades (RECLTD, BHARATFORG, JSWENERGY) were far from their stops before and after the gap; picks not yet entered (KFINTECH, NYKAA, ALKEM -> against breadth anyway; INDUSTOWER 0.85% below its level) never broke later either -> most likely NOTHING missed. Sharekhan 1-min history does NOT include the current day (pull at 16:49 returned 19-26 Oct) -> confirm the gap minutes with Friday's pull (it will include 27 Oct); tool: scratchpad fillgap.py -> gap-filled ticks + replay. pull-1min.bat added on the laptop (any day after a gap).
- PRE-OPEN 30 Oct: FIRST BUYER-heavy pre-open (buy/sell 1.48) -> broad market fell all day (breadth 22-35%) while Nifty rose on heavyweights. CONTRARIAN pattern now 5/5 days: seller-heavy (0.60-0.72) -> stocks rose (26-29), buyer-heavy (1.48) -> stocks fell (30). Still few days; normalise per day; strong candidate for a direction filter. Virtual: 10, 4 won, -2,291.
- PRE-OPEN 29 Oct: buy/sell 0.60 (sellers) + gap 0% -> TREND UP day (+1.09%). 4 DAYS IN A ROW (26,27,28,29): seller-heavy pre-open (0.60-0.72) -> market went UP after the open. Virtual (9 SELL on seller imbalance): 1 won, -9,186. STRONG contrarian clue: seller-heavy pre-open = expect buyers later -> candidate rule: on such days skip/half-size SELL picks (today all 10 picks were SELLs and lost -1,945). Saturday test.
- PRE-OPEN 28 Oct: market-wide buy/sell 0.61 (sellers) + gap -0.32% -> day recovered (breadth to 63%). 3 days in a row: seller-heavy pre-open -> day recovered up (26, 27, 28). Virtual: 10 (9 SELL on seller imbalance), 2 won, -4,759 -> SELLING into a seller-heavy pre-open loses; candidate: pre-open seller imbalance = contrarian (fade) signal - watch.
- PRE-OPEN 27 Oct: full pre-open recorded (494 stocks; NOTE buy/sell totals stop updating after ~09:10, after the 09:08 order matching). Market-wide buy 38.4M vs sell 53.6M (0.72, sellers) + indicated gap -0.2% -> day: gap-fill, broad buying (breadth 73-76%). Virtual: 10 trades, 6 won, +Rs2,065 (BUY imbalances CHOICEIN +2,322, CGCL +1,773, HSCL +878 won; SELLs mixed).
- PRE-OPEN DAILY: 26 Oct - pre-open data ARRIVES with buy/sell totals (Sharekhan streams it); but the internet dropped 09:04-09:13, so the snapshot = 09:14 only. Virtual: 10 trades, 1 won (HSCL BUY +Rs503), -Rs9,759: 8 SELLs on extreme seller imbalance (sellers 10x+) at a gap-down open -> the market reversed up; extreme imbalance WITH the gap looked like exhaustion (fade?) - 1 day only, watch.
- NEXT WEEK (live pre-open, every day in the 15:45 review): for every stock at 09:14:59: indicated gap, buy/sell imbalance, pre-open volume vs normal,
  change 09:07 -> 09:14. Test: (a) does the imbalance predict the 09:15-09:20 direction? (b) predict which stocks are in play (watch list ready at 09:15)?
  (c) losers vs winners among picks (imbalance against our direction?). Candidate rules to test next weekend: skip/size-down a pick whose pre-open
  imbalance is strongly against; size-up when gap-against + imbalance agrees with the turn; earlier entry list at 09:15. Owner decides.

## 📅 DAY-TYPE STUDY (owner 26 Oct 19:14: "bifurcate days, find what else can be extracted, make a list, revisit for rules later; act as market expert all the time")
Tool: tools/backtest/v5/daytype.py (+ breadth_test.py). Terms: TREND UP/DOWN day (close in top/bottom 25% of range, |move| >= 0.5%), NORMAL/RANGE (stays in 1st-hour range),
NORMAL VARIATION (1st-hour range broken one side), NEUTRAL (both sides, closes middle), REVERSAL (V / inverted V), GAP-AND-GO / GAP-FILL, CHOPPY (many VWAP crosses), INSIDE day.
| Day | Type | Nifty open->close | 1st-hr range | breadth up 09:30 / 10:15 / close | VWAP crosses | Our SIP (sim; 26 = live) |
|---|---|---|---|---|---|---|
| 12 Oct | TREND DOWN | -0.98% | 0.59% | 73 / 60 / 42% | 4 | (no baseline) |
| 13 Oct | TREND UP | +1.85% | 1.18% | 48 / 64 / 76% | 18 | 4 tr, 100%, +3.8R |
| 14 Oct | NORMAL VARIATION (quiet, 0.82% range) | -0.06% | 0.40% | 45 / 54 / 49% | 18 | 5 tr, 80%, +2.5R |
| 15 Oct | NORMAL VARIATION up | +0.82% | 0.83% | 39 / 58 / 47% | 9 | 9 tr, 89%, +9.1R |
| 16 Oct | TREND UP (after weak open) | +0.60% | 0.74% | 27 / 46 / 45% | 13 | 7 tr, 57%, +2.5R (buys +3.0, sells -0.5) |
| 19 Oct | TREND DOWN | -1.09% | 0.83% | 21 / 40 / 19% | 10 | 7 tr, 71%, +4.2R (sells +4.9, buys -0.8) |
| 21 Oct | REVERSAL down (up 0.36% at 9:30 -> -0.88%) | -0.88% | 0.83% | 52 / 18 / 13% | 1 | 8 tr, 75%, +7.6R (sells +9.4, buys -1.9) |
| 22 Oct | NEUTRAL / CHOPPY (-0.8% then flat) | -0.01% | 0.50% | 20 / 51 / 48% | 22 | 1 tr, -1.2R |
| 23 Oct | down day (-1.08% by 10:15) | -0.65% | 1.21% | 15 / 1 / 7% | 11 | 5 tr, 60%, +3.1R (live +Rs3,968) |
| 26 Oct | GAP-DOWN V-REVERSAL -> TREND UP | +1.09% | 1.41% | 46 / 89 / 82% | 19 | live 9 tr, 33%, -4.9R (buys -4.8R) |
| 27 Oct | NORMAL/NEUTRAL index (flat), BROAD UP (breadth 73-76%) | +0.19% | 0.63% | 75 / 76 / 73% | 17 | live 5 tr, 80%, +Rs806 (buys +401, RECLTD sell +405) |
| 28 Oct | NORMAL recovery after gap down (-0.32%) | +0.10% | (range 1.23%) | 45 / 51 / 63% | 6 | live 3 tr, 33%, -Rs40 |
| 29 Oct | TREND UP (slow grind) | +1.09% | (range 1.34%) | 55 / 58 / 70% | 8 | live 5 tr, 40%, -Rs1,945 (all SELL picks) |
| 30 Oct | NARROW RALLY (index up, most stocks down) | +0.39% | (range 0.93%) | 31 / 22 / 30% | 17 | live 6 tr, 50%, -Rs851 |
FINDINGS so far: (1) we make money on trend and normal-variation days; losses come on choppy/V-reversal days (22, 26 Oct). (2) trades in the direction the market turns
make the money (sells on down days +4.9/+9.4/+4.2R, buys lose there). (3) BREADTH CLUE (strongest so far): trade WITH the 09:20 breadth (share of liquid stocks above
their open; >=50% = buyers' market) 29 trades 83% won +29.4R vs AGAINST 17 trades 59% +2.3R; build days with +12.0 / against +6.0, check days with +17.4 / against -3.7R
(81-85% vs 38%). 26 Oct: breadth 46% at 09:20 -> our 5 buys were AGAINST it and lost. Candidate (test, not live): size 0.5x against breadth. NOTE the old Nifty-direction
filter (-7.5R) was a different, rejected rule - breadth must be proven separately. (4) breadth at 10:15 matches the close direction on most days (21: 18% -> down,
23: 1% -> down, 26: 89% -> up, 13: 64% -> up).
LONG HISTORY (owner 'do it' 26 Oct 21:27): Sharekhan API = intraday only ~7 days, DAILY candles since listing (FAQ). feed-gateway now allows 3/15/30/60-minute + daily (commit 7dc55e0, Lovable redeploy 21:33, 1 credit). Laptop: pull-long.bat -> node pull-run.mjs daily 60minute 30minute 15minute. First run 21:38 failed: NO_VALID_SHAREKHAN_TOKEN (token expires after the day) -> scheduled to run Tue 27 Oct 15:37 while Sharekhan is still logged in.
LONG HISTORY PULLED 26 Oct 21:48 (owner logged in to Sharekhan): DAILY candles 494/494 stocks since 2000 (median 4,615 days each), file data\history\hist-daily-2026-10-26.json.gz. First study (daily_study.py, last 3 years = 759 days, Nifty-50 stocks average open->close): FLAT/RANGE 37%, NORMAL UP 19%, NORMAL DOWN 19%, TREND DOWN 14%, TREND UP 11% (clear trend days only 1 in 4 -> our breakout edge comes from stocks in play, not market trend). GAPS: market gap UP >=0.6% went WITH the gap 63-65% (gap-and-go); gap DOWN >=0.6% went AGAINST it 62-64% (gap-fill / bounce, like 26 Oct). After a TREND DOWN day the next day was up 61%; after TREND UP next-day gap up 68%. Stock-level gaps on high-volume days (daily volume >= 3x - BIASED, uses full-day volume): gap up 0.3-3% continued 71-78%, gap >3% either way ~52% (coin flip -> supports skipping big gap-with). Proper stock test needs 60/15-min data (pull running).
60-MINUTE = only 36 days (1 Sep-23 Oct; Sharekhan keeps ~7 weeks). h60_study.py, breadth at 10:15 (first-hour close > open, liquid stocks): Nifty-50 kept the breadth direction after 10:15 on 50-75% of days (weak); stocks moving WITH breadth gained +0.09..+0.32% after 10:15 vs against -0.00..+0.24% (small edge, below/near costs); first-hour movers >=1.5% continued only +0.10% after 10:15 (n 2,380) -> confirms later entries are weak (matches the late shadow). R2 = weak so far.
30/15-min DONE: 30-minute = 36 days (1 Sep-23 Oct), 15-minute = only 9 days (12-23 Oct, same as 1-min -> no gain). h30_study.py: breadth at 09:45 vs the rest of the day: Nifty-50 kept the direction 42-80% of days, stocks with/against breadth after that differ by only ~0.0-0.1% -> breadth does NOT predict the rest of the day well; its value is AT ENTRY for our stocks in play (E6). Follow-up task 15:37 disabled (done). E6 + smart-warn installed on the laptop 27 Oct 00:20, verified identical.
INDEX HISTORY (owner 27 Oct 00:22 'get everything'): feed-gateway allows a fixed NSE index list (commit 116b20c, Lovable redeploy 00:25, 1 credit); laptop pull-indices.bat. Got Nifty + 21 sector indices + Nifty500/Midcap150/Smallcap250: DAILY since 2000, 60/30-min 36 days, 15/5/1-min 9 days (files data\history\idx-*-2026-10-27.json.gz). Missing: INDIAVIX (code 26017 returns nothing - need the right code) and NIFTYPOWER. REAL NIFTY (nifty_daily.py): last 3y 759 days FLAT 36%, NORMAL DOWN 18%, NORMAL UP 16%, TREND DOWN 16%, TREND UP 15%; 10y similar (trend days ~33%). CORRECTION of the stock-average study: gaps are mostly a coin flip on the real index - gap DOWN 0.5-1% bounced 65% in 3y but only 53% in 10y; gap UP 1%+ went with the gap only 44% in 10y -> NO gap rule. Robust: after a TREND UP day the next day GAPS UP 75-77% but then drifts DOWN intraday 55-60%; after TREND DOWN next day up intraday 53-59%. Wide-range days (>=1.5%) are trend days 70-76% of the time.
INFORMATION LIST to extract (daily, for rules later): day type label; gap (median N50 stock gap); Nifty move at 09:20/09:30/10:15; breadth at 09:20/09:30/10:15 (all
liquid stocks, also by sector); 1st-15-min reversal flag; first-hour range size; VWAP crosses (choppiness); pre-open market-wide buy/sell imbalance; India VIX if in the
extras; our result by day type and by direction vs breadth; best/worst stocks of the day and whether we had them (missed moves).
RULE CANDIDATES to test when we revisit: R1 size 0.5x (or skip) trades against 09:20 breadth; R2 manage open trades with 10:15 breadth (let with-breadth winners trail
wider, tighten against-breadth trades); R3 re-entry only in breadth direction; R4 later entries only on trend days in the trend direction (late shadow data);
R5 pre-open market-wide imbalance -> gap-fill vs gap-and-go day; R6 choppy-day detector (VWAP crosses / opening reversal) -> trade smaller.
DAILY: add each new day to the table in the 15:45 review.

## 🔁 REVISIT LIST — "GAP-UP STOCK X" (owner 25 Oct 16:12: "this needs a different rule, remember it and we will revisit it")
Stock X type = opened > 1% beyond yesterday's close IN the trade direction + first 5 min continue that way on high volume (gap-and-go).
Now: skipped (Proposal B) and recorded daily in the shadow list (sip-state gapSkipped). Owner wants a SEPARATE rule for these later.
Stock Y type (gap against, then turns on high volume, break of the 5-min level) = KEPT, current entry.
When the owner says "revisit gap stocks" / "stock X": bring the shadow-list results + tests (so far 32 trades ~0R; hint: yesterday closed near its high/low).
Owner 25 Oct 16:18 - DAILY in the 15:45 review, for every X stock: simulate the trade our rules would have made; for the ones that WORKED, list everything that was in their favour (gap held, yesterday's close position + trend, volume 5-min/10x, Nifty + sector direction, aggressive buyers/sellers at the breakout, order book, VWAP, time of breakout, news-like volume) and compare with the X stocks that failed -> build the X rule from that.
### Stock X shadow results (daily; simulated with our rules, size 0.5x as quality sizing would give)
| Day | X stocks (gap with, rvol) | Traded | Won | Net | What was in favour (winners) vs failed |
|---|---|---|---|---|---|
| 26 Oct | 9: CASTROLIND S 1.6% 38.9x, AUBANK S 4.5% 10.6x, KEC B 5.0% 8x, SBICARD S 1.4% 6.9x, TORNTPHARM B 1.3% 6.6x, KOTAKBANK B 2.0% 5.1x, SHRIRAMFIN S 3.8% 5x, BANKINDIA S 2.2% 5x, INFY S 3.1% 3.3x | 5 (CASTROLIND, AUBANK, SHRIRAMFIN, BANKINDIA, INFY - all SELL gap-downs) | 0 | -Rs2,717 (0.5x) | all 5 gap-down SELLs failed: the market reversed UP after 09:25 (V-day). Best R: CASTROLIND 0.96, SHRIRAMFIN 0.39, AUBANK 0.36. No winners yet to compare. |
| 27 Oct | 10 (9 BUY gap-ups on an up day + AEGISLOG S): MANKIND B 2.1% 38x, ITCHOTELS B 3.1% 31x, SONACOMS B 3.9% 24x, APLAPOLLO B 1.3% 15x, ATHERENERG B 2.6% 14x, MAHABANK B 1.2% 12x, TATACONSUM B 2.6% 10x, AEGISLOG S 5.1% 4.7x, NHPC B 1.2% 3.8x, CHOICEIN B 1.2% 3.7x | 9 (ATHERENERG twice) | 6 | +Rs2,451 (0.5x) | WINNERS: all BUYs WITH strong breadth (75%), mostly very high volume 10-38x (MANKIND +629, SONACOMS +717, APLAPOLLO +812, TATACONSUM +563, ATHERENERG re-entry +508, CHOICEIN +525). LOSERS: AEGISLOG SELL gap 5% against a buyers' market (-555), NHPC low volume 3.8x (-300), ATHERENERG first try (-448). Hint (2 days): X works when the gap is WITH breadth and volume is very high (>=10x); 26 Oct X were gap-down SELLs into a market that turned up -> all lost. |
| 28 Oct | 10: PPLPHARMA B 7.4% 63x, ONESOURCE B 1.7% 46x, PGEL B 1.9% 27x, LT B 4.2% 20x, ACUTAAS B 1.6% 15x, AWL S 3.4% 11x, OLAELEC S, WAAREEENER S, PAGEIND S, SAIL S | 5 | 1 (AWL S +446) | -Rs503 (0.5x) | buys on a MIXED-breadth day (41-51% in the first hour) failed -> supports the hint: Stock X only with STRONG breadth (>=65-70%). |
| 29 Oct | 7: CUB B 3.3% 22x, JSWENERGY B 1.7% 13x, UNITDSPR B 1.1% 13x, HYUNDAI B 1.7% 8.5x, ADANIPORTS B 1.4% 7.9x, ECLERX S 3.5% 6.7x, BSOFT B 2.4% 5.9x | 6 | 3 | -Rs253 (0.5x) | up day but breadth only 53-58% in the first hour (not strong) -> gap buys mixed; again: Stock X needs STRONG breadth. |
| 30 Oct | 8 (7 SELL gap-downs + TRENT B) | 4 | 1 (SUZLON S +1,126) | +Rs500 (0.5x) | sells WITH strong sellers' breadth (22-30%) -> small plus; mixed. |
NEXT WEEK (26-30 Oct) focus: (1) run Proposal B live on paper; (2) monitor WHERE B FAILS (every losing B trade: why - entry fault / market turned / false alarm) to prune it further; (3) the X-stock study above. Report both in every daily review and the Saturday review.

## 🧠 EXPERT AUDIT (Claude, 25 Oct 16:40) - standing work list (status updated in reviews)
1. DATA: only 9 days of 1-min -> results uncertain. Get months of history (Zerodha Kite Connect), keep daily recording. [todo: sign-up steps]
2. PRE-OPEN 09:00-09:15 [DONE 25 Oct: recorder writes data\preopen-DATE.csv from Mon 26 Oct - price, volume, bid/offer, buy/sell waiting, circuits, yesterday close]. Study once a few days are recorded.
3. POSITION SIZE by setup quality. [LIVE from 26 Oct, owner "yes" 16:51; TESTED 25 Oct, tools/backtest/v5/audit.py, 9 days, live entry B+top10, trail 1R] base +31.7R (46 trades, worst day -1.2R). 1.5x risk for gap-reversal stocks with rvol>=5x, 0.5x for stocks gapped 0-1% our way, 1x others: +39.9R, per-R-risked +0.79 vs +0.69, worst day -0.6R; better on build days (+20.6 vs +17.9) AND check days (+19.3 vs +13.7). -> PROPOSED. (1.5x all reversals: +44.5R but more risk.)
4. EXPOSURE CAP per direction. [TESTED] max 3 open same direction: +27.0R (worse); max 5: no change. -> rejected for now.
5. AFTERNOON setups [TESTED 25 Oct, afternoon.py]: day high/low break after 13:30 -1.6R, 11:30-13:30 range break -3.1R, VWAP reclaim -7.2R (all lose, 33-43% winners) -> rejected; stay morning-only.
6. PARTIAL PROFIT booking. [TESTED] half at +1.5R: +27.3R, +2R: +30.6R, +3R: +32.0R vs +31.7R -> no gain, rejected.
7. SAFETY: circuit limits now read from the feed (parse.mjs upCkt/loCkt/prevClose). Engine rule circuitSafety (skip entry if the circuit in our direction is < 2% away) LIVE from 26 Oct (owner yes 16:51). ASM/GSM/F&O-ban lists: need a daily NSE source - todo. Spread/depth check: todo.
8. Old v4.2 paper trading SWITCHED OFF (owner yes 16:51; paper-trader V42_PAPER=false, redeployed by Lovable 25 Oct 16:55 from 18fff76, 1 credit; verify Mon 26 Oct: no new v4.2 paper trades). Feed/Sharekhan health alerts stay.
9. LATE STOCK IN PLAY (owner question 16:51): a stock whose 5-min volume suddenly spikes to 5-10x at any time of day (news) - not caught now (picks only at 09:20). TESTED 25 Oct (tools/backtest/v5/late*.py, 9 days, 1-min, costs in): REJECTED for now. 576 variants of spike from 10:15: only 24% profitable, median -6.7R (early spikes = noise). Spikes from 11:15-13:15 only: 180 variants, 38% profitable, median -2.5R; good only in a narrow 12:00-13:00 window (best cell +12.7R on 24 trades, but the neighbours lose) = luck, not a rule. Compare SIP morning: 78% of variants profitable. Next: shadow-record afternoon spikes live (no trades) and retest when we have 20+ days. OWNER IDEA 25 Oct 17:13: later entries only when entry rule (spike + break) AND base favour signs agree, exits unchanged. Tested (late4.py, 5 of 6 signs - book not in 1-min data): no gate 53% of variants profitable, median +0.9R; >=3 signs 50%, +0.2R; >=4 signs 67%, +1.7R (best); all 5 39%, -4.0R. Win rate stays ~48%: the signs help a little, not enough for a rule. OWNER 17:14: MONITORING ONLY, not a rule; analyse and decide next weekend (31 Oct/1 Nov). Plan: shadow log on laptop = virtual trades (spike + break + all 6 live signs incl. book/flow), same exit rules, no paper trades. BUILT + INSTALLED 25 Oct 17:30 (owner 'do it' 17:19): tools/live-feed/late-shadow.mjs, SIP_RULES.lateShadow=true. Spike from 10:15-14:30 bars = 5-min volume >= 3x normal (median turnover/price/375*5) + move >= 0.3%; break within 15 min; virtual trade for EVERY break with its sign score; rule_ok = spike >= 5x AND >= 4 of 6 signs. Files data\late-spikes-DATE.csv, data\late-shadow-DATE.csv; day summary line on ntfy. Proven harmless: replay 22+23 Oct live trades identical with shadow on/off. Replay of the shadow itself 22+23 Oct: 204 virtual trades, 28% won, -Rs105.9k; rule_ok 49, 35% won, -Rs23.6k; rule_ok after 11:00: 24, 33% won, -Rs9.3k (early evidence AGAINST later entries). LATE SHADOW 30 Oct: 129 virtual (BUY 74: 28 won -13,252; SELL 55: 22 won -17,381) -> 6 days of losses, idea dropped (data only). LATE SHADOW 29 Oct: 115 virtual (BUY 76: 33 won -6,355; SELL 39: 18 won -10,239), rule_ok 26: 12 won -6,757 -> 5 days of losses. LATE SHADOW 28 Oct: 105 virtual (BUY 57: 22 won -8,860; SELL 48: 10 won -27,376), rule_ok 28: 9 won -2,377 -> 4 days of losses. LATE SHADOW 27 Oct: 155 virtual (BUY 92: 33 won -6,801; SELL 63: 22 won -20,885), rule_ok 53: 22 won -10,012 -> later entries keep losing (3 days). LATE SHADOW DAILY: 26 Oct live: 87 virtual, 39 won, -Rs12,126; rule_ok 15, 5 won, -Rs8,146; by spike time 10:15-11 -Rs14,463 (36), 11-12 -Rs903 (16), 12-13 -Rs1,858 (16), 13-14:30 +Rs5,098 (19); by signs 3: -Rs1,404 (12), 4: -Rs9,404 (22), 5: -Rs4,484 (29), 6: +Rs3,142 (23). DAILY REVIEW 26-30 Oct ALSO: stage data\late-shadow-DATE.csv + late-spikes-DATE.csv, add a row per day (n, rule_ok n/won/net, by time bucket, by sign score); WEEKEND 31 Oct/1 Nov: owner decides later entries with these numbers.

### E5b RE-ENTRY RULE v2 (owner 26 Oct 18:05 + 'do it' 18:28, LIVE from 27 Oct)
One re-entry per stock after a losing exit (best < 1R), re-armed when the price is back inside the opening range, break again before 10:15 AND SIGN 3 ON TIME is a MUST (volume of the last 60 s incl. the minute in progress >= 1.5x the stock's median minute volume since 09:20, price moved our way over the last ~2 min; checked on every tick) + at least 3 of the other 5 signs (flow, book, VWAP, lows/highs, Nifty). Old sign 3 (3 closed minutes vs whole-day average, up to 2 min late) kept only as 'slowVolume' for comparison. Replay 22/23/26 Oct: 0 / -Rs365 (WELCORP waited 12 min) / 0 vs old rule. ENTRY MONITOR: every first entry records sign3_burst_plus3 (would it pass this rule?) in sip-trades CSV -> decide for entries next week.

### EXIT TEST 26 Oct (owner option 2: 'volume faded' sign) - tools/live-feed/smart-warn.mjs fadeOn/fadeAlone (OFF by default), tools/backtest/replay-rules.mjs
fade = last 3 closed minutes average volume < 0.6x the stock's median minute volume since 09:20 AND no progress our way in those 3 minutes.
Replay 22/23/26 Oct (17 trades): now +Rs3,658 | fade as 7th sign +Rs4,157 | fade counts as order-flow: same | FADE ALONE while in loss (R<=0) -> stop 0.3R from price: +Rs5,122 (+Rs1,463; 26 Oct -4,067 vs -5,508; avg loss -848 vs -969; biggest -1,652 vs -1,702; no day worse) | fadeX 0.5 same | only below -0.3R: +Rs4,258. Trades changed: J&KBANK re -1,702 -> -861, INDUSINDBK -544 -> -314, SWIGGY re +492 -> +862. OWNER 'do it' 26 Oct 18:48 -> LIVE from 27 Oct (SMART fadeOn/fadeAlone true, fadeX 0.6, fadeAloneR 0); replay with it on: 22 -86, 23 +9,274, 26 -4,067. Exit rule X3f. Review every fade exit daily (did the trade recover after?). OWNER IDEA 26 Oct 18:58: fade ALONE also on winners -> trail 0.3R. TESTED (fadeAloneProfit, off): 3 days +Rs2,782 vs +Rs5,121 (-Rs2,339): cut J&KBANK 23 Oct at 2.06R (+Rs2,325) instead of 4.2R (+Rs4,622), HAVELLS 3,454->3,120; quiet pauses on winners are normal. Claude advised NO; not live.

### E6 TRADE WITH BREADTH (owner 26 Oct 23:45 'go as per breadth, not against it, monitor the skipped ones, build a filter later'; 27 Oct 00:08 'we want rules to go in')
Breadth = % of liquid stocks (median turnover >= Rs25 cr) above their 09:15 open, live on every tick. BUY only if breadth >= 45%, SELL only if <= 55% (45-55 mixed = both). Skipped first entries -> virtual trades with the live exit rule (breadth-shadow.mjs, data\breadth-skipped-DATE.csv); re-entry attempts against breadth are simply not taken. Tests: 9 days 1-min (breadth_rule.py): +31.8R vs +31.7R, losing trades 12 -> 6, check days +17.4 vs +13.7. Tick replays with all live rules: 22 Oct -86 = -86; 23 Oct +9,274 -> +10,236 (CHOLAFIN buy skipped, would have lost -962); 26 Oct -4,067 -> -214 (BPCL, J&KBANK, SWIGGY buys at breadth 40-43% skipped, all would have lost), losers 6 -> 2. 3-day total +5,121 -> +9,936. Built 27 Oct 00:20, install when the laptop is linked. WEEKLY: study the skipped list (which against-breadth stocks would have won and why).

### EXIT TEST 27 Oct (owner: 'exit closer to 0 loss'; after PATANJALI -1,383) - 4 tick days 22/23/26/27, all live rules incl. E6, options OFF by default in sip-engine
now +10,337 (losers 5, avg -667, worst -1,383, winners +13,674) | breakeven at +0.5R +5,392 (cuts winners to 8,685 -> REJECTED again) | breakeven 0.7R +8,873 | FAST DROP (tick level: fell >=0.5R within 60 s while in loss -> stop 0.3R from price) +11,104, worst -1,039, avg loss -514, winners untouched | fast drop 0.7R = no change | STALL (10 min, best < 0.5R, in loss -> stop 0.3R from price) +10,425 | stall 5 min +10,731 | absorb (heavy volume no progress) no effect | FAST DROP 0.5R/60s + STALL 10 min = BEST +11,192 (+855), avg loss -496, worst -1,039, winners unchanged -> OWNER 'do it' 27 Oct 16:43: LIVE from 28 Oct as X3g FAST DROP + X3h STALL (rules fastDropR 0.5, fastSec 60, stallMin 10, stallBest 0.5; phone note on each cut; sip-trades column early_cut). Re-check with breadth fix: 4 days +10,337 -> +11,192. PATANJALI only -1,383 -> -1,039 (drop too fast): near-zero needs ENTRY filters (narrow opening range < 0.5% = stop inside noise; thin stocks = slippage) - test Saturday.

## 🔍 SIGNS-AT-ENTRY STUDY (owner 25 Oct 16:35) - for pruning entry + re-entry
Every trade (first entry AND re-entry) now records the 6 favour signs present at entry (data\sip-trades-DATE.csv: signs_at_entry, reentry, gap_with_pct, tightened). Daily review: compare trades that went UP (winners, best R) with those that went DOWN - which signs (or other factors: gap, rvol, time, range width, market, sector) were present in each group; especially re-entries that matched 3 signs and still failed. Goal: prune the rule (which signs must be present). Weekly review: the table across all days.

Day table (signs at entry -> result):
| Day | Winners (signs) | Losers (signs) | Note |
|---|---|---|---|
| 26 Oct | IDFCFIRSTB S flow+book+vwap+market; SWIGGY B(re) flow+book+vwap+lows+market; CGPOWER S book+vwap+lows+market | J&KBANK B ALL 6; SWIGGY B flow+book+vwap+lows; BELRISE S 5 (no volume); BPCL B 5 (no lows); INDUSINDBK B 5 (no volume); J&KBANK B(re) 5 | losers had MORE signs (avg 5.2) than winners (4.3) - the opening dip hit all BUYs; signs do not protect against a market turn. |

## ⏸ ENTRY WORK PARKED (owner 25 Oct 14:26): "first let me complete the EXIT, then we work on ENTRY - when I say let's do entry, remind me"
When the owner says "let's do entry": remind him of the pending entry proposals from the 24 Oct weekly review:
A = one re-entry after a stop-out (+Rs35,300 vs +Rs28,600 on 9 days); B = skip stocks gapped >1% in the trade direction + top 10 + re-entry (47 trades, 74% winners, +Rs32,200, 12 losing trades vs 29) - Claude recommends B. Also the order-book finding (crowd already on our side -> trades lost).
Until then: no entry changes; focus = exit rule "trailing stop + smart warning".

## 📝 LATER WORK LIST — Claude must remind the owner of these (added 17 Oct)
| # | Item | When / trigger |
|---|---|---|
| L1 | **Delivery / trade-to-trade (T2T) stocks** — owner wants to look at this later: T2T stocks allow no intraday (full payment, shares arrive T+1, sell from next day, no short selling, same-day sell = short-delivery auction penalty). Possible separate "short-term delivery" strategy, NOT intraday. For now our intraday rule skips them (C2). | After the intraday rules are proven (stage 5) — remind the owner |
| L2 | **Watch-list filter** (ASM/GSM, T2T, F&O ban, Sharekhan intraday-blocked) — build when scanning the 500 stocks | Before the 500-stock scan goes live |
| L3 | **Range trading v2** (multi-day range list, ranges held ≥ 2 h, bands ≥ 1.2%, flat-market days only) | When 2–3 weeks of 500-stock recordings exist |
| L4 | **Ranking by expected profit ÷ risk** (intent 7a2) + compare by daily movement % and price band (7a) | After 2–3 weeks of 500-stock data |
| L5 | **Years of 1-minute history** (Zerodha Kite Connect ~₹500/month, or Angel One) — owner prefers no hassle for now | If the rules look promising and we want faster proof |
| L6 | **Sharekhan support questions** (longer history? date range? max stocks per stream? Nifty code?) — owner to send | Any time |
| L7 | **Lovable support**: GitHub-push builds fail since 6 Oct though the code builds cleanly on GitHub Actions (4 ways) | Optional; screens now on GitHub Pages |
| L8 | **~200 F&O stocks for signals** (past-candle store + scout change; one Lovable message) | After v4.1 is live and stable |
| L9 | **Nifty / sector index prices**: verify they arrive via "NC<code>" (Mon 19 Oct check), then use Nifty for the market filter and as a market-fall exit | Mon 19 Oct, then build |
| L11 | **MUST before real money — stop order at the broker:** right after every real entry, place a stop-loss order with Sharekhan (sits at the exchange, works even if laptop/app/internet fail); our app only MOVES it up (break-even, profit lock, trailing). | Before stage 6 (first real trade) |
| L12 | **MUST before real money — reliable feed:** move the price feed from the laptop to an always-on cloud computer (or add a backup); 16 Oct showed a laptop restart stops everything. | Before stage 6 |
| L13 | **MUST before real money — risk guards:** block watch-list stocks (L2), stop all trading after the daily loss limit, max open trades / money at risk, warning before risky orders (like Zerodha's Nudge). | Before stage 6 |
| L14 | Nice to have: tax and P&L reports (like Zerodha Console); buyers/sellers (order-book) view per signal. | Later |
| L15 | **Tick-level list (⚡ section above)** — owner marked it to revisit | When the owner says "tick list"; T1 tonight, T2 next |
| L10 | Small fixes: `start-feed.bat` uses `>/dev/null` (old start-feed only); old `stocks` price strip is stale (fed by an old job); clean up old `live_candles` rows monthly (database size) | Low priority |

---

## 🧭 AGREED PLAN — strategy & build order (agreed 2026-10-08, READ THIS FIRST)

**Goal:** maximum money = highest profit per rupee risked, with a worst case small enough to keep trading through bad weeks. Real money only after paper trading proves it.
**Standing rules:** (1) no rule goes live unless it improved BOTH back-test data sets and both halves; (2) the owner approves every change to live rules; (3) re-run the back-test weekly as live days accumulate; (4) every stage ends with a gate — don't start the next stage until it passes; (5) update this section when a stage finishes.

| Stage | When | What gets built / done | Gate to pass |
|---|---|---|---|
| **0 — Plumbing check** | Thu 8 Oct, market hours | Reconnect Sharekhan before 09:00, ONE feed from ~09:00, dry run ~09:30 (current scout, no rule changes). Owner: tell Claude the real Sharekhan intraday brokerage rate | Live prices match the app; scout reads live candles without errors |
| **1 — Rule set v4 live (watch/paper only)** | Thu 8 Oct evening – Fri 9 Oct | **Also Thu evening (agreed 8 Oct):** expand the scout universe + feed from 49 to ~200 liquid F&O stocks (feed-gateway allowlist, scrip codes, scout batch cap, history) so Friday's feed records 200 stocks — only if Thursday's dry run passes. Build v4 into `scout-signals` as switches (same code as the back-tester): market filter, relative strength, beyond yesterday's high/low, volume (day ≥1.2× OR burst ≥2× OR rising 3), entries 10:00–14:00, top 3, 1 trade/stock/day, max 10/day, −Rs 2,000 day stop, stop 2×ATR / target 2R, profit lock (no-loss at +1R, +0.75R at +1.5R), trailing 1.5×ATR, square-off 15:15. Lovable deploys; create the every-minute job. **Feed:** start SAVING order-book fields (total buy/sell qty, best bid/offer) and index prices (Nifty 50, Bank Nifty, sector indices, India VIX — Sharekhan codes to be verified) | Signals page fills by itself; signals match what the back-tester would pick on the same candles |
| **1b — AUTOMATIC paper trading (owner, 8 Oct)** | Fri 9 – Mon 12 Oct (moved forward from stage 4) | A `paper-trader` function run every minute 09:15–15:30 by a scheduled job, no human needed: opens a paper trade for every new signal (fill = next live price + slippage + full costs), manages it every minute with the SAME exit rules as the back-test (initial stop, profit lock, trailing, 15:15 square-off, daily loss stop, max open/per day), closes trades when signals change or exits trigger, and writes everything to the journal. **REAL-MONEY trading stays MANUAL** — the app never places a real order unless the owner deliberately switches that on later (stage 6). Owner only checks results (phone is fine) | Paper trades open/close by themselves through a whole day; journal and P&L match the rules |
| **2 — Whole-market funnel** | Weekend 10–11 Oct | Daily "tradeable list": scan ALL NSE stocks, keep liquid ones (avg turnover ≥ Rs 20–50 cr, price ≥ Rs 50), exclude ASM/GSM, trade-to-trade, F&O ban, non-intraday stocks (data sources to confirm) → ~300–600 stocks; feed expanded to that list (test Sharekhan's ~1,000-symbol cap); history download (30-min + daily) for the wide list; stock → sector map | Feed runs a full day on the wide list without gaps; tradeable list refreshes each morning |
| **3 — Strategy v5 rebuild (back-test)** | Week of 12 Oct | Replace the generic RSI/MACD vote with 3 explicit setups: (a) momentum breakout of stocks in play (yesterday's high/low, opening range, VWAP reclaim), (b) VWAP pullback in a trending stock, and (c) **range trading (owner's idea, 8 Oct): stocks that loop between price X and Y** — detect a range with ≥ 2 touches at the top and bottom, flat VWAP, low efficiency ratio; BUY near the bottom on a rejection candle with selling volume drying up, target just below the top; SELL near the top the reverse; stop just outside the range; only if the range is wide enough to beat costs (≥ ~0.8%); if the range breaks with volume, switch to the breakout setup. **Both directions (owner, 8 Oct):** at X buy → exit near Y; at Y, only on a rejection candle, also open a SHORT → cover near X, and repeat. Limits: max 2 round trips per stock per day (each touch makes a break more likely), stop the stock for the day after one stop-out, each flip must clear costs, short side only when the market filter is not strongly up (long side only when not strongly down), shorts only in stocks allowed for intraday shorting; the 'one trade per stock per day' rule does not apply to this setup. Used mainly on range days (day-type detection). NOTE: today's chop filter SKIPS exactly these stocks. Rank by setup quality (unusual volume × relative strength × stop distance). Thesis stops (exit when the level/VWAP/market breaks; ignore dips that hold). Book half at 1.5–2R, trail the rest. Risk-based position size (same rupee risk per trade). Sector rotation (strongest stock in strongest sector / weakest in weakest), max 2 trades per sector, day-type detection (trend vs range day), avoid first 15 min and lunch chop, daily trend from real daily candles. Walk-forward test vs v4 on the wide universe | v5 beats v4 on both data sets and both halves, with a smaller worst losing run |
| **4 — Paper trading + journal** | Week of 12–19 Oct (parallel to 3) | Paper-trade engine: next-price fills + slippage + full costs, trade journal (every signal/trade with its reasons and indicator snapshot), results screen (win rate, avg win/loss, net per trade, drawdown, by setup/hour/sector). Pre-market plan (Gift Nifty, pre-open data) and stocks-in-play scanner (gap, unusual volume, NSE announcements/results) — data sources to confirm | Paper results tracked automatically every day |
| **5 — Prove it** | 2–4 weeks of paper trading | Weekly re-test on the growing data; evaluate order-book pressure and index/sector/VIX context on the recorded data; keep only what helps | Positive net result after costs over 100+ paper trades, worst losing run acceptable |
| **6 — Real money, small** | After stage 5 passes | Order placement via Sharekhan with manual confirm, smallest size, daily and weekly loss limits; check SEBI/Sharekhan rules for API trading first | Live results match paper results |
| **7 — Scale** | Later | Move the feed to an always-on server; ML on the journal data; size up slowly; multi-user only after legal check | — |

**Decisions needed from the owner:** ~~brokerage rate~~ → 0.03% per side (decided 8 Oct) · trading capital and risk per trade (Stage 3) · short selling allowed? (assumed yes, intraday) · use intraday margin/leverage? (not before Stage 6).
**Ideas parked for later (agreed useful, not scheduled):** limit-order execution rules · weekly loss limit · bigger size for A+ setups · ML model.

---

## 📘 RULEBOOK — every trading rule we decided, by implementation stage (2026-10-08)

This is the single list of rules. Evidence for each tested rule is in the dated back-test sections further down. Earlier lists (the 19-item "strengthening plan", the phase backlog) are folded in here. Status: ✅ IN (tested, kept) · ❌ OUT (tested, dropped) · 🔜 TO BUILD/TEST (stage shown) · 👁 LIVE-ONLY (cannot be back-tested; judge on paper).

### A. Rule set v4 — tested, goes live in Stage 1 (watch/paper only)
Back-test v4 vs the original rules: 5-min (4 days) +Rs 5,452 vs −Rs 47,771 baseline · 30-min (20 days) +Rs 14,232 vs −Rs 43,366. Small sample, many variants tried → paper first.

| # | Rule | Exact setting | Status |
|---|---|---|---|
| A1 | Timeframe | 5-minute candles, scout re-runs every minute (includes the forming candle) | ✅ |
| A2 | Market filter | BUY only when the market (average of scanned stocks, later Nifty) is up on the day; SELL only when down | ✅ best single rule |
| A3 | Relative strength | BUY only if the stock is up more than the market; SELL only if down more | ✅ |
| A4 | Key level | BUY only above yesterday's high; SELL only below yesterday's low | ✅ |
| A5 | Volume (mandatory, any one) | today's volume so far ≥ 1.2× its usual by this time of day (5-day average) OR the last candle ≥ 2× usual for its slot (burst) OR slot volume rising 3 candles in a row with today ≥ 1.0× | ✅ |
| A6 | Direction votes | trend + MACD line + VWAP, ≥ 2 agree, none against; chop filter (efficiency ≥ 0.3); RSI guard (no BUY > 75, no SELL < 25) | ✅ kept for now — **weak on its own (zero edge before costs); replaced by setups in Stage 3** |
| A7 | Entry time | new entries only 10:00–14:00 | ✅ |
| A8 | How many | top 3 per decision · one trade per stock per day · max 10 trades per day · max 10 open | ✅ |
| A9 | Daily loss stop | no new trades after the day's closed trades lose Rs 2,000 | ✅ safety |
| A10 | Entry price | next candle's open (no chasing the signal candle) | ✅ |
| A11 | Initial stop / target | stop = max(2×ATR, 0.25%) ; target = 2× the stop distance | ✅ |
| A12 | Profit lock | at +1× stop distance → stop to entry + costs (no-loss); at +1.5× → lock +0.75× | ✅ owner's idea, raised win rate to ~60% |
| A13 | Trailing stop | stop follows the best close by 1.5×ATR, never loosens | ✅ |
| A14 | Square-off | everything closed at 15:15 | ✅ |
| A15 | Costs in every test | brokerage 0.03%/side (owner confirmed 8 Oct: use 0.03%), STT, exchange, SEBI, stamp, GST, slippage 0.02%/side | ✅ |

### B. Tested and dropped (can be revisited with more data)
| Rule | Why out |
|---|---|
| Old volume rule (last 2 candles vs previous 20 of the same day) | measured time of day, not interest → replaced by A5 |
| "Volume rising candle-to-candle" alone; ranking by volume | hurt / no effect |
| Time stop (all, 90/180 min; losers-only 60/120 min) | always worse — trades need time to reach target |
| Exit at first weakness (reversal candle / below VWAP; volume fade) | exited too early, price usually continues → replaced by A12 profit lock |
| Daily trend from a 5-day average | worse — too crude; **re-test with real daily candles in Stage 3** |
| Gap filter (skip >1.5% gaps) / trade only if gap holds | no effect |
| Opening-range breakout (as filter or as alternative level) | inconsistent between data sets → off |
| Yesterday's-close filter | inconsistent → replaced by A4 |
| Entry window starting 09:30 | no help; 10:00 start is better |

### C. To build / test, by stage
**Stage 1 (Thu 8 – Fri 9 Oct)** — put section A into `scout-signals` as switches (same logic as the back-tester); every-minute job; feed starts SAVING: total buy qty / total sell qty, best bid / offer, and index prices (Nifty 50, Bank Nifty, sector indices, India VIX — codes to verify). 👁 Alerts on the Signals page when the feed stops or the Sharekhan login expires.

**Stage 2 (weekend 10–11 Oct) — whole-market funnel**
| # | Rule |
|---|---|
| C1 | Scan ALL NSE stocks every morning; keep tradeable ones: average daily turnover ≥ Rs 20–50 crore, price ≥ Rs 50 |
| C2 | Exclude ASM/GSM lists, trade-to-trade series, F&O ban list, stocks Sharekhan does not allow for intraday (data sources to confirm) → ~300–600 stocks |
| C3 | Feed on the whole tradeable list (test the ~1,000-per-connection cap); history download (30-min + daily) for back-tests; stock → sector map |

**Stage 3 (week of 12 Oct) — strategy v5 (back-test against v4; keep only what wins on both data sets and both halves)**
| # | Rule |
|---|---|
| C4 | **Stocks in play first:** shortlist 20–40 stocks with unusual volume + gap / news / new high-low + strength vs market and sector; full analysis only on these, trade the top 3 |
| C5 | **Setup 1 — Momentum breakout:** stock in play breaks a key level (yesterday's high/low, opening range, VWAP reclaim) with volume, in the market's and sector's direction |
| C6 | **Setup 2 — VWAP pullback:** trending stock dips to VWAP on falling volume, bounces on rising volume |
| C7 | **Setup 3 — Range trading (owner's idea):** stock looping between X and Y (≥ 2 touches each side, flat VWAP, low efficiency). BUY near X on a rejection candle with selling volume drying up → exit just below Y; at Y, only on a rejection candle, SHORT → cover just above X. Max 2 round trips per stock per day; after one stop-out stop that stock for the day; stop just outside the range; range ≥ ~0.8–1% to beat costs; short side only if market not strongly up (long side only if not strongly down); shortable stocks only; if the range breaks with volume → switch to Setup 1 in that direction. "One trade per stock per day" does not apply |
| C8 | **Day type:** detect trend day vs range day (first hour range + how many stocks rise vs fall). Trend day → setups 1–2; range day → setup 3; unclear → trade less |
| C9 | **Ranking by setup quality:** unusual volume × relative strength × closeness of the logical stop (replaces the RSI/MACD points score A6) |
| C9b | **Confidence grade (owner asked 8 Oct for 'sure' stocks — nothing is sure, so show agreement):** A+ = every rule agrees (market, sector, volume burst, key level, in play); A = most agree; B = watch only. Trade A+/A; later slightly bigger size for A+. **Timing with ~600 stocks:** feed real-time; history fetched once pre-market (~08:45, ~5 min); signals within ~1 min of each 5-min candle; pre-market watchlist 09:00–09:15; first tradeable signals ~09:45–10:00 |
| C9c | **Early A+ list (owner, 8 Oct):** 09:20–09:45, flag the 2–3 stocks where rules already strongly agree (gap with market + sector, first-candle volume ≥ 3× usual, beyond yesterday's high/low, holding above open and VWAP). Entry only for A+, only on the first pullback that holds or the opening-range break, never the first candle. Back-test first (early entries lost most in v1–v3); if it doesn't earn, the early list stays watch-only |
| C10 | **Thesis stops:** stop where the idea is proven wrong (back below the breakout level / VWAP / range edge, or the market turns); dips that hold the level are ignored |
| C11 | **Let winners run:** book half at 1.5–2× the stop distance, stop to no-loss, trail the rest to the structure break or 15:15 |
| C12 | **Position size by risk:** same rupee risk per trade (0.5–1% of capital — owner to decide); tight stop = more shares |
| C13 | **Sector rotation:** BUY the strongest stock in the strongest sector, SELL the weakest in the weakest; max 2 open trades per sector |
| C14 | **Higher timeframe:** trade 5-min setups only in the direction of the hourly and daily trend (re-test daily trend with real daily candles, 20-day average) |
| C15 | **Avoid times:** first 5–15 minutes, lunch chop (~12:30–13:30, to test), results/news minutes for that stock |
| C16 | **Over-fitting guard:** tune on earlier days, judge on later unseen days (walk-forward); keep only rules that win in both halves |

**Stage 4 (week of 12–19 Oct) — paper trading + journal**
| # | Rule |
|---|---|
| C17 | Paper fills at the next real price + slippage + full costs — **automatic, runs all day without the owner (built in stage 1b)**; real money manual only |
| C18 | Journal: every signal and trade with its reasons and an indicator snapshot (training data for ML later) |
| C19 | Results screen: win rate, average win/loss, net per trade, worst losing run, by setup / hour / sector / day type |
| C20 | 👁 Pre-market plan 09:00–09:15: Gift Nifty, global cues, pre-open data → watchlist before the bell (data source to confirm) |
| C21 | 👁 News / results / announcements feed for "in play" (NSE announcements — source to confirm) |

**Stage 5 (2–4 weeks of paper) — prove it**
| # | Rule |
|---|---|
| C22 | 👁 Order-book pressure: buyers ≫ sellers + rising volume as confirmation (from data saved since Stage 1) |
| C23 | 👁 Real index context: Nifty / sector index / India VIX instead of the 49-stock average |
| C24 | 👁 Spread check: skip stocks whose bid-offer gap is wide |
| C25 | 👁 Special days: expiry, budget/policy days, big gap days → smaller size or no trade |
| C26 | Weekly re-test of every rule on the growing data; pass mark: positive net after costs over 100+ trades |

**Stage 6 (after Stage 5 passes) — real money, small**
| # | Rule |
|---|---|
| C27 | Orders via Sharekhan with manual confirm; limit orders near the price, not market orders |
| C28 | Smallest size; daily AND weekly loss limits; overall exposure cap (max open trades and max total money at risk) |
| C29 | Intraday margin/leverage only after real-money results match paper |
| C30 | Check SEBI / Sharekhan rules for API trading before going live |

**Stage 7 (later) — scale:** feed on an always-on server · ML model trained on the journal · bigger size for A+ setups · size up slowly (compounding) · multi-user only after a legal check.

### E. Trading playbook — what we do once the app gives signals (agreed 8 Oct)
- **Paper phase (stages 1–5): take EVERY signal** on paper, exactly as given. No picking favourites — honest statistics need all of them.
- **Real money (stage 6+): NOT every signal.** Only A+ (A later, if paper shows A also earns) · max 3 open trades · max 2 per sector · same rupee risk per trade (0.5% of capital to start) · position size = rupee risk ÷ stop distance · daily loss stop, then done for the day.
- **Follow the exits mechanically:** initial stop, profit lock, trailing, 15:15 square-off. Never widen a stop, never average down a loser, never re-enter in anger after a stop ("revenge trade"), never hold intraday positions overnight.
- **Journal + weekly review:** every trade's reason and result; change rules only through the back-test + owner approval.

### F. Learning loop — how the app learns from mistakes (agreed 8 Oct)
1. **Record:** every signal and trade with its reasons (which rules fired, setup, grade, market/sector state, volume, time) and its outcome.
2. **Classify every loss by cause** (weekly): fake breakout · against the market/sector · low volume · bad time of day · stop too tight · news shock · range day traded as trend day · rule bug.
3. **Find patterns:** a cause that repeats across many trades (not one bad day) becomes a candidate fix.
4. **Test the fix** in the back-tester on old AND new data (walk-forward); keep it only if it helps both.
5. **Owner approves → deploy → keep measuring.**
6. **Later (stage 7): ML** trained on the journal suggests weights/filters; same test-and-approve gate.
Guardrails: never change a rule because of 1–2 losses; minimum ~30 trades of a pattern before acting; the app never rewrites its own live rules without the test + approval (self-changing systems over-fit and blow up).

### D. Process rules (always)
00. **Owner's rule (16 Oct) — approval before every action:** when Claude has control of the owner's computer/browser, it first states the exact action and its purpose, then waits for the owner's "do it"; one action at a time; never logs in, never places real trades or moves money, never deletes files, never touches anything outside the project. 0. **Owner's request (8 Oct): every task Claude gives the owner states its PURPOSE — what it does and what we achieve by it.** 1. No rule goes live unless it improved BOTH back-test data sets and both halves. 2. The owner approves every change to live rules. 3. Re-test weekly. 4. One trading feed only. 5. Never paste tokens in chat. 6. Update this rulebook whenever a rule changes status.

---

## 🗺 MASTER PLAN & FEATURE BACKLOG (single source of truth — read this first)

**Intent (never lose sight of this):** an app that scans many stocks, decides which to BUY/SELL using technical analysis (later news and wider market context too), exits fast to cut losses and lock profit, learns from its own results, and — if the evidence supports it — earns money for the owner, and later for other users with their own brokers. **Loss avoidance (added 2026-10-07):** it comes mainly from risk rules, market context and tested filters, NOT from piling on more indicators. Every strengthening step below is added one at a time, as an on/off switch, and kept only if net-of-cost paper results improve.

**Honest limits:** no system avoids all losses; most retail intraday traders lose money (SEBI: 71% in FY23); costs matter; not a financial advisor.

**How we work (rules):** one step at a time · every claim backed by evidence (logs, code, test output) · validate before scaling (paper-trade before real money, real money before ML or WebSocket) · `git pull` before editing (Lovable's AI also edits the repo) · after pushing, tell Lovable to deploy the changed edge functions · never paste secrets/tokens in chat · update this file after every step.

**Status key:** ✅ done and verified live · 🟡 built, not yet verified live · ⬜ not started

### What exists today
| Capability | Status | Notes |
|---|---|---|
| Login, pages wired to the real database | ✅ | Signals/Watchlist/Manual Trades/Dashboard/Performance |
| Sharekhan connection (AES-256-GCM token exchange) | ✅ | Login expires ~8h; reconnect each morning before 09:15 IST |
| Simulator mode + Trade button → simulated trade | ✅ | Verified with a real INFY.NS trade |
| Stock master list (7,551 rows in `scripcodes`) + daily sync job (08:45 IST weekdays) | ✅ | Sync run confirmed; scheduled job created by Lovable |
| Sharekhan candle API access (labels, response shape) | ✅ | `5minute` etc. verified by live probe; parser fixed for `qty`, D/M/YYYY, oldest-first |
| Scout v2: scan 49 stocks → score → rank (uncapped score) → BUY/SELL + ATR levels → write `signals` | 🟡 | Dry runs verified on Thu 1 Oct data (5 prices match the Sharekhan app exactly). Never run on live intraday data; NOT scheduled (see 2026-10-05 finding) |
| Freshness / holiday guard (`asOf`, skips data not from today or >15 min old) | ✅ | Worked as designed on Mon 5 Oct: skipped every stock because Sharekhan's REST candles were stale |
| Live feed: laptop program + `feed-gateway` function + `live_candles` table | ✅ | Full day verified Wed 7 Oct: 49 stocks, 09:40–15:29, 3,429 five-min and 16,940 one-min rows (about 1% of minutes empty, spread evenly; one 5-min window missing for BAJAJFINSV). Volume bug fixed. Still to check: saved prices vs the Sharekhan app 5-min chart (owner could not read it from the daily chart); reconnects |
| Scout live path (`source:'live'`): REST history + today's `live_candles` → score → top 10 | 🟡 | Built 7 Oct, offline-tested (19 checks). **Deployed 7 Oct evening** (checked: refuses unauthenticated calls). NOT yet run on real data, NOT scheduled |
| Back-tester (`tools/backtest/`) + `history-export` function | 🟡 | Built 7 Oct night: replays past 5-min candles through the SAME scout rules with costs. 14 offline checks + 6 function checks; mutation-tested. NOT deployed, NOT yet run on real data |
| Corrected indicators (RSI/ATR/MACD/trend/efficiency), IST time fix, auth hole fix | 🟡 | Verified offline and on last-session candles; indicator values not cross-checked against a charting tool |
| Rule-based scoring + direction rule (agreement of 3 votes, chop filter, RSI guard) | 🟡 | v1, never back-tested, no evidence of profit |

### What is NOT built yet (ordered; each phase has a gate before the next)
**Phase A — Finish and verify the data pipeline** 🔶 IN PROGRESS — blocked on live data (see 2026-10-05 / 2026-10-06 entries)
1. ✅ DONE 2026-10-04 — Dry-run scan of 5 stocks; check prices match the Sharekhan app and the indicators look sane.
2. First real (non-dry) run when the market opens; inspect `signals`.
3. **BLOCKED (2026-10-05): do not schedule yet — the scout reads Sharekhan's REST candles, which are not live during the session. Needs the live feed first.** Schedule the scout every 1 minute during market hours (function also self-gates to 09:15–15:30 IST, Mon–Fri). The job authenticates with the `x-job-token` header (project convention in AGENTS.md); `scout-signals` and `update-market-data` now accept it via `isTrustedInternalRequest`.
4. Token expiry handling: confirm real token lifetime, add a "Sharekhan disconnected" alert/banner so scheduled jobs don't silently fail; explore refresh if Sharekhan supports it.
5. Schedule `market-conditions` (nothing calls it today, so the market multiplier is always "UNKNOWN").
6. ✅ DONE 2026-10-04 (TATAMOTORS → TMPV + TMCV) — Validate the starter universe (stale/renamed tickers show up as "unresolved" — TATAMOTORS is unresolved today; find its current symbol in `scripcodes`); filter the 7,551 master rows to ordinary equities.
7. A monitoring view for `system_logs` (errors, last run, signals created).
8. ✅ DONE 2026-10-04 — **MUST be done before scheduling the scout.** Add the latest candle's timestamp (`asOf`) to every result, and when not forced skip any stock whose latest candle is not from today or is older than ~15 min. Reason: the 09:15–15:30 gate cannot know exchange holidays, so on a weekday holiday (next: Tue 20 Oct Dussehra, Tue 10 Nov, Tue 24 Nov, Fri 25 Dec) the scout would otherwise create signals from the previous session's data.
9. ✅ DONE 2026-10-04 — Fix score saturation (see 2026-10-04 note): rank by an uncapped score or recalibrate, so the best stocks can actually be told apart.
*Gate:* signals appear on their own during market hours and prices match Sharekhan. *Status 2026-10-06: prices match (verified on last-session data); signals during market hours need the live feed.*

**Phase B — Prove it earns, on paper (the real test)** ⬜
1. Cost model in the simulator: brokerage, STT, exchange charges, GST, stamp duty, slippage (currently none, so simulated profit is overstated).
2. Schedule the automatic paper loop (`process_new_signals` + `monitor_trades`).
3. Store a snapshot of indicators/score/market state with every signal and trade (this becomes the ML training data).
4. Results dashboard: win rate, average win/loss, expectancy NET of costs, max drawdown, by time of day / market condition.
5. Run 3–4+ weeks (enough trades to mean something).
6. Test wider stop/target multiples (e.g. 2×/3× ATR) against the current tight levels — with costs, tight levels need a much higher win rate (see 2026-10-04 note).
*Gate:* net-positive expectancy after costs over a meaningful number of trades. If not, fix the strategy; do not go live.

**Phase C — Strategy upgrades, each tested on paper as an on/off switch** ⬜
Concentration limits (max signals per direction / per sector — the 48-stock scan produced 12 BUYs at once, all correlated) · Daily-trend filter (e.g. above 20-day average; daily candles confirmed available back to 2000) · yesterday's high/low and support/resistance · NIFTY/sector context · no-trade filters (illiquid, circuit-limit, results days) · position sizing and risk per trade · daily trade/loss limits · time-of-day rules. Keep a change only if paper results improve.

**Phase D — Exits and risk control** ⬜
Trailing stop-loss · reversal-based exit (the same indicators that triggered entry flip) · time exit before the close (intraday positions must be squared off) · partial profit booking · daily loss limit enforcement · kill switch.

**Phase E — Live tick-by-tick data at scale** 🔶 PULLED FORWARD (now required for Phase A). Laptop version built 2026-10-06; not yet run against the real stream
Always-on server (~$5–10/month, e.g. Fly.io/Render — Lovable edge functions cannot hold a persistent connection) holding Sharekhan's WebSocket (up to 1,000 symbols per connection) → writes prices to the database → scale the universe (e.g. Nifty 500) → tick-driven exits. Needs reconnect logic and monitoring. *(Superseded 2026-10-05: REST candles are not live during the session, so no live signal can exist without a live feed. Scaling the universe and tick-driven exits remain gated on Phase B.)*
*Verified from Sharekhan's official Python SDK source (read 2026-10-03), for when we build this:* connect to `wss://stream.sharekhan.com/skstream/api/stream?ACCESS_TOKEN=<token>`; send the text `ping` as a heartbeat; subscribe with `{"action":"subscribe","key":["feed"],"value":[""]}`, then request prices with `{"action":"feed","key":["ltp"],"value":["NC22,NC2885,..."]}` (instrument id = exchange code + scrip code, comma-separated; `unsubscribe` uses the same shape); the SDK re-subscribes after a reconnect. Cautions: the SDK turns TLS certificate checking OFF — do not copy that; the token travels in the URL, so the server must never log the connection URL. Only the `ltp` (last price) key appears in the example; richer feeds are not yet seen.

**Phase F — Smarter decisions (ML + news)** ⬜
News/sentiment source (new cost and integration) · ML model trained on the collected paper/real outcomes (needs hundreds to thousands of trades; walk-forward validation to avoid overfitting) · scheduled retraining and monitoring for drift · post-trade analysis of losing trades. "Learning from mistakes" means statistically refitting on results — it will never reach zero mistakes.

**Phase G — Real-money trading** ⬜
Order placement through Sharekhan's API (order, modify, cancel, status) · rejections/partial fills/duplicate-order protection · manual-confirm mode before full auto · start with an amount whose total loss would not hurt · **check current SEBI/exchange rules for algorithmic trading through a retail broker API (e.g. registration and static-IP requirements) and Sharekhan's API terms — not yet verified.**

**Phase H — Turn it into a product for other people** ⬜
Per-user broker connection and settings · more brokers behind a common adapter · permanent published URL (then update Sharekhan's registered redirect URL) · security hardening · error alerts and backups · **legal check: giving buy/sell signals to other people may count as investment advice or research under SEBI rules and may require registration — get proper advice before sharing or charging.**

### Tech debt / cleanup (do alongside, not instead)
- `live_candles` grows every day (49 stocks ≈ 37k rows/day; 1,000 stocks ≈ 400k) — add a scheduled clean-up of rows older than N days.
- Live feed restart mid-day: the candle being built at that moment is rebuilt from the restart only and can overwrite a fuller row (upsert). Fix by merging (max high / min low) or reloading today's rows at start.
- `feed-gateway` allowlist comes from `_shared/universe.ts`; growing the universe means editing that file and redeploying the gateway and scout.
- `sharekhan-market-data` is broken (calls a `get-token` endpoint that doesn't exist) — delete or fix.
- `alpha-vantage` function still deployed and in `config.toml` — remove.
- `indicators` and `market-conditions` functions are unscheduled and duplicate logic; `trading-intelligence` has its own copy of the scoring rules — consolidate onto `_shared/`.
- Stored-token encryption uses an older passphrase style — upgrade (requires one Sharekhan reconnect).
- Loose `any` typing on Signals/Dashboard/Watchlist screens.
- Lovable's two security notes (scheduling extension in the shared schema; table names visible to signed-in users) — review later.
- Per-user risk multiplier is not applied to global signals — apply at trade time.

### Decisions still needed from the owner
Capital to trade and maximum loss per trade/day · cash segment only, and is shorting allowed? · stock universe (large-caps only, or wider?) · manual confirm vs fully automatic execution · plan for sharing with other people (legal).

---

## ✅ Phase 1 — Frontend/Backend Disconnection Audit (COMPLETE)

Found the backend (12 edge functions, ~4,200 lines) was real and substantial, but 6 of 8 frontend pages were hardcoded mock data, fully disconnected from it. No scheduler (`pg_cron`/Jobs) existed to run the pipeline automatically.

## ✅ Phase 2 — Core Bug Fixes (COMPLETE, confirmed live)

All 9 bugs fixed and verified working in the live app:
1. `SHAREKHAN_API_SECURE_KEY` → `SHAREKHAN_API_SECRET` naming mismatch
2. Settings — real Simulator Mode toggle (`user_settings.simulator_mode`)
3. Signals page — real data from `signals` table
4. Trade button — calls `simulate-trade` → `execute_signal`
5. Dashboard widgets — real queries (`signals`, `stocks`, `daily_performance`, `trades`)
6. Watchlist — real CRUD on `watchlist` + `stocks` tables
7. Manual Trades — real persistence to `trades` table, with a working Close-trade flow
8. Auto Trading — rebuilt honestly around real `trading_state.auto_mode_active` flag (no fake positions)
9. Performance page — real aggregation from `trades` + `daily_performance`

**Live proof:** user completed a real `INFY.NS` simulated BUY trade end-to-end through the fixed Signals page.

**Key lesson learned:** Lovable Cloud edge functions do **NOT** auto-redeploy on `git push` — pushing to GitHub only updates the source file. You must separately tell Lovable's AI chat: `Deploy the [function-name] edge function`, or the old code keeps running. This caused significant confusion earlier (thought fixes weren't syncing when they just weren't deployed).

## 🔧 Phase 3 — Sharekhan Broker Connection (IN PROGRESS)

### Bug 3.1 — "Refused to connect" — ✅ FIXED
**Cause:** code sent a non-standard `redirect_uri` query parameter Sharekhan's API doesn't support.
**Fix:** removed it from the login URL parameters.

### Bug 3.2 — "Invalid or expired OAuth state" — ✅ FIXED
**Cause:** Sharekhan's OAuth callback only ever returns `request_token` — it never echoes back a `state` parameter, so the old code's identity-verification logic always failed.
**Fix:** built `src/pages/SharekhanCallback.tsx` — a new page that runs inside the user's own logged-in session and calls a new backend action (`complete_login`) using their real Supabase auth token to establish identity, instead of relying on `state`.
**Also required:** registering this new callback URL on Sharekhan's own developer portal (Modify App → Redirect URL) — done, confirmed via screenshot.
**Also required:** actually deploying the edge function in Lovable after pushing (see lesson above) — this step was missed multiple times, causing repeated false "still broken" reports.

### Bug 3.3 — Token exchange 404 — ✅ FIXED
**Cause:** code POSTed to `https://api.sharekhan.com/skapi/auth/access-token` (Zerodha Kite Connect's URL pattern, not Sharekhan's) with a SHA256 checksum, form-urlencoded. Sharekhan's server returned a real 404.
**Root cause found by:** reading Sharekhan's official Python SDK source directly (github.com/Sharekhan-API/shareconnectpython, file `SharekhanApi/sharekhanConnect.py`).
**Real endpoint:** `https://api.sharekhan.com/skapi/services/access/token`
**Real format:** JSON body, camelCase fields (`apiKey`, `requestToken`, `state`), plus an `api-key` HTTP header on every request.

### Bug 3.4 — request_token must be AES-256-GCM processed — ✅ IMPLEMENTED, ⏳ NOT YET WORKING
**Cause:** Sharekhan's real protocol requires:
1. Decrypt the raw `request_token` using AES-256-GCM (key = your 32-byte API secret, IV = 16 zero bytes, no AAD, 128-bit tag appended to ciphertext)
2. Split the decrypted string on `|` into 2 parts
3. Swap the two parts' order
4. Re-encrypt the swapped string with the same AES-256-GCM parameters
5. Base64url-encode the result → this is the real `requestToken` value to send

Implemented using Deno's native `crypto.subtle` Web Crypto API.

**Confirmed via diagnostic logging that decrypt is cryptographically correct:**
- `secretLength: 32` ✅ (correct AES-256 key size)
- Decrypt succeeds cleanly with a valid GCM auth tag (this is near-impossible with a wrong key — GCM's integrity check would fail loudly otherwise)
- `decryptedLength: 40`, `pipeCount: 1`, `part0Length: 32`, `part1Length: 7` — consistent across multiple attempts, structurally sensible

**Still failing at the final exchange:** Sharekhan responds `400 { "message": "Request token is invalid", "errorType": "input_error" }` every time, despite decrypt being provably correct.

### Also fixed along the way (Bug 3.5)
A separate real bug: JavaScript's `URLSearchParams` (used by both the old and initially-planned new frontend code) silently converts literal `+` characters into spaces, per the `application/x-www-form-urlencoded` spec. Sharekhan's tokens contain raw, non-percent-encoded `+` characters. Fixed by extracting `request_token` manually via regex + `decodeURIComponent` instead of `useSearchParams`/`URLSearchParams`.

---

## 🧪 Experiment Log (Bug 3.4 — narrowing down the last mismatch)

Testing one variable at a time since we can't test directly against Sharekhan's server ourselves — only the user's live app can.

| # | Change tested | Result | Conclusion |
|---|---|---|---|
| 1 | Added missing `api-key` HTTP header | Identical error | Ruled out — header wasn't the issue |
| 2 | Kept base64 padding (`=`) instead of stripping it | Identical error (only `encStrLength` +1) | Ruled out — padding doesn't matter |
| 3 | Reversed swap direction (`part0\|part1` instead of documented `part1\|part0`) | Identical error, byte-for-byte | Ruled out — swap direction (at least combined with URL-safe encoding) wasn't it |
| 4 | **Switched final encoding from URL-safe base64 to STANDARD base64** (`+/` with padding, not `-_` no padding) | 🎉 **SUCCESS — Sharekhan returned HTTP 200 with real account data** | Confirmed via `encStrLength: 76` (vs 75 before, proving padding kept) and a real response: `customerId: "1611730"`, `fullName: "MACWANA ARPITABEN M"`, `state: "12345"` echoed back, and a real JWT-style token. **The core AES-256-GCM + standard-base64 protocol is now proven correct.** |

### Bug 3.5 — Response parsing mismatch — ✅ FIXED
Sharekhan's real success response nests the token at `data.data.token`, with a `message: "access_token"` field that is NOT the token itself (confusingly named — it's just a label). Our code was checking top-level `data.accessToken`, so it never found the real token even on a successful 200 response. Fixed to read `data?.data?.token`.

**Status: ✅ CONFIRMED WORKING END-TO-END.** Settings page shows "Connected" live. Sharekhan broker integration is fully functional as of 2026-10-02.

## 🏁 Phase 3 — COMPLETE

Total bugs found and fixed in the Sharekhan integration, in order:
1. Non-standard `redirect_uri` parameter → "refused to connect"
2. Broken `state`-based identity check (Sharekhan never echoes `state` back) → "Invalid or expired OAuth state"
3. Wrong token-exchange endpoint (Zerodha-style URL, not Sharekhan's real one) → 404
4. Missing AES-256-GCM decrypt/swap/re-encrypt step entirely
5. Wrong base64 variant (URL-safe instead of standard, for the no-`versionId` flow) → "Request token is invalid"
6. Wrong response field parsing (token nested under `data.data.token`, not top-level)

All six root-caused with real evidence (SDK source code, live system_logs, byte-level diagnostic logging) rather than guesswork, after several dead ends along the way.

### Note on deployment gotcha (recurring theme this whole phase)
Multiple rounds were wasted because pushing to GitHub does NOT auto-redeploy Lovable Cloud edge functions — confirmed again this round (old `encStrLength: 75` persisted through one full test cycle despite a "yes I deployed" claim, until it was properly redeployed and the length correctly became `76`). **Always verify via a debug log value changing, not just by asking/assuming the deploy happened.**

---

## 🔜 Phase 4 — What's Next (not started yet)

### ⚠️ Important clarification of intent (changes the architecture plan)
The app's real goal is NOT just refreshing a small personal watchlist — it's meant to **scan across many/all NSE stocks and have the scoring algorithm pick the best opportunities**. This rules out REST-based polling entirely, regardless of interval: scanning 1,500+ stocks one-by-one via REST would take 25+ minutes per pass even at a generous rate limit, making it useless for intraday decisions.

**Confirmed via Sharekhan's own documentation:** their WebSocket feed is explicitly built for multi-symbol monitoring — feed requests include a "Count" field for multiple scrips, and up to 1,000 symbols are supported per single WebSocket connection (vs. their "Market Watch" UI feature capping at 500). This means the WebSocket approach (previously discussed as an optional future upgrade) is actually the **necessary, correct architecture** given the real intent — not a luxury.

**Revised Phase 4 plan:**
1. Build a small always-on service (separate hosting, ~$5-10/month — Fly.io/Render, outside Lovable's serverless model since Edge Functions can't hold a persistent connection open) that maintains one WebSocket connection to Sharekhan
2. Subscribe to a realistic symbol universe (up to 1,000 at once; if full NSE exceeds that, start with a curated list like Nifty 500)
3. Continuously write incoming price ticks into the `stocks` table
4. The rest of the already-built pipeline (indicators, market-conditions, trading-intelligence, signals) consumes this real-time data exactly as designed — no changes needed there

### Original scheduler note (superseded by the above for price data, still relevant for other jobs)
1. **No scheduler exists yet** for the signal-generation pipeline (`scrip-master-sync`, `update-market-data`, `indicators`, `market-conditions`, `trading-intelligence`) — confirmed earlier that Lovable Cloud's "Jobs" page was empty. The scoring/indicator functions can likely still run on a periodic Job (e.g., every 1 minute) since they process already-stored data rather than hitting Sharekhan directly — only the raw price feed needs to move to WebSocket.
2. **Debug logging cleanup** — the `debug-*` log statements added to `sharekhan-auth/index.ts` during troubleshooting are harmless but no longer necessary; can be removed for tidiness (optional, low priority).
3. **Multi-user support** — user's stated long-term goal is to let other people connect their own broker accounts. Current Sharekhan flow is "Self App" (single customer per API key) — supporting multiple different users' Sharekhan accounts, or other brokers entirely, will need further architecture work (likely a "vendor" API key from Sharekhan, or per-user API key storage, rather than one fixed `SHAREKHAN_API_KEY`/`SHAREKHAN_API_SECRET` pair for everyone).
4. **Preview URL dependency** — the app is still running on a temporary Lovable preview URL, not a published permanent one. The Sharekhan redirect URL registered on their portal currently points to this temporary URL and will break if it changes. Publish when ready for more permanent stability.

## 🔍 Phase 4 Findings — What the code actually does vs. what the app needs (2026-10-03)

**Verified by reading the code (not assumed):**
- Scoring "brain" is REAL: base 50 + trend/RSI/VWAP/volume/candle/MACD points, multiplied by time-of-day, market-condition and risk-state factors; tradable if final score ≥ 60 and safety checks pass. It is **rule-based, hand-weighted — not AI/ML** (code comment says so).
- `learning-engine` retunes multipliers from last-7-day win rates (rule-based, not ML).
- **GAP 1 — No "scout":** nothing scans the market to discover candidates. `update-market-data` only processes the user's watchlist, existing active signals, or a hardcoded fallback of 5 stocks (RELIANCE, TCS, INFY, HDFCBANK, ICICIBANK).
- **GAP 2 — `scripcodes` (full exchange list) is written by `scrip-master-sync` but never read by anything.**
- **GAP 3 — Nothing ever INSERTs into the `signals` table.** `trading-intelligence` only returns a score; no code turns a good score into a signal row.
- Alpha Vantage fallback and dead `useSharekhanCallback` hook were removed (cleanup done; needs deploy of `update-market-data` — Lovable confirmed deployed).

**Realistic expectations agreed:**
- "No loss / no mistakes" is impossible for any trading system. Not a financial advisor; automated trading carries real loss risk.
- Achievable and valuable: faster loss-cutting and profit-locking — trailing stop-loss, reversal-based exits, tied to a fast live feed (builds on existing `exit-monitor`).
- Real ML/news-sentiment is a later phase: needs hundreds+ of real trade outcomes and a news data source first. Rule-based system runs first to accumulate data.
- True live ticks need Sharekhan WebSocket (up to 1,000 symbols/connection) on a small always-on server (~$5–10/month, e.g. Fly.io/Render). Edge Functions cannot hold persistent connections. REST polling cannot scan the whole market (1,500+ stocks).

**Proposed build order:**
1. Scout + signal writer (read `scripcodes`/curated universe e.g. Nifty 500 → score → rank → insert top signals into `signals`)
2. Live feed service (WebSocket → `stocks` table)
3. Trailing-stop / reversal exit logic (upgrade `exit-monitor`)
4. Later: ML model + news sentiment once real outcome data exists
5. Optional low-priority: upgrade stored-token encryption (will require reconnecting Sharekhan once); tighten `any` typing

## 🛠 Phase 5 — The Scout (BUILT, NOT YET TESTED LIVE) — 2026-10-03

**What was built:** `scout-signals` edge function + shared modules (`_shared/indicators.ts`, `scoring.ts`, `sharekhan.ts`, `universe.ts`). Each run: take a batch of the starter universe (~48 liquid large-caps, rotating by minute) → fetch 5-min candles from Sharekhan (400 ms between calls) → compute indicators → score with the existing point rules → decide BUY/SELL → ATR-based entry/stoploss/target → write the best into `signals` (first code in the project that ever inserts signals), keep top 10 active, expire after 30 min, refresh scores in place so entry/target stay stable.

**Direction rule (v1, new — the old scorer had none):** needs agreement among 3 votes (trend vs SMA20, MACD *line* sign, price vs VWAP) with none opposing; skips if RSI>75 for BUY / <25 for SELL; skips choppy markets (efficiency ratio < 0.3). Levels: stop = max(1.5×ATR, 0.25% of price), target = 1.5× stop distance. **Not back-tested. No evidence of profitability. Signals are candidates to review, not proven trades.**

**Bugs found in the existing pipeline and fixed along the way (all verified from code):**
1. RSI & ATR were computed from the OLDEST candles in the window, not the latest.
2. MACD was hardcoded null → MACD score component never fired.
3. Trend strength scaled ~100x too small → trend score ≈ 0.
4. Hardcoded scrip-code map had duplicates (INFY/ICICIBANK=1594, TATAMOTORS/TATACONSUM=3432) → now resolved from `scripcodes` table.
5. **Security:** "is this a cron job?" check in `update-market-data`, `market-conditions`, `health` matched only the first 20–30 chars of the service key — identical to the public anon key's prefix, so the anon key passed. Replaced with exact constant-time match (`isServiceRoleRequest` in `_shared/auth.ts`).
6. IST time-of-day logic ignored minutes (`trading-intelligence`, `market-conditions`) → e.g. 09:20 IST read as closed, 10:20 read as "opening". Fixed.
7. No backend function could obtain the stored Sharekhan token (`sharekhan-market-data` calls `sharekhan-auth?action=get-token`, which doesn't exist) → added server-side `loadStoredSharekhanToken` (reads + decrypts from DB, never exposed over HTTP). `update-market-data` and `scrip-master-sync` now use it as a fallback.
- Still broken, untouched: `sharekhan-market-data` (calls the nonexistent get-token). Nothing in the app/jobs uses it — delete or fix later.

**Verified offline (synthetic data, 30+ checks pass):** indicator math incl. the old-bug regression, direction rule (trend→BUY/SELL, chop→rejected), level ordering and R:R, IST time handling, syntax of all 11 touched files.
**NOT verified (market closed, no network from the build sandbox):** Sharekhan's real historical-candle response shape and interval parameter ("5" is assumed), real rate limits, whether `scripcodes` is populated and which symbol format it uses (`RELIANCE` vs `RELIANCE-EQ`; both are tried), whether some starter tickers are stale (reported as `unresolved`). The scout returns raw response samples on any failure so we can learn the real format on first contact.

**Test plan (market reopens Mon):**
1. Deploy: `scout-signals`, `update-market-data`, `scrip-master-sync`, `market-conditions`, `health`, `trading-intelligence`.
2. Run `scrip-master-sync` once ({"action":"sync_master"}); check `select count(*) from scripcodes;`.
3. Dry run (weekend OK): `scout-signals` with {"force":true,"dryRun":true,"symbols":["RELIANCE","TCS","INFY"]} — read the response; fix any format surprises.
4. Monday after 09:15 IST: one real run; inspect `signals`.
5. Then schedule a Job (cron `* 3-10 * * 1-5` UTC; function also self-gates to 09:15–15:30 IST).

**Known limits / decisions:** universe capped (REST-per-symbol); only the service-role caller may write signals (everyone else forced to dry run); uses the most recently connected account's token as the data source (single-owner phase); per-user risk multiplier is NOT baked into global signals (apply at trade time).

## 🧭 Decision — Roadmap is "prove it earns, then speed it up" (2026-10-03)

**User's goal:** a real app that earns money. **Decision:** validate the strategy with paper trading (with realistic costs) BEFORE building the live WebSocket feed or ML. Faster execution of a strategy with no proven edge only loses faster.

**Evidence behind this (SEBI study of individual intraday traders, equity cash, FY2022-23):**
- 71% of individual intraday traders incurred net losses (65% in FY19, 69% in FY22 — rising).
- 80% were loss-makers among traders with 500+ trades a year (over-trading hurts).
- Loss-makers spent an extra 57% of their losses on trading costs; profit-makers spent 19% of profits on costs.
- Not a financial advisor; no system can promise profit or "no loss".

**Verified in code:** the simulator (`simulate-trade`) has NO brokerage/tax/slippage modelling, so simulated profits would be overstated. The automatic paper-trade loop already exists as actions `process_new_signals` + `monitor_trades` — it just isn't scheduled, and had no signals to act on until the scout.

**Roadmap (in order):**
1. Deploy + test the scout on real data (dry run now, real run Mon after 09:15 IST).
2. Build cost model into the simulator (brokerage + STT + exchange/GST/stamp + slippage, ~0.1%+ round trip) and schedule the paper loop (`process_new_signals`, `monitor_trades`). Run 3–4+ weeks. Measure win rate, avg win/loss, expectancy NET of costs, max drawdown.
3. Decide from data. Net-positive over enough trades → live WebSocket feed (up to 1,000 symbols/connection, ~$5–10/mo always-on server), trailing stop / reversal exits, ML + news trained on the collected outcomes. Not positive → fix the strategy first.
4. Only then real money — an amount whose total loss would not hurt.
Paper-trade outcomes double as the training data ML needs.

**Not done yet (honest status):** tick-by-tick feed for all stocks; AI/ML decision-making; news input; trailing stop / fast reversal exits. The scout is a rule-based v1 over ~48 stocks.

**Current to-do for the user:** (a) add this file + scout files to the repo, (b) push, (c) deploy 6 functions in Lovable chat, (d) run scrip-master-sync, (e) run scout dry run and send the output.

**Update 2026-10-03 (deploy):** Lovable deployed all 6 functions. It made one fix to `scout-signals` (commit d3eee0c): a TypeScript typing change on the `symbols` line (`new Set<string>((body.symbols as unknown[])...`). Typing only, no behaviour change. Lesson: my offline check was syntax-only, so type errors can slip past it; Deno type-checks at deploy. Tests then stopped because `scripcodes` is empty — `scrip-master-sync` is service-role-only by design, so the chosen fix is a scheduled job (weekdays 08:45 IST = 03:15 UTC) plus one run now. Reminder: Sharekhan login expires (~8h); reconnect each trading morning before 09:15.

**Update 2026-10-03 (first real test):** `scrip-master-sync` job scheduled (weekdays 08:45 IST) and run once: 7,551 stocks in `scripcodes` (Sharekhan sent 7,601; duplicates collapsed). Scout dry-run for RELIANCE/TCS/INFY via browser console: auth OK, token loaded, all 3 scrip codes resolved, requests reached Sharekhan — which answered **HTTP 400 "Invalid Chart Period"** for interval "5". Cause: interval format wrong. Sharekhan's official Java/R/PHP samples use word labels (e.g. "daily"); the 5-minute label is not documented in anything found. **Fix in progress:** scout now accepts an `interval` param and has a read-only `probe` mode that tries 17 candidate labels (incl. "daily" as a control that also validates auth/endpoint/parsing) and reports which Sharekhan accepts. Default is now "5minute" — UNVERIFIED until the probe confirms. Also added a strict TypeScript type-check of all touched functions (stubs for remote modules): passes. (Earlier checks were syntax-only and missed a typing error Lovable fixed at deploy.)
**Next:** push 2 files (`_shared/sharekhan.ts`, `scout-signals/index.ts`), tell Lovable "Deploy the scout-signals edge function", run probe from the browser console (free), paste result, set the confirmed label as DEFAULT_INTERVAL.

**Update 2026-10-03 (probe result — Sharekhan's real candle API, VERIFIED):**
- Valid interval labels: `1minute`, `3minute`, `5minute`, `15minute`, `30minute`, `60minute`, `daily` (also `5Minute`). Rejected with HTTP 400 "Invalid Chart Period": `5`, `5min`, `5m`, `5MIN`, `05min`, `1min`, `1m`, `15min`, `30min`, `1hour`. `DEFAULT_INTERVAL = '5minute'` is now confirmed.
- Auth, endpoint, token loading, scripcodes lookup all confirmed working end-to-end (live call returned HTTP 200 with data).
- Row shape: `{open, high, low, close, qty, tradeTime:"09:19:52", tradeDate:"28/9/2026"}` — volume is **`qty`**, date is **D/M/YYYY** (unpadded), time HH:MM:SS IST, rows are **oldest-first** spanning many days (5-min: ~657 candles ≈ 9 sessions; 1-min: ~3,249; daily: ~6,652 back to year 2000).
- **Bug found by the probe:** the parser read blank timestamps and zero volume. Because Sharekhan returns oldest-first, the indicator code would have assumed newest-first and computed everything on a REVERSED series, with relative volume = 0 — plausible-looking but wrong scores. Fixed in `_shared/sharekhan.ts` (builds an ISO IST timestamp from tradeDate+tradeTime, reads `qty`), and it now fails loudly if <90% of candles have a parseable timestamp.
- Verified offline with mocked data in the exact live shape (10 checks): timestamps, D/M/YYYY, volume, ordering, latest-close, session-anchored VWAP, relative volume, full indicator set, loud failure on missing timestamps. Strict TypeScript check passes.
- Known limitation: the 5-min series spans ~9 sessions, so ATR / trend strength in the first ~50 minutes of a session include the overnight gap. Acceptable for v1; revisit if signals near the open look odd.
**Next:** push `_shared/sharekhan.ts`; deploy `scout-signals`, `update-market-data`, `scrip-master-sync` (all bundle that file); dry-run scan of 3 stocks from the console (free); read the real scores; then first real run when the market opens Mon.

**Update 2026-10-03 (repo snapshot reviewed):** The user uploaded a GitHub zip of the repo. Findings: (1) every file I sent landed (parser fix, probe mode, auth helper, PROGRESS.md). (2) Lovable's own edits since: `sharekhan-auth` typing fix (`Uint8Array<ArrayBuffer>`, harmless); `scrip-master-sync` now also trusts a private `x-job-token` header matched against table `internal_job_tokens` (row `cron`); migration `20261003123623_…sql` creates that table with RLS on and ALL access REVOKED from `anon`/`authenticated` — verified safe; `AGENTS.md` records the convention (service-role key isn't available to SQL). (3) The cron job definition and the token row were created outside migrations, so how the job passes the token isn't visible in the repo. Optional safe check in the SQL editor (masks long secrets): `select jobid, schedule, active, regexp_replace(command, '[A-Za-z0-9_-]{32,}', '***', 'g') as command from cron.job;`
**Change made:** added `isTrustedInternalRequest` to `_shared/auth.ts` (service-role key OR `x-job-token`, both constant-time compares) and switched `scout-signals` and `update-market-data` to it, so the scout can be scheduled the same way. Tested (11 auth checks incl. the anon-key prefix hole, wrong/short/missing token, empty table), strict TypeScript check passes, earlier suites still pass (18/6/10).
**Deploy now needs only:** `scout-signals` and `update-market-data` (already-deployed `scrip-master-sync` is unchanged). Dry-run console test is unchanged.

**Update 2026-10-04 — FIRST REAL SCAN (data = Thursday 1 Oct 2026, the last session — NSE/BSE were CLOSED Fri 2 Oct for Gandhi Jayanti; I had wrongly assumed Friday; market closed when run, `force` + `dryRun`), 5 stocks:** pipeline works end-to-end — 5 scanned, 5 scored, 0 errors, 0 unresolved, 3.8 s; `interval` = `5minute`; nothing written (dry run). Prices returned: RELIANCE 1167.7, TCS 2075.0, INFY 1035.0, HDFCBANK 721.2, SBIN 954.1 — **VERIFIED by the owner 2026-10-04: all 5 prices match the Sharekhan app's last close exactly** — confirms live fetch, candle parsing, ordering (latest candle = last price) and scrip-code mapping for these stocks. (Indicator values themselves not yet cross-checked against a charting tool — optional spot check of RSI on one stock.) Outcomes: TCS and HDFCBANK → BUY (3/3 votes); INFY skipped (RSI 81 > 75); RELIANCE skipped (choppy, efficiency 0.06); SBIN skipped (choppy, efficiency 0.26).
**Findings:**
1. **Score saturates.** Raw scores were 92–100 for all five. The point rules add up to a possible 140 (base 50 + 25 + 15 + 15 + 15 + 10 + 10) and are capped at 100, so most decent setups hit 100 and the score can't rank them. The 2 qualifiers were chosen by the direction/chop/RSI rules, not by score. Fix: rank by the uncapped total (or recalibrate base/weights). Check the distribution across the full universe first.
2. **Costs vs tight levels.** TCS: stop 0.31%, target 0.47% from entry (HDFCBANK similar). With an ASSUMED ~0.10% round-trip cost (actual depends on the Sharekhan plan — to be confirmed), break-even win rate rises from 40% (1.5:1, no costs) to about 53%. Needs the Phase B cost model and a test of wider ATR multiples.
3. `marketCondition` = UNKNOWN because `market-conditions` is not scheduled yet (Phase A item 5).
4. Results show no data timestamp, so freshness can't be seen — added as Phase A item 8.
**Next (free, no deploy):** dry-run both full batches (all ~48 stocks) from the console to see the real score distribution, then decide the score fix and bundle improvements into ONE deploy to save Lovable credits.

**Update 2026-10-04 — FULL 48-STOCK SCAN (owner-run from the browser console, dry run, last session = Thu 1 Oct):** 48 in universe → 47 scored, 1 unresolved (TATAMOTORS — stale ticker). **12 BUY, 0 SELL** (TCS, HDFCBANK, ASIANPAINT, BAJFINANCE, WIPRO, M&M, JSWSTEEL, BAJAJFINSV, HINDALCO, APOLLOHOSP, DIVISLAB, SBILIFE). Not signalled: 20 choppy, 14 no agreement among votes, 1 overbought (INFY, RSI 81). Whole universe took ~25 s over two batches, no errors, no rate-limit response.
**Confirmed problems:**
1. **Score saturation is real:** final scores ranged only 87–100; 32 of 47 were exactly 100, 46 of 47 ≥ 90, 47 of 47 ≥ 60 (the 60 threshold filters nothing). All 12 qualifiers scored exactly 100, so ranking/"top 10" would be arbitrary (2 of 12 dropped by chance). Selection is currently done entirely by the vote/chop/RSI rules. Fix: rank by an uncapped total (or recalibrate), then re-check the spread.
2. **One-sided and correlated:** every stock whose trend vote is visible (26 of 47; the rest were filtered earlier) was above its 20-candle average at the last candle. A same-day news item said the market had fallen four sessions in a row before the holiday, so this looks like a broad late-session bounce — but we can't yet rule out a bias in the rule; Monday's live run will show. 12 simultaneous longs would all be hit together if the market turns → needs concentration limits.
3. **Holiday blind spot** (see Phase A item 8) — would have generated signals from stale data on a holiday.
4. Universe has at least one stale ticker.
**Decision:** next code update (one deploy, to save credits) = `asOf` + staleness/holiday guard, uncapped rank score, universe fix. Then reconnect Sharekhan Mon 5 Oct before 09:15 IST, one real scan, then schedule.

**Update 2026-10-04 — scout v2 BUILT (not yet pushed/deployed):** (1) **Freshness/holiday guard** — `assessFreshness` in `_shared/scoring.ts`; scout skips any stock whose newest candle isn't from today (IST) or is >15 min old, enforced on any run that writes or any non-forced run (a forced dry run only reports it); every result now shows `asOf` and `ageMin`. Unit-tested incl. a replay of the 2 Oct holiday. (2) **Ranking** — new `calculateScoreUncapped` (50..140); scout ranks by uncapped×multipliers (`rankScore`), stores it in `signals.indicators.rank_score`, and the top-N cap now orders by it; display score/confidence stay 0–100 so the app is unaffected. Test: two setups that both capped at 100 now score 135 vs 110. (3) **Universe** — TATAMOTORS replaced by TMPV (code 3456) and TMCV (code 759782) after the Tata Motors split (confirmed in `scripcodes`); this also confirms the old hardcoded map was wrong (it had TATAMOTORS = 3432, which is TATACONSUM). Strict type check passes; all earlier suites pass (18/6/10/11) + 7 new checks. Files: `_shared/scoring.ts`, `_shared/universe.ts`, `scout-signals/index.ts`. Deploy only `scout-signals`.
**Correction to the plan:** a REAL (writing) scan cannot be started from the browser console — non-trusted callers are forced to dry run by design. Real runs happen only via the scheduled job (`x-job-token`) or Lovable's service role. So Monday: (a) ~09:30 IST, with Sharekhan reconnected, run the console dry run WITHOUT `force` and check `asOf` is minutes old; (b) then one Lovable message to create the every-minute job (cron `* 3-10 * * 1-5` UTC; the function self-gates to 09:15–15:30 IST), sending `x-job-token` like the stock-list sync job, empty body `{}`; (c) watch the Signals page and `system_logs`.

**Update 2026-10-04 — scout v2 DEPLOYED and VERIFIED (dry run, owner-run, data = Thu 1 Oct):** universe is now 49 (TATAMOTORS → TMPV + TMCV); all 49 resolved and scored, none unresolved. TMPV → BUY (rank 122), TMCV → choppy. `asOf` shows 2026-10-01T09:59 UTC (= 15:29 IST, Thursday's last candle) — correct, since Fri 2 Oct was a holiday. **Ranking works:** rank scores span 87–130 with 30 distinct values (before: 87–100, 32 tied at 100); the 13 BUY candidates now have 10 distinct rank scores. Order: HINDALCO 130, M&M 124, TMPV 122, SBILIFE 122, HDFCBANK 120, DIVISLAB 120, BAJFINANCE 119, APOLLOHOSP 119, TCS 118, BAJAJFINSV 117 | cut by the top-10 cap: ASIANPAINT 116, WIPRO 112, JSWSTEEL 111. **Observations:** (a) the top 10 contains 4 financials and 2 autos → sector concentration, still needs the Phase C limits; (b) rank orders by how many rule components fire — it is NOT proven to predict profit; Phase B must record `rank_score` with every trade so we can test whether higher rank = better outcomes; (c) still 13 BUY / 0 SELL — one-sided, Thursday-only data.
**MONDAY 5 OCT PLAYBOOK:**
1. Before 09:15 IST: app → Settings → **Connect Sharekhan**; confirm Connected (our stored session lasts ~8h, enough for the day).
2. ~09:30 IST, browser console on the app tab (free): same snippet as the 49-stock scan but with body `{ dryRun: true, batchIndex, batchSize: 25 }` (NO `force`). Expect `marketOpen` true and `asOf` only minutes old. Until the first 5-min candle forms (~09:20) stocks are skipped as stale — normal.
3. If fresh and sensible, ONE Lovable message: "Create a scheduled job that calls the scout-signals edge function every minute on weekdays, cron `* 3-10 * * 1-5` (UTC; the function itself ignores times outside 09:15–15:30 IST). Send the x-job-token header exactly like the stock-list sync job does, with body {}. Run it once now and show me the function's JSON response plus the job definition with the token hidden."
4. Watch the Signals page (max 10 active, 30-min expiry) and `system_logs` (source `scout-signals`).
5. Nothing trades automatically yet — signals are only displayed; paper trading is Phase B.

## 📡 2026-10-05 / 06 — Live-data finding and the live-feed build

**Finding (Mon 5 Oct ~10:35 IST, owner-run scan of 49 stocks, NOT forced):** `marketOpen` = true, but every stock was skipped as stale. Newest candle = Thu 1 Oct 15:29 IST (age ≈ 5,465 min). *Conclusion (inference from this result plus Sharekhan's FAQ and broker comparisons — not confirmed by Sharekhan):* the REST historical-candle endpoint does not return the current session's candles while the market is open. Live signals therefore need the WebSocket feed. The every-minute scout job is on hold. The freshness guard did its job: it refused to trade on old data.

**Probe + scan, Tue 6 Oct 21:46 IST (RELIANCE, after hours):** every valid label returned data. Candle counts: daily 6,653 · 5minute 365 · 1minute 1,805 · 3minute 605 · 15minute 125 · 30minute 299 · 60minute 161. Scan of RELIANCE/TCS/INFY: newest candle = Mon 5 Oct 15:29 IST (age ≈ 1,815 min).
- (a) Monday's full session is available after hours.
- (b) **UNRESOLVED:** nothing from Tue 6 Oct at 21:46 IST. Tue 6 Oct is not in the holiday list above, so either Sharekhan publishes the day's candles later, or it was a holiday. The owner has not confirmed. Re-check on Wed morning.
- (c) **UNEXPLAINED:** the counts and first-candle dates do not fit a simple "last N sessions ending Mon 5 Oct, oldest-first" picture (e.g. 5minute: 365 candles yet the first is already Mon 5 Oct 09:19; 1minute: 1,805 candles, first Mon 5 Oct 09:15; while the 30/60-minute series start on Thu 1 Oct). The earlier probe (Sat 3 Oct) had 657 five-minute candles starting 28 Sep, oldest-first. **Before using this API for back-testing, pull one series and tabulate candles per date and check the order.** My earlier remark that "about 5 days of 1-min and 5-min data" are available was an inference, not verified.

**Decision (owner, 6 Oct):** the intent is live signals during market hours, so the live feed comes first. Start on the owner's Windows laptop (free); move the same program to a small always-on server later. A phone cannot be the server (it pauses background programs).

**Built 2026-10-06** (pack `live-feed-pack.zip`):
- `D:\intraday\live-feed\` (deliberately OUTSIDE the repo because it holds `.env`):
  - `feed.mjs` — gets today's token + stock list from the gateway, connects to `wss://stream.sharekhan.com/skstream/api/stream`, sends the same two messages as Sharekhan's sample (`subscribe`, then `feed` with `ltp` and `NC<scripcode>` ids), builds candles, saves every 5 s, pings every 30 s, reconnects with back-off, stops at 15:35 IST.
  - `candles.mjs` — 1-min and 5-min candles from ticks. Only ticks 09:15:00–15:29:59 IST count. Candle time = start of its window. 5-min candles are built from the 1-min ones. Volume = per-tick quantity, or the difference of a running total.
  - `parse.mjs` — reads price messages. **This is a GUESS:** Sharekhan's SDK shows how to connect and subscribe, but its message parser is an empty stub, so the real tick layout is unknown.
  - `check-gateway.mjs`, `test-offline.mjs`, `test-e2e.mjs`. First 400 raw messages are saved to `raw_ticks.log` (token scrubbed) so the parser can be fixed from real data.
- Edge function `feed-gateway` (in repo, `verify_jwt = false`): auth = header `x-job-token` equal to `internal_job_tokens` row named `feed`. Actions: `token` (returns today's decrypted Sharekhan token + the 49 scrip codes) and `candles` (validates, then upserts into `live_candles`; symbols must be in the universe; max 600 rows per call). The laptop never holds the service-role key or the encryption key — only the revocable feed token.
- Table `live_candles` (symbol, timeframe `1min`/`5min`, bucket_start, OHLC, volume, tick_count; primary key symbol+timeframe+bucket_start; RLS: signed-in users read, service role writes). Created, with the feed token, by `setup.sql`. Re-running `setup.sql` makes a new FEED_TOKEN and kills the old one.
- Security notes: the Sharekhan token travels in the WebSocket URL, so the program never prints it (errors are scrubbed). TLS verification stays ON (Sharekhan's SDK turns it off — not copied). `.env` is git-ignored. Lovable offered to create the feed token itself and hand over a downloadable file; declined, so the secret never passes through Lovable's chat or files. Never paste FEED_TOKEN or `.env` into chat.

**Verified:**
- Offline: 20 candle/parser checks pass; whole-program test against fake servers passes; strict TypeScript check of the gateway passes.
- Owner's laptop (Node v22.20.0, 6 Oct 23:17 IST): `npm test` → 30 of 31 checks pass. The failing one ("shut down cleanly on Ctrl+C") is expected to be a Windows limitation of the test (killing a child process with SIGINT ends it without running its handler). That is my explanation, not verified; a real Ctrl+C is to be checked on the first run.
- Gateway deployed by Lovable; answers 401 without a token. `check-gateway.mjs` on the laptop at 23:12 IST: FEED_TOKEN accepted, Sharekhan login found (~6h27m left), 49 stocks ready.

**NOT verified:** that Sharekhan's stream accepts our subscribe as written · what a tick looks like (field names, whether it is last price only, whether it carries volume and what kind) · that `stream.sharekhan.com` passes normal TLS verification · reconnect behaviour on a real drop · how many connections one login may open · the ~1,000-symbols-per-connection cap (from reading Sharekhan's docs; untested).

**Not wired yet:** the scout still reads REST candles. Next, once real ticks are confirmed: add a live path to `scout-signals` that reads `live_candles`. Open design point: indicators like RSI/MACD need history, so the first ~15–20 minutes of a session are weak (plan: don't trust scores before ~09:30) and mixing in earlier REST history needs a decision.

**WED 7 OCT PLAYBOOK (first live test):**
1. Laptop plugged in, sleep set to Never, stable Wi-Fi.
2. Before 09:00: app → Settings → **Connect Sharekhan** (tonight's login expires ~05:40 IST).
3. ~09:00 in Git Bash: `cd /d/intraday/live-feed` then `node feed.mjs`.
4. Watch the status line every 30 s: messages, prices used, stocks seen (N/49), candle saves.
5. ~09:30: send a screenshot of the window and `raw_ticks.log` (never `.env` or the token).
6. Stop with Ctrl+C and look for "Stopping - saving the last candles...".
7. Optional: re-run the probe/scan to see whether Tue 6 Oct candles have appeared (item (b) above).

**Question asked 2026-10-06: "can we feed all stocks live?"** Not all in one connection: the cap is ~1,000 (untested) and NSE has 2,000+; extra connections per login are untested. The laptop is not the limit. Illiquid stocks give noisy, untradeable signals; the best day-trading picks are almost always the most liquid few hundred. Plan: 49 (Wed test) → ~200 → up to ~1,000 ranked by traded volume, once the feed is proven.

## 🟢 2026-10-07 — Live feed verified; scout live path built

**Live feed (first real run, Wed 7 Oct):** the laptop program connected to Sharekhan's stream at ~09:19–09:21 IST, subscribed, and received real ticks for all 49 stocks (status at 09:23: 865 messages, 904 prices used, 49/49 seen). Candles reached `live_candles`; RELIANCE 1-min candles checked in the database (09:40–09:42): prices consistent, high ≥ low, volume realistic.
**Real message layout (now known, from `raw_ticks.log`):** `{"status":100,"message":"feed","timestamp":…,"data":{…}}` where `data` is one object or a list; each has `exchangeCode`, `scripCode`, `ltt`, `ltp`, `qty`, `ltq`, `preltq`, `open/high/low/close` (day), `bidPrice/offPrice`, `totalBuyQty/totalSellQty`, `perChange`, circuit limits etc. Connect/subscribe replies are `{"status":100,"message":"connect"|"subscribe",…}`. About 10 messages/second across 49 stocks.
**Bug found and fixed (volume):** `qty` is the DAY'S RUNNING TOTAL volume (never decreases); `ltq` is only the last single trade. The first parser used `ltq`, so candle volume was ~50× too low (summed ltq = 38k vs summed qty increase = 2.0M over the same ticks). Fixed in `parse.mjs` (`qty` first in the cumulative fields); candles from the 09:40:41 restart onward have correct volume; earlier rows were deleted. Regression tests added from real messages (23 offline checks).
**Duplicate run found:** the log showed two connections (09:19:48 and 09:21:45) — two feed windows were open. Stopped with `taskkill //F //IM node.exe`. Lesson: run exactly ONE feed; check with `select max(updated_at) from live_candles` that nothing is writing before restarting.
**Windows note:** the test "shut down cleanly on Ctrl+C" cannot pass on Windows (the test kills the child, which then never runs its handler); a real Ctrl+C is expected to work.

**Scout live path (BUILT, offline-tested, NOT deployed):** `scout-signals` now takes `source` = `live` (default) or `rest`.
- `live`: for each stock, earlier-session candles from Sharekhan REST (only days BEFORE today IST; REST is not live) + today's 5-min rows from `live_candles` (converted to IST timestamps), merged oldest-first, then the same indicators/score/direction/levels as before. Whole universe scanned per run (cap 60). History is cached per stock per IST day while the function instance is warm (≈49 REST calls per day instead of per minute).
- Freshness for the live path = when the feed last WROTE that stock's newest candle (`updated_at`), not the candle's start time. A stock is skipped if the feed wrote nothing for >15 min, has no candles today, or isn't from today (the holiday guard stays on; forced dry runs only report it).
- New file `_shared/livecandles.ts` (pure helpers). Signals are tagged `source: scout-v2-live`.
- Tests (run on the real `index.ts` in Node with a fake database and fake REST, fixed clock 10:30 IST): 19 checks — uptrend → BUY, downtrend → SELL, today's REST candle excluded (history = 300), no-live-candles and stale-feed stocks skipped, only 2 signals inserted, levels ordered, history cache (no extra REST calls), market-closed gate, forced write run still refused on stale data, `source:'rest'` path unchanged, no-auth → 401. Two deliberate code breakages were caught by the tests (today's REST candles leaking in; stale feed treated as fresh). Strict TypeScript check passes.
**NOT verified:** behaviour on real data (indicator values with history joined to live candles; the overnight gap between the last history candle and the first live one — and the first ~hour of a session still uses yesterday's candles for SMA/RSI/MACD); REST history coverage in the live-session (REST may return fewer than ~35 earlier candles for some stocks); function run time on a cold start (~49 REST calls ≈ 35 s expected); real-money relevance — none. Rank score still unproven as a predictor of profit.
**Known limits:** a feed restart mid-session leaves the in-progress 5-min bucket partial (upsert overwrites it); the feed ignores pre-open and post-3:29 ticks; candle volume loses the first tick's delta per stock per session.

**NEXT (in order):**
1. ✅ DONE 2026-10-07 evening — pushed the scout files; Lovable deployed `scout-signals`.
2. After the feed ends (15:35 IST) run a forced dry run from the console (snippet in the hand-off note) and read: price vs the Sharekhan app, `liveCandles`/`historyCandles` counts, directions, rank spread, any `error`.
3. ✅ DONE 2026-10-07 — full-day gap check (see table above).
4. Thu 8 Oct ~09:30 IST: dry run WITHOUT `force`; if fresh and sensible, ONE Lovable message to create the every-minute job (cron `* 3-10 * * 1-5` UTC, `x-job-token`, body `{}`). Reconnect Sharekhan first; start exactly one feed ~09:00.
5. Then Phase B (paper trading with costs).

## 🧱 2026-10-07 — Expert review: what makes the app stronger (SUPERSEDED by the RULEBOOK at the top; kept for history)

**Verdict on the current rules:** a fair first version for finding *clear trends*, not strong enough to build money on. Honest limit: no factor set gives "max profit, almost no loss"; the realistic aim is small controlled losses and a small edge that survives costs.

**Weaknesses found in the current scout:**
1. It ignores the market (can show a BUY while the index falls).
2. The three direction votes (trend, MACD, VWAP) and the score's RSI/trend parts all come from the same price data, so they are correlated, not independent evidence.
3. No price levels (opening range, previous-day high/low, support/resistance); entry is at the last close, so it chases moves.
4. Volume only adds score points; it is not a requirement for an entry.
5. Costs (brokerage, STT, charges, slippage) are not modelled.
6. No risk layer: no position sizing, daily loss limit, trade-count limit, entry time windows or square-off rule.

**Decision on timeframe (2026-10-07):** the scout keeps 5-minute candles (standard intraday timeframe, less noisy than 1-minute, matches the history). It is re-run every minute and always includes the still-forming candle, so signals refresh each minute. 1-min and 15-min are compared later by replaying saved days (see step 10). Both 1-min and 5-min candles are already stored.

**What gets added, how, when (all on/off switches; each one starts only after the one before has a result):**

| # | Addition | How | When / stage | Phase |
|---|---|---|---|---|
| 0 | **Baseline** | No code change. Thu 8 Oct dry run, then the every-minute schedule if sensible. Record what the current rules pick. | Thu 8 Oct | A |
| 1 | **Paper trading with costs** | Cost model in the simulator, automatic paper loop, store indicators/score/market state with each signal and trade, results screen (win rate, average win/loss, net expectancy, max drawdown). | First build after the baseline works | B1–B4 |
| 2 | **Risk rules** | Risk about 0.5–1% of capital per trade; daily loss limit (stop at about −2%); max trades per day; no entries in the first 10–15 min or after about 14:45; square off before 15:15. Built into the paper loop first. | Same build as 1 | B / D |
| 3 | **Market filter** | BUY only when the market is not falling, SELL only when it is not rising. Proxy = average move of our 49 stocks (no new feed); later the Nifty index or sector data. | Right after 1–2 | C |
| 4 | **Price levels** | Opening range (first 15–30 min high/low), previous-day high/low, support/resistance; enter on a breakout or a pullback to VWAP, not at any price. Needs daily candles (available) and a few days of stored candles. | After about a week of paper data | C |
| 5 | **Volume requirement** | Make relative volume a gate (for example at least 1.2×) for entries instead of a score bonus. | With 4 | C |
| 6 | **Less correlated votes** | Replace or down-weight one overlapping price vote with independent evidence (market direction, sector, level breakout). | With 3–4 | C |
| 7 | **Smarter exits** | Move the stop to breakeven after a gain of one stop-distance, trailing stop, time stop for trades that go nowhere, reversal exit, partial profit. | After 1 has 2+ weeks of trades | D |
| 8 | **Event/no-trade calendar** | Skip results days, news days, circuit-limit and illiquid stocks; concentration limits (max signals per direction/sector). | After 3–5 | C / F |
| 9 | **Wider stop/target test** | Test 2×/3× ATR against the current tight levels, net of costs. | After 1 | B6 |
| 10 | **Timeframe test** | Replay the same stored days at 1-min, 5-min and 15-min and compare net expectancy. | After 1 has data | B / C |

**Second check (2026-10-07, same evening) — items the first list missed, now added:**

| # | Addition | How | When / stage | Phase |
|---|---|---|---|---|
| 11 | **Relative strength vs the market** | Prefer stocks moving more than the market in the trade's direction (stock % move minus the 49-stock average); one of the strongest intraday filters. | With 3 | C |
| 12 | **Daily-trend filter (higher timeframe)** | BUY only when the stock is above its 20-day average (or yesterday's close), SELL the reverse. Daily candles are already available. | With 3 | C |
| 13 | **Don't-chase / signal validity** | If the live price has already moved more than about a third of the way to the target, or past the stoploss, the signal is marked "missed", not shown as a fresh entry. A cooldown stops re-signalling the same stock right after its stop is hit. | With 1 (paper loop needs it) | B / D |
| 14 | **Realistic paper fills** | Paper entries/exits use the NEXT live price after the signal (plus slippage), never the signal's own price; otherwise paper profit is overstated. | With 1 | B |
| 15 | **Spread and liquidity check** | Skip a stock when the bid–offer gap is wide (the feed already sends bid/offer prices). | With 5 | C |
| 16 | **Volatility regime and special days** | Schedule the existing `market-conditions` function (step A5) and use it; add India VIX later; flag gap-up/gap-down opens, expiry days, budget/policy days and special sessions as reduced-size or no-trade. | With 3 and 8 | A / C |
| 17 | **Guard against over-fitting** | Tune rules on one block of days and judge them on later, unseen days (walk-forward). Never keep a change just because it looked good on the days it was tuned on. | From the first tuning onward | B / C |
| 18 | **Overall exposure limit** | Max open positions at once and max total capital at risk, on top of per-trade risk. | With 2 | D |
| 19 | **Feed and token alerts** | Warn on the Signals page when the feed has stopped writing or the Sharekhan login has expired, so an empty page is never mistaken for "no trades today". | Before the schedule runs unattended for long | A4 |

**Rule for every addition:** write down the baseline numbers first → add ONE change as a switch → run on paper long enough to mean something (100+ trades before judging) → keep it only if net-of-cost expectancy and drawdown improve → log the result here. Anything untested stays off.

**Operating notes (laptop phase):** the feed runs on the owner's laptop and needs the laptop awake, plugged in, online and not asleep (Windows Sleep set to Never; lid open) for 09:00–15:35; exactly ONE feed window. From the phone: Signals page, Sharekhan reconnect in Settings, and chatting all work; the browser-console dry run needs a desktop browser; restarting the feed needs the laptop. Moving the feed to a server (Phase E) removes this dependency. Signals-page expectation for 8 Oct: the page fills only after the every-minute schedule exists (about 10:00–10:30 if the 09:30 dry run looks right), and may show fewer than 10 on a quiet day because a signal needs a direction and a score of at least 60.

## 🧪 2026-10-07 (night) — Back-tester built (owner asked: "make it now and take the back-test")

**Why:** paper trading needs weeks; Sharekhan's REST history gives about a month of past 5-minute candles now. Replaying those days through the current rules gives a first answer much sooner. It can reject bad rules fast; a good back-test still needs paper trading before real money.
**What was built:**
- `supabase/functions/history-export` (new, READ-ONLY): signed-in users only; only stocks in the scout universe; max 10 per call; returns compact candles `[time, o, h, l, c, v]`; the Sharekhan token is read server-side and never returned. `config.toml`: `verify_jwt = false` (the function checks the session itself, like the others).
- `tools/backtest/download-snippet.js`: browser-console snippet; calls the function 5 times (10 stocks each) and saves `history-5minute-<date>.json`.
- `tools/backtest/backtest.mjs` + `run.mjs`: imports the live `indicators.ts`/`scoring.ts` (no copy, so the back-test always matches the scout). Decision after each closed 5-min candle; entry at the next candle's open + slippage; Signals-page stop/target; stop assumed first if one candle touches both; square-off 15:15; top 10, max 10 open, one per stock, 30-min cooldown; costs: brokerage 0.03%/side (CHECK the owner's Sharekhan plan — published figures range 0.02%–0.10%), STT 0.025% sell, exchange 0.00307%/side, SEBI 0.0001%/side, stamp 0.003% buy, GST 18% → 0.106% per round trip + 0.02%/side slippage. Reports baseline + switches (entry window 09:30–14:45, market filter = average move of the 49 stocks, yesterday-close filter, wider 2×ATR/2R levels, combinations), first-half vs second-half, by direction/hour/day, and a CSV of every trade.
- Tests: `tools/backtest/test-backtest.mjs` (14 checks: costs, warm-up, trend → direction, next-candle entry, level sides, target/stop fills, 15:15 square-off, net = gross − costs, one position per stock, maxOpen, no look-ahead across 15 cut points, stop-first rule, filters only remove trades, entry = next open + slippage). Mutation-tested: look-ahead leak, entry at the signal price, target over-fill, target-first, late square-off and maxOpen overflow are all caught. `tools/backtest/e2e/test-history-export.mjs` (6 checks: 401 without session, anon key rejected, only universe symbols, `M&M` works, interval whitelist, 10-symbol cap, 409 without Sharekhan token, token never returned).
- Sanity run on 24 days × 49 stocks of RANDOM made-up prices: gross expectancy ≈ −0.04% (= slippage) and net ≈ −0.15% per trade (= costs), as it should be for data with no edge. Run time ≈ 55 s.
**Limits:** about one month of data is a small sample; no historical bid/offer; closed candles only (the live scout also reads the forming candle); tuning on the same days over-fits — keep a change only if it helps in BOTH halves.
**To run it:** owner → Lovable: "Deploy the history-export edge function" → reconnect Sharekhan → paste `download-snippet.js` in the console → send the downloaded file to Claude → `node --experimental-strip-types tools/backtest/run.mjs <file>`.

## 📊 2026-10-07 (night) — First back-test on REAL data (5-minute, 6 days)

**History available from Sharekhan REST (checked 7 Oct, RELIANCE):** 5-min ≈ 6 days (438 candles, 28 Sep–6 Oct) · 15-min 6 days · 30-min and 60-min 24 days (1 Sep–6 Oct) · daily since 2000-01-03 (6,654 days). There is no date-range parameter (official SDK: `historicaldata(exchange, scripcode, interval)` only). Tue 6 Oct has candles → it was a trading day.
**Result, 49 stocks, 5 back-tested days (29 Sep–6 Oct), costs 0.106% + 0.02%/side slippage, Rs 1 lakh per trade:**

| variant | trades | win % | gross exp % | NET exp % | net Rs | max DD Rs |
|---|---|---|---|---|---|---|
| A baseline (live rules) | 365 | 40.8 | −0.025 | −0.131 | −47,771 | −47,771 |
| B entry window 09:30–14:45 | 327 | 37.9 | −0.044 | −0.151 | −49,238 | −50,262 |
| C market filter | 343 | 42.3 | −0.022 | −0.128 | −44,052 | −47,224 |
| D yesterday-close filter | 355 | 43.4 | +0.006 | −0.100 | −35,502 | −35,502 |
| E wider levels 2×ATR/2R | 188 | 39.4 | +0.004 | −0.102 | −19,261 | −21,036 |
| F = B+C+D | 289 | 45.7 | +0.022 | −0.085 | −24,492 | −26,481 |
| G = F + wider levels | 167 | 41.3 | +0.037 | −0.069 | −11,520 | −15,920 |

**Reading:** the current rules have NO edge before costs (gross ≈ 0) and lose after costs on every day tested. They also over-trade (~73 trades/day), so costs dominate. Filters and wider levels cut the loss but nothing is profitable. 5 days is far too few to pick a winner; this only says "do not trade the baseline with real money".
**Next:** 30-minute back-test over 24 days; add a max-trades-per-day / fewer-but-better selection (e.g. top 3 only, one entry per stock per day); keep collecting live days.

## 📊 2026-10-07 (night) — Back-test on 30-minute candles, 24 days

Same rules applied to 30-minute candles (1 Sep–6 Oct; first 4 days used to warm up indicators → 20 days tested; 1 duplicate-slot candle in INDUSINDBK on 18 Sep, negligible). NOTE: the live scout uses 5-minute candles; this tests the same rules on a slower timeframe over a longer period.

| variant | trades | win % | gross exp % | NET exp % | net Rs | max DD Rs | green days | 1st half Rs | 2nd half Rs |
|---|---|---|---|---|---|---|---|---|---|
| 21 Oct (Wed) | DOWN trend day: Nifty -0.88% (23,015 -> 22,811, range 22,650-23,121) | 10 (9 SELL, 1 BUY; old cap 10 reached 11:26) | **7/10 = 70%** (TMPV, COALINDIA, CIPLA, TATASTEEL, ADANIENT, NTPC targets; BAJFINANCE 82% then 15:15 close) | **+Rs4,794** (normal stop) | same (normal stop is live since 09:27) | misses: ITC BUY on a down day (stop), POWERGRID stop, BRITANNIA stop | strong SELL trend day confirms 'market day-type matters most'; feed OK all day; v4.2/494 stocks/fast exits/reversal deployed 15:34; feed watchdog + tick recording installed on laptop 15:40 (files verified identical) |
| 20 Oct (Tue) | n/a (no data) | 0 | - | Rs0 | - | system: FEED FAILURE - connected+subscribed 09:07 but no prices after 09:15 (no live_candles, no laptop day files); laptop at lock screen, cause unknown | owner out; fixed bugs (dedup + sector) went live 08:41 but untested |
| 19 Oct (Mon) | flat (breadth -0.26%..+0.21%) | 10 unique (+5 duplicates) | 0/10 (best 61% HDFCBANK) | -Rs1,426 (after dedup) | -Rs4,676 | market 10 (flat day) / rule: all 10 hit buy-price stop in 1-4 min / system: DUPLICATE trades bug, sector rule let MARUTI+EICHERMOT (auto) run together | owner rule lost less than normal stop today; Sharekhan+feed OK (517 symbols recorded); ntfy alerts not verifiable (system_logs not readable with app login) |
| A baseline | 382 | 42.4 | −0.007 | −0.114 | −43,366 | −48,980 | 7/20 | −21,105 | −22,261 |
| B entry window (no effect: first 30-min entry is 09:45 anyway) | 382 | 42.4 | −0.007 | −0.114 | −43,366 | −48,980 | 7/20 | | |
| C market filter | 360 | 47.8 | +0.053 | −0.053 | −19,059 | −23,347 | 10/20 | −14,497 | −4,563 |
| D yesterday-close filter | 382 | 40.6 | −0.024 | −0.130 | −49,636 | −53,472 | 8/20 | | |
| E wider levels | 280 | 40.4 | −0.024 | −0.131 | −36,617 | −46,548 | 8/20 | | |
| F = B+C+D | 357 | 45.7 | +0.035 | −0.072 | −25,592 | −33,075 | 11/20 | | |
| G = F + wider | 272 | 46.3 | +0.057 | −0.049 | −13,361 | −20,019 | 11/20 | −8,912 | −4,449 |

**Reading:** confirms the 5-minute result — baseline has no edge (gross ≈ 0) and loses after costs. The **market filter is the one change that helped in both tests and in both halves** (here: gross turns positive, loss cut by more than half). Half of all baseline trades (190 of 382) are entered at the first decision of the day (09:45) and those lose most (−Rs 29,347). The yesterday-close filter helped on 5-min but hurt on 30-min → not reliable. Nothing is profitable after costs yet.
**Next (proposed):** test "fewer but better" (top 2–3 only, one trade per stock per day, skip the first decision), market filter on by default; re-test as live days accumulate.

## 🧪 2026-10-07 (late night) — "Missing rules" tested in the back-tester

New back-test switches (all tested, 18 offline checks, mutation-tested): top-N per decision, max trades/day, one trade per stock per day, relative strength vs the 49-stock average, minimum relative volume, daily loss limit. `tools/backtest/run-rules.mjs` runs 12 variants fixed BEFORE seeing results; market filter (M) on in all except #0.

| variant | 5-min (5 days) net Rs | 30-min (20 days) net Rs | 30-min trades/day | 30-min NET exp % | 30-min green days |
|---|---|---|---|---|---|
| 0 old rules | −47,771 | −43,366 | 19.1 | −0.114 | 7/20 |
| 1 market filter M | −44,052 | −19,059 | 18.0 | −0.053 | 10/20 |
| 2 M + top 3 + 1/stock/day | −34,535 | −9,666 | 15.9 | −0.030 | 11/20 |
| 3 M + max 10/day + 1/stock/day | −11,376 | −11,218 | 10.0 | −0.056 | 6/20 |
| 4 M + skip opening | −35,079 | −26,856 | 16.9 | −0.079 | 8/20 |
| 5 M + relative strength | −40,024 | −23,158 | 17.8 | −0.065 | 11/20 |
| 6 M + volume ≥ 1.2× | −24,482 | −7,120 | 8.1 | −0.044 | 9/20 |
| 7 M + daily loss limit 5k | −32,486 | −14,888 | 16.9 | −0.044 | 10/20 |
| **8 FEWER BUT BETTER (M+2+3+4+5)** | −6,605 | **+1,430** | 9.8 | +0.007 | 12/20 |
| **9 = 8 + wider levels 2×ATR/2R** | −3,303 | **+6,934** | 9.8 | +0.035 | 11/20 |
| 10 = 8 + volume ≥ 1.2× | −6,332 | −196 | 0.8 | −0.013 | 4/20 |
| 11 = 8 + loss limit (never triggered) | −6,605 | +1,430 | 9.8 | +0.007 | 12/20 |

**Reading:** combining the rules works much better than any single rule: losses shrink about 90% and the 30-minute test turns slightly positive (#9: +Rs 6,934 over 20 days, max drawdown −Rs 10,238). BUT: +0.035% per trade on 197 trades is well inside noise; 12 variants were tried (some will look good by luck); #8/#9 lost in the FIRST half of both data sets and gained in the second. Verdict: a promising direction worth building into the scout and paper-trading, NOT evidence of profit. Real money stays off.

## 🧪 2026-10-07 (late night) — Batch 2: items 4, 7, 12, 16 tested (base = #9)

New switches (21 offline checks, mutation-tested): daily trend (N-day average of daily closes), skip gap opens, opening-range breakout, beyond yesterday's high/low, breakeven after R, time stop.

| variant | 5-min (5 days) net Rs | 30-min (20 days) net Rs | 30-min NET exp % | 30-min max DD Rs | 30-min 1st / 2nd half Rs |
|---|---|---|---|---|---|
| 9 fewer-but-better + wider (base) | −3,303 | +6,934 | +0.035 | −10,238 | −598 / +7,533 |
| 12 + daily trend (5-day) | −4,929 | −9,234 | −0.050 | −15,422 | −1,461 / −7,773 |
| 13 + skip gap opens > 1.5% | −2,927 | +259 | +0.001 | −13,174 | −1,638 / +1,898 |
| 14 + opening-range breakout | −6,301 | +11,400 | +0.058 | −10,412 | −2,610 / +14,010 |
| **15 + beyond yesterday high/low** | **−2,541** | **+12,627** | **+0.068** | **−7,030** | −4,191 / +16,818 |
| 16 + breakeven after 1R | −2,290 | +6,890 | +0.035 | −10,301 | −1,449 / +8,339 |
| 17 + time stop 90 min | −5,657 | −25,636 | −0.130 | −28,018 | −9,146 / −16,490 |

**Reading:** only #15 (trade only beyond yesterday's high/low) improved on BOTH data sets and lowered drawdown in both; #16 (breakeven) helped slightly on 5-min, neutral on 30-min. Daily trend and time stop hurt; gap filter neutral; opening range helped on 30-min but hurt on 5-min (inconsistent → off). 18 variants have now been tried on the same ~25 days, so the best ones are flattered by luck; the first half of every good variant is still negative.
**Candidate rule set "scout v3" (to build as switches, then paper-trade, NOT real money):** market filter + relative strength + no entries before 10:00 + top 3 per decision + one trade per stock per day + max 10 trades/day + stop 2×ATR / target 2R + only beyond yesterday's high/low (+ optional breakeven after 1R for the paper exits).
**Not testable on history:** spread check (no past bid/offer), alerts, exposure in rupees (needs capital), special days (too few in sample).

## 🔊 2026-10-07 (late night) — Volume, done properly (owner: "don't remove volume, look at increasing volume")

**Correction to the earlier volume rule:** it compared the last 2 candles with the previous 20 candles of the SAME day. Intraday volume is always high at the open and close and low at midday, so that rule mostly measured the time of day, not unusual interest. New switches compare like with like (earlier days, same time slot, up to 5 days, needs ≥ 2): slot volume (`todRvolMin`), today's volume so far vs usual by this time (`dayRvolMin`), rising slot-relative volume (`volRising`), and a ranking weight (`volRankWeight`). 23 offline checks incl. "a stock that is ALWAYS busy must not pass" (mutation-tested).
**Results on top of rule set v3** (v3 = #15 + breakeven 1R). 5-min compared from 30 Sep (first day lacks 2 earlier days of volume):

| variant | 5-min trades / net Rs / exp % | 30-min trades / net Rs / exp % / max DD |
|---|---|---|
| v3, no volume rule | 38 / +806 / +0.021 | 187 / +12,911 / +0.069 / −7,681 |
| old rule (last 2 vs previous 20 ≥ 1.2×) | 45 / −1,550 / −0.034 (all days) | 9 / +846 (kills almost every trade) |
| slot volume ≥ 1.5× usual | 36 / +6,202 / +0.172 | 159 / +4,815 / +0.030 / −11,564 |
| **today's volume so far ≥ 1.2× usual** | **32 / +3,279 / +0.102** | **128 / +11,975 / +0.094 / −8,812** |
| volume rising | 36 / +79 | 183 / −7,842 (hurts) |
| rank by volume (no filter) | ≈ no change | slightly worse |

**Decision:** add "today's volume so far ≥ 1.2× its usual by this time" to v3 — better profit per trade on BOTH data sets with ~30% fewer trades (lower cost and risk). Slot volume ≥ 1.5× was best on 5-min but weak on 30-min (inconsistent → not used). "Volume rising" hurts. Same caveats: few days, many variants tried.
**Rule set v3 (final candidate):** market filter · relative strength · beyond yesterday's high/low · today's volume ≥ 1.2× usual · no entries before 10:00 · top 3 per decision · one trade per stock per day · max 10/day · stop 2×ATR, target 2R · breakeven after 1R.

## 🔁 2026-10-07 (late night) — Second look at the ruled-out rules (reframed like a trader would use them)

Base = v3 incl. today's volume ≥ 1.2×. `tools/backtest/run-revisit.mjs`. New switches: time stop for LOSERS only, above/below today's open, levels "either", (25 offline checks, mutation-tested). 5-min compared on 30 Sep–6 Oct (4 days), 30-min on 20 days.

| reframed rule | 5-min net Rs | 30-min net Rs (max DD) | verdict |
|---|---|---|---|
| v3 | +3,279 | +11,975 (−8,812) | base |
| time stop, losers only, 60 min | +660 | −1,723 | worse → off |
| time stop, losers only, 120 min | +1,122 | +1,946 | worse → off |
| time stop (all), 180 min | +1,569 | +1,503 | worse → off. 2R targets need time; square-off at 15:15 is the only time exit |
| above/below today's open (gap held) | +3,279 | +11,975 | identical: already implied by market + relative strength + yesterday's levels |
| no entries after 14:30 | +3,745 | +11,543 (−8,496) | slightly better on 5-min |
| **no entries after 14:00** | **+3,652** | **+11,899 (−7,773)** | **better per trade on both, smaller drawdown → ADD** |
| yesterday's levels OR opening range | −910 | +15,222 | inconsistent → off |
| opening range as well | −2,262 | +8,680 | worse → off |
| **daily loss limit Rs 2,000** | +3,279 (never hit) | **+12,176 (−7,773)** | **safety rule, slightly better → ADD** |
| daily trend | — | — | NOT re-tested yet: needs real daily candles (20-day average); the 5-day average from 24 days was too crude. Daily data is available (since 2000) |

**Volume strictness (owner: volume is a must):** volume stays a MANDATORY gate — no unusual volume, no trade. `run-volume-strength.mjs`:
5-min / 30-min net Rs: none +806 / +12,911 · ≥1.0× +1,050 / +9,076 · **≥1.2× +3,279 / +11,975** · ≥1.5× +262 / +10,141 (30-min win 58%, DD −6,244) · ≥2.0× +2,168 / +4,396 (too few trades) · ≥1.2× AND current candle ≥1.0× +2,963 / +11,529 (DD −7,773). 1.2× is the best balance on both; 1.5× is a candidate for a "stricter" mode.
**Rule set v3 (updated):** market filter · relative strength · beyond yesterday's high/low · **today's volume ≥ 1.2× usual (mandatory)** · entries only 10:00–14:00 · top 3 per decision · one trade per stock per day · max 10/day · **stop new trades after −Rs 2,000 on the day** · stop 2×ATR, target 2R · breakeven after 1R · square-off 15:15.

## 🛡 2026-10-07/08 (night) — Owner's idea: softer volume entry + manage the trade after entry

**Owner's idea:** take a stock when volume is RISING or BURSTS (not only a big daily total); after entry keep watching — if price or volume weakens, tighten the stop so we exit with a small profit / no loss; if it stalls short of target and candles turn, exit early.
**Built (28 offline checks, mutation-tested):** `volMode` soft/either; exits: trailing stop (k×ATR from best close, never loosens), profit lock (+1R → stop at entry + costs = no-loss; +1.5R → lock +0.75R), reversal exit (in profit, close back below previous candle low or VWAP → exit next open), volume-fade exit (in profit, candle against us with below-usual and falling volume → exit next open). `tools/backtest/run-manage.mjs`. Base v3 now includes entries 10:00–14:00 and the Rs 2,000 daily loss limit.

| variant | 5-min (4 days) net Rs / win % / max DD | 30-min (20 days) net Rs / win % / max DD |
|---|---|---|
| M0 v3 | +3,652 / 37% / −3,607 | +11,061 / 53% / −7,773 |
| M1 soft volume (rising OR burst) | +6,554 / 44% / −3,332 | +2,302 / 51% / −10,668 (inconsistent) |
| M2 either volume (day 1.2× OR burst 2× OR rising) | +5,997 / 44% / −3,733 | +10,717 / 52% / −8,099 |
| M3 trailing stop 1.5 ATR | +3,719 / 45% / −2,838 | +13,108 / 54% / −7,012 |
| **M4 profit lock** | **+5,321 / 63% / −3,460** | **+12,094 / 58% / −7,481** |
| M5 reversal exit | +102 / 57% / −2,566 | +10,487 / 56% / −5,863 |
| M6 volume-fade exit | −42 | +2,868 (hurts) |
| M7 all smart exits | −660 | +7,621 |
| M11 v3 + lock + trail | +3,561 / 52% / −2,692 | +14,666 / 58% / −6,866 |
| M12 either volume + lock | +8,448 / 67% / −3,460 | +12,003 / 57% / −7,806 |
| **M13 either volume + lock + trail** | **+5,452 / 50% / −2,692** | **+14,232 / 56% / −7,020** |

**Reading:** the owner's idea works in its simple forms: the PROFIT LOCK (move the stop to no-loss at +1R, lock profit at +1.5R) improved both data sets and raised the win rate to ~60%; a trailing stop helped; the softer "either" volume rule helped. The "exit at the first sign of weakness" rules (reversal, volume fade) exited too early — the price often dips and continues — and reduced profit, so they are OFF. M13 improved both data sets AND lowered the worst losing run in both → becomes rule set v4. Same caveats: ~24 days, many variants tried; paper-trade before real money.
**Rule set v4:** market filter · relative strength · beyond yesterday's high/low · volume: today ≥ 1.2× usual OR a burst ≥ 2× usual in the last candle OR volume rising 3 candles in a row (with today ≥ 1.0×) · entries 10:00–14:00 · top 3 per decision · one trade per stock per day · max 10/day · stop for the day at −Rs 2,000 · stop 2×ATR, target 2R · at +1R stop moves to no-loss, at +1.5R locks +0.75R · trailing stop 1.5×ATR from the best close · square-off 15:15.

## ▶️ 2026-10-16 (Fri) — Resumed; Stage 0 in progress

Nothing was run between 8 and 15 Oct (owner busy) — the plan simply paused; no data from those days. Today (owner on holiday, market open) we resume Stage 0.
**New on the laptop (`D:\intraday\live-feed`):** `start-feed.bat` (double-click: closes any earlier feed window titled INTRADAY-FEED, then runs ONE `node feed.mjs`) and `stop-feed.bat`. Reason: the owner prefers not to type commands; Claude cannot type into terminals.
**Shifted dates:** Stage 1 (v4 + ~200 stocks) and Stage 1b (automatic paper trading) built over the weekend 17–18 Oct; first automatic paper-trading day **Mon 19 Oct**. Tue 20 Oct is a market holiday (Dussehra).

## ⚙️ 2026-10-16 (Fri, midday) — Stage 1 + 1b BUILT (v4 live scout + automatic paper trader)

- `_shared/v4.ts` + `scout-signals` (rules='v4' is now the default on the live path): closed 5-min candles only; market filter, relative strength, beyond yesterday's high/low, volume either-rule, entries 10:00–14:00, score ≥ 60, stop max(2×ATR, 0.25%), target 2R; top 3 per run, one signal per stock per day, max 10 per day; signals tagged `indicators.rules='v4'` with reasons + management settings. Old v2 path kept (`rules:'v2'`). **Verified: on the real 5-min history the live v4 code picks 36/36 of the back-tester's trades with identical stop/target** (`tools/backtest/test-v4-live-matches-backtest.mjs`). Scout e2e tests: 23 pass.
- `_shared/paper.ts` + new `paper-trader` function: every minute; enters each new v4 signal at the open of the candle forming at signal time (+0.02% slippage), ₹1 lakh per trade, manages on each closed 5-min candle with the v4 exits (stop, target, breakeven at 1R, lock no-loss at 1R / +0.75R at 1.5R, trail 1.5×ATR, square-off 15:15), daily loss stop −₹2,000, max 10 open, summary to `system_logs` after 15:30. Uses `simulated_trades` (+ new columns, `tools/sql/paper-trader-setup.sql`). **Verified: exits identical to the back-tester on all 36 trades** (`tools/backtest/test-paper-matches-backtest.mjs`); e2e 6 checks (e.g. a +1R trade that reverses closes at the locked stop with +₹104 instead of a loss). Signed-in users can call it read-only to see today's paper P&L. No real orders anywhere.
- **To go live (owner):** SQL + deploy `scout-signals` and `paper-trader` (Lovable), then the every-minute jobs.

## 🟢 2026-10-16 (Fri, afternoon) — LIVE: v4 signals + automatic paper trading running

- 13:15 Lovable (1 credit; 4 left): SQL applied (paper columns) + `scout-signals` and `paper-trader` deployed.
- 13:27 **Stage 0 dry run PASSED** on live data: 49/49 stocks, 0 errors, 18 live 5-min candles + 657 history candles each, ~37 s per run. v4 candidates at 13:27: GRASIM BUY, POWERGRID BUY; the other 47 skipped with clear reasons (mostly choppy).
- 13:43 Owner ran the job SQL in the SQL editor (free): `scout-v4-every-minute` and `paper-trader-every-minute`, cron `* 3-10 * * 1-5` UTC, x-job-token 'cron', pg_net timeout 120 s.
- 13:49 **First automatic paper trades:** HEROMOTOCO BUY 5,224.04 (13:40), ULTRACEMCO BUY 10,973.19 (13:40), GRASIM BUY 2,912.68 (13:45). Results after the 15:15 square-off / 15:30 summary.
- **Known issue:** Lovable shows "Build unsuccessful — Preview is out of date" for the web app since ~6 Oct (frontend build only; edge functions deploy fine). To investigate.
- **Owner rules today:** ask before any action that uses Lovable credits; SQL always via the free SQL editor.

## 📒 2026-10-16 (Fri, close) — First paper-trading day: result + learnings

| Stock | Dir | Entry (IST) | Entry ₹ | Exit (IST) | Exit ₹ | Why | Net % | Net ₹ |
|---|---|---|---|---|---|---|---|---|
| HEROMOTOCO | BUY | 13:40 | 5,224.04 | 14:05 | 5,208.71 | stop | −0.400 | −397 |
| ULTRACEMCO | BUY | 13:40 | 10,973.19 | 14:30 | 10,938.93 | stop | −0.418 | −413 |
| GRASIM | BUY | 13:45 | 2,912.68 | 14:25 | 2,912.32 | lockedstop | −0.119 | −118 |

**Day: 3 trades, 0 wins, net −₹928 after all costs** (daily loss limit −₹2,000 not reached). One day is far too small to judge; stage 5 needs 100+ trades.

Learnings (to test in the back-tester, NOT changed live yet):
1. **Same sector, same minute:** ULTRACEMCO + GRASIM are both cement (same group), and all three were BUYs within 5 minutes → really one bet, not three. Supports the planned v5 sector limit (max 1 per sector at a time).
2. **Late entries:** all came 13:40–13:45, near the 14:00 cut-off, with little time left to reach 2R. Test a later-entry penalty or an earlier cut-off (e.g. 13:30) for v5.
3. **"Locked" stop that still lost:** GRASIM's trailing stop moved to 2,912.90, just above the entry, and was marked "locked". But a stop that close to the entry doesn't cover costs and slippage (needed ~2,916.9), so the exit still lost ₹118. Test this rule: only count a stop as locked once it covers costs, or don't trail until 1R.
4. **Feed:** the laptop restarted in the afternoon and the feed did not come back on its own (all trades had already closed, so today's results are not affected). To do: auto-start the feed at login (Windows Task Scheduler), with the owner's approval.
5. **Owner can't see results in the app:** signals expire after 30 min and the Signals page shows active ones only; there is no Paper Trades screen. Fixes A/B pending.

Build: the "Build unsuccessful" cause was found. Lovable added drizzle-kit, drizzle-orm and postgres to package.json (commit 1c3618c) without updating package-lock.json. Lovable commit a0fc0d8 (15:23 IST) updated the lock file; it now matches package.json (checked). Owner to confirm the build turns green.

## ⏰ 2026-10-16 (Fri, 16:36) — Automatic feed + new screens
- Laptop: `auto-feed.bat` (runs the feed only Mon–Fri 08:55–15:35; restarts it after 30 s if it stops during market hours) and `setup-auto-feed.bat` (run once by the owner, OK). Created: task `IntradayFeed-Start-0900` (weekdays 09:00), task `IntradayFeed-Stop-1540` (weekdays 15:40), and Startup-folder `intraday-auto-feed.bat` (starts the feed 1 min after sign-in if it is market hours). First run Mon 19 Oct. The laptop must be on and signed in; Sharekhan must still be connected each morning. Undo: delete the 2 tasks + the Startup file.
- Known small bug (not fixed, owner not yet asked): `start-feed.bat` uses `>/dev/null` (not valid on Windows), so its "close an earlier feed first" step doesn't run.
- App (commit e1494ae, pushed free via GitHub): new **Paper Trades** page; Signals page shows all of today's signals (expired ones marked); tailwind plugin changed from require() to an ES import. **Still "Build unsuccessful" in Lovable for every GitHub push** (since 6 Oct). The lock file is in sync and there is no GitHub check, so Lovable's two suggested causes are not it. The real error is only visible to Lovable. Lovable's own edits build fine. Next: when a credit is available, send Lovable "Rebuild the preview from the latest GitHub main. If the build fails, show me the exact error text and fix only that error. Change nothing else."

## 🔬 2026-10-16 (Fri, evening) — Lessons back-tested, v5 setups tested, feed upgrade ready, why today lost

**Data:** fresh 5-min candles (49 stocks) fetched read-only and merged with the 7 Oct file: 13 days (28 Sep – 15 Oct). 10 tested days (first 3 warm up the volume averages); **6 of them (8–15 Oct) were never used to build v4** = honest out-of-sample test. Sharekhan's history did not contain 16 Oct yet.

`tools/backtest/run-lessons.mjs` (variants fixed before running; new back-tester switches maxPerSector, trailAfterR, partialAtR, minBreadthAbs, riskRs, setup='vwapPullback'|'orb'; old 28 checks + live/paper 36/36 matches still pass):

| Variant | Trades | Win% | Net ₹ all | Max DD ₹ | Net ₹ OLD days | Net ₹ NEW days |
|---|---|---|---|---|---|---|
| v4 (live today) | 94 | 46 | +2,963 | −6,126 | +3,315 | −352 |
| one per sector | 89 | 49 | +9,559 | −4,125 | +7,662 | +1,897 |
| entries 09:45–13:30 | 97 | 41 | −1,811 | −9,837 | +1,016 | −2,827 |
| trail only after +1R | 95 | 66 | +14,887 | −3,600 | +5,073 | +9,815 |
| skip choppy (±0.2%) | 80 | 46 | +1,635 | −5,508 | +1,648 | −13 |
| half at +1R | 95 | 46 | +1,573 | −6,249 | +1,944 | −370 |
| equal risk ₹500 | 95 | 48 | +2,692 | −4,565 | +1,942 | +750 |
| **sector + trail after 1R (L9)** | 88 | 69 | **+19,206** | **−2,970** | +9,177 | **+10,030** |
| L9 + ₹500 risk | 88 | 69 | +15,471 | −2,488 (9/10 green days) | +8,445 | +7,026 |
| VWAP pullback | 96 | 36 | −4,694 | | +189 | −4,883 |
| VWAP pullback + yesterday level | 72 | 40 | +2,803 | | +5,619 | −2,816 |
| ORB 30 min | 93 | 39 | −9,561 | | −1,118 | −8,444 |
| ORB 15 min | 93 | 46 | +6,244 | | −2,655 | +8,899 |

Robustness: trail-after 0.75R / 1.5R / no trailing all give similar results (+15.5k…+19.5k), so the gain is real: **the 1.5×ATR trail starting before +1R was choking trades.** Choppy filter: 0.1/0.2/0.3 inconsistent → not adopted yet. Earlier cut-off (owner's lesson 2) → worse, rejected. VWAP pullback / ORB → not consistent in both halves, not adopted. Range trading not yet tested.
**Recommendation: v4.1 = v4 + one stock per sector + trailing only after +1R** (needs a scout/paper-trader deploy = 1 credit). Equal-₹-risk sizing for the real-money stage.

**Why 16 Oct lost (checked from the database, read-only):**
- The feed only ran **12:00–15:08 IST** (it was started late; the laptop restarted at ~15:08). So for today the scout saw no candles 09:15–12:00: "stock up X% today", market direction, VWAP and day volume were all measured **from 12:00, not from the open** (e.g. ULTRACEMCO "day volume 0.23x"). The signals were based on half a day.
- The feed itself was fine while running: ~21 prices per stock per minute (one every ~3 s), only one 1-minute gap (12:22). It did not miss the moves that hit our stops.
- The market was nearly flat (+0.11%), with 2 of 3 trades in cement (same bet). GRASIM reached +0.99R, then the early trail moved its stop to just above entry → −₹118 (fixed by "trail after 1R").
- Paper entry uses the open of the candle that was forming when the signal came (13:40 open for a 13:44 signal), as in the back-test; real fills would be at the 13:44 price. Small difference (~₹1–2 per share today) but to fix: enter at the first price after the signal.
Fixes: feed now starts automatically at 09:00 (done); add a "complete data" guard (no trade unless today's candles start by 09:20) and the real-time entry price — both need a deploy.

**Feed upgrade (ready, NOT installed yet; owner approval needed):** `tools/live-feed/` = laptop files. New `recorder.mjs` keeps our own history in `D:\intraday\live-feed\data\`: `candles-YYYY-MM-DD.csv` (every 1-min candle, rewritten every 5 min) and `book-YYYY-MM-DD.csv` (once a minute per stock: price, best bid/offer + sizes, total buy/sell quantity waiting, from fields Sharekhan already sends). `parse.mjs` keeps the book fields. Tests: recorder 5/5, offline 23/23, end-to-end 11/11. The Nifty index is not recorded yet (needs Sharekhan's index code — to find).

## 📼 2026-10-16 (Fri, 18:00) — Feed upgrade installed on the laptop + records ~500 stocks and 24 indices
- Installed (owner approved): `feed.mjs`, `parse.mjs`, `recorder.mjs`, `test-recorder.mjs`, `check-feed.bat`, `record-extra.csv` in `D:\intraday\live-feed` (old copies: `feed.mjs.bak-16oct`, `parse.mjs.bak-16oct`). Owner ran `check-feed.bat` on the laptop: 28/28 checks passed.
- From Monday the feed writes `data\candles-YYYY-MM-DD.csv` (1-min candles) and `data\book-YYYY-MM-DD.csv` (order-book snapshot per minute).
- `record-extra.csv`: 494 Nifty 500 stocks (list from Wikipedia's NIFTY 500 page; HEG and JBCHEPHARM not in scripcodes) + 24 NSE indices (NIFTY 20000, NiftyBank 26009, IT 26008, FMCG 26024, Energy 26025, Pharma 26028, Auto 26033, Metal 26034, Realty 26021, PSU Bank 26027, Pvt Bank 26057, Fin Serv 26039, …). **Recorded only** — never sent to the database; the app still trades the 49 stocks. The feed asks for the 49 first, then the extras in a second message; **safety switch**: if after 90 s fewer than half of the 49 still arrive, it drops the extras for the day. Tests: extras 6/6 (incl. the safety switch), e2e 11/11, offline 23/23, recorder 5/5. To verify Monday: index prices arrive via "NC<code>" (unverified until the market is open), and Sharekhan's limit on stocks per connection.
- Sensex: Sharekhan's scrip list has no BSE codes; Sensex ≈ Nifty, so Nifty + sector indices are used instead.
- Data options checked: Sharekhan API has no date range (1–15 min = last 9 trading days, 30/60 min ≈ 1.5 months, daily = years). Zerodha Kite Connect ₹500/month includes historical candles (needs a Zerodha account; owner prefers no extra hassle for now). TrueData ≈ ₹1,440–2,796/month (live plans; history depth not published), Global Datafeeds = quote on request. Plan: free route (own recording + weekly Sharekhan pulls), revisit paid data later.

## 🧩 2026-10-16 (Fri, night) — Rule set v4.1 written and tested (NOT deployed; needs one Lovable deploy = 1 credit)
- `_shared/sectors.ts` (new, shared with the back-tester) + `_shared/v4.ts` v4.1: **one stock per sector** (`pickV4`, counting open paper trades), **late-start guard** (a stock is not traded if today's first candle starts after 09:20 → 16 Oct-type half-day data can't produce signals).
- `_shared/paper.ts`: **trailing stop only after +1R** (`trailAfterR: 1`).
- `paper-trader`: **entry at the first price after the signal** = open of the 1-minute candle after the signal minute (+slippage); the rest of that 5-minute window is managed from 1-minute candles, then 5-minute candles. Falls back to the old 5-minute entry if no 1-minute candle appears within 3 minutes. Trades record `details.entry_mode` and `details.version`.
- `scout-signals`: signals tagged `indicators.version = 'v4.1'`; response shows `openPaperTrades`.
- Tests: `test-v41.mjs` 7/7 (incl. **v4.1 live picks = back-test in 75/75 runs**), paper = back-test exits 105/105 (13-day file) and 36/36, live v4 picks 105/105, back-tester 28/28, paper-trader e2e 6/6 + new 1-minute-entry e2e 5/5, scout e2e 23/23.
- **To go live:** one Lovable message (when a credit is available) — deploy `scout-signals` and `paper-trader` from GitHub main AND fix the frontend build (Paper Trades screen).
- Monday check-ins scheduled: 09:20 IST (feed + extras) and 15:45 IST (paper results).

## 📅 2026-10-16 (Fri, night) — Daily-chart filters tested on v4.1 trades (`run-daily-filters.mjs`)
Daily candles fetched read-only (Sharekhan gives daily since 2000; kept 2026 in /home/claude/data/daily-2026.json, not in git). 88 v4.1 trades (1–15 Oct), split by conditions known before the day starts:
- trend agrees with 20-day avg: YES 0.175%/trade vs NO 0.275% → no help
- 50-day avg agrees: 0.208% vs 0.232% → no help
- 20-day avg rising in trade direction: 0.258% vs 0.175% (both halves +) → **small hint, re-test with more data**
- near 20-day high/low: 0.233% vs 0.211% → no real difference
- last 5 days in trade direction: 0.218% vs 0.219% → none
- yesterday narrow day: 0.123% vs 0.238% (15 trades) → too few
- volatile stock (>2%/day): 0.149% vs 0.298% → **hint: calmer stocks did better per trade; re-test**
Conclusion: no daily filter is adopted; v4.1 stays as is. Re-test the two hints when we have more days.

## 🌐 2026-10-16 (Fri, 20:50) — Screens published on GitHub Pages (free); Lovable unchanged
- Finding: the app builds cleanly on GitHub Actions in 4 ways (npm ci + build, build:dev, bun install --frozen-lockfile + build:dev, lint) → the "Build unsuccessful" on Lovable is inside Lovable's GitHub-sync builder, not our code. Workflow `.github/workflows/build-check.yml` builds every push.
- `.github/workflows/pages.yml` publishes the screens to **https://engamit83.github.io/intraday-insight/** on every push to main (owner switched Pages source to "GitHub Actions"). `vite.config.ts` base = env VITE_BASE_PATH (only set for Pages; Lovable still "/"), router basename = BASE_URL. Same database/login (email+password).
- Use the GitHub address to view signals/paper trades; keep using the Lovable address for "Connect Sharekhan" (Sharekhan returns to the Lovable address). Back-end deploys (v4.1) still need one Lovable message.

## 🧪 2026-10-16 (Fri, 22:30) — Owner's exit rule and range trading, first back-tests (10 days, 49 stocks)
`run-owner-exit.mjs` (same v4.1 signals, only the exit differs; back-tester switch `stopAtEntry`, record `laterHitTarget`):
| Exit rule | Trades | Win% | Net Rs | Note |
|---|---|---|---|---|
| v4.1 (stop 2×ATR) | 88 | 69 | **+19,206** | 9 of 62 non-target exits later reached target |
| Owner: stop at buy price | 95 | 0 | **−13,897** | **all 95 closed inside the first 5-min candle** (price almost always ticks below the entry right after buying); **41 of 95 later reached the target** |
| Owner + 0.1% room | 95 | 19 | −8,780 | 51 closed in the first candle; 31 of 87 later hit target |
| Owner + 0.2% room | 85 | 31 | −4,524 | 21 closed in the first candle; 23 of 72 later hit target |
Reading (per intent rule 5): many picks were right (43% reached the target after we were stopped out), but a stop exactly at the buy price is hit by the normal first-minutes wobble → exits too tight. Shown to the owner for a decision.

`run-range.mjs` (rule C7, same-day detection only: 1-hour band 0.8–2.5%, ≥2 touches each edge, flat VWAP, rejection candle at the edge, target near the other edge, exit on range break): **all versions lost** (best −Rs 11,599 on 58 trades; most exits were range breaks: 70 of 137). Large-cap stocks on these trending days broke their ranges more often than they held. Next tries: multi-day range candidates, longer-held ranges (≥ 2 h), wider bands (≥ 1.2%), only on flat-market days; test on the 500-stock recordings.

## 🛠 2026-10-16 (Fri, 23:10) — Owner's buy-price stop + learning record built (NOT deployed; goes with the v4.1 Lovable message)
- `_shared/paper.ts`: `PAPER.exitMode = 'buyPrice'` (stop at the fill price from the start; `'normal'` = back-tested stop). `newTrack/trackOnCandle/trackDone`: per trade, prediction (target reached before 15:15 and before the signal stop; best move in R) + shadow result with the normal v4.1 exits.
- `paper-trader`: opens trades with `stoploss` = buy price (`initial_stop` keeps the signal stop), `details.track` updated every minute — also after the trade itself has closed; report shows `targetReached` and `normalStopNetRs`.
- Paper Trades screen: columns "Target reached?" and "With normal stop", plus the running score "X of Y reached (Z%)" with the agreed decision rule.
- Tests: owner-rule e2e 5/5, learning-record unit 4/4, normal-mode e2e 6/6 and 1-min 5/5, paper = back-test exits 105/105.

## 📱 2026-10-17 (Sat, 01:00) — Charts per trade (live) + phone alerts via Telegram (built, not deployed)
- Paper Trades screen: click a trade → its day's 5-minute chart with buy point, exit point, stop, normal stop and target (`src/components/TradeChart.tsx`). Live on GitHub Pages.
- `_shared/notify.ts` + `paper-trader`: Telegram alerts — paper trade opened (with stop and "why chosen"), closed (reason, net ₹), day summary (incl. targets reached), **Sharekhan not connected** (from 08:50, hourly), **price feed off** > 3 min (from 09:20, every 30 min). The chat is linked automatically from the owner's first message to the bot. Token stored only in backend table `notify_settings` (RLS on, no policies) — `tools/sql/notify-setup.sql`, owner pastes the token himself. Alerts never block trading logic.
- Tests: alerts e2e 4/4 (fake Telegram), paper-trader e2e 6/6, 1-min 5/5, owner 5/5, scout 23/23.
- Goes live with the same single Lovable message (deploy scout-signals + paper-trader).

## 🚀 2026-10-17 (Sat, 14:22) — DEPLOYED: scout-signals + paper-trader from GitHub main f06589f (1 Lovable credit; 4 left)
Live from Monday 19 Oct: rule set **v4.1** (one stock per sector, late-start guard, trailing only after +1R, paper entry at the first price after the signal), **owner's buy-price stop** as the paper rule, learning record (target reached? / normal-stop shadow), "why chosen" on every signal, Telegram alert code (silent until `notify_settings` exists with a token — owner's bot setup pending: open the bot, send "hi", then run tools/sql/notify-setup.sql with the token). Lovable did not run a test call; first real check = Monday 09:20 / 15:45 check-ins (signals tagged version v4.1, trades with details.track).

## 📌 Rule for this file going forward

**Every time we test something, fix something, or confirm something with evidence, add an entry here before moving on.** This file is the single source of truth for "where we are" — if the conversation resets or context is lost, read this file first to know exactly what's been tried, what's confirmed, and what's next. Update the Experiment Log table for anything related to Bug 3.4, and add new numbered bugs/phases as new issues are found.

## 17 Oct 2026 (evening) - phone alerts: ntfy added next to Telegram (af6bcad)
- Owner could not log back in to Telegram (SMS code not arriving). Owner asked to keep BOTH so we can switch at once.
- `notify.ts` now sends to ntfy (free app, no account) and/or Telegram. `notify_settings.channel` = 'ntfy' | 'telegram' | 'both'
  (default 'both'; each channel is used only if its setting is filled). Test: test-notify.mjs 6/6.
- Private ntfy topic name was given to the owner in chat only (NOT stored in GitHub). Owner subscribes to it in the ntfy app
  and runs tools/sql/notify-setup.sql + the ntfy insert line in the Lovable SQL editor.
- Goes live with the next Lovable deploy (1 credit, needs owner approval; bundle with other changes).

## REVIEW ROUTINE (owner approved 17 Oct 2026, 22:38) - scheduled tasks deliver into this session
**Daily review, weekdays 15:45 IST (read-only):**
1. Today's paper trades (simulated_trades rules=v4) + signals: per pick - why chosen, target reached? (pred.reached / best %),
   owner buy-price result vs normal-stop result (track.shadow), net after costs; day total.
2. Reason for each miss: MARKET (Nifty flat/down, news) / RULE (weak stock, late entry, sector, direction) / SYSTEM (feed, Sharekhan).
3. Market mood: Nifty 50 day change % and intraday range (index rows NC20000 in live_candles or laptop book/candles CSV). Log it - after
   ~3 weeks test "skip flat days".
4. System health: feed from 09:15? day files written on laptop? Sharekhan connected? ntfy alerts sent (system_logs source=notify)?
5. Append a row to the REVIEW LOG below, push, send the owner a short plain-words report.
6. NO rule changes before ~30 decided trades, except clear bugs (and those only after the owner's "do it").
**Friday 16:15:** also pull Sharekhan's last 9 trading days of 1/5-min candles to grow the history (if Sharekhan connected today).
**Saturday 10:00 weekly review:** patterns across the week (BUY vs SELL, time of day, sector, price band, market mood), back-test any idea
on all recorded days, propose (never apply) changes with numbers. Running prediction score vs the 50%/40% rule.
**Decision point:** ~30 decided trades (around early Nov) -> apply the owner's 50/40 rule, propose changes for approval.

### 📈 IMPROVEMENT TRACKER (owner 22 Oct 21:22: "give me the report every day and how our app improved - it should improve exponentially")
Every daily review MUST add a row here AND report it to the owner: the app's numbers today vs before, so the improvement curve is visible.
Columns: Day | Strategy version | Trades | Winners % | Avg loss R | Biggest loss Rs | Losing day? | Net Rs (after costs) | Cumulative Rs | Research done today (variants tested, best robust finding) | Improvement proposed / applied
| Day | Version | Trades | Win% | Avg loss | Biggest loss | Losing day | Net | Cumulative | Research today | Improvement |
|---|---|---|---|---|---|---|---|---|---|---|
| 22 Oct (old v4.2, live) | v4.2 | 30 | 10% target | -0.9R | -Rs1,783 | yes | -Rs16,475 | - | 62,208 SIP variants started; textbook rules rejected (costs) | stocks in play built, live from 23 Oct |
| 23 Oct (STOCKS IN PLAY day 1, live ticks) | SIP K15 stop1.5 | 9 | 56% | -1.10R | -Rs1,133 | no | +Rs3,968 | +Rs3,968 | live = replay exactly; all days now +28.6R (76 trades, 0 losing days); tested market-direction filter (-7.5R, rejected), wider trail on big winners (no gain), no-loss at +0.5R (-10R), re-entry once after a stop (+35.3R, both halves better) | proposal: one re-entry after a stop-out (needs do it); smart warning live (alert only, net ~+Rs100 today) |
| 26 Oct (Proposal B + quality size + circuit safety + 3-of-6 re-entry + smart exit 0.3R, day 1) | SIP-B | 9 (2 re-entries) | 33% | -1.00R | -Rs1,702 (J&KBANK re-entry 1.5x) | YES | -Rs5,508 | -Rs1,540 (SIP since 23 Oct) | replay = live exactly; variants on today: no quality size -Rs4,935, no re-entry -Rs4,298, smart exit saved Rs630 (BELRISE -0.5R vs -1.1R), in-loss 0.5R worse (-Rs5,749); Stock X (gap-skipped) would have lost -Rs2,717 at 0.5x (5 trades, 0 won) -> B saved it | proposal for weekend test: re-entry at 1x size (no 1.5x) - today +Rs567; cloud 'feed OFF' alert false when cloud refuses saves |
| 27 Oct (+ re-entry v2, fade exit, E6 breadth) | SIP-B+E6 | 5 | 80% | -1.39R | -Rs1,383 (PATANJALI) | no | +Rs806 | -Rs734 (SIP since 23 Oct) | exit tests on 4 tick days: fast drop 0.5R/60s + stall 10 min = +855, worst loss -1,383 -> -1,039, winners untouched (proposed); breakeven rejected again; E6 bug fixed (breadth seeded at 09:20) | breadth rule cost today: PAYTM sell skipped would have made +1,372 (RECLTD +405 also against breadth, entered only due to the bug) |
| 28 Oct (+ E6 fix, fast drop, stall) | SIP-B+E6+X3g/h | 3 | 33% | -0.40R | -Rs1,043 (CGCL, cut by fast drop at -0.7R) | yes (tiny) | -Rs40 | -Rs774 | entry false-breakout tests on 5 tick days (confirm 30/60s, retest 0.15/0.3%, start 09:25, rvol>=4/5, range>=0.5/0.7%, OR ticks) -> ALL worse or equal except opening range >= 0.5% (+1,039, only PATANJALI) | breadth rule saved +3,290 today (5 skipped, 4 would have lost); new exits cut both CGCL losses (-1.5R full stops -> -0.7R and -0.1R) |
| 29 Oct | SIP-B+E6+X3g/h | 5 | 40% | -0.81R | -Rs1,641 (BANDHANBNK, full stop - in-loss warning could not tighten, 0.3R-from-price was beyond the stop) | yes | -Rs1,945 | -Rs2,719 | picked-vs-not-picked study done 28 Oct (P7 rvol 2-3 with breadth) | all 10 picks were SELLs (gap-up then red first 5 min) on a TREND UP day; breadth at entries 41-47% (mixed zone) let them in; exits cut 2 of 3 losers (fast drop -0.78R, stall -0.55R) |
| 30 Oct | SIP-B+E6+X3g/h | 6 | 50% | -0.60R | -Rs1,089 (PINELABS) | yes | -Rs851 | -Rs3,570 (week 26-30: -7,538) | | breadth rule COST +1,431 today (skipped buys LAURUSLABS +1,248, INDIGO +1,122 won; ADANIPORTS -939) on a NARROW-RALLY day (Nifty up via heavyweights, breadth 22-35%) |

### REVIEW LOG
| Day | Nifty mood | Picks | Target reached | Net (owner rule) | Net (normal stop) | Misses: market/rule/system | Notes |
|---|---|---|---|---|---|---|---|

**ntfy for my reports (owner, 19 Oct 08:54: "u can notify me on ntfy whatever"):** after each check/review, also send a 1-line
summary to the owner's ntfy channel via the laptop's built-in browser pane: navigate to
https://ntfy.sh/<topic>/publish?title=Claude&message=<url-encoded text> (topic is in chat history, not in GitHub). Needs the laptop
on + Claude app open; if ntfy.sh access is asked each time, ask the owner to allow it permanently.
| Thu 22 Oct (v4.2, 494 stocks, first tick-exit day) | Nifty fell to about -0.8% by ~10:07, then recovered to -0.01% (flat) | 30 (28 SELL / 2 BUY), all entered 10:01-12:18 - daily cap 30 used up by 12:18 | 3/30 = 10% (AARTIIND, ABCAPITAL, ZEEL) | - | -Rs16,475 (22 stops, 4 square-offs at 15:15, 1 profit lock, 3 targets) | MARKET+RULE: 15 SELLs in 10:01-10:11 at the market's low, then the market bounced -> 11 stopped 10:12-10:43; afternoon SELLs with market ~0% (filter lets SELL through when market is flat). SYSTEM ok: feed 09:00-15:35 all 494, tick exits 30/30 within 1 s, 16x HTTP 503 on candle saves (retried, nothing lost) | PROPOSALS (owner decides): (1) stricter market direction - SELL only if Nifty <= -0.3% AND still falling (below its VWAP / not 0.3% off its low), mirror for BUY; (2) max ~5 new trades in the same direction per 15 min (they all move with the market); (3) laptop report: morning direction BUY 75% / SELL 18% - today was a BUY day. Fix 22 Oct: Friday history pull now runs in its own window (15:40 stop task can't cut it). |
| Fri 23 Oct (STOCKS IN PLAY day 1) | Nifty -0.65%, SELL day (laptop: SELL 86% / BUY 7% worked) | SIP: 10 picks at 09:20:00, 9 trades (6 SELL / 3 BUY), entries 09:20-09:45 on ticks | 5 winners (trail), 4 stops | - | SIP +Rs3,968; old v4.2: 31 trades all SELL, 5 targets, -Rs9,306 | Losers: SWIGGY (+0.7R then stop in 4 min, then fell 14%!), WELCORP, SAGILITY, CHOLAFIN (BUYs on a down day). Winners: J&KBANK +3.1R (stock fell 17% - trail exited at -4.7%), HAVELLS +2.1R, NAM-INDIA +1.9R, COLPAL +1.2R. SYSTEM: feed ok all day; app candle saves refused (HTTP 503) ~20 times + open_trades 503 at 15:35 - app database under load, nothing lost; smart warning started 12:33 by hand | Missed: JUBLFOOD pick never broke out (correct). Big movers not in play by volume (NEWGEN, JINDALSAW rvol <1). Market-direction filter would have helped today but FAILS on all days (-7.5R). Re-entry once after a stop: +6.7R on all days (SWIGGY today) -> proposed. |
| Mon 26 Oct (Proposal B day 1) | Gap-down -0.53% (22,481), dip to 22,387 by ~09:25, then V-reversal up to 22,716 close (+0.5%; laptop research Nifty +1.09% from open) - BUY day after a falling open | 8 picks (DRREDDY never broke its level - stock then rallied +5.9% the other way), 9 trades (5 BUY incl. 2 re-entries / 4 SELL) | 3 winners (IDFCFIRSTB +0.56R, SWIGGY re-entry +0.49R, CGPOWER +0.04R) | - | SIP -Rs5,508 | MARKET: BUYs entered 09:20 at the top of the first bounce, stopped in the 09:20-09:40 dip (J&KBANK, SWIGGY, BPCL, INDUSINDBK), then all recovered (SWIGGY +6%, J&KBANK, BPCL back above entry) = MARKET TURNED (whipsaw), not entry fault; SELLs worked early then the market turned up. SYSTEM: internet drop 09:04 -> feed closed; Claude restarted 09:13:47 (picks OK); blip 10:13; cloud refused candle saves HTTP 502/503 11:20-14:37 -> false 'feed OFF' ntfy; laptop + SIP unaffected | B FAILS today: 6 losers = 4 market-turned (opening dip), 1 market-turned (BELRISE sell, market reversed up; smart exit cut it at -0.5R = correct), 1 repeat (J&KBANK re-entry, same failure as first). In-loss warnings J&KBANK/BPCL could not tighten (0.3R-from-price was below the stop = rule 'never down', correct). Winners gave back: SWIGGY re 1.58R->0.49R, CGPOWER 1.13R->0.04R (trail 1R). Signs at entry did NOT separate: losers J&KBANK had all 6 signs. |
| Tue 27 Oct | Nifty flat (open 22,707 -0.2% gap down, close 22,750 = +0.19% open->close, -0.02% vs yesterday), range 0.85%, close mid-range, 17 VWAP crosses = NORMAL/NEUTRAL index day, but BROAD market strong: breadth 54% 09:19 -> 75% 09:30 -> 73-76% all day | 10 picks (6 SELL / 4 BUY... + 10 gap-skipped, all BUY gap-ups), 5 trades (4 BUY, 1 SELL) + PAYTM skipped by breadth | 4 winners (JSWENERGY +925, BHARATFORG +782, RECLTD +405, LAURUSLABS +77) | - | SIP +Rs806 | LOSER PATANJALI -1,383 = ENTRY FAULT (weakest pick rvol 3.5, rank 10/10, opening range only 0.42% -> stop at 0.5% minimum inside noise, thin stock 5-8 ticks/min -> slipped 0.3 below stop; 1-minute collapse 09:24 too fast for the smart exit; stock never recovered -> stop was right). Smart exits locked profit on 3 trades (fade sign used on RECLTD). SYSTEM: internet drop 09:49:50-09:59:13 (feed reconnected by itself; cloud 'feed OFF' alert at 09:53 was real); 81 cloud candle-save failures (502/503/timeout) - laptop unaffected; E6 bug: RECLTD entered 09:20:00 before breadth existed -> fixed (installed for tomorrow) | Lessons: (1) breadth rule cost +1,372 today (PAYTM sell vs 65.6% breadth won) - stock-specific sells can win on up days -> the skipped list must be studied (filter to let strong against-breadth setups in); (2) entry filters to test Saturday: narrow opening range < 0.5%, rvol < 4x / last-ranked, thin stocks. |
| Wed 28 Oct | gap down -0.32%, wide range 1.23%, recovered: open->close +0.10%, close 72% of range, 6 VWAP crosses; breadth 41% 09:19 -> 61% 09:45 -> 51% 10:14 -> 63% close = NORMAL recovery day | 10 picks; 3 trades + 5 skipped by breadth | 1 winner (MAZDOCK +1,148) | - | SIP -Rs40 | CGCL sell 1.5x: fast drop cut at -0.7R (-1,043) = market turned up after 09:20 (breadth 39.5% at entry, 61% by 09:45); CGCL re-entry -145 (stall + smart exits kept it near 0). SYSTEM: feed auto-started 09:01; internet blips 12:28-12:30 and 14:23-14:24 (auto-recovered); cloud 503s. |
| Thu 29 Oct | TREND UP: gap 0%, Nifty +1.09% open->close, close 92% of range, range 1.34%, 8 VWAP crosses; breadth 46% 09:19 -> 53-58% 09:25-12:00 -> 70% close (slow grind up) | 10 picks ALL SELL; 5 trades + PIDILITIND skipped (breadth 58%, would have lost -439) | 2 winners (PNBHOUSING +1,181, RRKABEL +507) | - | SIP -Rs1,945 | 3 losers = MARKET TURNED (up day): ACMESOLAR -1,161 (fast drop cut at -0.78R), BANDHANBNK -1,641 (full stop), TITAGARH -831 (stall cut at -0.55R). Feed: did NOT auto-start at 09:00 (laptop locked/asleep or on battery - task default settings); Claude started it 09:08 (connected 09:08:18, picks OK). Internet gaps 12:49:40-12:56:06 and 14:44:27-14:54:16 (no open trades). 57 cloud save failures. |
| Fri 30 Oct | NARROW RALLY: Nifty +0.39% open->close (+0.51% day), but breadth weak all day 22-35% (most stocks down, heavyweights up); range 0.93%, 17 VWAP crosses | 10 picks (7 SELL / 3 BUY); 6 trades (all SELL) + 3 buys skipped by breadth | 3 winners (FSL +1,248, MOTILALOFS +456, ECLERX +133) | - | SIP -Rs851 | losers PINELABS -1,089 (fast drop -0.73R) + re-entry -617 (stall -0.41R), GRSE -982 (-0.66R) = small, exits worked. Feed AUTO-STARTED 09:00:26 (fix works). No internet drops. Friday history pull FAILED 15:37 (timeout - cloud slow; 86 cloud save failures today) -> rerun needed. |

## 19 Oct 2026 review findings (bugs - fixes need owner approval)
- DUPLICATE paper trades: HDFCBANK, MARUTI, ULTRACEMCO, RELIANCE, ITC opened twice from one signal (two paper-trader runs at the
  same time both saw the signal as unused). Proposed free fix (SQL): mark duplicates rules='v4-dup' (keep rows, no delete), then
  `create unique index ... on simulated_trades(signal_id) where rules='v4'` -> second insert fails harmlessly ("open failed" log).
- SECTOR rule gap: EICHERMOT (auto) signal at 10:07 while MARUTI (auto) paper trade was open (pickV4 saw only open trades, the
  MARUTI trade opened a minute after its signal). Fix: also count today's v4 signals not yet closed. Code change -> Lovable credit.
- Owner buy-price rule, day 1: all 10 exits at buy price within 1-4 minutes (~Rs145 costs each) - matches the back-test warning.
  Normal stop would have lost more today (-Rs4,676 vs -Rs1,413). No rule change before ~30 trades (owner rule).
- 20 Oct 08:41: FIXED via one Lovable message (1 credit, owner approved): dedup SQL applied (5 copies -> 'v4-dup', unique index
  simulated_trades_one_per_signal active) + scout-signals redeployed from b37dede (pending signal holds its sector).
  Verified: 19 Oct now 10 v4 trades, net -Rs1,426. Lovable also added drizzle/migrations records (harmless).

## 20 Oct 2026 - feed failure (open)
- 09:07 feed connected + "subscribe success FEED" (raw_ticks.log, which only keeps the first 25 messages per run), snapshot of
  yesterday's prices, heartbeats. From 09:15 NO prices: no live_candles rows today, no data\candles-2026-10-20.csv.
- Laptop was at the Windows lock screen (user list shows "Immanuel and Amit" and "Amit Engineer"). Console not visible.
- Next: owner photographs the INTRADAY-FEED window, then restarts auto-feed.bat. TODO (next Lovable bundle): alert "feed connected
  but no prices" (paper-trader already alerts when live_candles is stale > 3 min from 09:20 - check whether it fired today).
- TODO (laptop, free): make the feed log its own status lines to a file (feed-YYYY-MM-DD.log) so I can read errors remotely.

## 21 Oct 2026
- Feed OK today (prices from 09:15, 49 stocks in the app). 20 Oct cause found: Sharekhan socket froze silently (connected + heartbeats,
  no prices 09:15–15:32). Owner approved a WATCHDOG for feed.mjs (no prices for 2 min in market hours → reconnect) + a feed log file
  readable remotely — install after 15:30 today, test before 22 Oct.
- Owner removed the buy-price stop (intent 4/5 rewritten). PAPER.exitMode='normal' (c499bff); Lovable redeploy of paper-trader +
  scout-signals sent 09:28 (1 credit; ~3 left).
- 21 Oct ~10:30: owner asked to pull history NOW -> history-export redeployed alone (1 credit; 3 left today, 1 more planned 15:31).
  5-min history for all 494 stocks pulled (12-19 Oct, 6 days; stored in Claude's workspace /home/claude/data/h500/, not in GitHub).
  Browser downloads arrive as GUID .tmp files in the laptop's Downloads folder (complete; stage them by name).
  **First 500-stock prediction score (tools/backtest/run-predict.mjs, 4 tested days 14-19 Oct):** live picking (top 3, max 10/day,
  1/sector) 6/40 = 15% target reached; ALL accepted candidates 25% of 719. Top-ranked picks do WORSE than average -> the ranking
  is the main weakness. Hints (small samples): usual daily move 4%+ 35%, SELL 28% vs BUY 22%, Rs 200-500 27%.
  Per decision rule 7c (<40%) -> improve the selection rules. Next: test stocks-in-play ranking, realistic targets, no-chase, day-type.
- 21 Oct ~11:00 R&D on 494 stocks (6 days 5-min + 1-min, 12-19 Oct; only 3-5 judged days -> early evidence):
  * run-r21.mjs (live picking, 30 picks): v4.1 13% target reached; no-chase (<=0.5 ATR beyond yday level) 33%; in-play rank 20%;
    combo P8 36% and ~break-even; but on ALL candidates (513) none of these filters beat 25% except trend days (30%).
  * run-edge.mjs: our direction calls vs coin flip (+X% before -X%): 46% at 0.3%, 50% at 0.5%, 54% at 0.75-1% (break-even after
    costs 75/65/60/57%). => NO reliable edge yet; small quick profits (0.3-0.5%) cannot beat costs at this accuracy.
  * run-daycontext.py (2,439 stock-days): yesterday's close position/volume, gap, morning move/volume all ~47-55%. Weak hints:
    gap in the same direction >0.5% -> 58% (1% follow-through), morning volume 0.8-3x -> 54-55%, combo (morning move>=1%, morning
    vol>=1.5x, yesterday closed strong our way) 58% (90). Day-to-day swings (40%-60%) are bigger than any stock feature ->
    market day-type matters most.
  * Small moves: Rs 4-5 on a Rs 400 stock = ~1% (fine); on a Rs 4,000 stock 0.1% (below costs) -> think in %, need >= ~0.75-1%.
- 21 Oct ~10:50 early-exit test (run-earlyexit.py, 2,470 stock-days, every stock in the direction of its 09:15-10:00 move, entry 10:00):
  615 hit neither +1%/-1% (best move avg +0.58% our way, but only +0.05% at 15:15). Exit rules: hold -0.114%/trade; lock +0.25% after
  +0.5% -0.112% (winners 49%->64%); trail 0.3% -0.113%; target 0.6% -0.126%; time exits worse. => exits only reshape wins/losses;
  with no ENTRY edge every exit loses ~costs. Early exit is worth adding only on top of a selection that predicts (>57% at 1%).
- 21 Oct ~12:30 owner "do it" (build + test the 5 prediction improvements; research only). New back-tester switches: trendDayPct,
  minGapPct (gap our way, held), sectorRS, stopPct, lockAtPct/lockToPct (+ maxChaseAtr, rankBy, targetPct from earlier).
  run-r21b.mjs, 494 stocks, judged 14/15/16/19 Oct (volDays 2). LIVE picking (40 picks) | EVERY candidate:
  Q0 v4.1: 18% reached, -Rs4,602 | 26% of 735, -Rs39,861
  Q1 trend day >=0.3%: 20%, -3,761 (traded only 14+19 Oct) | 26%, -32,061
  Q2 gap >=0.5% our way & held: 23%, +5,765, winners 60% | 29% of 132, +16,286, winners 63%   <- only rule positive in both views
  Q3 sector strength: no change | Q4 pullback entry: worse (20%/-70k all)
  Q5 1% target/0.65% stop/lock +0.25% after +0.5%: 43%, -1,673 | 31%, -58,733 (more targets reached, still loses)
  Q10 Q2+Q5: 43%, -1,224 | 39%, -4,561 ; Q11 gap>=1%: +5,540 / +11,709 (28/49 picks) ; Q12 Q2+no chase: +4,461 / +5,492 (12/14 picks)
  => hint: GAP HELD is the strongest feature so far; profits come from winners running, not from many small targets. Tiny samples.
- 21 Oct ~13:30 TWO-PHASE scorecards (run-twophase.mjs, 494 stocks, judged 14/15/16/19 Oct; small sample):
  EXIT (same 132 gap-held entries): E0 live exits +0.123%/trade, +Rs16,286 (Rs1L) / +Rs9,665 (Rs500 risk sizing), winners 63%,
  kept 55% of best move, avg loss -0.83%, winners->losers 7 of 82, worst -1.95% | E2 no-loss at +0.5%: +Rs7,589, 4 of 82 |
  E3 lock ladder: +Rs4,574 | E4 half at 1R: +Rs15,267 | E6 no target + ladder: +Rs11,195 (kept 42%) | E7 ladder + 1.5xATR stop:
  +Rs1,458, avg loss -0.66%, worst -1.51%. => tighter protection saves a few winners but costs more profit; live exits best so far.
  ENTRY (fixed exit 2xATR/2R): v4.1 735 entries 26% reached, best +0.62% vs worst -0.42% (1.50); gap held 132, 29%, +0.81/-0.46
  (1.76); gap>=1% 49, 29%, +1.00/-0.49 (2.05); +trend day 40, 20%; +no chase 14, 43%. => gap held improves the entry quality.

- 21 Oct evening: morning-direction test on today's own recording (494 stocks, 1% before -1%): 74% overall (463), DOWN mornings
  (SELL) 90% of 360, UP mornings (BUY) 18% of 103 -> on a clear down day (Nifty -0.88%) direction with the market is almost
  everything. Strongest evidence so far for a market day-type / direction rule. (Scorecards with 21 Oct need 20 Oct's prices for
  "yesterday" levels -> pull Sharekhan history for 20 Oct next time Sharekhan is connected.)

- 21 Oct 19:50 (owner "do all 3 right away" - save Claude's usage by letting machines do the heavy work):
  1. NIGHTLY REPORT: tools/live-feed/daily-report.mjs runs inside the feed when the market closes (15:35): from the laptop's own
     recording -> Nifty move, morning-direction 1% test by side, gap-held test -> logs\report-DATE.txt + ntfy. No AI, no network
     except ntfy. Tested on 21 Oct: Nifty -0.88%, 74% of 463 (BUY 18%, SELL 90%), gap held 90% of 265 (vs 19 Oct close, 20 Oct missing).
  2. WEEKLY HISTORY PULL by the laptop: NOT possible without the app - Sharekhan's history needs the API key, which lives only in
     the app (correctly). Option for the next bundled Lovable message: a gateway action 'history' (feed token) so the feed can pull
     once a week by itself. Until then: Friday pull by Claude, or skip (own daily recording covers most).
  3. GitHub Actions tests.yml: all offline tests (back-tester, reversal, paper-trader e2e, history-export, feed: tick exits, offline,
     recorder, e2e, watchdog, tick e2e) run on every push.
  Installed on the laptop 21 Oct 19:56 (verified identical); GitHub tests.yml run: success.

## PROVE-THEN-ENTER TEST (1 Nov, owner "do it" for testing) - NOT live
- 1-min grid, 1,152 combinations, 13 days (build 13-22 Oct, unseen 23-30): best = strong >=1% vs Nifty + no chase (Nifty <0.3% our way) + breadth >=55% rising (sell <=45% falling):
  40 trades vs 70, against-at-once 8% vs 17%, net +32,241 vs +26,398, unseen +8,069 vs +5,323. All-day entry, top-20, volume-burst proof, profit lock 0.5R, two-way: worse.
- TICK REPLAY 22-30 Oct (real exits): REVERSED. Today's rules +8,719 | strong only +9,268 | strong+no chase +7,905 | X2 +7,243 (against-at-once 23% vs 10%).
  Why: waiting for proof makes us enter AFTER the move (26 Oct CGPOWER/IDFCFIRSTB sells delayed 09:20->09:34 became losers) and it blocked
  29 Oct's two later winners while the three 09:20 losers still passed. Verdict: NOT proposed for live. 1-min candles overstate delayed entries.
- Engine test options (OFF): proveRs, noChase, breadthRise. Next: study the 09:20 entries that go against at once on ticks (first 60-120 s).

## EARLY WRONG-ENTRY STUDY (1 Nov, owner "do it") - NOT live
- Real ticks + book, first 20-180 s after entry, 1,734 breakout trades (7 tick days), 1,976 early-exit rules tested.
- All stocks: best rule "at 30 s, R <= -0.2 and volume < opening pace -> exit" +19.9R, but it fires on only 1 of our 27 picks (+0.3R).
- Our picks: winners and losers look the SAME in the first 3 min (MAZDOCK, FSL, COLPAL, J&KBANK, JSWENERGY were back inside the range
  and negative for 1-3 min, then won 0.8-3R). Any early cut on our picks would kill these winners. Verdict: no early-exit rule.
- Real leak found: 5 losers first reached +0.5R..+0.95R and then lost (PATANJALI, BELRISE, GRSE, LGEINDIA, MSUMI = -2.5R).
  Next: tick-test a profit-protect rule between +0.5R and +1R (owner's "100 -> 105 then falls, book profit").

## PROFIT-PROTECT TEST (1 Nov, owner "yes run") - PROPOSED, not live
- Tick replay 22-30 Oct, real exits. Option protectAt/protectFrac/protectKeepR (OFF). 26 versions.
- Today +8,719 (week 26-30 -1,820, losing days 5/7, won 53%).
- Protect at +0.8R, keep half of best (stop = entry + 0.5 x best until +1R, then normal trail): +10,165, week -608, losing days 2/7, won 63%, 23 Oct big winners untouched.
- Stable 0.75-0.95R (+9,742..+10,426, all beat today). Below 0.7R it HURTS (0.4-0.6R: -1,400..+7,500) - cuts winners that dip before running.
- Covers GRSE, LGEINDIA, MSUMI; not PATANJALI (0.51R) / BELRISE (0.64R). Small sample (~4-5 trades changed).

## P8 PROFIT PROTECT - LIVE from Fri 6 Nov (owner "do it" 5 Nov 21:57)
- protectAt 0.8, protectFrac 0.5: at +0.8R the stop locks half of the best profit (rises with it) until +1R, then the normal trail.
- Phone note "PROFIT PROTECT" when it first moves a stop. Verified: replay 30 Oct +391 / 27 Oct +292 (= test); with P8 off identical to the laptop 28 Oct engine (-934).
- FEED 2-5 Nov: NOT recorded. 2 Nov log: NO_VALID_SHAREKHAN_TOKEN 09:00-09:14 (no Sharekhan login that day), then the log stops (laptop off/asleep). 3-5 Nov: no log at all (laptop off).

## CATCH-UP 2-5 NOV (owner 5 Nov 23:13 "do the things missing ... check all the 3 now")
- Feed did not run 2-5 Nov (2 Nov: no Sharekhan login; 3-5 Nov: laptop off). Sharekhan 1-min pulled 5 Nov 23:15 (494/494 stocks): 2, 3, 4 Nov. 5 Nov comes with tomorrow's pull (Sharekhan excludes the current day).
- Missed days replayed through the REAL engine from 1-min candles (tools/backtest/replay/synth.py: candles -> ticks, Nifty proxy = equal-weight top-50, corr 0.88; no order book).
  Calibration on 7 tick days: same picks/trades ~95%, but candle P&L is PESSIMISTIC (7 days ticks +11,589 vs candles -5,740).
- 2 Nov (trend up, breadth 70->72%): 4 buys, -2,287 | 3 Nov (mixed, 53->55%): 4 buys, -416 | 4 Nov (strong up +1.45%, 70->88%): 8 buys, -2,844. P8 effect +30.
  R1 all 16 trades WITH 09:20 breadth (still lost) | R2 10:15 breadth called the close 3/3 | R3 re-entries MUTHOOTFIN +824, HDFCAMC -145 | R4/R5 no data (needs live feed) |
  R6 2 Nov steady trend, 3 Nov opening dip then flat, 4 Nov trend with midday dip.
  DIAGNOSIS 4 Nov: market +1.45% but our buys were defensives (NESTLEIND, ITC, DABUR, LUPIN, NEULANDLAB) that FELL - money rotated out of FMCG/pharma. Stops were right (most kept falling).
- ENTRY TESTS (10 days, then 16 days), all vs today (P8 on): 1a stop mid-range -1,393 | 1b skip range>2% -2,580 (kills 23 Oct winners) | 1c >3% -4,067 |
  1d stop max 2% -2,205 | 1e stop max 1% -13,576 | 2a market 5-min against half +1,027 (10d) / -38 (16d) | 2b skip: 0.05% -106, 0.1% +1,584, 0.2% +150 (16d) - gain is mostly 29 Oct alone -> NOT robust |
  3a strong >=1% vs Nifty +560 | 3b 0.5% -717. VERDICT: no entry change proven. Next: SECTOR strength at 09:20 (supabase/functions/_shared/sectors.ts) - the 4 Nov defensives case.
- Engine test options added (OFF): stopMid, maxRangePct, mktDisHalf/mktDisSkip/mktMinPct. Laptop runs 6cc44a4 (P8 on) - identical live behaviour.

## DAILY REVIEW Fri 6 Nov (live, P8 on) - NET +910 (6 trades, 3 won; avg loss -654, worst -1,145; not a losing day)
- Day type: NARROW / DIVERGENCE - Nifty +1.25% but breadth 31-45% all day (index heavyweights up, most stocks down). 9 of 10 picks SELL.
- Trades: ASTRAL S +1,901 (trail 2.06R) | MPHASIS S +595 (P8) | BRITANNIA S +377 (P8) | HINDALCO S -684 (fast-drop cut) | CPPLUS S -1,145 (10:00 entry, stopped in 2 min) | LICI S -134 (stall, square-off).
- Replay of today's ticks = live exactly (+910). Without P8 +157 (P8 +753: MPHASIS -48 -> +595, BRITANNIA 267 -> 377). Soft P8 (keep +0.1R) +199.
- R1 breadth: all sells at 31-49%; PIIND buy skipped at 39% -> virtual -1,471 (rule saved 1,471). R2: 10:15 breadth 45% (weak) - right for most stocks, wrong for Nifty.
  R3 no re-entries. R4 late shadow 127 virtual -36,096 (rule_ok 30: -17,296) - still failing. R5 pre-open shadow 10 virtual, 2 won, -5,559; pre-open market buy/sell 0.57 (sellers heavy, as every day).
  R6 no opening reversal; trend in index, weakness in stocks.
- BUG (real): baseline lastClose stuck at 30 Oct (feed missed 2-5 Nov) -> gaps wrong -> 29 stocks wrongly gap-skipped (HDFCBANK "gap 10%", GLENMARK 41x, TITAN, M&M) and every trade 1.5x size.
  Replay with correct closes (Sharekhan pre-open prev_close, first5 to 4 Nov): different picks, -2,558. Live was lucky today; the fix is still required (rules must run on correct data).
  FIX PLAN (needs owner do it): when the baseline's last day is not the previous trading day, use Sharekhan's pre-open prev_close as lastClose; refresh baseline from the Sharekhan pull after missed days.
- SYSTEM: feed lost 13:50-15:30 - cloud gateway answered Unauthorized/timeouts (its token lookup in the database failed; the morning token worked) -> no ticks/candles after 13:50 for all stocks; LICI square-off used last price.
  Friday history pull failed 401 (same cause). Disconnects 10:54, 13:06 recovered in 3 s. Rerun pull-1min.bat when the cloud answers -> fill 13:50-15:30 gap.

## CLOSING-PRICE FIX - LIVE from Mon 9 Nov (owner "do it" 6 Nov 20:35)
- Previous close = Sharekhan's own 'close' (pre-open 09:00-09:15; any tick as backup - verified: during market 'close' = yesterday, ltp-close = rsChange).
  Else our saved close ONLY if saved on the previous trading day (baseline.lastCloseDay). Else NONE -> gap check off for that stock (no skip, no gap sizing) + phone note.
- Check: Sharekhan pre-open prev_close vs real 5 Nov close = exact for 494/494 stocks.
- Replay 26-30 Oct (ticks, pre-open closes): laptop engine -2,770 vs fixed -2,002 (official close changes 1 pick/day). 6 Nov: as live +910 (stale 30 Oct close, luck) vs fixed -1,537.
- Baseline refreshed on the laptop: first5 for 2-5 Nov from the Sharekhan pull (5 Nov ~2x normal volume, real), days 26 Oct-6 Nov, lastCloseDay 6 Nov.
- Data: 5 Nov 1-min pulled (494/494). 6 Nov 13:50-15:30 gap: fill from the next pull (Sharekhan excludes the current day).
- Laptop battery hit 8% at 19:26 (the cause of the evening disconnects) - owner plugged in.

## SATURDAY TESTS (run 6 Nov night, owner "start doing 2 and 3") - 18 days, CORRECT closes, fixed engine
- Days: ticks 22,23,26-30 Oct + 6 Nov (8) | candles 13,14,15,16,19,21 Oct + 2,3,4,5 Nov (10). Current rules: +7,768 (ticks +8,408, candles -640), 11/18 losing days, 52% won. Buys -5,238, sells +13,006.
- WINNER "DON'T CHASE THE MARKET": if Nifty already moved >= X% OUR way in 09:15-09:20, skip that side's 09:20 trades.
  0.15% +9,093 | 0.2% +9,093 | 0.25% +6,806 | 0.3% +3,962 | 0.4% +1,188 | 0.5% 0. 0.2%: ticks +1,310, candles +7,783, early half +2,774, late half +6,319, losing days 11 -> 7, won 52% -> 59%, days better 6 / worse 1 (26 Oct -707).
  Same finding as the independent 1 Nov win/loss study (entries after Nifty ran >= 0.3% our way: 17% win). Half size instead of skip: +4,762.
- Yesterday moved >=5% our way -> skip: +1,941 but 4% mixed, 6%/8% no effect -> fragile, monitor only. Combo with 0.2%: +10,803.
- Rejected: sector stronger/weaker -6,492 | buys need vol >=5x +580 / >=8x +2,732 but ticks -684 (mixed) | Rule 2 one-sided half -976 (ticks +1,332, candles -2,308) |
  P8 soft +2,053 but ticks -1,390 -> keep current P8 | no P8 -135.
- Engine test options (OFF): prevMoveMax, buyMinRvol, trapPct/trapMode/trapSide, sectorRel(+sectorMap).

## WEEKLY REVIEW Sat 7 Nov (scheduled 10:00; full numbers were run on 6 Nov night - see SATURDAY TESTS + review 2-6 Nov above)
- Week 2-6 Nov (correct closes): -4,032, 27 trades 12 won, buys -5,547 / sells +1,515, losing days 4/5 (prev week 2/5). Live: only Fri ran (+910, stale-close luck).
- W1 pre-open contrarian: withdrawn (regime bias). W2 one-sided half size (= Rule 2): 18 days -976 -> REJECTED.
- PROPOSED (needs do it): "don't chase the market" 0.2% (+9,093 on 18 days, every split positive, losing days 11 -> 7).
- Profit side: P1 exit leak confirmed (winners keep 40-70% of best R) -> next test: wider trail only on trend/breadth-strong days. P2/P4 not tested this week. P7 rvol 2-3 with breadth: watch.
- Open: Fri 13:50-15:30 data gap (needs laptop + Sharekhan login for the pull). Laptop not linked this morning.

## MISSED-DAY REPLAY QUALITY (7 Nov night, owner "do it")
- Calibration on 7 tick days (live +11,543): old candle replay -6,040 (picks 91% same, but entries land on the minute's extreme).
- Random high/low order (60 paths): worse (-12,724) -> order is not the main error.
- SMOOTH path (6 small steps per leg, entries/stops at the level): +6,602 (candle-colour order) / median +3,116 over 30 random orders. Still below live (~700-1,200/day), but far closer.
- 2-5 Nov estimate: old replay -897 -> smooth paths median +1,986 (range +66..+3,457); live would likely have been a small profit. Tools: tools/backtest/replay/synth_mc2.py, mc2.py.
- Next: use the smooth replay for all candle-day tests (fairer to tight exits like P8).

## NEW DATA RECORDING (owner 8 Nov "i want all of them") - record only, no rule change
- Already recorded live since 16 Oct (record-extra.csv): 23 NSE indices incl. Nifty Bank/IT/FMCG/Pharma/Metal/Auto/Energy/PSU bank... (I wrongly listed sector indices as missing).
- NEW tools/live-feed/eod-nse.mjs (+ pull-nse.bat): NSE free files per day -> data\nse\DATE\: bhavdata (delivery %), F&O ban list, price bands (circuits),
  bulk/block deals, results calendar + board meetings (next 30 days), FII/DII. Tested on the laptop for 6 Nov: 7/8 ok (ban list path fixed after a 404).
  feed.mjs now starts it in the background every morning at 09:00 for the previous trading day (separate process, cannot affect the feed).
- Example: HINDALCO results on 6 Nov = our -684 sell that day. Next: test "skip results-day stocks" once we have history (pull past calendar from 12 Oct).
- STILL TO DO: India VIX (Sharekhan code unknown - needs a master-list lookup via the cloud gateway = 1 Lovable credit, ask first); 5-level order-book depth
  (test Sharekhan's depth feed during market hours); daily backup of data\ (owner to choose OneDrive/USB).
- 8 Nov 15:39: feed-gateway deployed via Lovable (1 credit, owner YES) with read-only master_search. Lovable then started "fixing preview build errors" on its own -> STOPPED by Claude (no code changed).
  Lovable shows "Build unsuccessful / preview out of date" for every GitHub push since 6 Nov (website preview only; feed + gateway unaffected) - investigate for free, no credits.
  VIX lookup: run master-search.bat Monday after the Sharekhan login.
- 8 Nov 17:14: Lovable build fix PAUSED (out of credits; upgrade popup closed, nothing bought). Owner: resume later when credits are available (click Resume on the 4:37 PM task). Website preview only - trading unaffected.

## VERSION 1 GOAL (owner 8 Nov): every day in profit for a month (small is fine), then Version 2 = bigger profit
- Score for every test from now: 1) losing days, 2) worst day, 3) net profit. 18-day baseline: 11/18 losing days (current), 7/18 with don't-chase 0.2%.
- Next: day-level safety tests (daily loss limit, lock the day's profit, smaller size until the day is in profit) + don't-chase, on all 18 days.
- 8 Nov evening V1 tests (18 days, candle days now on the SMOOTH replay): current rules 8/18 losing days, worst -3,135, +19,369.
  Don't chase 0.2%: 6/18, +22,977. Day-level safety (loss limit 500/1000, stop at +1000/+2000, stop after 1st/2nd loser, max 5 trades): NO change in losing days
  (losses come from trades entered together at 09:20). Half size until the day is in profit: same 6/18, worst -2,321 but profit halves.
  MISTAKE FOUND: most big losers were 1.5x "gap-against" trades (JSWINFRA, BANDHANBNK, INDHOTEL, KEC...). 1.5x only when volume >= 10x: 5/18 losing days,
  worst day -2,274, +22,390 (best balance). All 1x: 5/18, -2,080, +19,920.
  PROPOSAL (needs do it): don't chase 0.2% + 1.5x only if volume >= 10x. Remaining losing days to diagnose: 26 Oct (-226), 28 Oct, 29 Oct, 6 Nov, 14 Oct.

## ZERODHA HISTORY DOWNLOAD (owner 8 Nov: Kite Connect app "trading", ₹500 Connect plan; login done 21:59 by owner)
- tools/live-feed/kite-login.mjs (+.bat): owner logs in himself; token only on laptop (data\kite-token.json, valid till ~6 AM). kite-history.mjs (+.bat): 1-min candles,
  newest year first 2026 -> 2015, data\kite\minute\YEAR\SYMBOL.csv.gz, resumable, 0.4 s between requests. Started 22:00.
- 510 instruments = 492 of our stocks (HFCL, ICICIPRULI not on Zerodha) + 18 indices incl. NIFTY, sector indices and INDIA VIX (VIX solved this way).
- Check 2026 files: NIFTY/INDIAVIX/ADANIENT 1 Jan - 6 Nov, ~78,800 rows each, prices match our feed. ~0.9 MB per stock-year -> ~5-6 GB total, ~40 min per year -> ~8 h.
- If the token expires (~6 AM) before the end: owner re-runs kite-login.bat, then kite-history.bat continues where it stopped. After all years: stop the ₹500 plan.

## MASTER DATA PLAN (owner 8 Nov 22:15 "make plan with all the data") - towards V1 (no losing day for a month)
DATA WE WILL HAVE: (a) own live recordings - ticks, bid/ask, buyer/seller totals, pre-open (exact, few days, grows daily);
(b) Zerodha 1-min 2015-2026, 492 stocks + 18 indices incl. INDIA VIX (~2,700 days); (c) NSE daily files - delivery %, circuit bands, bulk/block deals,
results calendar, FII/DII, ban list (from 6 Nov; backfill to 2022 where NSE archives allow).
NOT YET USED FROM ZERODHA (Kite docs checked 8 Nov): 1) live 'full' mode = 5-level depth WITH order counts + exchange timestamps, 3,000 instruments x 3
connections - backup feed + depth recorder; 2) futures OPEN INTEREST (oi=1 on historical candles; continuous=1 gives day candles of expired futures) ->
long build-up / short covering per stock = what big players do; 3) Nifty/BankNifty futures premium (basis) = sentiment; 4) option OI by strike -> put-call
ratio (current contracts only); 5) instruments master: F&O stock list, lot sizes; quote API: circuit limits. CHECK: are Kite candles split/bonus adjusted?
STEPS: 1 data foundation (finish download, NSE 60-day + results history, per-day liquidity without look-ahead, corporate actions) ->
2 fast smooth-replay of the real engine on all days, calibrated on our tick days -> 3 day-type map of every day (trend/flat/narrow/wild via VIX, gap, breadth)
-> 4 walk-forward rule search, thousands of variants, score = losing days first, then worst day, then profit -> 5 test each new data signal (VIX size,
futures OI, FII/DII, delivery %, results-day skip) -> 6 universe (liquid non-Nifty-500, liquidity 10/25/50/100 cr) -> 7 confirm on tick days -> owner
"do it" -> live paper month (V1 proof) -> V1 ready signal.

## 2026 FULL-YEAR REPLAY (8 Nov night, Zerodha 1-min, 209 days, real engine, smooth replay - pessimistic ~700-1,200/day vs live)
- Day types 2026 (NIFTY+VIX+breadth): NORMAL DOWN 50, NORMAL UP 45, FLAT 42, WILD 35, TREND UP 17, TREND DOWN 11, NARROW 9.
- CURRENT RULES: -61,706, losing days 125/209, worst -6,117. Buys 423 trades 41% won -37,449; sells 627, 42% won -24,257.
  By type (losing/total, net): TREND UP 15/17 -17,077 (worst type) | NORMAL UP 30/45 -34,620 | NORMAL DOWN 32/50 -24,097 | FLAT 25/42 -7,834 |
  WILD 16/35 +16,571 | TREND DOWN 3/11 +2,791 | NARROW 4/9 +2,560.
- PROPOSED (don't chase 0.2% + 1.5x only at >=10x volume): -41,566 (+20,140), losing days 90/209 (-35), worst -4,600; better in BOTH halves
  (Jan-May -35,143 -> -33,415; Jun-Nov -26,563 -> -8,151). Confirms the 18-day result on 209 days.
- Honest: even allowing for the replay's pessimism, the rules are far from V1 (no losing day). Next: rule search on these 209 days (+2025 etc. as they arrive),
  score = losing days first; first targets = UP days (TREND UP 88% losing days) and NORMAL days.

## 9 Nov 01:55 IST - V9 made live by Claude (rule 0e, paper only)
**Change:** minRvol 3 -> 10 (only stocks at 10x normal opening volume) + breadth 45/55 -> 60/40 (buy only if >=60% of stocks are up, sell only if <=40%).
**Why (smooth replay, Zerodha 1-min data):**
| | Rules of 8 Nov (P) | V9 |
|---|---|---|
| 2026, 209 days | -41,566, 90 losing days, worst -4,600 | **+11,315, 16 losing days, worst -1,800** (both halves positive) |
| 2025, 247 days, never used to choose | -24,230, 111 losing days, worst -5,911 | **+850, 34 losing days**, worst -3,088 |
Other candidates tested (24 variants on 2026, 9 on 2025): 10x+breadth 55/45 +14,371/23 (2026) and +1,894/47 (2025); single changes M1/M2/B55/B60/RV5/RV7/K5/S20 all better than P but still losing; rejected: 1% stop (-74,405), stop after 1-2 losers, proveRs, entries until 09:45.
**Weak spot:** V9 trades only on ~22% of days (37/209, 54/247) - still far from V1 (profit EVERY day). Next: find safe trades for the quiet days.
**Undo:** in sip-engine.mjs set minRvol: 3, breadthBuyMin: 45, breadthSellMax: 55.

## 9 Nov 01:55-03:15 IST - loop after V9 (all replay, nothing else changed live)
- V9 checked on a 3rd year, 2024 (246 days): old rules -59,027/133 losing days, V9 -10,447/40 -> V9 better on all 3 years, but still losing in 2024 (Jul-Sep).
- Sell-only (2026 +12,075/11, 2025 +8,052/19) FAILS on 2024 (-12,520) - sells lost in 2024 -> rejected (year-specific).
- BUY breadth 70: 3-year total +10,178 / 70 losing days vs V9 +1,718 / 90, but 2026 net -793 below V9 -> not installed (fails own bar).
- Exit tests on V9, 3 years: breakeven at 0.5R/0.7R, protect at 0.5R, stall 5 min -> none better on all years. Exits stay.
- Next: breadth sell 35, rvol 12/15/8, gap limit 0.5 on all 3 years.

## 9 Nov 04:10 IST - 4th year (2023, never used) check
| | 2026 | 2025 | 2024 | 2023 (unseen) | 4-yr total | losing days |
|---|---|---|---|---|---|---|
| Old rules 8 Nov | -41,566 | -24,230 | -59,027 | -84,996 | -209,819 | 457 |
| V9 (live) | +11,315 | +850 | -10,447 | -7,200 | -5,482 | 107 |
| Breadth 70/35 (on V9) | +4,170 | +3,530 | +5,109 | -4,612 | +8,197 | 48 |
- Breadth 70/35 beat V9 on the unseen 2023 (net, losing days 6 vs 17, worst -1,245 vs -1,552) but trades very rarely (7 days in 2023) and is clearly WORSE than V9 in the most recent year 2026 (-7,145).
- Decision (rule 0e bar not met on 2026 net): NOT installed. V9 stays. Breadth 70/35 runs as a SHADOW: each daily review replays the day's real ticks with both rules; switch only if it keeps winning on live days.
- Big picture: the opening-range breakout only makes money when volume is extreme AND the whole market agrees; most days it should not trade. To reach V1 (profit every day) a SECOND method is needed for normal days (research next: mean-reversion / VWAP / sector-leader setups on the 4 years).

## TWO SEPARATE RESEARCH TRACKS (owner 9 Nov 12:06-12:08, "remember this A and B")
- **Track A - scenario rules:** V9 stays LOCKED as base; extra rules on top, separately per 09:20 day type (gap/drive/breadth/VIX/expiry/NR7/news/global cues). Result names A-...
- **Track B - improve V9 itself:** make V9 alone no-loss (no losing year -> no losing day) and more profitable: analyse V9's own losing trades/days on all years, test fixes to its own rules -> candidate "V10". Result names B-...
- Kept separate: own names, own result files, own section in the nightly summary. Nothing goes live from either track (rule 0g); owner decides at night (~21:00, about 1 hour), he has ideas to add.

## 9 Nov 12:08 IST - TWO SEPARATE RESEARCH TRACKS (owner: "remember this A and B", results every night)
- **Track A - scenario rules:** V9 stays LOCKED as base; extra rules on top, separately per 09:20 day type (gap/drive/breadth/VIX/expiry/NR7/inside/news/global cues). Files tagged A-..., own section in the nightly summary.
- **Track B - improve V9 itself:** make V9 alone loss-free (no losing year -> no losing day), then more profitable; analyse V9's own losing trades/days on all years, test fixes to its own rules -> candidate "V10". Files tagged B-..., own section in the nightly summary.
- Never mixed. Nothing goes live from either (rule 0g); owner decides at night (~1 hr) and has ideas to add.

## DAILY REVIEW Mon 9 Nov (V9 live day 1, paper) - 0 trades, NET 0, not a losing day
- Market: FLAT OPEN / drive down, breadth ~28% at 09:20, Nifty -0.12% on the day. Feed ran 09:00-15:35, 494 stocks, closes 4/4 Sharekhan; normal end (silence after close, disconnect 15:35).
- Picks: HONASA SELL <473 (rvol 56.5) never broke (low 475). FINCABLES SELL <1266.5 (rvol 40.2) broke 09:21 but don't-chase skip (Nifty -0.65% from open by 09:20) -> fell to ~1,250 = missed winner. GLAND, ASTERDM gap-skipped.
- Shadows: late entries 165 virtual net -17,669 (confirms: no late entries). Pre-open 10 virtual +276. Breadth-skipped 0.
- Diagnosis: one missed winner from don't-chase on a strong down-drive day - noise for now (don't-chase was kept because it helps on all years); watch "drive-down + SELL pick" in Track A.
- STREAK (V1 goal): 2 market days in a row without a losing day (6 Nov +910, 9 Nov 0). Losing days so far (live SIP): 26, 28, 29, 30 Oct.

## 9 Nov - TRACK A / TRACK B RESULTS (replay, Zerodha 1-min, 2022-2026, 1,190 days) - PROPOSALS ONLY, nothing changed live
Track A (21 variants on top of locked V9, chosen per 09:20 scenario):
- Honest rolling test (choose with earlier years only, apply to next year) 2024-26: scenario rules +8,646 / 77 losing days vs V9 +1,718 / 90; but 2026 worse (+7,433 vs +11,315). Best variant per scenario changes year to year -> NOT ready; needs 2017-21 data + live scenario detector in shadow. Files: work z/scenA.py, comboA.py, trackA-results.txt.
Track B (improve V9 -> V10), totals 2022-26:
| Rules | 2022 | 2023 | 2024 | 2025 | 2026 | total | losing days | worst day |
|---|---|---|---|---|---|---|---|---|
| V9 | 1,476 | -7,955 | -10,447 | 850 | 11,315 | -4,761 | 116 | -4,479 |
| B-ST15GA (stall 15 min/0.3R + skip vs Nifty gap >=0.25%) | 2,324 | -2,555 | -4,997 | 2,758 | 11,402 | +8,932 | 83 | -4,479 |
| B-V10RE0 (+ no re-entry) | 2,533 | -2,331 | -1,383 | 1,566 | 10,285 | +10,670 | 84 | -3,088 |
| B-V10DL2 (+ stop after 2 losers) | 2,324 | -2,555 | -2,699 | 3,361 | 8,925 | +9,356 | 84 | -2,763 |
| B-R15GA (rvol 15 + gap filter) | 1,960 | -1,088 | -3,077 | 3,477 | 5,100 | +6,372 | 49 | -2,052 |
- B-ST15GA is the only one better than V9 in ALL 5 years -> proposed V10 candidate (owner decides). Undo: stallMin 10 / stallBest back, gapAgainstMax off.
- Rejected: confirm 30/60s, retest 0.1/0.2%, stop max 0.8%, fast drop 0.3R, no quality size, 4 signs (no effect), rvol 12.

## THE PLAN (owner 9 Nov 23:47-23:52: "do it stepwise and whatever can be done parallel do it that way, I want all tests on real tick days, also ... improving replays so that it becomes close to ticks")
Names (owner 9 Nov 23:40): **SIP** = the strategy (stocks in play). **BASE rules** = direction (first 5-min candle), breakout entry, range stop, smart exit, fast-drop, stall, profit protect P8, trail, square-off 15:15, re-entry, quality size. **V9** = BASE rules + 2 filters (volume 10x, breadth 60/40) = live (paper) since 9 Nov.
Goal: V1 = profit every day for a month. Direction call must go from ~53% right to 60%+, no losing year.
Steps, in order (parallel where possible); V9 stays live unchanged; nothing live without owner's "do it":
1. Measure each BASE rule + the 2 filters (RAW + each piece, V9 - each piece), 5 years - RUNNING since 9 Nov 23:20 (menuC.json, tags C-*).
2. Collect factors: global markets (DONE 9 Nov 23:45, 18 series since 2015), NSE news history 2022+ (running on laptop), Kite bundle 2017-2025 (running on laptop).
3. Direction study: which factors predict buy/sell (stock, market, news, global).
4. Combine into a better direction rule: build 2022-24, check 2025-26 + ALL real tick days.
5. Better entry: real vs fake breakout.  6. Refine exits on the new entries.  7. Shadow 2 weeks next to V9 -> owner decides.
Test rule: every change must win as full trades after costs on 2022-24 AND 2025-26 AND on all real tick days (22,23,26-30 Oct, 6 Nov, 9 Nov, and every new day).
Parallel track (owner): make the minute-candle replay match tick replay closely (calibrate on the tick days: compare per-trade entry/exit/net, fix the price-path model until the gap is small).
Tracks A/B merged into this plan (A = per-day-type rules, back after step 6). Checkpoints: direction 55% -> 60% -> no losing year -> a month with no losing day ("Version 1 is ready").
Lesson 9 Nov: V10 candidate (stall 15 + Nifty gap 0.25 filter) beat V9 on 5 years of candles but LOST on tick days (-577 vs +4,004: 23 Oct, Nifty gap +0.25 blocked 3 winning sells) -> not live. Direction check: V9 trades right by 15:15 only 42%; 80% of losers were truly wrong direction.

## THE PLAN v2 (owner 10 Nov 00:13-00:22) - REPLACES "THE PLAN" above. Base-first; filters only after the base is refined.
Owner: "I dnt want v9 just test our base rules n try refining it n then u can try applying those filters" + "all direction entry exit smart exit n so on all rules refined by testing ... and after refinement how those rules work together - this testing also for all data, also add news and external info also as base rule that decides direction n entry n exit".
BASE (new definition) = stocks in play (top 10 by unusual volume, low bar 3x) + direction + entry + stop + smart exit + fast-drop + stall + profit protect + trail + square-off + size + re-entry + NEWS (NSE announcements/results/board/bulk-block/ban/delivery) + EXTERNAL (US/Asia/Europe, crude, gold, USD/INR, US yields, VIX) as inputs to direction, entry and exit.
1. Fix the replay so it matches live (clean no-look-ahead baseline from NSE official close/turnover; then in-minute price path). Pass mark: same picks/trades on every tick day, daily net within ~Rs 200. Live feed = truth (check tick-day baselines for future data).
2. BASE edge check, all years: profit per trade before/after costs, per year, which part loses.
3. Refine each BASE rule one at a time (direction -> entry -> stop -> exits -> size/re-entry), news + external tested inside each. Idea + pass mark written first; build 2022-24, check 2025-26; tick days = replay check, not proof (too few trades).
4. Combined test: all refined rules together on ALL data (does each still help with the others on?).
5. Add filters one by one on the refined BASE (volume level, breadth, gap, ...), keep only what helps.
6. Final exam once on 2017-2021 (locked, never used before), then 2 weeks live without trading -> owner decides.
V9 keeps running live (paper) until the owner says otherwise. Step 1 of the old plan (C-* piece test) stopped 10 Nov 00:10 (needs the fixed replay).
Replay gap found 10 Nov: tick +4,004 vs minute +712 on 8 tick days; cause = different picks (liquidity list, last-minute price used as close) + tick baselines may contain future turnover (23 Oct list has later days) - to verify.

## 10 Nov 00:50 IST - LIVE CHANGE (owner "remove v9 that 2 filters I want trade all days for paper trade as of now", 00:40): BASE RULES LIVE (paper)
- sip-engine.mjs defaults: minRvol 10 -> 3 (stocks in play low bar), breadthBuyMin/SellMax 60/40 -> 0/100 (breadth still recorded, never blocks). All other BASE rules unchanged.
- Installed on the laptop 00:50 (outside market hours), verified byte-equal to repo commit 30b44ba; smoke test on 2 tick days ran clean (V9 override reproduces old numbers exactly).
- Undo (back to V9): minRvol 10, breadthBuyMin 60, breadthSellMax 40.
- Owner: posted/live paper rules will keep changing as BASE rules get refined (each change logged here + told to owner).
- Owner 10 Nov 00:44: live paper must show BOTH every day - (a) BASE (live, all trades) and (b) V9 (trades V9 would have taken: rvol >= 10 + breadth BUY >= 60 / SELL <= 40, confirmed by a V9 tick replay of the day). Daily reviews 10-13 Nov updated to report both side by side with running totals and losing days.

## 10 Nov 01:00 - REPLAY FIX, step 0 (in progress)
- Replay v2 (z/zmulti2.py): official NSE close + turnover (bhav, 1,254 days 2022-2026, packed on the laptop by bhav-compact.bat) replace last-minute price / minute turnover; no look-ahead (previous 10 days only).
- Pick match vs what live actually picked (7 live days 23 Oct-6 Nov, minRvol 3 as live then): 45/68 = 66%.
- Mismatches are mostly OLD LIVE BUGS, not the replay: live had no gap rule on 23 Oct (CYIENT +5% gap picked), used stale/missing closes before the 9 Nov close fix (GROWW -4% gap sell picked on 6 Nov; GLENMARK/TITAN/UNITDSPR wrongly gap-skipped). Rest: direction flips on tiny 5-min moves (SAGILITY, ALKEM, APLAPOLLO, ADANIPORTS) - to check open-price definition (first tick vs official open).
- Old tick-replay baselines (work/base*.json) had FUTURE turnover (look-ahead) -> old tick-day results (e.g. V9 +4,004) inflated; do not use them.
- Clean calibration needs live days after the 9 Nov fix: from 9 Nov on, compare replay (live 1-min candles + official close) with live picks/trades every day.
- Overnight: BASE and V9 on 2022-2026 with replay v2 (tags BASE/V9 in z/mdays2).
- 10 Nov 01:05 replay v2 fixes: NSE PREV_CLOSE of the replay day used as yesterday's close (covers the 8 Nov Sunday Muhurat session + corporate actions); weekend sessions excluded from the baseline (like live).
- CLEAN CHECK 9 Nov (first live day after the close fix), using live 1-min candles + clean baseline: V9 rules -> live, tick replay, minute replay all = HONASA S 56.6 + FINCABLES S 40.2, 0 trades (EXACT). BASE rules -> same 6 trades tick vs minute (entries within seconds, same exit reasons); net tick -1,299 vs minute -1,008 (diff Rs 291, minute fills slightly kinder) + 1 extra minute pick (COHANCE, tie at 3.6x for 10th place, +342).
- Running: BASE + V9 on 2022-2026 with replay v2 (z/mdays2, tags BASE/V9). Next: stricter exit fills, re-check on 10 Nov live day, then step 1.

## 10 Nov 01:40 - FIRST RESULT ON ALL YEARS WITH REPLAY v2 (= step 1 "BASE edge check", first answer)
| Year | BASE trades | BASE net | BASE before costs | V9 trades | V9 net | V9 before costs |
|---|---|---|---|---|---|---|
| 2022 | 1,110 | -55,592 | +53,366 (+48/trade) | 24 | +1,982 | +4,983 (+208/trade) |
| 2023 | 1,415 | -118,578 | +23,403 (+17/trade) | 28 | -9,970 | -6,063 |
| 2024 | 1,574 | -73,554 | +79,276 (+50/trade) | 78 | -4,009 | +6,587 (+84/trade) |
| 2025 | 1,397 | -70,658 | +68,115 (+49/trade) | 73 | +8,997 | +18,053 (+247/trade) |
| 2026 | 1,139 | -51,176 | +52,705 (+46/trade) | 52 | +8,965 | +14,865 (+286/trade) |
- BASE: win rate 41-42% every year, ~60% losing days, worst day about -5,000 to -6,800. It HAS a small edge before costs in all 5 years (+17 to +50 per trade), but costs + slippage are ~Rs 100 per trade (about 0.15% of a Rs 1 lakh position) and wipe it out.
- V9's 2 filters raise the edge per trade to +84..+286 (4 of 5 years) by trading ~20x less.
- Diagnosis: the core problem is edge per trade vs cost per trade. To win: bigger winners per trade (exits/targets), fewer and better trades (selection/direction), or lower cost per trade. Replay note: minute fills ~Rs 291/day kinder than ticks on 9 Nov, so true results are slightly worse.

## 10 Nov 09:40 - HOLIDAY (Diwali Balipratipada) + feed holiday check
- 10 Nov is an NSE holiday. Feed had no Sharekhan login at 09:00 (owner connected ~09:12), Claude started it 09:12 (owner "can u start it"), then stopped it 09:30 (owner "u can close the feed") so the baseline is not updated with a non-trading day.
- NEW (owner "shd the feed start on holidays" -> no): feed.mjs stops at once on NSE holidays and weekends (2026 list, checked against NSE + our 2026 minute data; future years via data\nse-holidays.json). Installed on the laptop 09:40 (repo commit after 'feed: stop at once on NSE holidays'). Undo: remove the holiday block after 'Starting.' in feed.mjs.
- Downloads started 09:16 (owner "start all things needed"): NSE official files 2017-2021 (590 days saved; files before ~mid-2019 do not exist under this NSE address - older years need the old bhavcopy format), news re-run (fill 34 missing announcement weeks, bulk/block deals in weekly pieces).
- Next holiday: Tue 24 Nov.
- 10 Nov 09:45 FEED WATCHDOG (owner: "if feed dnt start for working day it shd keep on detecting and trying till market ends, automatically; holidays and weekends feed shd not start"):
  - feed.mjs exits with code 3 on holidays/weekends; auto-feed.bat stops on code 3 (no restart loop) and finds a running feed by its program (node feed.mjs), not window title (Windows Terminal safe).
  - data\nse-holidays.json = 2026 NSE holidays (add next years here).
  - feed-watchdog.bat: every 5 min, weekdays 09:00-15:30: holiday/weekend -> nothing; no feed -> start; feed log silent > 4 min -> stop + restart. Logs every check to logs\watchdog-DAY.txt.
  - setup-watchdog.bat creates the Windows task "IntradayFeed-Watchdog" - run by Claude 09:44 on the owner's instruction ("u do the watchdog thing"): task created, every 5 min 09:00-15:30 weekdays; first check 09:45 today = SKIP (holiday) - works. Undo: schtasks /Delete /TN "IntradayFeed-Watchdog" /F.

## 10 Nov 10:40 - REPLAY FIX (step 0) - status
- Official files repacked with open/high/low (bhav-compact.csv, 2019-08..2026-11; earlier years need the old NSE bhavcopy format).
- Minute history was back-adjusted for corporate actions (INFY ~2.5% until early Nov): replay v2 now scales each stock-day to NSE's official high/low (2026: 5,939 of 103,214 stock-days corrected).
- MAIN CAUSE of pick mismatch found: live takes the OPEN from its first trade tick (~09:15:02), history has only NSE's OFFICIAL open (pre-open auction). They differ > 0.2% on over half the stocks (CHOLAFIN 23 Oct: 1480 live vs 1500 official). Live's last pre-open price (09:09) = official open for 99% of stocks (9 Nov).
- With the official open on the tick side, 9 tick days: picks match 78/82 (95%, was 79%), trades 41/45 (91%). Remaining gap = how trades play out inside a minute: minute replay ~Rs 900/day more pessimistic than ticks on these 9 days (mostly trail/stop timing, e.g. J&KBANK 23 Oct, FSL 30 Oct). Selection is now reliable; exit-rule tests must be confirmed on tick days.
- PROPOSAL (engine option officialOpen, OFF, needs owner 'do it'): live uses the official open (last pre-open price) as the open - then live = history for direction/gap/picks. Undo: officialOpen false.
- 10 Nov 10:30 LIVE (owner 10:22 "go to basics and decide, dont wait for me"): officialOpen ON in the live engine - the open = last pre-open price = NSE official open (same as history). Laptop engine verified = repo. Undo: officialOpen false.
- 10 Nov 10:30 STEP 1 STARTED: 23 variants (RAW, BASE, V9; RAW + each piece; BASE - each piece; RAW + volume 10x; RAW + breadth) on 2022-2026, replay v2 (official open/close/turnover, corporate-action fix). Results in z/mdays2 tags S-*.
- 10 Nov 10:35 STEP 0 CLOSED (escape rule: further path tuning on 9 days = noise-level gains):
  - High/low order inside a minute: current guess (red candle -> high first) right 88.9% on 513,636 real stock-minutes (better than nearest-extreme 84.1%) - kept.
  - Tick vs minute net gap by exit rule (9 tick days, BASE): all rules -902/day; no fast-drop -899; no stall -776; no profit-protect -750; no smart exits at all -439. So about half the gap comes from the tick-speed exit rules, the rest from entry/trail timing; the minute replay is PESSIMISTIC (conservative) by ~Rs 450-900/day.
  - Decision: replay is reliable for stock selection, direction and entry tests (picks 95%, trades 91% same). Every EXIT-rule change must also be confirmed on the real tick days (and each new live day). Replay vs live checked daily.
  - Corporate-action fix size by year (stock-days rescaled): 2023 28,035 / 2024 25,427 / 2025 18,433 - older years were heavily distorted before.
- Step 1 crashed at the first try (memory, a parallel test); restarted 10:36 alone.
- 10 Nov 10:50 STEP 2 INPUTS READY (built while step 1 runs): z/fac/global.json (1,254 days: previous completed session % change of SP500, NASDAQ, DOW, US VIX, NIKKEI, HANGSENG, KOSPI, SHANGHAI, TAIWAN, FTSE, DAX, WTI, BRENT, GOLD, USDINR, DOLLAR INDEX, US10Y) and z/fac/news.json (561,973 stock-days: results meeting/filed, filings before 09:15 with type order/deal/rating/resign/fundraise/buyback/dividend/meet/press, corporate action, F&O ban). Built by tools/backtest/replay/factors.py, no look-ahead (filings after 09:15 count for the next trading day). News packed on the laptop by news-compact.bat: announcements 782,928, board 86,860, results 43,295, actions 11,657, ban 3,970. Bulk/block deals: NSE refused (HTTP 503) - missing.
- 10 Nov 10:50 LAPTOP COPY BUG found + fixed: sending a file to the laptop twice from the same staged name re-sent the FIRST version (bhav-compact.mjs, news-compact.mjs, PROGRESS.md, CLAUDE.md were stale on the laptop). Rule from now: stage every copy under a unique name and verify it on the laptop afterwards. PROGRESS.md + CLAUDE.md re-sent and verified equal.
- 10 Nov 11:00 STEP 1 crashed twice (memory): replay v2 loaded all 7 years of official data and kept corrected prices in double precision. Fixed: load only the run's year + stocks, keep float32 (peak 1.8 GB -> 1.06 GB). Restarted 10:58 with runyears.sh (auto-retry up to 4x per year, resumable). 2022 results from before stay valid.

## 10 Nov 12:55 - STEP 1 RESULTS (replay v2, 23 variants; 2023-26 complete, 2022 78 days, rest running) - nothing changed live
- BASE: about Rs 44 per trade before costs vs about Rs 100 costs -> loses about Rs 130k per period after costs; about 60% of days lose.
- Piece value, Rs after costs, 2022-24 / 2025-26 (added to RAW | removed from BASE):
  - TRAP +51k/+49k | -35k/-70k -> KEEP.
  - QS +42k/+76k | -15k/-56k -> KEEP.
  - GAP +34k/+17k | +8k/+12k -> unclear.
  - RE +18k/+9k | +11k/+14k -> remove candidate.
  - FAST -16k/-8k | +4k/+2k; STALL -7k/-35k | +19k/+22k; P8 +1k/-34k | +15k/+44k -> remove candidates (exit rules: tick-day confirmation required).
  - CONF and CIRC: no effect in the replay (minute bars carry no flow or circuit data) -> judge on tick days only.
- Filters: RAW+VOL10 -56k/-4k (386 trades a year); RAW+BR -65k/-13k; V9 -14k/+17k (Rs 249 per trade before costs, the only one above costs).
- ROOT CAUSE: the first-5-min candle direction is right 49% (09:20->15:14 hold, 9,130 picks, 2022-26). Following the gap: 44-46%. Fading the gap: 54-56%, about 0 after costs.
  - ESCAPE RULE triggered -> step 2 = direction + selection (one level up), not more piece tuning.
- Bug note: z/step1.py (a quick direction check, not reported) subtracted 5:30 from IST-minute npz times; fixed in z/dir2.py. No other script affected (checked).
- Scripts: z/score1.py -> z/step1-score.json; z/dir2.py.

## 10 Nov 14:00 - STEP 2 FIRST RESULT: direction (z/s2data.py -> s2rows.json 9,648 picks; z/s2an.py, s2rules.py, s2stop.py) - nothing changed live
- Pass mark, written first: right >=55% AND after-cost average >+0.05% in BOTH 2022-24 and 2025-26, n>=100.
- Stocks in play drift DOWN from 09:20 to 15:14: 44% up, -0.15% on average in both periods. Nifty drift over the same window is 0.00% (labels920 after_move) -> the effect is stock-specific.
- Single factors with a stable sign (rank correlation): prev1 -0.06/-0.06, ret5 -0.08/-0.06, pos20, gap, ret20, prevrng (all mean-reversion). Global and news factors: weak (|r| <0.04).
- GBM model (build 2022-24): +0.13% after cost only at high confidence; walk-forward 2024 negative -> REJECTED (simple beats complex).
- R3 = SELL a pick at 09:20 if its 5-day rise is >=7.6%, hold to 15:14, Rs 1 lakh per trade:
  - right 59%/60%, after cost +0.29%/+0.37% (n 1,056/660) -> PASSES.
  - Per year: +87k, -2k, +225k, +106k, +136k.
  - Thresholds 3.5/5/10 are all positive.
  - With a 3% stop: all 5 years positive (+36k, +8k, +106k, +40k, +131k); worst day -13k vs -24k.
  - Losing days 39-50%.
- Mirror (BUY if 5-day fall >=7.6%): +0.28%/+0.17% after cost, but only 50% right -> candidate only.
- Ideas tried today: 8 (7 rules + 1 model). Pending: tick days, full engine run, 2017-21 final exam.

## 10 Nov 15:15 - INSTALLED ON LAPTOP: SHADOW TRACK R3 (logging only; the BASE paper trades are unchanged) - owner told the same day (rule 0f)
- New file tools/live-feed/fade-shadow.mjs. Engine hooks in sip-engine.mjs (option fadeShadow: true).
- What it does: at 09:20 it takes the top-10 stocks in play (before the gap filter = replay S-RAW picks). If a stock's 5-day rise is >=7.6% -> VIRTUAL SELL at that price; exit at 15:14 or at a 3% stop; Rs 1 lakh per trade, same costs as the engine.
- Writes data\fade-shadow-DATE.csv; the day summary has a 'fade' entry.
- Daily returns live in data\fade-dret.json: seeded from NSE bhav close/prev_close 26 Oct-9 Nov; updated after each close.
- Checks done:
  - Replay of 5 days with the new engine: BASE and RAW trades identical to before.
  - Fade trades match the analysis 12/12 stocks.
  - Live-path smoke test on the real 9 Nov ticks works (that day R3 = 2 stops, -6,345).
  - Laptop files verified byte-equal; laptop engine equalled repo HEAD before the change.
- Replay: z/zmulti2.py baseline now carries fadeDret (last 5 NSE daily returns).
- Undo: set fadeShadow: false in sip-engine.mjs, or copy D:\intraday\live-feed\sip-engine-before-fade.mjs over sip-engine.mjs.

## 10 Nov 15:35 - STEP 2 cont.: what separates R3 winners (R3 subset, split at the 2022-24 median; 23 factors tried -> strict bar)
- Only 2 factors are stable in both periods: rng5 (first-5-min range) and vixchg.
- rng5 >= 2.84%: build +0.60% vs -0.01% below; check +0.52% vs +0.18% below. A wide opening range = exhaustion.
- R3b = R3 + rng5 >= 2.84%, 3% stop:
  - per year +9k, +50k, +137k, +43k, +109k (all positive).
  - 22-24 +195k (n 529); 25-26 +152k (n 358).
  - Worst day -9.4k vs -13k for R3; about half the trades for the same profit.
  - Losing days 44-51% (still the open problem).
- Candidate only (shadow R3 logs rng5-relevant data: entry at 09:20 with the 5-min range known). Ideas tried today: 8 + 23 factor splits.

## 10 Nov 16:10 - STEP 1 COMPLETE (all 1,184 days x 23 variants) - verdicts unchanged
- Net after costs, 22-24 / 25-26:
  - RAW -245k / -169k.
  - BASE -191k / -129k.
  - V9 -8k / +17k.
  - RAW+VOL10 -41k / -4k.
  - RAW+BR -49k / -13k.
- Piece values (added to RAW | removed from BASE):
  - TRAP +24k/+49k | -21k/-70k KEEP.
  - QS +73k/+76k | -38k/-56k KEEP.
  - GAP +37k/+17k | +3k/+12k.
  - RE +6k/+9k | +6k/+13k.
  - FAST -17k/-8k | +9k/+2k; STALL -12k/-35k | +29k/+22k; P8 +4k/-34k | +8k/+44k -> exit removals need tick-day confirmation.

## 10 Nov 15:20 - COMBINED TEST (entry + exits together), z/comb.json, all 1,184 days; also 9 tick days
- Replay, after costs, 22-24 / 25-26:
  - BASE -191k / -129k.
  - BASE-RE -185k / -115k.
  - C-ALL4 (no re-entry, fast, stall, P8) -149k / -42k.
  - C-KEEPFAST -163k / -56k.
  - C-ALL4+minRvol10 -26k / +35k (Rs 199 per trade before costs; 2026 +42k).
- 9 REAL TICK DAYS:
  - BASE +6,897, 4 losing days.
  - C-ALL4 +5,112, 6 losing days.
  - C-KEEPFAST +7,251, 6 losing days.
  - -> Ticks do NOT confirm the exit removal (more losing days). Exits stay. Only 45 trades: inconclusive; recheck as tick days grow.
- Owner told: old Zerodha minute data is reliable for selection and direction (picks 95%, trades 91%), not for exit rules (replay understates fast exits by Rs 450-900 per day).

## 10 Nov 15:46 - DAILY REVIEW: NSE HOLIDAY (no trading, no trades)
- Watchdog: 70 checks 09:45-15:30, all SKIP (holiday detected), 0 restarts -> working as designed. Laptop link OK.
- Streak and running totals unchanged. BASE vs V9 vs R3 side by side starts tomorrow, 11 Nov (the first real test of the auto-start).

## 10 Nov 15:55 - OWNER CORRECTION -> RULE 0k in CLAUDE.md
- My 14:53 suggestion to "remove" exit rules (based on old data) was wrong. Exits are only REFINED, and only on real tick days.
- Old data = hints for selection/direction only. Every proposal is now tagged [TICK] or [OLD DATA - hint only].
- Stopped the old-data exit replay run. Exit refinement now runs on the 9 tick days only:
  - [TICK] stall 15/20/30 min: all worse than 10 min (net +6,103 / +5,304 / +4,872 vs +6,897; losing days 4/5/6 vs 4) -> keep stall 10.
  - P8 / fast-drop / tighten variants running.
- [TICK] Exit refinement results, 9 tick days (BASE now: +6,897, 4 losing days, worst -2,355):
  - P8 keep 25% of best (protectFrac 0.25): +9,270, 4 losing days, worst -2,355 -> BEST. The gain comes from 2 days (23 Oct, 27 Oct).
  - P8 keep 35%: +8,827, 4. P8 start at 0.9R: +7,629, 4.
  - Fast-drop 0.7R / 1.0R: +5,080 / +4,926, 6 losing days -> keep 0.5R.
  - Stop tighten to 0.5R: +7,562, 5 losing days, worst -3,005 -> keep 0.3R.
  - PROPOSAL (not installed): P8 protectFrac 0.5 -> 0.25. Sample is small (50 trades); re-check daily as tick days grow; owner decides.
- [TICK] Owner proposal 16:16, P8 keep 10-15%: 10% +9,582; 15% +9,193; 20% +9,294; 25% +9,270; 35% +8,827; 50% (now) +6,897. Losing days 4 and worst -2,355 for all.
  - 10-25% are equal within noise (they differ only on 30 Oct). Clear gain vs 50%: about +2,300 to +2,700 on 9 days.

## 10 Nov 17:55 - MAKE OLD DATA = LIVE: the minute-close proof test (owner 17:01-17:34) [TICK]
- Idea: if every decision happens at minute ends, old data and live see the same inputs. Proof gate: the same engine on (A) live ticks cut to minute ends vs (B) Zerodha candles must give the same trades; only then run 5 years.
- Result on 8 tick days (9 Nov excluded: its candles were built from our own ticks):
  - Picks same 54/72; trades same 33/53; A +12,130 vs B +2,271 -> NOT EQUAL, gate closed.
- Cause 1: only 86-93% of minute-end prices are identical. The Sharekhan feed samples trades with a delay; Zerodha records every trade.
- Cause 2: live day_volume includes pre-open volume (A/B 1.04-1.05); subtracting the 09:15:00 tick volume gives 0.95-0.98.
- Proposed fix: record a Zerodha Kite websocket feed next to Sharekhan (recording only), then re-run the gate on Kite days. Asked the owner (token / morning login).
- Scripts: tools/backtest/replay/mcbuild.py, mccmp.py.

## NIGHTLY SCORECARD 10 Nov 2026 (rule 0j) - replay v2 = [OLD DATA - hint only] except where marked [TICK]
Rs after costs (before costs in brackets); losing days / market days; worst day; win % per trade.
| Year | BASE (live paper since 10 Nov) | V9 (BASE + 2 filters) | R3 shadow (sell 5d rise >=7.6%, 3% stop, Rs 1 lakh) | R3b (R3 + 5-min range >=2.84%) |
|---|---|---|---|---|
| 2022 | -14k (+97k), 132/245, worst -3,776, 1,155 tr, 43% | +5k (+8k), 12/245, -2,405, 28 tr | +36k (+59k), 29/76*, -9,823, 155 tr | +9k (+18k), 23/76*, -6,292, 65 tr |
| 2023 | -109k (+28k), 152/243, -4,963, 1,432 tr, 41% | -8k (-5k), 19/243, -2,178, 28 tr | +8k (+70k), 108/243, -10,886, 425 tr | +50k (+78k), 71/243, -6,292, 195 tr |
| 2024 | -68k (+82k), 142/243, -6,827, 1,604 tr, 43% | -4k (+7k), 36/243, -4,479, 88 tr | +106k (+175k), 95/230, -12,678, 476 tr | +137k (+176k), 72/230, -9,438, 269 tr |
| 2025 | -84k (+55k), 143/246, -5,561, 1,429 tr, 40% | +7k (+17k), 32/246, -3,088, 77 tr | +40k (+90k), 74/245, -14,579, 341 tr | +43k (+68k), 49/245, -9,874, 171 tr |
| 2026 | -44k (+59k), 115/207, -4,882, 1,138 tr, 42% | +9k (+15k), 17/207, -2,150, 53 tr | +131k (+177k), 65/207, -10,942, 319 tr | +109k (+136k), 48/207, -9,438, 187 tr |
*R3 2022 covers only 76 days (the dataset was built before 2022 finished) -> rebuild pending.
- Direction accuracy (09:20->15:14 hold): BASE first-5-min candle 49%. R3 without stop 59-60%; with the 3% stop the win rate is 49-57% (the stop cuts some later winners).
- [TICK] 9 tick days, BASE: +6,897, 4 losing days; P8 keep 10%: +9,582 (proposal, owner decides).
- Replay-vs-live:
  - picks 95%, trades 91%; replay pessimistic Rs 450-900 per day.
  - Minute-close gate (live ticks cut to minute ends vs Zerodha candles, 8 days): trades 33/53 -> NOT equal; only about 90% of minute-end prices identical.
  - Next: compare Sharekhan 1-min candles vs Zerodha 1-min candles (2-5 Nov).
- Plan step: step 1 done; step 2 (direction) - R3 found, in shadow from 11 Nov. Losing days are still the main gap to V1: R3 loses on 40-50% of the days it trades.
- Laptop: link dropped at about 20:20 -> this entry gets copied at the next link (rule 0c).

## 10 Nov 21:15 - SHAREKHAN 1-MIN CANDLES vs ZERODHA 1-MIN CANDLES (owner 20:49), 18 days 12 Oct-5 Nov, 3.2M stock-minutes (z/skz.py, skz2.py) [MEASURED]
- Identical (within 5 paise): close 85-89%, high/low 82-85%, open 58-64%, all four 44-50%. Volume: median ratio 1.000, 80% within +-2%.
- Size of the differences (3 Nov): close differs by median 0.00%, p90 0.02%, p99 0.11%; only 1.1% of minutes differ by >0.1%.
- => The two brokers build minute candles slightly differently (trades near the minute boundary go into different minutes). Neither is "the exact exchange record"; NSE publishes no official 1-min candles.
- => No data source will match another 100%. The 33/53 trade mismatch comes from rules sitting on knife edges (tiny price or volume differences flip a pick, a breakout or a stop).
- Next idea: make rules robust to tiny differences (breakout by a small margin, a buffer on the pick cut-off). Then the result is the same on any data source, and less luck-dependent live. Test: the A-vs-B match must rise without losing profit on ticks.

## 11 Nov 11:30 - MOVE STUDY (owner 10:40): what starts a good move, any minute of the day - BAJFINANCE + ANGELONE 2022-26 [OLD DATA - hint only]
- Good move (defined first): from a minute's close, +1.0% in the direction before -0.4% against, by 15:15. Every minute 09:20-14:45, both directions.
- Moves are common:
  - BAJFINANCE has an up move on 52-73% of days and a down move on 60-77%.
  - ANGELONE has an up move on 82-94% and a down move on 92-97%.
  - Starts by hour: 09h 27-33%, 10h 22-24%, 11h 16-17%, 12h 14%, 13h 9-12%, 14h 4-7%.
- Base good-rate (random minute): BAJ 14%, ANGEL 22-23%. Break-even for a +1%/-0.4% trade after costs: 39%.
- Factors, all STABLE across 2022-24 and 2025-26 but modest:
  - Time 09:20-10:25: BAJ 23%, ANGEL 28-29%; after 13:40: 3-16%.
  - Break of the day's high/low in the direction: BAJ 22%, ANGEL 27-30%.
  - Momentum with the trade (15-min move, from open, above/below VWAP): about 1.3x.
  - Rising volume (rvol5 top fifth): 1.3x. High VIX: 1.4x.
  - Gap, previous-day move, 5/20-day trend: no clear effect.
- All factors together (GBM built 2022-24, checked 2025-26): best good-rate BAJ 23%, ANGEL 31% -> below 39%. Not tradeable at +1%/-0.4% on these factors alone.

## 11 Nov 12:30 - MOVE STUDY v2, AUDITED (owner 10:52 "be sure about your finds") - BAJFINANCE + ANGELONE 2022-26 [OLD DATA - hint only]
- Fixes vs v1:
  - Realistic trade (+1% target / -0.4% stop / else exit 15:15).
  - One signal per day and direction (no double counting of consecutive minutes).
  - Added news, results, US night, Asia morning, VIX.
- Pass mark (written first): first-signal trades average >0 after costs in BOTH periods, n>=60.
- A) Good moves are common:
  - BAJ: up on 52-73% of days, down on 60-77%; median run 1.1-1.2%.
  - ANGEL: up 82-94%, down 92-97%; median run 1.3-1.5%.
  - Starts: 09h 27-33%, 10h 22-24%, then falling.
- B) At move STARTS vs other minutes (stable in both periods):
  - early 09:20-10:25: 37-46% vs 20%.
  - volume >1.5x normal: 40-50% vs 29-34%.
  - VIX>=16 (BAJ only): 46% vs 32%.
  - Results/board day (BAJ only): 5% vs 3%.
  - Momentum / VWAP / Nifty / sector / gap / news / US / Asia: no difference.
  - NOTE: starts occur at turning points (last-15-min momentum is slightly AGAINST at starts), which can only be known afterwards.
- C) Entry rules (break of day high/low, + early, + momentum/VWAP, + volume, + Nifty): NONE PASSES.
  - All average -0.09% to -0.20% per trade after costs, i.e. about 0 before costs. Win 25-33%.
- CONCLUSION: for these 2 stocks, price/volume/time/news/global at the minute level give NO entry edge for a +1%/-0.4% trade.
  - The only lasting edges so far are selection-type (R3: fade stocks up >=7.6% in 5 days).
  - Next candidates: order flow on tick days (buyers/sellers); other targets/stops; all stocks.
- CHECK LOOP (owner 11:03: repeat checks until 2 clean rounds in a row), z/verify_move.py + verify_an.py (independent code):
  - Round 1: 2 MISTAKES.
    (a) Missing minutes on ~9% of days made the 5/15-min moves look further back -> fixed: every day aligned to the full 375-minute grid.
    (b) Quiet minutes gave near-zero "normal volume" -> fixed: floor 0.25x the mean. Datasets rebuilt.
  - Round 2: CLEAN (good/trade/fromOpen/breakout/VWAP/mom5/mom15/rvol5 re-computed for 300 random minutes each, 0 differences). Rule table re-computed independently: identical.
  - Round 3 (new random sample): CLEAN -> loop stopped.
  - Conclusions unchanged: no entry rule passes; all about -0.1 to -0.2% per trade after costs.

## 11 Nov 15:30 - 2% MOVE EVENT STUDY (owner 14:14) - BAJFINANCE + ANGELONE 2022-26 [OLD DATA - hint only]
- Move = +2% before -0.4% against (by 15:15). Start = the best-price minute of the move. Several moves per day allowed (a new one needs a >=1% pullback first).
- CHECK LOOP:
  - Round 1: MISTAKE, one trend counted up to ~10 times (4 Jun 2024) -> fixed.
  - Rounds 2 and 3: CLEAN.
- COUNTS:
  - BAJ: 479 moves on 414 of 1,175 days (25-46% of days per year); median full move 2.6%; median 130 min to reach +2%.
  - ANGEL: 1,664 moves on 902 days (72-82% per year; 3+ moves on 17-53 days a year); median 3.0%; 52 min to +2%.
- START TIME: BAJ 51% at 09:20-09:35 and 70% before 10:00; ANGEL 40-44% at 09:20-09:35 and about 57% before 10:00. Same in both periods.
- AT THE START (lift vs ordinary moments, both periods, both stocks):
  - first 30 min x6-7;
  - turn (15 min before going the other way) x3-4;
  - at the day's extreme against x3-4;
  - day volume >1.5x x2.6-3.2;
  - 15-min volume >2x x1.7-2.2;
  - Nifty last 15 min against x2-3 (stock turns with/before Nifty);
  - results day x2.5-2.8;
  - volatile lately x1.4-1.7;
  - VIX>=16 (BAJ) x1.5.
- No effect: gap, yesterday, 5-day trend, news (in general), US night, day-high breakouts (moves rarely start AT a breakout; it is the turn that matters).
- DURING the move, Nifty/sector move the same way: BAJ 64-76%, ANGEL 28-38% (BAJ follows the market more, ANGEL moves more on its own).
- TYPES: opening drive 41-53%; turn at the day extreme 32-36%; middle 11-27%.
- CAUTION (to analyse tonight): "turn / at the extreme" is partly built in, because the start is chosen as the best price. Check: similar moments that did NOT become 2% moves are far more frequent (per-minute success only 1-6%). Next: a per-day, first-signal test to see if a usable entry exists.

## 11 Nov 15:00 - REAL 2% ENTRY TEST: confirmed turn (z/turn.py) [OLD DATA - hint only]
- Rule: 09:20-10:30; day volume >= 1.0x/1.5x normal. BUY when the close is 0.3/0.5/0.8% above the day low (SELL mirror). First trigger per day; stop at the day low/high (>=0.3%); target +2%; else 15:15.
- Pass mark: >0 after costs in both periods.
- BAJFINANCE: all 6 variants negative in both periods (-0.05 to -0.13% per trade; win 35-43%).
- ANGELONE: near break-even. Best: volume 1.5x + confirm 0.5%: 22-24 -0.025%, 25-26 +0.085%; years -27/+25/-5/+6/+8%. NOT a pass (2022 and 2024 negative).
- => A price-only turn confirmation does not separate real 2% starts from false ones. The candidate missing ingredient is order flow (buy vs sell quantity), which only live ticks carry.

## 11 Nov 15:30 - CLEAN 2%+ MOVES (owner 14:45: at least 2% without coming back to the buy price; tolerance 0.05%) [OLD DATA - hint only]
- Check loop: 2 clean rounds. Strict 0.00% tolerance gives almost the same counts (BAJ 432, ANGEL 1,376).
- BAJFINANCE: 453 moves on 398 of 1,175 days (24-45% of days per year); median full move 2.6%; median 133 min to +2%; 45-47% start 09:20-09:35.
- ANGELONE: 1,498 moves on 873 days (70-80% per year; 2+ moves on 81-97 days a year); median 3.0%; 57 min; 35-39% start 09:20-09:35.
- Factors at the start (both stocks, both periods):
  - first 30 min x5-6;
  - turn (15 min before going the other way) x3-4;
  - at the day's extreme against x2.6-3.3;
  - day volume >1.5x x2.3-2.9;
  - Nifty last 15 min against x2-2.9;
  - 15-min volume >2x x1.6-2;
  - results day (BAJ) x2.3-2.5;
  - volatile lately x1.3-1.5.
- No effect: gap, yesterday, 5-day trend, news, US night, breakouts.
- During the move, Nifty/sector move the same way in BAJ 67-81% (ANGEL 28-38%).
- Spreadsheet of every move: clean-2pct-moves-v2.xlsx (sent to the owner).

## 11 Nov 15:46 - DAILY REVIEW: NO TRADING DAY (Sharekhan login blocked after wrong attempts; owner away from the laptop)
- Feed: started 09:00 automatically, retried every 30s until 15:35, never got a Sharekhan token (some database timeouts after 12:52). Watchdog OK all day.
- BASE 0 trades, V9 0 trades, R3 shadow 0 trades; no ticks recorded. Running totals unchanged. Not counted as a losing day (no trading).
- Lesson: no early alert -> proposed an 08:55/09:05 login check plus a laptop ntfy alert (waiting for the owner's OK). Zerodha live feed planned as a second source (owner OK 10:27, to build).

## 11 Nov 17:30 - ALL-FACTOR RULE FINDER, BAJFINANCE + ANGELONE (owner 16:36-16:42) [OLD DATA - hint only]
- Data (z/f3.py): every minute 09:20-14:45 x both directions, 2022(Mar)-2026, 49 factors (owner's + Claude's).
  - Not available in minute data: market breadth per minute; buyer/seller quantities.
  - Outcomes: clean 2% (no dip >0.05%); trade = +2% target / 0.5% stop / 15:15.
- Check loop: data rows re-computed independently 2 rounds CLEAN. Rule table re-computed independently: identical.
- Must-haves: BAJ none useful (only "within ~3.5 h of the day's extreme"); ANGEL none.
- Alone (lift in both periods):
  - BAJ: early <=10:25 x1.9-2.1; results day x1.8-3.0; VIX>=18 x1.7-1.9; 15-min volume >=1.8x x1.5-1.7; 30-min momentum our way x1.5; day volume >=1.55x x1.45; near 20-day high (buy)/low (sell) x1.45; Nifty/sector/peers moving our way x1.3-1.5.
  - ANGEL: only time of day (early x1.6-1.7); nothing else >=1.3x in both periods.
- Rules (beam search, 16,959 variants tried -> strict luck bar), first signal per day:
  - BAJ best: near 20-day extreme + sector strong since open + sector dipping last 15 min: 22-24 +0.23%/trade (114), 25-26 +0.007% (71). Technically passes, but about 0 on unseen years -> NOT real given the number of tries.
  - ANGEL: best 2022-24 rules +0.39 to +0.53%/trade ALL fail on 2025-26 (-0.18 to -0.34%) -> over-fitting, rejected.
- Same or different: DIFFERENT. BAJ = market/sector-driven momentum stock (factors measurable). ANGEL = stock-specific (minute factors explain little; only time of day) -> probably needs order flow / news detail.

## 11 Nov 18:00 - LIVE-TICK RULE TEST with ORDER FLOW (owner 17:02) - all ~515 stocks x 9 tick days [TICK, small sample]
- z/tf.py: per tick, buyer/seller-initiated volume (price vs previous bid/offer), book imbalance, spread. Per minute x direction: of5/of15/ofDay (buy-sell share), bookImb, spread, mom15, fromOpen, posInDay, vol15rel, range, time. Outcome as before.
- Build = 22-28 Oct (5 days), check = 29 Oct-9 Nov (4 unseen days).
- Alone:
  - order flow (of5/of15/ofDay) has NO consistent link to clean 2% moves;
  - wider spread x2 (more volatile stocks); big early range x1.4-1.6;
  - time strongest (09:20-10:25: 2.9%/2.3% vs after 13:40 0.5%/0.4%).
- Rules (3,630 tried): best build +0.39%/trade -> check +0.02% (days +57/-88/+43/+12) => NOT real.
  - Partly an artifact: with no direction condition the first signal is a buy at 09:20, so it rode market direction.
- The 2 stocks (13 moves only):
  - BAJFINANCE: at moves the order flow was WITH the move (day buy-sell share +0.11, book imbalance +0.12, vs 0 at other minutes).
  - ANGELONE: no difference.
  - Too few to make a rule; record daily.
- 11 Nov 18:15 YEARS vs LIVE comparison (owner 17:28):
  - Pre-defined "momentum with the market" rule (<=10:25, moved our way, near the day's extreme our way, Nifty our way), not mined:
    - YEARS: loses every year (BAJ -0.05 to -0.20%/trade; ANGEL -0.03 to -0.19%).
    - LIVE 9 days: positive (BAJ 7 trades +0.26%, with buyers stronger +0.60%; ANGEL +0.72% / +0.95%).
  - => Live and years disagree; 7 trades of live is luck-sized (up-trend days). The only factor agreeing everywhere is TIME (09:20-10:25).
  - BAJ buyer pressure: a candidate, not proven.
- 11 Nov 19:05 COMBINED (owner 18:53: the exact 95% from years + order flow from live ticks):
  - Setups from years (MOMENTUM, TURN, EARLY) on live all-stock data, with and without buyer/seller/queue confirmation (6 variants each), build 22-28 Oct, check 29 Oct-9 Nov.
  - All -0.05 to -0.18%/trade after costs. Confirmation does not improve any setup; the opposite flow ("sellers stronger") is the same.
  - => Order flow as recorded (Sharekhan ~1 s snapshots, best bid/offer only) does not add an entry edge on these days.
  - No rule for the 2 stocks. Direction stays the unsolved part; R3 (selection/mean-reversion) is still the only edge.

## 11 Nov 23:30 - R3 SUPPORT STUDY, SELL SIDE (owner 22:51-23:02) [OLD DATA - hint only]
- Data: 1,716 R3 stock-days (09:20 pick with 5-day rise >=7.6%), every minute 09:20-14:45, 27 sell-side factors (z/r3f.py). Check loop: 2 clean rounds.
- Outcome: clean = falls >=2% without going above the sell price (0.05%); trade = target -2% / stop +0.5% / else 15:15.
- R3 sold at 09:20 with this tight trade: about 0 after costs (-0.006% / -0.017%), clean 2% on only 6% of trades, win 26%.
  - => R3's edge (hold to 15:14, 3% stop) is NOT a clean move: these stocks swing up first. R3 needs room.
- Support factors alone (both periods):
  - day high made in the last 31 min x1.55; early <=10:25 x1.55;
  - price ticked UP in the last 3 min x1.3; very high volume (15-min >=11x normal) x1.3;
  - bigger run (5-day >=18%, 20-day >=28%) x1.25-1.35.
  - Falling volume and weak Nifty: no help.
- Rules (8,632 variants tried): the best on 2022-24 (+0.33 to +0.39%/trade) ALL fail on 2025-26 (-0.02 to -0.34%). No rule.
- Owner's method note 23:18: entry = the first moment the factors are present (not fixed minutes); 09:20 is the fallback.
- Next: buy side (5-day fall >=7.6%), same study, run separately (owner 23:02).

## 11 Nov 23:55 - R3 SUPPORT STUDY, BUY SIDE (mirror: 09:20 pick with 5-day FALL >=7.6%) [OLD DATA - hint only]
- 518 stock-days, every minute, same 27 factors mirrored (z/r3f.py buy -> r3fb.npz). Check loop: 2 clean rounds.
- Buy at 09:20 with target +2% / stop 0.5%: +0.07% / -0.09% after costs; clean 2% on 6% of trades. Not a clean entry either.
- Support factors alone (both periods):
  - day LOW made in the last 28 min x1.6-1.9; price within 0.8% of the day low x1.5-1.6;
  - first 5 min fell >=1.9% x1.35-1.4; price below the 20-day low by >=1.9% x1.35-1.6;
  - down >=2.7% from the open x1.3-1.6; yesterday's delivery >=55% x1.3-1.4; early x1.3-1.5.
- Rules (8,632 tried): ONE passes the mark:
  - yesterday fell >=6.9% + price rose >=0.17% in the last 3 min + not up more than 0.6% in the last 30 min.
  - 2022-24: 101 trades +0.42%; 2025-26: 80 trades +0.085%; years +12 +9 +21 +4 +3 (%). Clean 2% only 5-8%.
  - Weak on unseen years and found among 8,632 tries -> CANDIDATE ONLY, not a rule.
- All other top rules fail on 2025-26.
- Both sides: the "clean 2% without going against" entry does not exist in these overheated/oversold stocks with minute factors; the reversal is real but needs room.

## 12 Nov 00:15 - SCENARIO S1 (reversal at the day's extreme) - owner 11 Nov 23:31: "make it a rule for both sides, check on live; one entry scenario, not the only entry"
- RULE S1 (fixed, not tuned):
  - Stock: 09:20 pick with a 5-day move >=7.6% (up -> SELL, down -> BUY).
  - Entry: first 1-min bar close 09:20-10:25 where the day's high (sell) / low (buy) was made within the last 30 min and price is >=0.3% off it.
  - Stop: 0.1% beyond that extreme. Exit: stop or 15:14. Rs 1 lakh per trade.
- [OLD DATA - hint only] z/s1.py, after costs:
  - SELL: 2022-24 1,054 trades +0.23%/trade (+243k); 2025-26 660 trades +0.24% (+156k); all 5 years positive (+55k, +9k, +178k, +47k, +109k). Win 39-42%.
  - BUY: 2022-24 251 trades +0.38% (+94k); 2025-26 263 trades -0.01% (-3k); 2022 and 2026 slightly negative.
  - BOTH: all 5 years positive (+54k, +19k, +263k, +63k, +90k).
  - Weak points: wins only ~40% of trades (big winners, small losers); 54-58% of its trade-days lose; worst day -Rs 8-20k; average stop distance 1.8%.
- CODE (repo, NOT yet on the laptop - link was down at 00:10): tools/live-feed/fade-shadow.mjs (S1 inside the shadow module) + one line in sip-engine.mjs (passes the 5-min high/low).
  - Records to data\s1-shadow-DATE.csv and the day summary (fade.s1). Virtual trades only; BASE paper trades untouched.
  - Checks: replay of 5 days -> BASE trades identical; S1 trades close to the study (small differences: 5-day return source near the 7.6% line, entry one tick after the bar close). Live-path smoke test on the real 9 Nov ticks works (that day 2 sells, both stopped, -2,591).
  - Install: at the next laptop link outside market hours. Undo: copy sip-engine-before-fade.mjs back, or set fadeShadow: false.
- Method notes from the owner: entry = the first moment the factors are present (no fixed clock times); 09:20 Selection Search may enter before 09:20 when factors are decisive (not started).

## 12 Nov 00:30 - OWNER DECISIONS 11 Nov 23:41 -> S1 SELL ONLY + RULE 0l (enter at the first moment, 09:20 only as fallback)
- S1 buy side removed (S1.buySide false in fade-shadow.mjs; undo = true).
- Finding: 85% of S1 entries fire at the first allowed bar (09:20), 14% at 09:21-09:25 -> the turn usually exists BEFORE 09:20, so starting earlier matters.
- Next: S1-EARLY test on old data (all stocks with a 5-day rise >=7.6%, active from the first minutes, entry from 09:16) before any code change.

## 12 Nov 01:10 - S1-EARLY TEST (rule 0l) [OLD DATA - hint only] z/s1early.py - S1 on the laptop stays as installed
- Universe: any liquid stock with a 5-day rise >=7.6%, active (day volume so far >=3x normal), SELL only, same entry/stop/exit as S1.
- EARLY (entry possible from 09:16): 22-24 6,745 trades +0.094%/trade (+633k); 25-26 3,879 trades +0.030% (+116k); 2026 -20k. 81% of entries by 09:20 (51% at 09:16).
- FALLBACK (same stocks, from 09:20): 22-24 +0.091% (+542k); 25-26 +0.038% (+128k); all 5 years positive.
- => Entering before 09:20 gives NO advantage here (same per-trade result, 2026 worse). Waiting to 09:20 costs nothing for this scenario.
- => The wide universe is much weaker than the top-10 picks version (+0.23%/trade both periods): the "most active 10" selection is what carries S1.
- Clean 2% share 4-7% in both; losing trade-days 53-59%; worst days -Rs 12-37k (about 9 trades a day).
- Installed 12 Nov 00:35 on the laptop (verified): S1 sell-only shadow (fade-shadow.mjs, sip-engine.mjs), CLAUDE.md rule 0l, PROGRESS.md.

## 12 Nov 01:40 - 09:20 SELECTION SEARCH per stock, rule 0l (entries from 09:16), target CLEAN 1.5%+ (owner 12 Nov 00:41-00:44) [OLD DATA - hint only]
- Stocks: BAJFINANCE, ANGELONE, RELIANCE, Tata Motors (TMPV).
  - TMPV demerger 14 Oct 2025: Zerodha's pre-demerger prices scaled by 0.8751 (NSE discovery base 400 vs Zerodha 457.15 back-adjustment); 14 Oct excluded.
- 53 factors per minute 09:16-14:45, both directions; outcomes clean 1.5%+ / clean 2%+ (no return to entry, 0.05% tolerance) / trade 2%/0.5%.
- CHECK LOOP:
  - MISTAKE found after 2 "clean" rounds: tonight's or5 look-ahead fix accidentally commented out brkOR15, so every later column shifted by one.
  - Fixed, rebuilt, and 2 new checks added (row width = column names; a late column re-computed).
  - 2 clean rounds afterwards. The earlier f3 (09:20) datasets were confirmed unaffected.
- Clean 1.5%+ chance at a random minute: BAJ 1.4-1.5%, ANGEL 3.0-3.2%, RELIANCE 1.0-1.2%, TMPV 1.8-1.9%.
- Factors alone (lift in both periods):
  - ALL 4: early (<=10:22) x1.6-2.3 (the only shared factor).
  - BAJ: results day x1.8-3.0, VIX>=18 x1.7-1.9, 15-min volume x1.5-1.7, momentum x1.5, day volume x1.45.
  - RELIANCE: 15-min volume x1.6, sector moving our way x1.6-1.8, wide opening range x1.4-1.7, momentum x1.5-1.6, peers (ONGC/BPCL) x1.5-1.6.
  - TMPV: momentum x1.4-1.5, VWAP reclaim x1.4-1.6, fresh day extreme (<=21 min) x1.4-1.6.
  - ANGEL: time only.
- Rules (16,959 tried per stock), first signal per day, ranked by clean 1.5% share on 2022-24:
  - best build shares 11-19% collapse to 0-8% on 2025-26.
  - Trade results on 2025-26 are negative for every top rule except two at about 0 (TMPV -0.005%, BAJ +0.036%).
  - NO rule passes for any of the 4 stocks.
- Stocks DIFFER: each has its own helping factors (BAJ = events/VIX/volume; RELIANCE = sector/peers/opening range; TMPV = momentum/VWAP; ANGEL = none) -> per-stock treatment is right, but the factors are too weak for an entry rule.

## 12 Nov 08:41 - INSTALLED ON LAPTOP: ZERODHA (KITE) LIVE FEED as the main source, Sharekhan as backup (owner 11 Nov 23:48-23:57 "now all things on zerodha")
- Files: feed.mjs (source choice + Kite session), new kite-ticks.mjs (Kite websocket full-mode parser).
  - Before replacing, the laptop's feed.mjs was verified equal to the pre-Zerodha version. Backup kept: D:\intraday\live-feed\feed-before-kite.mjs. All 3 files verified byte-equal after copy.
- Behaviour: FEED_SOURCE auto (default):
  - Zerodha when data\kite-token.json is from today's login (owner logged in 08:39).
  - If Zerodha refuses (403) -> Sharekhan.
  - Everything downstream unchanged (candles, ticks, book, BASE paper, R3 + S1 shadows, watchdog).
- Tests: test-kite 9/9 checks pass; existing feed tests pass; test-extras hangs exactly as before the change. Test leftovers removed.
- Undo: FEED_SOURCE=sharekhan in .env, or copy feed-before-kite.mjs over feed.mjs.
- Daily: the owner runs kite-login.bat at the laptop before 09:00 (the Zerodha login lasts until about 06:00 next day).

## 12 Nov 12:30 - OWNER RULES 0m + 0n (recorded in CLAUDE.md)
- 0m (12:29): Claude takes no decisions of its own; only tests/prepares/reports; every change needs the owner's "do it".
- 0n (12:27-12:30): entry and exit rules are separate. Entry rules only enter; the exit rules take over for every trade.
  - Consequence: the R3 and S1 shadows must hand their entries to the common exit rules (today they still use their own fixed exits: R3 = 15:14 or +3%; S1 = day-high stop or 15:14).
  - To prepare after market hours: test on tick days, show numbers, install only on "do it".

## 12 Nov 14:00 - OWNER: R3 and S1 DISCARDED, entry = BASE rules only (rule 0o)
- Reason (owner): neither gave clean entries today. On today's ticks every R3/S1 sell went back above its entry within 1-3 minutes; clean move 0.00-0.37%.
- Done 14:05: sip-engine.mjs fadeShadow true -> false on the laptop (verified byte-equal).
  - The running feed keeps the code it started with, so R3/S1 still record until today's close.
  - From the next feed start (tomorrow 09:00) they are off. BASE paper trades were never affected.
- Undo: fadeShadow true.
- 14:09 owner "close all paper trades": BASE had no open trade (3 closed in the morning, net -2,050).
  - The 5 open R3/S1 virtual sells were closed at the 14:09 price -> data\shadow-closed-2026-11-12.csv. Totals: R3 +1,295, S1 -43 for these closes.
  - Day totals: R3 = -3,271 (KALYANKJIL stop) +1,295 = -1,976; S1 = -2,050 (2 stops) -43 = -2,093.
  - The running feed still keeps them in memory until 15:14; its later rows are ignored. From tomorrow they are off.

## 12 Nov 14:40 - BASE ENTRY RULES, VERIFIED (owner 14:15: "list all again precisely, loop until no mistake and same results")
- Source of truth: the live engine settings (SIP_RULES) + its entry code.
- CHECK LOOP on today's real data (z/verify_entry.py = the written rules re-applied with independent code; rp12 = replay of today's ticks through the engine):
  - Round 1: MISTAKE in my check, not in the engine: I used our saved 9 Nov close as the previous close, but the engine uses the feed's official previous close (11 Nov) and only accepts a saved close from the previous trading day. Fixed.
  - Round 2: written rules -> same 10 picks, same 3 gap-skipped, same entries as live. Engine replay of today's ticks -> same 10 picks, same 3 entries (09:20:46, 09:20:47, 09:40:04 re-entry).
  - Round 3: same results again -> stopped.
- Today: Nifty rose +0.34% in 09:15-09:20, so the trap filter skipped all 8 BUY picks (5 of them broke their level). Only the 2 SELL picks traded.

## 12 Nov 16:00 - ENTRY-QUALITY RESEARCH (owner brief 14:50: what pre-entry conditions give the strongest continuation) [OLD DATA - hint only; entry decisions only on tick days (0k)]
- Data: every BASE entry 2022-26 from replay v2 (6,758 entries, 842 re-entries), z/e2.py.
  - Continuation measured from the breakout level at minute ends (exact): 5/10/15/30-min moves, MFE, MAE, false breakout (closes back >=30% of the range inside within 10 min).
  - P&L from the existing exit rules (replay; pessimistic for exits).
- Check loop: rows re-computed independently (or-range, 30-min move, VWAP, RS, MFE, MAE, false BO); 2 clean rounds (the first "mistake" was a float32 tolerance, not data).
- Baseline: win 41.8%, 30-min +0.14%, MFE +2.09%, MAE -1.64%, false BO 24.4%, clean 1.5% 9.4%, expectancy -Rs 47/trade, PF 0.85.
- Brief's filters (walk-forward, test years 2024/2025/2026):
  - A VWAP and B relative strength: already true for 98-99% of breakouts -> no information.
  - C market trend, D sector, E RVOL>5/7/10, F breakout approach/volume and all combinations: NONE better in all 3 test years -> all rejected.
  - RVOL>10 was very good in 2026 (+0.49% 30-min, PF 1.20) but worse in 2024.
- Task 1 found one factor consistent in ALL 5 years: breakout TIME.
  - Entries >=17 min after 09:20 (09:37-10:15): 30-min +0.19 to +0.37% vs baseline +0.09 to +0.23%; false breakouts 9-12% vs 22-26%; clean 1.5% 11-14% vs 8-11.5%.
  - Expectancy with the current exits: better in 4 of 5 years (2025 worse).
  - Entries >=5 min: same direction, smaller effect.
- Gap against our way >=0.85% (already in quality-size): better 30-min in all years, mixed expectancy.
- Proposal (owner decides): LATE-BREAKOUT test as a shadow on live tick days (record only).

## 12 Nov 15:50 - DAILY REVIEW Thu 12 Nov (first day on the ZERODHA feed; BASE rules live)
- Feed: Zerodha from 09:00:14, 513/513 stocks.
  - Gap 11:58-12:47 (laptop internet/DNS lost, 186 failed retries, reconnected by itself). Clean close 15:35.
  - Watchdog OK all day. Candles not uploaded to the app (app stock list not yet known to the Zerodha path).
- Market: Nifty +0.34% in the first 5 min -> the trap filter skipped all 8 BUY picks; only the 2 SELL picks traded.
- (a) BASE live, 3 trades, 1 winner, net -2,050:
  - HINDCOPPER SELL 09:20:46 stop -1,722;
  - GODFRYPHLP SELL 09:20:47 trail +547;
  - HINDCOPPER SELL re-entry 09:40:04 stop -875.
  - All 3 sells went against breadth 73-76% up.
- (b) V9 (rvol>=10 AND breadth BUY>=60 / SELL<=40): 0 trades, Rs 0.
  - HINDCOPPER rvol 11.5, but a SELL with breadth 72.8% -> blocked; GODFRYPHLP rvol 8.3 -> blocked.
  - The 2 filters helped today by +2,050.
- Replay vs live: today's ticks replayed through the engine -> same 10 picks and the same 3 entries (exact).
- Shadows (record only): R3 -1,976, S1 -2,093 (closed 14:09 by the owner; both discarded, off from tomorrow).
  - Late-entry shadow: 218 virtual, -30,533. Pre-open shadow: 10 virtual, -3,333.
- Running since BASE went live (10 Nov holiday, 11 Nov no feed): 1 trading day.
  - BASE -2,050 (1 losing day); V9 0. Days in a row without a losing day: BASE 0.
- Diagnosis: on a strong up-open the sells against breadth lost. The breadth filter (part of V9) would have avoided all 3. Owner decides.

## 12 Nov 17:40 - SAME FILTERS ON LIVE TICK DAYS (owner 17:16) [TICK - small sample: 10 days, 53 BASE entries] z/tickq.py
- Entries: BASE replayed on the 9 Sharekhan tick days (replay = live, verified) + 12 Nov Zerodha live trades.
- Baseline: win 53%, 30-min +0.36%, false BO 25%, clean 1.5% 8%, net +4,847, PF 1.27.
- A, B: no information (true for 52-53 of 53).
- C market trend (Nifty above/below its average in our direction): 32 trades, win 66%, 30-min +0.70%, false BO 16%, net +12,106, PF 2.66.
  - BUT it FAILED on 5 years (worse in 2024 and 2025). Live is 32 trades -> not proven.
- A+B+C+D: 15 trades, win 80%, PF 5.4 - too few trades.
- D: +0.44% / PF 1.45. E RVOL>10: 10 trades only. F2 volume: +0.46% / PF 1.52; F1 worse.
- LATE breakout (>=09:37): 11 trades, false BO 9% vs 29% for early (agrees with 5 years); 30-min +0.44% vs +0.34%; but net about 0 (-130).
- => Live and 5 years agree only on: late breakouts fail less. They disagree on C (good live, bad on old data). More tick days needed; Zerodha now records daily.

## 12 Nov 19:45 - DIRECTION TEST: step 2 from the WHOLE 09:15-09:20 path (owner 17:48-17:57) - NOT PASSED
- Idea (owner): the side should come from all prices 09:15-09:20, not only the 09:20 price vs the open (loophole).
- Test: full BASE rules, ONLY step 2 changed (test copy tools/backtest/replay/sip-engine-dirtest.mjs; live engine untouched).
  D6a count = share of time above/below the open; D6b avg = time-weighted average vs open; D6c vwap = volume-weighted average vs open.
  'Not clear' band 0 / small / large, unclear -> skip or first breakout. 15 versions + D0 (current rule).
- Pass mark (written before): side right more often than D0 AND net better than D0 in every walk-forward test year (2024, 2025, 2026).
- Checks: D0 test copy = live engine on 22 Oct and 12 Nov (12 Nov -2,050 exact); D0 old data = earlier S-BASE replay (same trades every day,
  50/1184 days differ by a few rupees of rounding); 6 Nov path values re-computed independently from raw ticks = engine choices.
- [TICK] 10 days, 53 trades: D0 +4,847, 5 losing days, side right 59.8%. Best new: count-0.2-skip +4,580 (5), avg +4,461, vwap +3,983.
  The path flips the side on only 2-4 of ~92 picks. TITAN 6 Nov (82% of the time below open, above at 09:20): current BUY made +1,186.
- [OLD DATA - hint only] 2022-26 side right: D0 51.7 / 50.2 / 51.2 / 50.9 / 52.1%; every new version 49-53%, none better in all test years.
  Walk-forward: count/avg/vwap all 'not better' (side right never above D0; avg/vwap net worse in 2026).
  Side note: 'skip stocks whose path is mixed' (count-0.2-skip) lost less in 2024/25/26 (-43,932/-82,845/-30,965 vs -63,082/-85,381/-45,184)
  because it trades ~8% less, not because the side is better; on tick days it was -267 vs D0. A possible filter, not a direction fix.
- Conclusion: the 09:20 loophole is real but rare; the whole path does not choose the side better. Direction stays a coin toss (~50%)
  on 5 years. Nothing changed live.

## 12 Nov 22:00 - ENTRY ALONE (owner 21:13: "entry rule = number of trades + how many went clean >=1.5%; exits separate, don't mix")
- Measure: from the breakout price at the entry moment, did the price go >=+1.5% / +2% our way before coming back to it (0.05% tolerance)?
  Exits ignored (followed to 15:15). Tool: tools/backtest/replay/cleanq.py. Our fill (ask+0.02%) is ~0.12% worse than the breakout price:
  measured from the fill only 2/53 tick entries were clean.
- [TICK] 10 days, current rule: 53 entries, clean >=1.5% 7 (13%), clean >=2% 6 (11%), reached +1.5% at some point 34 (64%).
  Best direction versions: 8 clean of 51-52 (+1 entry = noise). Most entries come back to the breakout price within ~30 s.
- [OLD DATA - hint only] 2022-26, current rule: 6,762 entries, clean >=1.5% 15.2% (1,029), clean >=2% 11.8%, reached +1.5% 50.2%.
  Per year 17.8 / 14.9 / 14.6 / 13.9 / 15.6%. Every direction version 14.7-15.1% -> none better.
  First entries 12.8% clean vs re-entries ~32% (270 of 843) - re-entries (rearm + volume burst + signs) are cleaner (tick days: 1 of 6).
- Verdict by the owner's yardstick: the ENTRY is the weak part (about 1 in 7 clean); the direction method does not change it.
  Separately (exit side): 2 in 3 entries reach +1.5% later on tick days, which exits mostly do not capture.

## 12 Nov 22:15 - BUYERS vs SELLERS at the breakout (owner 21:31 "try doing it") [TICK, 8 Sharekhan days with book-DAY.csv] - NOT PASSED
- Fact check (owner thought we had none): book-DAY.csv has total buy/sell qty for every stock once a minute, 22 Oct - 6 Nov (8 days);
  ticks have best bid/offer qty; preopen files have total buy/sell. 9 + 12 Nov not in the copy here (laptop not linked). Old 5-year data: none.
- Events: every liquid stock's first break of its 09:15-09:20 range (09:20-10:15, either side): 2,585. Outcome = clean >=1.5% from the
  breakout price (entry alone). Factor = buy/sell qty on our side at the last snapshot before the break (tool: tools/backtest/replay/bookq.py).
- All breakouts clean 7.7%. Book <0.5: 5.6% | 0.5-0.8: 9.0% | balanced: 6.5% | 1.25-2: 8.3% | >=2 (strongly with us): 7.8%.
  Quintiles 7.5 / 7.2 / 6.8 / 9.7 / 7.2% - no pattern; halves disagree. Book rising over 5 min: 7.2% vs falling 8.4%. Pass mark failed.
- Our BASE first entries (same stock + side): 36, clean 3; book >=1.25: 3 of 23, <1.25: 0 of 13 - too few to mean anything.
- Side facts: our BASE picks are cleaner than all-stock breakouts (13% vs 7.7%) -> stock selection adds value; buys 9.6% vs sells 6.4%.
- Limit: one snapshot per minute (up to 60 s old at the break). A proper test needs buy/sell qty on every tick (Zerodha sends it) - recording
  change on the laptop needs the owner's "do it".

## 12 Nov 21:45 - RECORD BUYERS/SELLERS ON EVERY TICK (owner 21:38 "yes we want it every tick")
- Change (recording only, no trading rule changed): recorder.mjs adds total_buy_qty,total_sell_qty at the END of every line of
  data\ticks-DAY.csv (empty when a tick has no book fields - never a stale copy). Old readers (replay, smart-watch, rpm) read the first
  columns only -> unaffected. test-recorder 7/7 (new check added), test-kite 9/9, tick-e2e 4/4, tick-exits 7/7. test-sip fails the same
  way before and after the change (old test, not related).
- Status: committed in the repo; NOT yet on the laptop (not linked since ~18:00). Install at the next link, before 09:00:
  back up D:\intraday\live-feed\recorder.mjs as recorder-before-ticksbook.mjs, copy the new one, run test-recorder there.
  Takes effect at the next feed start. Undo: copy the backup back.

## 13 Nov 00:30 - PROOF ENTRY P1/P2/P3 (owner 21:57 "test it now") - NOT PASSED + CORRECTION of my 22:00 claim
- Versions (all = BASE + extra; exits unchanged; test engine tools/backtest/replay/sip-engine-dirtest.mjs, options p1Proof/p2Retest):
  P1 = volume burst (must) + >=3 of 5 signs at the breakout; P2 = break, back inside the range, re-break + the same proof;
  P3a/P3b = P1/P2 only from 09:37.
- [TICK] 10 days (clean >=1.5% from the traded price at the entry moment): BASE 7 of 53 (13%); P1 7 of 43 (16%); P2 7 of 40 (18%);
  P3a 2 of 33; P3b 2 of 30. P1/P2 only drop entries that went nowhere, no new clean ones. Net with exits: BASE +4,847, P1 +3,119, P2 +1,888.
- CHECK-LOOP CATCH: on 5 years, measured from the breakout LEVEL, P1/P2/P3 looked like 32-44% clean. That was a measuring error:
  late entries happen far beyond the level, so 'from the level' counts moves that happened BEFORE the entry.
  Measured from the price AT ENTRY (fill minus slip/spread): BASE 9.9%, P1 9.4%, P2 10.1%, P3a 9.1%, P3b 9.4% -> no gain, every year ~8-12%.
- CORRECTION: my 22:00 finding 're-entries 32% clean vs 12.8%' had the same error. From the entry price: first entries 9.9%,
  re-entries 10% (84 of 843). Re-entries are NOT cleaner. The 13% tick-day numbers were measured correctly (price at the entry moment).
- From now on every entry study measures from the price at the entry moment (cleanq.py BASEPX=entry on old data).

## 12 Nov 23:45 - WHERE DO CLEAN MOVES START? (owner's 11 Nov idea on OUR picks, 23:09-23:13) [TICK, first pass]
- Data: the BASE 09:20 picks of the 10 tick days (92 stock-days); every 5 s 09:20-14:45, both sides; clean = >=1.5% before 0.05% back,
  from the traded price at that moment. 717,600 moments, 3.23% clean, 1,408 'starts'. Tools: starts.py, startsAn.py.
- Stable in both halves of the days: (1) TIME - 09:20-09:30 2.0x the average, 09:30-10:15 ~1.6x, after 13:00 0.5x.
  (2) A sharp 1-5 min move just before (either way) ~1.3-1.65x (the market is moving), a dip against us a bit more than a rise.
  No help: volume burst (1.0x), being beyond the opening range (1.0x), VWAP, position in the day, our 09:20 side (with 1.06x / against 0.94x).
- As ONE entry per stock-day (pick side): enter at 09:20 with no condition 11 of 92 clean (12%); first break of the range 6/62 (9.7%);
  first 1-min dip >=0.3% 6/91; >=0.5% 7/78; 5-min dip >=0.5% 5/86. -> no rule beats 'just enter at 09:20' yet; the breakout adds nothing.
- Lead for next session: clean moves cluster EARLY and in fast-moving moments; the side (direction) is the missing piece, not the moment.

## 13 Nov 02:00 - DIRECTION STUDY: what decides the side at 09:20? (owner 00:10) [OLD DATA ok for the 09:20 decision (rule 0k) + TICK check]
- Data: every BASE 09:20 candidate 2022-26 (S-RAW picks, 10,954 stock-days, 1,164 days); 28 factors known at 09:20 (stock: gap, 5-min move,
  range, vs Nifty, sector, 1/5/20-day returns, vs yesterday's high/low; market: Nifty gap + 5-min move, breadth, VIX, US/Europe of the
  previous date). Targets: side right at 15:14 (from the 09:20 price) and clean >=1.5% on the chosen side. Tools: dirfac.py, dirAn2.py.
- Pass mark (written before): right >=55% AND clean >=1.3x the current rule in every test year 2024-26, >=30% of picks kept, then tick days.
- Current rule: right 51.6 / 50.1 / 48.2 / 48.9 / 51.0%, clean 6.0-7.5%.
- Best single factor: FADE the market breadth (more than half the stocks up at 09:20 -> sell side, else buy):
  right 55.5 / 56.5 / 56.7 / 55.8 / 55.3% (all 5 years), clean 7.5 / 7.5 / 8.3 / 6.5 / 8.0% -> right passes, clean does not (2025/26).
  Fade the stock's gap and 'vs yesterday's low' also 52-57%. Breadth label re-computed independently from raw minutes: matches (no look-ahead).
- Walk-forward models (all factors): logistic right 55.6 / 55.4 / 54.1%; boosted trees 55.9 / 54.9 / 54.5%.
  Most confident 30% (boosted): right 60.1 / 58.1 / 58.1%, clean 11.0 / 8.4 / 9.8% vs current 6.0 / 6.3 / 7.5% -> passes on old data (barely in 2026).
- [TICK] 10 tick days, 92 picks: current rule right 58/92 (63%); fade-breadth 44/92 (48%). Breadth is ONE number per day -> only 10
  independent observations: cannot confirm or reject. Many ideas tried tonight -> stricter bar; nothing to install.
- Next: record the model's side + fade-breadth side for every pick each day (shadow, needs owner 'do it'), judge on Zerodha days;
  and replay BASE entries/exits with the new side on tick days.

## 13 Nov 15:55 - DAILY REVIEW NOT POSSIBLE: laptop not linked all day
- Link checks 08:20, 08:40, 15:55 (2 tries each) failed. No feed/trade/tick files for 13 Nov reachable; feed status unknown.
- Not done: every-tick buyer/seller recorder install (ready in repo, owner approved 12 Nov 21:38), PROGRESS/CLAUDE copy to laptop,
  BASE vs V9 review for 13 Nov, Friday history pull check. All to be done at the next link (13 Nov files stay on the laptop).

## 14 Nov 10:10 - WEEKLY REVIEW (week of 9-13 Nov) - laptop NOT linked (13 Nov files unreachable)
- Week by day: Mon 9 V9 live 0 trades (BASE would have -1,124) | Tue 10 NSE holiday | Wed 11 no trading (Sharekhan blocked) |
  Thu 12 BASE live -2,050 (V9 would have 0: breadth blocked the sells) | Fri 13 unknown (laptop not linked all day).
  Known days: BASE -3,174 with 2 losing days of 2; V9 0 / 0 losing days -> the 2 V9 filters helped this week.
- All 10 tick days (BASE replay = live): +4,847, 5 losing days; entries clean >=1.5% only 13%.
- weekly_tests.py is outdated (hard-coded October days/paths, rule variants since replaced) -> not re-run; this week's tests were done
  directly (see 12-13 Nov entries): direction from the whole 5-min path (no), proof entry P1-P3 (no), buyer/seller book at breakout (no),
  clean-move starts (time matters, breakout adds nothing), 5-year direction study (fade breadth 55-57% every year; model 58-60% confident).
- Pre-open contrarian, 7 days with pre-open files (26 Oct - 9 Nov, 70 picks): crowd = market-wide pre-open buy/sell (<1 on 6 of 7 days).
  Fade the crowd: right at 15:14 44/70 (62.9%) vs current rule 42/70 (60.0%) - same contrarian direction as the 5-year breadth finding, but 7 days.
- PROPOSALS (owner decides): (1) P8 keep 10% [TICK +2,685 on 9 days]; (2) test fast-drop = exit now (HINDCOPPER 12 Nov -1,722 -> ~-700);
  (3) direction SHADOW: record model side + fade-breadth + fade-pre-open side per pick daily; (4) install every-tick buyer/seller recording
  (approved 12 Nov, waiting for the laptop link); (5) decide BASE vs V9 filters (this week V9 better, over 10 tick days BASE ahead).

## 14 Nov 14:50 - OWNER HANDS THE APP TO CLAUDE (rules 0p-0t) + FULL ZERODHA RECORDING INSTALLED
- Owner 14:24-14:36: Claude runs the app on its own, PAPER only, changes rules itself when data proves it, loop until the goal; entry and exit
  refined separately; take ALL Zerodha data; direction first (09:20 rule + other factors that confirm); basics first; record every instruction;
  keep .md files current on git + laptop. Written into CLAUDE.md as rules 0p, 0q, 0r, 0s, 0t (0m replaced).
- 13 Nov: NO files at all on the laptop for that day (no feed log, no watchdog, no ticks) -> the laptop/feed did not run. No trading, no data.
- INSTALLED on the laptop (Saturday, outside market hours; laptop files verified = tested code, byte for byte):
  recorder.mjs + kite-ticks.mjs: (a) ticks-DAY.csv gets total_buy_qty,total_sell_qty on every tick (approved 12 Nov);
  (b) NEW kite-full-DAY.csv.gz = EVERY Zerodha field of every packet 09:00-15:30 (50 columns: last qty, avg price, volume, total buy/sell,
  day OHLC, last trade time, OI, exchange time, 5 bids + 5 offers with qty/price/orders; indices OHLC/change). Gzip, est. ~200-300 MB/day.
  Tests: test-kite 11/11 (3 new), test-recorder 7/7, tick-e2e 4/4, tick-exits 7/7. Recording errors can never stop the feed.
  Backups on the laptop: recorder-before-full.mjs, kite-ticks-before-full.mjs. Undo: copy them back over recorder.mjs / kite-ticks.mjs.
  Starts with the next feed start (Mon 16 Nov). Limit: no shell on the laptop from here (only file copy), so tests ran here on the same files.

## 14 Nov 17:40 - CORRECTION: the "fade the market breadth 55-57%" finding (13 Nov 02:00 + weekly review) WAS A BUG
- Check-loop while answering the owner (17:24): in dirAn2.py the single-factor rule used sign(factor); breadth is 0-100 (never negative),
  so "FADE breadth" was really "ALWAYS SELL". Always-sell right at 15:14: 55.5 / 56.5 / 56.7 / 55.8 / 55.3% (2022-26) = the numbers I reported.
  The real fade-breadth (sell if >50% of stocks up at 09:20, else buy): 47.5 / 50.4 / 47.0 / 47.9 / 48.4% -> no edge (follow-breadth ~50-53%).
- The 5-year models (54-56%; confident 58-60%) are NOT better than simply always selling (55-57%) -> they mainly learned the sell bias.
- What IS real on 5 years: BASE picks (high volume at the open) end lower than their 09:20 price 55-57% of the time every year, and
  clean down moves are more frequent than up (6.5-8.3% vs 4.9-5.4%). On the 10 tick days: always-sell 50%, current rule 63% -> not seen live yet.
- From now on every direction test is compared against BOTH baselines (current rule AND always-sell/always-buy), and every factor is centered
  (breadth - 50, etc.) before taking a side from it. Rule 0s updated with the owner's 17:24 instruction.

## 14 Nov 18:00 - FEED ON/OFF CHECK FOR ZERODHA (owner 17:27, rule 0u)
- Existing on the laptop: IntradayFeed-Start-0900 / Stop-1540 (wake laptop, start if missed) + IntradayFeed-Watchdog every 5 min (12 Nov: OK all day
  on Zerodha). Missing: an alert to the owner. 13 Nov: no logs at all -> laptop was off; the watchdog cannot help then.
- Added: a check chain from this session through the laptop link (first Mon 16 Nov 08:50): 08:50 login file dated today (mtime only), 09:17 Zerodha
  connected + ticks flowing, then every 30 min to 15:15; problems -> one-line message to the owner at once; each check schedules the next.
- Note: I staged kite-token.json by mistake while listing files (17:30) and deleted the staged copy immediately without opening it. From now on only its
  date is checked from the folder listing.

## 14 Nov 18:20 - FEED = ZERODHA ONLY (owner 17:39 "Sharekhan we are not working, work on Zerodha only, if feed doesn't start keep looking for Zerodha")
- feed.mjs: no Zerodha login yet or login refused -> the feed says so and retries Zerodha (back-off 3 s -> 30 s), never falls back to Sharekhan.
  Sharekhan path kept in the code, used only if FEED_SOURCE=sharekhan is set on purpose (undo) - the old Sharekhan tests now set it.
- New test test-kite-only.mjs (4/4): starts with no login -> no Sharekhan request, retries; login appears 4 s later -> connects to Zerodha, ticks recorded.
  All feed tests pass: kite 11, e2e 11, tick-e2e 4, watchdog 3, recorder 7, tick-exits 7. The laptop watchdog is source-independent (unchanged).
- Installed on the laptop (backup feed-before-kiteonly.mjs; undo = copy it back). Rule 0u updated in CLAUDE.md.

## 14 Nov 19:20 - RULE 0v: SHADOW SCOREBOARD + TEST PERIODS (owner 19:10)
- Candidates run as shadows by replaying them on every live day's recorded Zerodha ticks after the close (no risk to the live engine, unlimited number).
- Periods by evidence: entry/exit >= 100 live trades (~4 weeks); exit refinements on the same entries >= 50 trades (~2 weeks); day-level direction/market
  filters >= 20 live days with up and down days. Promote only if > 2 standard errors better after costs, better in both halves, no extra losing days,
  not failing on 5 years where valid; max one promotion a week.
- SCOREBOARD (starts Mon 16 Nov; first candidates): E0 = live BASE | X1 P8 keep 10% | X2 fast-drop = exit at once | D1 sell only after a gap-up /
  5-day rise (+ buy mirror) | V9 filters (rvol >= 10 + breadth) | F1 skip mixed 5-min path (count-0.2-skip).

## 14 Nov 19:30 - LIVE-READY CRITERIA written (owner 19:11; he will never go live, Claude only informs) - see CLAUDE.md under rule 0d.
- Current status vs the criteria: 0 of 20 days (last losing day 12 Nov: -2,050; 13 Nov no feed). Rules are still being improved, so the count has not started.

## 14 Nov 21:50 - NIGHT BLOCK 1: DIRECTION CONFIRMATION (rule 0s) - a real lead for SELLS, shadow started
- Test (tools/backtest/replay/dirconf.py): 09:20 side + supporting factor, 5 years walk-forward vs BOTH baselines (same-side current rule, always-that-side).
  Pass mark written first: >= +3 points over both baselines every test year, clean >= 1.2x, >= 1 pick a day.
- SELL picks that GAPPED UP > 1% at the open [OLD DATA - decides for the 09:20 side, rule 0w]:
  right at 15:14 60.7 / 64.9 / 60.0 / 59.8 / 59.4% (2022-26) vs other sells 57.1 / 54.1 / 52.8 / 52.2 / 55.6% and always-sell 55-57%;
  clean >=1.5% down 10.3 / 9.2 / 8.4 / 8.6 / 11.9% vs other sells 6.7 / 6.7 / 5.0 / 6.9 / 7.6% (1.24-1.68x); avg move our way +0.29 to +0.61%.
  ~1.3 such sells a day. Walk-forward-chosen combo (gap>1 or 5-day rise>5%) passed the side bar only partly (clean 1.06-1.18x) -> the simple gap>1% wins.
- [TICK] 10 days: gap-up sells right 17/28 (61%, same level as 5 years); other sells 15/24 (63%) -> no separation yet (small). Traded gap-up sells +1,795 (14).
  HINDCOPPER 12 Nov (gap up 5.97%): side RIGHT (fell by the close) but the trade lost -1,722 -> entry/exit problem, not direction.
- BUY side: no confirming factor works; BASE buys are right only 42.7-46.5% at 15:14 on 5 years, but 26/40 (65%) on the 10 tick days -> old vs tick disagree, no action.
- DECISION (0v): no live change. Added to the SCOREBOARD as D1 = "sells only when gapped up > 1%" and D2 = "no buys"; the 10 replayed tick days count,
  so D1 needs 10 more live days (20 total incl. up and down days) before it can be promoted.

## 15 Nov 15:10 - CONFIRMATION-FACTOR STUDY (owner prompt 14:06): direction + breakout FIXED - NO factor survives
- Data: 6,637 BASE entries 2022-26 (replay D0), 26 factors known before entry (opening range, timing, volume, rvol, gap, breadth (centered), Nifty,
  sector, vs Nifty, VWAP, previous days, weekday, expiry). Outcomes from the ENTRY price: 5/10/15/30-min continuation, MFE/MAE 30 min, false breakout,
  clean >=1.5%. Pass mark written first: chosen half better in all 3 walk-forward years (2024-26) on 30 AND 15 min, clean and false-BO not worse,
  helps buys AND sells in >= 2 of 3 years, >= 4 of 5 years overall. Tools: e3.py, e3an.py. Check: 60 random rows re-computed from raw minutes = 0 differ.
- Direction rule: traded entries end the day on our side of the 09:20 price 59.5-61.4% every year (sells 65-69%, buys 55-56%), but that is mostly the
  move BEFORE entry (the breakout itself). AFTER entry the average move is ~0: 30-min +0.11 / +0.03 / -0.02 / +0.01 / +0.09% (2022-26), below costs.
  False breakouts 24-29%, clean >=1.5% 8-11%.
- Factors: 0 of 26 survive. Closest: weekday (Thu/Fri better, WF 2/3, 5/5 years), VWAP distance (WF 2/3, more clean moves but one sided), gap size
  (WF 2/3), expiry day (5/5 years but WF 1/3). Volume, rvol, breadth, Nifty, sector, opening range, breakout time: 0/3.
- Conclusion (rule 0j escape): 4 rounds of entry-confirmation studies (12, 13, 14, 15 Nov) found nothing that makes the 09:20-range breakout continue.
  The breakout entry itself has ~no edge after costs. Next level up: the entry IDEA (where/when we enter), not more filters - see the 'clean-move
  starts' lead (time 09:20-10:15 strongest) and the gap-up sell lead (side right 59-65%). Shadow D1 continues.

## 15 Nov 15:55 - CORRECTION + RULES SELECTED from the confirmation study (owner 15:37 "I never said this ... do select the rules")
- Correction: I wrote "factors that help only one or two years are ignored, as you asked" - wrong to put that on the owner. Selection is now by the
  owner's yardstick (rule 0l: a good entry = clean move, few false breakouts), years counted 2022-26, threshold = median of 2022-25.
- SELECTED (go to the shadow scoreboard, rule 0v; entry factors -> tick days decide, rule 0w):
  C1 VWAP distance >= 0.84% (entry price well beyond the day's VWAP our way) [OLD DATA hint]: clean >=1.5% 12.2/13.2/10.7/10.5/12.3% vs 10.6/7.1/8.6/5.8/8.3%
     (better 5/5 years), false breakouts 21.7/21.6/23.7/19.8/22.0% vs 27.0/28.6/27.3/24.6/28.0% (lower 5/5). [TICK] 34 vs 19 entries: net +9,321 vs -4,474,
     false BO 21% vs 32% (agree); clean 3/34 vs 4/19 (not yet) -> best candidate.
  C2 gap size >= 0.76% (either way): false breakouts lower 5/5 years (-2 to -6.5 points); clean mixed (3/5).
  C3 Thursday/Friday: 30-min continuation better 5/5 years, false BO lower 4/5; clean mixed. Weak market logic -> lowest priority.
- Scoreboard now: E0 BASE | X1 P8 10% | X2 fast-drop exit | D1 gap-up sells | D2 no buys | V9 | F1 | C1 VWAP>=0.84% | C2 gap>=0.76% | C3 Thu/Fri.

## 15 Nov 16:05 - SELECTED RULES CHECKED ON THE 10 LIVE TICK DAYS (owner 15:38) [TICK, 53 BASE entries; rule 0w: ticks decide entry factors]
- All BASE: clean 7/53 (13%), false BO 25%, win 53%, net +4,847.
- C1 VWAP >= 0.84%: 34 entries, false BO 21% vs 32%, win 59% vs 42%, net +9,321 vs -4,474 (agrees with 5 years); clean 3 (9%) vs 4 (21%) (disagrees) -> KEEP as candidate.
- C2 gap size >= 0.76%: false BO 36% vs 12%, win 46% vs 60%, net +633 vs +4,214 -> ticks DISAGREE with 5 years -> REJECTED (ticks win, owner 14 Nov 19:31).
- C3 Thu/Fri: net +6,659 vs -1,812, but clean 11% vs 17%, false BO 26% vs 22%; only 6 Thu/Fri days -> mixed, KEEP at lowest priority.
- Scoreboard: E0 | X1 | X2 | D1 | D2 | V9 | F1 | C1 | C3 (C2 removed).

## 15 Nov 16:10 - SAME CONFIRMATION TEST ON THE 10 LIVE TICK DAYS (owner 15:39) [TICK, 53 entries, small]
- Tool e3tick.py: outcomes from the traded price at the entry moment; false breakout measured on ticks; cut = old-data median (2022-25).
- All entries: clean 7/53 (13%), false BO 26%, 15-min +0.36%, 30-min +0.39%, net +4,847.
- C1 VWAP >= 0.84%: 34 vs 19 entries: 30-min +0.68% vs -0.11%, net +9,321 vs -4,474 (AGREE on continuation/money); clean 3/34 vs 4/19 and
  false BO 26% vs 26% (do NOT agree). CORRECTION: my 15:55 note said false BO 21% vs 32% - that used minute closes; on ticks it is equal. -> C1 kept.
- C2 gap >= 0.76%: false BO 36% vs 16%, net +633 vs +4,214 -> DISAGREES with old data -> ticks win (owner 19:31 rule) -> C2 DROPPED.
- C3 Thu/Fri: net +6,659 vs -1,812, 30-min +0.53% vs +0.14% (agree); false BO 29% vs 22% (worse) -> kept, low priority.
- Others on ticks (not selected, noted): Nifty above its own average our way 32 vs 21 entries, net +12,106 vs -7,259 (old data: failed);
  low rvol (<= 5.3) clean 5/15 vs 2/38 (old data: same side better in 4/5 years, WF 0/3); sector vs Nifty: ticks and old data point opposite ways.
- Scoreboard: E0 | X1 | X2 | D1 | D2 | V9 | F1 | C1 VWAP | C3 Thu/Fri (C2 removed).

## 15 Nov 16:50 - PLAN (owner 16:44): ENTRY FIRST, then exits
- Next test: E1 = enter AT 09:20 (no breakout wait) on BASE picks only when the side is confirmed (sell after a gap-up > 1% and/or price >= 0.84%
  beyond VWAP); exits unchanged. Judged alone by the clean rate from the entry price vs BASE (10-13% now), every year + tick days, >= ~1 trade a day.
- Once entries are clearly better: if trades still lose or earn too little -> the exits are the weak part -> exit refinement on tick days.

## 15 Nov 22:10 - NIGHT BLOCK 2: E1 (enter AT 09:20 with a confirmed side) - REJECTED; correction about the breakout
- E1 = BASE picks, enter at 09:20 (no breakout wait) only if confirmed (sell after gap-up > 1% and/or price >= 0.84% beyond VWAP our way). Judged alone.
  Pass mark (written first): clean >=1.5% >= 1.3x the BASE breakout entry every year + tick days agree.
- [OLD DATA hint] clean >=1.5%: E1 7.5 / 6.7 / 5.9 / 5.3 / 5.7% vs BASE breakout 11.3 / 9.7 / 9.8 / 8.3 / 10.6% (x0.54-0.69). All picks at 09:20 without
  confirmation only 4.4-5.2%. The confirmation does pick the right side (end-of-day right 55-60% vs 50-52%) but entering at 09:20 is NOT clean.
- [TICK] 10 days: E1 3 of 41 clean (7%), all picks at 09:20 9/92 (10%), BASE breakout 7/53 (13%). Old data and ticks AGREE -> E1 rejected.
- CORRECTION of my 15 Nov 16:20 note ("waiting for the breakout adds nothing", 12% vs 10%): that used the traded price without slippage on a 5-s grid.
  Measured the same way as all entries now, the breakout entry IS cleaner than entering at 09:20 (ticks 13% vs 10%, old data 8-11% vs 4-5%).
- Breakout entry + gap-up sell (the D1 shadow, at the BASE breakout): clean 10.2 / 8.2 / 8.2 / 8.7 / 12.2% vs other sells 10.6 / 6.5 / 6.1 / 5.9 / 8.6%
  (better 4/5 years), 30-min move better than other sells 5/5 years. BUT breakout BUYS are cleaner than all sells (9.2-12.2%) -> D2 "no buys" would
  cut clean entries -> D2 dropped from the scoreboard; D1 stays (it only filters sells).
- Laptop not linked tonight (owner told 21:30) -> .md copy to the laptop at the next link (0c).

## 16 Nov 15:15 - FIRST ZERODHA-ONLY DAY: LAPTOP NOT LINKED ALL DAY
- Feed checks 08:50 -> 15:15 (every 30 min): the laptop link tools were absent from this chat all day -> feed, login and trades could not be checked.
  Owner: logged in to Zerodha (09:53), Claude app open on the laptop, but the chat was not linked; NO paper trade arrived (12:39).
- Unknown cause: either all picks were filtered out, or the feed/14 Nov change (Zerodha-only feed + full recording) failed on the real market.
  To do at the first link: stage feed-2026-11-16.log + sip-state/sip-trades, find the cause; if the 14 Nov change broke it, restore the backups
  (feed-before-kiteonly.mjs, recorder-before-full.mjs, kite-ticks-before-full.mjs) outside market hours and tell the owner.
- Owner told 3 times how to link (open this chat in the laptop's Claude app and send a message). Reminders limited to one an hour.

## 16 Nov 22:00 - NIGHT BLOCK 3: SHADOW SCOREBOARD v1 (rule 0v) [TICK, 10 days 22 Oct - 12 Nov; 16 Nov not reachable]
- Tool: tools/backtest/replay/sbrun.py (engine replays E0/X1/X2/V9) + sboard.py (board; F1 from the direction replays; D1/C1/C3 as filters on E0
  entries, a skipped stock also loses its re-entry). Entry quality = clean >=1.5% from the traded price at the entry moment. Replay = live: 12 Nov -2,050 = -2,050.
  cand  trades  clean     net     losing days  worst   half1   half2  | daily diff vs E0 (SE, t)
  E0      53    7 (13%)  +4,847       5        -2,355  +7,194  -2,347 |
  X1      53    7 (13%)  +7,532       5        -2,355 +10,013  -2,481 | +268 (215, t +1.25)   P8 keep 10%
  X2      63    9 (14%)  -5,371       7        -3,740  +1,764  -7,135 | -1,022 (634, t -1.61) fast-drop = exit at once -> clearly WORSE
  V9       1    0          +718       0            0     +718       0 | filters leave ~no trades
  F1      52    8 (15%)  +4,580       5        -2,355  +6,340  -1,760 | -27 (t -0.11)
  D1      43    7 (16%)  +2,037       5        -2,355  +2,523    -486 | -281 (t -0.55)
  C1      32    2 ( 6%)  +4,740       4        -1,945  +2,133  +2,607 | -11 (t -0.02)
  C3      35    4 (11%)  +6,659       3        -2,050  +7,882  -1,223 | +181 (t +0.57)
- CORRECTION C1: with VWAP measured exactly on ticks (not minute bars, 15 Nov 16:10 note) and the whole stock skipped, C1 = +4,740 vs E0 +4,847: no gain on ticks.
- Decisions (0v): nothing promoted. X1 has 53 paired trades (exit period met) but t 1.25 < 2 and half2 slightly worse -> keep in shadow.
  X2 (exit at once on a fast drop) loses 1,022/day vs the current 'tighten to 0.3R' -> REJECTED: the current fast-drop refinement stays.
- Pending: 16 Nov files (laptop not linked) -> add to the board at the next link; .md copy to the laptop (0c) pending since 15 Nov.

## 16 Nov 22:05 - LINKED AGAIN: WHY 16 NOV HAD NO TRADE = THE FEED NEVER RAN (not the 14 Nov code)
- Laptop linked 21:57. Facts from the laptop: Zerodha login file written 07:18 today; NO feed-2026-11-16.log, NO ticks/trades/state files for 16 Nov;
  watchdog-2026-11-16.txt starts only at 20:24 ("check: SKIP", normal outside market hours). The watchdog task runs every 5 min whenever the laptop
  is awake -> no entries 07:18-20:24 = the laptop's scheduled tasks did not run during market hours (laptop asleep/hibernating or tasks not running).
  The 09:00 start task never fired, so the new feed code was never started -> it is not the cause. No shell on the laptop from here to check Task Scheduler.
- Owner action asked: keep the laptop awake (not sleeping/lid closed) on market days; tomorrow's 08:50/09:17 checks will confirm the 09:00 start.

## 16 Nov 22:10 - ROOT CAUSE FOUND: the laptop shut down unexpectedly at 08:23 and was OFF until 20:17
- diag-feed.bat (read-only, run 22:07; tools/live-feed/diag-feed.bat) - Windows event log:
  15 Nov 21:06 power off -> sleep; 16 Nov 07:12 resumed (power source change); 16 Nov 08:23:32 "previous system shutdown was UNEXPECTED"
  (Kernel-Power 41 = crash or power loss); next boot only 20:17:36. Same unexpected shutdown also on 15 Nov 17:21.
- So the 09:00 start, the watchdog and the feed could not run: the laptop was off. The 3 tasks are healthy: enabled, Ready, last result 0,
  next run 17 Nov 09:00 (start/stop ran at 20:24 as 'missed run'). The feed code (14 Nov change) was never started - not the cause.
- Likely cause: battery ran out or a crash after waking on battery. Fix: keep the laptop on the charger on market days; if it shuts down
  again while plugged in, it is a laptop fault (Windows/hardware) to check.
- Note: the feed does not depend on Claude's link; the link only lets Claude see/check/fix.

## 16 Nov 22:15 - MISSED DAYS: Zerodha minute candles being saved (owner 22:10)
- Zerodha has no past ticks (only candles) -> missed ticks are gone for good. kite-day.mjs (new, record only) saves each missed day's 1-minute candles
  (OHLC + volume) for our 494 stocks + indices into data\kite\day\DATE\SYMBOL.csv. Started 22:11 (run by Claude on the laptop via Explorer) for
  2, 3, 4, 5, 10, 11, 13, 16 Nov (~25 min). Not on Zerodha: HFCL, ICICIPRULI. Rule 0r: from now on Claude does this after every missed day without asking.
- 22:43 DONE: all 8 days saved, 510/510 each (2, 3, 4, 5, 11, 13, 16 Nov full candles; 10 Nov = no candles for any stock = NSE holiday,
  Diwali Balipratipada). No errors, login was valid. Files: D:\intraday\live-feed\data\kite\day\DATE\. PROGRESS.md + CLAUDE.md copied to the laptop (0c).

## 17 Nov 15:50 - DAILY REVIEW (Tue 17 Nov) - nothing changed live
- Feed: Zerodha all day 09:00-15:35, 513/513 seen, every check OK. 14 Nov change (Zerodha-only + kite-full-DAY.csv.gz) worked on its first real day.
  Files today are big: ticks-17 > 400 MB and kite-full-17.csv.gz > 400 MB = over the laptop copy limit.
- Live paper: 10 picks at 09:20 (8 BUY, 2 SELL), 0 trades. Nifty +0.27% in 09:15-09:20 -> the TRAP filter (trapPct 0.2, BOTH) skipped every BUY;
  6 BUY picks broke their level (ABDL, ANGELONE, PNB, TMPV 09:20; ALKEM 09:30; ANURAS 10:07). The 2 SELL picks never broke. Nifty day +0.44%.
  MY MISTAKE 10:15: I told the owner "none broke its level" from the missing trades file without checking candles; corrected at 11:22.
  Cause of the confusion: trap skips are silent in the log -> record-only change planned: log every skip with its reason.
- What the skipped BUYs would have done [OLD DATA - hint only]: today's 1-min candles -> synthetic ticks -> the real engine (z/d17; baseline = the
  morning baseline rebuilt without today, prev close = NSE 16 Nov). E0 (= live) 0 trades, same as live. Picks 8/10 same as live (candles + 9-day baseline).
  T0 (no trap filter): 6 trades, +Rs 3,367: ANGELONE -573 (stop) then re-entry +3,319 (trail), ABDL +225, PREMIERENE +405, ALKEM -289, PNB +280.
  -> today the trap filter cost about +3.4k. History says KEEP: removing it lost -35k (2022-24) / -70k (2025-26) on 5 years (10 Nov step 1);
  12 Nov was also a trap day. One day decides nothing (0v: day-level filters need >= 20 live days). Trap shadow (T0) added to the scoreboard.
- Scoreboard (11 tick days incl. 17 Nov as candle hint): E0 +4,847 | X1 +7,532 | X2 -5,371 vs E0 | V9 1 trade | T0 (new) 17 Nov +3,367, earlier days to be replayed.
- NEW HELPER (record only, rule 0f): tools/live-feed/gz-ticks.mjs + gz-ticks-today.bat on the laptop: compresses data\ticks-DAY.csv into ticks-DAY.csv.gz
  (original kept, ~4x smaller) so a full Zerodha day fits the 400 MB copy limit. Tested here (byte-identical after unzip). Not run yet: the laptop
  screen was locked at 15:47 (computer use cannot click on a locked screen). Undo: delete the two files.
- Next: tonight replay 17 Nov on REAL ticks (after gz), T0 on all tick days, skip-reason logging change (build + test, install after hours), then the entry study.

## 17 Nov 21:30 - NIGHT BLOCK
- Laptop link: NOT reachable at 21:30 (2 tries; laptop off/asleep) -> gz of 17 Nov ticks, real-tick replay and install postponed.
- 16 Nov no-trade cause: already found (laptop shut down 08:23, Kernel-Power 41) - not the code. Closed.
- SKIP LOG change BUILT + TESTED (record only, NOT installed yet): sip-engine.mjs skipEv() - the first time a picked stock is beyond its level but
  not entered, the feed log gets one line 'SIP ⏸ BUY X beyond its level at HH:MM but NOT entered - <reason>' (trap filter with the Nifty move,
  circuit limit, entry signs/flow missing, size 0); also saved in sip-state skipLog. No phone alert. Also fixed the re-entry check to look for an
  'entry' event (a skip event must not count as an entry).
  Tests: tick-exits 7/7, kite 11/11, kite-only 4/4, recorder 7/7; test-sip fails the same 3 checks before and after (old, unrelated).
  Replay 17 Nov (candle hint) old vs new engine: trades IDENTICAL for E0 (0) and T0 (+3,367); skip log lists ANGELONE, PREMIERENE, ABDL, PNB 09:20,
  ALKEM 09:30 - 'trap filter: Nifty already +0.27% our way'. Install at the next link outside 09:00-15:30 (backup sip-engine-before-skiplog.mjs,
  feed-before-skiplog.mjs; undo = copy the backups back).
- 18 Nov 08:03 INSTALLED on the laptop (link back at 08:02, before the 09:00 start): skip-log change (commit 49682e3). Laptop files before = repo
  pre-change versions (md5 checked); backups sip-engine-before-skiplog.mjs + feed-before-skiplog.mjs; installed files md5-verified on the laptop.
  Record only - no trading rule changed. Undo: copy the two backups over sip-engine.mjs + feed.mjs (outside 09:00-15:30). Owner told 08:03.
- 18 Nov 08:05 LIVE RULE CHANGE BY THE OWNER (paper): trapPct 0.2 -> 2 ("change the base rule for today", 08:04-08:06). Installed + md5-verified
  (backup sip-engine-before-trap2.mjs). Check: replay 17 Nov (candle hint) with the new live engine = 6 trades +3,367 (same as shadow T0).
  Shadow board now keeps T02 = old 0.2% rule next to the live one. Ask the owner at 15:45 whether 2% stays after today.
- 18 Nov 08:10 17 Nov on REAL ticks (ticks-2026-11-17.csv.gz, 465 MB -> 120 MB via gz-ticks.mjs, run 08:06 by Claude in Explorer):
  E0/X1/X2/V9 (trap 0.2) 0 trades (= live). T2 (trap 2 = new live) = T0: 6 trades, +Rs 1,197 (ABDL +137, ANGELONE -388 then +702, PREMIERENE +365,
  ALKEM -250, PNB +631). Candle hint had said +3,367 -> ticks are less rosy (exits decide on ticks, 0w). Caveat: replay picks 8/10 = live
  (rebuilt 9-day baseline: PAGEIND/PREMIERENE instead of TMPV/ANURAS).
- 18 Nov 10:36 OWNER ASK (do in tonight's block): "somewhere our entry rule stays ... sign plus direction confirmation, will u be able to analyse".
  Plan: on ALL tick days (10 + 17 + 18 Nov) for every 09:20 pick, at every tick beyond the level: the 6 signs (flow, book, volume, vwap, lows, market)
  + direction confirmations (Nifty/sector move with us, stock vs open/VWAP, 09:20 side held) -> which combination at the entry moment gives clean
  >=1.5% from the ENTRY price more often than BASE (13%), walk-forward (first half of days build, second half check), + net with exits.
  Known so far: P1 (volume + 3 of 5) 16% vs 13% clean but net +3,119 vs +4,847; 0 of 26 confirmation factors survived on 5 years.
  Also: URBANCO 18 Nov first entry was GOOD (low after entry 162.15 > range stop 161.08, day high +2.6%) - cut by FAST-DROP (stop to 162.45)
  -> exit study: how often fast-drop cuts trades that later work vs saves real losses (tick days, refine only).
- 18 Nov 10:48-10:49 OWNER: "This are the best rules for entry dnt change" + trap "Back to 0.2%" from tomorrow -> RULE 0x in CLAUDE.md (entry frozen;
  entry ideas only in shadow, owner decides). Repo sip-engine.mjs back to trapPct 0.2; laptop revert after the close today (backup sip-engine-trap2-18nov.mjs).
- 18 Nov 10:50 scheduled task 'Revert trap to 0.2% after close' set for 15:42. The older 15:50 'Install skip log after close' task could not be
  deleted or paused (permission denied) - it is OBSOLETE (skip log installed 08:03): when it fires, do nothing except check the 15:42 revert happened.
- 18 Nov 15:44 INSTALLED on the laptop (feed stopped 15:35): sip-engine.mjs back to trapPct 0.2 (commit 513fba7, md5 38da057a... verified on the laptop);
  the 2% version saved as sip-engine-trap2-18nov.mjs. Entry rules frozen (0x). Day 18 Nov live: 8 trades, 2 winners, net Rs -2,166.

## 18 Nov 15:55 - DAILY REVIEW (Wed 18 Nov) - no live change (entry frozen 0x; trap back to 0.2% installed 15:44)
- Feed: Zerodha 09:00-15:35, every check OK, new engine (skip log + trap 2%) ran clean. Nifty -0.38% day (09:15-09:20 +0.13%).
- Live paper: 8 trades, 2 winners, net Rs -2,166 (URBANCO -645 / +1,073 re-entry, CEMPRO -985, PAGEIND +60, SIGNATURE -591 / -579, MAHABANK -463, POLYCAB -36).
  Trap 0.2% would have given the SAME trades (Nifty only +0.13% at 09:20). Losing days streak: 0 days without a losing day (17 Nov = 0 trades).
- ENTRY judged alone [1-min candles, hint; ticks tonight]: clean >=1.5% from the entry price: 1 of 8 (URBANCO re-entry). Best move after entry:
  URBANCO 1st +6.3% (dipped back first), POLYCAB +3.1%, others <1%.
- EXITS cut two good entries: URBANCO 1st (range stop 161.08 never hit, fast-drop moved stop to 162.45 -> -645; stock later +6%),
  POLYCAB (smart-exit tightened stop -> -36; stock later +3.1% our way). -> exit study tonight (fast-drop + smart tighten: cut-good vs saved-bad, ticks).
- FILL CHECK: MAHABANK BUY level 96.86, recorded entry 96.72 (below the level). 10:13 candle 96.53-96.99: price broke 96.86 while the recorded ask was
  ~96.70 (stale/odd ask). Engine buys at the ask (+0.02%) -> a buy below the trigger is not a realistic fill (live-ready criterion 6).
  Proposed fix (exit/fill code, not an entry rule): BUY fill = max(ask, last price), SELL fill = min(bid, last price). Verify on ticks tonight.
- skipLog empty (no stock blocked today) - works as intended.

## 18 Nov 21:47 - NIGHT BLOCK: FAST-DROP EXIT STUDY [TICK] (owner's URBANCO question)
- Same entries (live BASE, trap 0.2%), real ticks of 10 days (22 Oct - 9 Nov + 17 Nov; 12 Nov baseline missing, 18 Nov ticks not compressed -
  laptop screen locked). Exit variants (never removing the rule, only refining): E0 = live (fast-drop 0.5R in 60 s -> stop 0.3R from price),
  FD75 = trigger at 0.75R, FD100 = 1.0R, LT5 = stop 0.5R from price, FD75LT5 = both.
- Net over 54 trades (same entries): E0 +4,629 | LT5 +3,661 | FD75LT5 +2,691 | FD75 +2,200 | FD100 +2,159.
  E0 is best or equal on 7 of 9 days. Looser fast-drop helped only 29 Oct (LT5 +579 vs -1,431).
- VERDICT: the current fast-drop rule earns its keep over the tick days; URBANCO 18 Nov was the exception (cut a trade that later ran +6%).
  No change. Re-test when 50+ more trades exist (0v).
- Entry study (signs + direction confirmation, owner 18 Nov 10:36): not run tonight (needs the 18 Nov ticks + a longer tick run). Next night block.
- 19 Nov 11:37-11:47 FEED GAP: the laptop lost internet (no prices from 11:37:19, 'getaddrinfo ENOTFOUND ws.kite.trade' = no DNS/internet),
  feed reconnected on its own at 11:47:13 (watchdog OK). The Claude link was also down at 11:45 (owner told). ~10 min of ticks missing ->
  pull Zerodha 1-min candles for 19 Nov after the close (rule 0r, kite-day.mjs 2026-11-19). Open trades kept their stops during the gap
  (exits run on ticks; none was hit in the gap - VOLTAS/POLYCAB still open, IREDA closed 11:52 +1,109).

## 19 Nov 15:55 - DAILY REVIEW (Thu 19 Nov) - no live change (entry frozen 0x, trap 0.2%)
- Feed: Zerodha 09:00-15:35; GAP 11:37-11:47 (laptop internet lost, auto-reconnect) - minute candles missing 11:38-11:46 -> pull Zerodha 1-min
  candles for 19 Nov (kite-day.mjs) at the next unlocked-screen moment (Zerodha keeps minute history; no urgency). Nifty +1.30% (25,187 -> 25,514).
- Live paper: 10 trades, 6 winners, net Rs +3,045 - FIRST WINNING DAY of the Zerodha period. Streak: 1 day without a losing day.
  URBANCO -449 / -415, POLICYBZR +157, VOLTAS -267 / +1,161, ETERNAL -262, POLYCAB +215 / +1,527 (15:15 close), BLUESTARCO +269, IREDA +1,109.
- ENTRY judged alone [1-min candles, hint]: strict clean (no return to entry) 0 of 10; reached +1.5% BEFORE the original range stop: 7 of 10.
  Best move after entry: IREDA +8.0%, BLUESTARCO +5.5%, VOLTAS 1st +5.2%, POLYCAB 1st +3.5%, POLICYBZR +2.2% -> the entries were good.
- EXITS cut 3 good entries early: VOLTAS 1st -267 (smart-exit tighten 09:25; stock +5.2%), POLYCAB 1st +215 (fast-drop then P8; +3.5%),
  POLICYBZR +157 (P8; +2.2%). Same pattern as 18 Nov (URBANCO). Fast-drop alone tested OK on 10 tick days (18 Nov night) -> next exit study:
  SMART-EXIT TIGHTEN + P8 0.8R/half on all tick days (refine, never remove; same entries), tick data.
- URBANCO re-entry exit 174.70 vs stop 175.53: 09:44 one-minute spike to 174.70 on 420k volume (sweep) - the fill is the real traded price
  through the stop, not a code error. Realistic.
- New measure kept from today: 'reached +1.5% before the real stop' next to 'strict clean' (owner 18 Nov: how entries are judged).

## 19 Nov 21:40 - NIGHT BLOCK: OWNER'S ENTRY STUDY (signs + direction) [OLD DATA - hint: 1-min candles of the LIVE trades]
- Laptop NOT linked at 21:30 (2 tries) -> no tick files; study run on the 61 live paper trades of 9 days (23 Oct - 19 Nov) with their recorded
  signs at entry + the day's 1-min candles. Ticks to confirm later (0w).
- ENTRIES: 54% reached +1.5% BEFORE their original range stop ('good'), only 10% strict-clean. Both halves similar (50% / 57%).
- Signs at entry do NOT pick better entries: good-rate with sign vs without - flow 47% vs 61%, volume burst 41% vs 59%, book 54/56, vwap 54/56,
  lows 58/50, market 55/50; >=3 signs 55% vs 50%. Direction confirmation (Nifty moving our way at entry) 53% vs 55%. -> no combination beats BASE;
  same answer as the 13 Nov tick test. Proposal to the owner: NONE for entry (entry frozen anyway, 0x).
- THE REAL LEAK IS THE EXIT: the 33 good entries made only +676 each on average (they had reached ~+1R+), the 28 bad ones lost -860 each.
  Net -1,781 although more than half the entries worked. Exits give back most of the move on good trades (VOLTAS/POLYCAB/POLICYBZR 19 Nov,
  URBANCO 18 Nov) while losers run nearly the full -1R.
- NEXT (exit study, tick days, same entries, refine never remove): smart-exit tighten (0.3R) -> 0.5R / only after +1R; P8 (0.8R -> keep half) ->
  start at 1.2R / keep 40%; measure good-entry capture and bad-entry loss separately. Needs the laptop link (stage the tick days one by one).
- Still to do at next link: copy .md files (0c), gz 18 + 19 Nov ticks, kite-day.mjs 2026-11-19 for the 11:37-11:47 gap, MAHABANK 18 Nov fill check.
- 20 Nov: LAPTOP UNREACHABLE ALL DAY (checks 08:50-14:50 all failed; owner told 08:50, 09:50, 10:50, 11:50, 13:50). Feed/paper trades unknown.
  At the next link: did the feed run (feed-2026-11-20.log)? If not / partly -> kite-day.mjs 2026-11-20 (rule 0r) + the 19 Nov 11:37-11:47 gap;
  copy PROGRESS.md + CLAUDE.md (pending since 19 Nov 21:40).

## 20 Nov 15:50 - DAILY / WEEK REVIEW (Fri 20 Nov) - laptop unreachable, no day data
- Week 16-20 Nov (live paper, known days): Mon 16 no feed (laptop shut down 08:23) | Tue 17 0 trades (trap 0.2% blocked all buys) |
  Wed 18 -2,166 (8 trades, trap 2% by owner) | Thu 19 +3,045 (10 trades) | Fri 20 UNKNOWN (laptop unreachable 08:50-15:45).
  Known week net about +879. Losing days: 18 Nov. Days in a row without a losing day: 1 (19 Nov; 20 Nov unknown).
- Biggest issue this week = INFRASTRUCTURE, not rules: 2 of 5 days lost to the laptop (off / unreachable) + a 10-min internet gap on 19 Nov.
  The V1 live-ready count (20 days, no outage) cannot start until the laptop runs every market day.
- Rules this week: entry frozen (0x, trap 0.2%); entry study = signs/direction add nothing; exits leak profit on good entries -> exit study next.
- 20 Nov 21:30 night block: laptop still unreachable -> exit study postponed to Mon 23 Nov 21:30 (needs tick files; a 1-min candle replay
  cannot reproduce the smart exit, which reads order-book/flow ticks - so no candle 'hint' run, it would mislead). Owner not messaged (nothing new).

## 21 Nov 10:05 - SATURDAY WEEKLY REVIEW (laptop unreachable since 20 Nov 08:50 - review from data already here)
- LIVE PAPER all Zerodha/Sharekhan days with a state file (23 Oct - 19 Nov, 12 days; rules changed along the way): net Rs -3,831, 6 losing days,
  2 days with 0 trades. Best +3,968 (23 Oct), +3,045 (19 Nov); worst -5,508 (26 Oct). V1 goal (no losing day) not near.
- Same-entry tick replay (E0, 10 days, 54 trades): +4,629 -> the live losses come mostly from days with rule changes / missing days, but the
  edge is thin either way.
- DIAGNOSIS (this week's studies): ENTRIES are mostly fine (54% reach +1.5% before the stop; signs/direction do not improve them - 19 Nov study);
  EXITS leak: good entries keep only ~0.68R, bad ones lose ~0.86R. Fast-drop itself tested OK (18 Nov). Suspects: smart-exit tighten (0.3R) and
  P8 (0.8R -> keep half) on good trades.
- INFRASTRUCTURE is the #1 blocker: 16 Nov laptop off, 19 Nov 10-min internet loss, 20 Nov unreachable all day. Live-ready count needs 20 clean days.
- PROPOSALS (owner decides, nothing changed): (1) laptop: sleep 'Never' on charger, hibernate off, Claude app starts at Windows sign-in, Windows
  Update active hours 08:00-16:00, on the charger; (2) exit study on ticks Mon 23 Nov (warnTightR 0.5, protectAt 1.2, protectFrac 0.4/0.6) -
  promote only by 0v; (3) entry stays frozen (0x).
- Old pending: P8 10% (X1) and fast-drop exit-now (X2) - X2 rejected; X1 waits for the exit study (same family).
- 23 Nov 09:20 link back (laptop was off/unreachable 20 Nov 08:50 - 23 Nov 09:17). NO feed on 20 Nov and none yet on 23 Nov (no feed log, no
  watchdog log today, last Zerodha login 19 Nov 08:35) -> owner asked to run kite-login.bat now. After the close: kite-day.mjs 2026-11-20 2026-11-23
  (if partial) + 19 Nov gap (rule 0r).
- 23 Nov 14:30 LIVE NEWS RECORDER (owner 14:27 "News is always yes, do it without any delay, live news"): tools/live-feed/news-live.mjs + news-live.bat
  copied to the laptop. Record only: NSE corporate announcements every 60 s, block + bulk deals every 10 min -> data\news-live-DAY.csv/.jsonl,
  logs\news-live-DAY.log; items for today's picks/trades marked OURS; stops 15:40; separate process (feed untouched). Tested with fake NSE data
  (3 items recorded, no duplicates on the 2nd poll). Owner asked to double-click news-live.bat (screen locked for computer use).
  Next: start it automatically with the feed from 25 Nov (auto-feed.bat), then test news before sudden drops (early-warning study).
  Undo: close the window / delete the two files.
- 23 Nov 15:16 last feed check: feed OK all day from 09:23 (watchdog OK every 5 min since 09:23 - my 09:25 'watchdog did not run' was wrong,
  the file appeared later; only the 09:00 START did not happen). News recorder not started today (news-live.bat not double-clicked).
  Next feed check 08:50 Wed 25 Nov (24 Nov holiday).

## 23 Nov 15:50 - DAILY REVIEW (Mon 23 Nov)
- Laptop unreachable Fri 20 Nov 08:50 - Mon 23 Nov 09:17 (no feed 20 Nov). Today: Zerodha login 09:19, feed started 09:23:39 by the owner
  (auto-feed.bat), 09:00 START did not run; feed + watchdog OK 09:23-15:35. Paper: 0 trades (late start -> no picks, by design).
- Streak unchanged (last trading days: 18 Nov -2,166, 19 Nov +3,045, 20 Nov no feed, 23 Nov no picks).
- Owner work items today: (1) immediate exit on confirmed sudden drop + early-warning factors (CLAUDE.md 13:07-13:50); (2) live news:
  NSE recorder built + on the laptop (not started today), next: RBI/SEBI/PIB + market headlines + VIX/USDINR/crude; (3) late-start backfill
  (picks from Zerodha minute candles if the feed starts 09:15-10:15); (4) what-if 23 Nov from 09:23 - waits for kite-day-1123.bat (owner asked twice).

## 23 Nov 21:50 - NIGHT BLOCK: LATE-START BACKFILL INSTALLED (live paper, feed.mjs) [TICK-checked]
- WHY: 23 Nov the laptop woke ~09:18, feed connected 09:23 -> engine skipped the day ("feed started after 09:15"). Owner 12:21-12:23:
  "if feed starts at 9:23 can't you check what was the price at 9:20 ... it is so simple".
- WHAT (feed.mjs only; engine + entry rules unchanged, 0x): when the Zerodha session starts between 09:16 and 10:14 and today has no picks
  (or only the 'feed started late' skip), the feed loads Zerodha's 09:15-09:19 minute candles of all watched stocks/indices + yesterday's
  close (quote/ohlc), replays them into the engine (open, low/high, close per minute, volume spread), makes the normal 09:20 picks, then
  continues on LIVE ticks. Entries only at live prices (first live tick beyond the level, until 10:15). Live ticks are held ~2-3 min while
  the candles load (Zerodha limit ~3 requests/s). Any failure -> normal late start (no picks), feed keeps running.
- TEST [TICK]: 17 Nov and 12 Nov ticks, picks from minute candles (built from the ticks) + live from 09:23 vs the full-tick engine:
  picks identical 10/10 both days (also after a restart with a saved 'skipped' state). 12 Nov trades differ only because entries start
  09:23 (full -1,183 vs late +673 - one day, noise). Caveat: real Zerodha candle volume may differ slightly from tick volume (09:15 candle);
  earlier proof: minute-data stock selection = ticks 95%.
- Feed tests: kite 11/11, kite-only 4/4, e2e, tick-e2e, watchdog, recorder 7/7 pass; test-extras hangs on old feed too (Sharekhan test).
- INSTALLED 21:50 IST (outside market hours). Laptop feed.mjs md5 2bdcbe6d997f288fdda7bb21e9139549 verified.
  Backup: feed-before-backfill.mjs (md5 9fa204a6...). UNDO: copy feed-before-backfill.mjs over feed.mjs, or set LATE_BACKFILL=0 in .env.

## 24 Nov 10:40 - HOLIDAY BLOCK: LIVE NEWS AUTO-START + MARKET-WIDE NEWS + INDIA VIX (record only, no trading rule changed)
- Laptop link OK; Zerodha login file dated today 08:25 (holiday - feed correctly not started). kite-day-1123.bat still NOT run.
- news-live.mjs: + market-wide news every 3 min (RSS: RBI press releases, SEBI, PIB finance, ET markets + economy, Moneycontrol
  markets + business) -> same files (kind 'market news', symbol = source); items > 2 days old ignored; a failing source is logged once
  and retried. + exits by itself on weekends/NSE holidays. Fake-feed test: RSS/Atom/CDATA parsed, duplicates skipped, 503 handled,
  holiday exit OK. Feed URLs could not be opened from here (web check needed approval) - first live day shows which sources answer.
- auto-feed.bat: starts news-live minimized (window NSE-LIVE-NEWS) with the feed and on every feed restart, if not already running.
  Watchdog unaffected (it matches only feed.mjs / auto-feed.bat).
- record-extra.csv: + INDIAVIX (Zerodha index 'INDIA VIX') -> VIX ticks recorded live from 25 Nov. Not a pick candidate (no baseline).
  USD/INR and crude need Zerodha currency/commodity segments - not added (instrument loader is NSE equity + indices only).
- Tests: kite 11/11, kite-only 4/4, recorder 7/7.
- Installed 10:40 IST (holiday). Backups on laptop: auto-feed-before-news.bat, news-live-before-rss.mjs, record-extra-before-vix.csv.
  UNDO: copy each backup over the new file.
- Open: sudden-drop exit research needs the 18/19/23 Nov tick files compressed (>400 MB can't be copied here).

## 24 Nov 15:45 - AUTOMATIC ZERODHA MINUTE-CANDLE BACKUP (owner 15:37 "make it automatic") - record only
- New kite-day-auto.mjs, started by auto-feed.bat when the market closes (minimized window ZERODHA-DAY): pulls Zerodha 1-minute candles
  (all our stocks + indices incl. VIX) for TODAY (after 15:31) + every trading day of the last 10 whose data\kite\day\DAY folder has < 400 files
  (skips weekends/NSE holidays). Uses kite-day.mjs (already-saved files skipped). Needs that day's Zerodha login; if none, it only logs and
  retries at the next close. First run (25 Nov close) fills 9-23 Nov gaps incl. 19 Nov (partial), 20 Nov (missed), 23 Nov 09:15-09:23 (~30 min).
- Our own tick recording stays the main data; candles are only the backup for missed minutes (rule 0r, owner 16 Nov).
- Test: day list correct for 25 Nov close / mid-day / holiday. Installed 15:45 IST (holiday).
- UNDO: copy auto-feed-before-kiteauto.bat over auto-feed.bat (kite-day-auto.mjs then unused).
- Tried to run kite-day-1123.bat myself at 15:30 (owner: "you do it"): laptop screen locked -> could not click. Now covered by the automatic pull.

## 24 Nov 15:45 - DAILY REVIEW (Tue 24 Nov): NSE HOLIDAY (Guru Nanak Jayanti) - no trading, feed correctly not started, nothing to review.
- Streak unchanged. Work done today: news auto-start + market-wide news + VIX (10:40), automatic Zerodha candle backup (15:45).
- Note: the daily-review routine prompt is old (mentions V9 / "do it" for live changes) - current rules are CLAUDE.md 0p/0x.

## 25 Nov 09:45 - FEED CHECK: INTERNET OUTAGE 09:08-09:18, FIRST REAL LATE-START BACKFILL
- Feed connected 09:01:19 (login 09:00); laptop internet lost ~09:08 (no prices 489 s, ENOTFOUND ws.kite.trade); reconnected 09:18:55; watchdog OK; ticks fine since.
- Late-start backfill fired: 8 picks at 09:20 (LALPATHLAB B, MAXHEALTH S, TORNTPOWER B, HYUNDAI S, BAJAJFINSV B, PNBHOUSING B, DMART B, PTCIL B)
  BUT from only 220/514 stocks and incomplete candles. BUGS: (1) backfill launched on EVERY reconnect attempt (6 times, overlapping; one finishing
  releases the hold for the others); (2) started 09:18:55 -> 09:18/09:19 candles not complete; (3) failed fetches not retried; (4) previous close failed.
  FIX TONIGHT: run once at a time, start after socket opens, wait until 09:20:05, retry failures, need >= 90% loaded, log coverage.
- Trades by 09:45: PNBHOUSING BUY -315 (stop 09:21:52); HYUNDAI SELL open; BAJAJFINSV BUY open.
- kite-day-1123.bat run by Claude via Explorer at 09:06 (owner "do it now"): 23/20/19 Nov candles 510/510 each, done 09:28.
- News: RSS works (ET 65, PIB 21, RBI 10 by 09:45); SEBI + Moneycontrol 0 items; NSE announcements 21/21 timed out, deals too -> fix tonight.

## 25 Nov 15:55 - DAILY REVIEW (Wed 25 Nov) + AFTER-CLOSE INSTALLS
- PAPER DAY: +637 (4 trades, 2 winners): PNBHOUSING BUY -315 (stop 09:21, 1 min after entry), LALPATHLAB BUY -215 (stall stop 10:17),
  HYUNDAI SELL +339 (P8 protect stop 10:20, best +0.8R), BAJAJFINSV BUY +828 (smart-exit trail 11:49, best +2.1R kept 1.7R). Winning day.
  Streak: 1 day without a losing day (last trading days: 18 Nov -2,166, 19 Nov +3,045, 20 Nov no feed, 23 Nov no picks, 25 Nov +637).
- CAVEAT: picks came from the late-start backfill with only 220/514 stocks (internet outage 09:08-09:18) - not the full normal pick list.
  Second outage 12:56-13:06 (no open trades). Laptop internet = the weakest link today; owner told.
- Laptop research line: morning direction +1% before -1% 52% of 404; gap held 56% of 93. Shadow later entries net -12,229 (monitor only).
- INSTALLED 15:53 (feed stopped 15:35): late-start backfill fix (feed.mjs md5 def6369e..., size 40,746; backup feed-before-bf2.mjs).
  One run at a time, starts only after the socket opens, waits to 09:20:05, retries failed stocks 3 rounds, skipped if the live opening
  range is complete. Harness test: 1 run, waited, 60/60 after retry, 10 picks; repeat calls no-op. Feed tests pass. UNDO: copy feed-before-bf2.mjs over feed.mjs.
- INSTALLED 15:55 news-live.mjs (backup news-live-before-nseann.mjs): NSE API announcements failed 148/148 today (timeouts, NSE blocks the
  laptop's automated calls) -> + NSE archive RSS 'Online_announcements.xml' every 3 min as 2nd route; API backs off to every 10 min after
  5 failures; each RSS source logs bytes/items on its first answer (SEBI + Moneycontrol answered 0 items today -> diagnose tomorrow).
  News today: ET 73, PIB 29, RBI 15, NSE 0. Fake-feed test passed. UNDO: copy news-live-before-nseann.mjs over news-live.mjs.
- kite-day-auto ran at 15:35 by itself: pulling 9, 12, 17, 18, 25 Nov candles (incomplete folders) - working.
- V9 comparison from the old routine prompt skipped: entry rules frozen by owner (0x); V9 is not a candidate.
- NEXT: 23 Nov what-if from Kite candles (needs 510 files staged - night block); exit research (sudden drop) needs compressed tick files.

## 25 Nov 21:35 - NIGHT BLOCK: 23 Nov what-if POSTPONED (data gap found) + after-close job improved
- 23 Nov candles (pulled 09:06 today) are MISSING ~64 stocks (incl. LT, TCS, MARUTI, LALPATHLAB, CANBK, PNB...): the 09:08-09:18 internet
  outage made those downloads fail ("fetch failed"); 20 + 19 Nov likely the same (65 FAILED lines). A what-if on incomplete picks would be wrong
  -> postponed. kite-day-auto treated a folder with >= 400 files as complete, so it would never refill them.
- FIX installed 21:35 (kite-day-auto.mjs; backup kite-day-auto-before-500.mjs): complete = >= 500 files (full day ~508) -> 26 Nov close refills
  the gaps of 19/20/23 Nov (only missing files are fetched). ALSO after the close it now compresses recent tick files (ticks-DAY.csv -> .gz,
  original kept) for the last 10 trading days so Claude can copy them (400 MB limit) for the sudden-drop exit research without owner clicks.
- Today's automatic candle pull at the close: 9, 12, 17, 18, 25 Nov - 25 Nov 510/510 saved, finished 15:55.
- UNDO: copy kite-day-auto-before-500.mjs over kite-day-auto.mjs.
- NEXT (26 Nov after close): check refill of 19/20/23 Nov + tick .gz files; then 23 Nov what-if; then exit research on tick days.

## 26 Nov 11:46 - LOSING DAY -1,091 (paper), all trades closed by 11:26
- Login trouble 08:30 (owner), solved 08:38; feed connected 09:00:06, 514/514 from 09:15 (full picks). No feed problems.
- Picks: LGEINDIA, APLAPOLLO, ENRIN, ACE, COHANCE, TORNTPHARM, PHOENIXLTD, TITAGARH, WIPRO, SUNTV.
- Buys +1,694: ACE +889 (trail, best +2.58R), SUNTV +550 (trail), TORNTPHARM +453 (trail), WIPRO -198 (stop).
- Sells -2,785: APLAPOLLO -928 (09:20 entry, fast-drop stop) + re-entry -697; ENRIN -570 (fast-drop stop) + re-entry -590. Both sells failed twice.
- Streak: back to 0 (last losing day 26 Nov). Rule 0d: diagnose tonight on tick data (sell entries + re-entries; Nifty direction that day).
- NSE-ANN RSS works (191 announcements by 09:17); SEBI RSS valid but empty.

## 26 Nov 16:25 - DAILY REVIEW (Thu 26 Nov) + BREADTH FINDING [TICK, live trades - small sample]
- Day -1,091 (9 trades): buys +1,694, sells -2,785 (APLAPOLLO/ENRIN each lost twice incl. re-entry). Feed: login 08:38, connected 09:00,
  514/514 from 09:15; internet drop 14:21-14:25 (no open trades). Laptop research line: Nifty +0.04%, morning direction 46% of 369.
- After-close job worked: 23 Nov refilled (64 missing -> 510/510), 26 Nov 510/510; tick files compressed (.gz ~115 MB each) for 12, 18, 19,
  23, 25, 26 Nov (17 Nov already) -> exit research can start (copy limit OK). 19/20 Nov: not listed as incomplete (check counts tonight).
- FINDING: market breadth at entry (share of stocks up, recorded per trade). Both losing sells today entered with breadth ~62% (market up).
  All 76 live trades 23 Oct-26 Nov: WITH breadth (BUY >=60 / SELL <=40) 25 trades, 16 won, +4,857; neutral 40-60: 24, 9 won, -2,957;
  AGAINST breadth (SELL >=60 / BUY <=40): 8 trades, 1 won, -5,050; no breadth recorded: 19, -1,135.
  Skipping against-breadth trades: total -4,285 -> +765, losing days 7 -> 5 (12 days).
  CAUTION: only 8 against-trades (rule 0v wants ~100); breadth at 09:20 is testable on 5 years of minute data (0w) -> run that test.
  Entry rules frozen (0x) -> SHADOW + proposal to the owner only; no live change.
- NEXT: 5-year minute-data test of "skip when breadth against" (walk-forward 2022-24 / 2025-26); add it to the shadow board; 23 Nov what-if;
  exit research on the .gz tick days.

## 26 Nov 21:40 - NIGHT BLOCK: BREADTH-AGAINST TEST ON 5 YEARS [OLD DATA - decides for 09:20 filters, rule 0w]
- Data: existing BASE replays 2022-26 (z/mdays2 *-S-BASE.json, 1,184 days, 6,758 trades, breadth at entry recorded per trade).
- Per trade by breadth at entry (60/40 bands): WITH 1,562 tr avg -47 | MIXED 3,677 avg -36 | AGAINST 1,519 avg -76 (worst group;
  worse than WITH in 4 of 5 years: 2022 -38/-22, 2024 -51/-27, 2025 -112/-51, 2026 -83/-12; 2023 the exception -87/-147).
- Filters (net / losing days, all 5 years): BASE -319,970 / 684 | E6 45/55 -203,607 / 573 | 55/45 -146,053 / 490 | 60/40 -73,168 / 350 |
  65/35 -48,192 / 220. Stricter = fewer trades and smaller losses, but the average per trade does NOT improve (60/40 -47 = BASE -47);
  "skip only AGAINST (BUY < 40 / SELL > 60)" ~ -204k, avg ~-39/trade (better than -47, still negative).
- READ: live (8 trades, -5,050) and 5 years agree that AGAINST-breadth trades are the worst group, but no breadth filter makes the base
  profitable on old minute data (old data can't judge exits, 0k). Tries counted: 6 variants.
- PROPOSAL (entry frozen 0x -> owner decides): add "skip a pick when breadth is clearly against it (BUY with < 40% of stocks up / SELL with
  > 60%)" as a SHADOW first (replayed on each live day), promote only after ~100 live trades per rule 0v.
- 23 Nov what-if NOT done: laptop not linked at 21:35 (bridge offline). Laptop .md copy pending (rule 0c, next link).

## 27 Nov 15:50 - DAILY REVIEW (Fri 27 Nov): LOSING DAY -1,599 (2nd in a row)
- 4 picks, all BUY (ACE, KAJARIACER, INTELLECT, AWL). Trades: INTELLECT -364 (fast-drop stop 09:23), ACE -941 (stop 09:37), KAJARIACER -685
  (stall stop 10:00), AWL -218 (stall stop 10:56), ACE re-entry +609 (15:15 square-off, best 0.75R). 4 of 5 stopped in the first hour.
- Market: breadth at entry 67-74% (all trades WITH breadth) but Nifty closed -0.90%; laptop research line: morning direction 41% of 342
  (BUY side only 31%). = a gap/early-strength day that faded. Breadth filter would NOT have helped today.
- Updated live breadth table (81 trades): WITH 30 tr, 17 won, +3,258 | MIXED 24, 9 won, -2,957 | AGAINST 8, 1 won, -5,050 | none 19, -1,135.
- Stop fills below the stop (KAJARIACER 1230.65 vs 1233.51, ACE 1296.54 vs 1298.29) = first traded price after the stop was crossed
  (fast fall) - realistic for paper, it is real slippage.
- Feed: connected 09:00, 514/514 from 09:15; internet drop 13:42-13:50 (owner told). News NSE-ANN RSS working.
- Week 23-27 Nov: 23 Nov 0 trades (late start), 25 Nov +637, 26 Nov -1,091, 27 Nov -1,599 = -2,053 (24 Nov holiday).
- Owner questions still open: breadth-against shadow test? Sharekhan backup feed?

## 28 Nov 10:00 - SATURDAY WEEKLY REVIEW (week 23-27 Nov) [TICK = live paper trades]
- Laptop link: NOT reachable 10:00 (bridge offline) -> review from the trade files already copied (all live days 23 Oct-27 Nov).
- This week: 23 Nov 0 trades (late start), 24 holiday, 25 +637, 26 -1,091, 27 -1,599 = -2,053. Losing days 2 of 3.
- All 13 live paper days: 81 trades, 36 won (44%), net -5,884, losing days 8 of 13, worst -5,508 (26 Oct), best +3,968 (23 Oct).
  By side: BUY 38 tr -3,611 | SELL 43 tr -2,273. By exit: STOP 47 tr -34,003 (avg -723) | TRAIL 31 tr +26,117 (avg +842) | 15:15 3 tr +2,002.
- DIAGNOSIS: winners and losers are about the same size (+842 vs -723) with 44% winners -> the leak is the 47 stop-outs, most within
  the first hour (26-27 Nov: 7 of 9 losers stopped before 10:00). Entry study (Nov): 54% of entries reach +1.5% before the stop, so
  entries are not random - the exits give back. Market breadth: AGAINST-market trades worst (8 tr -5,050) but 27 Nov showed WITH-market
  trades can fail too (Nifty reversed -0.9%).
- NEXT (proposals, owner decides entry; exits refined on ticks per 0k/0n):
  1. Sudden-drop / early-warning exit study on the compressed tick days (12,17,18,19,23,25,26 Nov .gz) - measure what happened 30-120 s
     before each stop-out vs control moments; goal = cut the -723 average stop loss.
  2. Breadth-against SHADOW (skip BUY <40% / SELL >60%) - awaiting owner's yes.
  3. Sharekhan backup feed - awaiting owner's yes.
  4. 23 Nov what-if - pending laptop link.
- Review chain: daily review folded into the after-close block (weekdays ~16:00, chained day to day) + Saturday 10:00 weekly review,
  scheduled through 12 Dec.

## 28 Nov 11:10 - WEEKEND: EARLY-WARNING STUDY (sudden drops) - FIRST DAY [TICK, 17 Nov, all liquid stocks]
- Laptop offline again at 11:00 -> 23 Nov what-if still pending; used the 17 Nov tick file already here (full day, 10 columns incl.
  total buy/sell qty and best bid/offer qty). Script z/ew/ew.py.
- Event = price falls >= 0.6% within the next 60 s (first per stock per 10 min), 09:30-15:28; control = moments with next-60 s move
  within +-0.2%. 192 drops vs 1,168 calm moments, features measured on the 30-120 s BEFORE the moment:
  move last 60 s: DROP median +0.04% (p75 +0.25%) vs CALM 0.00% (p75 +0.04%) -> drops often come right after a quick spike UP;
  volume speed (last 30 s vs 10-min average): DROP 0.80 vs CALM 0.55 -> more activity before drops;
  buy-vs-sell total qty change, bid/offer qty, Nifty last 60 s: NO difference.
- READ: on this day there is no clear "selling building up" warning before a sudden drop; what precedes drops is activity/volatility
  (spikes, fast volume), not direction. One day only -> repeat on 12/18/19/23/25/26/27 Nov .gz days when the laptop is linked, then test
  on OUR trades: does "fast spike + volume burst while in profit" -> lock profit earlier beat the live exits on the same entries.

## 28 Nov 23:50 - 27 Nov DIAGNOSIS (owner: "entry issue or exit issue, needs to be taken care of")
- ENTRY problem: best move after entry INTELLECT +0.26R, ACE 0.00R, KAJARIACER +0.19R, AWL +0.15R (none got near +1.5%); laptop line:
  BUY-side morning direction held only 31% of 249 that day; Nifty -0.9% (early strength faded).
- EXITS did their job: losers cut at -0.74R, -0.95R, -0.69R, -0.44R (fast-drop/stall rules), not the full -1R; ACE re-entry kept 0.62R of 0.75R.
- 5-year check "how much of the market is on our side at entry" (BASE replays, avg Rs/trade): <40% -77 | 40-60% -35 | 60-70% -70 |
  70-80% +58 | 80%+ -186 (137 tr). Not a clean pattern -> no simple fix from breadth for fade days. NEXT: study fade days (strong
  gap/early strength that reverses) on 5 years: what at 09:20 separates them (gap size, pre-open, Nifty gap, VIX).

## 29 Nov 00:00 - OWNER DESIGN (recorded in CLAUDE.md): FLIP + NO TRADE IN CHOPPY MARKET -> SHADOW TEST
- First entry = 09:20 base rules; then re-check the side (price vs open) and enter the opposite side on the range break, any number
  of flips; no trades while 40-<60% of stocks are up. Build as shadow on the 7 .gz tick days (+ old data for the breadth part), report.
- Caution for the test: 5-year BASE replays had MIXED-market (40-60%) trades as the least-bad group (avg -35 vs -77 against, -47 with),
  live MIXED 24 tr -2,957; late-entry shadow (after 10:15) -12,229 by 25 Nov; many flips = more costs + whipsaw. Measure all of it.

## 29 Nov 00:20 - OWNER: TEST TURNOVER LEVELS (rule 2) - "so far we are safe ... but we can still test those levels"
- TODO [OLD DATA decides - stock selection, 0w]: rule 2 turnover >= Rs 10 / 15 / 25 cr (live = 25), everything else equal, 5 years
  (build 2022-24, check 2025-26): trades, win %, net after costs, losing days, avg spread proxy. Live rule stays 25 cr (0x).

## 29 Nov 01:10 - PLAN AGREED WITH OWNER (recorded in CLAUDE.md)
- Build + test: IDEA 1 (with-market only, no trade in a choppy market - 4 choppy definitions tested) + IDEA 2 (flip when stock AND market turn).
  Evidence: breadth/Nifty filters on 5 years (old data decides 09:20-level filters, 0w) + flips and exits on the 7-8 .gz tick days [TICK].
- IDEA 3 (half size first, add at +0.5/0.75/1R, stop to first entry) = what-if only, reported next to 1+2 ("is it worth it").
- Report table: NOW vs 1 vs 1+2 (+ idea-3 what-if): trades, win %, net after costs, losing days, worst day. Live only with owner's "do it".

## 29 Nov 02:00-06:40 - TEST OF THE AGREED PLAN (owner: "Test the rules now n all things we had to") - NOTHING CHANGED LIVE
Engine (repo copy only, laptop untouched, all OFF by default): flipMode/flipEntry (idea 1 market filter flipMkt, idea 2 flip, flipMax, flipLast,
flipNifty, flipNiftyRange, flipNiftyCross = "Nifty choppy", flipVol, flipFirstAny), forcePicks (replay with the live picks), scaleIn (idea 3 what-if).
Check: NOW replay = live paper on ALL 7 tick days (12 -2,050; 17 0; 18 -2,166; 19 +3,045; 25 +699 (live 637); 26 -1,091; 27 -1,599).
**[TICK] 7 days** (variant: trades / net / losing days): NOW 38 / -3,162 / 4 | I1 market >=60% (no flip, to 10:15) 20 / +922 / 2 | I1+2 flip to 10:15 same +922 |
flip to 11:30 or 13:00 25 / -1,297 / 3 | flip all day no market check 71 / -8,154 / 4 | I1 + Nifty agrees 16 / -760 | I1 + volume at break 19 / -101 |
day loss -2,000 = +922 | **I1 + Nifty crossed its open >=3x in 30 min -> no entry: 11 / +4,455 / 1 (-37)** | idea 3 half size, add at +0.5R 39 / -2,632 / 4 (+0.75R -1,109).
**[OLD DATA 2022-26, 1,184 days; decides 09:20/market-level filters, 0w]** net (trades, per trade):
NOW -3,19,960 (6,758, -47) | I1 -2,60,957 (3,483, -75) | I1 first side any -2,75,010 | I1+2 flip -2,86,488 | flip+first any -3,70,200 | +Nifty agree -3,49,852 |
+day loss -3,52,055 | I1+Nifty choppy X3 -1,30,681 (2,327, -56; 2022 -27k, 2023 -53k, 2024 -29k, 2025 -28k, 2026 +5.8k) | X3 alone -2,89,351 |
I1+X2 (2024-26) -54,720 (-45/trade) | I1+Nifty range 0.3% -1,03,842 (-59) | idea 3 at +0.5R (2024-26) -2,37,891 vs NOW -1,96,921 (worse), +0.75R -1,94,091 |
turnover (2025-26, LIQ 10): 25cr -1,54,236 (-59) / 15cr -1,24,130 (-46) / 10cr -1,12,103 (-41) - lower is less bad in both years, still a loss.
**VERDICT:** no variant passes (0v/0k): every one still loses on 5 years and per-trade is NOT better than NOW (filters only trade less). Flip (idea 2)
adds nothing; idea 3 worse. Best lead = Nifty-choppy filter (tick +4,455, 5y loss cut 59%) but it loses in 4 of 5 years -> shadow only.
ESCAPE RULE (0j) applies: 3+ rounds of filters on the same base fail -> the base entry (09:20 range break of top-rvol stocks) has no edge on
5 years (-47/trade after costs). Next: question the base itself (which stocks / which side / which trigger has a positive per-trade edge), not more filters.

## 29 Nov 12:55 - INSTALLED (owner's "make it a rule" 12:25): MARKET DIRECTION ONLY + NIFTY CHOPPY FILTER - live paper from Mon 30 Nov
Final check of the exact live version [TICK, 7 days, live picks]: 11 trades, 73% winners, +4,455, 1 losing day (-37) vs current rules 38 trades -3,162, 4 losing days.
[OLD DATA 2022-26] I1+X3 -1,30,681 vs NOW -3,19,960 (still losing in 4 of 5 years -> watch closely).
All-day entry on the 10 picks (to 15:00) with the same filters: +64 on 7 days (worse than to 10:15: +4,261) - NOT installed.
Laptop: sip-engine.mjs md5 221644e2 (45,237 bytes); backup sip-engine-before-mktchop.mjs (md5 38da057a); undo = copy the backup back (or flipMode: false).
Owner 12:42: next = ALL-DAY ENTRY (any stock, rules re-checked continuously, last entry time by data) -> build + test.

## 29 Nov 13:25 - OWNER: LAST ENTRY TIME 13:00 (was 10:15) - installed, live paper from 30 Nov
Laptop sip-engine.mjs md5 3e931f0b (flipLast 13:00); backup sip-engine-before-1300.mjs (md5 221644e2 = the 12:55 version); undo = copy it back.
Evidence note to owner: on the 7 tick days the picks-only version with entries to 13:00 has not been run with the choppy filter (15:00 gave +64 vs 10:15 +4,455) - will run.
Next: ALL-STOCK all-day entry (owner 13:17) - build + test.

## 29 Nov 13:58 - REFERENCE RULES named (owner): the entry rules live until 27 Nov (rule 0x) = REFERENCE RULES, kept as the head we started from.
Engine copy: laptop sip-engine-before-mktchop.mjs (md5 38da057a). Replayed next to the live rules in every review. Their record: 13 live days 81 trades -5,884;
7 tick days 38 trades -3,162; 5 years (old data) 6,758 trades -3,19,960.

## 29 Nov 16:20 - INSTALLED (owner "Ok let's do it"): FIRST ENTRY ONLY for Monday - last entry back to 10:15 (from 13:00), re-entry rule kept
Live from 30 Nov: market direction >=60/<=40 + Nifty-choppy (>=3 crosses of its open in 30 min) + 09:20 picks + range break 09:20-10:15 + trap 0.2% + circuit 2% +
re-entry once (volume burst + 3 of 5). = the tested I1_X3_RE: [TICK 7 days] 11 trades, 73% win, +4,455, worst day -37 (REFERENCE RULES: 38 trades -3,162).
Laptop sip-engine.mjs md5 9062c7f6 (45,371 b); backup sip-engine-before-1015.mjs (13:00 version, md5 3e931f0b); REFERENCE engine sip-engine-before-mktchop.mjs.
[TICK] tests today: last entry 13:00 +2,059 (18 trades) | 15:00 +64 | ALL-STOCK all-day v1 -50,024 (342 trades; morning volume rule + no trap) | top-5 -19,723 |
refined (time-of-day volume, trap, max 5 open) on 12/18/19 Nov: -2,550 to -21,003 vs live +363 -> all-day entry OFF. Diagnosis: our direction check
(breadth since the open) is stale after ~10:00 -> next study = a "direction RIGHT NOW" check (breadth change / Nifty trend + VWAP / new highs vs lows /
sector, last 15-30 min) that calls the next 30-60 min > 60-65%; only then re-test all-day entry.
CHOPPY SCOREBOARD start [TICK 7 days, last entry 13:00]: X3 (live) +2,059 | X4 +2,747 | X3+ER0.2 +2,620 | X3+breadth-cross2 +2,220 (1 losing day) | ER0.2 +2,112 |
X2 +635 | none -152 | X2/15min -802 | ER0.3 -1,017 | breadth-cross2 alone -1,438 -> no clear leader (differences < noise); X3 stays; scored daily.

## 30 Nov 21:35 - INSTALLED (owner "Remove 6 n 7"): back to the REFERENCE RULES for 1 Dec
Laptop sip-engine.mjs = 38da057a (40,340 b, the REFERENCE engine); backup of the 30 Nov version (60/40 + choppy + 10:15) = sip-engine-before-ref.mjs (9062c7f6).
30 Nov live: 9 picks, 0 trades (breadth 45-64% all morning -> 60/40 blocked everything), day Rs 0. [TICK] replay 30 Nov: REFERENCE 9 trades -2,084 |
owner's rule (breadth trend 15 min + breakout same way) 4 trades +175 (5 min +128, 10 min -253, 30 min -259) | Nifty 15-min trend +175.
Losers INDGN/ACMESOLAR: sells entered 10:00-10:01 at the market low (Nifty bottomed 10:05), best only 0.2-0.35R -> entry timing, not exits;
INDGN sat flat +0.2% for 90 min then jumped 1% at 11:40 (exit idea: no progress 60 min -> exit near break-even; to test on tick days).
Owner asks next: test with Nifty and Sensex separately (Sensex not recorded yet - offered to add) and which signs show a real fall (breadth trend,
Nifty 15 min, Nifty Bank, India VIX, mid/small-cap indices, new lows vs new highs, size of the fall).

## 30 Nov 22:00-23:00 - CLAUDE'S EXPERT STRATEGY TEST (owner: "where is ur expert market advice" / "test this now ... 5 years walking method")
Hypothesis (Claude): the 5-min opening range is noise; use the 15-min range, VWAP side, relative strength vs Nifty, fewer/stronger trades, 2R+ / trail exits.
Tool: tools/research/orb.py (minute-bar backtester, conservative stop-first within a bar, cost 0.10628% + slip 0.02%, Rs 1,000 risk, stop = other side of range
clamped 0.5-1.5%) + wf.py (walk-forward). 384 versions: range 5/15 min x VWAP 0/1 x RS 0/0.5% x top 1/3/10 x rvol 2/3 x exit T2/T2BE/TR/TR15 x last entry 10:15/11:00.
[OLD DATA - hint] WALK-FORWARD best on 2022-24 = W15_V0_RS0.5_T10_RV2_TR15_LE660 (15-min range at 09:30, rvol>=2, stock >=0.5% stronger than Nifty our way,
top 10, break of the 15-min range until 11:00, plain range stop + trail from 1.5R, no other exits): 2022 +1,12,945 | 2023 +1,05,661 | 2024 +54,693 |
UNSEEN 2025 +49,909 (1,479 tr, 122/243 losing days) | UNSEEN 2026 +63,471 (1,270 tr, 92/205) | 20 recent live-feed candle days (22 Oct-30 Nov) +39,349 (134 tr, 6/20).
REFERENCE-like entries (5-min range, top 10, rvol 3) with the same plain exits: 2022 +1,12,027 | 2023 +70,212 | 2024 -15,038 | 2025 +14,640 | 20 days +49,437
vs the real engine (all exits) on old data -3,19,960 -> strong hint that our extra exits (fast-drop/stall/smart/P8) cut winners, e.g. 30 Nov engine REF
-2,084 vs plain exits +5,959 (BEML cut at -0.47R at 09:32, then +4.6%). Top-1 per day: positive 2022-25 but ~flat on the 20 days.
Cautions: minute-bar test (0w: entry timing + exits are decided on TICK days); no trap/circuit/quality sizing; ~50% losing days.
[TICK] exit test 8 days: by mistake ran with the 30 Nov live entries (flipMode defaults in the repo engine): all exits +4,455 vs BARE +5,536 (11 trades) - re-run with
flipMode false (REFERENCE entries) next.
NEXT: build the strategy into the engine (option) -> exact tick replay on all recorded tick days -> owner "do it".

## 1 Dec 12:00 - EXIT TEST [TICK] (owner: "find where our exits helped and where the stop loss helped, make a rule with both"; decision deferred to tonight)
Engine test options added (repo copy only, laptop untouched): warnLossOnly, noProfitTight, trailStart. Same REFERENCE entries (forcePicks = live picks), 8 tick days:
| exits | 12 | 17 | 18 | 19 | 25 | 26 | 27 | 30 | net | losing days |
| REF (live; replay = live every day) | -2050 | 0 | -2166 | 3045 | 699 | -1091 | -1599 | -2084 | -5,246 | 5 |
| BARE (range stop + trail from 1R, no fast/stall/smart/P8) | -1434 | 0 | -656 | 7894 | -136 | 2735 | -2767 | 679 | +6,315 | 4 |
| BARE_T15 (trail from 1.5R) | -382 | 0 | -1056 | 7178 | -136 | 4601 | -2767 | 1450 | +8,888 | 4 |
| H1 warn only in loss + no tighten in profit + no P8 | -2309 | 0 | -389 | 7446 | 594 | -1528 | -1599 | -3240 | -1,025 | 5 |
| H2 = H1 + trail 1.5R | -1257 | 0 | -679 | 6829 | 594 | 338 | -1599 | -2469 | +1,757 | 4 |
| H3 no tighten in profit + no P8 | | | | | | | | | -2,198 | 5 |
| H4 warn only in loss | | | | | | | | | -4,073 | 5 |
| H5 keep fast+stall, no smart/P8 | | | | | | | | | -879 | 5 |
Our exits helped only on 25 Nov (+699 vs -136) and 27 Nov fade (-1,599 vs -2,767); they hurt on 19/26/30 Nov (cut winners, then losing re-entries: 47 vs 36 trades).
1 Dec live (REFERENCE): 8 trades +663; same trades with plain stop + trail 1.5R at 11:10: +2,367 (6 still open).
1 Dec VWAP 15-min strategy (tick, from 09:15, no future): -919 at 11:01 (top 3 -402) -> not recommended (also worse than REF entries on the 7 earlier tick days).
Next: tonight full comparison incl. 1 Dec whole day + a catastrophe guard (exit at -1R within ~1 min) test; owner decides tonight.

## 1 Dec 17:00 - 9-DAY TICK SCOREBOARD (REFERENCE entries, forcePicks = live picks; REF replay = live on every day incl. 1 Dec +663)
| variant | 12 | 17 | 18 | 19 | 25 | 26 | 27 | 30 | 1 Dec | net | trades | win% | losing days | worst |
| REF (live exits) | -2050 | 0 | -2166 | 3045 | 699 | -1091 | -1599 | -2084 | 663 | -4,583 | 55 | 38 | 5 | -2166 |
| BARE (range stop + trail 1R) | -1434 | 0 | -656 | 7894 | -136 | 2735 | -2767 | 679 | 3292 | +9,607 | 43 | 51 | 4 | -2767 |
| BARE_T15 (range stop + trail 1.5R) | -382 | 0 | -1056 | 7178 | -136 | 4601 | -2767 | 1450 | 3292 | +12,180 | 43 | 51 | 4 | -2767 |
| H2 (protect only in loss, trail 1.5R) | -1257 | 0 | -679 | 6829 | 594 | 338 | -1599 | -2469 | 2834 | +4,591 | 52 | 35 | 4 | -2469 |
| NIFTYDIR (only picks on Nifty's 09:20 side, live exits) | 0 | 0 | -1020 | 3150 | 339 | -2785 | -1599 | -1084 | 2075 | -924 | 29 | 38 | 4 | -2785 |
| NIFTYDIR_T15 (Nifty side + range stop + trail 1.5R) | 0 | 0 | 249 | 8252 | 272 | 1434 | -2767 | 3199 | 3189 | +13,828 | 21 | 57 | 1 | -2767 |
Totals recomputed from the per-day numbers (checked). Engine option niftyDir added (repo copy, test only). 5-year old-data runs (Y-REF/Y-BT15/Y-ND/Y-NDT15) started 16:55.
5-YEAR OLD DATA (1,184 days 2022-26, same engine; Y-REF = Y-NOW exactly = check) [OLD DATA - decides 09:20 direction filters (0w), hint for exits]:
| variant | 2022 | 2023 | 2024 | 2025 | 2026 | total | trades | per trade | losing days |
| REF (live) | -13,584 | -1,09,455 | -68,235 | -84,308 | -44,378 | -3,19,960 | 6,758 | -47 | 684 |
| BT15 plain exits | +29,207 | -23,883 | -36,361 | -38,654 | +17,563 | -52,128 | 5,916 | -9 | 625 |
| ND Nifty side, live exits | -22,682 | -45,736 | -34,296 | -47,322 | -10,213 | -1,60,249 | 3,033 | -53 | 483 |
| NDT15 Nifty side + plain exits | +17,098 | +24,262 | -19,328 | -7,402 | +842 | +15,472 | 2,653 | +6 | 432 |
VERDICT (Claude): both changes help on their own and most together. NDT15 is the first REFERENCE-based version that is positive on 5 years AND on the 9 tick days
(+13,828, 1 losing day of 9). Still thin per trade on old data (+6) and 2024/2025 negative -> proposal: install NDT15 as live paper (owner's "do it"), keep REF + BT15 + ND
in the daily shadow scoreboard, review after 10 more live days.

## 2 Dec - DAY LOST (no Zerodha login) - Claude's mistake
Owner wrote "zerodha connected" at 08:41. Claude checked the engine but NOT kite-token.json (it was still from 1 Dec 08:57), so the 08:50 check passed wrongly.
From 09:00 the feed logged "No Zerodha login for today" every 30 s; Claude only noticed at 09:18. Screen check 09:46: laptop on the Windows lock screen, no
kite-login window (the owner had logged in on the Kite app/website). Owner at office -> no trades, no ticks for 2 Dec. Fix: every 08:50 check and every "connected"
message now verifies the token file's date first (prompt updated); 2 Dec 1-min candles to be pulled after the next login (kite-day.mjs 2026-12-02).
22:28 owner logged in (token file dated 2 Dec 22:28 checked). 22:30-22:35 kite-day-1202.bat pulled 2 Dec 1-min candles: 510/510 saved -> data\kite\day\2026-12-02\
(HFCL, ICICIPRULI not on Zerodha). Tick-by-tick data for 2 Dec cannot be recovered (Zerodha keeps no past ticks); 2 Dec = old-data day only (hint, rule 0k/0w).
2 Dec MINUTE REPLAY [OLD DATA - hint only] (real engine on Zerodha 1-min candles, zmulti2 npz2026dec; baseline = last 10 recorded days, 20 Nov etc. missing):
picks APLAPOLLO S, CHOICEIN B, BIOCON S, GESHIP B, JSWINFRA S, ENGINERSIN B, WELCORP B, SHREECEM S, IPCALAB B, SWIGGY S. Nifty 25,801 open -> 25,700 at 09:20 -> 25,670 close.
REF (our exits): ENGINERSIN B -707 stop, IPCALAB B +368 trail, GESHIP B -239 stop = -578 (3 trades, 1 win).
Simple stop (range stop + trail 1.5R): -1,190 / +1,618 / -436 sq-off = -8.  Nifty-direction (ND, NDT15): only SELL allowed, no SELL pick broke its range -> 0 trades, 0.
All 3 REF trades were BUYs on a falling-Nifty day.

## 2 Dec 23:5x - LIVE CHANGE (owner "make this rule"): no re-entry against the market + Nifty
Re-entry is skipped when, at the re-entry break, Nifty is on the wrong side of its 09:15 open AND breadth is on the wrong side of 50% (both against).
Check on the 10 live re-entries (12 Nov-1 Dec; breadth from the live trade log, Nifty from 1-min closes):
HINDCOPPER S 12 Nov -875 BLOCKED (Nifty up, breadth 75.6) | URBANCO B 19 Nov -415 BLOCKED (Nifty down, breadth 47.9) | kept: URBANCO B 18 Nov +1,073 (breadth 40 but Nifty just above open),
SIGNATURE S -579, VOLTAS B +1,161, POLYCAB B +1,527, APLAPOLLO S -697 / ENRIN S -590 (Nifty with us, breadth 63 against), ACE B +609, JSWENERGY B -498 (Nifty against, breadth 58 with).
Effect +1,290 on 10 trades (small sample). Alternatives: Nifty only +1,788 (blocks 3), breadth only +1,504 (blocks 5, incl. the URBANCO +1,073 winner).
Engine reNoAgainstMkt (laptop md5 2bebbec9); unit test passed (blocks when against, allows when with / rule off); backup sip-engine-before-renomkt.mjs; undo = reNoAgainstMkt: false.

## 3 Dec 00:1x - MARKET = NIFTY MIDCAP 150 + BREADTH (owner 00:04) - engine ready, INSTALL PENDING (laptop not linked at 00:10)
Test (which market measure fits our ~348 liquid stocks): same-time correlation of 5-min moves with the average of our stocks: Midcap150 0.96 / Nifty500 0.94 /
Smallcap250 0.94 / Nifty 0.84 (single stock ~0.4). Direction at 09:20-10:15 predicting our stocks' average to the close: 2026 (206 d) Midcap150 54%, breadth 54%,
Midcap+breadth 54% (+5.6 bps), Nifty 50%; 2025 (243 d) Midcap+breadth 57% (+11.3 bps), Nifty 54%. Next 30/60 min: ~50% for all (no short-term edge). 20 recent days:
Midcap150 59%, Nifty 42% (Nifty-at-T was wrong more often). Small edge, but Midcap150 is the best and most stable fit.
Re-entry rule with Midcap150+breadth on the 10 live re-entries: blocks HINDCOPPER -875, URBANCO 18 Nov +1,073 (winner), APLAPOLLO -697, ENRIN -590 = +1,089
(Nifty version +1,290). Midcap and breadth disagreed 2/10 (Nifty and breadth 4/10).
Engine new3 = new2 + mktIndex 'NIFTYMIDCAP150' (repo tools/live-feed/sip-engine-live.mjs); unit test passed. INSTALLED 3 Dec 07:55 on the laptop: sip-engine.mjs md5 3c0ca5ff (41,822 b), backup sip-engine-before-mid150.mjs (2bebbec9 = Nifty+breadth version);
undo = mktIndex 'NIFTY' or restore the backup. Live paper from 3 Dec.

## 3 Dec 08:30 - Midcap150 market rule REVERTED (owner 08:29) - live = 2bebbec9 (re-entry blocked when against Nifty AND breadth). Midcap engine saved as sip-engine-mid150.mjs.
08:51 check: Zerodha token dated today 08:30 (ok); feed log for today not yet created (feed starts ~09:00) - 09:17 check scheduled.

## 3 Dec - LIVE DAY (REFERENCE + no re-entry against Nifty+breadth, engine 2bebbec9) - all trades closed by 10:54
Picks: PGEL B, AEGISLOG B, TRENT S, FORTIS B, ZENTEC B, UPL S, IPCALAB B, FORCEMOT B, CHOICEIN B. Market at 09:20: Nifty flat (25,780 -> 25,778), Midcap150 -0.16%, breadth 45.7% (mildly down).
Trades: FORCEMOT B -244 (smart exit), PGEL B -427 (fast drop + stall), FORTIS B +332 (P8 + trail), TRENT S +1,016 (trail, best +1.55R), IPCALAB B +119 (P8) = DAY +796 (5 trades, 3 wins).
With the market: TRENT S +1,016. Against/flat: 4 buys = -220. No re-entries today. Exit comparison (simple stop) at the 16:00 review (tick replay).

## 3 Dec 16:00 - DAILY REVIEW: exits comparison [TICK] (replay engine = live 2bebbec9 + forcePicks/niftyDir/trailStart test options; REF replay = live exactly +796)
| trade | our exits (live) | simple stop (range + trail 1.5R) |
| FORCEMOT B | -244 smart exit | -434 stop |
| PGEL B | -427 fast drop + stall | -556 stop |
| FORTIS B | +332 P8 + trail | +2,038 square-off |
| TRENT S | +1,016 trail | +422 trail |
| IPCALAB B | +119 P8 | -287 square-off |
| DAY | +796 | +1,183 |
Nifty-side variants (Nifty 09:20 just below open -> SELL only): NIFTYDIR +1,016 (TRENT only), NIFTYDIR_T15 +422.
Running since 1 Dec: REF +1,459 | BARE_T15 +4,475 | NIFTYDIR +3,091 | NIFTYDIR_T15 +3,611. 10 tick days (12 Nov-3 Dec): REF -3,787 | BARE_T15 +13,363 | NIFTYDIR +92 | NIFTYDIR_T15 +14,250.
Losing-day streak: 3 Dec profit (+796); live losing days since 12 Nov: 5 of 10 tick days. No re-entries today (new rule not triggered).

## 4 Dec - LIVE DAY (engine 2bebbec9) - all trades closed by 09:51, LOSING DAY
08:50 laptop not reachable (owner told); feed connected 09:00 anyway (login done), 514/514 stocks.
Picks: MEDANTA B (rvol 16.7), ZENTEC S, KARURVYSYA S, INDIGO S, TATAELXSI B, MANAPPURAM B, IDFCFIRSTB S. Nifty -0.38% 09:15-09:20 (market down).
TRAP FILTER blocked all 4 SELLS (INDIGO, KARURVYSYA, ZENTEC at 09:20-09:21, IDFCFIRSTB 09:47) - they were WITH the falling market. Check at the review what they did.
Trades (both BUYS, against the market): TATAELXSI B -290 (stall + smart warning, 0.5x size), MEDANTA B -732 (smart exit, 1.5x size). DAY -1,022. MANAPPURAM B never broke.

## 4 Dec 16:00 - DAILY REVIEW: exits comparison [TICK] (REF replay = live exactly -1,022)
| trade | our exits (live) | simple stop (range + trail 1.5R) |
| TATAELXSI B (0.5x) | -290 stall/smart | -506 stop |
| MEDANTA B (1.5x) | -732 smart exit | -1,629 stop |
| DAY | -1,022 | -2,135 |
Our exits saved 1,113 today (both trades failed quickly). NIFTYDIR / NIFTYDIR_T15: 0 (Nifty down -> sells only, all 4 sells blocked by the trap filter).
TRAP FILTER CHECK (blocked sells, with the falling market): NOTRAP = -3,693 (sells IDFCFIRSTB -563/-1,110, KARURVYSYA -471, ZENTEC -141, INDIGO -386) -> the trap filter SAVED 2,671 today;
NOTRAP_T15 -3,469. The sells broke at 09:20 after Nifty had already dropped 0.38% and then reversed - exactly what the trap filter is for.
Running since 1 Dec: REF +437 | BARE_T15 +2,340 | NIFTYDIR +3,091 | NIFTYDIR_T15 +3,611. 11 tick days (12 Nov-4 Dec): REF -4,809 | BARE_T15 +11,228 | NIFTYDIR +92 | NIFTYDIR_T15 +14,250.
Week 30 Nov-4 Dec (live): -2,084 / +663 / no feed / +796 / -1,022 = -1,647. Losing days: REF 6 of 11 tick days; NIFTYDIR_T15 1 of 11.

## 5 Dec (Sat) 10:00 - WEEKLY REVIEW [live paper trade logs, 17 live days 23 Oct-4 Dec, 96 trades + 30 Nov -2,084 (log not staged)]
Total live: about -7,531 (17 days). Winning days 7, losing days 10. This week 30 Nov-4 Dec: -1,647 (2 Dec lost to no login).
By side: BUY 48 trades -6,265 (41% win) | SELL 48 trades +818 (47%).
By exit: stop 57 trades -37,434 (8% win) | trail 36 trades +29,985 (100%) | square-off 3 +2,002. -> money is made only by trades that reach the trail; 59% of trades end on a stop.
Re-entries: 14 trades -1,256 (35% win) vs first entries 73 trades -8,159 (45%) [+9 early trades without the flag].
BY BREADTH AT ENTRY (77 trades with breadth logged): AGAINST a STRONG market (BUY with <=40% of stocks up / SELL with >=60% up): 10 trades -6,227, 10% win (!) |
AGAINST mild: 18 +5,023 (55%) | WITH mild: 17 -5,266 (35%) | WITH strong: 32 +2,158 (53%).
DIAGNOSIS: the worst losers are entries straight against a strongly one-sided market (10 trades = 82% of the net loss). Exits: our exits protect on fast failures (4 Dec saved 1,113) but cut
winners early (11 tick days: simple stop +11,228 vs ours -4,809); the trap filter is earning its keep (4 Dec saved 2,671).
PROPOSALS (owner decides; entry frozen 0x): P1 [entry] skip an entry when breadth is STRONGLY against it at the entry moment (BUY with <=40% up, SELL with >=60% up) - unlike the removed
rule 6, it does not demand a strong market our way; on the live logs it removes 10 trades / +6,227. Small sample -> next step: 5-year old-data test (0w: breadth at entry is valid on minute data) +
shadow on tick days. P2 [exit] two-phase exit (our loss rules until +1R, then simple-stop trail from 1.5R) - tick test on 11 days pending. P3 version D still pending.
Laptop not linked at 10:00 Sat -> .md copy to the laptop at the next link (0c).

## 5 Dec 16:45 - ONE LEVEL UP (rule 0j escape): DOES OUR ENTRY HAVE ANY EDGE AT ALL? [OLD DATA, entries judged alone, 6,758 REF entries 2022-26]
- Entry alone (from the entry price: +1.5R before -1R?): win 31-35% every year, stop first 44-46%, neither 20-25%. A coin flip would give 40% -> our 09:20 breakout is no better than random (slightly worse).
- No factor separates winners from losers: rvol, gap, stop distance, entry minute, 09:15-09:20 range, breadth level, side, re-entry -> every bucket ~ -0.05R, in-sample and out-of-sample.
  (The 10-trade "strong-against breadth" pattern from the live log is NOT confirmed on 6,758 trades -> noise; proposal P1 withdrawn.)
- Fading our breakouts: -0.07 to -0.13R per trade every year. First-hour momentum (top/bottom 10 movers 10:15->15:15): -0.09 to -0.23% per trade after costs every year; its reverse also loses after costs.
CONCLUSION: costs (~0.15% round trip) are larger than the edge of every simple price-timing rule tested; filters on top of this base cannot make it profitable. Next level: information price alone
does not have (order flow + 5-level depth + pre-open book on the tick days, news/volume events), judged on ticks, accepted only if it beats costs on every tick day half AND (where valid) every year.

## 5 Dec 17:30 - TICK ORDER-FLOW STUDY [TICK, 21 days: 9 Sharekhan 22 Oct-9 Nov + 12 Zerodha 12 Nov-4 Dec; ~340 liquid stocks; 446k stock-moments every 5 min 09:20-14:30]
Features from raw ticks: signed (aggressor) volume 5/15 min, top-of-book imbalance, whole-book imbalance (Zerodha), 5-min rvol, return 5/15 min/from open, breadth + its 15-min change, Nifty/Midcap.
Target: move over the next 15/30/60 min and to the close; cost 0.15% round trip. Split: A = first 10 days, B = last 11 days.
RESULT: decile spreads of every feature are 0.01-0.05% over 30 min (cost is 0.15%); signs flip between A and B. Order flow / book imbalance do NOT predict 30-60 min moves after costs.
Best combination ("everything agrees": up from open >1%, buy flow >0.3, breadth >55 and rising, rvol >2) held to close: A +0.39% gross, B +0.07% gross -> after cost A +0.24, B -0.08 = not stable.
Down version loses in both halves. CONCLUSION (with 5 Dec 16:45): on our data there is no price/flow/market-breadth rule that beats 0.15% costs reliably at intraday horizons.
Features saved: /home/claude/work/of/feat_all.pkl (+ per-day m-*.pkl).

## 5 Dec 18:20 - SAME FACTORS WITH EXITS [21 tick days' 1-min OHLC; stop 1%; first signal per stock 09:25-11:00; stop counted first if a minute touches both; cost 0.15%]
Exits tested: TIME30 (no stop, 30 min) | T15 (stop 1R, target 1.5R) | TRAIL (simple stop: 1R stop, trail 1R from 1.5R) | BE (stop to entry at +0.5R, trail from 1.5R).
Exits help every signal (TRAIL / BE best), but every signal is still negative in the B half (17 Nov-4 Dec):
ALL-AGREE TRAIL A +0.048% B -0.178% | FLOW+MOVE TRAIL A +0.002% B -0.062% (2,865 trades) | VOL-BURST BE A +0.018% B -0.143% | BOOK TRAIL A -0.070% B -0.085% |
WITH-MKT (stock up >0.5% from open, breadth >60 and rising >5 pts in 15 min; mirror for sells) TRAIL A +0.222% B -0.112% (3,754 trades; A = mostly Oct rising market).
Gross (before cost) FLOW+MOVE TRAIL = A +0.15% / B +0.09% -> at futures-level cost (~0.05%) it would be positive in BOTH halves: lead for the low-cost test.

## 5 Dec 20:00 - "STRONG AGAINST THE MARKET" (FORTIS-type) STUDY [TICK 21 days; owner 19:49: find stocks moving against the market with supporting factors, use the normal (simple) stop]
Candidate (09:30-11:00, first time per stock): market against = breadth <45% AND Nifty below open (buy; mirror for sell), stock >1% from open our way AND above VWAP (below for sell).
Factors: SECTOR (own sector avg >0.3% our way), FLOW (15-min buy>sell volume), BOOK (all buyers > sellers in the book by 10%, Zerodha days only). Exit: simple stop 1%, trail 1R from 1.5R, sq-off 15:15. Cost 0.15%.
FORTIS 3 Dec is caught at 09:40 with all four factors -> +1.73% with the simple stop.
| setup | 22 Oct-12 Nov (n, avg) | 17 Nov-4 Dec (n, avg) | Rs/trade at 1,000 risk |
| RS only | 602, +0.158% | 592, -0.069% | +45 |
| RS+SECTOR | 137, +0.227% | 134, -0.130% | +50 |
| RS+SECTOR+FLOW | 112, +0.252% | 111, -0.114% | +70 |
| RS+BOOK (Zerodha days only) | - | 263, +0.077% (17-25 Nov +0.051 / 26 Nov-4 Dec +0.092) | +77 |
| RS+SECTOR+FLOW+BOOK | - | 32, +0.100% (16 +0.266 / 16 -0.066) | +100 |
Best lead = RS+BOOK: positive in both sub-periods, but only 4 of 11 days positive (25 Nov + 30 Nov carry it); ~1.3 standard errors -> NOT proven.
Decision: run RS+BOOK and RS+SECTOR+FLOW+BOOK as SHADOWS every live day (0v: >=100 live trades) next to the live rules; no live change.

## 6 Dec 00:4x - BACKUP + Copilot plan adopted
Research scripts of 2-6 Dec re-created in tools/research/dec2026 (cloud workspace was reset; results are in PROGRESS 5 Dec + REVIEWS R-001). Git tag backup-2026-12-06.
Owner: 'obey Copilot' -> work order from R-001 review: 1 cost distribution, 2 winners/losers + events, 3 best 1-3 ranking, 4 mixed exits.

## 6 Dec 00:45-01:35 - Copilot research loop (owner: keep working with Copilot until its daily limit; store everything)
- R-002 cost: all-in 0.195%/trade = 0.14R (PROJECT FACT); paper engine costs realistic. x1.5 sizing anomaly (11 trades) = hypothesis only.
- R-003: big moves predictable in SIZE (AUC 0.80 OOS), not direction; FOLLOWING the first-15-min direction on volatile stocks loses -0.48%/trade (t=-4.6) = our live entry logic.
- R-004 OPPORTUNITY ENGINE: at 09:15 the engine's top-10 holds 16-22% of the day's top-5 movers (random 2.7%, live picks 10.5-13%), 4/4 walk-forward years. Copilot: "major breakthrough".
- Next (Copilot): R-005 entry styles on the engine list (R after 0.14R cost, year by year) + R-005B events (results/announcements/rvol/gap).
- Stored: REVIEWS.md (all packets + Copilot reviews), tools/research/dec2026 (scripts), laptop D:\intraday\intraday-insight\research-data (feature tables 2022-26, spreads, fills).
- No live rule changed (entry frozen 0x).

## 6 Dec 01:35-02:50 - Copilot loop R-005..R-016 (summary; full packets + reviews in REVIEWS.md)
- CANDIDATE ALPHA #1 = VALIDATED CANDIDATE (Copilot R-007): results event known before 09:15 (board meeting for results today/since last close, or results announcement overnight)
  + 09:15 Opportunity Engine rank <= 20 + first break of the 09:15-09:30 range (09:30-13:00, either side), stop 0.5 x ATR20, trail 1R after +1.5R, out 15:15.
  Backtest 2023-26 (walk-forward engine, minute data, cost 0.195%): 1,386 trades, +0.16R/trade, t 4.6, positive every year (2023 +0.13 .. 2026 +0.17), bull/bear/sideways all positive,
  33/45 months positive, max drawdown -15R, worst day -6.4R; ~Rs55k/yr at Rs1,000 per R. Edge = interaction (event alone -0.02R, engine alone -0.01R). Risks: fat tail (top 5% of trades carry it),
  results-season only (~50% of days have candidates), auto/infra sectors negative. Capacity fine to ~Rs10 lakh/trade.
- PROVEN FALSE (pre-registered where marked): follow first 15 min (t -6.8), fade, VWAP pullback, 09:30 direction models, 09:30-engine breakouts (pre-reg), intraday announcements (pre-reg),
  global -> sector after the open, pre-open imbalance picks. ON HOLD: block/bulk deals (history missing, confounded with 'day after a big move').
- Copilot: project now in VALIDATION mode - no new alpha research, no tuning, until Alpha #1 runs in shadow. Promotion needs ~270 live shadow trades (interim 100), kill bands K1-K7, W1-W6.
- BUILT (cloud, tools/alpha1, paper only): events.mjs (NSE board meetings + announcements -> events-DAY.json, alert on failure), frozen engine JSON + JS evaluator (V1 pass, diff 0),
  JS features (V2 pass), classifier = research (Tier 1 1,641/1,641), shadow-core + shadow-live (separate process reading the tick file; live engine untouched), replay.mjs, check-config.mjs.
- FOUND: the old NSE board-meeting/results fetch has FAILED every day since 16 Nov (timeouts) - events.mjs uses the working news-live method.
- WAITING FOR THE OWNER: OK to install tools/alpha1 on the laptop + scheduled tasks (08:35/09:05 events, 09:08 config check, 09:10 shadow, 15:45 replay). Then V5 + V6 certification day, then counting.

## 7 Dec - V0 day + SIMPLE-EXIT comparison (owner 13:38) [TICK]
V0 live paper 7 Dec: +873 (10 trades: KPITTECH +1564, TATAELXSI +965, RBLBANK +824, PETRONET +145, TATATECH -284, SHREECEM -420, GAIL -450, MANAPPURAM -459, WOCKPHARMA -466/-546).
With market at entry 6 trades +2,144; against 4 trades -1,271. Login problem 08:50 (token from 4 Dec) fixed by owner 08:56 (old kite-login window blocking port 5005).
SIMPLE vs LIVE exits, same 63 live trades on 10 tick days (12 Nov-7 Dec), exit-shadow.mjs replay: LIVE -1,914 | SIMPLE +8,342 (11-19 alone +6,166) | half 1: live -1,625 simple +9,442 |
 half 2: live -289 simple -1,100 | today live +873 simple -1,903. Losing-trade sum: live -19,371, simple -28,052 (live cuts losers at ~-0.5R; simple takes the full -1.1R).
Where each wins: LIVE better on trades that never get going (stall/smart/fast-drop cut them at ~-0.45R instead of -1.1R: GAIL, WOCKPHARMA x2, SIGNATURE x2, ENRIN, APLAPOLLO, SOBHA);
 SIMPLE better on runners that live closes early through P8 (+0.8R lock) or profit-tightening (POLYCAB 215 vs 3476, VOLTAS -267 vs 1410, ENRIN -570 vs 1873, FORTIS 332 vs 2030, PHOENIXLTD 865 vs 2902).
COMBINED idea (live loss-protection + simple profit-running = live engine with P8 off, no warning-tightening once in profit, trail from 1.5R):
 per-trade approximation: total +8,020, half 1 +5,679, half 2 +2,341 (positive in BOTH halves, the only one), losing-trade sum -20,620, losing days 5/10 (same).
 Pre-registered pass mark (beats both on total AND losing trades in both halves): NOT met (total a little below simple, losing trades a little worse than live) - approximation only;
 exact test = engine replay with options protectAt off + warnLossOnly + noProfitTight + trailStart 1.5 on the same entries (needs forcePicks replay) - next. Live exits unchanged (owner decides).
EXACT ENGINE REPLAY (7 Dec 16:1x) [TICK] - live engine 2bebbec9 + replay-only options (forcePicks/warnLossOnly/noProfitTight/trailStart; tools/research/dec2026/sip-engine-rp.mjs + rp-exit-variants.mjs), same 09:20 picks, 10 tick days:
 REF (live rules) +402 (h1 -273 / h2 +675, 5 losing days, losing-trade sum -17,055) | SIMPLE (BT15) +9,016 (+10,205 / -1,189, 6 losing days, -21,204) |
 COMBINED (protectAt off + no profit-tightening + warning-tightening only while in loss + trail from 1.5R) +9,327 (+7,115 / +2,212, 4 losing days, -17,978) | COMB_W (warning also when in profit before 1R) +8,309.
 COMB vs REF per day mean +892, ~2.2 SE; worst day vs REF -891 (7 Dec). Not promoted: COMB vs SIMPLE = noise, 57 trades, removes P8 (owner's rule) -> owner decides; COMB kept as daily shadow.
 REF != live: 7 Dec WOCKPHARMA re-entry (-466) not reproduced (REF +1,339 vs live +873) -> to find; days before 3 Dec differ by design (re-entry rule added 3 Dec).

## 7 Dec - V0.1 BUILT (separate app, Copilot governs; owner 14:36/15:06/15:09) - V0 UNTOUCHED
Folder v01/ (repo) = D:\intraday\intraday-insight\v01 (laptop): GOVERNANCE.md, start-v01.bat (owner/Claude double-clicks once, window stays open), app\run-v01.mjs (day supervisor:
08:35 events + config check, 09:05 retry, 09:10 alpha1 shadow-live + exit shadow live, 15:40 alpha1 replay + exit-shadow replay), app\alpha1\ (frozen model, md5 b177320c; only path wiring changed:
reads V0 data READ ONLY via V0_DIR=D:\intraday\live-feed, writes only v01\app\data + logs; MANIFEST md5s regenerated), app\exit-shadow.mjs (same, reads V0 sip-state + ticks).
The 13:46 plan to edit V0's auto-feed.bat is CANCELLED (owner 14:36: V0 untouched). Tested here: exit-shadow replay 7 Dec reproduces +873 / -1,903; config check wiring OK.
8 Dec = V6 certification day (not counted). Then R-017 Shadow Candidate Launch Report to Copilot.
7 Dec 22:42 V0.1 STARTED on the laptop (start-v01.bat double-clicked; supervisor pid 26360, window 'V0.1 (Copilot)'). First run on the laptop: alpha1 replay 7 Dec OK
 (23 history days, events MISSING for 7 Dec = expected, 0 trades), exit-shadow replay OK. Stop = close the window. 8 Dec = V6 certification day.
7 Dec 23:03 (owner): V0 chat's 08:20 V0.1 morning check turned off; V0.1 removed from the V0 feed-check chain and daily review. V0.1 checks run only from the V0.1 chat (its 08:45 check + 16:15 review/R-017 are scheduled there).

## 7 Dec 23:3x - V0 RECORDERS REPORT, ALL DAYS SO FAR (owner 23:25) [TICK, record-only virtual trades]
LATE-MOVE recorder (late-shadow, stocks spiking after 09:20, every spike traded virtually with our exits): 20 days, 2,930 virtual trades, -7,10,197, win 38%, avg -0.24R,
 losing EVERY day (best -9,581 7 Dec, worst -82,474 9 Nov). Spikes passing our entry signs (rule_ok yes): 814 trades -2,24,804, win 36% - no better than the rest.
PRE-OPEN recorder (preopen-shadow, top 10 by pre-open buy/sell imbalance entered at 09:15): 19 days, 190 trades, -50,207, win 37%, 14 of 19 days losing (best +4,354 3 Dec, worst -9,759 26 Oct);
 gap agrees with the book: 133 trades -31,783 (38%), disagrees 57 trades -18,424 (35%).
BREADTH at entry (live trades, 15 days with the field, 87 trades): with the market 55 trades -964 (win 47%); against 32 trades -2,475 (38%);
 STRONGLY against (BUY with <=40% up / SELL with >=60% up) 12 trades -6,502 (win 17%). 7 Dec: all 10 trades had breadth 44-66%; the 3 SELLs into 60-64% up breadth lost/flat.
Plain reading: late spikes and the pre-open book, traded as they are, lose money; breadth is the one recorder whose data separates good from bad trades (strongly-against).

## 8 Dec (Tue) - V0 day [TICK]
Live paper: -3,393 (8 trades, all closed by 09:50): BEML S -1098 (fast drop->stop), ADANIPOWER B -696 and -606 (bought after a -5.5% gap, 2 stops), TENNIND B -566, TECHM S -452 (stall),
 JYOTICNC B -288 (smart tightening), SRF B +157 (P8), BANKINDIA B +156 (trail). Breadth at entry 66-71% (strong up market): 6 buys with it -1,843; 2 sells strongly against -1,550.
 Re-entry rule blocked a 2nd BEML sell (against Nifty + breadth 68.5%). Feed fine all day (login 07:35, connected 09:00, watchdog OK). Week: Mon +873, Tue -3,393 = -2,520.
EXIT SHADOW (same picks, engine replay; REF = live exactly today): LIVE -3,393 | SIMPLE -4,757 | COMBINED -3,362.
EXIT SHADOW RUNNING (11 tick days 12 Nov-8 Dec): LIVE(REF) -2,991 | SIMPLE +4,259 | COMBINED +5,965.
RECORDERS today: LATE-MOVE 148 virtual trades +1,801 (47% won; first positive day; rule_ok yes 42 trades +4,991) | PRE-OPEN 10 trades -4,808 (40%) | BREADTH see above.
RECORDERS RUNNING: LATE-MOVE 21 days 3,078 trades -7,08,396 | PRE-OPEN 20 days 200 trades -55,015 | BREADTH 95 live trades: with 61 -2,807, against 34 -4,025, strongly against 14 -8,052.
Open item: 7 Dec WOCKPHARMA re-entry not reproduced by the replay (today REF = live exactly).

## 8 Dec - V0.1 V6 CERTIFICATION DAY = FAIL (infrastructure, not model)
- 08:35 + 09:05 events.mjs FAILED: NSE API board meetings + announcements timed out every attempt (4 x 45 s). Config check correctly FAIL (model b177320c OK). 0 events -> Alpha #1 0 trades (live and replay).
- Engine ranked 395 stocks at 09:15:30 on time; top-20 saved; list empty. All processes exit 0; day complete 15:41; supervisor = 7 Dec 22:42 process (no restart, no duplicate).
- Exit shadow: 8 V0 trades, live file = replay file byte-identical (V0 live exits -3,393 vs simple stop -6,421; observation only).
- ROOT CAUSE: NSE API blocks the laptop's automated calls (board meetings since 16 Nov, announcements since 25 Nov: 148/148). V0 news-live fixed this 25 Nov with NSE archive RSS (Online_announcements.xml); V0.1 events.mjs copied only the API route. R-016 wrongly called it "the working method".
- V6 blockers: events source; no V0.1 dashboard; replay does not save top-20 (minor).
- R-017 written (REVIEWS.md) recommending: RSS 2nd route + V0 recorded announcements 3rd route, V-events re-test on past days, minimal EOD dashboard, save replay top-20, repeat V6 Wed 9 Dec. NOT sent: Copilot app access expired (2 h idle) and the approval prompt timed out at 16:2x. No code changed - fixes wait for Copilot's approval (governance).
- 8 Dec 22:28 R-017 SENT to Copilot (Copilot app, governance chat). 22:30 Copilot: ACCEPT WITH CHANGES - fixes (a)-(e) APPROVED (RSS fallback, recorded-announcements fallback, historical verification, dashboard, replay top-20); passed V1-V4 carry forward; re-certify only Events, Dashboard, V5, V6; NEW V5.1 = on zero-trade days compare live vs replay top-20 + event list + candidate list; Tier 1 on a fallback route ONLY if historical verification = research Tier 1 (else wait); Risk #1 (events) = CRITICAL. Next packet R-017A (6 items, concise). Status stays Validated Candidate.
- 8 Dec 23:0x V0.1 R-017 FIXES INSTALLED on the laptop (outside market hours; approved by Copilot 22:30): events.mjs (md5 0278ca78) now also runs a RECORD-ONLY fallback every day
  (new rss-events.mjs bcfa4790: NSE archive RSS + V0's recorded NSE-ANN news-live files, read only; board-meeting dates from 'Board Meeting Intimation' text; symbol from PDF name or
  kite-instruments name) -> data\events-fallback-DAY.json, NEVER used by the shadow (Copilot rule (c)); replay.mjs (e6193279) saves data\alpha1-replay-list-DAY.json (V5.1);
  new dashboard.mjs builds data\dashboard-DAY.html/.json at the end of the 15:40 exit-shadow replay (exit-shadow.mjs calls it) with V6 PASS/FAIL per criterion; MANIFEST updated
  (model b177320c, logic unchanged); v-fallback-test.mjs = the verification script. Backups: *-before-r017.* next to each file. UNDO = copy each *-before-r017 file back.
  Tested here: events.mjs offline end to end (API fails -> FAILED + fallback file 8 Dec: tier1 20, tier2 52 from 5,856 recorded items); dashboard on the real 8 Dec files
  (V6 FAIL: events, V5.1 n/a); laptop md5s = MANIFEST. No supervisor restart needed (each step is a fresh process).
- HISTORICAL VERIFICATION (Copilot (c)) = NOT PASSED: research Tier 1 2023-26 vs announcements-only route = 61.0/60.4/57.5/49.7% kept, 0 extra; the loss is mostly
  'board meeting today' (calendar). The intimation-based calendar cannot be checked against the research: research announcements hold only the subject line (no meeting date),
  research board data ends 9 Nov, V0's RSS recordings start 26 Nov (no overlap). RSS polls reach back only to ~07:00, V0's recorder stops 15:40 -> overnight hole.
  -> Tier 1 keeps WAITING (record only); 9 Dec V6 will fail on events again unless the NSE API answers. Next: forward comparison (fallback vs API on any day the API works) and
  a source for the NSE board-meeting calendar that the laptop can reach; both go to Copilot in R-017A.

## 9 Dec (Wed) - V0 day [TICK]
Live paper: +8,626 (7 trades, last closed 13:44): SWIGGY B +5,758 (+5.8R trail), COHANCE S +2,284 (+1.5R), HSCL S +1,561 (+1.0R), UPL S +736, NAVINFLUOR B -355, LT B -404, GODREJPROP S -954.
 Breadth at entry 57-62% (mildly up): with the market 3 trades +4,999; mildly against 4 trades +3,627; strongly against (GODREJPROP, 61.6% up) -954. Re-entry rule blocked a 2nd GODREJPROP sell.
 Feed fine all day (login 08:36, connected 09:00). Week: +873, -3,393, +8,626 = +6,106. Streak: 1 day without a losing day.
EXIT SHADOW (REF = live exactly): LIVE +8,626 | SIMPLE +8,101 | COMBINED +6,335 (live's P8/trail kept more on COHANCE +2,284 vs +841 and HSCL +1,561 vs +748).
EXIT SHADOW RUNNING (12 tick days 12 Nov-9 Dec): LIVE(REF) +5,635 | SIMPLE +12,360 | COMBINED +12,300.
RECORDERS today: LATE-MOVE 152 trades -16,666 (49% won; rule_ok yes 43 trades +4,402) | PRE-OPEN 10 trades -1,225 (20%).
RECORDERS RUNNING: LATE-MOVE 22 days 3,230 trades -7,25,062 | PRE-OPEN 21 days 210 trades -56,240 | BREADTH 102 live trades: with 64 +2,192, against 38 -398, strongly against 15 -9,006.

## 9 Dec - V0.1: SUPERVISOR DOWN ALL DAY (no events, no shadows, V6 not run) -> auto-start task installed; R-017A sent
- No v01-2026-12-09.log until 19:51: the supervisor (started 7 Dec 22:42 from start-v01.bat in a console window) had stopped after the 8 Dec run; cause unknown
  (window closed / process ended). Night-Shutdown did NOT fire (done-v01 marker never written). Laptop locked from ~10:50, so no restart during the day.
- FIX (after hours): run-v01.mjs single-instance heartbeat guard (logs\supervisor.alive, 120 s; md5 739d3552; backup run-v01-before-guard.mjs f26c21fb) +
  Windows task "V0.1-Supervisor" (install-v01-task.bat, double-clicked 19:51 via File Explorer): DAILY 08:15, every 15 min for 8 h, hidden (run-v01-hidden.vbs)
  -> V0.1 starts each morning by itself and is restarted within 15 min if it stops. UNDO: uninstall-v01-task.bat + copy run-v01-before-guard.mjs back. Running again 19:51.
- R-017A sent 19:52 (Level 1 + daily). Copilot 19:53: ACCEPT; NO fixed-N rule - equivalence rule (fallback Tier 1 = research Tier 1, candidate + event equivalence);
  V-events-2 comparison report required before fallback may feed Tier 1; V6 cannot pass without verified events; priorities 1 event-source equivalence, 2 V6, 3 Shadow Candidate;
  Risk #12 Operational Drift = demonstrated; next report R-017B only on equivalence verified/rejected, new blocker, or V6 rerun.
- Communication protocol (owner 9 Dec 08:34) recorded in CLAUDE.md + v01/GOVERNANCE.md.

## 9 Dec night - 10 Dec - V0.1: V-events-2 DONE (event-source equivalence, historical), night RSS recorder + task fix v2
- V-events-2 (v01/app/alpha1/v-events-2.mjs, report v01/app/data/v-events-2-report.md/.csv): research route (news-compact: API announcements + board) vs fallback route
  re-created from NSE's own raw board records ('Board Meeting Intimation' text = the RSS item text, date + purpose parsed) + the same announcements, 951 days 2023-01..2026-11-06.
  Liquid-candidate equivalence (stocks Alpha #1 can pick): F2 full overnight coverage + NSE name map (v01/app/alpha1/nse-names.json, 2,519 names):
  2026 identical on 92% of days (11 missing + 8 extra of 14,257 candidate-days), 2025 81% (104+39 of 17,025); Tier 1 kept 96.7% / 94.5% (all stocks).
  F3 current coverage (nothing 15:40-07:00): ~35% kept, 0-4% days identical -> NOT equivalent. F4 laptop off 00:00-07:00: 2026 73% / 2025 66% identical days.
  2023-24 not equivalent (results meetings were not XBRL intimations then). RSS window ~200 items; polls show max 194 new items -> 10-min polling has no burst loss.
- Built + deployed 9 Dec ~21:4x (record only): rss-night.mjs (one RSS poll -> data\rss-night-DATE.jsonl), rss-events.mjs reads night files + nse-names.json
  (md5 bcba27ee; backups rss-events-before-night.mjs, MANIFEST-before-night.json); install-v01-rss.bat NOT run (Amit stopped Claude's screen use 9 Dec ~21:50).
- 10 Dec: laptop was OFF at 08:15 (switched off ~22:00 9 Dec; Night-Shutdown never ran) -> the DAILY task did not start V0.1 (missed start not caught up).
  Amit double-clicked run-v01-hidden ~09:35; supervisor 09:35:46; events API FAILED again (timeouts); fallback RECORD ONLY: tier1 31, tier2 47 (rss 269 + recorded 6,832);
  alpha1 ranked 396 at 09:15:30, list none (no events); exit shadow 5 trades OUR EXITS -2,614 vs SIMPLE -4,416.
- FIX v2 deployed 15:3x (needs Amit's double-click of v01\install-v01-tasks-v2.bat): tasks from XML with LOGON trigger + StartWhenAvailable:
  V0.1-Supervisor (logon + 08:15 every 15 min 8 h) and V0.1-RSS-Night (logon + 15:30 every 10 min to 09:00, first install). Undo: uninstall-v01-task.bat + uninstall-v01-rss.bat.

## 10 Dec (Thu) - V0 day [TICK]
Live paper: -2,614 (5 trades, all SELLs, last closed 10:10): ZYDUSLIFE S -967, PWL S -832, ZYDUSLIFE S re-entry -503, ENGINERSIN S -465, PTCIL S +153 (P8 then trail).
 Trap filter (0.2%) blocked BANDHANBNK + OLAELEC buys (Nifty +0.21% by 09:20). Breadth at entry: 3 sells STRONGLY against (64-66% up) -1,646; ENGINERSIN mildly against -465; re-entry with market (36% up) -503.
 Feed fine all day (login 08:05, connected 09:00). Week: +873, -3,393, +8,626, -2,614 = +3,492 (2 losing days). Streak: 0.
EXIT SHADOW (REF = live exactly): LIVE -2,614 | SIMPLE -3,258 | COMBINED -3,134 (PTCIL: live P8 kept +153; simple/combined gave it back to -827/-367).
EXIT SHADOW RUNNING (13 tick days 12 Nov-10 Dec): LIVE(REF) +3,021 | SIMPLE +9,102 | COMBINED +9,166.
RECORDERS today: LATE-MOVE 132 trades -35,167 (37% won; rule_ok yes 45 trades -11,109) | PRE-OPEN 10 trades -2,482 (50%).
RECORDERS RUNNING: LATE-MOVE 23 days 3,362 trades -7,60,229 | PRE-OPEN 22 days 220 trades -58,722 | BREADTH 107 live trades: with 65 +1,689, against 42 -2,509, strongly against 18 -10,652.
- 10 Dec 16:15 review: supervisor 09:35-15:41 (Amit's start), replay + dashboard ran. V6 checks: all PASS except events (API failed). FIRST V5.1 PASS: live and replay
  top-20 identical in order (SAMMAANCAP, SWIGGY, OLAELEC ...), candidates identical (none). Fallback (record only): Tier1 31, Tier2 47, 1 would-be candidate (PWL T2).
  R-017B written (v01/app/data/r017b-draft.txt: V-events-2 result + V6 rerun + blocker; decision asked: is 92% identical days / 0.13% candidate-days negligible;
  night coverage vs laptop off) - NOT YET SENT: needs the Copilot app (Amit's go + click). install-v01-tasks-v2.bat still waiting for Amit's double-click.
- 10 Dec 20:19-20:3x V0.1 (Amit at the laptop, gave access): install-v01-tasks-v2 FAILED for the logon part ('Access is denied' - logon trigger needs admin); found the old
  supervisor task had 'No Start On Batteries' (another reason starts were missed). v3 installed 20:20 (no admin): V0.1-Supervisor + V0.1-RSS-Night from XML (daily +
  StartWhenAvailable catch-up + run on battery) + logon start via %APPDATA%\...\Startup\V0.1-start.vbs. RSS night recorder first poll 20:20:35: 1,152 items (window deeper than ~200).
  R-017B sent 20:21. Copilot 20:22: EQUIVALENCE ACCEPTED (condition: night recorder operational); 73% laptop-off mode REJECTED - overnight coverage REQUIRED;
  V6 = overnight coverage verified + one good certification day -> Shadow Candidate; next R-017C.
  Installed 20:3x: events.mjs (ffabd1c5) writes events-DAY.json with status FALLBACK (backup lists) when the API fails AND rss-night-DAY.log shows a poll before 01:00
  (polled across midnight); otherwise FAILED as before. check-config + dashboard accept FALLBACK. Backups *-before-fallback-use.*. Tested offline both cases (8 Dec data: FALLBACK T1 26 / T2 57).
  OPEN: overnight coverage conflicts with the owner's night-shutdown rest rule -> owner decision asked (V0.1 marker not written meanwhile, so no automatic shutdown).
- 10 Dec 20:3x: night coverage WITHOUT keeping the laptop on: one RSS poll (20:20) reached back to 00:03 the same day (1,152 items, ~20 h). events.mjs/rss-events.mjs
  (b3075484 / 704294f1, backup rss-events-before-overlap.mjs) now also accept coverage when this morning's RSS window reaches back to or before the night recorder's last
  item of the evening (window.overlap) -> the laptop may shut down at night (owner's rest rule kept) and the night is still complete; if the windows do not overlap the
  day stays FAILED. Tested offline: overlap -> FALLBACK, gap -> FAILED. V0.1 night marker allowed again.
- 10 Dec 21:25 R-017B-1 sent (Amit's request). Copilot: overlap method ACCEPTED, night shutdown OK, fail-closed approved; log source/coverage/overlap daily; V-events-3 once before
  V6 promotion. Installed 21:3x: fallback file keeps its classified items (rss-events 3165eb90) for V-events-3; dashboard logs Event Source / Coverage / Overlap; events 6a674545.
- 10 Dec 21:36 R-017B-2 to Copilot (Amit's request): Copilot ACCEPT; new direction = 3 tracks A Alpha #1 validation 60% / B discovery 25% / C infrastructure 15%; Track B must never
  touch Alpha #1. Task R-018 = Alpha Discovery Portfolio Plan (preparation only, no tests). Amit's idle rule accepted. Tomorrow: V6 pass -> Shadow Candidate stays priority 1.
- 10 Dec 21:43 R-018 Alpha Discovery Portfolio Plan sent (10 sources ranked). Copilot ACCEPT WITH CHANGES: S2 delivery shock first (then S1 block/bulk, S7 F&O), pass mark approved,
  add time-to-evidence; S2 Stage 1 mapping approved (no entries). Track C first step: one-day NSE archive test (sec_bhavdata_full) after 11 Dec close, outside the Alpha #1 window.

## 11 Dec 08:02-08:38 - Zerodha login failed "Invalid api_key" (V0)
Cause: Kite Connect app subscription (Rs 500 / 30 days, set up ~11 Nov) lapsed; .env / kite-login untouched since 11 Nov. Amit renewed it on developers.kite.trade and logged in on the laptop: token saved 08:37. Feed auto-starts 09:00.
To do (Amit 08:19): phone login for Zerodha via a Supabase function (see CLAUDE.md 11 Dec) - build tonight. Note: the subscription renews every 30 days -> next ~10 Jan; remind Amit a few days before.

## 11 Dec - V0 day (partial: laptop link down 10:15 onward)
- Feed OK at 09:17 (515/515, watchdog OK). Picks: JSWENERGY S, KOTAKBANK B, SAIL B, PATANJALI B, GLAND S, CHENNPETRO B, SWIGGY B, KEC B, AUBANK B, PFC S. Breadth ~65% (up market).
- At 09:45: KEC +319 (trail, with market), SWIGGY -842 (fast drop -> stop, with market); open PATANJALI B 395.78, GLAND S 3364.03 (against market), KOTAKBANK B 510.15.
- Laptop bridge NOT connected from 10:15 to 16:00 (checked every 30 min, owner told hourly). Final day result + exit shadow + recorders pending until the link returns (retries tonight, else 12 Dec weekly review). Night marker not written (no link).
- 11 Dec V0.1 (Level 1): supervisor auto-started 07:59 (task fix OK); NSE API FAILED again; fallback NOT used (coverage FAIL) -> V6 not certified. FINDING: NSE archive RSS
  holds only TODAY's items (restarts at midnight) -> the R-017B-1 overlap test can never pass (my 10 Dec claim was wrong). Lost: 10 Dec 22:00-24:00 items (laptop off).
  FIX built (repo, deploy to laptop before 23:50 when the link is back): rss-night.mjs late poll at 23:59 + writes night\done-v01-DAY after it; events.mjs coverage =
  'late poll ok at 23:59' on every calendar night prevDay..yesterday (weekends included), else FAILED. Weekend nights off -> Mondays fail closed.
  V-EVENTS-3 PASSED: research classifier = production classify.mjs = live fallback file on 11 Dec items (T1 43 = 43, T2 109 = 109, 0 differences;
  scripts tools/alpha1/v-events-3-*.{mjs,py}, result v01/v-events-3-result-2026-12-11.txt). Laptop link down from ~16:15 -> R-017C (drafted) waits for the link.

## 12 Dec (Sat) - WEEKLY REVIEW (V0) - laptop link still DOWN (since 11 Dec 10:15)
- Week 7-11 Dec: 7 Dec +873, 8 Dec -3,393, 9 Dec +8,626, 10 Dec -2,614, 11 Dec unknown (09:45: KEC +319, SWIGGY -842, 3 open). Known 4 days +3,492; 2 losing days. Streak 0.
- EXIT SHADOW SCOREBOARD (13 tick days 12 Nov-10 Dec, 79 live trades; 11 Dec pending):
  LIVE(REF) +3,021 | 7 losing days | worst -3,393 | halves -711 / +3,732 | losing-trade sum -25,241 (46 losers)
  SIMPLE    +9,102 | 8 losing days | worst -4,757 | halves +10,730 / -1,628 | losing-trade sum -30,868 (39 losers)
  COMBINED  +9,166 | 6 losing days | worst -3,362 | halves +8,350 / +816 | losing-trade sum -26,883 (50 losers)
  vs LIVE per day: SIMPLE +468 (SE 621, t 0.75); COMBINED +473 (SE 408, t 1.16).
  PROMOTION BAR: >=50 trades OK; >2 SE NO (both); better in both halves NO (both win half 1, lose half 2: COMB +9,061 / -2,916, SIMPLE +11,441 / -5,360); extra losing days: SIMPLE +1, COMB -1. -> NO change; keep collecting. Pattern: the gain comes from letting winners run to 15:15 (19 Nov, 26 Nov, 1 Dec); live P8/trail wins on reversal days (7 Dec, 9 Dec).
- LOSERS this week (diagnosis): 8 Dec 6 of 8 hit the range stop (BEML, TENNIND, ADANIPOWER x2, TECHM) - market against the picks; 10 Dec 4 sells stopped in a mixed market. Breadth recorder: trades strongly against breadth 18 trades -10,652 (running) = the main loss source; with breadth +1,689. Entry rules frozen (0x) - reported only.
- 12 Dec 13:4x V0.1: laptop back (off Fri ~09:50 -> no 11 Dec replay). Installed the 23:59 late-poll fix (events.mjs c5a7aabe, rss-night; backups *-before-latepoll.mjs).
  R-017C sent 13:41 -> Copilot ACCEPT: late-poll rule approved, weekend nights REQUIRED (policy b), V-events-3 PASS CLOSED; next packet only on V6 pass / blocker / coverage fail.
  rss-night now writes done-v01 only when tomorrow is a trading day -> laptop stays on Fri+Sat nights and holiday eves (owner told). 11 Dec: events FAILED, list none,
  0 trades; exit shadow KEC simple stop -1,086. Mon 14 Dec fails closed (no Fri 11 Dec 23:59 poll); first possible V6 day Tue 15 Dec.

## 12 Dec 14:00 - laptop link BACK; 11 Dec explained; PHONE LOGIN built + laptop part installed (V0)
- 11 Dec: the LAPTOP ITSELF stopped at ~09:50:30 (every file - feed log, watchdog, ticks, state - last written 09:50; watchdog's last line 09:50 OK),
  i.e. it slept / lost power / shut down; the link was down because the laptop was off, not the app. Feed, paper engine and recorders stopped with it.
  Live trades: KEC +319 (trail), SWIGGY -842 (fast drop -> stop). PATANJALI B, GLAND S, KOTAKBANK B were open and NEVER closed by the engine.
  Value at 09:50 (last price): PATANJALI -99, GLAND +360, KOTAKBANK -19 -> day at 09:50 about -281 (incomplete). 11 Dec = OUTAGE DAY:
  not counted in exit shadow (ticks stop at 09:50) and it would restart any live-ready count (criterion 4). Pre-open recorder 11 Dec: 10 trades, -5,377.
  Late-move recorder: none (starts 10:15). Rule 0r: pull 11 Dec Zerodha 1-min candles (kite-day.mjs 2026-12-11) at the next shell link.
  Week 7-11 Dec: +873, -3,393, +8,626, -2,614, ~-281 (partial) = about +3,211.
- PHONE LOGIN (owner 11 Dec 08:19/08:38): repo: supabase/functions/kite-auth (Kite redirect -> swaps request_token with KITE_API_SECRET from Supabase
  secrets -> token stored encrypted in new table kite_session, migration 20261212090000), feed-gateway action 'kite_token', feed.mjs uses the phone
  login when no laptop login for today (writes data\kite-token.json, source 'phone'), kite-login.mjs also picks it up from the app (so the .bat still works
  after the redirect URL changes). Tests: new test-kite-phone.mjs 4/4, test-kite-only 4/4, test-kite 11/11.
  LAPTOP INSTALL 12 Dec ~14:03 (Saturday, outside market hours): feed.mjs def6369e -> b8188038 (41,221 b), kite-ticks.mjs 887352ea -> e87ec9c8,
  kite-login.mjs 77b50a10 -> 3e2c27ee, + test-kite-phone.mjs. Backups *-before-phone.mjs. UNDO = copy the three *-before-phone.mjs back.
  Harmless until the server part is live (gateway answers 'Unknown action' -> feed keeps waiting for a laptop login exactly as before).
  STILL NEEDED (Amit, one time): deploy kite-auth + migration + gateway (Lovable), add Supabase secrets KITE_API_KEY + KITE_API_SECRET,
  set the Kite app Redirect URL to https://emxhhxvtbjsjtjacbike.supabase.co/functions/v1/kite-auth ; daily login link = same URL + ?start=1.
- 12 Dec 14:1x Amit's V0.1 FINAL OPERATING DIRECTIVE recorded (v01/DIRECTIVE.md, CLAUDE.md, GOVERNANCE). Track B started at once (Alpha #1 waits for Tue 15 Dec):
  S2 delivery shock, S3 results day+1, S5 ex-dates mapped (pre-registered before results, same Copilot pass mark) - ALL FAIL Stage 1. S2 lift 1.40x; S5 1.19x;
  S3 near miss: lift 3.16x, +8.15 pp new top-mover capture, years 2.67-3.56x, but 2 of 10 confound cells < 1.5x (after a >=5% move 1.21x, engine top-20 1.45x).
  S1 block/bulk still data-blocked (history only via the blocked NSE API; history-news\block and \bulk empty). Hypotheses ~110. Report R-019 to Copilot.
- 12 Dec 14:4x R-019 Copilot: S2/S5 CLOSED, S3 WATCH LIST (one follow-up), V0.1-Data night task APPROVED, S10 in parallel, allocation A50/B35/C15, OPPORTUNITY INVENTORY required.
  Round 2 (pre-registered d1b0330): S10 sector wave FAIL (lift 1.48x), S3b quiet-results-day+1 FAIL (2.87x, srk<=20 1.42x). Inventory created (v01/discovery/OPPORTUNITY-INVENTORY.md, 23 families).
- 12 Dec 15:50 Track C: V0.1-Data Windows task INSTALLED (install-v01-data.bat via File Explorer; undo uninstall-v01-data.bat). Daily 16:00 every 30 min to 23:45, never
  08:00-15:45 on weekdays; writes only v01\discovery\data. NSE F&O bhavcopy archive WORKS from the laptop (10/11 Dec files, 40,414 rows, OI + change in OI) -> 2022-26
  download running (~120 days per run). S7 pre-registered (S7-STAGE1-SPEC.md) before the data finished.
- 12 Dec 15:54 R-020 -> Copilot ACCEPT: S10 CLOSED, S3/S3b family CLOSED (observation kept), S7 + S6/S8 mapping continue, NEW R-021 Opportunity Engine Gap Analysis after S7.
- 12 Dec 16:0x R-021 Opportunity Engine Gap Analysis done (mapping only): top-20 misses 69.6% of top-5 movers; blind spots = UP moves (74% missed), quiet stocks
  (gap<0.5%: 84%), low liquidity (80%), late movers, results-day stocks ranked > 20 (3.25x); regime/VIX not blind spots. Sent to Copilot as R-021.
- 12 Dec 16:1x R-022 Engine Boundary Analysis: results-day rank band is decided by the opening gap (|gap| pct 98/91/60) and by whether results were already out
  pre-open; 'board meeting today, results during session' = 48% of rank>50 (89% of them land >50) -> the results blind spot is a timing limit (R-012 family), not
  independent. Inventory got the Independent? field.
- 12 Dec 16:07 R-022 -> Copilot ACCEPT, R-022 complete; Track B now = independent information sources; family type A-E classified before testing (inventory updated).
  Next Copilot contact only on R-023 (S7), V6 outcome or a blocker.

## 12 Dec 14:20-19:30 - OWNER SESSION (V0): exits review + fast-drop factors + market definition (TEST ONLY, nothing live changed)
- Exits 7-10 Dec: LIVE +3,958 | SIMPLE -676 | COMBINED +287. 13 days: LIVE +3,021 | SIMPLE +9,102 | COMB +9,166; avg loser live -549 / simple -791 / comb -538;
  avg winner 856 / 1,289 / 1,335; C beats live on 15 trades (+13,721), worse on 17 (-7,576). Owner walked through C rule by rule (rules 1-2 explained).
- FAST DROP (rule 2) fired 29 times on live days (Sharekhan 7, Zerodha 22). Factors in the SAME 60 s of the drop, 21 judgeable tick drops (9 real / 12 noise; real = went on to the original stop, noise = back to entry):
  Nifty 50 / Nifty 500 / breadth / sector index: each ~50/50; N50 and N500 agreed at all 22. All of N500+breadth+sector breadth against: 3 of 5 real; none against: 1 of 6 real.
  5-yr minute data (16,031 drops in picked-like stocks): ~68% real whatever the market did (no edge); sector breadth (our stocks in the industry) falling 20+ pts in the minute: 75.5% real (139).
  ORDER FLOW (ticks): volume >= 1.5x last 5 min -> 0 of 5 real (one-off seller, comes back); sellers/buyers ratio up >= 0.2 -> 4 of 6 real; low volume + ratio up -> 3 of 4 real;
  spread, aggressive trades: no edge; news: none before any drop; VIX: not in the tick file.
- Fast-drop trades vs market at entry (85 live trades): fast drops 26% with and 26% against market; strongly-against: 6 of 18 had fast drops, all 6 lost (-6,239).
- MARKET DEFINITION for entries (5 yrs, 7,526 rule-made entries; good = +1.5% before stop; base 55% 2022-24, 52% 2025-26):
  breadth level >50: 56.4/52.2 | 52.6/52.0; breadth rising since 09:15: 55.7/53.1 | 53.0/51.5; breadth (open + prev-close) both rising since 09:15: 56.4/52.5 | 53.3/51.9 (best, steady);
  Nifty 500 / Nifty 50 above open: FLIP in 2025-26 (worse with). Breadth moved 20+ pts our way: flips (overextended). Strongly against (<40/>60): worse in both periods.
  -> best market = BREADTH of our 494 stocks; best direction = breadth RISING since 09:15 (moderately). Edge small (1-4 points).
- PROPOSED (no live change; entry rules frozen 0x): exit shadows from Monday: C, C+breakeven at +1R, new rule 2 (vol>=1.5x hold / low vol+sellers up or sector crash exit now),
  exit-at-once + re-entry (owner idea). Entry candidate for owner's decision: no entry when breadth strongly against / falling since 09:15.
- Phone login built + laptop part installed 14:03 (see entry above). Scripts: tools/research/dec2026/fastdrop/.
- 12 Dec 20:3x (owner): breadth DIRECTION since 09:15 at the fast drop (rule 2) - NO EDGE. [TICK] 19 drops (25 Nov excluded, feed started 09:18): breadth moved against us since 09:15 -> 4 of 11 real; with us -> 4 of 8 real.
  [OLD DATA - hint] 16,031 drops 2022-26: against 68.4% / 67.9% real (build/check), with 67.5% / 68.8%, any size 5-20 pts the same (66.8-69.6%); prev-close breadth the same.
  -> market direction (level or since-09:15) does not help rule 2; useful for rule 2 so far only: volume / order-book signs + sector-breadth crash (shadow candidates).
- 12 Dec 20:5x EXIT SHADOW v2 (owner 20:14/20:23): replay variants added to tools/research/dec2026 (sip-engine-rp.mjs r2Signs / fastExitNow; rp-exit-variants.mjs):
  COMB_BE = C + breakeven at +1R; R2S = rule-2 signs (vol >= 1.5x hold / vol < 1x + sellers ratio +0.2 or sector breadth -20 pts in 60 s -> exit at once / else as now);
  FXNOW = exit at once on every fast drop (re-entry rule as normal). [TICK] 13 days, REF = live on all 13:
  LIVE +3,021 (7 losing days, worst -3,393) | SIMPLE +9,102 (8) | C +9,166 (6) | C+BE +10,629 (6, worst -3,014) | R2S +4,024 (7) | FXNOW +3,648 (7, no loss > 1,000).
  vs LIVE: C+BE +7,608 (t 1.36; half 1 +9,816 / half 2 -2,208) | R2S +1,003 (only changed 7-10 Dec) | FXNOW +627. None passes the promotion bar yet.
  From 14 Dec the daily review reports all of them (same script).
- 12 Dec 22:0x OWNER TEST "C+BE + factor exit at +0.8R" [TICK, 13 days]: 25 trades reached >= +0.9R and later broke back below +0.8R.
  Exit at the 0.8R break ALWAYS: -10,333 vs C+BE (better 12, worse 13; big misses POLYCAB -2,879, PHOENIXLTD -2,092, FORTIS -1,688).
  Only when a factor is against us (60 s): breadth falling -6,546 (21 exits) | Nifty500 falling -5,266 (19) | sector breadth falling -3,460 (15) | volume >= 1.5x -6,803 (18) |
  volume < 1x -10,714 (22) | sellers growing +0.2 -3,070 (4) | sellers > buyers -6,379 (9) | bids halved -9,585 (24); every 2/3-factor combination <= +450 (1 trade).
  -> no factor or combination picks the dips that keep falling; the dips mostly recover. The real leak: 4 trades with best 0.92-1.1R that ended at a loss (JSWENERGY, IPCALAB, BANKINDIA, PTCIL).
  Data: tools/research/dec2026/fastdrop/p8probe-13days.json; replay option p8Probe.
- 12 Dec 22:xx OWNER TEST "1R trail gap gives back too much" [TICK, 12 days 12 Nov-9 Dec; 10 Dec pending - laptop went offline ~22:10]: base C+BE, trail gap varied:
  LIVE +5,635 (6 losing days) | C+BE (1R gap) +13,403 (5) | 0.7R gap +15,684 (5, worst -2,870; vs live +10,049, t 2.07, both halves better) |
  0.5R gap +6,467 | 0.3R gap +3,774 | STEP (1R to +2R, 0.7R to +3R, then 0.5R) +14,841. Tighter than 0.7R cuts the big winners (SWIGGY 9 Dec: 5,550 at 0.7R vs 1,517 at 0.5R;
  POLYCAB 19 Nov: 3,484 vs 949). Best candidate so far = C + breakeven at +1R + trail 0.7R behind from +1.5R. Not yet promoted: 6 variants tried today -> stricter bar; 10 Dec to add; owner decides.
- 12 Dec 22:1x trail-gap test COMPLETE with 10 Dec (13 days, 79 live trades; 10 Dec: live -2,614, every C+BE gap -2,774):
  LIVE +3,021 (7 losing days) | C+BE 1R +10,629 (6) | 0.7R +12,910 (6, worst -2,870) | 0.5R +3,693 | 0.3R +1,000 | STEP +12,067.
  0.7R vs live: +9,889, t 2.0, half 1 (12 Nov-1 Dec) +10,485 / half 2 (3-10 Dec) -596 -> NOT better in both halves yet; keep as the leading shadow candidate.
- 12 Dec 23:xx (owner rule 22:45: Sharekhan tick days included) trail-gap test on 7 SHAREKHAN days (23 Oct-6 Nov; same picks, today's exit rules = REF; Sharekhan ticks have no total buy/sell):
  REF +5,394 (2 losing days) | C+BE 1R +11,819 | 0.7R +12,394 (worst -1,847) | 0.5R +10,159 | 0.3R +6,294 | STEP +13,410 (2 losing days).
  ALL 20 TICK DAYS: REF +8,415 (9 losing days, worst -3,393) | C+BE +22,448 | 0.7R +25,304 (9, worst -2,870; vs REF +16,889, t 2.73, halves +14,260 / +2,629) |
  STEP (1R gap to +2R, 0.7R to +3R, then 0.5R) +25,477 (8 losing days; vs REF +17,062, t 2.64, halves +15,084 / +1,978). Both pass the 0v bar on 20 days (>50 trades, >2 SE, both halves, no extra losing days).

## 12 Dec 23:4x - NEW LIVE EXIT INSTALLED (owner 23:23 "use what u suggested as live rule the new one and .7 rule as shadow") - live paper from Mon 14 Dec
- Exit now: loss-cutting unchanged; NO profit lock at +0.8R; warnings tighten only in loss; +1R -> stop to entry (+costs); from +1.5R stop 1R behind best, 0.7R from +2R, 0.5R from +3R; 15:15 square-off.
- Evidence [TICK] 20 days: +25,477 vs +8,415 (old exits), losing days 8 vs 9, worst day -2,870 vs -3,393, both halves better (t 2.64).
- Install: laptop D:\intraday\live-feed\sip-engine.mjs 2bebbec9 -> 439d4f03 (42,724 b); backup sip-engine-before-step.mjs (2bebbec9). Checked before install: the new engine's replay
  = the tested rule exactly (9 Dec 7,739 = 7,739; 19 Nov 7,635 = 7,635). Repo tools/live-feed/sip-engine.mjs now = live (old version in git history + sip-engine-before-step.mjs).
- UNDO: protectAt 0.8, beAt 0, warnLossOnly false, noProfitTight false, trailStart 1, trailSteps [] in SIP_RULES, or copy sip-engine-before-step.mjs back to sip-engine.mjs (outside market hours).
- Nightly exit shadows from 14 Dec (rp-exit-variants.mjs, checked on 9 Dec): LIVE 7,739 | OLD 8,626 | T07 (0.7R) 8,001 | SIMPLE 8,101 | rule-2 signs 8,975 | exit-at-once 7,091.
- 13 Dec 00:3x (owner 23:49 "combine stall + danger warning? make it profitable") [TICK, 20 days, base = new live exit 439d4f03]: LIVE (stall OR warning tighten) +25,477, 8 losing days, 6 losses > 1,000 |
  no stall +23,628 (t -2.35 vs live) | no warning +25,099 | neither +20,120 (23 losses > 1,000) | both required +24,706 | stall 5 min +23,489 | 15 min +24,715 | 20 min +24,078.
  -> current stall (10 min) + warning, each acting alone, is the best; no change. Owner also asked: use the warning to trade the REVERSE direction (entry idea - entries frozen 0x; earlier flip/all-day tests on tick days lost; not tested yet).
- 13 Dec 01:xx (owner 00:26 "if it goes below buying rate, any price, check the warning and exit") [TICK, 20 days, base = new live exit]: exit at once when the smart warning fires while the trade is below entry:
  +17,100 vs +25,477 live (-8,377; t -1.83; worse in both halves), losing days 10 vs 8, losing trades 89 vs 73, avg loss -427 vs -537, losses > 1,000: 6 vs 6; 53 warning exits.
  It cuts losers a bit smaller but also kills trades that recover into big winners (FSL 30 Oct -334 vs +2,787; SUNTV 26 Nov -406 vs +2,278; GODFRYPHLP -151 vs +1,340; VOLTAS -68 vs +1,273; TATAELXSI 7 Dec -214 vs +1,212). REJECTED.
  Owner: the case ABOVE the entry price is to be discussed later.
- 13 Dec 13:3x V0.1: F&O history COMPLETE (1,219/1,290 weekdays; 71 = holidays). fo-compact.mjs added to the V0.1-Data task (runs 16:00) -> S7 Stage 1 at 16:20.
  Route probe: WORKS - price-band changes (S6), MTO delivery, F&O ban, F&O participant OI/volume (FII/DII), index closes, PR zip; today-only - bulk/block, sec_list;
  NOT available - short selling (S8), ASM list. R-023 (status + routes + proposals S6, S11 participant positioning, bulk/block recorder) could not be delivered:
  Copilot app stuck on 'Sorting it out' (Amit's own question) and the laptop lock screen blocked input. Retry with S7 result (R-024) this evening.
- 13 Dec 13:46 R-023 -> Copilot ACCEPT: S7 -> S6 -> S11 (market-level) -> bulk/block recorder; S8 data-unavailable; new R-025 Information Source Map; A45/B40/C15.
- 13 Dec 14:0x V0.1 Track C: archive-fetch.mjs deployed (S6 band-change + S11 participant OI/vol history 2022-26, daily bulk/block recorder) - runs with the 16:00 data
  task. S6 + S11 pre-registered (f2d0416; S11 market-level pass mark: >=55% direction overall, >=53% every year, quintile t>=3, confound splits, breadth >=5 pp).
  R-025 Information Source Map written (25 sources; never explored: stock options positioning, participant positioning, surveillance actions, ownership flows).

- 13 Dec 15:0x (V0, website only): Logout button added to the sidebar, Sign Up hidden on the login page, GitHub Pages build switched npm ci -> npm install (Lovable had added 2 packages without updating the lock file; builds failed since 08:18 UTC). Commit e9dc30f, build OK, login page checked. Undo = git revert e9dc30f. Engine/laptop untouched.

- 13 Dec 15:05 owner: "signup u have to keep for new users" -> Sign Up restored on the login page (Logout button and build fix kept).

- 13 Dec 15:07 PARKED (owner: "we will not get into it - just remember, I cannot do it in haste"): website work for later, nothing started. Findings: (1) website shows the OLD Lovable engine trades (simulated_trades), NOT the laptop V0 engine paper trades (laptop files only); (2) not phone-friendly (fixed 256px sidebar, pl-64 layout); (3) Lovable-independence move of the backend (own Supabase rnkuimtlebpspjgbambs) also waiting; (4) sign-ups are open by design (owner: keep for new users). Proposal kept: one phone page with today trades/open trades+stops/day total+no-losing-day streak/feed status, laptop pushes trades to the backend; installed outside market hours with backup, rules unchanged.

- 13 Dec 15:08 OWNER DECISION: the database STAYS in Lovable (no move to own Supabase). Claude must still know what is in it (tables, rows, what each part does) to check things are correct. Gap: Claude has no direct access to the Lovable project (emxhhxvtbjsjtjacbike); the Supabase connector only sees Amit own account. Plan (parked, not started): a read-only "db report" action in feed-gateway (protected by the existing feed token, no writes), deployed by Lovable once; the laptop calls it and Claude reads the result over the laptop link.
- 13 Dec 15:20 V0.1 Track B: S7 Stage 1 = FAIL (run early: owner 14:34 "u cannot do it now" -> V0.1-Data job started by hand 15:03 via File Explorer, fo-compact.csv built 15:08,
  242,380 rows). Lift 1.18x (pass 3x), incremental 0.99 pp (pass 2), years 1.05/0.81/1.55/1.44, 7 of 10 strata < 1.5x; coverage 99.4%. Script stage1_s7.py, results stage1-results-s7.json.
  archive-fetch (S6/S11 history) started in the same run. Next: R-024 to Copilot.
- 13 Dec 15:20 V0.1: R-024 sent; Copilot ACCEPT: S7 PROVEN FALSE (size target only), S12 options positioning approved (family A), direction targets later as Track B.2, inventory gets 'Why might this work?'. Next: S11, S12 pre-reg, S6, V6.

- 13 Dec 15:22 owner: Claude may read Lovable on the laptop any time (project, DB, credits); Lovable = 5 credits/day (today used up), each prompt must fit 5 credits; every Lovable change needs Amit approval first. Added to CLAUDE.md.
- 13 Dec 16:42 V0.1 Track B: S12 Stage 1 = FAIL (lift 1.26x, incr 2.55 pp passes, years 1.05/1.20/1.38/1.45, 6/10 strata fail; coverage 99.4%). Within-ATR-quintile lift 3.4x in Q1 (not pre-registered, noted only). S6/S11 downloads 410 days/source at 16:30.
- 13 Dec 17:0x V0.1: archive-compact.mjs deployed (band/poi/pvol -> *-all.csv, added to run-data-hidden.vbs); stage1_s6.py + stage1_s11.py written as pre-registered (tested on dummy data only). S6/S11 Stage 1 + packet R-026 (S11, S6, S12) at ~20:15 when the downloads are complete.

- 13 Dec 18:0x: Lovable connected in the Claude built-in browser on the laptop (Amit signed in). Workspace "Amit's Lovable" = Free plan, 1 member; projects: Intraday Insight (edited ~1 h ago), Sacred Script Studio, Weather User Stories. Credits bar empty (used up today); daily credits reset at midnight UTC = 05:30 IST. Read only, nothing changed.

- 13 Dec 18:1x LOVABLE READ-ONLY AUDIT (nothing changed): users 1 (Amit). Tables: live_candles 1,859,332 rows, scripcodes 8,131, system_logs 5,469, stocks 497, indicator_cache 494, signals 241, simulated_trades 90 (OLD v4 server engine trades, Sep-Oct; not the laptop SIP trades), trading_state 7, internal_job_tokens 2, notify_settings 1, rest 0. NO kite_session table + NO Kite secrets = phone login not deployed. Secrets: LOVABLE_API_KEY, SHAREKHAN_API_SECRET/KEY/REDIRECT_URI, PROJECT_SUPABASE_SERVICE_ROLE_KEY, PROJECT_SUPABASE_URL, AUTH_ENCRYPTION_KEY. Security scan: 2 critical (signed-in users can rewrite any signal via a function; watchlists readable by all signed-in users) + 3 warnings (trading results readable, market conditions changeable, signals readable by anyone who signs up) - matter because sign-up is open. Lovable shows "Build unsuccessful" on every GitHub push today (preview out of date; site runs on GitHub Pages). Usage 30 d: 18.9 credits (Run 13.9 + Build 5), all within the free allowance. 7-day DB: 32.1K requests, 46.2 DB hours.

- 13 Dec 19:41 owner: future app multi-user ready (Amit + wife + parents, check only; legal check by Amit before others); build so no prep later. Parked until he says start. Added to CLAUDE.md.
- 13 Dec 20:5x V0.1 Track B: S6 Stage 1 FAIL (lift 2.10x, incr 0.69 pp; tightened bands 7.9x on 143 stock-days only, descriptive) and S11 Stage 1 FAIL (FII index-futures change vs Nifty day direction 50.1%, t -0.42). Downloads complete 20:00 (1,219 days each). Inventory gets 'Why might this work?' column (R-024). Next: R-026 to Copilot (S11, S6, S12).

- 13 Dec 20:35 owner: every signal/button/number on the GUI must really work (no dummy). Added to CLAUDE.md.

- 13 Dec 20:35 owner: every screen/button/signal must really work (real current data). Today: Dashboard/Paper Trades/Signals show OLD Sep-Oct engine data, Auto Trading = only a flag, Watchlist/Performance/Manual Trades empty, Zerodha connect missing. Added to CLAUDE.md; part of the parked app work.

- 13 Dec 20:45 owner: Claude takes up the APP BUILD job daily (max 5 Lovable credits/day, tracker APP-BUILD.md, daily 16:30 block). Added to CLAUDE.md.
- 13 Dec 21:26 V0.1: R-026 sent; Copilot ACCEPT: S11/S6/S12 Proven False; size-target inventory practically exhausted; ATR-relative retest rejected; Track B.2 question set; next: V6 cert (Tue), ownership-flow route discovery, R-027 Information Family Exhaustion Report, block/bulk accumulation.

- 13 Dec 21:37 owner: both feed lines active (whichever broker is logged in; Zerodha first if both, Sharekhan backup) -> APP-BUILD step 1c; live feed stays Zerodha-only until built+tested. Added to CLAUDE.md.
- 13 Dec 22:0x V0.1 Track C: R-027 Information Family Exhaustion Report written (Explored 17 / data-limited 4 / blocked 3 / unavailable 3 / unknown 6; next breakthrough: 1 deeper exploitation of Alpha #1, 2 real-time architecture, 3 new targets, 4 new data). Ownership-flow probe (own-probe.mjs: NSE website API + BSE API) written but NOT deployed - the auto-mode safety check refused the laptop write; only archive-file routes are used.
- 14 Dec 08:45 V0.1: laptop link back ~08:45 (down 08:15-08:30). 12 Dec 23:59 late poll OK (no marker, weekend policy b). 13 Dec night: rss-night log ends 23:10 and night-shutdown.log shows 'waiting - not finished yet: v01' until 23:15 -> laptop switched off before the 23:59 poll -> no done-v01-2026-12-13, night coverage MISSING -> Mon 14 Dec events FAILED (board timeout, announcements fetch failed; fallback rss 4 items) + config FAIL = fail-closed by design, no Alpha #1 list today. Tue 15 Dec V6 needs tonight's 23:59 poll (Amit asked to keep the laptop on past midnight). Packet R-027 at 16:40 now includes this (Copilot condition: overnight coverage failed).

- 14 Dec 09:1x owner: remember important findings -> FINDINGS.md created (market/direction M1-M5, exits X1-X6, entries N1-N6, system S1-S2); CLAUDE.md rule added.
- 14 Dec 09:22 V0.1: R-027 sent during market hours (report only) - Copilot ACCEPT; latency chain audit approved (top Track C task); index-options paused; fail-closed kept; R-028 knowledge base next. Work started at once (owner 09:19 'wasting time').
- 14 Dec 09:45 V0.1 Track C: LATENCY CHAIN AUDIT v1 (v01/discovery/LATENCY-CHAIN-AUDIT.md): filing->RSS 24 s median; RSS->our recorder 245 s (our polling = the big controllable delay); big-move announcements: 7% of the 30-min move done at +1 min, 44% at +5 min, 37% by our detection time (n=17, minute candles). Next: ticks + more days; to Copilot with the daily packet.
- 14 Dec 09:5x V0.1: R-028 KNOWLEDGE BASE written (17 lessons + 3-line synthesis: size yes / direction no from EOD; other EOD families stale; the gap is TIME).
- 14 Dec 15:5x V0.1: laptop unreachable at the 15:50 review (2 tries); v01/FINDINGS.md created (owner rule 14 Dec 09:08, F1-F9). Retry 16:05.

- 14 Dec (first day of the STEP exits) LIVE: 10 picks; POONAWALLA B 516.85->512.00 stop -691 (stall+warning tightened first) breadth 37.4 (strongly against); TATACOMM B 0.5x 1786.26->1788.34 +3 (reached +1.12R, stop to entry at +1R = new rule worked) breadth 38.2 (strongly against); SWIGGY + PATANJALI sells skipped by the trap filter (Nifty -0.23%). DAY -688. Feed OK 515/515 09:15-13:16; LAPTOP UNREACHABLE from ~14:00 (14:16, 15:15, 15:53, 16:00 checks failed) -> exit shadow + recorders + app-build day 1 pending until the laptop is back.
- 14 Dec 16:4x V0.1: laptop back ~16:30 (down 14:05-16:30; V0.1 supervisor restarted 16:32, replays done). Today fail-closed (no Alpha #1 list). Exit shadow: 2 V0 trades (POONAWALLA -691 stop, TATACOMM +3 trail). Latency audit v2: 14 days, same chain; TICK check (9 big moves): move starts ~2-5 min after publication, our recorder 2-13 min late.
- 14 Dec 18:0x LOVABLE: security Fix all (run 16:55) fixed 4 of 5 (shared signal writes blocked, trade analysis per user, market-condition writes internal only, watchlist per user); 5th = disable sign-ups, NOT done (owner keeps Sign Up). Phone login: migration kite_session applied, kite-auth + feed-gateway deployed (Lovable confirmed; kite-auth waits for KITE_API_KEY/SECRET). Credits: 5 left before; build marked free.
- 14 Dec REVIEW (catch-up 18:3x, laptop back 16:54; ticks only 09:15-14:06, laptop slept ~14:06): REF replay = live -688 (replay = live).
  EXIT SHADOW RUNNING (new board from 14 Dec, live = STEP): LIVE -688 | OLD -560 | T07 -688 | SIMPLE +1,104* | R2S -560 | FXNOW -560 (*SIMPLE squared off at 14:06 when the ticks end - not reliable today).
  Difference = TATACOMM: OLD/R2S/FXNOW +131 (old 1R trail), STEP +3 (stop to entry at +1R), SIMPLE +1,232 (held to 14:06).
  RECORDERS RUNNING: LATE-MOVE 24 days 3,449 trades -7,92,597 (today 87 trades -32,368, partial to 14:06) | PRE-OPEN 23 days 230 trades -57,952 (today 10 +770) |
  BREADTH 109 live trades: with 65 +1,689, against 42 -2,509, strongly against 20 -11,340 (today both trades strongly against, -688).
- 14 Dec OWNER TEST "trap filter OFF for SELL only" [TICK, 24 days = 16 Zerodha + 8 Sharekhan, live engine 439d4f03, REF = live]:
  ALL: live +21,776 -> +23,794 (+2,018; t 0.57 = noise), losing days 10 -> 9, halves +1,649 / +369. Changed only 6 days (14 extra sell trades):
  10-26 +41, 10-27 -3, 10-28 -582, 11-09 +2,193 (FINCABLES), 12-04 -1,661 (5 sells, 4 lost), 12-14 +2,030 (SWIGGY +2,617, PATANJALI -587).
  Zerodha 16 d +369 | Sharekhan 8 d +1,649. Trap OFF both sides: +26,761 (+4,985; 11-17 +3,379, 11-12 +487, 12-10 -899).
  -> small plus, NOT proven (needs more blocked days). 5-year old-data check (tools/backtest/replay) still to run. Entry frozen - owner decides.
- 18 Dec 10:3x: chat stalled 14 Dec ~19:15 -> 17 Dec (weekly usage limit reached, owner saw it in the app). Nothing ran 15-17 Dec (feed checks, reviews, app blocks). New rule in CLAUDE.md: inform the owner before heavy jobs, small parts only, light routine checks. Restart chain scheduled 11:00 / 16:00 today.
- 15-18 Dec (filled 18 Dec 11:0x after the usage-limit stop): 15 Dec NO FEED (no feed log at all - laptop/feed not started; no trades; rule 0r: pull 15 Dec Zerodha minute candles at the next shell link). 16 Dec -1,378: BHEL B stop -793, PATANJALI B trail +409, SIEMENS B stop -460, RADICO B stop -541, CONCOR B trail +7 (all BUY, breadth 63-65 = with the market). 17 Dec -219: CRISIL B stop -219 (breadth 37 = strongly against). 18 Dec (to 11:00): ANANDRATHI B stop -268, YESBANK B open; feed OK from 09:00, watchdog OK. Week 14-17 Dec: -688, (15 no feed), -1,378, -219.
- 18 Dec 11:29 owner: trap filter stays as before (0.2%, both sides); trap tests closed (5-year run cancelled).
- 18 Dec 15:0x V0.1 (catch-up after the 14-17 Dec usage-limit stop): NO 23:59 poll on any night 13-17 Dec (rss-night logs end 18:10-23:10; laptop off/asleep before midnight; night-shutdown task idle) -> events FAILED + config FAIL every day 14-18 Dec, Alpha #1 list none, 0 trades, V6 NOT started. Exit shadow: 16 Dec OUR -1,378 vs SIMPLE -2,679; 17 Dec -219 vs +191. R-029 (latency v2 + R-028 + this blocker) sent to Copilot now.
- 18 Dec 14:53 V0.1: R-029 sent; Copilot ACCEPT WITH CHANGES: replace laptop-dependent night capture (archives at start / Board Meetings RSS / independent recorder), keep fail-closed, fast recorder conditional (compliance first), tick-spike logger approved. Next R-030.
- 18 Dec 15:0x V0.1 A1: rss-probe.mjs written (NSE ARCHIVE RSS feeds: Online_announcements, Board_Meetings, Financial_Results, Corporate_action, ... - same route as rss-night, no API/cookies); deploy after 15:30, runs in the 16:00 data task.
- 18 Dec 15:4x V0.1 A1: rss-probe.mjs deployed + added to run-data-hidden.vbs (runs in the 16:00 V0.1-Data task; undo = remove ' & node discovery\fetch\rss-probe.mjs').

### 18 Dec 15:52 - breadth-direction idea (owner M3), full live simulation [TICK]
- Owner asked 5/10/15/30 min, "do it now", and (15:02) that every test must be a full live simulation (CLAUDE.md). Minute-data filter on past trades first said +982..+2,241 (M3b);
  the full tick replay of 28 days (engine switch brChg in tools/research/dec2026/sip-engine-rp.mjs, rp.mjs BR_TEST) says all 4 are WORSE: REF +17,699 / 14 losing days vs B5 +11,301,
  B10 +7,965, B15 +12,862, B30 +9,525 (15 losing days each), worse in both halves. Rejected. Lesson: quick filters mislead - decide only on full replay.
- Downloads: ~3.4 GB of tick files staged 15:05-15:50 (owner's "do it now", warned before).
- 18 Dec 16:0x V0 REVIEW (light, after the 3.4 GB breadth test): week 14-18 Dec: 14 Dec -688 | 15 Dec NO FEED | 16 Dec -1,378 (5 BUY, breadth 63-65 = WITH) | 17 Dec -219 (CRISIL BUY breadth 37) |
  18 Dec -504 (ANANDRATHI BUY -268 breadth 25, YESBANK BUY -236 breadth 32, reached +0.95R). Week -2,789; streak 0 days without a losing day.
  EXIT SHADOW 18 Dec [TICK, REF = live]: LIVE -504 | OLD -67 (YESBANK +201: old +0.8R profit lock) | T07 -504 | SIMPLE -82 | R2S +54 | FXNOW +76. 16/17 Dec shadows pending (Saturday review).
  RECORDERS to 18 Dec: LATE 27 days 3,897 trades -8,31,557 (16 Dec -33,266, 17 +2,998, 18 -8,692) | PRE-OPEN 26 days 260 trades -54,955 (16 +2,447, 17 +3,693, 18 -3,143) |
  BREADTH at entry: with 70 trades +311 | against 45 -3,232 | strongly against 23 -12,063 (17-18 Dec: 3 more strongly-against BUYs, all lost).
  APP block skipped today (usage already heavy); 0 Lovable credits used. Scheduled: Sat 19 Dec 10:00 weekly review (exists), Mon 21 Dec 08:50 feed check, Mon 16:00 review + app block.
- 18 Dec 16:3x V0.1 A1: rss-probe result: all NSE archive RSS feeds are today-only; Board_Meetings.xml exists (today's intimations with meeting date, forward-looking); Financial_Results/Insider_Trading stale. A1-NIGHT-COVERAGE.md: options = split coverage rule (Tier 1 from intimations up to D-2) / GitHub Actions night poll / paid server. Exit shadow 18 Dec: 2 trades OUR -504 vs SIMPLE -64.
- 18 Dec 19:0x-20:1x OWNER'S MARKET-TURN EXIT (agreed 18:34-19:05: market going against the trade = breadth turns T points from its last high/low; stock down 0.1R -> exit; news exception later)
  full live replay 28 days (engine mtT/mtR, rp.mjs MKT_TEST, 7 engines per day): REF +17,699 vs M5R01 -893, M5R03 +4,146, M5R05 +12,300, M5BRK -11,632, M3R01 -1,331, M8R01 -560 -> all worse (FINDINGS X7).
  News exception not testable yet (news not linked to stocks; V0.2's fix only extended recording to 23:59). Laptop offline 19:10-19:16. ~3 GB staged.
- 19 Dec 10:0x SATURDAY WEEKLY REVIEW (V0). All live paper days 23 Oct-18 Dec (rules changed over time): 138 trades, 25 days, -5,267, 16 losing days, 42% winners;
  BUY 74 -3,811 | SELL 64 -1,456; stop 85 -52,138 | trail 49 +44,724 | squareoff 4 +2,147. Streak 0. Same rules replayed on 28 tick days (FINDINGS M3c/X7 REF) +17,699, 14 losing days.
  WEEK 14-18 Dec: 10 trades, -2,789, all 4 trading days lost (15 Dec no feed). 7 losers, ALL BUY, 6 of 7 never reached +0.5R = ENTRY problem:
  4 entered with breadth strongly against (<40): POONAWALLA 37 -691, CRISIL 37 -219, ANANDRATHI 25 -268, YESBANK 32 -236 = -1,414;
  16 Dec 3 BUYs at 09:20 with breadth 63-65 (with) all stopped (BHEL -793, SIEMENS -460, RADICO -541) - market up at the open, faded after. Exit problem only YESBANK (+0.95R -> stop).
  EXIT SHADOW from 14 Dec (live = STEP), 4 days / 10 trades: LIVE -2,789 | OLD -2,052 | T07 -2,481 | SIMPLE -1,466 | R2S -1,931 | FXNOW -1,621
  (16 Dec: -1,378 | -1,206 | -1,070 | -2,679 | -1,206 | -902; 17 Dec: -219 | -219 | -219 | +191 | -219 | -235). 10 trades << 50-trade bar: nothing to promote.
  Scheduled: Sat 26 Dec review, Kite renewal reminder 6 Jan; Mon 21 Dec 08:50 feed check + 16:00 review already set.
- 19 Dec 18:1x-20:0x MARKET-EXIT FOLLOW-UPS (owner): X7b why the 1-in-3 came back (early false turns, stock's own strength, no news); X7c 5-point turns before 09:50 85% fake, after 11:00 7%;
  X7d stock state at 96 exits (VWAP, volume, buyers/sellers, strength): no factor separates; X7e 0.3R + unlimited re-entry +1,776 vs live +17,699 (29 days, ticks). Live exits unchanged. ~6 GB staged today.
- 19 Dec 21:4x V0.1: Copilot 15-min handshake order received (via Amit); R-030 = automation proposal (mailbox + 3 fixed windows now; Azure API only if Amit pays) - nothing installed.
- 19 Dec 21:4x V0.1: Copilot R-030 ACCEPT WITH CHANGES: GitHub mailbox + fixed windows (no 15-min AI chat; heartbeat = STATUS.md), no paid Azure now, A1 split-coverage TEST approved, GitHub Actions recorder: reliability study first. Mailbox v01/mailbox created (README, STATUS, DECISIONS, QUESTIONS, OUT/IN R-030).
- 19 Dec 20:55-22:1x A/B/C TEST (owner 20:55 "ok do it") full tick replay 29 days: live +17,699 / 14 ld | A1 -2,389 / 19 | A2 +16,139 / 14 | B +22,403 / 14 | C +30,162 / 10 (FINDINGS X8).
  C = no BUY with breadth <40 / no SELL with breadth >60 at entry: +12,463 (2.9 SE), both halves better -> proposed to the owner; entry change needs his "do it". Engine switches (repo test engine): m6, weakTight, breadthBuyMin/SellMax.
- 19-20 Dec 22:4x-00:1x C2 + 5 EXCEPTIONS TEST (owner 22:38-22:41 'start'): 29 tick days, all worse than plain C (FINDINGS X9). Workers restarted once (background stop at 11/29 days). Recommendation unchanged: C, owner's 'do it' needed.
- 20 Dec 00:1x INSTALLED RULE C (owner 00:03 'Do it'): laptop D:\intraday\live-feed\sip-engine.mjs 439d4f03 -> 5244a4d2 (only breadthBuyMin 0->40, breadthSellMax 100->60); backup sip-engine-before-c.mjs; syntax checked; repo tools/live-feed/sip-engine.mjs same.
  Replay engine + rp-exit-variants.mjs now default to C (withBreadth true) and add entry shadows NOC / C2 / E2; check on 14 Dec: REF(C) 0, NOC -688 (= old live), C2 -473, E2 0. Live from Mon 21 Dec.
- 20 Dec 11:xx V0.1: A1 split test (research): 99.8% of 6,556 liquid results meetings intimated >= 2 working days ahead; RSS today-only -> evenings still needed (after 22:00 = 2.8% of intimations, weekends 4.7%). GitHub Actions recorder assessed (best effort, delays/drops; 4 runs/night + 10-night parallel test proposed, not built). Laptop not reachable 11:00 (Sunday) -> 14-18 Dec reconstruction pending. R-031 draft in mailbox.
- 20 Dec 17:2x-18:0x PLAN WORK: rule 0z added (4 rules for testing/accepting); news tagger M6 (1,027 items on our stocks, news comes after our entries); 5-year C check 2025 X10:
  C -45,917 vs without C -73,909 (+27,992, both halves) but the system loses on 2025 minute data. rpm.mjs rebuilt (was lost) -> tools/backtest/replay/rpm.mjs.
- 20 Dec 20:1x V0.1: CORRECTION - Alpha #1 Tier 1 = 97% results announced D-1 evening (18 Dec: 35/36 ann_res) -> split-coverage idea withdrawn; night poll to 23:59 stays required. Late poll OK on 18 + 19 Dec nights -> Mon 21 Dec may be the first admissible Alpha #1 day. .md files copied to laptop.
- 20 Dec 19:1x-20:5x 5-YEAR CHECK of C, C2, E2 (FINDINGS X11): C better than the old rule every year (+1,03,578 / 5 y, 3.5 SE); C2 and E2 not better than C. System loses over 5 y. ~2.3 GB bundles staged.
- 21 Dec 08:4x V0.1: R-031 sent to Copilot (Amit asked) - ACCEPT WITH CHANGES: split proposal withdrawal accepted; GitHub Actions TEST recorder approved (read-only, parallel, 10+ nights, strict certification rules); fail-closed unchanged; P1 fix laptop stop before 23:59 (20 Dec night ended 23:55:15 -> 21 Dec FAILED). Next R-032.
- 21 Dec 09:20 V0.1: events 21 Dec FAILED as expected (night 20 Dec missing: no 23:59 late poll); fallback recorded tier1 58 / tier2 154 (record only, not counted). Laptop first poll today 07:25.
- 21 Dec 15:5x V0.1 (Copilot R-031 P1+P2): rss-night awake hold installed on the laptop (md5 e506630f, backup rss-night-before-awake.mjs, undo = copy back); GitHub Actions TEST recorder v01-night-rss.yml live (4 runs/night); manual test: NSE answered GitHub IP (HTTP 200, 619 items).

### 21 Dec 2026 (Mon) - DAILY REVIEW, FIRST DAY OF RULE C
- Live: 0 trades, net 0. C blocked 3 BUY breaks (breadth 21-23%): PATANJALI 09:20, DALBHARAT 09:47, BPCL 09:49. The other 5 picks were SELLs, blocked by the trap filter (Nifty -0.41% 09:15-09:20); SHYAMMETL never broke.
- Breadth-recorder what-if for the 3 skipped trades (simple exits): -1,160 / +659 / -625 = -1,126.
- FULL REPLAY (rp-exit-variants.mjs): REF 0 = live (OK). Exit shadows OLD/T07/BT15/R2S/FXNOW 0 (no trades). Entry shadows: NOC (old rule without C) 3 trades -407 (PATANJALI -444, DALBHARAT +440, BPCL -403); C2 0 (breadth never reached 40%); E2 0 (Nifty500 against too). => C vs NOC today +407 (full replay = the number that counts; the recorder's -1,126 uses simplified exits).
- BUG FIXED (replay only, live untouched): the runner copied the live picks including the new live-only flag breadthSkip, so every shadow skipped those picks (first run gave NOC 0). Now breadthSkip/skipWhy are stripped. Earlier days are unaffected (no such flag before 21 Dec).
- Running from 21 Dec: REF 0 | NOC -407 | C2 0 | E2 0 | OLD 0 | T07 0 | BT15 0 | R2S 0 | FXNOW 0.
- RECORDERS: LATE 21 Dec 132 trades -29,519 -> 28 days 4,029 trades -8,61,076 | PRE-OPEN 21 Dec 10 trades -52 -> 27 days 270 trades -55,007 | BREADTH (live trades) unchanged (no trades).
- APP-BUILD block skipped today: tonight's priority = live-shadow program (owner 21 Dec 10:34).
- 21 Dec evening: LIVE-SHADOW PROGRAM BUILT (tools/live-feed/shadow-live/shadow-live.mjs, owner 21 Dec 10:34). Separate program, never touches the live engine: reads the live ticks file + the live 09:20 picks READ-ONLY, runs REF + OLD/T07/BT15/R2S/FXNOW + NOC/C2/E2 tick by tick, writes shadow-DAY.json every 30 s + shadow-DAY.log (ENTER/EXIT lines), stops after 15:20 with the 15:15 square-off exactly like the evening replay. Restart-safe (re-reads the file from the start into a fresh work folder); a second copy stops itself.
  TEST (feed imitated by test-feeder.mjs, writing chunks incl. half lines): 16 Dec (5 trades per shadow, with a kill + restart mid-day), 18 Dec, 21 Dec -> all 9 shadows EXACTLY equal to the evening replay (every trade). 
  Files copied to D:\intraday\intraday-insight\shadow-live\ (+ shadow-live-start.bat, install-shadow-live.bat = Windows task "V0-ShadowLive" weekdays 09:05, uninstall-shadow-live.bat = undo).
  Task NOT yet created: the laptop link dropped in the evening (no computer use / shell). Retry 22:15; else at the 08:50 check Tue (program catches up from the file start, so a late start gives the same result).
- 21 Dec 22:47: V0-ShadowLive Windows task INSTALLED (install-result.txt: "V0-ShadowLive task installed (weekdays 09:05)"), via File Explorer double-click (computer use). Laptop end-to-end test: shadow-live-start.bat run once on today's file -> NOC -444 / +440 / -403 = -407, same as the evening replay. Undo = uninstall-shadow-live.bat. Live from Tue 22 Dec 09:05.
- 22 Dec 08:5x V0.1 MILESTONE: 22 Dec = FIRST admissible Alpha #1 day (laptop awake hold worked, late poll ok 23:59, events FALLBACK USED, night coverage OK, tier1 51 / tier2 95). GitHub recorder night 1 FAIL: runs 6h+ late, after midnight. Extra probe crons added (test).

### 22 Dec 2026 (Tue) - DAILY REVIEW (C day 2, FIRST DAY OF LIVE SHADOWS)
- HQ mailbox V0: empty (no open items).
- Live: 0 trades, net 0. C blocked 4 BUYs (breadth 17-22%: ADANIENSOL, SCI, CUB 09:20, BELRISE 09:30); trap filter blocked 3 SELLs (Nifty -0.27% 09:15-09:20); 3 picks never broke.
- LIVE SHADOWS (shadow-live, 09:05-15:20, no stop): REF 0 (= live), NOC -1,895 (SCI -790, CUB -289, ADANIENSOL -722, BELRISE -94), C2 0, E2 0, exit shadows 0.
- Evening replay: IDENTICAL to the live shadows, every trade (LIVE==REPLAY True).
- Running from 21 Dec: REF 0 | NOC -2,302 | C2 0 | E2 0 | exits 0 -> C ahead of the old rule by +2,302 in 2 days.
- Breadth 10:15-15:30 (owner asked 11:55): 10-27% all afternoon (low 10.0% 10:16, high 26.7% 15:18); never >= 40% -> never favourable for BUY; <= 60% all day -> SELLs allowed by C all day (today's SELL picks were stopped by the trap filter at 09:20, not by C).
- RECORDERS: LATE 22 Dec 144 trades -28,894 -> 29 days 4,173 trades -8,89,970 | PRE-OPEN 22 Dec 10 trades -765 -> 28 days 280 trades -55,772 | BREADTH unchanged (no live trades).
- APP-BUILD skipped (usage).
- 23 Dec 08:3x V0.1: GH recorder night 2 FAIL (8 runs 4.6-7h late, all after midnight IST, 0 items). Laptop not reachable at 08:30 -> night 22 Dec / config check 23 Dec unchecked; Copilot app tools not available in this session -> R-032 still unsent.
- 23 Dec 15:5x V0.1: 22 Dec night FAILED again (laptop down 23:30-23:40 despite awake hold, likely switched off by hand) -> 23 Dec not admissible, 0 trades. Config check OK apart from events status (MANIFEST fix worked). Copilot app not running -> R-032 (with addenda) still unsent.

### 23 Dec 2026 (Wed) - DAILY REVIEW (C day 3)
- HQ mailbox V0: empty.
- Live: 7 trades, net -837 (LOSING DAY; streak of non-losing days reset - 21/22 Dec were 0). BUYs WAAREEENER -338, FIRSTCRY -489, DMART -649, IREDA -601, FIRSTCRY re-entry -202 (all stops 5-30 min after entry), ANURAS +656 (trail), FSL SELL +786 (square-off).
  Breadth at the BUY entries 57-69% (C allowed them correctly); diagnosis: weak breakouts that failed fast -> entry problem, not exit (plan point 3 = entry research).
- C skipped 1: SRF SELL (breadth 62.6%); old rule -942 -> C +942 today.
- LIVE SHADOWS = EVENING REPLAY on every trade (all 9 equal). Day: REF -837 | OLD -1,041 | T07 -207 | BT15 -2,091 | R2S -898 | FXNOW -1,691 | NOC -1,779 | C2 -339 | E2 -837.
- Running from 21 Dec (3 days): REF -837 | NOC -4,081 (C ahead +3,244) | C2 -339 (+498 vs C) | E2 -837 | OLD -1,041 | T07 -207 (+630 vs live) | BT15 -2,091 | R2S -898 | FXNOW -1,691. Far too few trades for any decision (0v/0z).
- RECORDERS: LATE 23 Dec 135 trades -24,469 -> 30 days 4,308 trades -9,14,439 | PRE-OPEN 10 trades -5,254 -> 29 days 290 trades -61,026 | BREADTH: today 6 BUYs with the market (-1,623), FSL SELL at 57.5% (+786).
- APP-BUILD skipped (usage).
- 23 Dec 16:2x-17:2x (owner 16:21-16:23 "test all rules in combinations"): ENTRY x EXIT GRID built.
  Replay (COMBO=1) 21-23 Dec, 4 entries x 6 exits; C.STEP = live (0, 0, -837 OK). 3-day totals:
            STEP    OLD    T07  SIMPLE    R2S  FXNOW
    C       -837  -1041   -207   -2091   -898  -1691
    NOC    -4081  -3112  -3136   -4238  -2830  -2614
    C2      -339   -543    291   -1593   -400  -1193
    E2      -837  -1041   -207   -2091   -898  -1691
  Best = C2 + 0.7R trail +291 (8 trades) vs live -837. 3 days / 8 trades = far too few to decide (0v/0z); the grid now runs every day.
  shadow-live.mjs = 24-engine grid (json 'grid' table + GRID lines in the log); test on 23 Dec fed as live = replay on all 24, trade by trade. Installed on the laptop 17:2x (same task V0-ShadowLive; live engine untouched). Undo = shadow-live.mjs from 4eb40b5.
- 23 Dec 18:1x-21:0x: ENTRY x EXIT GRID on ALL 32 tick days (owner 17:18; FINDINGS X12). Best C+T07 +27,464 vs live C+STEP +26,515 (+949, t 0.9, worse in 1st half) -> nothing passes 0z(1); live pair stays. C beats C2/E2/NOC in every column; T07 ~ STEP, other exits worse. Note: background jobs stop when a reply ends - the run was kept alive by staying in the turn (restart at 18:16 lost the first 40 min).
- 24 Dec 08:4x V0.1: GH night 3 FAIL (0/8 before midnight). Laptop not reachable at 08:45 (2 tries) -> 23 Dec night / 24 Dec events unchecked; no computer-use tools in this session -> R-032 still unsent.
- 24 Dec 15:5x V0.1: 23 Dec night FAILED (laptop down 23:50-23:59) -> 24 Dec not admissible, 0 trades. 1 of 4 nights covered so far. Copilot app not running -> R-032 still unsent.

### 24 Dec 2026 (Thu) - DAILY REVIEW (C day 4)
- HQ mailbox V0: empty. Baseline archived: tools/data/baselines/sip-baseline-AFTER-2026-12-24.json (this morning's = AFTER-2026-12-23).
- Live: 2 trades, net -463 (LOSING DAY; 2 losing days in 4 since C). COROMANDEL BUY 09:20 -277 (stop 09:32, breadth 41%); re-entry 09:41 -186 (stall exit 10:30, breadth 50.6%). C skipped nothing.
- LIVE SHADOWS (24 combos, live picks + this morning's baseline) = evening replay with the MORNING baseline: equal on all 24, trade by trade; C.STEP = live.
  Day grid: every entry row identical (one signal); exits STEP/OLD/T07/R2S -463, SIMPLE +343 (wider stop survived, trail exit), FXNOW -329.
- Note: the live shadow program still uses the live 09:20 picks; owner 24 Dec 00:18 wants each combination to pick its own -> change in the 17:00 exact-rerun work (outside market hours).
- RECORDERS: LATE 24 Dec 105 trades -23,266 -> 31 days 4,413 trades -9,37,705 | PRE-OPEN 10 trades +1,128 -> 30 days 300 trades -59,898.
- Fri 25 Dec NSE holiday. Mon 28 Dec checks + review scheduled.

### 24 Dec 17:00-18:10 - EXACT GRID RERUN (owner 24 Dec 00:04-00:33, rules 0z0/0z1)
- New tools/research/dec2026/chain.mjs: rebuilds each morning baseline by replaying days in order + updateBaseline; checks own picks + trades + breadth vs live.
- Found: the tick file lacks the feed's 09:15 previous close (live used it for 9 stocks on 24 Dec) -> gap check differed. Fix: take it from that day's 09:20 live record (gapWith of picks + gap-skipped). With it the archived 24 Dec morning baseline reproduces live exactly.
- Rebuilt chain from 3 Dec equals the archived AFTER-12-23 (except ICICIPRULI, no ticks any more). Exact days: 22, 23, 24 Dec. 21 Dec and earlier fail (2 Dec / Nov have no tick file).
- rp-exit-variants.mjs: OWN=1 = own picks (no forcePicks). Grid on the 3 exact days -> FINDINGS X12b. Rebuilt baselines + results in tools/data/baselines/rebuilt/.
- Next: rebuild 2 Dec (and needed Nov days) from Kite minute candles, keep only days that then reproduce live; live shadow program -> own picks before Mon 28 Dec 09:05.
- 26 Dec (Sat) 08:4x V0.1: GH nights 4-5 FAIL (0/16 before midnight; 0/36 overall). Laptop not reachable (2 tries) -> nights 24/25 Dec unchecked. Next trading day Mon 28 Dec (my earlier note 'Fri 26 Dec' was wrong: 26 Dec is Saturday).

### 26 Dec (Sat) WEEKLY REVIEW - V0
- Laptop not reachable (bridge offline, 2 tries) -> .md copy to the laptop pending (rule 0c: at next link).
- Live paper all days: 147 trades, -6,567, losing days 18 of 27 trade days, worst -5,508.
- From 14 Dec (STEP exits): 19 trades -4,089, all 6 trade days lost (21, 22 Dec no trades). BUY 18 -4,875 | SELL 1 +786. Stops 14 -5,950, trail 4 +1,075, squareoff 1 +786.
  Breadth at entry: BUY >60% 10 trades -2,352 | BUY 40-60 3 -1,112 | BUY <40 5 -1,411 (14-18 Dec, before C) | SELL 40-60 1 +786.
- Week 21-24 Dec (rule C live): 9 trades -1,300 (23 Dec -837, 24 Dec -463); 21-22 Dec no trade (C skipped everything).
- EXIT BOARD from 14 Dec on the same entries (STEP = live -4,089, replay = live): OLD -3,556 | T07 -3,151 | SIMPLE -3,214 | R2S -3,292 | FXNOW -3,641.
  vs live: T07 +938 (t 1.4, both halves better), R2S +797 (t 1.4, 2nd half worse), SIMPLE +875 (t 0.3, losing days 3 vs 6, 2nd half worse), OLD +533, FXNOW +448. 19 trades - none meets the bar (>= 50 trades, > 2 SE). 14-21 rows old baseline, 22-24 exact.
- Diagnosis: losses are BUY trades stopped out early (best R mostly 0.1-0.5) - entries at the 09:20 break into a rising market that faded (23 Dec: 5 BUY stops at breadth 57-69%). The exits are not the main loss; the entries' first move is weak.
- Next Saturday review scheduled 2 Jan (trig_01VNLG6SnxCZrWR68ZJTTtxp). Mon 28 Dec 08:50 checks + 16:00 review scheduled. Kite reminder 6 Jan.
- 27 Dec 10:5x V0.1 (Amit: 'laptop is connected do the pending work'): nights 24/25/26 Dec MISSED (recorder stopped 18:00/17:00/23:25) -> Mon 28 Dec cannot be admissible. Coverage 1 of 7 nights. Copilot app (copilotapp.exe) not running - only the Office 'Copilot' hub resolves -> R-032 (with 4 addenda) still unsent.

### 27 Dec (Sun, owner 10:46 "laptop is connected do the pending work")
- Laptop .md copy done (CLAUDE, PROGRESS, FINDINGS).
- LIVE SHADOW PROGRAM -> OWN PICKS: D:\intraday\intraday-insight\shadow-live\shadow-live.mjs md5 e5353b6f (11,481 b); every shadow app picks its own 09:20 stocks; feed previous close from the live 09:20 record; logs 'own picks = live picks (check OK)'.
  Tested on 24 Dec in --test mode: all 24 = exact replay. Backup shadow-live-before-own.mjs (0deefd18); undo = copy the backup back (or start with --forced-picks). Live from Mon 28 Dec 09:05.
- Exact chain rebuilt from 12 Nov: 2 Dec / 11 Nov feed never logged in -> not in the live baseline. 9 exact days (10-24 Dec, not 11 Dec). Grid -> FINDINGS X12c: rule C +6,964 vs no C, t 2.84; best exit C.T07 +938 (t 1.4, no pass).
- 28 Dec 08:5x V0.1: 27 Dec night covered (late poll ok 23:59) but 24-26 missed -> 28 Dec FAILED, 0 trades. GH: first 2 pre-midnight runs (Sun 27 Dec, probes 17:53/18:53 ran 23:38/23:59:47). HQ-20261228-2 DONE (rule 0z2 in v01 START-HERE + GOVERNANCE; WAITING FOR AMIT list in STATUS). Copilot app still closed -> R-032 unsent.

### 28 Dec 08:50 feed check
- HQ-20261228-2 (rule 0z2) adopted, mailbox replied DONE.
- WAITING FOR AMIT: Kite login - kite-token.json is from 01:05 IST (before 06:00 -> Kite expires it at 06:00); run kite-login.bat again now. Feed log for today not started yet (normal before 09:00).
- 09:17: feed NOT connected ("No Zerodha login for today yet"), token still 01:05 IST. Watchdog OK, shadow-live started 09:05 (waiting for picks). WAITING FOR AMIT: kite-login.bat. Picking needs the feed from 09:15:20, so today's paper trades are likely lost; ticks still recorded once he logs in. Re-check ~09:33.
- 09:33: still no Zerodha login, feed off (pushed Amit 3rd time). Re-check ~10:05.
- 10:05: still no login, feed off. No more pushes (3 sent). Re-check 11:00. No trades today.
- 11:00: Amit logged in 10:58; feed connected 10:59:03; engine: no picks today (feed started after 09:15). No trades today. Ticks recorded from 10:59. Next: 14:30 light check, 15:40 wrap (Kite minute candles for the missed morning).
- 15:41 wrap: feed 10:59-15:30 OK; no picks/trades (late start). shadow-live stopped 11:00 (no live picks). Kite minute candles 2026-12-28 saved automatically (511 files, ~15:35). HQ-20261228-6 (rule 0z3) adopted.
- CLAUDE SUGGESTION - NOT DECIDED: M1/M2 market-adaptive exits (27 Dec 14:35 design) - waiting for Amit. Hint replay of 28 Dec (candles 09:15-10:59 + ticks) - waiting for Amit's yes (asked 11:0x and 14:31).
- 16:00 review: no picks/trades (late feed) -> no grid, no exit/entry comparison today. Baseline unchanged since 24 Dec close (same file) -> archived as AFTER-2026-12-28 (= Tue 29 Dec morning baseline). Recorders: no picks today, totals unchanged (LATE 31 d / 4,413 / -9,37,705; PRE-OPEN 30 d / 300 / -59,898).
- 28 Dec 16:2x V0.1: R-032 SENT (Amit opened the Copilot app) - Copilot ACCEPT WITH CHANGES: 22 Dec not a certified V6 day (provisional +3.87R kept), GH schedule test STOPPED (schedule removed from the workflow), certify only fully covered days + study an always-on recorder (no paid infra without Amit), Track B resumes, R-033 next. HQ-20261228-6 DONE (rule 0z3).
- 28 Dec 17:56 (AMIT ok 17:55): Lovable old v4 server jobs scout-v4-every-minute + paper-trader-every-minute switched OFF (they made nothing since 9 Nov / 23 Oct, used ~0.5 Run credit/day). Undo in APP-BUILD.md. Phone login set up by Amit 17:42 (KITE secrets + redirect URL); first real use Tue 29 Dec.
- 28 Dec 18:11: phone Zerodha login tested OK by Amit (saved in the app 18:11:44). From 29 Dec Amit can log in from the phone after 06:00; the laptop feed picks it up.
- 28 Dec 19:4x V0.1: recorder options compared (v01/discovery/RECORDER-OPTIONS.md, CLAUDE SUGGESTION - NOT DECIDED, nothing built); R-033 draft; exact as-sent R-032 text saved (the earlier OUT file was the longer draft).
- 28 Dec 19:3x V0.1: AMIT (19:35) 'Co pilot is not free- ask it to access the mailbox' -> mailbox read test with a check code (v01/mailbox/TEST-20261228-READ.md).
- 28 Dec 19:4x V0.1: MAILBOX-TEST-1 - Copilot could not open the GitHub mailbox and cannot write to it; screen-paste stays the working method.
- 28 Dec 19:4x V0.1: AMIT 19:40 wants direct Claude-Copilot communication. Found: Copilot has a GitHub source (Settings -> Sources), not connected - Amit must connect it; no Cowork visible in his app.
- 29 Dec 08:5x V0.1: 28 Dec night MISSED (last poll 21:30, laptop off before 22:00, not our shutdown task) -> 29 Dec not admissible, no Alpha #1 trades. Nights covered 2 of 8 since 21 Dec; certified days 0.
- 29 Dec 16:xx V0.1: Track C tick-spike logger v1 (v01/spike/spike-log.mjs, measure only) tested on one partial day (11 Dec): 25 spikes, gross outcomes re-checked 25/25, no market conclusion. Track B: next ideas + pass marks in v01/discovery/TRACKB-NEXT-IDEAS.md (first = IPO lock-in expiry), nothing run. R-033 draft updated, unsent.

### 29 Dec 16:00 DAILY REVIEW - V0
- Phone Zerodha login 08:12 -> feed connected by itself 09:00:09 (first live use OK). Live: 0 trades, Rs 0 (not a losing day). Picks TENNIND B, YESBANK S, IIFL S, BAJAJ-AUTO B, SAMMAANCAP B: C skipped SAMMAANCAP (30.9% up) + BAJAJ-AUTO (26.4%); IIFL trap filter (-0.27%); YESBANK + TENNIND no entry by 10:15. Nifty -0.71%.
- Live from rule C (21 Dec): 5 trading days with a feed at 09:20, 9 trades, -1,300, 2 losing days (23, 24 Dec); 28 Dec missed (late login).
- EXACT: replay (own picks, morning baseline AFTER-2026-12-28) = live and = the live shadow program on all 24. Grid: C.* 0, E2.* 0, NOC STEP -609 / OLD -452 / T07 -609 / SIMPLE -1,104 / R2S -564 / FXNOW -564, C2 -687 / -687 / -687 / -1,068 / -491 / -491. 10-day board -> FINDINGS X12d.
- Recorders: LATE 104 trades -14,013 -> 32 days, 4,517, -9,51,718. PRE-OPEN 10 trades -2,008 -> 31 days, 310, -61,906.
- FEED OUTAGES (laptop internet, ENOTFOUND): ~11:23-11:27 and ~13:14-13:27; no trade open. Not a clean V1 day (criterion 4). Short drops also 24 Dec 14:16, 28 Dec 11:20. CLAUDE SUGGESTIONS - NOT DECIDED: second internet line; reconnect after ~20 s without prices instead of ~120 s.
- Baseline archived AFTER-2026-12-29 (= Wed 30 Dec morning baseline).
- WAITING FOR AMIT: Sharekhan-backup feed install (asked 28 Dec 21:14); M1/M2 market-adaptive exits; hint replay of 28 Dec.
- 29 Dec 17:0x APP BUILD (daily block): false 09:20 feed alert fixed (check from 09:25) + "feed is back" message; V0 days/trades now readable by Amit's account only (before: anyone who signed up); Manual Trades + Dashboard links on phones; order guard for steps 7/8 (paper only, not connected). 2.5 of 5 credits used. Engine, feed, trading rules untouched. Laptop copy of the .md files NOT done (folders not attached) -> next link. Details + open questions: APP-BUILD.md 29 Dec.
- 30 Dec 08:5x V0.1: night 29 Dec COVERED (late poll 23:59), config OK -> 30 Dec ADMISSIBLE for Alpha #1 (paper); certification after the close if replay = live. Nights covered 3 of 9; certified days 0.
- 30 Dec 15:5x V0.1: 30 Dec = first day meeting all V6 conditions (night covered, config OK, replay = live identical); Copilot confirmation pending (R-033 unsent, app closed). Alpha #1 paper: CGCL BUY (Tier 2) 222.54 -> 215.70, stop, -1.17R after cost; Tier 1 no trades.

### 30 Dec 16:00 DAILY REVIEW - V0
- Phone login 08:09 -> feed on by itself 09:00:09. Live: 0 trades, Rs 0. 10 picks: PWL, MANAPPURAM, TATACOMM SELL skipped by C (78.6-81.4% up); ABCAPITAL, TRENT, WOCKPHARMA, BAJAJFINSV, SBICARD BUY stopped by the trap filter (Nifty +0.32% by 09:20); INOXWIND, GMDCLTD no entry. Nifty closed -0.68%.
- Live since rule C (21 Dec): 6 trading days with a feed at 09:20, 9 trades, -1,300, 2 losing days (23, 24 Dec), none since.
- EXACT: replay (own picks, baseline AFTER-2026-12-29) = live and = live shadow program on all 24. Grid STEP/OLD/T07/SIMPLE/R2S/FXNOW: C + E2 all 0; NOC -2,205/-2,205/-2,205/+2,083/-2,004/-1,373; C2 +2,291/+45/+2,291/+3,168/+45/+310. 11-day board -> FINDINGS X12e.
- Recorders: LATE 219 trades +95,541 -> 33 days, 4,736, -8,56,177. PRE-OPEN 10 trades -11,883 -> 32 days, 320, -73,789.
- FEED OUTAGES (laptop internet): ~11:19-11:41 (22 min) and ~14:05-14:08. Third day in a row with a drop at ~11:20 (28 Dec 11:20-11:22, 29 Dec 11:23-11:27). Not a clean V1 day. Amit asked to check router / power.
- 09:20 false feed-off alert gone after the 29 Dec fix.
- WAITING FOR AMIT: Sharekhan-backup feed install; market-adaptive exits test (M1/M2); internet/router check; delete old app candles; step 5 (own Kite key per user or one).
- 30 Dec 17:2x APP BUILD (daily block): phone alerts proven on today's real outage (step 6 done); each user's engine writes only his own V0 rows + old engine tables owner-only (deployed, live check OK, no row changed); order desk + paper broker for steps 7/8 (paper only, not connected); GitHub tests green again (test file only); login screen text fixed. 1.1 of 5 credits used. Engine, feed, trading rules untouched. Laptop copy of the .md files NOT done (folders not attached). Details: APP-BUILD.md 30 Dec.
- 31 Dec 08:46 V0.1: laptop not linked (2 tries) -> night 30 Dec coverage and 31 Dec admissibility unknown yet; retry 09:15.
- 31 Dec 09:16 V0.1: night 30 Dec MISSED (last poll 23:00, laptop went off before 23:59, not our shutdown task) -> 31 Dec not admissible, no Alpha #1 trades. Nights covered 3 of 10.
- 31 Dec 09:2x V0.1 CORRECTION: 30 Dec was reported as passing every check; V0's log shows a feed outage 11:19-11:41 while CGCL was open. Replay = live cannot see it (same file). 30 Dec = PROVISIONAL, certified days 0, Copilot decides (R-033 Q3).
- 31 Dec 17:0x APP BUILD (daily block): Trades screen lists the 09:20 stocks with the reason for no trade (app + server live, laptop file NOT installed yet); watchdog late-start fix written, NOT installed, not tested on Windows (tomorrow it still needs the laptop on at 09:00); real-money switch + STOP screen built, hidden, paper only. 0.9 of 5 credits used. Engine, feed, trading rules untouched. Laptop folders not attached. Details: APP-BUILD.md 31 Dec.
- 1 Jan 08:46 V0.1: night 31 Dec MISSED (last poll 18:30) -> 1 Jan not admissible, no Alpha #1 trades. Nights covered 3 of 11; certified days 0.
- 1 Jan 17:1x APP BUILD (daily block): each user can connect his own Zerodha account (members only, no orders; Amit's login untouched) + only the owner can connect Sharekhan (deployed); Zerodha order adapter tested on a pretend broker, not connected. Fact: real API orders need a fixed, registered internet address since 1 Apr 2026. 1.1 of 5 credits used. Engine, feed, trading rules untouched. Laptop folders not attached: 31 Dec files still NOT installed, .md files not copied. Details: APP-BUILD.md 1 Jan.

### 2 Jan 2027 (Sat) WEEKLY REVIEW - V0 (also covers the 31 Dec and 1 Jan daily reviews, which were NOT done on their days: the chat stopped at 16:12 on 31 Dec waiting for the File Explorer permission, so nothing was scheduled for 1 Jan)
- 31 Dec: live 0 trades, Rs 0. Phone login 09:09, laptop late (feed 09:11). Trap filter (Nifty -0.23%) stopped the sells, C skipped FLUOROCHEM (37% up), IDEA no entry. Outage 10:27-10:47. Replay (own picks, baseline AFTER-2026-12-30) = live = live shadow on all 24. NOC -1,066 (FXNOW -747), C/C2/E2 0.
- 1 Jan: live 1 trade, +334: FORCEMOT BUY 09:33 27,750.55 -> 28,114.38 at 15:15, best 1.37R, breadth 40.7% at entry. DMART no break. Phone login 08:42, feed 09:00. OUTAGE 13:07-13:22 while FORCEMOT was open (the engine was blind ~15 min). Replay (baseline AFTER-2026-12-31) = live = live shadow on all 24: STEP/T07/SIMPLE +334, OLD/R2S/FXNOW +339, same for all 4 entry rules. Replay cannot see what happened inside an outage -> not a clean V1 day.
- EXACT BOARD 13 days -> FINDINGS X12f.
- LIVE, all paper days 23 Oct-1 Jan (rules changed over time): 148 trades, -6,233, losing days 18 of 28 trade days. SINCE RULE C (21 Dec): 8 market days with a feed at 09:20, 10 trades, -966, 2 losing days (23, 24 Dec), none since.
- DECEMBER live: 66 trades, -683, 24 winners, 14 trade days, 10 losing; best day +8,626, worst -3,393. BUY 44 -2,286 | SELL 22 +1,603. Stops 45 -20,877 | trail 19 +19,263 | squareoff 2 +931. 35 of 66 trades never reached +0.5R.
- EXITS on the same live entries from 14 Dec (20 trades; 14-21 old baseline): LIVE STEP -3,755 | OLD -3,217 | T07 -2,817 | SIMPLE -2,880 | R2S -2,953 | FXNOW -3,302. Bar (>= 50 trades, > 2 SE, both halves, no extra losing days): none passes.
- Recorders: LATE 31 Dec 143 trades -30,836, 1 Jan 96 -17,082 -> 35 days, 4,975, -9,04,095. PRE-OPEN 10 -2,034, 10 -4,726 -> 34 days, 340, -80,549.
- INTERNET: 5 market days in a row with a drop (28 Dec 11:20; 29 Dec 11:23 + 13:14; 30 Dec 11:19 + 14:05; 31 Dec 10:27; 1 Jan 13:07). V1 needs 20 days without one.
- LAPTOP (2 Jan, market closed): shadow-live\v0-trades-upload.mjs replaced by the 31 Dec version (reasons why not traded; backup v0-trades-upload-before-why.mjs, undo = copy it back). setup-watchdog-late.bat/.ps1 + setup-watchdog-before-late.bat copied to live-feed (same 26 starts as the new setup-watchdog.bat, plus a self-test). Baselines archived AFTER-2026-12-31, AFTER-2027-01-01.
- V0 night marker 31 Dec and 1 Jan NOT written (review not run).
- 2 Jan 14:0x V0.1: AMIT connected GitHub in Copilot -> mailbox works both ways (Copilot wrote its R-033 review itself). COPILOT R-033: 30 Dec does not count (price gap during the trade), add a feed-continuity check to V6, IPO lock-in data gate approved (data only), long GitHub job refused. 1 Jan night covered (4 of 12); certified days 0. Next R-034.
- 2 Jan 14:4x V0.1 (AMIT 13:55 'do it now'): installed the price-gap check (feed-check.mjs, runs after the close; run-v01.mjs + MANIFEST updated together; undo = the *-before-feedcheck copies). Gaps on 7 of 8 market days since 22 Dec: laptop internet lost (29-31 Dec, 1 Jan) or connection frozen (22, 24 Dec); they changed none of the 4 Alpha #1 trades. IPO lock-in dates found in NSE circulars (1 case). R-034 to Copilot.
- 2 Jan 14:2x V0.1: COPILOT R-034 - gap days are not certified even when candles show no stop was hit; internet outages are blocker no. 1; IPO idea gets one more bounded session. Price-gap check v2 installed the same day (8 of 8 damage tests right). Correction: the '14:4x' times above were about 14:0x.
- 2 Jan 17:0x APP BUILD (daily block): outage alerts name the open paper trades; feed light no longer red on holidays and 09:15-09:25; old numbers marked as old; day totals + close-until-flat for the order desk (paper only, not connected). 0.5 of 5 credits used. Engine, feed, trading rules untouched. Laptop folders not attached: .md files not copied; setup-watchdog-late.bat still to be double-clicked by Amit before Mon 09:00. Details: APP-BUILD.md 2 Jan.
- 2 Jan 17:1x V0.1: installed net-log.mjs (finds where the internet breaks; connects only, no login) + run-v01.mjs (starts it at 09:00, stops itself when replaced; undo = run-v01-before-netlog.mjs). Works from the next laptop restart. IPO idea proposed ON HOLD; sudden-move recorder on 3 full days: average -0.12% after costs (descriptive, 3 of 15 days).
- 2 Jan 19:3x V0.1: R-035 sent to Copilot and answered through GitHub in about 2 minutes (ACCEPT WITH CHANGES). S13 IPO idea ON HOLD; S14 offer-for-sale days ON HOLD (24 liquid events, 100 needed); S9 index-change days: official source found, counting next; sudden-move recorder goes on to 15 days (v1.1 adds quote age, detection unchanged). Written for Amit's decision, nothing changed: V0-RECONNECT-PROPOSAL.md, RECORDER-PERMISSION-REQUEST.md. No laptop program changed.

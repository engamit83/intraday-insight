# V6 FEED-CONTINUITY CHECK - SPEC (Copilot R-033 Q3) - written 2 Jan 2027 14:1x, limits fixed BEFORE running on any day other than 30 Dec
Why: replay = live only proves both used the same file. It cannot see prices the file never received.
Limits come from how the feed behaved on 30 Dec (6.73 M ticks), not from any trade result:
- between two ticks of ANY symbol the normal pause never exceeded 9.1 s; the two real outages were 1,312 s and 178 s -> MARKET GAP = no tick from any symbol for >= 15 s;
- 99.9% of pauses of liquid stocks were <= ~21 s (95th percentile stock) -> SYMBOL GAP = a listed stock without a tick for >= 60 s.
Critical windows (Alpha #1 rules): everyone 09:15:00-09:15:30 (ranking); each listed stock 09:15:00 until its entry, or until 13:00 if it never entered; each open trade until its exit.
Also required: >= 95% of the day's symbols have a tick by 09:15:30; first tick by 09:15:05.
Verdict: FEED OK | GAP OUTSIDE (noted, day can still count) | GAP IN WINDOW (day does not count; every trade is kept and marked 'outcome uncertain', winners and losers alike).
Reported as well: reconnection times, and the age of the previous tick at each entry and exit (stale-price risk).
The check runs after the close, changes nothing in Alpha #1, and never removes a trade. Independent check of a gap: Zerodha 1-minute candles of the same stock.

## RESULTS 2 Jan 2027 (limits unchanged after seeing these)
| Day | Market gaps | Verdict |
| 30 Dec (limits set on this day) | 11:18:57-11:40:49 (1,312 s), 14:05:28-14:08:26 (178 s) | GAP IN WINDOW (CGCL open) |
| 22 Dec (new day) | 11:55:41-11:58:12 (151 s), 14:20:18-14:20:37 (19 s) | GAP IN WINDOW (CGCL, LUPIN, POLYMED) |
| 1 Jan (new day, no Alpha #1 list: not admissible) | 13:07:27-13:22:20 (894 s) | GAP OUTSIDE |
Other pauses on 22 Dec and 1 Jan were not near the limit for the 99.99% quantile (0.34 s), so the 15 s limit separates outages from normal pauses on all three days.
Ranking window complete on all three days (100% of symbols by 09:15:30). Stale-price risk at the 8 entries/exits: previous tick 0.5-6.5 s old.
INDEPENDENT CHECK with Zerodha 1-minute candles (stop level rebuilt from ticks up to the gap): in no gap did the price reach a stop, and LUPIN's range was not broken before its entry.
 30 Dec CGCL: lowest price in the gap 218.60, stop 216.33. 22 Dec CGCL: highest 217.91, stop 221.89; POLYMED: lowest 1905.0 / 1918.3, stop 1892.87; LUPIN: highest 2140.5, stop 2167.54.
 One nuance: CGCL 22 Dec best moved from 1.91R to at most 1.95R in those minutes (trail could shift 0.04R); its later best was 3.20R, so the exit is unaffected.
So the recorded results of all 4 trades stand as observations. They stay NOT certified (Copilot decision). Limits of this check: candles do not show the bid/ask at which we would have filled.
Known weakness: with an empty list the verdict only tests the ranking window; a day whose file ends early and has no list still says GAP OUTSIDE.
Installed on the laptop 2 Jan (market closed): feed-check.mjs, run-v01.mjs (one extra step after the replay), MANIFEST.json together. Undo: run-v01-before-feedcheck.mjs, MANIFEST-before-feedcheck.json.

## v2 - 2 Jan 2027 (Copilot R-034 'critical spec fix'; limits 15 s / 60 s / 95% unchanged)
Separate verdicts: session (COMPLETE / GAPS / TRUNCATED), ranking, candidates, open trades. The day is CLEAN only if the file runs to 15:29:45, no critical window is hit, and - when there is no stock list - there is no market gap at all.
Event completeness and replay = live stay separate checks. Nothing is called 'PASS' on its own.
Real files: 30 Dec and 22 Dec NOT CLEAN (gap in window); 1 Jan NOT CLEAN (gap, no list); 11 Dec NOT CLEAN (truncated).
Damage test on 22 Dec made continuous (run before the no-list line was added, which none of these 8 cases uses): intact -> clean; 14 s hole -> clean (below limit); 40 s hole with trades open -> not clean; one stock silent 2 min -> not clean;
 first 20 s missing -> not clean; file stops 13:30 with list -> not clean; file stops 13:30 without list -> not clean; hole after the last exit -> clean. 8 of 8 as intended.

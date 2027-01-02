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

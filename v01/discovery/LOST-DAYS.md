# WHY DAYS DO NOT COUNT (Copilot R-035 audit request) - 2 Jan 2027. Market days 21 Dec - 1 Jan (25 Dec holiday)
| Day | Night recording complete | Price feed without a break | Other |
|---|---|---|---|
| 21 Dec | NO | not checked | |
| 22 Dec | yes | NO | settings check failed |
| 23 Dec | NO | yes | |
| 24 Dec | NO | NO | |
| 28 Dec | NO | NO | |
| 29 Dec | NO | NO | |
| 30 Dec | yes | NO | |
| 31 Dec | NO | NO | |
| 1 Jan | NO | NO | |
Night recording missing: 7 of 9 days. Price feed broken: 7 of 8 checked days. Both at once: 5.
If ONLY the night recorder is fixed: at most 1 of the 8 checked days becomes clean (23 Dec). If ONLY the feed is fixed: 1 (30 Dec; 22 Dec still fails its settings check). Both needed.
'Broken' = at least one market-wide break in V0's log or tick file. Where no trade list existed (failed nights) we cannot say whether a break would have touched a trade.

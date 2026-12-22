# GitHub Actions TEST night recorder - reliability log (Copilot R-031). Pass for certification needs >= 10 consecutive good nights + item equivalence.
| Night (IST) | Scheduled runs | Ran at (IST) | Delay | HTTP | Before midnight? | Result |
|---|---|---|---|---|---|---|
| 21 Dec | 21:47, 22:47, 23:17, 23:41 | 04:29, 05:03, 05:20, 05:54 (22 Dec) | +6h42m, +6h16m, +6h03m, +6h13m | 200 all | NO (0 of 4) | FAIL - each snapshot held only 5 new-day items; the 21 Dec evening was not captured |
Manual run 21 Dec 15:52 IST: HTTP 200, 619 items -> NSE answers GitHub IPs (F12). Delay matches published reports for new/low-activity repos.
22 Dec change (test only): 4 extra hourly probes 17:53-20:53 IST to measure the delay curve.
Laptop the same night: awake hold ran 23x, 'late poll ok at 23:59', done-v01-2026-12-21 written -> 22 Dec events: FALLBACK USED, night coverage OK.

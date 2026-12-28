# GitHub Actions TEST night recorder - reliability log (Copilot R-031). Pass for certification needs >= 10 consecutive good nights + item equivalence.
| Night (IST) | Scheduled runs | Ran at (IST) | Delay | HTTP | Before midnight? | Result |
|---|---|---|---|---|---|---|
| 21 Dec | 21:47, 22:47, 23:17, 23:41 | 04:29, 05:03, 05:20, 05:54 (22 Dec) | +6h42m, +6h16m, +6h03m, +6h13m | 200 all | NO (0 of 4) | FAIL - each snapshot held only 5 new-day items; the 21 Dec evening was not captured |
Manual run 21 Dec 15:52 IST: HTTP 200, 619 items -> NSE answers GitHub IPs (F12). Delay matches published reports for new/low-activity repos.
22 Dec change (test only): 4 extra hourly probes 17:53-20:53 IST to measure the delay curve.
Laptop the same night: awake hold ran 23x, 'late poll ok at 23:59', done-v01-2026-12-21 written -> 22 Dec events: FALLBACK USED, night coverage OK.
| 22 Dec | 8 runs: probes 17:53, 18:53, 19:53, 20:53 + 21:47, 22:47, 23:17, 23:41 | 00:57, 01:26, 01:58, 02:22, 02:56, 03:25, 03:59, 04:27 (23 Dec) | +7h04m, +6h33m, +6h05m, +5h29m, +5h09m, +4h38m, +4h42m, +4h46m | 200 all | NO (0 of 8) | FAIL - all after midnight, 0 items each |
Night 2 conclusion [FACT, 2 nights, 12 runs]: every scheduled run on this repo starts ~4.5-7h late and lands after midnight IST, whatever the cron hour (17:53 probe -> 00:57).
Runs also come ~30 min apart in order (queue). As scheduled, GitHub Actions cannot capture the IST evening. Next: report to Copilot (R-032 addendum); options = stop the test, or keep it 10 nights only to see if delays shrink as the repo matures.
| 23 Dec | same 8 runs (17:53 ... 23:41 IST) | 00:38, 01:07, 01:32, 02:14, 02:49, 03:25, 03:45, 04:20 (24 Dec) | +6h45m ... +4h39m | 200 all | NO (0 of 8) | FAIL - all after midnight, 2-4 items each |
After 3 nights / 20 scheduled runs: 0 runs before midnight IST; delays 4.6-7.1h, no sign of improvement.
| 24 Dec | 8 runs | 00:26-04:16 (25 Dec) | ~+4.6h to +7h | 200 all | NO (0 of 8) | FAIL |
| 25 Dec | 8 runs | 00:20-04:15 (26 Dec) | ~+4.5h to +7h | 200 all | NO (0 of 8) | FAIL |
After 5 nights / 36 scheduled runs: 0 before midnight IST. Delays steady at 4.5-7h; no improvement.
| 26 Dec | 8 runs | 00:28-03:11 (27 Dec) | +4.5h to +7h | 200 | NO (0 of 8) | FAIL |
| 27 Dec (Sun) | 8 runs | 23:38, 23:59:47 (27 Dec), then 00:28-03:37 (28 Dec) | 17:53 probe +5h45m, 18:53 probe +5h07m | 200 | YES 2 of 8 (47 items each) | FIRST pre-midnight captures (only the earliest probes; 23:59:47 was 13 s from the cut-off) |
After 7 nights / 52 runs: 2 before midnight (both on a Sunday, both from the 17:53/18:53 probes). Still not reliable.
STOPPED 28 Dec 16:2x (Copilot R-032): scheduled runs removed from the workflow; manual run kept. Final: 7 nights, 52 runs, 2 before midnight IST.

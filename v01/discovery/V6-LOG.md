# V6 - Alpha #1 live-shadow certification log (one line per trading day). Admissible = events OK/FALLBACK with night coverage OK AND config check OK.
| Day | Events | Night coverage | Config check | Replay = live | Tier 1 trades | Tier 2 trades | R after cost (T1 / T2) | Counts? |
|---|---|---|---|---|---|---|---|---|
| 22 Dec | FALLBACK (T1 51, T2 97) | OK (late poll 23:59 on 21 Dec) | FAIL - rss-night.mjs md5 changed (my 21 Dec awake-hold fix; MANIFEST not updated) | YES (3 = 3, identical CSV) | 0 | 3: CGCL SELL +2.08R (trail), POLYMED BUY +2.02R (square-off), LUPIN SELL -0.23R (square-off) | 0 / +3.87 | NO - Copilot R-032 28 Dec: not certified (config FAIL); trades kept as PROVISIONAL observations (+3.87R) |
MANIFEST updated 22 Dec 15:5x (rss-night.mjs e506630f, backup MANIFEST-before-awake.json) -> from 23 Dec the config check should be OK.
| 23 Dec | FAILED (fallback T1 32 / T2 92, record only) | MISSING - 22 Dec night: last poll 23:30 (awake hold running), laptop down between 23:30 and 23:40, back 09:00 | FAIL only because events FAILED (MANIFEST md5 now OK) | - | 0 | 0 | - | NO (not admissible) |
| 24 Dec | FAILED (fallback T1 47 / T2 84, record only) | MISSING - 23 Dec night: 23:50 run polled, laptop down before its 23:59 late poll (night-shutdown log 'waiting - v01' at 23:45 -> not our task) | FAIL only because events FAILED | - | 0 | 0 | - | NO |
| 28 Dec | FAILED (fallback T1 62 / T2 104, record only) | MISSING - nights 24, 25, 26 Dec not covered (27 Dec covered: late poll ok 23:59) | FAIL only because events FAILED | - | 0 | 0 | - | NO |

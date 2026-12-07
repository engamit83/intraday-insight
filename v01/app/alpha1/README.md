# Alpha #1 shadow (PAPER ONLY - virtual trades, no orders, live engine untouched)
Build per REVIEWS.md R-015 (Copilot-approved order B1 -> B2/B3 -> B4 -> B5, verification V1-V5). Rules frozen as validated in R-007.
| part | file | status (6 Dec 2026) |
| B1 event list | events.mjs (+ classify.mjs) | built; offline test PASS (v-events-fetch-test.mjs); classifier = research on 17,420 engine top-20 stock-days 2023-26: Tier 1 1,641/1,641 exact, 0 extra; Tier 2 2,130/2,136, 0 extra |
| B2 frozen engine | train_export.py -> engine-0915.json (md5 in engine-0915.md5), engine.mjs | built; V1 PASS (1,000 rows, max diff 0) |
| B3 09:15 features | features.mjs, hist.mjs | built; V2 PASS: 46 days, 18,247 stock-days, 0 missing/extra, max feature diff 9e-13; top-20 overlap 99.9% (float ties at tree thresholds) |
| B4 shadow | shadow-core.mjs (rules), shadow-live.mjs (live follower of the feed's tick file) | built; replay of 6 Nov 2026 ticks OK (7 Tier-1, 2 Tier-2 virtual trades) |
| B5 replay + scorecard | replay.mjs (scorecard to add to the daily review) | replay built |
Laptop install (owner's OK needed): copy this folder to D:\intraday\intraday-insight\tools\alpha1 (or live-feed\alpha1), set FEED_DIR, scheduled tasks:
 08:35 + 09:05 `node events.mjs`; 09:10 `node shadow-live.mjs`; 15:45 `node replay.mjs DAY` -> V5 compares alpha1-shadow-DAY.csv with alpha1-replay-DAY.csv.

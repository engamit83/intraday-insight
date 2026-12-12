# Track B Stage 1 mapping results (12 Dec 2026) - pre-registered in S2-STAGE1-SPEC.md (3684e18) and S3-S5-STAGE1-SPEC.md (900034b)
Data: 328,230 liquid stock-days, 871 days, 2023-01-31..2026-11-06. Check: research Alpha #1 capture reproduces R-010/R-013 exactly (4.66%).
Scripts: tools/research/v01-trackb/stage1_map.py; numbers: v01/discovery/stage1-results-2026-12-12.json.

| Source | coverage | capture | lift | incremental vs A#1 | years (23/24/25/26) | strata failing (< 1.5x) | STAGE 1 |
| S2 delivery shock | 3.30% | 4.64% | 1.40x | 4.43 pp | 1.60/1.14/1.44/1.37 | 7 of 10 (after-big-move 0.74, ATR Q1 0.86, srk<=20 1.02 ...) | FAIL |
| S3 results day+1 | 3.73% | 11.78% | 3.16x | 8.15 pp | 2.67/2.99/3.47/3.56 | 2 of 10 (after >=5% move 1.21, srk<=20 1.45) | FAIL (near miss) |
| S5 ex-date div/split/bonus | 0.64% | 0.76% | 1.19x | 0.69 pp | 1.57/0.71/1.66/0.78 | most | FAIL |
Known deviation: bhav-compact has no SERIES column (EQ/BE/BZ mixed; BE rows are 100% delivery) - rare in the Rs 25 cr liquid universe.
S3 read: strongest map so far (8.15 pp new top-mover capture vs Alpha #1's 4.66% total), but its lift collapses where the results day itself was a big move
(day-after-big-move confound) and inside the engine's own top 20 - so part of it is information the engine already has. No redefinition without Copilot.

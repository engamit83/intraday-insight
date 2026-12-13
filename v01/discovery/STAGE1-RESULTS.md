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

## Round 2 (12 Dec ~14:45, pre-registered in S10-S3b-STAGE1-SPEC.md, commit d1b0330) - script stage1_map_b.py (re-runs S2/S3/S5 identically)
| Source | coverage | capture | lift | incremental vs A#1 | years (23/24/25/26) | strata failing | STAGE 1 |
| S10 sector wave 09:30 (target 09:30->15:15) | 13.43% | 19.89% | 1.48x | 19.13 pp | 1.91/1.61/1.37/1.27 | 9 of 10 | FAIL |
| S3b results day+1, quiet results day (<5%) | 3.13% | 8.98% | 2.87x | 6.22 pp | 2.46/2.66/2.94/3.47 | srk<=20 1.42x (9 cells checked; after-big-move cell empty by design) | FAIL |
Note: sector map parsed from sectors.ts = 465 symbols (stocks without a sector are never flagged).
Read: the results-day+1 effect (S3/S3b) is consistently ~1.4x inside the engine's own top 20 -> the engine already ranks most of these stocks high; its extra value
is in stocks the engine ranks lower (srk>50: 2.76-2.84x). One-attempt rule: S3/S3b are not re-tuned.

## Round 3 (13 Dec ~15:20 IST, pre-registered in S7-STAGE1-SPEC.md, commit f3af62c) - script tools/research/v01-trackb/stage1_s7.py
Data: fo-compact.csv (1,219 F&O bhavcopy files 2022-01-03..2026-12-11, 242,380 stock-future rows). Coverage: D-1 file present for 866 of 871 universe days = 99.4% (>= 90% -> not DATA-INCOMPLETE).
Roll-day rows with no previous near-month close (old format, not flagged): 6,067 (incl. all of the first 2022 rows).
| Source | coverage | capture | lift | incremental vs A#1 | years (23/24/25/26) | strata failing (< 1.5x) | STAGE 1 |
| S7 futures OI build-up (OI +10% & |fut move| >= 1%) | 0.95% (3,128 stock-days) | 1.13% | 1.18x | 0.99 pp | 1.05/0.81/1.55/1.44 | 7 of 10 (after-big-move 0.49, srk<=20 0.83, srk21-50 0.78, ATR Q1 0.92, Q5 0.97 ...) | FAIL (all 4 parts) |
Read: fresh futures positions built with a price move on D-1 carry almost no information about D's top movers (1.18x, below 1 in 2024 and after big moves).
Only middle-ATR stocks show ~1.7-2.0x - not a pre-registered cell, no re-tuning (one-attempt rule). Family "stock futures positioning": candidate Proven False (Copilot decides).

## Round 4 (13 Dec 16:42 IST, pre-registered in S12-STAGE1-SPEC.md, commit cb18f97) - script tools/research/v01-trackb/stage1_s12.py
Data: opt-compact.csv (1,219 files, 242,380 stock-option rows). Coverage 866/871 days = 99.4%. Overlap: 18.1% of S12-flagged stock-days are also S7-flagged.
| Source | coverage | capture | lift | incremental vs A#1 | years (23/24/25/26) | strata failing (< 1.5x) | STAGE 1 |
| S12 options activity shock (contracts >= 3x 20-day median & option OI +10%) | 2.27% (7,453) | 2.87% | 1.26x | 2.55 pp (passes) | 1.05/1.20/1.38/1.45 | 6 of 10 (after-big-move 0.46, ATR Q5 1.16, srk<=20 0.96, srk21-50 1.07, srk>50 1.15, no-big-move 1.31) | FAIL (parts 1, 3, 4) |
Read: unusual option activity is concentrated in low-ATR stocks (within-quintile lift Q1 3.43x, Q2 2.92x), so inside each volatility level it picks above-average movers,
but those are still smaller moves than the high-ATR stocks that dominate the top-5 -> overall 1.26x. This is a different question (move relative to the stock's own
volatility) and not the pre-registered target; no re-tuning (one-attempt rule). Noted for Copilot only.

## Round 5 (13 Dec ~20:50 IST, pre-registered in S6-S11-STAGE1-SPEC.md, commit f2d0416) - scripts stage1_s6.py, stage1_s11.py
Data: band-all.csv (1,196 band-change files with rows, 23,378 rows) and poi-all.csv (1,219 participant-OI files 2022-01-03..2026-12-11).
| Source | coverage | result | STAGE 1 |
| S6 price-band change in D-1 file (stock level) | 860/871 days = 98.7%; 1,148 flagged stock-days (0.35%) | capture 0.73%, lift 2.10x (pass 3), incremental 0.69 pp (pass 2), years 3.89/1.91/2.23/2.42 (2024 < 2), strata: ATR Q1 0.00, Q3 1.04, Q4 0.89, srk21-50 0.77, srk<=20 1.34, srk>50 1.26 fail | FAIL (all 4 parts) |
| S11 FII net index-futures change (market level) | 946/951 days = 99.5% | sign agreement with Nifty 09:15->15:15: 50.1% overall (pass 55), years 51.2/46.3/48.6/55.0; top-bottom quintile Nifty diff -0.03%, Welch t -0.42 (pass 3); cells after-up 47.4 / after-down 53.2 / gap-agrees 49.6 / gap-disagrees 50.7 (pass 53 each); breadth diff +2.6 pp (pass 5, and opposite sign to T1) | FAIL (all 4 parts) |
S6 descriptive split (reported, not judged, as pre-registered): TIGHTENED bands (To < From) 143 stock-days, lift 7.9x; WIDENED 1,005 stock-days, lift 1.27x.
The tightened-band effect is strong but tiny (143 days in ~4 years -> it cannot reach 2 pp incremental capture) and most likely reflects stocks already in
extreme moves (exchange tightens bands after big moves). Not re-tested (one-attempt rule); for Copilot.
S11 T3 (activity, descriptive): mean |stock move| by S quintile 1.59/1.47/1.51/1.49/1.54% - no relation.

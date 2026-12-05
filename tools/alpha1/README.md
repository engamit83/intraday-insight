# Alpha #1 shadow (paper only) - build per REVIEWS.md R-015 (Copilot-approved order B1 -> B2/B3 -> B4 -> B5, verification V1-V5)
- train_export.py  B2: frozen 09:15 Opportunity Engine (HistGradientBoosting, trained 2022-02-01..2026-11-06, 386,623 liquid stock-days) -> engine-0915.json (+ md5)
- engine.mjs       JS evaluator (no dependencies) + rankDay()
- v1-test.mjs      V1: JS score == Python score on 1,000 stored rows (incl. missing values). Result 6 Dec: max diff 0 -> PASS
Status: B2 done + V1 pass. B1 (event fetch fix), B3 (JS features), B4 (shadow module), B5 (replay + scorecard) pending; laptop install needs the owner's OK.

# S7 F&O POSITIONING (stock futures open interest) - STAGE 1 MAPPING - PRE-REGISTRATION
Written 12 Dec 2026 ~15:55 IST, BEFORE the 2022-26 F&O history has finished downloading and before any S7 number was computed. Mapping only (Copilot R-018/R-019).
Hypothesis count +1 (running ~113). Data: NSE F&O bhavcopy archive (V0.1-Data task, v01\discovery\data\fo\DATE.zip; old format FUTSTK/OPEN_INT/CHG_IN_OI until
Jul 2024, UDiFF format STF/OpnIntrst/ChngInOpnIntrst after). Route verified 12 Dec 15:50 (10+11 Dec files OK, 40,414 rows, OI fields present).

## S7 flag (known before 09:15 on day D, from the D-1 file)
- Per stock: total stock-futures open interest summed over ALL expiries (rollover-neutral), OI(D-1) and its change vs D-2 = sum of the change field.
- OI change % = change / (OI(D-1) - change). Futures price move = near-month futures close / its previous close - 1.
- Flag on D: OI change % >= +10% AND |futures price move| >= 1% (fresh positions built together with a price move = 'long build-up' or 'short build-up').
- Stocks without futures are never flagged (they stay in the universe, as in S2-S10).
Universe, target (top-5 by |09:15 -> 15:15|), Alpha #1 list, confound strata (10 cells) and the 4-part PASS MARK: unchanged (S2-STAGE1-SPEC.md).
If the archive gives < 90% of 2023-2026 trading days, S7 is reported as DATA-INCOMPLETE (no pass/fail) with the coverage numbers.

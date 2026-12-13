# S12 STOCK OPTIONS POSITIONING - STAGE 1 MAPPING - PRE-REGISTRATION
Written 13 Dec 2026 ~15:40 IST, BEFORE any S12 number was computed (no option field of the F&O files has been aggregated or looked at per stock-day yet;
only 3 rows of RELIANCE were printed to check units). Approved by Copilot R-024 as family A (independent information source). Mapping only. Hypothesis count +1.
Data: the same NSE F&O bhavcopy files as S7 (v01\discovery\data\fo\DATE.zip, 2022-01-03..2026-12-11). Stock options only (old OPTSTK / new STO).
Units checked 13 Dec: old CONTRACTS and new TtlTradgVol are both CONTRACTS (new: TtlTrfVal = TtlTradgVol x lot x (strike+premium)); old OPEN_INT/CHG_IN_OI
and new OpnIntrst/ChngInOpnIntrst are both SHARES -> the two formats are comparable without lot sizes.

## Why might this work? (one sentence, Copilot R-024)
Traders with an edge on an upcoming large move prefer the leverage of options, so an unusual burst of NEW option positions in a stock can announce a big move before it shows in the price.

## S12 flag (known before 09:15 on day D, from the D-1 file)
- Per stock, summed over ALL strikes, expiries, calls and puts: option contracts traded V(D-1), option OI(D-1), OI change(D-1).
- Volume shock: V(D-1) >= 3 x median of V over D-21..D-2 (at least 15 of those 20 days present).
- New positions: OI change % = change / (OI(D-1) - change) >= +10%.
- Flag on D = volume shock AND new positions. Stocks without options are never flagged (they stay in the universe, as in S2-S10).
Universe, target (top-5 by |09:15 -> 15:15|), Alpha #1 list, the 10 confound cells and the 4-part PASS MARK: unchanged (S2-STAGE1-SPEC.md).
Also reported (not part of the pass mark): coverage %, overlap with Alpha #1, overlap with S7 flags.
If the files give < 90% of 2023-2026 trading days, S12 is reported as DATA-INCOMPLETE (no pass/fail).
One attempt: no threshold changes after the result.

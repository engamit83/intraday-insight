# S6 PRICE-BAND CHANGES and S11 F&O PARTICIPANT POSITIONING - STAGE 1 MAPPING - PRE-REGISTRATION
Written 13 Dec 2026 ~14:00 IST, BEFORE any S6/S11 history was downloaded (archive-fetch.mjs deployed 13 Dec, first run 16:00). Copilot R-023 order: S7 -> S6 -> S11.
Family type (R-022 rule): S6 = A (independent information source: exchange surveillance action); S11 = A (participant positioning). Hypotheses +2 (running ~116).

## S6 PRICE-BAND CHANGES (stock level; same universe/target/strata/PASS MARK as S2-STAGE1-SPEC.md)
- Data: NSE eq_band_changes_DDMMYYYY.csv (Symbol, Series, From, To). A file dated D-1 lists band changes NSE announced that day.
- Flag on D: the stock appears in the D-1 file (any series, any direction). Descriptive split reported (tightened To < From vs widened), not judged separately.
- Coverage < 90% of 2023-26 days -> DATA-INCOMPLETE. Flagged liquid stock-days < 100 in any judged cell -> that cell fails (as in S2).

## S11 F&O PARTICIPANT POSITIONING (MARKET LEVEL only, as Copilot ordered - no stock selection)
- Data: NSE fao_participant_oi_DDMMYYYY.csv (Client / DII / FII / Pro / Total; index futures long/short, stock futures long/short, index options call/put long/short).
- Signal on D (known before 09:15, from the D-1 file vs the D-2 file): FII net index-futures position = Future Index Long - Future Index Short;
  S = change of that net from D-2 to D-1 divided by total index-futures OI (Total row, long side) on D-1.
- Targets on D (all intraday, the overnight gap is EXCLUDED because the signal may already be priced into the open):
  T1 Nifty 09:15 -> 15:15 return sign; T2 breadth = % of liquid stocks with 09:15 -> 15:15 return > 0; T3 mean liquid-stock |09:15 -> 15:15| move (activity).
- PASS MARK (written now, all must hold, 2023-01-01..2026-11-30):
  1. sign(S) agrees with sign(T1) on >= 55% of days overall AND >= 53% in EACH year 2023, 2024, 2025, 2026;
  2. top-quintile S days minus bottom-quintile S days: mean T1 difference with t >= 3.0 (Welch);
  3. confound control: the >= 53% agreement holds separately on days after an UP Nifty day and after a DOWN Nifty day (D-1 close-to-close), and on
     days whose opening gap agreed with sign(S) and days where it did not;
  4. T2 breadth: top vs bottom quintile difference >= 5 percentage points, same sign as T1.
  T3 is descriptive only (reported, not judged). Stage 1 PASS -> only then a stock-level question may be proposed to Copilot.

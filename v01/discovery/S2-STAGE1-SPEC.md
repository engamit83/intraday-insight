# S2 DELIVERY SHOCK - STAGE 1 MAPPING - PRE-REGISTRATION
Written 12 Dec 2026 ~14:30 IST, BEFORE any S2 number was computed. Approved scope: Copilot R-018 (mapping only - no entries, no ORB, no strategy, no promotion).
Hypothesis count: +1 (running total ~108). Only the PRIMARY definition below is judged; no variants are tried before Copilot sees this result.

## Data (all already on the laptop, read-only; nothing in V0 or Alpha #1 is touched)
- NSE official daily file (sec_bhavdata_full) packed by V0: live-feed\data\history-news\bhav-compact.csv (2019-08..2026-11): turnover_cr, deliv_pct, close, prev_close. Series EQ only.
- Minute-derived feature tables research-data\feat-2022..2026.pkl (same as R-003..R-013): o = 09:15 open, c1515 = 15:15 price, atr, to20.
- NSE announcements/board history news-compact.csv for the Alpha #1 list (research classifier, catalyst.py).

## Universe and target (identical to R-010 / R-013)
- Liquid stock-days: to20 >= Rs 25 cr, rv15 and atr known (opp_prep.py filter). Years 2023-2026.
- Target: the day's top-5 movers by |c1515 / o - 1| (09:15 -> 15:15).

## S2 flag (primary definition, known before 09:15 on day D)
- DV(d) = turnover_cr(d) x deliv_pct(d) / 100 (delivered value, Rs cr) from the EQ row.
- Flag on D if, on the previous trading day D-1:
  DV(D-1) / median(DV over the 20 trading days D-21..D-2) >= 3   AND   deliv_pct(D-1) >= median(deliv_pct over D-21..D-2).
  At least 15 of the 20 reference days must exist; otherwise not flagged.

## Alpha #1 list (for overlap / incremental)
- Research Alpha #1 = Tier 1 results event (catalyst.py: results announcement, board meeting on or day after) AND walk-forward 09:15 engine rank (r005_scores_all.py 'srk') <= 20.

## Measures
- coverage = flagged liquid stock-days / all liquid stock-days
- capture = flagged top-5 slots / all top-5 slots
- lift = capture / coverage
- incremental capture = top-5 slots flagged by S2 AND not on the Alpha #1 list / all top-5 slots
- overlap = share of S2-flagged stock-days that are also on the Alpha #1 list
- combined capture (S2 or Alpha #1)
- confound control: lift inside strata = P(top-5 | flagged, stratum) / P(top-5 | stratum) for
  (a) day after a big move: |close/prev_close - 1| on D-1 >= 5% vs < 5%;
  (b) ATR20 quintile within the day (Q1..Q5);
  (c) engine rank band srk <= 20, 21-50, > 50.

## PASS MARK (fixed in R-018, approved by Copilot R-018 review) - ALL must hold
1. lift >= 3x overall (2023-26)
2. incremental capture >= 2 percentage points
3. lift >= 1.5x inside EVERY confound stratum (10 cells: 2 + 5 + 3); a cell with < 100 flagged stock-days is reported as INSUFFICIENT and
   counts as NOT passed (no evidence = no pass)
4. lift >= 2x in each year 2023, 2024, 2025, 2026 separately
Otherwise S2 FAILS Stage 1 (reported to Copilot either way; no re-definition after seeing the result without Copilot's approval).

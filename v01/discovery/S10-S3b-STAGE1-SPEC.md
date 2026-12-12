# S10 SECTOR WAVE (09:30) and S3b RESULTS DAY+1 WITH A QUIET RESULTS DAY - STAGE 1 MAPPING - PRE-REGISTRATION
Written 12 Dec 2026 ~14:40 IST, BEFORE any S10 / S3b number was computed. Approved: Copilot R-019 (S10 Stage 1; ONE S3 follow-up as a NEW hypothesis, one attempt,
no tuning afterwards). Mapping only. Hypotheses +2 (running total ~112). Same script and data as STAGE1-RESULTS.md; same 4-part pass mark.

## S10 SECTOR WAVE (known at 09:30)
- Sector map: supabase/functions/_shared/sectors.ts (NSE Nifty 500 industry list, ~540 stocks; financials split bank/insurance/finance). Stocks not in the map: not flagged.
- r15 = 09:15 -> 09:30 return. Sector move = mean r15 of that day's liquid stocks in the sector; needs >= 3 such stocks.
- Flag: |sector move| >= 0.5% AND the stock's r15 has the same sign AND |stock r15| >= |sector move| (the stock leads its moving sector).
- TARGET for S10 (no look-ahead into the signal window): the day's top-5 movers by |09:30 -> 15:15| (feat 'fwd'). Alpha #1 incremental/overlap use the same target.
- Confound strata and pass mark as in S2-STAGE1-SPEC.md (10 cells: day after >=5% move yes/no, ATR20 quintile, engine rank band).

## S3b RESULTS DAY+1, QUIET RESULTS DAY (new hypothesis, not a change of S3)
- Flag on D: research Tier 1 results event on D-1 (as S3) AND the stock's D-1 close-to-close move |close/prev_close - 1| < 5% (NSE daily file).
- Mechanism tested: when the results reaction did NOT happen on the results day, it may come the next day.
- TARGET: top-5 by |09:15 -> 15:15| (as S2/S3).
- Confound cells: the 'day after a >=5% move' cell is EMPTY BY CONSTRUCTION and is not applicable; the pass check uses the remaining 9 cells
  (no-big-move, ATR Q1-Q5, srk<=20, 21-50, >50), each needs >= 100 flagged stock-days and lift >= 1.5x.
- Other pass parts unchanged: lift >= 3x overall, incremental >= 2 pp vs Alpha #1, lift >= 2x in each year 2023-2026.
One attempt. Whatever the result, S3/S3b are not re-tuned afterwards.

# R-021 OPPORTUNITY ENGINE GAP ANALYSIS (12 Dec 2026, Copilot R-020) - descriptive mapping only (no pass mark, no entries, nothing promoted)
Question: what kinds of the day's top-5 movers (|09:15->15:15|, liquid universe, 2023-01-31..2026-11-06, 4,355 slots) does the walk-forward 09:15 engine
(top 20 = the Alpha #1 ranking) systematically miss? Script tools/research/v01-trackb/r021_gap.py; full tables R-021-gap-analysis-output.txt.

Engine top 20 catches 30.4% of top-5 movers; 69.6% are missed (ranks 21-50: 18.8%, 51-100: 18.9%, > 100: 31.9%).
BLIND SPOTS (miss rate; over-representation among missed vs the universe):
1 DIRECTION: UP movers 74.5% missed vs DOWN 58.2%; UP = 75% of all missed movers (1.66x over-represented).
2 QUIET STOCKS: |gap| < 0.5% -> 84.3% missed (gap > 2% -> 30.5%). Missed movers sit near the median before the open (percentiles: gap 57, prev-day move 54,
  5-day 58, 20-day 59, prev-day rvol 53, ATR 72) - unlike captured ones (78-94).
3 LIQUIDITY: lowest turnover fifth 79.5% missed vs top fifth 51.9%.
4 LATE MOVERS: missed movers had done only 20% of their day move by 09:30 (captured 32%); but their 09:15-09:30 return is already at the 82nd percentile.
5 CATALYSTS: results-day stocks are 3.25x over-represented among missed movers (64% of results-day top movers are missed by the top 20);
  other announcements 0.86x, no catalyst 0.92x.
6 SECTORS: capital goods 1.58x and telecom 1.62x over-represented; banks 0.58x, cement 0.24x under.
NOT blind spots: market regime (Nifty up/down/flat 0.94-1.02x), VIX level (0.97-1.01x), year (stable 65-72% miss).
READ (OPINION): the engine is a 'volatility / already-moving' detector, so it structurally misses calm stocks that start a move after the open (mostly UP,
lower liquidity), plus results-day stocks it does not rank in the top 20. The first group is information that only appears AFTER 09:15 (the R-011 09:30
engine found the set but breakouts could not monetise it); the second is pre-open information (results calendar) that the top-20 cut discards.
Any next hypothesis from this map must be pre-registered and counted (no test was run here).

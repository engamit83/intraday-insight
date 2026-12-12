# R-022 ENGINE BOUNDARY ANALYSIS (12 Dec 2026, Copilot R-021) - descriptive only, no hypothesis, nothing promoted
Question: why does a results-day stock (research Tier 1 day) land at engine rank 1-20 vs 21-50 vs > 50? 12,027 results stock-days 2023-26
(1-20: 1,641 | 21-50: 1,506 | >50: 8,880). Script tools/research/v01-trackb/r022_boundary.py; tables R-022-boundary-output.txt.
OUTCOME: top-5 hit rate 12.4% / 6.8% / 2.9%; median |09:15-15:15 move| 2.70% / 2.22% / 1.54% -> the ranking is right ON AVERAGE; the > 50 band is mostly small movers.
WHAT DECIDES THE BAND (median percentile within all stock-days, 1-20 / 21-50 / >50):
- |gap| 98 / 91 / 60 and gap 94 / 77 / 56 -> THE OPENING GAP is the main separator (the results reaction is already in the open price).
- prev-day range 85 / 84 / 55, ATR 73 / 72 / 43, prev-day rvol 80 / 76 / 63 -> volatile names rank high.
- liquidity (to20) 45 / 44 / 50 -> NOT a separator. Direction of results-day top movers ~50% UP in every band -> not a separator.
- EVENT TYPE (the 'why'): 'board meeting TODAY, results not yet out at 09:15' = 48% of the > 50 band vs 11% of the top 20; 89% of such stock-days rank > 50.
  Results filed after the previous close: 57% of the top 20.
- Sector: weak effect (capital goods 23% in the top 20, cement 5%, fmcg 8%).
EXPLANATION (OPINION backed by the table): the engine ranks a results stock high when the reaction is ALREADY visible pre-open (gap, prior volatility).
The results-day top movers it 'misses' are mostly results RELEASED DURING THE SESSION - information that arrives after 09:15, the family R-012 showed is priced
within minutes (a minute-bar follower is late). So this blind spot is mainly a timing limit of any 09:15 ranking, not an engine defect, and not an independent edge.
Independent? NO (same results information as Alpha #1; the intraday part was already closed in R-012).

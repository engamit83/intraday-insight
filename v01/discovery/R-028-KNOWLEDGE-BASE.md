# R-028 KNOWLEDGE BASE (Copilot R-027) - V0.1 - 14 Dec 2026
What we LEARNED, not just what we tested. Per major family: lesson | evidence | confidence | implication. Sources: STAGE1-RESULTS.md, inventory, R-001..R-027, latency audit.

| # | Family | Major lesson learned | Evidence | Confidence | Implication |
|---|---|---|---|---|---|
| 1 | Pre-open price/volume (09:15 engine) | The SIZE of today's move is predictable before the open; its DIRECTION is not. | R-003: AUC 0.80 out of sample (top-1% movers); direction ~50% | high | Use the engine to choose WHERE to look, never to choose the side. |
| 2 | Results events (+ engine top 20) = Alpha #1 | Scheduled results are the one public event that adds to the engine for size; the combination is the only validated candidate. | R-005..R-013: t 4.5-4.6 (2023-26), positive skew | moderate (historical; live not certified) | All Track A effort goes here (V6 -> Shadow Candidate). |
| 3 | Results day+1 / quiet results day (S3/S3b) | The day after results still moves big, but the engine already knows it (gap/ATR). | Stage 1: 3.16x / 2.87x overall but 1.4x inside engine top 20 | high | Timing variants of a known event add little; the engine absorbs them. |
| 4 | Other corporate announcements | Non-results news during the session is priced within minutes; continuation/breakout after it loses money. | R-012: -0.11 to -0.13 R, t -10.8/-12.5 | high | Only a FAST reaction could matter (see latency, row 15). |
| 5 | Delivery % shock (S2) | Unusual delivery buying yesterday does not mark today's big movers. | 1.40x, 7/10 strata fail | moderate | Closed. Investor accumulation is a multi-day story, not intraday. |
| 6 | Corporate-action ex-dates (S5) | Mechanical ex-date moves are small and known. | 1.19x | moderate | Closed. |
| 7 | Stock futures OI build-up (S7) | New futures positions with a price move carry no intraday size information. | 1.18x, 2024 below 1 | moderate | Positioning data from end of day is stale by 09:15 (or already in the gap). |
| 8 | Stock options activity (S12) | Unusual option activity flags LOW-volatility stocks that move above their own normal, but not the day's biggest movers. | 1.26x overall; 3.4x within ATR Q1 (not pre-registered) | moderate (negative for absolute moves) | A 'relative move' objective might matter - Copilot: only via the B.2 question, not as a rescue. |
| 9 | Price-band changes (S6) | Tightened bands precede big moves, but they follow big moves and are too rare. | 2.10x; tightened 7.9x on 143 days | moderate | Mostly the 'day after a big move' confound; closed. |
| 10 | FII index-futures positioning (S11) | FII futures changes say nothing about the next day's Nifty intraday direction. | 50.1% agreement, t -0.42 | high | Market direction from EOD positioning: no edge. |
| 11 | Sector co-movement at 09:30 (S10) | Early sector moves do not tell which members will be top movers. | 1.48x, decaying | moderate | Closed. |
| 12 | Global overnight markets | Overnight world moves are already in the Indian opening gap. | R-013 | high | The gap is the summary; do not double count. |
| 13 | Breadth / Nifty / regime filters | Filters on market direction cost money in V0 live and 5-year replays. | V0 live + 5 y | moderate | Market-direction timing intraday is ~50% (also V0 3 Dec study: 54-57% to the close). |
| 14 | Intraday price styles (first-15-min direction, breakouts, pullbacks) | Following early direction on volatile names loses after costs. | R-003 -0.48%/trade t -4.6; R-001..R-005 | high | Selection (engine) works, mechanical direction rules do not. |
| 15 | Information latency (audit v1) | NSE publishes filings ~24 s after upload; our recorder adds ~4 min; big-move announcements do ~44% of their 30-min move in the first 5 min (random: 15%). | latency audit v1, n=17 big moves | weak (small sample) | The 'timing-limited' misses (R-021/R-022) are real: speed of detection is a controllable bottleneck. |
| 16 | Data access | Ownership flows (PIT/SAST/pledge), short selling, ASM/GSM, option IV are not reachable through our allowed routes. | R-023, R-027 | high | New-data path is mostly closed for now; bulk/block builds daily. |
| 17 | Research process | ~120 hypotheses; with a fixed Stage 1 screen, pre-registration and one attempt, false leads die fast and cheaply. | 12 families closed in 3 days | high | Keep the screen; spend new effort on execution/architecture, not new EOD families. |

## Synthesis (the three things the project now knows)
1. We can predict WHICH stocks will move big (engine) and WHEN some will (results), but not WHICH WAY from end-of-day data.
2. Every other end-of-day public data family we can reach adds nothing intraday - it is stale by 09:15 or already in the gap.
3. The remaining gap is TIME: information that arrives during the session is priced in minutes, and we currently see it ~4-5 minutes late.

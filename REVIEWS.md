# Review packets for the independent research director (Microsoft Copilot)

Rule 0y (owner, 6 Dec 2026): every significant conclusion gets a packet. Not approved until Copilot has reviewed it and the owner agrees.
Status per packet: OPEN (waiting for review) / CHALLENGED (answer pending) / ACCEPTED / REJECTED.

---

## R-001 (6 Dec 2026) - The current entry has no edge, and costs are larger than any intraday signal we tested - OPEN

**1. Conclusion**
The live entry (09:20 opening-range breakout on high relative-volume stocks, NSE cash, intraday) has no measurable edge.
No filter tested so far turns it profitable, because the round-trip cost (~0.15%) is larger than the edge of every price, order-flow and breadth signal tested.
Exit design changes the result a lot (the simple stop beats our complex exits on recent tick days) but cannot create an edge the entry does not have.

**2. Evidence**
- Entry judged alone (exits ignored), 6,758 historical entries 2022-2026 (1-min data, entries happen on minute boundaries): price reached +1.5R before -1R in 31-35% of trades every year; a random entry would give 40%.
- Every split tested shows the same small loss (~ -0.05R per trade) in-sample (2022-24) and out-of-sample (2025-26): relative volume, gap, stop distance, entry minute, opening-range width, market breadth, buy vs sell, re-entry.
- Opposite trade (fading the breakout) loses every year (-0.07 to -0.13R). First-hour momentum and its reverse lose every year after costs.
- 21 recorded tick days (9 Sharekhan, 12 Zerodha; ~350 stocks; 446k observations): order flow, top-of-book and full-book imbalance, 5-min volume bursts, recent returns, breadth level and slope -> next 15/30/60-min move differs by only 0.01-0.05% between best and worst decile; signs flip between the first and second half of the days.
- Same signals with real exits (1% stop; fixed target / trailing / breakeven variants): every signal negative in the second half of the tick days.
- Live paper: 17 days, about -7,500 Rs, 10 losing days; by exit reason: trades ending on a stop -37,434 Rs (57 trades), trades reaching the trail +29,985 Rs (36 trades).
- Exits on the same entries (tick replay, replay = live verified on 3 and 4 Dec): simple stop +11,228 vs live exits -4,809 over 11 tick days; about break-even (-8 Rs/trade) over 5 years of minute data.

**3. Assumptions**
- Cost 0.15% per round trip (brokerage 0.03% per side + STT, exchange, SEBI, GST, stamp duty + ~0.02% slippage per side).
- 1-minute data is valid for judging the ENTRY (decided at minute boundaries) but only a hint for exits (cannot see the order inside a minute).
- 'Liquid' = turnover >= Rs 25 cr/day; universe = Nifty 500 names available in our feed.
- Buy/sell flow classified by trade price vs previous best bid/ask (tick rule); Sharekhan days lack full-book totals.

**4. What remains uncertain**
- 21 tick days (~7 weeks, one market phase) is a small sample; results could change in other regimes.
- Not yet tested properly: sector-relative strength, pre-open order book, news/results events, lower-cost instruments (stock futures), longer holding (1-5 days), very selective trading (0-2 trades/day).
- Best lead found: 'stock moving against a weak market + more buyers than sellers in the book' = +77 Rs/trade (263 trades, positive in both halves) but only 4 of 11 days positive and ~1.3 standard errors -> not proven.
- Whether the owner's mixed exit (SIMPLE STOP for against-market stocks with support, LIVE EXITS otherwise) beats both pure exits.

**5. Next proposed action**
1. Stop tuning filters on the current entry (escape rule 0j).
2. Test, with the same strict bar (after costs, both halves of tick days, every year where 1-min data is valid): (a) the owner's mixed exit on the 12 Zerodha tick days, trade by trade; (b) cost sensitivity - which signals turn profitable at futures-level cost (~0.05%); (c) event-driven trades (news/results, relative volume >= 15x).
3. Keep the live paper engine unchanged and recording ticks; run the best lead as a shadow until >= 100 live trades.
4. Owner decisions needed before solution design: numeric profit target, maximum drawdown, capital, whether instrument/holding time may change, time budget.

**Questions for the reviewer**
- Is the cost estimate reasonable, or should we model a different broker plan?
- Is judging entries alone on 1-min data acceptable given the decision is made on minute boundaries?
- Is 21 tick days enough to reject the order-flow signals, or should they stay as shadows?

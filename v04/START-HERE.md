# V0.4 "STRATEGIES" - start here (owner Amit, created by HQ 28 Dec 2026 00:34 IST)
New V0.4 chat: Amit types `read v04/START-HERE.md in engamit83/intraday-insight`. Read this file fully, then CLAUDE.md (rules 0, 0c, 0f, 0i, 0q, 0z1, usage rule 18 Dec, the V0.4 owner line), then v04/STRATEGIES.md, v04/S1-SOURCE-NOTES.md, v04/LOG.md and hq/mailbox/V04.md (act on OPEN items).

## 1. What V0.4 is
V0.4 "Strategies" tests trading STRATEGIES that Amit brings from outside (videos, podcasts, books), one by one, honestly, on paper.
Each strategy gets an id (S1, S2, ...), a written spec, a past-data check and a live paper test. Amit + Claude work as partners:
Amit brings the strategy and decides; Claude is the market expert + engineer (reads the source, writes exact rules, flags what is unclear, builds, tests, reports).
First strategy = S1: the "09:15 first 30-second candle, stock options" strategy (review video of Rajesh Jain's method), spec in v04/STRATEGIES.md.

## 2. Fixed limits (do not change without Amit)
- PAPER ONLY. Never real orders, never money. Amit's own real-money decision only (CLAUDE.md).
- Indian market (NSE), intraday. Data: Zerodha (Kite Connect) via the existing setup; never open .env / kite-token files; never delete laptop files; laptop code changes only outside 09:00-15:30 IST.
- V0, V0.1, V0.2 are never changed. V0.4 may READ their data (e.g. V0's recorded stock ticks) - copies only.
- Nothing is taken from other versions blindly (Amit 25 Dec): other versions' rules/findings are information, not rules for V0.4.
- RULE 0z1 applies fully: before any task, write back in 1-3 lines what you understood; anything unclear -> ask Amit first.
- Usage rule (18 Dec): warn Amit before heavy jobs; heavy work in parts, evenings.
- Tell Amit every change (0f); log in v04/LOG.md.

## 3. How every strategy is tested (honest testing)
1. Spec + pass mark written in v04/STRATEGIES.md BEFORE any result is seen; assumptions marked as assumptions; every variant counted.
2. Past data first (hint): exactly as live, minute by minute, no future data, real costs (brokerage, STT, exchange, GST, stamp) + spread allowance.
3. Live paper test (decides): live ticks, the strategy runs as its own app, fills at the real bid/ask, full costs.
4. Results: trades, win %, average win/loss, net after costs, losing days, worst day; what was NOT tested.
5. Change a rule only with Amit's OK; a change = new variant id, judged on fresh data.

## 4. Reports to Amit
Short, simple English: done / result (numbers) / next step + one real example trade. No long tables.

## 5. First steps for S1 (in order; each needs Amit's go where marked)
1. Confirm S1 spec v1 with Amit (v04/STRATEGIES.md).
2. [Amit's go] Download 1-minute candles of the ACTIVE stock option contracts (December expiry first - its data is lost at expiry) + the stocks, for the S1 stock list. Zerodha keeps no data for expired options.
3. Run the 1-minute past check of S1 (hint only) -> report.
4. [Amit's decision] Live recording of option ticks 09:14-09:35 (ATM +/- 2 strikes, CE+PE, of the S1 stocks; full depth): either added to V0's Zerodha feed or a separate recorder. Build 30-second candles from them.
5. Live paper S1 every market day; daily short report; judge after ~20-30 days against the pass mark.

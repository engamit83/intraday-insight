# V0.2 DISCOVERY MAP (13 Dec 2026) - ranked next information sources / ideas
Lesson of 25 tries: only RESULTS news + a strong opening reaction carries an intraday edge (V2-A, and H12 = the same without the top-5 cap).
Price shapes, other company news, the live order book, the pre-open book, volume surges without news: all fail. So the next edges should come from
(a) MORE results-type events, or (b) NEW information that forces re-pricing. Each line = one future pre-registered test; rank = value x chance x cost.

| rank | idea | why it might work | data | cost |
|---|---|---|---|---|
| 1 | PEER SPILLOVER: when a large company reports, its listed peers re-price the same morning (results of TCS -> INFY, HCLTECH ...) | same "hard numbers" information, new stocks | NSE history (have) + a sector map (build from NSE industry names) | low |
| 2 | RESULTS UNIVERSE WIDENING: results stocks with turnover Rs 10-25 cr (now excluded) | more V2-A-type trades; check costs/spread (T1-style) | have | low |
| 3 | RESULTS CALENDAR AHEAD: board-meeting intimations give the results date days earlier -> watch-list, pre-open and opening behaviour of known reporters | better selection, fewer missed events (09:0x filings) | NSE announcements (have, kind 'Board Meeting Intimation') | low |
| 4 | DAY FILTER FOR V2-A: global cues (US close, Nifty gap) - do V2-A trades fail on big index-gap days? | cut V2-A's worst days | data/global (have) | low |
| 5 | BULK / BLOCK DEALS of the previous day (NSE publishes after close) | large informed buyers/sellers | NSE site (blocked for the shell; needs the laptop downloader) | medium |
| 6 | F&O BAN LIST / index rebalancing days | forced flows | NSE (same as 5) | medium |
| 7 | OPEN INTEREST (F&O positioning, day before) | positioning info | V0.1 built fo-compact (stock-futures OI from NSE F&O bhavcopies, commit b3e5313) - reusable (copy + V0.2 rules) | low-medium |
Rule: each idea is registered with its pass mark before any run; counted; Bonferroni bar reported.

13 Dec: ranks 1 (peers, H14) and 2 (smaller stocks, H15) tested - both FAIL. Next: rank 7 now unblocked via V0.1's F&O bhavcopy OI data; rank 3 (results calendar); rank 4 (V2-A day filter).

13 Dec 19:4x: rank 7 (OI build-up, H16) tested - FAIL. Remaining: rank 3 (results calendar from board-meeting intimations -> catch filings V2-A misses / pre-position the watch-list), rank 4 (V2-A day filter on global cues), ranks 5-6 (bulk/block deals: V0.1 now downloads bulk/block files daily - check reuse).

## 18 Dec 2026 - NORMAL-DAY PLAN (owner asked for a plan for non-results days)
Lesson so far: on days without fresh hard news, price-shape ideas earn ~+0.03R before costs and lose after ~0.13R costs. So normal-day ideas must come from
FORCED or INFORMED flows (someone must buy/sell regardless of price) or from moves big enough to beat costs. Queue (each registered before running, same bar):
| order | idea | why it might work | data | when |
|---|---|---|---|---|
| N1 | Sector leader -> laggard: when the sector's biggest stock moves strongly by 10:30, trade the same-sector stocks that have not moved yet | information spreads slowly across a sector | minute grids (have) | next session |
| N2 | Trend day: Nifty one-way move by 11:00 (efficiency ratio) -> trade the strongest / weakest stocks with the market | trend days continue; strongest stocks lead | minute grids (have) | next session |
| N3 | 52-week high/low break with heavy volume -> same direction | breakouts to new highs attract new buyers (well-known anomaly) | minute grids + daily (have) | after N1-N2 |
| N4 | F&O expiry-day behaviour (pinning / unwinding) | forced unwinding of positions | minute grids + expiry calendar (have) | after N3 |
| N5 | Index rebalancing / F&O inclusion days | forced buying/selling by index funds | needs NSE circular dates (collect) | data first |
| N6 | Previous-day bulk/block deals | large informed buyers | NSE deal history (blocked from laptop now) | data first |
Count: each idea = 1-2 hypotheses (V0.2 count 44 now) -> stricter bar as the count grows; a pass still needs the tick check and live paper before it trades.

19 Dec: rank 3 (results calendar, H29) tested - PASS as a source; used as the live fallback when evening recordings have gaps. Remaining open: N3 (52-week high/low break), N4 (expiry days), N5-N6 (data first).

20 Dec: N3 (52-week high/low break + heavy volume, H30) tested - FAIL both variants. All normal-day price-shape ideas are now closed (escape rule). Open: N5 index
rebalancing / F&O inclusion days and N6 bulk/block deals (both need data collected first); N4 expiry days only with a forced-flow definition (not a price shape).

21 Dec: H31 (results stocks with a small gap, later reaction) FAIL -0.108R - the results edge is only the opening gap reaction. Results-family extensions tried and failed:
H4 (next day), H11 (in-hours, too rare), H13, H14 (peers), H15 (small stocks), H22, H31. Open: N5 index rebalancing, N6 bulk/block deals (V0.1 records them daily only since 11 Dec - no history yet).

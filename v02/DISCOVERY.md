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

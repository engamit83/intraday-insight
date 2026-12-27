# V0.4 - STRATEGY REGISTER
Every strategy: id, source, spec (rules + assumptions), pass mark (written before results), status, results.

## S1 - "09:15 first 30-second candle, stock options" (review version)
Source: YouTube review of Rajesh Jain's 09:15-09:30 method (Hindi), checked against the full podcast + clip (notes: v04/S1-SOURCE-NOTES.md). Amit chose the REVIEW version (28 Dec 00:14).
Status: SPEC v1 DRAFT - waiting for Amit's OK. Nothing run.
Rules (from the review):
 1. Liquid STOCK options, several stocks at once; not index options.
 2. Side = colour of the STOCK's first candle (live 09:15:00-09:15:30): green -> CALL, red -> PUT. Option candle colour does not matter.
 3. Strike = at-the-money, nearest the stock price at the close of that candle.
 4. Entry = first tick where the OPTION's price breaks the HIGH of the option's own first candle, only until 09:16 (Amit 28 Dec 00:22). No break by 09:16 -> no trade.
 5. Stop = LOW of that option first candle.
 6. Target = +10% of the option entry price, full exit.
 7. Neither by 09:30 -> sell at 09:30.
 8. Size 1 lot (review: 1-2 lots).
Assumptions (not in the source; HQ's choice, Amit asked "assume first, refine on data"):
 A1 first candle with no colour (open = close) -> no trade; A2 stocks = the 20 F&O stocks with the most option volume (list fixed before the test);
 A3 expiry = current month; next month in the final week before expiry; A4 one trade per stock per day;
 A5 stop and target inside the same 1-minute candle (past data) -> count the stop; A6 fills: live buy at ask / sell at bid; past = candle price + spread/cost allowance.
Past data = 1-minute version (approximation, HINT only): first candle 09:15:00-09:15:59 (stock colour, ATM, option high/low); entry only if the 09:16 candle breaks the option's first-candle high (fill = that high or the 09:16 open if higher); stop/target/09:30 on 1-min candles.
Live = 30-second candles built from recorded option ticks (DECIDES).
Pass mark: TO BE AGREED with Amit before the first result (HQ suggestion: >= 60 live paper trades; average result after all costs > 0 with t >= 2; losing days counted and shown).

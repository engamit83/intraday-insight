# IDEA-01 - "9:15-9:30, first 30-second candle" stock-options strategy (NOT a version, NOT tested)
Source: YouTube review of "Rajesh sir's" strategy (Hindi transcript pasted by Amit, 27 Dec 2026 21:56 IST). Reviewer's rating 3.5/5.
Status: NOTE ONLY. Nothing built or tested. Amit decides next step.

## CLEAR (stated in the video / its examples)
1. Instrument: options of liquid STOCKS with liquid option contracts - NOT index options.
2. Charts: 30-second chart of the stock (spot) and 30-second chart of the chosen option.
3. Direction from the stock's FIRST 30-second candle (09:15:00-09:15:30): green -> CALL, red -> PUT.
   Video's reason: the first 30-s candle usually shows the direction of the first 15-minute candle.
4. Strike: AT-THE-MONEY, nearest the stock price at the close of that first 30-s candle.
5. Entry: BUY the option when the OPTION's price breaks the HIGH of the OPTION's own first 30-s candle (usually done 09:15-09:16).
   Confirmed by the LIC example: the stock broke its high but the call kept falling -> option high not broken -> no trade (video calls this a strength).
6. Target: +10% on the option price. Done by about 09:30 ("enter 09:16, take targets, leave by 09:30").
7. Size: 1-2 lots only (liquidity).
Examples in the video (3, no backtest): Reliance red -> put ~22 -> ~24.40 near 09:30 (+10%); KEI green -> call 5300 high ~220 -> ~242 before 09:30 (+10%); LIC big gap-down then green -> call 390, option high never broke -> no trade.

## UNCLEAR (not stated clearly - do NOT assume; Amit / original video to decide)
U1. Stop loss = "low of this candle" - the OPTION's first 30-s candle or the STOCK's? (probably the option's - a guess, not confirmed)
U2. Last entry time - must the option high break by 09:16, or any time until 09:30?
U3. If neither target nor stop by 09:30 - exit at 09:30 or hold?
U4. First candle with no colour (open = close, doji) - what then?
U5. Which stocks, how many per day, which expiry (current month?).
Also: the video's accuracy claim is inconsistent ("70%+" in one place, "50-60%" in another) and no test numbers are shown.

## Reviewer's own cons / pros (from the video)
Cons: needs very fast execution (better as an algo); stops are big vs a 10% target (one stop can erase 2-3 wins); option liquidity in the first 30 s is poor.
Pros: done by 09:30; a trade setup every day; no indicators.

## Data facts checked by HQ (27 Dec)
- Zerodha / Kite Connect: no historical data for EXPIRED option contracts (support.zerodha.com; kite.trade forum); expired futures = day candles only.
- Smallest Kite candle = 1 minute (HQ's understanding) -> 30-s candles must be built from live ticks.
- Active (current) option contracts may have candles for their short life - NOT confirmed, testable with our API.
- Honest test path: record option ticks live from now (our Zerodha feed) and paper-trade forward, or buy past data from an NSE-registered vendor (Amit's decision).

## Amit's notes (27 Dec 22:48-23:21)
- "Bigger question we need to test" - does it make money after real spreads + costs. Amit: "we will go step by step" - nothing started; HQ's test outline (record option ticks 09:14-09:35, replay each variant as its own app, pass mark first, ~20-30 days) waits for his steps. Open questions for him: who runs it (new version / HQ idea test), recording via V0 feed vs separate recorder (Zerodha login rule), stock list, test all U1-U5 variants or fix them first.
- Confirmed: trade options of SEVERAL stocks at the same time (each stock's own first candle decides its call/put; each trade small).
- Liquidity handling to include: trade only when bid-ask gap is small and enough quantity waits at the best prices (Zerodha 5-level depth); paper fills at the real bid/ask; size chosen so the order fills near the best price (speaker: 1-2 lots).

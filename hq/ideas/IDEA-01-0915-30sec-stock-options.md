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

## FULL PODCAST (Rajesh Jain, ~1 h 14 min, Hindi transcript pasted by Amit 27 Dec 23:52) - what HE says
NEW / DIFFERENT from the review video:
P1. STOCK SELECTION: NSE India website -> Market data -> Gainers/Losers -> "Securities in F&O" (not Nifty 50). "After 9:15, whichever script comes first, pick it" (he prefers selling -> Losers list). Avoid slow stocks (his example: Concor "slow"). Then check the option's depth/liquidity (WAAREE 3000 strike had no depth -> used 3100).
P2. WAIT 30 SECONDS after 09:15 - "fixed, no bravery before 30 s". He does NOT use a 30-s chart ("we don't get 30-s candles, minimum 1 minute; we watch the clock seconds"). Entry typically 09:15:40-09:16 ("40th-50th second").
P3. DIRECTION TRIGGER (Power India example): opened 35,435, made high 35,500, then broke the OPEN price downward -> "confirmed it won't go up" -> sell side = buy PUT. Also: "if the first candle is red, most of the time it stays red for 15 minutes" (green -> call).
P4. NO-ENTRY FILTER (Bajaj Finance / other examples, HQ's reading, not 100% clear in the Hindi): if today opens INSIDE the previous day's last (15:30) candle -> no entry; if it opens BREAKING it (gap) -> valid.
P5. STRIKE: ATM ONLY, never OTM ("forget ITM/OTM"); nearest strike to spot (34,885 -> 34,900; if not listed, 35,000 or 35,500); liquidity checked in market depth.
P6. OPTION ENTRY: WAAREE example - option open ~= low, entry above the option's first-minute high (56; filled 65 because no depth). Same as the review.
P7. EXIT: book profit and "say good night" by about 09:25-09:30, even if the top was missed (example: close at 73 after a high of 100 - still book and leave). He mentions "10% a day" as the idea, not a fixed target order.
P8. SIZE: single lot ("work with a single lot"); capital ~Rs 40-70k for stock options.
P9. STOP LOSS: "there is a stop loss, exit at the stop loss" - the LEVEL IS NOT GIVEN.
P10. Also says it works on Nifty "very little"; claims gold/silver/crude too. Course (paid) adds pivot points for entry/exit - not explained.
Unclear points after the podcast:
 U1 stop level - STILL OPEN (podcast gives no level; review said "low of this candle").
 U2 last entry time - partly answered: usually 09:15:40-09:16; WAAREE entry "by the 4th minute" -> no fixed cutoff stated.
 U3 time exit - ANSWERED: close by ~09:25-09:30 whatever happens.
 U4 doji first candle - STILL OPEN.
 U5 stocks/expiry - ANSWERED for stocks (F&O top gainer/loser after 09:15, not slow ones); expiry not stated (his example was an expiry day; near expiry options decay).
 NEW U6 - direction rule: candle colour (review) vs break of the open price (podcast) - are both required, or the open-price break alone?
 NEW U7 - the no-entry filter P4 (open inside the previous day's last candle) - confirm the meaning.
Unverified CLAIMS in the podcast (marketing, no data shown): "10% every day", "capital doubles in 5 days", "max 3 stop-loss days in 20, zero when I trade". Examples shown: Power India, WAAREE, Bajaj Fin, Nifty 24000 CE - all chosen after the fact.

## Third transcript (Amit 27 Dec 23:59) - relation check
- It is a ~26-min CLIP of the same Rajesh Jain podcast (word-for-word the podcast's 12:32-51:03 part: Power India, Bajaj Fin, WAAREE, ATM only, 30-s wait, exit 09:25-09:30). NO new rules.
- It contains NONE of the review's examples (Reliance, KEI, LIC). Those were the REVIEWER'S own live tests ("let's check in the live market"), so the review is most likely built on this podcast/clip - matching: "first red candle usually stays red for 15 min", "enter ~09:16, good night at 09:30", ATM, stock options not index.
- Review-only additions (not said by Rajesh in either transcript): 30-second chart, fixed +10% target order, stop = low of the first candle.

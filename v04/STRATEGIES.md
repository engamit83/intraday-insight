# V0.4 - STRATEGY REGISTER
Every strategy: id, source, spec (rules + assumptions), pass mark (written before results), status, results.

## S1 FINAL - DECIDED BY AMIT 28 Dec 2026 12:24 ("make this rules"), from all 3 transcripts together (review + podcast + clip). THIS IS THE RULE SET V0.4 FOLLOWS.
Everything below this block (spec v1, assumptions, HQ suggestions, variants) is HISTORY / background only. Where it differs, this block wins.
 1. Stocks: F&O stocks only, from the top 5 gainers + top 5 losers after 09:15 (% vs previous close) (podcast).
 2. Skip SLOW stocks - Concor is the ruler (podcast's only example): a stock whose average daily move (high-low %) over the last 10 days is <= Concor's = slow = skip.
 3. Wait 30 seconds: no trade before 09:15:30 (podcast).
 4. No-trade filter: today's open INSIDE yesterday's last (15:29) 1-minute candle = no trade; a gap open is allowed (podcast).
 5. Side: first 30-s stock candle green = buy CALL, red = buy PUT (review; same signal as the podcast's break of the open).
 6. Strike: at-the-money only; if it has no buyers/sellers waiting, the next strike (podcast WAAREE 3000 -> 3100).
 7. Entry: when the option goes above its own first-candle high, by 09:16 (review + podcast + Amit 00:22).
 8. Stop: the option's first-candle low (review).
 9. Exit: +10% target, else sell by 09:30 (review + podcast).
10. Size: 1 lot per stock.
FIX IDEAS - CLAUDE SUGGESTION - NOT DECIDED BY AMIT (Amit 28 Dec 14:00: "remind me later the fix ... after we get proper idea live trades lets see if ur fix remain the same or it changes"):
 Problem 1 (past test): average loss 2,695 > average win 2,314 because the stop is often 20-30% away vs a +10% target.
   1a skip a trade if the stop is further than the target; 1b stop at -10% (same as the target); 1c target = stop distance (e.g. 20%/20%).
 Problem 2: slippage - at 1% worse prices the profit is gone.
   2a skip if the option's bid-ask gap at entry > ~1%; 2b buy slightly below the ask (count unfilled trades); 2c prefer higher-priced options (smaller % gap).
 NO live change now. At the 15-day review: re-check on the recorded live ticks + order book whether the problems are still there (live 30-s candles may already give
 smaller stops) and whether the fix ideas still look right or change; show Amit the numbers; he decides. Reminder scheduled with the lot-size check.
LOSER GROUPS (past test, 37 losing trades, -Rs 99,715; Amit 16:26 "make all groups so each has its unique issue and solution") - [OLD DATA - hint], fixes = CLAUDE SUGGESTION - NOT DECIDED:
 E never went up after entry (false break), avg stop 25% away: 16 trades -50,781 -> fix: quick exit if no follow-through (e.g. still below entry at 09:18), or confirm the break first.
 D small rise 2-5% then faded, avg stop 24% away: 10 trades -29,219 -> fix: cap the stop at -10% (or skip trades whose stop is > 10% away).
 C rose >= 5% then came back: 6 trades -11,886 -> fix: protect profit - at +5% move the stop to the entry price (no-loss).
 A option side against the stock's day move (gainer + red candle -> put, loser + green -> call): 5 trades -7,830 -> fix: skip when candle colour disagrees with the list side.
 To re-check on live 30-s data at the 15-day review (reminder set); Amit decides.
 RANK ANGLE (past): gainers #1-#5 all made money (+51,475); losers list lost (-30,889): loser #1 -23,904, #3 -2,648, #4 -15,105; #2 +9,523, #5 +1,245.
 PAST ANGLES (Amit 16:38, all 89 trades, [OLD DATA - hint]): strong = list (gainers 53 tr -> +51,477, 26% lost; losers 36 tr -> -30,888, 63% lost; losers list lost in BOTH halves? 1st half +1,464, 2nd -32,351),
 stop distance (<=10% +29,935; 10-20% +19,072; >20% -28,418; losers list + stop>20% = 17 tr -42,231), candle disagrees with list (7 tr, 5 lost, -3,431).
 Weak/noise: stock move size, option price, ATM vs next strike, with/against market breadth, strong vs mixed day, weekday (samples too small, no reason).
 Groups check: after-entry groups (E/D/C/A) = HOW a trade lost; before-entry angles (loser list, stop>20%, candle disagrees) = WHAT it looked like before entry (possible filters). Both kept; live report tags both.
 AMIT 28 Dec 16:46 (decided): "we will go with ur suggestion for the grp and also chk live trades ... which grp the losing trade belong to and then will discussion on solution as suggested by u and me both and then make the rule to remove or decrease the loss"
 -> groups = before-entry angles (loser list, stop >20%, candle vs list) + after-entry groups (false break, small rise then fell, gave back profit); every live losing trade tagged daily; at the review Amit + Claude discuss fixes; rule made only then.
 CAPITAL (Amit 16:48-16:58): past test used avg Rs 1.13 lakh/day, max Rs 2.19 lakh (9 Dec). Rs 1 lakh versions (past, hint): biggest movers first 63 tr +11,166; + skip trade > Rs 40k 69 tr +20,890; + skip > Rs 25k 51 tr -16,476.
 AMIT 16:58: "let the trade go on daily basis and also chk this angle of 1lac as capital, so i can make start with it" -> live S1 unchanged (all trades); daily report also shows the Rs 1 lakh version (biggest movers first, skip > Rs 40k, stop at Rs 1 lakh used); judged at the 15-day review.
 FINAL WEEK ADDED (28 Dec 17:3x, Jan contract, 22-28 Dec, 4 days, [OLD DATA - hint]): 6 trades, 33% wins, NET -2,655 (0.5%) / -4,208 (1%); per day 22 Dec -1,329, 23 Dec -3,013, 24 Dec no trade, 28 Dec +1,687.
 ALL PAST DAYS (25 Nov-28 Dec, 23 days): 95 trades, NET +17,934 at 0.5% slippage.
 LIVE DAY 1 PER-TRADE CHECK (29 Dec, 15 losers, from ticks) [TICK, 1 day]: in 7 of 15 (PIIND, SBICARD, INDIGO, SBILIFE, ANGELONE, BAJAJFINSV, TATASTEEL; -7,887) the STOCK was within 0.1% of its entry level or
 in our favour at the exit, yet the option trade lost -> cost of the bid-ask gap (buy at ask, sell at bid; e.g. PIIND gap 28.8%, SBICARD 11.7%). Not visible in the past test (no bid/ask there).
 NEW GROUP F "price gap" = ADDED on AMIT 29 Dec 10:43 (new group only when nothing fits) (definition: stock at exit <= 0.1% against us, trade lost). F is checked first, then A, C, D, E. The fix for F is still CLAUDE SUGGESTION - NOT DECIDED.
 TIME TO +10% (Amit 29 Dec 15:40 asked): PAST [OLD DATA - hint, 95 trades, 1-min]: 51 reached +10%; in the 09:17 candle 33 (64%), by end of 09:19 43 (84%), by end of 09:22 48 (94%), last 09:28. Trades still open after the 09:20 candle:
 43, of which 7 reached +10% later, 43 together net -68,243. Time exits at 09:30: 29, 3 small wins, -60,494. LIVE day 1 [TICK]: BAJAJ-AUTO 2 min 41 s, TVSMOTOR 11 min 7 s, CANBK 1 min 18 s; INFY, RELIANCE won at 09:30 without +10%.
 IDEA (CLAUDE SUGGESTION - NOT DECIDED, not tested): an earlier time exit around 09:20 instead of 09:30.
 EARLY TIME EXIT TEST - SPEC WRITTEN BEFORE THE RUN (AMIT 29 Dec 15:48 "make this also one of the critera for testing and yes pls test it for past data, and let this test also run as background seperately"):
  same 95 past trades, same entry/stop/target/costs, only the last-sale time changes. PRIMARY = 09:20; also shown 09:18, 09:19, 09:22, 09:25; baseline 09:30 (must reproduce +17,934).
  PASS MARK for 09:20: better net than 09:30 at 0.5% AND 1% slippage, better in BOTH halves (to 8 Dec / after), no extra losing days. Hint only (1-min candles).
  RESULT [OLD DATA - hint] (v04/tools/s1-time-exit.py, 95 trades, 22 trade days; baseline reproduced +17,932): 09:20 = +36,870 (+18,938 vs 09:30, 1.5 SE), at 1% slippage +12,651 vs -6,179; half 1 +43,521 vs +38,319,
  half 2 -6,651 vs -20,386; losing days 9 vs 12 -> ALL PASS MARKS MET, but < 2 SE (can still be luck) and half 2 still loses. Others: 09:18 +32,538, 09:19 +36,462, 09:22 +42,927 (2.4 SE), 09:25 +36,555 (2.5 SE): every earlier time beat 09:30.
  LIVE DAY 1 [TICK]: main no change (-3,918), background -17,366 vs -13,121 (worse: TVSMOTOR and RELIANCE winners cut). Runs daily as a separate background test; board v04/results/live/WHATIF.md. Live rule stays 09:30; Amit decides at the 15/30-day review.
 PATH +5% -> +10% (Amit 29 Dec 15:54; v04/tools/s1-path-5to10.py) PAST [OLD DATA - hint]: 61 of 95 trades touched +5%; 51 went on to +10% (34 inside the same minute, 17 later), 10 failed. Of the 17: 6 reached it in the very next minute (no full candle between),
  11 swung below +5% on the way, 2 of them to the buy price or below (KEI -0.8%, MCX 14 Dec -0.3%). Of the 10 failures 9 fell to the buy price or below. -> supports testing "at +5% stop to the buy price": saves 9 failures, would cut 2 winners. NOT TESTED in Rs yet.
  LIVE 29 Dec [TICK]: BAJAJ-AUTO dipped to about +4% then reached +10%; MCX (main) fell from +7.4% to -7% (stop).
 DIP TO THE BUY PRICE, THEN RISE (Amit 29 Dec 16:19; v04/tools/s1-dip-then-rise.py) PAST [OLD DATA - hint, certain dips only]: 52 of 95 fell to the buy price or below after entry, 19 of them rose to +5% later and 12 to +10%.
  By depth: 0 to -5% 19 trades, 11 later +5%, 7 later +10% | -5 to -10% 11 trades, 8 / 5 | below -10% 22 trades, 0 / 0, net -80,744. (4 of 51 winners may have a hidden in-minute dip <= -10%.)
  STOP MAX -10% (same 95 trades, live rule +17,932, losing days 12): worst case +24,060 (losing days 10, 5 winners become losers, half 1 worse), best case +40,319 (losing days 7). LIVE 29 Dec [TICK]: 3 of the 6 that touched +5% had dipped first
  (BAJAJ-AUTO -8.7%, TVSMOTOR -3.0%, RELIANCE -2.8%); 3 trades went below -10% (TCS, PERSISTENT, PIIND), none recovered. So: exiting at the buy price right after entry would kill winners; a -10% limit is the sensible line to test. NOT DECIDED.
 4 SEPARATE DAILY BACKGROUND TESTS - AMIT 29 Dec 16:42 "Yes pls start as daily test from tomorrow all 4, lets it be separate test". SPEC WRITTEN BEFORE THE RUN. Each alone, on the SAME live trades (main and background apart), live rule unchanged, 1 lot, full costs:
  GAP5  skip the trade if the buy-sell gap at entry is > 5% (a skipped trade = Rs 0, its slot stays empty).
  SIDE  skip the trade if the candle colour disagrees with the list (gainer + PUT, loser + CALL).
  BE5   once the option trades at +5% over our buy price, the stop moves to the buy price (sold at the bid when it trades there or below).
  CAP10 stop = first-candle low, but never more than 10% below our buy price.
  Plus T0920 (early time exit 09:20, started 29 Dec 15:48). Day 1 (29 Dec) is where the ideas came from -> shown, but NOT counted as proof; counting starts 30 Dec.
  PASS MARK at the 15/30-day review: better net than the live rule after costs, better in both halves, no extra losing days, > 2 SE; 5 ideas run side by side, so one good result alone can be luck. One rule change at a time; Amit decides.
  BUILT + CHECKED 29 Dec: replay of the live rule = live on 20 of 20 trades. Past check [OLD DATA - hint, 95 trades, live rule +17,932, losing days 12] (v04/tools/s1-fix-past.py): SIDE +19,676 (losing days 11); BE5 -6,852 to +25,625
  (1-min candles cannot decide it, only ticks can); CAP10 +24,060 to +40,319; T0920 +36,870; GAP5 not testable (no bid/ask in old data).
 METHOD (Amit 16:37): look at every loss from many angles, put each in a group with one cause; live report tags every losing trade (group, list + rank,
 stop size, option price) so the 15-day review starts with sorted live losses; fixes decided then by Amit.
LOT-SIZE NOTE (Amit 28 Dec 12:51 "write this down and note it and trigger it to me later when the correct time has come"):
 The '1 lot' in the videos is a LIQUIDITY limit (thin order book in the first 30 s after 09:15; review: 1-2 lots, podcast: single lot, Rs 40-70k), not a human-speed limit.
 The live recorder saves the 5-level order book on every tick -> at the 15-day review, measure per stock how many lots would have filled at the shown price
 at our entry/exit moments; if a stock regularly fills more, bring Amit the numbers. Rule stays 1 lot until Amit decides. Reminder scheduled for the 15-day review.
EXAMPLE (agreed with Amit 12:15-12:25; real past-test trade 21 Dec, two skips made up to show the rules):
 09:15:30 KALYANKJIL is down 2.9% (top losers list); not slow; today's open was outside yesterday's last candle -> allowed.
  First 30-s candle RED -> buy PUT; ATM 700 PE has buyers/sellers; its first candle high 14.50, low 12.80.
 09:15:40 the put goes above 14.50 -> buy 1 lot at 14.57 (paper). Stop 12.80, target +10% = 16.03.
 09:17 the put reaches 16.03 -> sold at target -> +Rs 1,658 after all costs.
 Same morning: CONCOR up 1.5% but slow -> no trade; stock X whose put never goes above its first-candle high by 09:16 -> no trade.
 09:40 short report: trades, wins, profit/loss after costs, one example like this.
HOW WE DO IT: one strategy only (no podcast version, no fix variants, no extra studies unless Amit asks); past test once (hint); live paper every market day;
at 15 and 30 live days ONE answer: profit after all costs, yes or no - then fix only the biggest flaw (with Amit).

## S1 - "09:15 first 30-second candle, stock options" (review version)
Source: YouTube review of Rajesh Jain's 09:15-09:30 method (Hindi), checked against the full podcast + clip (notes: v04/S1-SOURCE-NOTES.md). Amit chose the REVIEW version (28 Dec 00:14).
Status (28 Dec 11:48): SPEC v1 CONFIRMED BY AMIT 28 Dec 11:46 (6 decisions below, written before any result was seen). Live paper task installed (28 Dec: no data, no login by 09:20). Slow cut 1.5% is still provisional until the Concor check. December past data downloaded; past test run (RESULT 1 below). Sections below: rules, assumptions, stock selection, P4 filter, day-1 filters, fix candidates F1/F2, where each item is tested, rank cut-off study, past-data mapping, pass mark.
AMIT'S 6 DECISIONS (28 Dec 11:46, V0.4 chat) - these win over any older line below:
 D1 Stock picking: BOTH - podcast way (top gainers/losers) = MAIN test; busiest options (A2) = comparison only.
 D2 Count: top 5 gainers + top 5 losers a day; the rank cut-off study stays.
 D3 Full podcast version: YES, tested side by side (id S1-P, below).
 D4 P4 confirmed: today's 09:15 open inside yesterday's 15:29 candle (low..high) = no trade; tested with and without.
 D5 PASS MARK: at least 60 live trades, average profit per trade above 0 after all costs, losing days counted and shown. Past test = hint only.
 D6 Spec v1 (rules 1-8 + assumptions below) is OK.
S1-P (full podcast version) - separate variant, NOT built yet: side = break of the stock's open price (P3); entry above the option's first-minute high (P6);
 no fixed target, sell by 09:25-09:30 (P7); P4 filter on; ATM only; 1 lot. OPEN - ask Amit before building: the stop level (the podcast gives none) and the exact exit minute.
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
STOCK SELECTION - discussed with Amit 28 Dec 01:26-01:42 (HQ chat):
 - Podcast way (P1) = the main candidate: after 09:15, % change vs previous close of all F&O stocks -> top gainers / top losers (same as NSE "Securities in F&O"
   list; adjust previous close on dividend/bonus/split days). Past: 09:15 minute vs previous close; live: 09:15:30 ticks. A2 (top 20 by option volume) kept
   only as a comparison. DECIDED 28 Dec 11:46: D1 + D2 above.
 - Amit 01:54: the slow-stock rule is PART OF THE STRATEGY AS GIVEN (podcast) -> settled in the PAST-DATA test (what Rajesh meant by 'slow', Concor as the anchor),
   slow stocks removed BEFORE live paper starts; live uses the filter from day 1 (not a later fix).
 - SKIP SLOW STOCKS (Amit 01:42 "remember to find such stocks and skip"): podcast gives only one example (Concor = "slow"), no definition. TODO: measure
   Concor's usual daily range + 09:15-09:30 move vs fast stocks in the downloaded data, propose a cut-off (e.g. 10-day average high-low range < ~1.5% -> skip),
   chosen with EARLIER days only, marked as OUR rule; confirm with Amit before the test.
 - Also skip when the ATM option has too few buyers/sellers (past: option volume/OI; live: 5-level depth, bid-ask gap).
PODCAST NO-ENTRY FILTER (P4) - Amit 28 Dec 01:47: "keep in mind; after testing decide whether to keep it". Every S1 test runs WITH and WITHOUT it;
 kept only if it clearly improves the result after costs (pass mark set before results). Definition (CONFIRMED by Amit 28 Dec 11:46):
 no trade if today's 09:15 open is INSIDE yesterday's last 1-minute candle (15:29-15:30 low..high); a gap open (outside it) is allowed.
 Other podcast-vs-review differences (direction = break of the open price, no fixed target / exit by 09:25-09:30, no stop level given, no 30-s chart):
 Podcast version next to S1: YES (Amit 28 Dec 11:46, D3 / S1-P).
AGREED WITH AMIT 28 Dec 01:59 - FROM LIVE DAY 1 (part of the strategy as given, settled in the past-data test):
 (a) skip slow stocks (Concor anchor); (b) skip illiquid ATM options - use the nearest liquid strike if needed (podcast WAAREE 3000 -> 3100);
 (c) no entry before 09:15:30 (podcast "no bravery before 30 s"); (d) stock options only, no index options.
FIX CANDIDATES (from the review's warnings) - tested on PAST DATA and run SIDE BY SIDE in live paper; judged at the 15/30-day reviews, then Amit decides how to tailor (Amit 02:00):
 F1 spread filter: skip if the option bid-ask gap > ~1-2% of its price (level chosen on past/live data before judging);
 F2 stop-size filter: skip if the stop distance (entry - option first-candle low) is bigger than the +10% target (e.g. entry 100, stop 85, target 110 -> skip).
 Amit 02:01: F1 + F2 tested on past data AND live (15/30-day reviews), then tailored. NOTE: F1 needs bid/ask -> NOT in past 1-min candles -> F1 = LIVE ONLY; F2 = past (hint) + live.
WHERE EACH ITEM IS TESTED (agreed with Amit 28 Dec 02:02):
 main S1 rules: past = hint (1-min) | live = DECIDES (30-s) ; stock picking (top gainers/losers): past + live ;
 slow stocks: DECIDED on past data, applied from live day 1 ; illiquid options: past partly (volume/OI) | live fully (depth) ;
 no entry before 09:15:30: past approx | live exact ; P4 gap filter: past + live, with and without ;
 F2 stop-size: past hint + live (15/30-day reviews) ; F1 spread: LIVE ONLY ; costs: past estimated | live real.
RANK CUT-OFF STUDY (Amit 28 Dec 02:32): every stock that fits the rules is paper-traded in the background (s1-all-DAY.csv), not only the top 5+5.
 Measure result by RANK in the gainers/losers list (1, 2, 3 ...) -> find where stocks stop earning; keep the ranks above that line, drop the rest
 (e.g. ranks 1-8 earn, 9+ lose -> take 8 a day). Judged at the 15/30-day reviews (live) + on past data as a hint.
Past data = 1-minute version (approximation, HINT only): first candle 09:15:00-09:15:59 (stock colour, ATM, option high/low); entry only if the 09:16 candle breaks the option's first-candle high (fill = that high or the 09:16 open if higher); stop/target/09:30 on 1-min candles.
Live = 30-second candles built from recorded option ticks (DECIDES).
Pass mark: AGREED 28 Dec 11:46 = D5 above (>= 60 live trades, average per trade > 0 after all costs, losing days counted). Written before the first result.
RESULT 1 - PAST TEST (HINT ONLY, run 28 Dec 11:48 on the laptop, 1-minute candles, Dec contract, 19 days 25 Nov-21 Dec, file past\s1-past-report.txt):
 BASE top 5+5: 94 trades, 61% wins, net Rs +13,725 (avg +146) at 0.5% slippage each side; Rs -9,820 (avg -104) at 1.0%. Losing days 8/19 (0.5%), 10/19 (1.0%), worst day -14,156.
 Not proven: day-level t = 0.47 at 0.5%. Avg win +2,263 vs avg loss -3,115. Exits: 54 target, 14 stop, 26 at 09:30. Calls +38,804 (61), puts -25,080 (33).
 F2: +21,010 but only 15 trades (84% of base trades have a stop further than 10%) - too few to judge.
 Ranks: 1-2 lost, 3-20 earned, 21+ lost - small samples, no cut-off chosen from this.
 CONCOR CHECK: Concor's avg 10-day range was 1.92-2.46% (mean 2.19%), so the 1.5% cut never skips it -> cut-off must be re-decided with Amit (median F&O stock 2.65%).
 NOT tested: 30-s candles, P4, F1, real bid/ask fills, busiest-options comparison (A2), S1-P.

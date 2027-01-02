# V0.4 ONE PAGE - read this BEFORE every answer, test or report (Amit 30 Dec 14:40; rebuilt 14:5x after Amit 14:52)
FROZEN until 19 Jan 2027 (Amit 2 Jan 18:07): read v04/FREEZE.md - test list, daily steps, report format.
OUR WORK (Amit 14:52): 1 make exact rules from BOTH scripts (podcast = overall, reviewer = exact details) -> 2 check whether the reviewer's cons are true -> 3 remove them with testing. PAPER ONLY.
P = Rajesh podcast minute, R = reviewer minute.

AIM (AMIT 2 Jan 2027 17:56): "Our aim is trade every day plus not losing any trade of any day" -> each report shows days with a trade, losing trades, losing days.

## THE 10 RULES - LOCKED 30 Dec 2026 15:0x (given to Amit 15:07; he asked 15:08 "what will u do to not divert from this rules"). Changed ONLY by Amit's own words.
1 only stock options, only liquid ones (R1:16, R1:22)
2 after 9:15 the first stock on the F&O gainers/losers list; he prefers losers (P18:21-19:22). "First" = our reading of his words
3 skip if it opened inside yesterday's last candle (P43:14)
4 wait for the first 30 seconds (P20:14)
5 first 30-s candle red = put, green = call (R1:51, P20:33)
6 at-the-money at the close of that candle; AT LEAST 7 BUYERS WAITING for that option, if less = next strike that has 7 or more (R2:10, P51:28; the number 7 = AMIT 2 Jan 2027 17:31 from our testing, not from the scripts)
7 buy when the option goes above the HIGH of its own first 30-s candle, by 9:16 (R2:34, R2:42)
8 stop = LOW of that same option candle (R3:58)
9 sell at +10%, or by 9:30 (R2:49, P50:53)
10 one lot, never more than 2 (P52:52, R6:48)
Notes: slow stocks = a preference, not a ban (P19:28-19:36). No colour in the first candle = no trade (ours).
LOCK: a test of a change runs as a separate named version, never inside the main one. Every trade in the report shows rules 1-10 passed / failed. A failed rule = program fault, told the same day, trade not counted.

OPEN, decided by testing: how much liquidity is enough | one trade a day (P17:36) or several stocks (R5:24; on his example day he shows two stocks, POWERINDIA and WAAREE, P49:58, 50:26) | how many from the list | exact line for slow | first stock gives no entry.
NOT IN ANY SCRIPT, ours: next month's option near expiry (he shows a trade on expiry day itself, P29:22); no trade if the first candle has no colour.

## LIVE PROGRAM vs THIS PAGE (checked 30 Dec 15:1x) = SAME strategy, needs REPAIR, not a new one
F1 [TICK] first 30-s option candle measured wrong: the program uses only the prices it receives (about 1 a second) and misses highs/lows in between -> wrong in 44 of 90 trades (main 5 of 8). Fix: use the exchange's own high/low field at 09:15:30. Main with the true candle: 29 Dec -3,918 (same), 30 Dec -14,707 instead of -9,948.
F2 liquidity check too weak (one buyer + one seller is enough) | F3 5+5 stocks is ours, he takes the first on the list | F4 next-month option near expiry is ours | F5 slow = hard ban with Concor's range is ours | F6 background part ignores rules 3 and 4.
Third script (26-min clip) = same words as podcast 12:32-51:03, no extra rule (word-by-word comparison 30 Dec).

RULE 3 DETAIL (30 Dec 15:3x, tools/rule3-candle-length.py) [PODCAST + DATA]: "last candle" = 15-MINUTE candle 15:15-15:30, not 15:29. Evidence: he switches to the 15-min chart (P32:33) and the prices he reads for 1 Feb (P36:05: 18990 / 19000 / 18630) = POWERINDIA real 09:15-09:30 candle exactly; no change of chart said before 43:14; Bajaj Finance 1 Feb open 930.8 is inside (926.25-933). That example fits every length, so it alone proves nothing.
F7 live program uses the 15:29 1-min candle -> change to 15:15-15:30. Effect 29+30 Dec: main 8/8 outside either way (no change); background inside 31 of 82 instead of 22 (1 no data). STILL OPEN: full low-high (used) or only open-close; his example fits both.

SEPARATE TEST "5+5" (AMIT 30 Dec 15:34: "we will make a chnage a bit or a seperte test, where we will take as before 5 +5 stocks gainers and losses - and apply all rules on these stocks"): top 5 gainers + top 5 losers after 9:15, rules 1 and 3-10 on each stock, one lot each; gainers and losers shown separately. Runs next to the main "first stock" version, never mixed. CLAUDE'S READING (told to Amit 15:35): a stock that fails a rule is dropped, not replaced by number 6.

REPAIR DONE 30 Dec 15:4x: app/s1-rules10.mjs (separate program, runs right after s1-live.mjs at ~09:42 on the morning's recorded ticks, second by second, no future data) -> r10-report-DAY.txt. Versions: MAIN first loser | MIRROR first gainer | 5+5 | tests NEXT (next on the list) and gap limit 2/3/5/8%.
RULE 6 CHANGED BY AMIT 2 Jan 2027 17:31: "Yes 7 buyers or more if less then we find strikes correct which has 7 buyers or more". First paper day Mon 4 Jan 2027. Exact check at 09:15:30: 7 or more buy orders on the 5 best prices together + 1 lot of buyers and of sellers + gap up to 5% + already traded; else the next nearest strike (at most 3 strikes = CLAUDE'S SETTING; 5 or all strikes tested 2 Jan: nearly the same, 17,328 against 17,823); none = no trade. Same for puts and calls. The rule 6 as it was before runs daily as "OLD RULE 6"; compared on new days at the 19 Jan review. Old minute data has no buyer count, so the old-days test cannot check it.
CLAUDE'S SETTINGS, not from the scripts, until testing decides (30 Dec; 5% accepted by Amit 31 Dec): gap limit 5% + at least 1 lot of buyers and of sellers + option already traded; at most the 3 nearest strikes; open exactly on the candle edge = inside.
Two separately written programs (JS + tools/r10-second-check.py) agree on all 20 stocks of 29 + 30 Dec. Third check with Zerodha's own 1-minute option candles: open (tools/r10-check-days.bat; also runs by itself every morning).
RESULT [TICK]: MAIN no trade on both days (29 TATACONSUM rule 6, 30 DIXON rule 7); MIRROR no trade (29 COROMANDEL rule 3, 30 BANDHANBNK rule 6); 5+5 = 3 trades, 1 win, -5,582 (29: BAJAJ-AUTO +1,580, INDIGO -1,467; 30: BSE -5,695). 29 Dec used the January option because the December one (expiry day) was not recorded.
F4 also fixed in s1-live.mjs: nearest expiry always (first effect ~18 Jan). Undo: *-before-10rules files in app.

RULES 7+8 CANDLE CONFIRMED 31 Dec: high/low = the wider of the exchange field and the received prices, equal to or holding Zerodha's own 1-minute candle on 76 of 76 options. F1 confirmed (old way wrong on 51 of 76). Running results: results/live/R10.md.

AMIT 31 Dec 10:03: "I have taken 5% but will u be able to find out enough number of buyers n sellers ... will u able to find out from test" -> gap limit 5% = accepted by Amit; "enough buyers and sellers" tested daily: at least 1 / 2 / 3 / 5 lots waiting on both sides at 09:15:30 (live uses 1 lot). Other gap limits stay as a report line only.

WHAT THE SCRIPTS SAY ABOUT "ENOUGH BUYERS AND SELLERS" (AMIT 31 Dec 10:48 "interate thru the scripts and see if we have the answer always refer the spec"; both scripts searched 31 Dec):
- NO NUMBER in either script (no lots, no gap %).
- R1:22 choose stocks that are well liquid, whose option contracts are liquid and move well; R6:27-6:41 trouble comes when you do not choose stocks whose options are USUALLY liquid -> liquidity is a STOCK CHOICE MADE BEFOREHAND. We check it only at 09:15:30 = GAP IN OUR RULE 1, to test: a list of usually liquid option stocks made from earlier days.
- P51:28 at WAAREE 3000 he sees no depth (price stands still: 3, 3, 3...) -> takes 3100. = our "next strike".
- P52:05-52:13 option high 56, no depth, he gets in only at 65 and still earns (91-100) -> a worse price is accepted, trade not dropped. P52:37 "even 30 of the 40 is fine".
- P52:52, R6:48 only 1 lot (2 at most) because of this.
SIGN NOT IN OUR RULES: P47:55-48:26 + P51:54 the good option has OPEN = LOW (almost same) -> keeps rising. First look, 61 trades, tools/r10-open-low.py: low within 0.2% of open 28 trades 12 wins -6,677 | 1% 37 / 19 / +2,039 | 2% 41 / 23 / +5,186 | more than 2% 20 / 10 / -7,895 -> unclear, test further; he describes it on charts, does not call it a must.

## THE REVIEWER'S CONS (script re-read 30 Dec 16:0x, AMIT 16:02 "note that down properly") and what our data says so far [TICK, 29+30 Dec, all F&O stocks that passed the 10 rules: 48 trades, 26 wins, -9,936; TWO DAYS = far too few to decide]
C1 needs fast action, also in several stocks (R5:16-5:30): buy signal comes 6-12 s after 09:15:30 -> TRUE by hand, no problem for a program (buying 5 s late cost -0.2% / +1.2% on the two days)
C2 stops are big, one stop can take the profit of 2-3 trades, "big red flag" (R5:30-5:56); risk bigger than the 10% reward (R7:39-7:56): average win 1,283, average loss 1,969 = one loss takes about 1.5 wins -> TRUE, smaller than he says
C3 very hard by hand: read market, open call/put charts, buy at the right price in 30 s (R6:05-6:27, R8:20-8:35) -> TRUE by hand, solved by the program
C4 options not liquid enough in the first 30 s (R6:27-6:41): 176 of 267 stocks had no good option at 09:15:30 -> TRUE, strongly
C5 profit on the screen is hard to book, only 1-2 lots (R6:41-6:55): sellers at our price = 1 lot in the middle trade, fewer than 2 lots in 34 of 48 -> TRUE
His claims for the strategy: right 70%+ (R5:51), later 50-60% (R7:30). Ours: 26 of 48 = 54%.

## LOSS GROUPS OF THE 10-RULE VERSION (AMIT 16:02 asked for groups; the group list = CLAUDE'S SUGGESTION). One losing trade = one group = one cause = one fix; fixes are tested later as separate versions.
G1 price gap (con 4): stock not against us, option still lost | G2 gave back: was up 5%+ then lost | G3 big stop (con 2): stop more than 10% away | G4 false break: small stop hit, never up 5% | G5 no move: still losing at 09:30
Background 29+30 Dec, 22 losing trades: G1 6 = -4,326 | G2 4 = -8,675 | G3 2 = -11,106 | G4 7 = -12,612 | G5 3 = -6,598

PAST TEST WITH THE 10 RULES: tools/r10-past.mjs + .bat (15-min candles from Zerodha, then local files) -> data\s1\r10-past-report.txt. Before 7 Dec 2026 the last 15-min candle is 15:00-15:15 (trading ended 15:15). HINT ONLY.

## HOW CLAUDE ANSWERS (no exceptions)
A. Numbers and picks come only from the program or a script run on recorded data, never from memory or by eye.
B. Each trade shows the 10 rules as passed / failed / NOT CHECKED. One NOT CHECKED -> "not confirmed", no result given.
C. Every statement is one of: PODCAST (minute) / REVIEWER (minute) / FROM TESTING (numbers) / CLAUDE'S SUGGESTION.
D. What a report does NOT cover is written at its top.
E. No new idea or variant outside the open points and the 5 cons, unless Amit asks.
F. A wrong number is corrected in the next message, with what it changes.

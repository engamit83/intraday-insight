# V0.4 ONE PAGE - read this BEFORE every answer, test or report (Amit 30 Dec 14:40; rebuilt 14:5x after Amit 14:52)
OUR WORK (Amit 14:52): 1 make exact rules from BOTH scripts (podcast = overall, reviewer = exact details) -> 2 check whether the reviewer's cons are true -> 3 remove them with testing. PAPER ONLY.
P = Rajesh podcast minute, R = reviewer minute.

## THE 10 RULES - LOCKED 30 Dec 2026 15:0x (given to Amit 15:07; he asked 15:08 "what will u do to not divert from this rules"). Changed ONLY by Amit's own words.
1 only stock options, only liquid ones (R1:16, R1:22)
2 after 9:15 the first stock on the F&O gainers/losers list; he prefers losers (P18:21-19:22). "First" = our reading of his words
3 skip if it opened inside yesterday's last candle (P43:14)
4 wait for the first 30 seconds (P20:14)
5 first 30-s candle red = put, green = call (R1:51, P20:33)
6 at-the-money at the close of that candle; too few buyers/sellers = next strike (R2:10, P51:28)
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
CLAUDE'S SETTINGS, not from the scripts, until testing decides: gap limit 5% + at least 1 lot of buyers and of sellers + option already traded; at most the 3 nearest strikes; open exactly on the candle edge = inside.
Two separately written programs (JS + tools/r10-second-check.py) agree on all 20 stocks of 29 + 30 Dec. Third check with Zerodha's own 1-minute option candles: open (tools/r10-check-days.bat; also runs by itself every morning).
RESULT [TICK]: MAIN no trade on both days (29 TATACONSUM rule 6, 30 DIXON rule 7); MIRROR no trade (29 COROMANDEL rule 3, 30 BANDHANBNK rule 6); 5+5 = 3 trades, 1 win, -5,582 (29: BAJAJ-AUTO +1,580, INDIGO -1,467; 30: BSE -5,695). 29 Dec used the January option because the December one (expiry day) was not recorded.
F4 also fixed in s1-live.mjs: nearest expiry always (first effect ~18 Jan). Undo: *-before-10rules files in app.

## THE REVIEWER'S CONS - each: is it true on our data? then how to remove it
C1 needs very fast action (R5:16) | C2 stops are big: one stop can take 2-3 wins (R5:30-5:56, R7:48) | C3 very hard by hand (R6:05) | C4 poor option liquidity in the first 30 s (R6:27) | C5 only 1-2 lots (R6:48)

## HOW CLAUDE ANSWERS (no exceptions)
A. Numbers and picks come only from the program or a script run on recorded data, never from memory or by eye.
B. Each trade shows the 10 rules as passed / failed / NOT CHECKED. One NOT CHECKED -> "not confirmed", no result given.
C. Every statement is one of: PODCAST (minute) / REVIEWER (minute) / FROM TESTING (numbers) / CLAUDE'S SUGGESTION.
D. What a report does NOT cover is written at its top.
E. No new idea or variant outside the open points and the 5 cons, unless Amit asks.
F. A wrong number is corrected in the next message, with what it changes.

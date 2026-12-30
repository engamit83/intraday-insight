# V0.4 ONE PAGE - read this BEFORE every answer, test or report (Amit 30 Dec 14:40; rebuilt 14:5x after Amit 14:52)
OUR WORK (Amit 14:52): 1 make exact rules from BOTH scripts (podcast = overall, reviewer = exact details) -> 2 check whether the reviewer's cons are true -> 3 remove them with testing. PAPER ONLY.
P = Rajesh podcast minute, R = reviewer minute.

## THE STRATEGY
1 stock options only, no index (R1:16, P14:15)
2 stocks: NSE gainers/losers list, F&O, after 9:15, first on the list; he prefers losers (P18:21-19:22); only stocks with liquid options (R1:22, R6:27)
3 slow stocks: he did not take Concor because it moves slowly, but says it also pays (P19:28-19:36) = a preference, not a ban
4 no trade if it opened inside yesterday's last candle (P43:14)
5 wait for the first 30 seconds (P20:14, R1:29)
6 side: first 30-s candle red = put, green = call (R1:51) = price below / above its open (P20:33)
7 at-the-money strike at the close of that candle (R2:10, P29:59); not enough buyers/sellers = next strike (P51:28)
8 buy when the option breaks the high of its own first 30-s candle (R2:34). Rajesh shows the 1-minute candle only because he has no 30-s chart (P26:25)
9 entry between 9:15:30 and 9:16 (R2:42, P15:57); the podcast still accepts the 4th minute (P50:35) -> 9:16 is the rule, later = test
10 stop = low of that same option candle (R3:58; P49:01 says a stop exists)
11 target +10% (R2:49, P2:12)
12 out by 9:30 (R0:16, P50:53)
13 1 lot, at most 2 (P52:52, R6:48)
OPEN, decided by testing: how much liquidity is enough | one trade a day (P17:36) or several stocks (R5:24; on his example day he shows two stocks, POWERINDIA and WAAREE, P49:58, 50:26) | how many from the list | exact line for slow | first stock gives no entry.
NOT IN ANY SCRIPT, ours: next month's option near expiry (he shows a trade on expiry day itself, P29:22); no trade if the first candle has no colour.

## LIVE PROGRAM vs THIS PAGE (checked 30 Dec 15:1x) = SAME strategy, needs REPAIR, not a new one
F1 [TICK] first 30-s option candle measured wrong: the program uses only the prices it receives (about 1 a second) and misses highs/lows in between -> wrong in 44 of 90 trades (main 5 of 8). Fix: use the exchange's own high/low field at 09:15:30. Main with the true candle: 29 Dec -3,918 (same), 30 Dec -14,707 instead of -9,948.
F2 liquidity check too weak (one buyer + one seller is enough) | F3 5+5 stocks is ours, he takes the first on the list | F4 next-month option near expiry is ours | F5 slow = hard ban with Concor's range is ours | F6 background part ignores rules 3 and 4.
Third script (26-min clip) = same words as podcast 12:32-51:03, no extra rule (word-by-word comparison 30 Dec).

## THE REVIEWER'S CONS - each: is it true on our data? then how to remove it
C1 needs very fast action (R5:16) | C2 stops are big: one stop can take 2-3 wins (R5:30-5:56, R7:48) | C3 very hard by hand (R6:05) | C4 poor option liquidity in the first 30 s (R6:27) | C5 only 1-2 lots (R6:48)

## HOW CLAUDE ANSWERS (no exceptions)
A. Numbers and picks come only from the program or a script run on recorded data, never from memory or by eye.
B. Each trade shows the 13 rules as passed / failed / NOT CHECKED. One NOT CHECKED -> "not confirmed", no result given.
C. Every statement is one of: PODCAST (minute) / REVIEWER (minute) / FROM TESTING (numbers) / CLAUDE'S SUGGESTION.
D. What a report does NOT cover is written at its top.
E. No new idea or variant outside the open points and the 5 cons, unless Amit asks.
F. A wrong number is corrected in the next message, with what it changes.

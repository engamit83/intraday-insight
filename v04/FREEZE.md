# V0.4 FREEZE: 2 Jan 2027 18:07 to the review on Tue 19 Jan 2027 (AMIT 18:07 "Ok do it", answer to the freeze plan of 18:04)
FROZEN: the 10 rules in RULES.md with rule 6 = 7+ buyers. Program app/s1-rules10.mjs md5 33499a567a29fb31a40d74b9c3ee5e27. New days count from Mon 4 Jan (12 market days to 19 Jan). Only a real program mistake is fixed, Amit told the same day, and the fix is written here.
FROZEN TEST LIST (nothing added before 19 Jan): buyers 7/8/9/10/11/12+ | old rule 6 | stop at most 7% | only calls | next stock if one fails (5+5 that pass) | gap 2/3/5/8/none | lots 1/2/3/5 | 1 or 2 lots + money | first 5 losers + all losers | old-rules version and its side tests.
New ideas: written under IDEAS below, tested only after 19 Jan.
JUDGE ON 19 JAN, new days only: 1 profit after costs 2 profit in both halves 3 better than old rule 6 4 fewer losing trades and losing days. Expected (estimate from 4 days) ~110 trades all stocks, ~15 in 5+5 -> 5+5 is only a hint then, 10 Feb better. Amit decides.

## DAILY STEPS (after 09:42; live files v04\data\live\DAY)
1 stage r10-report, r10-trades, r10-inputs, contracts, ticks, s1-report, s1-tests | 2 tools/r10-second-check7.py LIVE 7 trades.json and again with 0 | 3 tools/r10-groups-fixes.py (stop 7%, only calls) | 4 tools/r10-walk-list.py (5+5 that pass) | 5 r10-report has buyers 7-12, old rule 6, gap, lots, 1 or 2 lots | 6 each losing trade into LOSS-SOLUTIONS.md | 7 R10.md, LOG.md, git, laptop.

## DAILY REPORT FORMAT (AMIT 1 Jan 09:56 asked for titles, 2 Jan 18:07 OK) - short, simple words
DAILY REPORT: day, paper, 1 lot, after costs, day N of the review (4 Jan = new day 1)
AIM LINE: days with a trade | losing trades | losing days (new days only)
PART A MAIN: TEST 1 one stock (1A first loser, 1B first gainer): today, total | TEST 2 5+5: every trade (stock, buy, sell, result, reason), why no trade per rule, total; losers and gainers separate
PART B WHAT IF (one change each): TEST 3 next stock if one fails | TEST 4 number of buyers 7-12 | TEST 5 old rule 6 | TEST 6 stop at most 7% | TEST 7 only calls | TEST 8 gap limit | TEST 9 lots waiting | TEST 10 1 or 2 lots + money
PART C BACKGROUND (not our trades): TEST 11 all F&O stocks, calls and puts separate | loss groups with today's losing trades and why | TEST 12 old rules version, one line
DECISION DAY line. Last line: 10 rules checked.

## IDEAS (not tested before 19 Jan)
- "usually busy stocks" list together with 7+ buyers (reviewer 1:22); trade only with the market (most first candles)

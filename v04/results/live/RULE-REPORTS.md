# S1 - ONE REPORT PER RULE UNDER TEST (Amit 29 Dec 2026 17:00)

Amit: "Let's test all rules which we decided separately and prepare a proper and detailed report of each with suggestion or what I think abt it ... after getting that report after 15 or 30 days we will try to judge what to do."

HOW IT IS KEPT
- Every live day Claude adds, per rule: a row of numbers, what happened (one example), and CLAUDE'S THOUGHT (dated). What Amit says about a rule goes under AMIT'S THOUGHT in his own words.
- Main and background always apart. Per-trade results: s1-tests-DAY.csv. Day totals: WHATIF.md. Loss groups: GROUPS.md.
- 29 Dec is the day the ideas came from: shown, NOT counted. Day 1 of the count = 30 Dec 2026.
- Reviews: 15 counted days = 19 Jan 2027, 30 counted days = 10 Feb 2027 (if no day is missed).
- PASS MARK (fixed 29 Dec, not to be moved): better net than the live rule after costs; better in both halves; no extra losing days; more than 2 SE; 5 rules side by side, so one good result alone can be luck.
- Each final report says: numbers, best and worst example, what the rule cost us (winners lost), does it work in main AND background, does past data agree, Claude's suggestion KEEP / DROP / TEST LONGER. Amit decides. One rule change at a time.

Live rule for comparison: past test +17,932 (95 trades, 12 losing days of 22); 29 Dec main -3,918, background -13,121.

---
## 1. GAP5 - skip the trade if the buy-sell gap is above 5%
Problem it should solve: group F price gap (the stock did not move against us, the option trade still lost).
| Day | Main live | Main GAP5 | Background live | Background GAP5 | Skipped (winners lost) |
|---|---|---|---|---|---|
| 29 Dec (not counted) | -3,918 | -3,918 | -13,121 | -6,027 | 5 (0) |
| 30 Dec (day 1) | -9,948 | -3,826 | -7,073 | +5,707 | 15 (5) |

Past test: not possible, old data has no buy/sell prices.
Example: SBICARD bought 15.85 with an 11.7% gap, stopped 4 seconds later at 14.00, the stock had not moved: -1,554.
CLAUDE'S THOUGHT 29 Dec: the most logical rule of the five, because a wide gap is a sure cost. Doubts: (a) it did not help the main trade INDIGO (gap 3.95%); (b) 29 Dec was the December expiry day and we traded January contracts; gaps may shrink in January and the rule may then rarely act.
Example 30 Dec: LAURUSLABS (main) bought 114.15 with a 14.15% gap, never above the buy price, -6,121 -> skipped. Winner lost: LTM +2,100 (gap 8.06%).
CLAUDE'S THOUGHT 30 Dec: helped both parts. The December-expiry doubt is weaker: gaps were still wide with January contracts on a normal day. It is now the clearest of the five, but it is one counted day.
AMIT'S THOUGHT: -

## 2. SIDE - skip the trade if the candle is against the list (gainer + PUT, loser + CALL)
Problem it should solve: group A.
| Day | Main live | Main SIDE | Background live | Background SIDE | Skipped (winners lost) |
|---|---|---|---|---|---|
| 29 Dec (not counted) | -3,918 | -2,451 | -13,121 | -5,401 | 6 (0) |
| 30 Dec (day 1) | -9,948 | -9,948 | -7,073 | -7,202 | 10 (4) |

Past test: 9 such trades, 6 lost, together -1,743 -> +19,676 instead of +17,932, losing days 11 instead of 12.
Example: INDIGO was a gainer (+0.6%) but its first candle was red, we bought a PUT, it never rose: -1,467.
CLAUDE'S THOUGHT 29 Dec: sensible and safe, but the past gain is small and rests on 9 trades. Needs the most patience of the five.
Example 30 Dec: MUTHOOTFIN was a loser with a green candle, we bought a CALL and won +1,761; the rule would have skipped it.
CLAUDE'S THOUGHT 30 Dec: no main trade was affected; in the background 4 winners and 6 losers cancel out. No sign of an edge today.
AMIT'S THOUGHT: -

## 3. BE5 - once the option is up 5%, the stop moves to our buy price
Problem it should solve: group C gave back profit.
| Day | Main live | Main BE5 | Background live | Background BE5 | Trades changed (winners cut) |
|---|---|---|---|---|---|
| 29 Dec (not counted) | -3,918 | -2,110 | -13,121 | -13,121 | 1 (0) |
| 30 Dec (day 1) | -9,948 | -7,895 | -7,073 | -4,886 | 9 (1) |

Past test: -6,852 to +25,625. One-minute candles hide the order of moves, so the past cannot decide this one.
Example: MCX rose 7.4%, came back and hit the stop: -2,451; with BE5 -643.
CLAUDE'S THOUGHT 29 Dec: protects profit, which is what we want, but small dips are normal on the way to +10%. Only live ticks can judge it. Watch how many winners it cuts.
Example 30 Dec: TATAELXSI (main) rose 5.9%, came back: -1,803 -> -519. Winner cut: TATASTEEL +530 -> -102.
CLAUDE'S THOUGHT 30 Dec: second live day in a row that it cuts main losses and it hurt only two background winners slightly. Better than the unclear past test suggested.
AMIT'S THOUGHT: -

## 4. CAP10 - the stop is never more than 10% away
Problem it should solve: big single losses (stop too far).
| Day | Main live | Main CAP10 | Background live | Background CAP10 | Trades changed (winners cut) |
|---|---|---|---|---|---|
| 29 Dec (not counted) | -3,918 | -3,918 | -13,121 | -15,559 | 2 (0) |
| 30 Dec (day 1) | -9,948 | -9,948 | -7,073 | -5,929 | 1 (0) |

Past test: +24,060 to +40,319, losing days 10 to 7. Of 22 trades that fell more than 10%, none came back to +5%.
Example against it: PIIND -1,667 became -3,194, because its gap was 29% and we sold into a poor price.
CLAUDE'S THOUGHT 29 Dec: strongest past support together with T0920. It hurt on 29 Dec mainly through one wide-gap trade, so it may work better when GAP5 has already removed such trades. Check that at the review, not before.
Example 30 Dec: KEI -4,037 -> -2,893.
CLAUDE'S THOUGHT 30 Dec: acts rarely, because most stops are already nearer than 10%. The two biggest main losses had stops of 8-9.6%, so it could not help them.
AMIT'S THOUGHT: -

## 5. EARLY EXIT - sell by 09:20, 09:21, 09:22, 09:23, 09:24 or 09:25 instead of 09:30
Problem it should solve: trades that go nowhere and bleed until 09:30.
AMIT 29 Dec 17:10: "Sell by 9:20, will extend it more - we will chk at 9:20, 21, 22, 23, 24, 25 - and we will see which exit is better"
| Day | Part | 09:30 live | 09:20 | 09:21 | 09:22 | 09:23 | 09:24 | 09:25 |
|---|---|---|---|---|---|---|---|---|
| 29 Dec (not counted) | Main | -3,918 | -3,918 | -3,918 | -3,918 | -3,918 | -3,918 | -3,918 |
| 29 Dec (not counted) | Background | -13,121 | -17,366 | -15,492 | -14,767 | -14,209 | -12,927 | -13,427 |
| 30 Dec (day 1) | Main | -9,948 | -11,295 | -11,138 | -11,829 | -11,218 | -10,729 | -10,048 |
| 30 Dec (day 1) | Background | -7,073 | -9,555 | -3,001 | -1,347 | -2,587 | -5,923 | -3,979 |

Past test (95 trades, 1-min candles = hint): 09:20 +36,870 | 09:21 +44,203 | 09:22 +42,927 | 09:23 +41,725 | 09:24 +38,741 | 09:25 +36,555 | live rule 09:30 +17,932.
Losing days of 22: 9 | 8 | 10 | 10 | 11 | 11 | 12. With 1% slippage: +12,651 | +19,999 | +18,704 | +17,489 | +14,471 | +12,294 | -6,179. 9-28 Dec lost money at every one of these times.
Example against it: TVSMOTOR reached +10% only at 09:26:37 (+2,055); sold at 09:20 it would be -940.
HOW THE BEST MINUTE IS JUDGED (Claude's suggestion; AMIT 29 Dec 17:13: "Yes true but we will test this as of now for 15 n 30 days then we decide so make this also into teport" -> used in the report, final decision only at the review): not the single best minute (with 6 minutes one always wins by luck), but the middle of the best 3 neighbouring minutes;
  it must beat 09:30 on the normal pass mark and both neighbours must beat 09:30 too. Six times tried = a stricter bar.
CLAUDE'S THOUGHT 29 Dec: past data points to 09:21-09:23, smooth from minute to minute, which is a good sign. The live day was the other way: later was better. The question to answer is "about 09:22 or 09:30", not "09:21 or 09:22".
Example 30 Dec: INDIGO (main) reached +10% at 09:24:19 (+2,480); sold at 09:22 it would be +399.
CLAUDE'S THOUGHT 30 Dec: main was worse at every minute, all because of INDIGO; background was better from 09:21 on. The four main losers were already stopped by 09:19:31, so an earlier exit cannot save them.
AMIT'S THOUGHT: see his words above (17:10 and 17:13).
IN EVERY 15/30-DAY REPORT for this rule: total per minute 09:20-09:25 and 09:30 (main, background), losing days per minute, the average of each 3 neighbouring minutes (09:20-22, 21-23, 22-24, 23-25), winners cut per minute, and how often each minute was the best of the day.

AMIT 29 Dec 17:15: "Yes true but we will test this as of now for 15 n 30 days then we decide so make this also into report for each min from 20 to 25" -> every minute has its own report below, a new row every live day; nothing is chosen before the review.

### 5.1 SELL BY 09:20
| Day | Main live 09:30 | Main 09:20 | Background live 09:30 | Background 09:20 | Trades changed | Winners turned into losers |
|---|---|---|---|---|---|---|
| 29 Dec (not counted) | -3,918 | -3,918 | -13,121 | -17,366 | 6 | 2 |
| 30 Dec (day 1) | -9,948 | -11,295 | -7,073 | -9,555 | 21 | 5 |

Past test (95 trades, hint): net +36,870 against +17,932 at 09:30 | 1% slippage +12,651 against -6,179 | losing days 9 of 22 against 12 | worst day -6,794 | to 8 Dec +43,521, after -6,651.
43 of the 51 winners had already reached +10%. 46 trades ended differently: 29 better, 17 worse; 3 winners became losers, 5 losers became winners.
Best example: PAYTM 9 Dec: -10,844 -> -3,355. Worst example: VOLTAS 3 Dec: -785 -> -4,004.
CLAUDE'S THOUGHT 29 Dec: Cuts earliest: most losses stopped, but also the most late winners lost. Live it was the weakest of the six.
Example 30 Dec: INDIGO +2,480 -> +1,731.
CLAUDE'S THOUGHT 30 Dec: weakest of the six in the background again.
AMIT'S THOUGHT: -

### 5.2 SELL BY 09:21
| Day | Main live 09:30 | Main 09:21 | Background live 09:30 | Background 09:21 | Trades changed | Winners turned into losers |
|---|---|---|---|---|---|---|
| 29 Dec (not counted) | -3,918 | -3,918 | -13,121 | -15,492 | 6 | 1 |
| 30 Dec (day 1) | -9,948 | -11,138 | -7,073 | -3,001 | 21 | 3 |

Past test (95 trades, hint): net +44,203 against +17,932 at 09:30 | 1% slippage +19,999 against -6,179 | losing days 8 of 22 against 12 | worst day -7,193 | to 8 Dec +49,447, after -5,244.
44 of the 51 winners had already reached +10%. 43 trades ended differently: 28 better, 15 worse; 0 winners became losers, 7 losers became winners.
Best example: PAYTM 9 Dec: -10,844 -> -3,861. Worst example: VOLTAS 3 Dec: -785 -> -3,689.
CLAUDE'S THOUGHT 29 Dec: Best past total and fewest losing days. One lucky minute is possible, so watch whether 09:20 and 09:22 follow it live.
Example 30 Dec: TECHM -2,373 -> -38.
CLAUDE'S THOUGHT 30 Dec: good in the background, not in main.
AMIT'S THOUGHT: -

### 5.3 SELL BY 09:22
| Day | Main live 09:30 | Main 09:22 | Background live 09:30 | Background 09:22 | Trades changed | Winners turned into losers |
|---|---|---|---|---|---|---|
| 29 Dec (not counted) | -3,918 | -3,918 | -13,121 | -14,767 | 5 | 1 |
| 30 Dec (day 1) | -9,948 | -11,829 | -7,073 | -1,347 | 21 | 1 |

Past test (95 trades, hint): net +42,927 against +17,932 at 09:30 | 1% slippage +18,704 against -6,179 | losing days 10 of 22 against 12 | worst day -6,459 | to 8 Dec +48,969, after -6,042.
47 of the 51 winners had already reached +10%. 39 trades ended differently: 25 better, 14 worse; 2 winners became losers, 5 losers became winners.
Best example: IDEA 2 Dec: -3,004 -> +563. Worst example: VOLTAS 3 Dec: -785 -> -3,985.
CLAUDE'S THOUGHT 29 Dec: Middle of the best past zone (09:21-09:23). If I had to name a favourite today, it is this one.
Example 30 Dec: INDIGO +2,480 -> +399.
CLAUDE'S THOUGHT 30 Dec: best in the background and worst in main on the same day; one trade decides main.
AMIT'S THOUGHT: -

### 5.4 SELL BY 09:23
| Day | Main live 09:30 | Main 09:23 | Background live 09:30 | Background 09:23 | Trades changed | Winners turned into losers |
|---|---|---|---|---|---|---|
| 29 Dec (not counted) | -3,918 | -3,918 | -13,121 | -14,209 | 5 | 0 |
| 30 Dec (day 1) | -9,948 | -11,218 | -7,073 | -2,587 | 20 | 3 |

Past test (95 trades, hint): net +41,725 against +17,932 at 09:30 | 1% slippage +17,489 against -6,179 | losing days 10 of 22 against 12 | worst day -5,372 | to 8 Dec +50,196, after -8,471.
48 of the 51 winners had already reached +10%. 36 trades ended differently: 21 better, 15 worse; 2 winners became losers, 4 losers became winners.
Best example: PAYTM 9 Dec: -10,844 -> -6,452. Worst example: VOLTAS 3 Dec: -785 -> -3,113.
CLAUDE'S THOUGHT 29 Dec: Close to 09:22 in the past. Keeps one more minute for late winners.
Example 30 Dec: HCLTECH -1,959 -> -621.
CLAUDE'S THOUGHT 30 Dec: same picture as 09:22, a little weaker in the background.
AMIT'S THOUGHT: -

### 5.5 SELL BY 09:24
| Day | Main live 09:30 | Main 09:24 | Background live 09:30 | Background 09:24 | Trades changed | Winners turned into losers |
|---|---|---|---|---|---|---|
| 29 Dec (not counted) | -3,918 | -3,918 | -13,121 | -12,927 | 6 | 0 |
| 30 Dec (day 1) | -9,948 | -10,729 | -7,073 | -5,923 | 19 | 3 |

Past test (95 trades, hint): net +38,741 against +17,932 at 09:30 | 1% slippage +14,471 against -6,179 | losing days 11 of 22 against 12 | worst day -5,272 | to 8 Dec +49,233, after -10,492.
49 of the 51 winners had already reached +10%. 34 trades ended differently: 22 better, 12 worse; 2 winners became losers, 4 losers became winners.
Best example: KALYANKJIL 27 Nov: -2,653 -> +891. Worst example: VOLTAS 3 Dec: -785 -> -3,558.
CLAUDE'S THOUGHT 29 Dec: Best of the six live on 29 Dec, but weaker in the past and more losing days.
Example 30 Dec: ASHOKLEY +231 -> -19.
CLAUDE'S THOUGHT 30 Dec: 19 seconds too early for INDIGO; small gain in the background.
AMIT'S THOUGHT: -

### 5.6 SELL BY 09:25
| Day | Main live 09:30 | Main 09:25 | Background live 09:30 | Background 09:25 | Trades changed | Winners turned into losers |
|---|---|---|---|---|---|---|
| 29 Dec (not counted) | -3,918 | -3,918 | -13,121 | -13,427 | 6 | 0 |
| 30 Dec (day 1) | -9,948 | -10,048 | -7,073 | -3,979 | 14 | 1 |

Past test (95 trades, hint): net +36,555 against +17,932 at 09:30 | 1% slippage +12,294 against -6,179 | losing days 11 of 22 against 12 | worst day -5,172 | to 8 Dec +44,065, after -7,510.
50 of the 51 winners had already reached +10%. 32 trades ended differently: 21 better, 11 worse; 0 winners became losers, 3 losers became winners.
Best example: PAYTM 9 Dec: -10,844 -> -6,524. Worst example: VOLTAS 3 Dec: -785 -> -3,038.
CLAUDE'S THOUGHT 29 Dec: Gives trades the most time. In the past the smallest gain over 09:30, with almost as many losing days.
Example 30 Dec: KFINTECH -406 -> +484.
CLAUDE'S THOUGHT 30 Dec: closest to the live rule in main and better in the background.
AMIT'S THOUGHT: -

## PAST TEST FOR BACKGROUND TRADES (Amit 29 Dec 17:16: every test for main AND background)
Daily live tests already cover both. Past main trades: done (95, numbers in each report). Past background trades: 654, WAITING - run v04\tools\s1-past-all-tests.bat on the laptop (local files, about a minute); result past-all-tests.txt goes into every report above.

---
## OVERALL THOUGHT (Claude, 29 Dec)
Main trades are few (2 on 29 Dec, about 4 a day in the past test), so 15 days give roughly 30-70 main trades: enough to see a direction, probably not enough for proof. Background trades give more evidence; the main trades decide. If a rule is still unclear on day 15, the honest answer is "test longer", not a guess.

## CHECK 30 Dec 14:4x (Amit 14:33): "opened inside yesterday's last candle = no trade" [TICK + V0 15:29 candles, a separate source]
MAIN: 8 of 8 trades opened outside -> rule followed on both days.
BACKGROUND: rule was NOT applied (the program applies slow + last-candle rules only to MAIN; the label "qualifying stocks" was wrong). 29 Dec 3 of 18 inside (-851), 30 Dec 19 of 64 inside (-13,385), UJJIVANSFB no candle (-2,576).
Inside together: 22 trades, 9 wins, -14,236. Outside: 59 trades, 29 wins, -3,383. Slow-stock rule was not applied to the background either; how many were slow is not checked yet.
All background totals and background rule tests so far include these trades. TO DO after 15:30: background = only stocks that pass both rules; old totals re-counted.
Also: KPITTECH 30 Dec opened 539.65, candle 539.75-541 -> just OUTSIDE (earlier "probably inside" was wrong). IRFC outside. Slow rule for both not checked yet.

## 31 Dec 2026 (day 2) - ALL OLD-VERSION RULE TESTS IN ONE TABLE (old version does NOT follow the 10 rules)
| Rule | Main (live +4836) | Background (live -37099) | Claude's thought 31 Dec |
|---|---|---|---|
| GAP5 | 7256 | -8898 | best again: the 10 rules already contain a gap limit |
| SIDE | 4836 | -43163 | no change in main, worse in background (3 winners skipped) |
| BE5 | 4836 | -41857 | worse in background, 2 winners lost |
| CAP10 | -298 | -36796 | worse in main: YESBANK, GROWW stopped too early |
| T0920 | 3980 | -36378 | worse in main |
| T0921 | 3519 | -46266 | worse |
| T0922 | 2772 | -49975 | worse |
| T0923 | 2772 | -51564 | worse |
| T0924 | 3651 | -47786 | worse |
| T0925 | 3651 | -46209 | worse |
Examples: HAVELLS gap 11.35% -2,289 (skipped by GAP5); COFORGE background +3,904 -> 3,429 at 09:20. AMIT'S THOUGHT: -

## 1 Jan 2027 (day 3) - ALL OLD-VERSION RULE TESTS IN ONE TABLE (old version does NOT follow the 10 rules)
| Rule | Main (live -24967) | Background (live -38812) | Claude's thought 1 Jan |
|---|---|---|---|
| GAP5 | 0 | -13499 | best again: all 5 main losers had a gap above 5% |
| SIDE | -24967 | -28892 | no change in main, better in background |
| BE5 | -24967 | -38575 | nearly no change |
| CAP10 | -27524 | -38812 | worse in main (LODHA) |
| T0920 | -24967 | -38458 | main: all sold before 09:20, no change |
| T0921 | -24967 | -39538 | no help |
| T0922 | -24967 | -39976 | no help |
| T0923 | -24967 | -39337 | no help |
| T0924 | -24967 | -39084 | no help |
| T0925 | -24967 | -38155 | no help |
Example: LODHA gap 25.06% -14,680 (skipped by GAP5). AMIT'S THOUGHT: -

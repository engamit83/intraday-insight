# V0.2 SCOREBOARD - one standard for every strategy (updated after every test / every live week)

Measure: R per trade after ALL costs (0.195% round trip), t-stat per trade AND per day (trades on the same day are not independent - the day t is the honest one),
win %, % of days positive, worst day, share of profit from the top 5 trades. History: BUILD 2022-24 / CHECK 2025-26 / FINAL EXAM 2017-21 (once). Live paper: frozen rules only.
Status ladder: IDEA -> REGISTERED -> CANDIDATE (passed history) -> LIVE PAPER (frozen) -> TRUSTWORTHY (PROPOSAL section 8) -> inform Amit.

| ID | Strategy | Status | BUILD 22-24 R (t) | CHECK 25-26 R (t) | Years + | Live paper trades / R | Note |
|----|----------|--------|-------------------|-------------------|---------|-----------------------|------|
| H1a-d | Fade the opening move, volatile in-play stocks | DISPROVEN 8 Dec | -0.05 to -0.11 (t -5 to -8) | -0.06 to -0.12 (t -4.7 to -6.8) | 0/5 | - | no direction edge either way after costs |
| H0a-b | Results day + ATR rank (independent replication) | FAILED 8 Dec | +0.03 to +0.05 (t 1.0-1.3) | -0.06 to 0.00 | 3/5 | - | results + volatility alone is not enough |
| H2a-b | Catalyst days beyond results (ORB15) | FAILED 8 Dec | -0.02 to -0.07 | -0.03 to -0.06 | 0-1/5 | - | non-results news = ordinary breakouts |
| **H0c = V2-A** | **Results day + gap reaction (|gap|/ATR >= 0.5, top 5/day), ORB15 0.5 ATR stop** | **CANDIDATE 8 Dec** | **+0.090 (t 2.4)** | **+0.189 (t 3.3)** | **5/5** | - | all-years t 4.07; cleaned data (D1) +0.121R t 3.9, 5/5 years; real cost 0.11-0.17% (C1); ticks (T1, 30 trades) same sign 30/30, trailing exits ~0.05-0.1R lower; realistic +0.07..0.12R; final exam 2017-21 BLOCKED (NSE API) |
| ref P3 | Alpha #1 (results + engine top-20 + ORB15) - V0.1's, used as a benchmark only | CANDIDATE (V0.1) | +0.16 (from R-005) | +0.17 | 4/4 | - | V0.2 does not run it (belongs to V0.1) |

| H3a/b/c big gaps without results (go / fill / trap reversal) | 9 Dec | -0.011 / -0.028 / -0.111R | FAIL (all) | edge needs results news; quick return into the range is noise, not a trap |

| H4a/b the day after results (V2-A pick day 2 / in-hours results next day) | 10 Dec | +0.017 / +0.028R (t 0.6 / 0.9) | FAIL (both) | news is used up on the first session |

| H5 V2-A ranked by own reaction (gap minus Nifty gap) | 10 Dec | +0.112R (t 3.48); BUILD +0.080 / CHECK +0.158; 4/5 yrs | PASSED the bar, NOT better than V2-A (+0.121, BUILD +0.097) -> not adopted | only-H5 trades +0.001R: the market part of the gap is not noise |

| H6a/b last-hour momentum / reversal | 11 Dec | -0.105 / -0.180R | FAIL | edge before cost ~+0.03R, cost ~0.13R |
| H7 volume surge without news | 11 Dec | -0.031R | FAIL | noise |

| H8a breakout confirmed by the order book (24 tick days) | 12 Dec | -0.061R (t -0.7) | FAIL | side finding: breaks AGAINST the book = traps, -0.20R (t -4.4, both halves) -> shadow filter for V2-A |

| H9a/b pre-open book imbalance (14 tick days) | 12 Dec | -0.038R / no trades | FAIL | data facts: pre-open price = prev close until 09:08; sell qty ~3x buy (skew) |
| H9c relative pre-open imbalance | 12 Dec | -0.013R | FAIL | right direction 56%, too weak |

| H10 other news + strong reaction (V2-A recipe without results) | 12 Dec | -0.040R | FAIL | only RESULTS news carries the edge |

| S1 V2-A shadow filter: skip breaks against the order book (H8 side finding) | 12 Dec registered | - | LIVE SHADOW from Jan 2027 (retro look on the 30 Oct-Nov tick trades = hint only) | promote only on >= 20 skipped LIVE trades, skipped t <= -2 |

| H11 in-hours results, same-day reaction (adds event trades V2-A cannot take) | 12 Dec registered | - | to run when the laptop data is attached | would become V2-B |

C2 power check (12 Dec, arithmetic): V2-A alone needs ~460-1,400 live trades (1.3-3.8 years) to show live t >= 2 (section 8 criterion 2); 200 trades only give a 11-25% chance.
Pass mark NOT moved -> the fast path is more independent event edges pooled with V2-A.

| H11 results published during market hours | 13 Dec | +0.148R on 21 trades | INCONCLUSIVE | too rare (< 100 trades) |
| **H12 V2-A without the top-5 cap** | 13 Dec | **+0.105R, t 4.1, 2,496 trades, 5/5 years** | **PASS** | becomes the live paper rule after a tick check |
| H13 V2-A reaction >= 1.0 only | 13 Dec | +0.146R | FAIL (BUILD t 1.93) | - |

| T2 H12 tick check (8 tick days) | 13 Dec | extra trades same sign 95%, tick = minute | PASS | H12 installed live 13 Dec |
| H14 industry peers of a strong results reaction | 13 Dec | -0.116R | FAIL | information stays in the reporting company |
| H15 results strategy on smaller stocks (Rs 10-25 cr) | 13 Dec | +0.082R (CHECK -0.089) | FAIL | edge gone after 2024 |

| H16 previous-day futures OI build-up | 13 Dec | -0.162 / -0.107R | FAIL | (19:41 session) |
| H17a prev-day high/low breakout | 14 Dec | INVALID (fill bug, fake +0.535R) | - | corrected as H17f |
| H17b-e candle trap / NR7-inside / reversal candles / trend candle | 14 Dec | -0.06 to -0.11R | FAIL (all, 0/5 years) | - |
| H17f prev-day high/low breakout, realistic fill | 14 Dec | -0.036R | FAIL | - |

V0.2 hypotheses tried so far: 37, survivors 2 (H0c = V2-A, H12 = live rule).

| H16a/b previous-day futures OI build-up -> same direction 09:30-15:15 (all / 09:30 confirms) | 13 Dec | -0.162R / -0.107R (day-t -6.5 / -3.3) | FAIL (both, 0-1/5 years) | long build-ups even reverse next day; positioning is not direction |

V0.2 hypotheses tried so far: 31, survivors 2 (H0c = V2-A, H12 = live rule).
| H17a-e candles + candle structure (prev-day high/low break, its trap, NR7+inside day, reversal candle at 20-day extreme, strong trend candle) | 13 Dec registered | - | waiting for the minute data (live-feed folder) | Amit's hint 13 Dec |

| H18a/b H12 day filter: big Nifty gap day (>= 0.75%) / trade against a Nifty gap >= 0.30% | 18 Dec | skipped trades +0.063R (n 317) / +0.089R (n 650) | FAIL (both) | results trades do not need the market's help - no filter |
| H19 hold to close / H20 ORB5 (H12 refinements) | 18 Dec | +0.102 / +0.066R per stock-day vs H12 +0.092 | FAIL (both) | H12 settings stay; escape rule -> new event types |
| H21a/b F&O ban entry / exit day -> ORB15 | 18 Dec | -0.037 / -0.052R | FAIL (both) | positioning data has no intraday edge |
| H22 H12 + 'Integrated Filing- Financial' as results | 18 Dec | 3 extra trades, -0.02R | FAIL (immaterial) | companies also file the usual results item |
| H23 sector leader -> laggard (normal days) | 18 Dec | -0.093R, 7,060 trades | FAIL | laggards do not catch up |
| H24/H24b trend day, strongest stocks with Nifty | 18 Dec | -0.058R (9 days, flaw) / -0.048R (890 trades) | FAIL | |
| H25 H12 + skip breaks against the opening candle's close | 18 Dec | found on 2022-24 (-0.143R skipped), unseen 2025-26 skipped +0.059R | FAIL | did not repeat; shadow note only |
| H26 all-stock all-day model (24 facts at 09:30, learned 2022-24) | 18 Dec | in-sample +0.91R (over-fit); unseen 2025-26 +0.005R; normal days -0.032R, results days +0.269R | FAIL | confirms: edge only on results days |
| H27 follow intraday news (normal days) | 18 Dec | -0.184R, 761 trades, 0/5 years | FAIL | first jumps overshoot |
| H28a/b non-results hard-number events (monthly business updates, order wins, production start / buyback, bonus) | 18 Dec | -0.078R (n 150) / -0.283R (n 14) | FAIL / INCONCLUSIVE | only quarterly results carry the edge; V0.2 tried 51, survivors 2 |
| S2 shadow: H26 model ranking on results days | 18 Dec registered | spotted +0.269R vs H12 +0.132R on 2025-26 (after the test - not evidence) | LIVE SHADOW from Jan 2027 | promote on >= 100 live trades |
Live paper H12 (from 14 Dec): 14, 16, 17, 18 Dec ran with a BROKEN event source (T3: evening filings not seen) -> 0 trades logged; replay with the fixed source: 16 Dec 0, 17 Dec PATANJALI -0.16R, 18 Dec 0 (GABRIEL no reaction). Fix installed 18 Dec 15:4x, live from 21 Dec. 15 Dec no run. Next results season ~ 2nd week of Jan 2027.
| **H29 results board-meeting calendar as event source (meeting day + next trading day, no filing times)** | 19 Dec | **+0.095R, t 3.6, day-t 3.3, 2,441 trades, CHECK +0.109 (t 2.8), 4/5 years** | **PASS** | used only as a FALLBACK on days after an evening-recording gap (recovers 83% of H12 trades; calendar-only trades +0.02R); installed 19 Dec |
V0.2 hypotheses tried: 52, survivors 3 (V2-A, H12 = live rule, H29 = fallback event source).
| H30a/b 52-week high/low break with heavy volume (intraday break / gap beyond, non-results days) | 20 Dec | -0.050R (n 909) / -0.043R (n 2,139); CHECK -0.109 / -0.075 | FAIL (both, 1-2/5 years) | last price-shape idea on the list; normal-day price shapes closed |
V0.2 hypotheses tried: 54, survivors 3 (V2-A, H12 = live rule, H29 = fallback event source).
| H31 slow reactors: results day, |gap| < 0.5 ATR, enter when the move from the previous close reaches 0.5 ATR (09:29-12:59) | 21 Dec | -0.108R, t -7.5, n 5,996, CHECK -0.128 | FAIL (0/5 years) | results edge lives only in the opening gap reaction |
Live paper H12: 21 Dec = first live trade: BELRISE BUY 780 @261.76 (results filed Sat 19 Dec 16:59), trail exit @267.87 at 10:02, +1.84R, Rs +4,584 (27 results events seen incl. the weekend filings, 4 tradable, 2 selected, 1 broke out). Live total: 1 trade, +1.84R.
V0.2 hypotheses tried: 55, survivors 3 (V2-A, H12 = live rule, H29 = fallback event source).
| T4 conservative fills (1,333 breaks, 4 Zerodha tick days) | 22 Dec | live quote fills were 0.054R/trade optimistic (worst case 0.095R) | FIX INSTALLED | realistic H12 now ~+0.00..+0.07R per trade (was +0.07..0.12R) - thin; more independent edges needed even more (C2) |
Live paper H12 (conservative fills from 23 Dec; earlier days re-priced): 21 Dec BELRISE +1.77R (Rs +4,412); 22 Dec TARIL SELL -0.65R (Rs -1,618; entry 12:11, square-off 15:15). Live total 2 trades, +1.12R, Rs +2,794.
| H32 H12 + cost-size filter (keep ATR20 >= 2.5%), all at stressed cost 0.265% | 23 Dec | kept +0.086R (t 2.78, day-t 2.50, CHECK t 1.85); skipped -0.011R (CHECK +0.049) | FAIL | H12 itself at 0.265%: +0.055R, t 2.13, day-t 1.92 - below its own bar under stressed costs; true cost to be fixed by T5 |
V0.2 hypotheses tried: 56, survivors 3 (V2-A, H12 = live rule, H29 = fallback event source). Live paper H12: 23 Dec 18 results events, 5 tradable (ICICIBANK, INDUSINDBK, BLS, HINDALCO, DRREDDY), none reacted >= 0.5 ATR -> 0 trades. Live total 2 trades, +1.12R, Rs +2,794.
| T5 true fill cost of H12 (48 research trades replayed on 8 Sharekhan tick days, conservative fills) | 27 Dec | paired diff -0.041R (median +0.012, 95% [-0.125, +0.043]), same sign 100% | MEASURED | REALISTIC H12 = **+0.064R per trade** (research +0.105R at 0.195%); gap sits in tick trailing exits |
Live paper H12: 24 Dec 24 results events (incl. TCS, NESTLEIND), 6 tradable, none reacted >= 0.5 ATR -> 0 trades. Live total 2 trades, +1.12R, Rs +2,794. V0.2 hypotheses tried: 56, survivors 3.
| D2 data checks (Addendum 1 / HQ W4): survivorship + event timing | 27 Dec | 23.5% of H12-type events are on stocks NOT in the bundle (1.1% delisted, 11.6% later illiquid, 10.7% liquid but not in V0's list); proxy difference -0.134R, z -1.63 (not significant). Timing: no look-ahead, 0% missing times; 9.7% calendar-only events | MEASURED | H12 stands; point-in-time re-score queued (376 missing symbols still downloadable) |
| K1 kill rule H12 + final-exam backup FE-B | 27 Dec | dead if live mean R < -0.28 / -0.18 / -0.14 / -0.09 after 40 / 80 / 120 / 200 trades, or drawdown 15R; FE-B = first 100 frozen live trades judged once | WRITTEN | before the Jan 2027 season |
Live paper H12: 28 Dec 34 results events, 6 tradable, 0 trades (V0 feed began 10:59; minute candles: no candidate reacted >= 0.5 ATR, nothing lost). Live total 2 trades, +1.12R, Rs +2,794. E2: 2027 holidays complete, S2 input packer installed. V0.2 hypotheses tried: 56, survivors 3.
| E3 S2 data check + scorer dry run (kday packs vs research bundle; 21-28 Dec live days) | 29 Dec | packs = bundle 99.61% of 751,646 bars (rest = dividend back-adjustment of 2 stocks); live candidate stats reproduced exactly; dry-run picks only on 28 Dec (3 trades, -0.01R, not evidence) | READY | S2 scores from the Jan 2027 season |
| T6 which open does live use (4 Zerodha tick days) | 29 Dec | first live tick = official open only 12-36% of stocks; H12 qualifier wrong on ~1 in 3 (8 missed, 21 false of 40); pre-open last price = official open 100% | FIX INSTALLED | live open = pre-open price from 30 Dec; TARIL 22 Dec (-0.65R) was a first-tick artefact |
Live paper H12: 29 Dec 22 results events, 6 tradable, 0 trades. Live total 2 trades, +1.12R, Rs +2,794 (TARIL would not be taken under the corrected open). V0.2 hypotheses tried: 56, survivors 3.
Live paper H12: 24-31 Dec 0 trades (no candidate reacted >= 0.5 ATR; 31 Dec 15 events, 1 tradable). Live total 2 trades.
| E6 K1 kill-rule + FE-B monitor (k1_monitor.py, read only on live trade files) | 1 Jan | self-test 4/4; live record n 2, mean +0.65R, drawdown 0.53R -> ALIVE, FE-B pending 2/100 | READY | run every daily session from the Jan season |
Live paper H12: 1 Jan 12 results events, 3 tradable, 0 trades (best ASIANPAINT 0.44 ATR < 0.5). Live total 2 trades. V0.2 hypotheses tried: 56, survivors 3.
| D3 point-in-time re-score of H12 (survivorship, D2 follow-up) | 2 Jan | step 1: 776 missing-group events / 373 stocks requested (43 events gone); downloader + scorer tested | IN PROGRESS | laptop install of the downloader BLOCKED by auto mode (reads the Zerodha login) - needs Amit's OK; frozen decision rule in REGISTER D3 |
Live paper H12: 2 Jan Saturday, no market. Live total 2 trades. V0.2 hypotheses tried: 56, survivors 3.

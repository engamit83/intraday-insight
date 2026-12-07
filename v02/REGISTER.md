# V0.2 HYPOTHESIS REGISTER (pre-registration - written and pushed BEFORE any result is computed)

Rules for every entry (V0.2 standard, PROPOSAL section 6):
- Written here with spec + pass mark + git commit BEFORE the test runs. Results are added below the entry later, never by editing the spec.
- Unit = R per trade after costs (R = stop distance). Cost = 0.195% of price per round trip (project fact R-002), charged on every trade.
- Data tag: [OLD DATA 1-min] or [TICK]. Minute bars: stop is assumed hit first when one minute touches both stop and exit (pessimistic).
- Walk-forward: BUILD 2022-24, CHECK 2025-26 (to 7 Dec 2026). 2017-21 = FINAL EXAM, used once per surviving hypothesis, at the end.
- Multiple testing: project count before V0.2 ~90 hypotheses (REVIEWS R-006). V0.2 counts its own from 1. A survivor needs t >= 3.0 on 2022-26 combined
  AND passes the year test; every variant tried counts as one hypothesis.
- Universe (shared): NSE stocks with 20-day average daily turnover >= Rs 25 cr and price >= Rs 50, indices excluded; features only from data known at decision time.

## H1 - FADE THE OPENING MOVE ON VOLATILE IN-PLAY STOCKS  (registered 8 Dec 2026 00:1x IST)  [OLD DATA 1-min]
Why: P1 (R-003) - following the first-15-min direction of volatile stocks to 15:15 loses -0.48%/trade after costs (t -4.6). Mirror: gross fade = +0.29%,
net of 0.195% cost about +0.09% (no stop). R-005 found a fade WITH a 0.5-ATR stop on the engine top-10 = -0.045R (t -3.8). So the prior is: the edge
(if any) is small and stops may destroy it. This test decides it once, cleanly.
Selection each day at 09:30: r15 = price at 09:30 (close of the 09:29 bar) vs the 09:15 open; rvol15 = volume 09:15-09:29 / its 10-day average of the same window;
ATR20 = average daily (high-low)/close of the last 20 days. Candidates = liquid stocks with |r15| >= 1.0%; take the top 10 by rvol15.
Trade: side = OPPOSITE of r15; entry = open of the 09:30 bar; exit = close of the 15:14 bar (15:15) unless stopped.
Variants (4 - all counted):
- H1a (primary): stop = 0.5 x ATR20 from entry.
- H1b: stop = 1.0 x ATR20.
- H1c: no stop (catastrophic 3 x ATR20 only); R measured with 1.0 x ATR20 as the unit.
- H1d: as H1a but candidates ranked by |r15| / ATR20 (most stretched vs normal range) instead of rvol15.
PASS (all needed for a variant to become a CANDIDATE): mean R after cost > 0 in BUILD 2022-24 with t >= 2; > 0 in CHECK 2025-26 with t >= 2;
2022-26 combined t >= 3.0; >= 4 of 5 years positive; top 5 trades < 50% of total profit. FAIL otherwise -> logged as disproven, no tuning.

## H2 - CATALYST DAYS BEYOND RESULTS  (registered 8 Dec 2026, spec frozen before data is opened)  [OLD DATA 1-min + NSE announcement history]
Why: P3 - results events + high opportunity rank give +0.16R; non-results catalysts on engine top-20 gave +0.070R (t 3.8) in R-006 (Tier 2, trusted less).
V0.2 needs MORE trades per day than results seasons give. Test: does a catalyst-without-results day on a high-volatility stock carry an edge on its own?
Spec: stock-days with an NSE announcement in {acquisition/merger, takeover/SAST, press release/investor presentation, analyst/investor meet, management change}
published after 15:30 of the previous day and before 09:15, and NO results / board-meeting-for-results that day. Rank by ATR20 (no ML engine, to keep it simple
and independent of V0.1); keep the top 20 such stock-days per day. Entry = first break of the 09:15-09:30 range either side, 09:30-13:00; stop 0.5 x ATR20;
trail 1R from +1.5R; out 15:15. Variants (2): H2a as above; H2b top 5 per day only.
PASS: same bar as H1.

## H3..H10 - queued (spec written before each test; order = expected value / cost)
H3 gap behaviour at stock level by context (gap-down fill / gap-up continuation, R-measured with stop).
H4 relative strength vs own sector at 10:15, hold to close.
H5 last-hour drift (14:15-15:15) on the day's strongest/weakest liquid stocks.
H6 overnight-news-free high-rvol days (attention without news) - ORB15.
H7 Monday / expiry-day effects on volatile stocks.
H8 exits on SAME entries (tick days only): trail from +1.5R vs live exits (P8 candidate).

## RESULTS (appended after each run; spec above is never edited)

### H1 RESULT (run 8 Dec 2026 00:2x IST, spec unchanged) - FAIL, all 4 variants. DISPROVEN.
Data: 2022-26 (to 7 Dec 2026) Zerodha 1-min, 11,780 trades per variant, 1,178 days (10 per day). Script v02/research/h1_fade.py.
| Variant | ALL R/trade (t, t-day) | BUILD 22-24 | CHECK 25-26 | Years + | Win % | Days + | % per trade net |
| H1a stop 0.5 ATR | -0.087 (-7.5, -6.7) | -0.082 | -0.094 | 0/5 | 41.0 | 38.9 | -0.11% |
| H1b stop 1.0 ATR | -0.056 (-8.2, -7.2) | -0.053 | -0.061 | 0/5 | 47.6 | 40.5 | -0.14% |
| H1c no stop (3 ATR) | -0.058 (-7.6, -6.7) | -0.058 | -0.059 | 0/5 | 49.2 | 43.6 | -0.15% |
| H1d stretch rank, 0.5 ATR | -0.114 (-10.3, -8.5) | -0.110 | -0.121 | 0/5 | 40.6 | 36.4 | -0.14% |
Reading: with no stop, the fade earns only about +0.05% before costs (49% win), i.e. the 09:30 -> 15:15 path of volatile in-play stocks is close to a coin flip in
BOTH directions; costs (0.195%) make following AND fading lose. Stops make it worse (stopped 45% of the time at 0.5 ATR - the opening move often continues
first, a classic stop-hunt shape against faders). Conclusion (PROVEN, every year negative): there is no direction edge in the opening move of these stocks in either
direction. Same message as P2 (size predictable, direction not). Lesson for V0.2: stop searching for direction at the open. Edges must come from catalysts
(information) or from structure that makes the move one-sided (H2, H3) - or from trading the size without a direction guess.
V0.2 hypotheses tried: 4.

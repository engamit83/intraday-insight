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

## H0 - INDEPENDENT REPLICATION OF THE RESULTS-DAY EFFECT  (registered 8 Dec 2026 00:3x IST, before any V0.2 run on events)  [OLD DATA 1-min + NSE history]
Why: the only positive evidence in the project (P3, found by V0.1 with an ML ranking engine). V0.2 re-tests it with its own code and NO ML model - if a simple
version also works, the edge is much more likely real. Data ends 9 Nov 2026 (news history), so the test window is 2022-01 .. 2026-11-09.
Event (all known before 09:15 of day d): (a) a board meeting whose purpose contains "Financial Result" scheduled ON day d (published days ahead), OR
(b) a results filing / an announcement whose subject contains "Financial Result" or "Outcome of Board Meeting", published after 15:30 of the previous trading day and before 09:15 of d.
Selection: liquid universe (as H1); event stock-days whose ATR20 is in the top 10% of that day's liquid universe (H0a) / top 20% (H0b).
Trade (= the shared ORB15 engine, also used by H2): range = high/low of 09:15-09:29; first minute 09:30-12:59 whose high > range high (long) or low < range low (short);
fill at the range level; if one minute breaks both sides -> long taken and the stop is checked in that same minute (pessimistic); stop 0.5 x ATR20 from entry;
once the high (low) reaches +1.5R the stop trails 1R behind the best price; stop is checked before the trail update in every minute; exit at 15:14 close.
PASS: same bar as H1 (BUILD 22-24 t >= 2, CHECK 25-26 t >= 2, combined t >= 3, >= 4 of 5 years positive, top 5 trades < 50% of profit). 2 variants counted.

## H2 keyword map (frozen with H2, written before the data was opened for H2)
Day assignment for every announcement: published after 15:30 of the previous trading day and before 09:15 of day d -> belongs to d.
acquisition/merger = subject contains Acquisition | Amalgamation | Merger | Scheme of Arrangement; takeover = SAST | Takeover | Open Offer;
press = Press Release | Investor Presentation; analyst = Analysts/Institutional Investor Meet | Schedule of Analysts; management = Change in Management | Resignation |
Appointment | Change in Director | Cessation. Excluded: any stock-day that is a results event by the H0 definition. Rank = ATR20 (descending) among the day's catalyst stock-days.

## H3..H10 - queued (spec written before each test; order = expected value / cost)
H3 gap behaviour at stock level by context (gap-down fill / gap-up continuation, R-measured with stop).
H4 relative strength vs own sector at 10:15, hold to close.
H5 last-hour drift (14:15-15:15) on the day's strongest/weakest liquid stocks.
H6 overnight-news-free high-rvol days (attention without news) - ORB15.
H7 Monday / expiry-day effects on volatile stocks.
H8 exits on SAME entries (tick days only): trail from +1.5R vs live exits (P8 candidate).

## H3 - BIG GAPS WITHOUT RESULTS: GO, FILL, OR TRAP?  (registered 9 Dec 2026 15:5x IST, before running; 3 variants, all counted)  [OLD DATA 1-min, CLEANED bars (D1)]
Why: V2-A works on results days when the opening gap is big vs the stock's normal range (reaction >= 0.5 ATR20). Question: is it the NEWS or the GAP REACTION?
If big gaps without results also work, V0.2 gets many more trades a day; if they fail, V2-A's edge is tied to results news (and stays seasonal).
Trap check (owner 8 Dec 00:03): a break that fails is a trap - H3c trades the trap itself.
Selection each day: liquid universe (as H1), NOT a results stock-day (H0 definition), reaction = |gap| / ATR20 >= 0.5; top 5 per day by reaction. Window 2022-01 .. 2026-11-09
(results history ends there - outside it non-results days cannot be told apart). Engine = shared ORB15 on cleaned bars (range 09:15-09:29, entries 09:30-12:59, fill at the
range level, stop 0.5 x ATR20, trail 1R from +1.5R, exit 15:14 close, cost 0.195%).
- H3a GAP-AND-GO: only the break IN the gap's direction is traded (a break the other way first = no trade that day).
- H3b GAP-FILL: only the break AGAINST the gap's direction is traded (a break in the gap's direction first = no trade).
- H3c TRAP REVERSAL: the first break goes in the gap's direction and FAILS - a minute closes back inside the range within 15 minutes of the break; enter the OTHER way at
  that minute's close; stop 0.5 x ATR20 from entry; same trail / exit; entries only up to 12:59.
Read-out also: trap rate = share of gap-direction breaks that close back inside the range within 15 minutes.
PASS (each variant): BUILD 22-24 t >= 2, CHECK 25-26 t >= 2, combined t >= 3.0, >= 4 of 5 years positive, top 5 trades < 50% of profit. V0.2 count becomes 12;
Bonferroni 5% bar ~3.6 is reported next to each t for honesty. FAIL -> disproven, no tuning.

## H4 - THE DAY AFTER RESULTS  (registered 9 Dec 2026 19:5x IST by the daily session, before running; 2 variants, all counted; script v02/research/h4.py)  [OLD DATA 1-min, CLEANED bars (D1)]
Why: H3 proved the edge needs results NEWS. V2-A trades only the results day itself; if the information keeps moving the stock on the NEXT day, V0.2 gets more
trades per results season (faster evidence toward the 200-trade checkpoint). Also covers results released DURING market hours, which V2-A never trades.
Engine = shared ORB15 on cleaned bars, unchanged (range 09:15-09:29, entries 09:30-12:59 either side, fill at the range level, stop 0.5 x ATR20, trail 1R from +1.5R,
exit 15:14 close, cost 0.195%). Day d must not itself be a results day (H0 definition); d-1 = the previous trading day and <= 9 Nov 2026 (results history ends).
- H4a DAY-2 AFTER A V2-A PICK: the stock was a V2-A pick on d-1 (results before 09:15 of d-1, |gap|/ATR20 >= 0.5, top 5 of d-1 by reaction); trade it on d; top 5 per day by the d-1 reaction.
- H4b NEXT DAY AFTER IN-HOURS RESULTS: a results announcement/filing published 09:15-15:29 on d-1; reaction = |close d-1 / close d-2 - 1| / ATR20 (of d) >= 0.5; top 5 per day by reaction.
PASS (each variant): BUILD 22-24 t >= 2, CHECK 25-26 t >= 2, combined t >= 3.0, >= 4 of 5 years positive, top 5 trades < 50% of profit. V0.2 count becomes 14;
Bonferroni 5% bar ~3.7 (incl. ~90 project tries) reported next to each t. FAIL -> disproven, no tuning. A pass = a second candidate, NOT merged into V2-A without its own live paper.

## H6 - LAST-HOUR DRIFT ON THE DAY'S STRONGEST / WEAKEST STOCKS  (registered 11 Dec 2026 15:5x IST by the work block, before running; 2 variants, counted)  [OLD DATA 1-min, CLEANED bars (D1)]
Why: V0.2's only survivor (V2-A) trades only in results weeks. V0.2 needs ideas that can trade EVERY day. Queued idea from 8 Dec (old H5 slot): does a strong intraday
move continue (or reverse) in the last hour, when funds finish their orders? No news needed, so it can trade daily. Owner 8 Dec: check for traps -> both directions tested.
Selection each day at 14:15 (close of the 14:14 bar, minute 299): liquid universe (as H1); move = close(14:14) / day open - 1; strength = move / ATR20; take the 5 highest
strength (> 0) and the 5 lowest (< 0). Entry = close of the 14:14 bar; exit = close of the 15:14 bar unless stopped; stop 0.5 x ATR20 from entry (no trail - 1 hour);
cleaned bars; cost 0.195%; window 2022-01 .. 2026-12-07 (no news needed).
- H6a MOMENTUM: long the 5 strongest, short the 5 weakest.
- H6b REVERSAL: short the 5 strongest, long the 5 weakest.
PASS (each): BUILD 22-24 t >= 2, CHECK 25-26 t >= 2, combined t >= 3.0, >= 4 of 5 years positive, top 5 trades < 50% of profit. A pass also needs its 2017-21 exam
(minute bundles exist) before live paper.

## H7 - ATTENTION WITHOUT NEWS (volume surge at the open, no announcement)  (registered 11 Dec 2026 15:5x IST, before running; 1 variant, counted)  [OLD DATA 1-min + NSE history, CLEANED bars]
Why: news days work (V2-A); H2 showed announcements other than results do not. Is unusual buying/selling interest with NO public news (informed traders / block flow) itself
the information? It would trade on most days. Selection at 09:30: liquid universe, rvol15 = volume 09:15-09:29 / its 10-day average >= 3, NOT a results stock-day and NO
H2-catalyst announcement for that day (H0/H2 definitions, so window 2022-01 .. 2026-11-09); top 5 per day by rvol15. Trade = shared ORB15 engine on cleaned bars (V2-A exits).
PASS: same bar as H6. V0.2 count after H6 + H7 = 18; Bonferroni 5% bar ~3.7 reported next to each t.

## H8 - ORDER BOOK AT THE BREAKOUT: does the book confirm the break?  (registered 12 Dec 2026 13:5x IST, before running; 1 variant counted)  [TICK-DAY BOOK SNAPSHOTS - minute grain]
Why: escape rule (11 Dec) - minute price/volume shapes are exhausted; next level = information minute bars cannot see. V0's recorder saves a book snapshot of every liquid
stock every minute (book-DAY.csv: price, best bid/offer, total pending BUY quantity, total pending SELL quantity), on every live day since 19 Oct 2026.
Idea: a breakout with far more pending buyers than sellers (long) is backed by real demand; one against the book is more likely a trap (owner 8 Dec: check traps).
Data: every book day with total quantities filled (19 Oct 2026 onward; days with < 300 stocks or a broken feed skipped and listed). Universe: liquid (20-day turnover >= Rs 25 cr,
price >= 50, from the daily tables; ATR20 = last available value before the day).
Per stock-day: range = high/low of the snapshot prices 09:15-09:29; break = first snapshot 09:30-12:59 above the range high (long) / below the low (short);
entry = THAT snapshot's price (not the range level - realistic); OBI = (total buy qty - total sell qty) / (total buy + total sell) at the same snapshot.
Exit on later snapshots: stop 0.5 x ATR20 (fill at the stop, or at the snapshot price if it gapped beyond), trail 1R behind the best once +1.5R, else the 15:14 snapshot. Cost 0.195%.
- H8a BOOK-CONFIRMED BREAKS: only breaks with OBI x side >= +0.2; top 10 per day by OBI x side.
Read-out: H8a; the same table for ALL breaks (baseline, top 10 by |gap|/ATR20 for comparability is NOT used - baseline = all breaks), and for book-AGAINST breaks (OBI x side <= -0.2).
PASS (sized for ~25 days, stated before running): H8a mean R > 0 with day-clustered t >= 2.0; positive in BOTH halves (first vs second half of the days);
mean R above the all-breaks baseline in both halves. A pass = SHADOW on live days (rule 0v), never live paper on this evidence alone. V0.2 count becomes 19.

## H9 - PRE-OPEN ORDER BOOK (09:00-09:08) PREDICTS THE DAY  (registered 12 Dec 2026 14:2x IST, before running; 2 variants counted)  [TICK-DAY PRE-OPEN + BOOK SNAPSHOTS]
Why (escape-rule level-up, owner rule 0b-8 "pre-open book"): before 09:08 every order for the opening auction is visible as total pending buy vs sell quantity.
A heavy one-sided pre-open book is information about real demand that no minute bar shows. Tradable every day.
Data: preopen-DAY.csv (V0 recorder: indicative price, total buy/sell qty, prev close, every few seconds 09:00-09:15) on every day it is complete (>= 300 stocks; from 12 Nov 2026),
outcome on that day's book-DAY.csv minute snapshots (H8 engine). Universe: liquid (as H8). Snapshot = each stock's last pre-open row at or before 09:08:00.
PIB = (total buy - total sell) / (total buy + total sell); gap_ind = indicative price / prev close - 1.
Trade: side = sign(PIB); entry = the 09:15 book snapshot price (first snapshot of the day); stop 0.5 x ATR20, trail 1R from +1.5R, exit 15:14 snapshot (H8 rules); cost 0.195%.
- H9a: |PIB| >= 0.3, top 10 per day by |PIB|.
- H9b: as H9a but only where the indicative gap has the same sign as PIB (book and price agree).
Read-out also: same-sign rate of PIB vs the 09:15 -> 15:14 move for all liquid stocks.
PASS (each; ~16 days, stated before running): mean R > 0 with day-clustered t >= 2.0, positive in both halves of the days. A pass = shadow only. V0.2 count becomes 21.

## H10 - OTHER NEWS + STRONG MARKET REACTION (the V2-A recipe applied to non-results catalysts)  (registered 12 Dec 2026 15:0x IST, before running; 1 variant counted)  [OLD DATA 1-min + NSE history, CLEANED bars]
Why: H0 (results ranked by ATR) failed but H0c (results ranked by the gap REACTION) passed. H2 (other catalysts) was only ever tested ranked by ATR - the reaction version
was never tested. H3 (gaps WITHOUT results) mixed catalyst days with no-news days. If catalysts + reaction works, V0.2 gets trades outside results season.
Spec: = V2-A (H0c) exactly (cleaned bars, ORB15, stop 0.5 ATR20, trail 1R from +1.5R, out 15:15, cost 0.195%, window 2022-01 .. 2026-11-09) except the event:
an H2 catalyst announcement (H2 keyword map, published 15:30 prev day - 09:15) and NOT a results stock-day; reaction |gap|/ATR20 >= 0.5; top 5 per day by reaction.
PASS: BUILD 22-24 t >= 2, CHECK 25-26 t >= 2, combined t >= 3.0, >= 4/5 years positive, top-5 trades < 50% of profit. Count becomes 23 (Bonferroni bar ~3.8 reported).
Also observed (to plan data work, not the pass): Oct-Dec 2026 tick files have NO F&O instruments, so open-interest ideas cannot be tested from V0's feed (oi empty for equities).

## S1 - V2-A SHADOW FILTER: SKIP BREAKS AGAINST THE ORDER BOOK  (registered 12 Dec 2026 14:3x IST by the cloud-only daily session, BEFORE any data look; 1 variant, counted)  [TICK-DAY BOOK SNAPSHOTS, live shadow]
Why: H8 side finding (24 book days, 1,527 breaks): breaks with the pending book AGAINST the break lost -0.20R (t -4.4, both halves) vs -0.09R for all breaks = a trap sign.
V2-A trades are breaks too, but results-day stocks may behave differently - so this is a NEW hypothesis on V2-A's own trades, judged only on them.
Definition: for each V2-A paper trade, OBI = (total_buy_qty - total_sell_qty) / (total_buy_qty + total_sell_qty) from V0's book-DAY.csv, last snapshot of that stock at or
before the entry time (minute grain, same file and formula as H8); agree = OBI x side (BUY +1 / SELL -1). Shadow rule: SKIP the trade when agree <= -0.2. No book row within
3 minutes before entry = 'no data' (kept, counted separately). Live V2-A is NOT changed - the filter is computed after the close on the live paper trades (rule 0v style).
Script: v02/research/s1_book_shadow.py (trades CSVs + book dir). Smoke-tested on synthetic data only before registration was pushed.
Read-outs: (a) RETRO LOOK, hint only, NOT a decision: the 30 T1 tick trades (22 Oct - 6 Nov 2026, book recorded) as re-created by the E1 replay validation
(v02/app/data/trades-replay-DAY.csv on the laptop, same format as live) - kept vs skipped R;
(b) LIVE SHADOW from the Jan 2027 season: every V2-A live paper trade, running table kept / skipped / no-data (n, mean R, t-day), both halves.
PROMOTE (frozen live rule change for V2-A, decided by V0.2 under the directive) only when ALL hold on LIVE trades (retro trades excluded): >= 20 skipped trades;
skipped mean R < 0 with day-clustered t <= -2.0; kept mean R > all-trades mean R in BOTH halves; the filter adds no losing day count. Otherwise V2-A stays as it is.
REJECT early if after >= 20 skipped live trades the skipped mean R is >= 0. V0.2 hypotheses tried becomes 24.

## H11 - RESULTS PUBLISHED DURING MARKET HOURS: TRADE THE SAME-DAY REACTION  (registered 12 Dec 2026 20:0x IST by the daily session, BEFORE any real-data run; 1 variant, counted)  [OLD DATA 1-min + NSE history, CLEANED bars (D1)]
Why: V2-A only covers results known BEFORE the open (~360 trades/year). C2 (below) shows V2-A alone needs ~1.3-3.8 years of live trades to meet section 8 criterion 2,
so V0.2 needs MORE independent trades of the same proven kind. H4b showed in-hours results do not carry to the NEXT day; this tests the SAME day, right after publication.
Events: first results announcement/filing of a stock on day d (same text filter as events.py / h4.py) with NSE timestamp 09:16-13:00 -> minute a (0 = 09:15);
stock-days that ALSO had results before the open (V2-A events) are excluded. Universe as always (20-day turnover >= Rs 25 cr, price >= Rs 50). Days to 2026-11-09.
Reaction: react = |close(a+14) / close(a-1) - 1| / ATR20 (first 15 minutes after publication vs the last price before it). Candidates react >= 0.5; top 5 per day by react.
Trade: range = high/low of minutes a..a+14; entry = first break of that range either side from minute a+15, within 120 minutes and before 14:15; stop 0.5 x ATR20 x entry;
trail from +1.5R by 1.0R (same as ORB15); exit 15:14 close. Cost 0.195% round trip. Cleaned bars (D1 filter). Script v02/research/h11.py (smoke-tested on synthetic data only).
PASS: BUILD 22-24 t >= 2, CHECK 25-26 t >= 2, combined t >= 3.0, >= 4/5 years positive, top-5 trades < 50% of profit; >= 100 trades in total, else INCONCLUSIVE (not a pass).
A pass = second candidate "V2-B" (live paper next to V2-A; 2017-21 exam blocked as for V2-A). V0.2 count becomes 25 (Bonferroni 5% bar ~3.9 reported).

## C2 - POWER CHECK: HOW LONG UNTIL V2-A ALONE CAN MEET SECTION 8? (12 Dec 2026, planning arithmetic, not a hypothesis; script v02/research/c2_power.py)
Inputs = V2-A D1 numbers (n 1,747, +0.121R, t 3.90, 557 trade days 2022-26). Per-trade SD 1.30R; ~360 trades/year on ~115 days (3.1 per trade day, results seasons only).
| true edge | expected live t = 2 at | 80% sure of t >= 2 at | chance t >= 2 after 200 live trades | chance live mean < 0 after 200 |
| +0.07R | 1,373 trades (3.8 yr) | 2,768 (7.7 yr) | 11% | 22% |
| +0.10R | 673 (1.9 yr) | 1,356 (3.8 yr) | 18% | 14% |
| +0.121R | 459 (1.3 yr) | 926 (2.6 yr) | 25% | 9% |
PROVEN (arithmetic): section 8 criterion 1 (200 live trades) is reachable in ~7 months, but criterion 2 (live lower 95% bound > 0) with V2-A ALONE would take ~1.3-3.8 years
for a realistic edge (+0.07..0.12R); day-clustering makes it a little longer. The pass mark is NOT moved. Consequence for the plan: the fastest honest path to Checkpoint 1
is MORE independent proven trades (more edges -> more trades per year, pooled), not waiting on V2-A; and never judging V2-A live after a few weeks (a true +0.10R system
is below zero after 200 trades 14% of the time). Discovery work is therefore ranked by "adds results-like event trades" (H11 first).

## H12 / H13 - V2-A CAPACITY: NO TOP-5 CAP / STRONGER REACTION ONLY  (registered 13 Dec 2026 11:3x IST, before running; 2 variants counted)  [OLD DATA 1-min, CLEANED bars]
Why (C2): V2-A alone needs 1.3-3.8 years of live trades to meet section 8; more trades of the SAME proven kind shorten that. Does the edge hold for every qualifying
results stock (not only the top 5 per day), and is it stronger for bigger reactions? V2-A itself is NOT changed by this; a pass would be a new candidate.
Spec = D1 (V2-A on cleaned bars, results events, window 2022-01 .. 2026-11-09, same engine, exits and cost) except the selection:
- H12 ALL QUALIFIERS: every results stock-day with react >= 0.5 (no per-day cap).
- H13 STRONG ONLY: react >= 1.0, top 5 per day.
PASS (each): BUILD t >= 2, CHECK t >= 2, combined t >= 3.0, >= 4/5 years positive, top-5 trades < 50% of profit. Read-out also: the extra trades of H12 alone
(ranked 6th and below each day) - mean R and t, to see if they carry the edge. V0.2 count becomes 27 (Bonferroni bar ~3.9 reported).

## H14 - PEER SPILLOVER: results of one company move its industry peers the same morning  (registered 13 Dec 2026 13:3x IST, before running; 1 variant counted)  [OLD DATA 1-min + NSE history, CLEANED bars]
Why (DISCOVERY rank 1): results are the only proven information source; a strong results reaction may re-price peers that report later (same demand/margin news),
which would give results-type trades in more stocks. Industry map: tools/data/nifty500-industry.csv (current Nifty 500 membership - survivorship caveat stated; 20 broad
NSE industries, e.g. all 101 financials together - a coarse map, so this is a first, cheap test).
Spec each day (window 2022-01 .. 2026-11-09): LEADERS = results stock-days (H0 definition) in the liquid universe with react = |gap|/ATR20 >= 1.0; leader direction = sign(gap)
(if a day's leaders in one industry disagree in direction, that industry is skipped that day). PEERS = liquid stocks in the same industry, NOT a results stock-day,
not a leader; per industry the 3 peers with the highest 20-day turnover. Trade each peer with the shared ORB15 engine on cleaned bars (range 09:15-09:29, entries 09:30-12:59,
stop 0.5 x ATR20, trail 1R from +1.5R, out 15:14, cost 0.195%), but ONLY the first break IN the leader's direction (a first break the other way = no trade).
PASS: BUILD 22-24 t >= 2, CHECK 25-26 t >= 2, combined t >= 3.0, >= 4/5 years positive, top-5 trades < 50% of profit. Read-out: the same peers trading the OPPOSITE break.
V0.2 count becomes 28 (Bonferroni bar ~3.9 reported).

## H15 - RESULTS-DAY STRATEGY ON SMALLER STOCKS (turnover Rs 10-25 cr)  (registered 13 Dec 2026 13:5x IST, before running; 1 variant counted)  [OLD DATA 1-min, CLEANED bars]
Why (DISCOVERY rank 2): H12 (live) uses only stocks with 20-day turnover >= Rs 25 cr. Smaller results stocks would add trades if the edge survives their wider spread.
Spec = H12 exactly (results stock-days, react >= 0.5, no cap, ORB15 on cleaned bars, same exits, window 2022-01 .. 2026-11-09) but ONLY stocks with
10 <= to20 < 25 crore (price >= 50). Cost raised for size: 0.195% + 0.05% extra spread = 0.245% round trip (C1 spread tiers for small stocks ~0.05-0.1%/side - stated).
PASS: BUILD t >= 2, CHECK t >= 2, combined t >= 3.0, >= 4/5 years positive, top-5 trades < 50% of profit. Count becomes 29.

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

### H0 RESULT (run 8 Dec 2026 00:4x, spec unchanged) - FAIL. The results-day effect does NOT replicate with a simple volatility (ATR) ranking.
Event mapping verified: results stock-days move 1.90% (09:30->close) vs 1.29% on other days, |gap| 1.27% vs 0.58% (11,329 results stock-days 2022-26).
| H0a ATR top 10% | n 897 | ALL +0.010R (t 0.3, t-day 0.3) | BUILD +0.053 (t 1.3) | CHECK -0.055 (t -1.0) | years + 3/5 (2026 -0.17) | FAIL |
| H0b ATR top 20% | n 1,812 | ALL +0.015R (t 0.7) | BUILD +0.029 (t 1.0) | CHECK -0.003 (t -0.1) | years + 3/5 | FAIL |
Meaning: "results day on a normally-volatile stock" is NOT enough. V0.1's Alpha #1 (+0.17R, t 3.6) used an ML rank that includes the opening GAP; if its edge is real it comes
from the market's REACTION to the news, not from the news + volatility alone. This is an important warning for Alpha #1 (V0.1) - reported, not acted on (V0.1 is not V0.2's).

### H2 RESULT (same run) - FAIL. Catalysts beyond results lose.
| H2a top 20/day by ATR | n 19,228 | -0.064R (t -9.8, t-day -6.8) | BUILD -0.068 | CHECK -0.055 | 0/5 years | FAIL |
| H2b top 5/day by ATR | n 5,132 | -0.021R (t -1.7) | BUILD -0.018 | CHECK -0.026 | 1/5 | FAIL |
Breakouts on stocks with a non-results announcement behave like any other breakout: they lose the cost. V0.2 hypotheses tried: 8, survivors 0.

## H0c - RESULTS DAY + MARKET REACTION (gap)  (registered 8 Dec 2026 00:5x, AFTER H0 failed - a new idea, counted, stricter by count)  [OLD DATA 1-min + NSE history]
Idea: the edge lives in how strongly the market reacts to the results at the open, not in the stock's normal volatility.
Selection: results event stock-days (H0 definition) in the liquid universe; reaction = |gap| / ATR20 (gap = 09:15 open vs previous close); take the top 5 per day
with reaction >= 0.5. Trade: the same ORB15 engine (unchanged). One variant only. PASS: same bar as H1 (combined t >= 3, both halves t >= 2, >= 4/5 years).

### H0c RESULT (run 8 Dec 2026 00:5x, spec unchanged) - PASS -> CANDIDATE "V2-A" (first V0.2 candidate)
n 1,682 trades on 554 days (2022-01 .. 2026-11-09), +0.131R/trade after costs, t 4.07 (t-day 3.88), win 50.6%, days positive 54.5%, worst day -5.6R, top 5 trades = 19% of profit.
| 2022 +0.063 (237) | 2023 +0.082 (355) | 2024 +0.114 (407) | 2025 +0.153 (359) | 2026 +0.229 (324) | -> 5/5 years positive, rising.
BUILD 22-24 +0.090 (t 2.41) PASS; CHECK 25-26 +0.189 (t 3.33) PASS; combined t 4.07 >= 3 PASS; top-5 share 0.19 PASS.
Multiple testing: V0.2 count 9 (+ ~90 project-wide before) -> Bonferroni 5% bar ~3.6; t 4.07 / t-day 3.88 clear it.
Observations (NOT used, NOT tuned - would be new hypotheses): shorts +0.21R vs longs +0.04R; trades in the gap's direction +0.21R vs against +0.07R.
Still required before live paper: (1) 2017-21 final exam - needs NSE board/results history for 2017-21 (not yet collected); (2) tick-level fill check;
(3) live paper on frozen rules (next results season mid-Jan 2027). V0.2 hypotheses tried: 9, survivors 1.


## C1 - TRADE-COST STUDY FOR V2-A  (registered 8 Dec 2026 09:4x IST, before computing; a measurement, not a hypothesis - not counted)  [OLD DATA trades + TICK-measured cost parts]
Question: is the flat 0.195% right for V2-A's stocks, and what is V2-A worth at different trade sizes?
Per-trade round-trip cost = statutory (Zerodha schedule checked 8 Dec 2026: brokerage min(Rs20, 0.03%)/order, STT 0.025% sell, NSE txn 0.00322%/side (highest value
on Zerodha's pages, conservative), SEBI Rs10/cr, GST 18% on brokerage+txn+SEBI, stamp 0.003% buy) + full spread by the stock's 20-day turnover tier (R-002, measured on
12 tick days: <50cr 0.052% | 50-100 0.044 | 100-250 0.036 | 250-500 0.030 | 500cr+ 0.025) + slippage 0.015%/side (R-002: 0.010-0.017).
Position = risk / stop distance (0.5 x ATR20). Sizes: risk Rs 1,000 / 2,500 / 5,000 / 10,000 per trade. Sensitivity: spread x1.5 (results days may be wider - not yet measured).
Also: position as % of the stock's average 15-minute turnover (fill-size realism).
Decision rule: V2-A stays a CANDIDATE only if net R > 0 with t >= 3 at the paper size chosen; paper size = the smallest risk step where the average cost <= 0.15%,
unless position > 5% of average 15-min turnover for more than 10% of trades.

### C1 RESULT (run 8 Dec 2026 09:5x, spec unchanged)
V2-A stocks: median stop 1.48%, median 20-day turnover Rs 108 cr (352 trades <50cr, 441 50-100, 498 100-250, 230 250-500, 161 500cr+).
| risk/trade | median position | avg cost (statutory) | net R (t) spread x1.0 | net R spread x1.5 | Rs per trade (x1.0) |
| Rs 1,000 | Rs 67.8k | 0.168% (0.098) | +0.153 (4.75) | +0.139 (4.32) | +153 |
| Rs 2,500 | Rs 1.69 L | 0.135% (0.065) | +0.176 (5.49) | +0.162 (5.05) | +441 |
| Rs 5,000 | Rs 3.39 L | 0.120% (0.051) | +0.186 (5.78) | +0.172 (5.35) | +928 |
| Rs 10,000 | Rs 6.78 L | 0.113% (0.043) | +0.190 (5.93) | +0.176 (5.49) | +1,904 |
Flat 0.195% (as tested in H0c) was CONSERVATIVE for V2-A: real cost 0.11-0.17% depending on size. Every size and both spread cases: positive every year 2022-26.
Fill size: positions are far below the stocks' average first-15-min turnover (>5% only for 2% of trades at Rs 10k risk).
DECISION (by the frozen rule): V2-A paper size = Rs 2,500 risk per trade (smallest step with average cost <= 0.15%). Expected about +0.18R = ~Rs 440 per trade before
the 2017-21 exam and tick checks. Open item: spreads on RESULTS days are not yet measured on ticks (x1.5 case covers a 50% wider spread; still t 5.0).

## T1 - V2-A TICK-LEVEL FILL CHECK + RESULTS-DAY SPREAD  (registered 8 Dec 2026 22:5x IST, before computing; a measurement, not counted)  [TICK]
Data: the V2-A trades (H0c list) that fall on recorded tick days 22, 23, 26, 27, 28, 29, 30 Oct and 6 Nov 2026 (29 trades, Q2 results season).
Tick replay per trade: range = high/low of traded prices 09:15:00-09:29:59; entry = first tick 09:30-12:59 with price above the range high (long) / below the low (short),
filled at that tick's OFFER (long) / BID (short); stop 0.5 x ATR20 from the fill (same ATR as the minute test); stop triggers on the first tick at or beyond it and exits at
that tick's BID (long) / OFFER (short); trail 1R behind the best price once +1.5R is reached; else exit at the last quote before 15:15. Costs: statutory at Rs 2,500 risk +
0.015%/side latency slippage (spread is already inside the bid/offer fills). Also: full spread (offer-bid)/mid at the entry tick.
Read-out: tick R vs minute R per trade (mean difference, same sign %), and results-day entry spread vs the C1 tier assumption.
Decision: if tick R averages more than 0.15R below minute R, V2-A is flagged (minute-data results overstated) and the paper cost model is raised; otherwise the minute
results stand. 29 trades = a sanity check, not proof.

### T1 RESULT (run 8 Dec 2026 23:0x, spec unchanged) - FLAG (by the frozen rule), cause found
30 V2-A trades on 8 tick days (Q2 results season). Same side in 29/30, same sign in 30/30. Minute R mean +0.934, tick R mean +0.603, difference -0.331 (median -0.042).
Without INFY 23 Oct the two agree closely (most trades within +-0.1R; gaps on trailing winners: KEI -0.39, MPHASIS -0.49, GODFRYPHLP -0.42, THERMAX -0.34 - ticks trail out earlier).
INFY 23 Oct: minute R +8.45 vs tick R +1.16. CAUSE: a BAD PRINT in the Zerodha minute history (minute low 1014.8 = -12%; ticks never below ~1154). The minute test's trailing
stop followed the fake low and booked a fake +8.45R. Also: Zerodha history is dividend-adjusted (~2% below tick prices that day) - harmless for % moves.
Results-day entry spread (ticks): median 0.053%, mean 0.056%, p90 0.086% - about 1.5x the C1 tier assumption (C1's x1.5 case covers it: +0.162R at Rs 2,500).
Decision by the rule: V2-A FLAGGED until a clean-data re-run (D1) confirms it; trailing-stop exits on minute data are optimistic by ~0.1-0.4R on big winners.

## D1 - V2-A ON CLEANED MINUTE DATA (bad-print filter)  (registered 8 Dec 2026 23:1x, before running; a data-correctness re-run of H0c, spec otherwise unchanged)
Filter, applied to every minute before the ORB15 engine: high capped at max(close[m-1], close[m], close[m+1]) x (1 + 0.5 x ATR20), low floored at
min(close[m-1], close[m], close[m+1]) x (1 - 0.5 x ATR20) (a genuine fast move moves the closes too; a lone spike does not). Range, entry, stop, trail, exit = H0c unchanged.
Read-out: same table as H0c + number of trades whose R changed by more than 0.5R + the 10 biggest changes.
Decision: V2-A stays a CANDIDATE only if the cleaned run still passes the H0c bar (BUILD t >= 2, CHECK t >= 2, combined t >= 3, >= 4/5 years, top-5 < 50%).
If it fails, V2-A is demoted and the result is reported as it is.

### D1 RESULT (run 8 Dec 2026 23:2x, spec unchanged) - PASS. V2-A stays a CANDIDATE (flag from T1 cleared).
Cleaned bars: 1,747 trades, +0.121R/trade (flat 0.195% cost), t 3.90 (t-day 3.74), win 50.5%, days positive 54.6%, worst day -5.6R, top-5 share 19%.
| 2022 +0.064 | 2023 +0.088 | 2024 +0.123 | 2025 +0.105 | 2026 +0.212 | -> 5/5 positive. BUILD 22-24 +0.097 (t 2.65) PASS; CHECK 25-26 +0.156 (t 2.87) PASS.
64 of 1,753 trades changed by > 0.5R (77 got a different entry because the filter also trims spikes inside the 09:15-09:30 range). Biggest: INFY 23 Oct 2026 +8.39 -> +1.87.
Bad prints cut V2-A by ~0.01R/trade on average - small. Best current estimate for V2-A at Rs 2,500 risk with real costs: about +0.16R (minute), and a further ~0.05-0.1R
lower for earlier tick trailing exits (T1) -> realistic expectation +0.07 to +0.12R per trade until live paper shows otherwise. From now on every V0.2 minute test uses the cleaned bars.

## DECISION 8 Dec 22:4x - V2-A FINAL EXAM
The 2017-21 final exam cannot be run: NSE refuses automated downloads of 2017-21 board-meeting/results history from the laptop, and V0.2 will not depend on Amit
downloading it by hand. V2-A's final test = FROZEN LIVE PAPER from the Jan 2027 results season (truly unseen data, stronger than any history test). The checkpoint
(PROPOSAL section 8) is judged on that paper record. Any future hypothesis that needs no event data still gets its 2017-21 exam (minute bundles 2017-21 are on the laptop).

## E1 - V0.2 LIVE PAPER PROGRAM (engineering, 8 Dec 2026 23:0x)  [TICK, live]
v02/app/v02-live.mjs runs V2-A (frozen: H0c selection, ORB15, stop 0.5 ATR, trail 1R from +1.5R, out 15:15, Rs 2,500 risk, Zerodha costs + 0.015%/side) on V0's live ticks file
(read-only). Daily stats = last 20 days of V0's Zerodha minute candles (data\kite\day); results events = V0's NSE announcement recorder (data\news-live-*.jsonl): results/outcome
filings 15:30 prev day - 09:15, plus 'Board Meeting ... Financial Results' intimations naming today. Writes only v02/app/{data,logs}.
VALIDATION (same code, replay mode, 8 tick days, forced to the H0c picks): 30 trades, 27 identical to T1 and 3 within 0.08R (square-off quote timing); mean +0.599R vs T1 +0.603R.
Self-selection differs from the research picks on some days because research prices are dividend-adjusted while ticks are not; live uses same-day unadjusted data on both sides.
Known differences from the research spec (accepted, measured live): board-meeting events come from RSS intimations (coverage may be lower than NSE's API list); open = first tick at 09:15.
Start: user scheduled task "V0.2-Live" every 10 min 09:05-15:25, hidden (run-hidden.vbs); single-instance lock; restart-safe (re-reads the day's ticks). Undo: uninstall-v02-live.bat.

## E1 fixes (8 Dec 23:2x) - found by the laptop install log
(1) daily stats: an empty holiday folder (10 Nov) made every stock look short of 20 days -> 0 stocks. Fixed: holidays/empty folders skipped, >= 15 of 20 days required.
(2) company names: Zerodha names are abbreviated, NSE announcements use full names -> ~66 of 511 stocks would be missed. Fixed: nse-names.json (2,446 NSE full names
-> symbols from NSE's own announcement history) covers all 490 tradable stocks; Zerodha names stay as fallback.
(3) scheduled task was created as "today only" -> re-created as DAILY 09:05, every 10 min for 6h20m. Validation re-run unchanged (23 Oct: 5 trades, same result).

### H3 RESULT (run 9 Dec 2026 15:4x IST, spec unchanged) - FAIL, all 3 variants. DISPROVEN.
5,477 big-gap non-results stock-days (top 5/day, reaction >= 0.5 ATR20) on 1,172 days, 2022-01 .. 2026-11-09, cleaned bars, script v02/research/h3.py.
| H3a gap-and-go | n 1,827 | -0.011R (t -0.4) | BUILD +0.014 (t 0.4) | CHECK -0.043 (t -1.0) | years + 3/5 | FAIL |
| H3b gap-fill   | n 2,758 | -0.028R (t -1.3) | BUILD -0.009 | CHECK -0.057 (t -1.5) | years + 2/5 | FAIL |
| H3c trap reversal | n 1,411 | -0.111R (t -4.0) | BUILD -0.089 | CHECK -0.137 | years + 1/5 | FAIL |
Trap rate: 77% of gap-direction breaks close back inside the 09:15-09:30 range within 15 minutes - but trading that "trap" the other way LOSES (-0.11R, every year but 2024):
a quick dip back into the range is normal noise, not a trap signal.
Meaning (PROVEN on 5 years): the same gap reaction that works on results days (V2-A +0.12R) is worth nothing without results news. V2-A's edge comes from the NEWS
plus the reaction together, so V0.2's live candidate stays seasonal (results weeks). Next ideas must bring their own information (news, flows), not price shape alone.
V0.2 hypotheses tried: 12, survivors 1 (V2-A).

### H4 RESULT (run 10 Dec 2026 15:5x IST by the work block, spec + script unchanged) - FAIL, both variants. DISPROVEN.
| H4a day-2 after a V2-A pick | n 1,592 on 548 days | +0.017R (t 0.6) | BUILD +0.027 (t 0.8) | CHECK +0.004 (t 0.1) | years + 4/5 | FAIL (t far below 2/3) |
| H4b next day after in-hours results | n 1,172 on 483 days | +0.028R (t 0.9) | BUILD +0.028 (t 0.7) | CHECK +0.028 (t 0.6) | years + 4/5 | FAIL |
Meaning (PROVEN on 5 years): the results news is used up on the FIRST session that can trade it. The next day is a near coin flip after costs (shorts a little better than
longs in both - not tested, would be a new idea). V2-A stays results-day only. V0.2 hypotheses tried: 14, survivors 1 (V2-A).

## H5 - V2-A RANKED BY THE STOCK'S OWN REACTION (market part of the gap removed)  (registered 10 Dec 2026 19:4x IST by the cloud-only daily session, BEFORE any real-data run; counted as 1)  [OLD DATA 1-min + NSE history]
Why (lessons H3 + H4): the edge lives in the market's reaction to the STOCK'S OWN news on the first session. V2-A measures that reaction as |gap| / ATR20, but the gap also
contains the whole market's overnight move (Nifty gaps of 1-2% on global news). On such days V2-A's top 5 can be filled with stocks that only moved with the market.
Removing the market part should measure the news reaction more cleanly. Nothing is fitted (beta fixed at 1). This idea was NOT looked at in any earlier run.
Spec: identical to V2-A on cleaned bars (D1) - same results-event definition, liquid universe, 2022-01 .. 2026-11-09, ORB15, stop 0.5 x ATR20, trail 1R from +1.5R, out 15:15,
flat 0.195% cost - except the ranking: own reaction = |gap - Nifty 50 gap| / ATR20 (Nifty gap = Nifty 09:15 open vs previous Nifty close, from the same daily tables);
keep own reaction >= 0.5, top 5 per day by own reaction. Script v02/research/h5.py (V2-A baseline is recomputed in the same run on the same stock-days).
Read-out: H5 table (H0c format), picks shared with V2-A, the trades only H5 takes vs only V2-A takes, mean R V2-A vs H5 in BUILD and CHECK.
PASS (same bar as H0c): BUILD 22-24 t >= 2, CHECK 25-26 t >= 2, combined t >= 3, >= 4/5 years positive, top 5 trades < 50% of profit.
DECISION: H5 REPLACES V2-A as the frozen live-paper rule (from the Jan 2027 season, before any V2-A live trade) only if it PASSES and its mean R is higher than V2-A's in
BOTH BUILD and CHECK and the only-H5 trades have a positive mean R. Otherwise V2-A stays unchanged and H5 is logged as failed / not better. No further variants (no beta fitting, no thresholds).
V0.2 hypotheses tried after this run: 15.

### H5 RESULT (run 10 Dec 2026 20:3x IST, spec + script unchanged; laptop folders attached by Amit at ~20:00) - PASSES the bar but is NOT BETTER -> V2-A stays unchanged.
Same-run V2-A baseline reproduces D1 exactly (1,747 trades, +0.121R, t 3.90) = the data pipeline is the same as on 8 Dec.
| H5 own reaction | n 1,659 on 528 days | +0.112R (t 3.48, t-day 3.36) | BUILD +0.080 (t 2.10) | CHECK +0.158 (t 2.81) | years + 4/5 (2022 -0.021) | top-5 23% | bar PASSED |
| V2-A (same run) | n 1,747 on 557 days | +0.121R (t 3.90) | BUILD +0.097 (t 2.65) | CHECK +0.156 (t 2.87) | years + 5/5 | top-5 19% |
Picks: 1,725 of ~2,000 shared. Trades only H5 takes: 161, +0.001R (zero). Trades only V2-A takes: 249, +0.107R.
DECISION by the frozen rule: H5 is NOT higher in BUILD (0.080 < 0.097) and the only-H5 trades are not positive -> V2-A stays the frozen rule, unchanged.
Meaning (PROVEN on 5 years): removing the market's overnight move does not clean the signal. Stocks that gapped partly with the market on results day still earn (+0.107R);
the stocks H5 adds instead (small gap, but against the market) earn nothing. The size of the whole gap, market part included, is the better measure.
V0.2 hypotheses tried: 15, survivors 1 (V2-A).

### H6 + H7 RESULTS (run 11 Dec 2026 16:0x IST, specs unchanged, script v02/research/h6_h7.py) - FAIL, all 3. DISPROVEN.
| H6a last-hour momentum | n 11,780 on 1,178 days | -0.105R (t -17.4) | BUILD -0.101 | CHECK -0.110 | years + 0/5 | FAIL |
| H6b last-hour reversal | n 11,780 | -0.180R (t -32.0) | BUILD -0.179 | CHECK -0.181 | years + 0/5 | FAIL |
| H7 attention without news | n 4,776 on 1,171 days | -0.031R (t -1.9) | BUILD -0.009 | CHECK -0.063 | years + 0/5 | FAIL |
Reading: H6 cost alone is ~0.13R (0.195% cost vs a ~1.5% stop over one hour). Momentum earns only ~+0.03R before cost, reversal ~-0.05R: the last hour does carry
a small continuation, far too small to pay costs. H7: a volume surge with no news is noise (every year <= 0). V0.2 hypotheses tried: 18, survivors 1 (V2-A).
ESCAPE RULE (0j) TRIGGERED: 5 rounds in a row without a new survivor (H3, H4, H5, H6, H7), all built on minute prices/volumes. Going one level up:
price-and-volume shape on minute data looks exhausted for daily-trading edges in this universe. Next level = information minute data cannot see:
(a) ORDER FLOW on the recorded tick days (total buy vs sell quantity, 5-level depth, bid/ask imbalance - ~25 tick days, Oct-Dec 2026), (b) the PRE-OPEN order book
(09:00-09:08, recorded daily), (c) F&O positioning (open interest change) where Zerodha gives it. Tick-only ideas are tested on tick days first (rule 0w) with a
pre-registered pass mark sized for the smaller sample; a pass there = shadow on live days, not proof.

### H8 RESULT (run 12 Dec 2026 14:1x IST, spec unchanged, script v02/research/h8_book.py) - H8a FAIL. Side finding (not tested as a rule): breaks AGAINST the book are traps.
24 book days 19 Oct - 10 Dec 2026 (skipped, feed started late: 23 Oct, 10 Nov, 23 Nov, 25 Nov), 11,284 first breaks of the 09:15-09:30 range by liquid stocks.
| group | n | mean R | t-day | win | half 1 | half 2 |
| ALL breaks (baseline) | 11,284 | -0.090 | -3.0 | 44% | -0.053 | -0.127 |
| H8a book agrees, top 10/day | 240 | -0.061 | -0.7 | 41% | +0.019 | -0.142 | -> FAIL (mean < 0, t < 2, half 2 negative)
| book agrees (OBI x side >= 0.2), all | 3,651 | +0.002 | -0.1 | 50% | +0.084 | -0.075 |
| book neutral (-0.2 .. 0.2) | 6,106 | -0.118 | -4.3 | 42% | -0.100 | -0.139 |
| book AGAINST (<= -0.2), all | 1,527 | -0.197 | -4.4 | 37% | -0.186 | -0.206 |
Meaning: the pending-order imbalance does NOT make a break profitable (agreeing breaks only reach break-even before any selection), but a break that goes AGAINST the
book loses about 0.2R in both halves = a measurable TRAP sign (owner 8 Dec "check traps"). Fading it does not pay either (about -0.06R after costs, estimate).
Use: a candidate FILTER for any breakout entry (V2-A's own breaks: skip when the book is against). V2-A has too few tick-day trades to test this now; it becomes a
pre-registered shadow filter on V2-A's live paper trades from the Jan 2027 season. V0.2 hypotheses tried: 19, survivors 1 (V2-A).

### H9 RESULT (run 12 Dec 2026 14:3x IST, spec unchanged, script v02/research/h9_preopen.py) - FAIL. Two data facts found.
14 days (12 Nov - 10 Dec; 25 Nov skipped, book started 09:19), 6,832 liquid stock-days.
| H9a |PIB| >= 0.3, top 10/day | n 140 | -0.038R (t -0.5) | half 1 -0.117, half 2 +0.041 | FAIL |
| H9b + indicative gap same sign | n 0 | - | cannot be computed (data fact 1) | FAIL (no trades) |
| all liquid, side = PIB sign | n 6,832 | -0.173R (t -3.4) | PIB sign = day's move sign 52.3% (|PIB| >= 0.5: 52.9%) |
DATA FACT 1: in V0's pre-open file the price column equals the previous close for ~80% of stocks until 09:08; the auction (equilibrium) price appears only from 09:09.
So "indicative gap at 09:08" does not exist in this data; any pre-open price idea must use the 09:09-09:14 equilibrium price.
DATA FACT 2: pending SELL quantity is ~3x BUY quantity for the median stock on every day (PIB mean -0.39) - a structural skew, so the raw sign of PIB mostly says "short".
A fair test must compare each stock with the day's other stocks (relative PIB). V0.2 hypotheses tried: 21, survivors 1.

## H9c - RELATIVE PRE-OPEN IMBALANCE  (registered 12 Dec 2026 14:4x IST, AFTER H9 failed and the skew was found - a NEW idea, counted)  [TICK-DAY PRE-OPEN + BOOK]
Spec: as H9 (same days, universe, engine, exits, cost) except: rel = PIB - that day's median PIB across the liquid stocks (snapshot at or before 09:08:00);
long the 5 highest rel, short the 5 lowest rel each day (10 trades/day). PASS: same as H9 (mean R > 0, day t >= 2.0, both halves positive). One variant. Count becomes 22.

### H9c RESULT (run 12 Dec 2026 14:5x IST, spec unchanged, script v02/research/h9c_preopen_rel.py) - FAIL.
n 140 (14 days x 10) | -0.013R (t -0.15) | half 1 -0.025, half 2 -0.002 | longs +0.019, shorts -0.045 | day's move in the predicted direction 55.7%.
The relative pre-open book points the right way a little more than half the time, far too weakly to pay the stop and costs. Pre-open book = no edge on its own (14 days).
V0.2 hypotheses tried: 22, survivors 1 (V2-A).

### H10 RESULT (run 12 Dec 2026 15:1x IST, spec unchanged, script v02/research/h10.py) - FAIL. DISPROVEN.
n 1,908 on 819 days | -0.040R (t -1.7) | BUILD -0.021 | CHECK -0.070 | years + 1/5 | FAIL.
Meaning (PROVEN on 5 years): the V2-A recipe (strong opening reaction + breakout) works ONLY with RESULTS news. Mergers, orders, press releases, management changes
with the same size of reaction lose. Results are scheduled, hard numbers that force re-pricing all day; other announcements are mostly already priced or ambiguous.
V0.2 hypotheses tried: 23, survivors 1 (V2-A).

### H11 RESULT (run 13 Dec 2026 11:2x IST by the work block, spec + script unchanged) - INCONCLUSIVE (too few trades, not a pass).
493 liquid in-hours results stock-days in 2022-01 .. 2026-11-09, only 31 with react >= 0.5, 21 trades: +0.148R (t 0.53), BUILD 18 trades +0.107, CHECK 3 trades +0.395.
Below the pre-set 100-trade minimum -> INCONCLUSIVE. Indian companies rarely publish results during market hours (median 12:19 when they do), so this cannot add
meaningful volume even if real. Not pursued further. Count stays 25 (H11 counted when registered).

### H12 / H13 RESULTS (run 13 Dec 2026 11:4x IST, spec unchanged, script v02/research/h12_h13.py)
| H12 all qualifiers (no cap) | n 2,496 on 557 days | +0.105R (t 4.10, t-day 3.67) | BUILD +0.086 (t 2.76) | CHECK +0.132 (t 3.03) | years + 5/5 | top-5 trades 17.5% of profit | PASS (also above the Bonferroni bar ~3.9) |
| H13 react >= 1.0, top 5/day | n 946 | +0.146R (t 3.22) | BUILD +0.103 (t 1.93) | CHECK +0.201 (t 2.60) | years + 4/5 | FAIL (BUILD t < 2) |
H12 extra trades (6th and lower per day): n 749, +0.067R (t 1.48) - positive but weaker; per qualifying day 4.5 trades on average, at most 22.
Comparison with V2-A (D1, cleaned): 1,747 trades, +0.121R, total +212R; H12: 2,496 trades, +0.105R, total +262R; worst day -6.7R vs -5.6R.
DECISION (strategy owner, owner directive 12 Dec): V0.2 live paper moves from V2-A to H12 ("V2-A2" = V2-A without the cap) BEFORE its first live trade:
+43% trades -> section 8 evidence comes ~1.4x faster, total profit higher, per-trade edge a bit lower. Install only after a tick-day replay check of the extra
trades (Oct-Nov 2026 season, same method as T1) at the next laptop link outside 09:00-15:30; until then the laptop keeps the V2-A program.
Also from the 13 Dec risk audit (code, no rule change): a stock whose first tick is after 09:16 is not traded (feed-late guard); results events are read at
09:16 instead of 09:14:30 (filings up to 09:15 included). V0.2 hypotheses tried: 27, survivors 2 (V2-A, H12).

## T2 - H12 TICK CHECK (registered 13 Dec 2026 13:3x IST before computing; a measurement, not counted)  [TICK]
Same method and script as T1 (v02/research/t1_ticks.py, unchanged) applied to the H12 trades on the same 8 tick days (22-30 Oct, 6 Nov 2026), split into
the V2-A trades (ranked 1-5) and the EXTRA trades (6th and lower). Decision: H12 goes live on the laptop if the extra trades keep the same sign as the minute test in
>= 80% of cases and their tick R is not more than 0.15R below minute R on average (excluding bad-print cases, as in T1); otherwise V2-A stays live.

### T2 RESULT (13 Dec 2026 13:4x IST, method unchanged) - PASS -> H12 goes live on the laptop.
52 H12 trades on the 8 tick days, 50 replayed (2 no break on ticks). Same sign 98%, same side 96%, tick R +0.544 vs minute R +0.611 (diff -0.067, median -0.039).
EXTRA trades (6th+, the new ones): n 19, same sign 95%, tick R +0.444 vs minute R +0.438 (diff +0.006). V2-A trades (1-5): n 31, diff -0.112 (excl. INFY bad print -0.089).
Entry spread on results days: median 0.052%, p90 0.081% (as T1). Both decision conditions met (>= 80% same sign; diff > -0.15R). 19 extra trades = a sanity check, not proof.

### H14 RESULT (run 13 Dec 2026 13:4x IST, spec unchanged, script v02/research/h14_peers.py) - FAIL. DISPROVEN (with this coarse industry map).
935 leader day-industries, 1,336 peer trades WITH the leader: -0.116R (t -4.6), BUILD -0.147, CHECK -0.074, 0/5 years positive. Read-out AGAINST the leader: -0.141R.
Peers of a strongly reacting results stock behave like ordinary no-news breakouts (H3/H8 baselines also lose): the information stays in the reporting company.
A finer peer map (sub-industry) could differ, but the result is strongly negative every year, so it is not worth a second try now. V0.2 hypotheses tried: 28, survivors 2.

### H15 RESULT (run 13 Dec 2026 13:3x IST, spec unchanged, script v02/research/h15_small.py) - FAIL.
Note on process (honesty): the H15 spec was committed locally at 13:30:56 BEFORE the run, but the push was rejected (other chats pushed first) and only reached GitHub
after the run (commit 3f57850). The spec text was not changed in between.
n 513 on 283 days | +0.082R (t 1.47) | BUILD +0.175 (t 2.50) | CHECK -0.089 (t -0.99) | years + 3/5 (2025, 2026 negative) | FAIL.
The edge in smaller results stocks was there in 2022-24 but is gone in 2025-26 after their wider spread: H12 keeps its Rs 25 cr minimum. V0.2 hypotheses tried: 29, survivors 2.

## H16 - PREVIOUS-DAY FUTURES OI BUILD-UP -> SAME-DAY DIRECTION  (registered 13 Dec 2026 19:5x IST by the daily session, BEFORE any real-data run; 2 variants = 2 counted)  [OLD DATA: daily features from 1-min data + NSE F&O bhavcopy OI]
Why: DISCOVERY rank 7. Fresh futures positioning (OI up strongly together with a price move) = new money taking a side; if informed, the move may continue next day.
V0.1 (S7) only tested whether such stocks MOVE MORE (fail); the DIRECTION has not been tested by anyone in the project.
Data (read-only reuse): V0.1 fo-compact.csv (total stock-futures OI per day, 2022-01-03..2026-12-11, NSE F&O bhavcopies); V0 research-data feat-YEAR.pkl
(per stock-day: open o, 09:30 price c930, 15:15 price c1515, ATR% atr, 20-day turnover to20 in Rs cr, previous-day return p1).
Signal for day d (all known before 09:15): oic = OI(d-1)/OI(d-2) - 1 (consecutive F&O trading days); p1 = stock's close-to-close return of d-1.
LONG BUILD-UP: oic >= +10% and p1 >= +1% -> BUY. SHORT BUILD-UP: oic >= +10% and p1 <= -1% -> SELL. (Thresholds = V0.1 S7's, fixed before V0.2 saw any data.)
Excluded: d-1 or d-2 is a near-month expiry day (roll distorts OI); to20 < 25 cr; open < Rs 50; missing ATR.
Trade: entry = 09:30 price (c930), exit = 15:15 price (c1515), no stop (minute order not in this data -> an exit study would need ticks; this tests DIRECTION only).
R unit = 0.5 x ATR% (V2-A's stop distance). net R = (side x (c1515/c930 - 1) x 100 - 0.195) / (0.5 x ATR%).
Variants: H16a all signals; H16b only when the 09:30 price already agrees (side x (c930/o - 1) > 0).
PASS (same bar as H1, with the day-clustered t for the combined test): BUILD 2022-24 mean > 0 with t >= 2; CHECK 2025-26 mean > 0 with t >= 2;
2022-26 combined day-t >= 3.0; >= 4 of 5 years positive; top 5 trades < 50% of profit; n >= 100. FAIL -> disproven, no tuning.
V0.2 hypotheses after registering: 31.

### H16 RESULT (run 13 Dec 2026 19:5x IST, spec b8ff57c unchanged, script v02/research/h16_oi.py) - FAIL, both variants. DISPROVEN.
Data window 2022-02-01 .. 2026-11-06 (feature tables end there). Expiry-adjacent days excluded as specified.
| H16a all build-ups | n 3,496 on 916 days | -0.162R (t -7.45, day-t -6.52) | BUILD -0.182 | CHECK -0.120 | years + 0/5 | FAIL |
| H16b 09:30 confirms | n 1,758 on 763 days | -0.107R (t -3.64, day-t -3.29) | BUILD -0.121 | CHECK -0.083 | years + 1/5 (2024 +0.014) | FAIL |
Split (H16a): long build-up -0.241R (gross -0.15%/trade: the stock tends to FALL back the next day), short build-up -0.085R (gross +0.08%, below cost).
Check without possible bad prints (|move| <= 20%): same result (-0.157R). Fading the long build-up would earn only ~+0.15% gross < 0.195% cost - not worth a new test.
Meaning: yesterday's fresh futures positioning carries no usable intraday direction for the next day. Note: the F&O file format changed in mid-2024 (expiry date style) -
the result is negative in every year on both sides of the change, so the format change does not explain it. V0.2 hypotheses tried: 31, survivors 2.

## H17 - CANDLES AND CANDLE STRUCTURE (previous-day candle + key levels)  (registered 13 Dec 2026 20:1x IST after Amit's hint "do u chk candles n candle structures", BEFORE any real-data run; 5 variants = 5 counted)  [OLD DATA 1-min]
Why: Amit (8 Dec 00:03, 13 Dec 20:0x) - decisions may use previous candles, candle types and structure; always check traps. V0.2 tested opening-range and gap shapes
(H1, H3, H6) but not the classic daily-candle ideas: yesterday's high/low as levels, false breaks of them (traps), quiet days before expansion (NR7 / inside day),
reversal candles at a 20-day extreme (hammer / shooting star / engulfing) and strong trend candles (close at the high/low of a wide day).
Data: Zerodha 1-min bundles 2022-01..2026-12 (extract.py grids, D1 bad-print filter ON = common.clean_bars). Day candle = 09:15-15:29 minutes (open = first minute open).
Universe: common.universe (20-day turnover >= Rs 25 cr, price >= 50). For every variant: qualifying stock-days ranked by rvol15 (09:15-09:29 volume vs its 10-day average),
top 10 per day. Entries 09:30-13:00 (minute 15..224). Stop 0.5 x ATR20 from entry, trail 1R from +1.5R, exit 15:14 close (same management as orb15 / H3). Cost 0.195%.
Previous-day values (known before 09:15): pO pH pL pC (yesterday), ppO ppH ppL ppC (day before), atr20, L20/H20 = lowest low / highest high of the 20 days BEFORE yesterday.
- H17a PREVIOUS-DAY HIGH/LOW BREAKOUT: today's open strictly inside (pL, pH). First minute in 09:30-13:00 with high > pH -> BUY at pH; with low < pL -> SELL at pL (whichever first).
- H17b PREVIOUS-DAY HIGH/LOW TRAP: same stock-days as H17a. After a break of pH (minute high > pH) a minute CLOSES back below pH within 15 minutes (break minute included)
  -> SELL at that close (mirror for pL -> BUY). Entry must be before 13:00. Only the first break of the day is used.
- H17c QUIET DAY BEFORE EXPANSION: yesterday NR7 (range pH-pL the smallest of the last 7 days) AND inside day (pH <= ppH and pL >= ppL) -> ORB15 either side (common.orb15).
- H17d REVERSAL CANDLE AT A 20-DAY EXTREME: bullish = pL <= L20 AND (hammer: lower wick >= 2 x body and pC in the top third of the range, OR bullish engulfing:
  pC > pO, ppC < ppO, pC >= ppO, pO <= ppC) -> BUY-only ORB15 (upside break of 09:15-09:29). Bearish mirror (pH >= H20 and shooting star / bearish engulfing) -> SELL-only.
- H17e STRONG TREND CANDLE: yesterday's range >= 1.5 x atr20 x pC and pC in the top 10% of the range -> BUY-only ORB15; bottom 10% -> SELL-only.
PASS (same bar as H1/H16): BUILD 2022-24 mean R > 0 with t >= 2; CHECK 2025-26 mean R > 0 with t >= 2; 2022-26 combined day-t >= 3.0; >= 4 of 5 years positive;
top 5 trades < 50% of profit; n >= 100. Bonferroni note reported (V0.2 count 36 after this). FAIL -> disproven, no tuning.
Status: script v02/research/h17_candles.py written + smoke-tested on synthetic data only; the real run needs the minute bundles (D:\intraday\live-feed\data\kite, folder
not attached on 13 Dec - Amit asked to click Allow). V0.2 hypotheses after registering: 36.

### H17 RESULTS (run 14 Dec 2026 15:5x IST by the work block on the cloud copy of the minute grids, spec + script unchanged, D1 filter on)
| H17a prev-day high/low breakout | n 8,996 | +0.535R (t 36) | INVALID - FILL BUG, see below |
| H17b prev-day high/low TRAP (fade the failed break) | n 3,604 | -0.113R (t -6.6) | BUILD -0.104, CHECK -0.126, 0/5 years | FAIL |
| H17c NR7 + inside day -> ORB15 | n 9,095 | -0.061R (t -6.2) | 0/5 years | FAIL |
| H17d reversal candle at a 20-day extreme | n 4,304 | -0.086R (t -6.0) | 0/5 years | FAIL |
| H17e strong trend candle -> same direction | n 3,895 | -0.090R (t -5.3) | 0/5 years | FAIL |
H17a IS NOT A RESULT: 72% of its trades "enter" on the 09:30 minute at yesterday's high/low although the price had already crossed that level during 09:15-09:29
(the spec only looks for the break from 09:30). A stop order at that level could never fill there - those trades show +0.77R of fake profit; trades that really
broke after 09:30 average -0.057R. The script is not changed; the corrected idea is registered below as a new, counted test.

## H17f - PREVIOUS-DAY HIGH/LOW BREAKOUT, REALISTIC FILL  (registered 14 Dec 2026 16:0x IST after the H17a fill bug was found, before running; counted, V0.2 count 37)
Same as H17a except: the level is watched from 09:15; if it is crossed before 09:30 (any minute 09:15-09:29 high > pH / low < pL) the stock-day is SKIPPED (no
honest fill); otherwise entry at max(pH, close of the previous minute) for a BUY (min(pL, ...) for a SELL) on the first break minute 09:30-12:59. Same pass bar as H17.

### H17f RESULT (run 14 Dec 2026 16:0x IST, spec unchanged, script v02/research/h17f.py) - FAIL.
11,775 candidate stock-days, 8,520 skipped (level already crossed before 09:30). n 1,241 | -0.036R (t -1.2) | BUILD -0.016 | CHECK -0.073 | years + 1/5 | FAIL.
Daily candle ideas (H17a-f) carry no intraday edge. Same-bug audit of the LIVE rule: H12/V2-A enter at the 09:15-09:29 range, which by definition cannot be crossed
before 09:30, and the tick checks T1/T2 measured the fill gap at only -0.07R - the live rule is not affected. V0.2 hypotheses tried: 37, survivors 2 (V2-A, H12).

## H18 - DAY/MARKET FILTER FOR THE LIVE RULE H12 (Nifty's opening gap)  (registered 18 Dec 2026 11:2x IST by the delayed daily session, BEFORE any run; 2 variants = 2 counted, V0.2 count 39)  [OLD DATA 1-min + NSE history]
Why (DISCOVERY rank 4): H12 is the only live rule. If its losing trades cluster on days the whole market gaps hard, or on trades that fight the market's gap, a simple
filter could cut losing days without new events. H5 showed the market part of a gap is not noise, so this is a separate question (filter, not ranking).
Base = the exact H12 trade list (v02/research/h12_h13.py, D1 clean, cost 0.195%, 2022-01 .. 2026-11-09). Nifty gap = Nifty 50 open 09:15 / previous close - 1 (as H5).
- H18a BIG MARKET GAP DAY: skip ALL H12 trades on days with |Nifty gap| >= 0.75%.
- H18b AGAINST THE MARKET: skip an H12 trade when |Nifty gap| >= 0.30% and the trade side is opposite to the Nifty gap (BUY on a gap-down day, SELL on a gap-up day).
PASS (filter bar, fixed now): skipped trades n >= 100 (else INCONCLUSIVE); skipped trades mean R < 0 with t <= -2.0 over 2022-26; skipped mean R < kept mean R in BOTH
BUILD 2022-24 and CHECK 2025-26; kept set still passes the H12 bar (BUILD and CHECK t >= 2, >= 4/5 years positive); kept set has no more losing days than H12 per 100 days.
FAIL -> disproven, no tuning of the 0.75 / 0.30 levels. A PASS goes to the tick days (Oct-Nov 2026) as a check and then to live paper only by the V0.2 promotion rule.
Run: needs the 2022-26 minute bundles in the cloud (heavy transfer) -> run in an EVENING block only (owner 18 Dec usage rule), never during market hours.

### H18 RESULT (run 18 Dec 2026 14:1x IST, spec cdf4592 + script h18.py unchanged; H12 base reproduced exactly: 2,496 trades, +0.105R, t 4.10) - FAIL both. DISPROVEN.
| H18a skip big Nifty-gap days (>= 0.75%) | skipped n 317 | +0.063R (t +0.95) | BUILD +0.076 / CHECK +0.044 | FAIL (skipped trades make money, not t <= -2) |
| H18b skip trades against a Nifty gap >= 0.30% | skipped n 650 | +0.089R (t +1.87) | BUILD +0.150 / CHECK -0.023 | FAIL (skipped trades make money; kept BUILD t 1.62 < 2) |
Meaning (PROVEN on 5 years): results-day trades do NOT need the market's help. Big market-gap days and trades against the market's gap earn about as much as the rest,
so filtering them would only throw away profit. Live rule H12 unchanged. V0.2 hypotheses tried: 39, survivors 2 (V2-A, H12).

## H19 / H20 - TWO REFINEMENTS OF THE LIVE RULE H12 (registered 18 Dec 2026 14:3x IST, BEFORE any run; 2 counted, V0.2 count 41)  [OLD DATA 1-min + NSE history; a PASS still needs a tick check]
Why: results news re-prices a stock for the whole session (H3/H10: the edge is the news). If so, (H19) the 1.5R trailing stop may cut winners too early, and
(H20) a shorter opening range enters earlier, while more of the move is still ahead. Same H12 stock-days (results + reaction >= 0.5 ATR20, liquid, no cap), D1 clean, cost 0.195%.
- H19 HOLD TO CLOSE: as H12 but no trailing stop - only the 0.5 ATR20 stop, else exit at the 15:14 close.
- H20 ORB5: as H12 but the range is 09:15-09:19 (5 minutes) and entries run 09:20-12:59; stop 0.5 ATR20, same trail and exit.
PASS (vs H12, paired on the same stock-days, both sides of each pair counted as 0 when no trade): mean R per stock-day higher than H12 in BOTH BUILD 2022-24 and CHECK 2025-26;
paired difference t >= 2.0 over 2022-26; better in >= 4 of 5 years; the variant alone passes the H12 bar (BUILD t >= 2, CHECK t >= 2, >= 4/5 years positive);
losing days not more than H12; worst day not worse than H12 by more than 2R. FAIL -> disproven, no tuning. A PASS goes to the Oct-Nov 2026 tick days (T1 method) before live.

### H19 / H20 RESULTS (run 18 Dec 2026 14:4x IST, spec 6ee67c3 + script h19_h20.py unchanged; engine copy checked identical to common.orb15 on H12) - FAIL both.
| H19 hold to close | per stock-day +0.102R vs H12 +0.092R | paired diff t +0.77 | years better 3/5 | losing days 264 vs 260 | worst day -10.0R vs -6.7R | FAIL |
| H20 ORB5 | per stock-day +0.066R vs +0.092R | paired diff t -1.41 | years better 1/5 | worst day -13.2R | FAIL |
Meaning: the live H12 settings (15-minute range, trail from 1.5R) are not beaten. Holding to the close earns a little more on average but with a deeper worst day
and more losing days - the trail buys safety, keep it. Entering after 5 minutes catches more noise. Live rule unchanged. V0.2 hypotheses tried: 41, survivors 2.
ESCAPE RULE (0j): H14-H20 = 7 failed rounds in a row (peers, smaller stocks, OI, candles, market filter, exit/entry tweaks). Stop polishing H12; go one level up:
the bottleneck is EVIDENCE SPEED (C2: H12 alone needs 1+ year live), so the next work = NEW hard-number events with the same economics as results.

## T3 - LIVE EVENT-CAPTURE AUDIT (registered 18 Dec 2026 15:0x IST before computing; a measurement of replay = live, not counted)  [OLD DATA timestamps + live recorder files]
Why (basics first, 0j/0t): T1/T2 checked fills on ticks but fed the research candidates in (--cands); the live program's OWN event detection was never checked.
Today's look at V0's live news files shows the recorder only runs ~09:04-15:37 on market days and its RSS backlog at start reaches back only to ~00:30-02:30 the same day.
Measure: for every H12 trade stock-day 2022-26, the time of the earliest results filing in its window (prev 15:30 -> 09:15) and whether a board-meeting date record exists.
Live-catchable (upper bound) = board-meeting record exists (intimation assumed caught) OR a filing between 00:00 and 09:15 of day d. Report the share of H12 trades and of
H12 total R that the live program would MISS. Decision: miss share > 10% of trades -> fix the event source before the January season (engineering, no rule change:
same events as research), otherwise note and go on.

### T3 RESULT (18 Dec 2026 14:2x IST, spec bcdd676, script v02/research/t3_capture.py) - FAIL -> event source FIXED (engineering, rule unchanged)
H12 trades 2022-26 by when their results were filed: 2,104 of 2,496 (84%) filed ONLY the previous evening 15:30-24:00 (hour peak 16:00-18:00); 27 filed 00:00-09:15;
365 known only from a board-meeting date. V0's recorder runs ~09:04-15:37 and NSE's RSS resets at midnight, so the live program could see at most ~11% of H12's trades
(missed upper bound 88.8% of trades, +245.5R of +261.9R). The live paper days 9-18 Dec therefore did NOT run the tested rule (they found 0-1 events a day).
Check on the live files 10-18 Dec: V0 files alone -> 1 event in 7 days; V0 files + V0.1's night RSS recorder (v01\app\data\rss-night-DAY.jsonl, read only) -> 5-21 events a day
(e.g. 16 Dec: INFY, NYKAA, ZEEL filings of 15 Dec evening). FIX: v02-live.mjs reads both sources (same NSE-ANN items, same matching rule as before). Replays with the fixed
detector (candidates from the laptop's daily-cache; 16 Dec 18 of 20 ATR days): 16 Dec 3 tradable (INFY, NYKAA, ZEEL), none reacted >= 0.5 ATR -> 0 trades;
17 Dec PATANJALI SELL 313.3 -> 314 square-off, -Rs 402 (-0.16R); 18 Dec GABRIEL tradable (replay after the close). Remaining gap: evenings when the laptop is off or
V0.1's recorder does not run (e.g. 17 Dec its last poll was 18:10) -> V0.2 needs its own evening recorder (next engineering step).

## H21 - F&O BAN ENTRY / EXIT DAYS (DISCOVERY rank 6)  (registered 18 Dec 2026 14:3x IST, BEFORE any run; 2 variants counted, V0.2 count 43)  [OLD DATA 1-min + NSE secban history]
Why: a stock enters the F&O ban when open interest passes 95% of the market-wide limit = crowded speculative positioning; in the ban no new F&O positions are allowed,
so the day is driven by forced unwinding in cash/futures - a known-before-the-open event that is not results news. Data: news-compact kind 'secban' (3,970 stock-days
2022-2026; assumption: 'date' = the trading day the ban applies, published the evening before).
- H21a FIRST BAN DAY: stock in the ban on d and NOT on the previous trading day -> ORB15 either side (common.orb15, clean, 0.5 ATR stop, trail 1.5R, cost 0.195%).
- H21b BAN EXIT DAY: stock in the ban on the previous trading day and NOT on d -> same ORB15.
Universe = common.universe (turnover >= 25 cr, price >= 50), 2022-01 .. 2026-11-09. PASS (same bar as H1/H16/H17): BUILD 2022-24 mean R > 0 with t >= 2; CHECK 2025-26 mean R > 0
with t >= 2; combined day-t >= 3.0; >= 4 of 5 years positive; top 5 trades < 50% of profit; n >= 100. FAIL -> disproven, no tuning.

### H21 RESULT (run 18 Dec 2026 14:4x IST, spec 3ab45f4 + script h21_ban.py unchanged) - FAIL both. DISPROVEN.
| H21a first F&O-ban day | n 538 | -0.037R (t -0.85) | BUILD -0.019 / CHECK -0.103 | 2/5 years | FAIL |
| H21b ban exit day | n 523 | -0.052R (t -1.12) | BUILD -0.026 / CHECK -0.143 | 2/5 years | FAIL |
Meaning: crowded F&O positioning (ban list) gives no intraday breakout edge - again only RESULTS news carries one. V0.2 hypotheses tried: 43, survivors 2 (V2-A, H12).

## H22 - RESULTS DEFINITION GAP: 'Integrated Filing- Financial'  (registered 18 Dec 2026 14:5x IST, BEFORE any run; 1 counted, V0.2 count 44)  [OLD DATA 1-min + NSE history]
Found today: since 2025 SEBI's 'Integrated Filing- Financial' subject carries quarterly results, but the results pattern ('Financial Result|Outcome of Board Meeting') used by
research AND the live program does not match it. In news-compact: 2,121 stock-days with such filings (2025: 2,664 filings, 2026: 249); 472 of them are NOT already results days.
H22 = H12 with the results definition extended by 'Integrated Filing- Financial' (same timing window, same everything else). These are results filings by law, so the
question is only "does adding them harm the rule". PASS: the H22 rule passes the H12 bar (BUILD t >= 2, CHECK t >= 2, >= 4/5 years positive, top 5 < 50% of profit) AND the
EXTRA trades (new stock-days only) have mean R > 0 (reported with t; n is small, all in 2025-26). PASS -> research + live use the extended definition (live: match the same
subject in the RSS text). FAIL -> definition unchanged, note kept.

### H22 RESULT (run 18 Dec 2026 15:0x IST, spec 854a8c6 + script h22_intfil.py unchanged) - FAIL (by the spec), and IMMATERIAL.
378 extra results stock-days, only 4 liquid with reaction >= 0.5, 3 trades, -0.02R. H22 = H12 almost exactly (2,499 vs 2,496 trades, +0.105R). The gap is real but
almost every company that files 'Integrated Filing- Financial' also files a matching 'Financial Result'/'Outcome of Board Meeting' item, so H12 loses nothing.
Definition unchanged (research and live). V0.2 hypotheses tried: 44, survivors 2.

## H23 / H24 - FIRST NORMAL-DAY TESTS (DISCOVERY N1, N2)  (registered 18 Dec 2026 17:0x IST, BEFORE any run; 1 variant each, V0.2 count 46)  [OLD DATA 1-min]
Owner 18 Dec: the app should also trade normal days; do it faster. Both use NON-results stock-days only (H12 definition), liquid universe (common.universe), 2022-01..2026-11-09,
cleaned bars. Shared exit (same as H12): entry at the CLOSE of the signal minute, stop 0.5 x ATR20 from entry, trail from +1.5R at 1R behind the best, else exit 15:14 close; cost 0.195%.
- H23 SECTOR LEADER -> LAGGARD (N1): industry map tools/data/nifty500-industry.csv (survivorship caveat as H14). Per day and industry the LEADER = the stock with the highest
  20-day turnover. At 10:30 (minute 75 close) if the leader's move since its open |r_L| >= 0.6 x its ATR20, LAGGARDS = other stocks of that industry whose move since open is
  <= 0.2 x their ATR20 in absolute size; up to 3 laggards by 20-day turnover; trade them in the leader's direction at the 10:30 close.
- H24 TREND DAY (N2): Nifty 50 at 11:00 (minute 105 close): move m = close/open - 1, efficiency ER = |close - open| / sum of absolute 1-minute changes 09:15-11:00.
  Trend day = ER >= 0.35 and |m| >= 0.5%. Then the 5 stocks with the largest move since open in Nifty's direction, measured in ATR20 units (must be > 0 in that direction),
  trade WITH the market at the 11:00 close.
PASS (same bar as H17/H21): BUILD 2022-24 mean R > 0 with t >= 2; CHECK 2025-26 mean R > 0 with t >= 2; combined day-t >= 3.0; >= 4 of 5 years positive; top 5 trades < 50% of
profit; n >= 100. FAIL -> disproven, no tuning.

### H24b RESULT (run 18 Dec 2026 17:2x IST, spec above + script v02/research/h24b.py) - FAIL. DISPROVEN.
181 trend days of 1,200; n 890 | -0.048R (t -1.4) | BUILD -0.049 / CHECK -0.046 | 2/5 years | FAIL. Strongest stocks on a market trend day do not keep running after 11:00
enough to beat costs. V0.2 hypotheses tried: 47, survivors 2 (both results-day rules). Normal-day queue next: N3 (52-week high/low break + volume), N4 (expiry day).

## H25 - OPENING-CANDLE FILTER FOR H12 (candle structure)  (registered 18 Dec 2026 17:4x IST, BEFORE looking at 2025-26; 1 counted, V0.2 count 48)  [OLD DATA 1-min]
How found (disclosed): an exploration of WHY H12 trades lose, run on BUILD 2022-24 ONLY (CHECK 2025-26 not looked at). The 09:15-09:29 opening candle's CLOSE location,
measured in the trade direction (0 = closed at the end opposite to the later break, 1 = closed at the end the price later breaks), split BUILD trades:
location < 0.33: n 144, -0.143R; 0.33-0.67: n 387, +0.036R; >= 0.67: n 934, +0.141R. Market logic: a break of the opening range AGAINST the way the opening candle closed
is a trap (sellers/buyers controlled the open and the break fails); a break in the direction the candle closed is follow-through.
Other BUILD splits looked at and NOT used (reported for honesty): gap direction (+0.093 / +0.080), opening-range size, open beyond previous day's range (+0.116 / +0.071), entry time.
H25 RULE: H12 unchanged, but SKIP the trade when the opening candle's close location in the trade direction is < 0.33.
PASS (judged on CHECK 2025-26 = unseen): skipped trades mean R < 0 AND below kept trades' mean R; kept trades pass the H12 bar on CHECK (mean R > 0, t >= 2); and over all
5 years kept trades have >= 4/5 years positive and more total R per trade than H12. FAIL -> H12 unchanged. A PASS then needs the tick check (Oct-Nov days) before live.

### H25 RESULT (run 18 Dec 2026 17:5x IST, spec e706360 + script h25_candle.py) - FAIL (did not hold on unseen years).
BUILD 2022-24 (where it was found): skipped -0.143R (n 144). CHECK 2025-26 (unseen): skipped +0.059R (n 102) - NOT negative -> the trap pattern did not repeat.
Kept trades: +0.123R all years (H12 +0.105), CHECK +0.141 (t 3.04), 5/5 years; total R +276.5 vs +261.9. Rule says FAIL -> H12 unchanged. Logged as a zero-cost
live SHADOW only (the live log notes each trade's opening-candle location), never promoted without a new registered test. V0.2 hypotheses tried: 48, survivors 2.
Lesson: a pattern found on 3 years looked strong (t -1.6) and faded on the next 2 - exactly why every idea is checked on unseen years before it is used.

## H26 - ALL-STOCK, ALL-DAY MODEL ("what an AI can do that a human analyst cannot")  (registered 18 Dec 2026 18:0x IST, BEFORE any model is trained; ONE final test counted, V0.2 count 49)  [OLD DATA 1-min]
Why: one-idea-at-a-time tests (47 so far) each look at one pattern. A market expert reads many things together: gap, the first 15-minute candle, volume, yesterday's
candle and range, where price sits vs recent highs/lows, the trend, the market and news. H26 puts ~25 such facts, known at 09:30, for EVERY liquid stock on EVERY day
(normal days and news days) into one model, learned ONLY on 2022-24, and tests it ONCE on 2025-26. Only the single final CHECK result counts (one hypothesis, not 25).
Rows: every liquid stock-day (common.universe), 2022-01 .. 2026-11-09. Features at 09:30 (all known by then): gap, gap/ATR, first-15-min return and /ATR, opening-range
size/ATR, 15-min candle close location, rvol of the first 15 min, previous day return/ATR, previous day range/ATR, previous day close location, 5-day and 20-day return/ATR,
distance from 20-day high and low in ATR, open above prev high / below prev low, ATR percent rank, 20-day turnover (log), Nifty gap, Nifty first-15-min return, stock
first-15-min return minus Nifty's, results-news flag, other-news flag, weekday.
Trade (identical for learning and testing, simple and vectorised): enter at the 09:30 close (minute 14) long or short, stop 0.5 x ATR20, else exit 15:14 close, cost 0.195%,
R per trade = net move / stop distance. Model: two gradient-boosted regressors (sklearn HistGradientBoosting, fixed settings: max_iter 300, learning_rate 0.05,
max_leaf_nodes 31, min_samples_leaf 200) predicting long R and short R, trained on 2022-24 only. Daily rule: take the side with the higher prediction for each stock,
keep stocks whose predicted R > 0.10, at most 5 per day by predicted R.
PASS (on 2025-26 ONLY, never used in training): mean R > 0 with t >= 2 AND day-t >= 2; both 2025 and 2026 positive; top 5 trades < 50% of profit; n >= 100; and it must
add trades on NORMAL (non-results) days with mean R > 0 there. FAIL -> disproven; settings are NOT changed afterwards for this data.

### H26 RESULT (run 18 Dec 2026 18:1x IST, spec 3a11b11 + script h26_model.py, settings unchanged) - FAIL. DISPROVEN for normal days.
Rows: 219,490 stock-days to learn (2022-24), 181,660 to test (2025-26). IN-SAMPLE (learned years, NOT evidence): +0.91R, 74% win - the classic over-fit picture.
OUT-OF-SAMPLE 2025-26: n 1,868 | +0.005R (t 0.16) | 2025 +0.015 / 2026 -0.008 | FAIL.
Split: NORMAL-day picks n 1,640 -0.032R; RESULTS-day picks n 228 +0.269R (t 2.08). The model, given 24 facts on every stock and day, independently found the same thing
as the one-idea tests: information known at 09:30 has no usable edge on normal days; the only edge is on results days. V0.2 hypotheses tried: 49, survivors 2.
Lesson recorded: a model that looks like +0.91R and 74% wins on the years it learned from can be worth zero on new years - only unseen-year results count.

## H27 - NON-RESULTS HARD-NUMBER EVENTS (escape rule of 18 Dec: new event types, not more tuning)  (registered 18 Dec 2026 19:5x IST, BEFORE any minute data is loaded; 2 variants counted, V0.2 count 51)  [OLD DATA 1-min + NSE announcements]
Why: results work because they are HARD NUMBERS the market must re-price. Other filings that also carry hard business numbers were never tested (H10 used acquisitions,
takeovers, press releases, analyst meets, management changes). Only the category text exists in news-compact (no subject), so events are chosen by category:
- H27a OPERATING NUMBERS: announcement category contains 'Monthly Business Updates' (monthly sales/volumes: EICHERMOT, TVSMOTOR, ASHOKLEY, ESCORTS, NMDC, M&M ...),
  'Bagging/Receiving of orders/contracts' (order wins, 2024+) or 'Commencement of commercial production/operations' (2024+).
- H27b CAPITAL ACTIONS: category contains 'Buyback' or 'Bonus'.
Event day = first trading day whose 09:15 open comes after the filing (filed after the previous close, before 09:15; events.build timing rule). Stock-days that are also
RESULTS days (H12 definition) are removed (they belong to H12). Trade = the exact H12 recipe: common.universe (turnover >= 25 cr, price >= 50), reaction |gap| / ATR20 >= 0.5,
no cap, ORB15 either side (common.orb15 clean=True: 0.5 ATR stop, trail from 1.5R at 1R, last entry 13:00, exit 15:14, cost 0.195%). Period 2022-01 .. 2026-11-09.
PASS (each variant alone; because order/production categories only exist from 2024 the year rule is on years with >= 10 trades): n >= 100; mean R > 0 with t >= 2 overall and
day-t >= 2; CHECK 2025-26 mean R > 0 with t >= 2; every year with >= 10 trades positive except at most one; top 5 trades < 50% of profit.
n < 100 -> INCONCLUSIVE (too rare, like H11). FAIL -> disproven, no tuning. A PASS needs the tick check (as T2) before it joins live paper.
NAME NOTE (18 Dec 20:3x): this spec was pushed as "H27" (13f145d) while the V0.2 chat had registered a different H27 (intraday news, ca38e46, count 50) at the same time;
it is called H28 from here on (variants H28a/H28b, count 51). Spec text above unchanged; script renamed h28_events.py (logic unchanged).

## H27 - NEWS DURING MARKET HOURS (normal days; what only an automatic app can trade)  (registered 18 Dec 2026 18:2x IST, BEFORE any run; 1 counted, V0.2 count 50)  [OLD DATA 1-min + NSE announcement times]
Why: H26 showed information known at 09:30 has no edge on normal days; edges come from NEW information. Announcements filed DURING market hours (orders, deals,
acquisitions, approvals, management news ...) reach prices within minutes; an app reading the NSE feed can act in ~3 minutes. Question: does the first reaction continue?
Events: news-compact announcements timed 09:20-14:30 IST on a trading day for a liquid stock-day (common.universe), NOT results ('Financial Result|Outcome of Board Meeting')
and NOT routine filings (subjects containing: Share Certificate, Newspaper, Trading Window, Certificate under SEBI, Shareholders meeting, Schedule of Analysts, Analysts/Institutional,
Transcript, ESOP, Record Date, Book Closure, Annual General Meeting, Monitoring Agency, Statement of deviation, Closure of trading window, Investor Presentation).
Rule: f = minute of filing, detection minute md = f + 3 (realistic delay). Move = close(md) / close(f-1) - 1. If |move| >= 0.25 x ATR20 -> trade in that direction at close(md);
stop 0.5 x ATR20, trail from +1.5R at 1R behind the best, else exit 15:14 close; cost 0.195%. First qualifying event per stock-day only; md must be <= 14:33.
PASS (same bar as H17/H21): BUILD 2022-24 R > 0 with t >= 2; CHECK 2025-26 R > 0 with t >= 2; day-t >= 3; >= 4/5 years positive; top 5 < 50% of profit; n >= 100.

### H27 RESULT (run 18 Dec 2026 18:3x IST, spec ca38e46 + script h27_intraday_news.py) - FAIL. DISPROVEN.
17,461 intraday non-routine announcements on liquid stock-days; 761 with a first move >= 0.25 ATR in 3 minutes. Following that move: -0.184R (t -4.5), BUILD -0.127,
CHECK -0.255, 0/5 years. By subject: press releases -0.199 (n 255), dividends -0.134, updates -0.154. Meaning: the first jump after intraday news is mostly OVER-reaction;
chasing it after a 3-minute delay loses. (The opposite trade is not free money: after costs it is about -0.08R by arithmetic - not registered, not pursued.)
V0.2 hypotheses tried: 50, survivors 2.

## S2 - SHADOW: H26 MODEL RANKING ON RESULTS DAYS (registered 18 Dec 2026 18:3x IST; a live SHADOW, never traded until promoted)
Seen after H26's single test: H26's results-day picks earned +0.269R (n 228) on 2025-26 vs H12's +0.132R there. This was spotted AFTER the test, so it is NOT evidence.
The H26 model is frozen as trained (v02/research/h26_model.py settings, 2022-24 data only; saved as v02/research/models/h26.pkl). From the Jan 2027 season the nightly session
computes, for every live results day, the model's picks (09:30 facts from V0's minute candles) and their R with H26's trade, next to the live H12 trades.
PROMOTE only if, on >= 100 live results-day trades, S2 beats H12 per trade by more than 2 standard errors, in both halves, with no extra losing days.

### H28 RESULT (= the "H27 NON-RESULTS HARD-NUMBER EVENTS" spec, 13f145d; run 18 Dec 2026 20:1x IST, script unchanged; data check: H12 reproduced exactly, 2,496 trades +0.105R) - FAIL / INCONCLUSIVE.
| H28a operating numbers (monthly business updates, order wins, commercial production) | n 150 | -0.078R (t -0.90, day-t -0.85) | BUILD +0.161 (n 38) / CHECK -0.159 (n 112) | 2025 -0.251, 2026 -0.092 | FAIL |
| H28b capital actions (buyback, bonus) | n 14 | -0.283R | - | - | INCONCLUSIVE (too rare), and negative |
Meaning: monthly sales numbers and order wins do NOT re-price stocks the way quarterly results do; the strong opening reaction after them fades (same as H10 and the other H27).
V0.2 hypotheses tried: 51, survivors 2 (V2-A, H12).

## H29 - RESULTS CALENDAR AS AN EVENT SOURCE (DISCOVERY rank 3; live robustness)  (registered 19 Dec 2026 20:0x IST, BEFORE any minute data is loaded; 1 counted, V0.2 count 52)  [OLD DATA 1-min + NSE board-meeting history]
Why: H12's live event source needs the laptop on in the EVENING (18 Dec measurement: laptop off at 18:00 loses ~33% of H12 trades; on 17 Dec 2026 V0.1's night recorder
stopped at 18:10 IST). Board-meeting dates for results are announced DAYS AHEAD (intimations, recorded during market hours). If "the results board meeting day + the next
trading day" carries the same edge, the live program can find its events without any evening recording.
Events P = {(sym, bm_date)} U {(sym, first trading day AFTER bm_date)} for every NSE board meeting whose purpose contains 'Financial Result' (news-compact kind 'board').
No filing times used at all. Trade = the exact H12 recipe (common.universe, |gap|/ATR20 >= 0.5, no cap, common.orb15 clean=True, cost 0.195%). Period 2022-01 .. 2026-11-09.
PASS (H12 bar): n >= 100; mean R > 0 with t >= 2 and day-t >= 2; CHECK 2025-26 mean R > 0 with t >= 2; >= 4/5 years positive; top 5 trades < 50% of profit.
Reported alongside (descriptive, not pass criteria): share of H12 trades also in P (recall), R of P-trades not in H12, R of H12 trades not in P.
USE if PASS: the live program may add P-events ONLY as a fallback on days whose previous evening was not fully recorded (live rule H12 itself unchanged); installed after a
replay check. FAIL -> the evening recorder stays the only source; laptop-on-in-the-evening stays a stated requirement for results seasons.

### H29 RESULT (run 19 Dec 2026 20:0x IST, spec f58a25e, script h29_calendar.py; data check: H12 reproduced exactly, 2,496 trades +0.105R) - PASS.
| set | n | R/trade | t | day-t | BUILD 22-24 | CHECK 25-26 | years | top 5 |
|---|---|---|---|---|---|---|---|---|
| H29 calendar events P | 2,441 | +0.095 | 3.61 | 3.33 | +0.080 (t 2.24) | +0.109 (t 2.84) | 2022 -0.136 (n 44, board history sparse), 2023 +0.095, 2024 +0.084, 2025 +0.081, 2026 +0.134 -> 4/5 | 0.20 |
Descriptive: 83% of H12 trades (2,077) are also calendar trades (+0.108R); calendar-only trades (n 364) +0.023R (t 0.37, near zero = dilution); H12-only trades (n 419) +0.092R.
Use (as registered): the live program adds calendar events ONLY on days after an evening-recording gap; H12 unchanged. Gap = V0.1's night recorder log has no successful poll
at or after 23:30 IST for a calendar date between the previous trading day and yesterday (the NSE RSS holds the whole day's items, so only the time after the last poll is lost).
Events-only check on the real files 11-21 Dec: non-gap logic identical to the old program; gaps found on 10 (last poll 22:00), 11 (laptop off), 14 (21:06), 15 (21:30), 16 (21:20), 17 Dec (18:10)
-> the laptop is being switched off around 21:00 most weeknights. V0.2 hypotheses tried: 52, survivors 3 (V2-A, H12 = live, H29 = fallback event source).

## H30 - 52-WEEK HIGH / LOW BREAK WITH HEAVY VOLUME (DISCOVERY N3; normal days)  (registered 20 Dec 2026 19:5x IST by the daily session, BEFORE any data is loaded; 2 variants = 2 counted, V0.2 count 54)  [OLD DATA 1-min + NSE history]
Why: the 52-week-high effect is one of the few price anomalies with wide academic support (anchoring: holders sell near the old extreme, so a real break meets new buyers
with no overhead supply). All V0.2 normal-day price-shape ideas failed after costs (H17, H23, H24, H26); this is the last well-known shape on the N-list and needs a
forced-flow story (stops of short sellers above the 52-week high, breakout funds) to beat ~0.13R of costs.
Level: H250 = max of the previous 250 daily CLOSES of the stock, L250 = min of them (closes, not highs: minute highs carry bad prints; >= 240 prior days required; 2021 minute data
used ONLY as warm-up history, no 2021 trades). Universe = common.universe (turnover >= 25 cr, price >= 50), heavy volume = rvol15 >= 2.0 (first 15 minutes vs its 10-day average),
NOT a results day (events.build 'results' set - those belong to H12). Period 2022-01 .. 2026-11-09, D1 clean bars, cost 0.195%, no cap per day.
- H30a INTRADAY BREAK: open strictly between L250 and H250 and the level not crossed 09:15-09:29 (else skipped - no honest fill); first minute 09:30-12:59 with high > H250 -> BUY
  at max(H250, previous minute close), or low < L250 -> SELL at min(L250, previous minute close). Stop 0.5 x ATR20, trail from +1.5R at 1R behind the best, exit 15:14 (h17_candles.manage).
- H30b GAP BEYOND THE EXTREME: open > H250 (BUY side only) or open < L250 (SELL side only) -> common.orb15 (clean) taken only in that direction.
PASS (each variant alone, same bar as H17/H27): n >= 100; mean R > 0 with t >= 2 and day-t >= 3 overall; BUILD 2022-24 R > 0 with t >= 2; CHECK 2025-26 R > 0 with t >= 2;
>= 4/5 years positive; top 5 trades < 50% of profit. n < 100 -> INCONCLUSIVE. FAIL -> disproven, no tuning. A PASS needs a tick check (T2-style) + live shadow before it trades.

### H30 RESULT (run 20 Dec 2026 20:0x IST, spec 84ded91, script h30_52week.py; data check: H12 reproduced exactly, 2,496 trades +0.105R) - FAIL (both). DISPROVEN.
35,686 candidate stock-days (universe, rvol15 >= 2, 52-week history, not results days).
| variant | n | R/trade | t | day-t | BUILD 22-24 | CHECK 25-26 | years + | verdict |
|---|---|---|---|---|---|---|---|---|
| H30a intraday break of the 52-week closing high/low (2,940 skipped: crossed before 09:30) | 909 | -0.050 | -1.37 | -1.35 | -0.010 (t -0.19) | -0.109 (t -2.15) | 2/5 (2022 +0.02, 2023 +0.02) | FAIL |
| H30b gap beyond the extreme, ORB15 that way | 2,139 | -0.043 | -1.66 | -1.48 | -0.031 (t -1.0) | -0.075 (t -1.64) | 1/5 (2023 +0.06) | FAIL |
Sides: H30a BUY -0.043 (n 742) / SELL -0.085 (n 167); H30b BUY -0.041 (n 1,926) / SELL -0.063 (n 213). Win rate 43-44%.
Meaning: on Indian liquid stocks the 52-week-high break does not continue intraday enough to pay ~0.13R of costs, even with heavy early volume; the well-known effect
works over weeks/months (and partly in small caps), not within one session. Escape rule (0j): every normal-day PRICE-SHAPE idea has now failed (H1, H3, H6, H7, H17a-f,
H23, H24, H26, H27, H30) -> no more price-shape tests; normal-day work only with NEW information or forced flows (N5 index rebalancing, N6 bulk/block deals - data first).
V0.2 hypotheses tried: 54, survivors 3 (V2-A, H12 = live, H29 = fallback event source).

## H31 - SLOW REACTORS: RESULTS DAYS WITH A SMALL GAP, LATER REACTION  (registered 21 Dec 2026 20:0x IST by the daily session, BEFORE any minute data is loaded; 1 variant counted, V0.2 count 55)  [OLD DATA 1-min + NSE history]
Why: H12 trades only results stocks that gap >= 0.5 x ATR20 at the open; most results stocks open quietly (|gap| < 0.5 ATR) and are never traded. Investors digest the numbers
during the morning (analyst notes, conference calls), so part of the re-pricing may come LATER in the session (intraday post-results drift). This would add results-family
trades without touching H12. Risk: H0a/b (results + ORB15 without a gap filter) failed, and H27 showed first intraday jumps overshoot - the idea may simply be noise.
Set: the H12 results event set (events.build 'results'), common.universe, day <= 2026-11-09, |gap|/ATR20 < 0.5 (exactly the results stocks H12 does NOT take). D1 clean bars.
Signal: the first minute m from 09:29 to 12:59 (index 14..224) whose CLOSE is >= 0.5 x ATR20 away from the previous close (|cl[m]/pclose - 1| >= 0.5 x ATR20);
side = the sign of that move. Entry = cl[m] (the price at the moment the threshold is crossed; no better-than-touch fill), managed from minute m+1 with
h17_candles.manage: stop 0.5 x ATR20, trail from +1.5R at 1R behind the best, exit 15:14. Cost 0.195% round trip. One trade per stock-day, no cap per day.
PASS (H30 bar, stricter than H12's because the count is 55): n >= 100; mean R > 0 with t >= 2 and day-t >= 3; BUILD 2022-24 R > 0 with t >= 2; CHECK 2025-26 R > 0 with
t >= 2; >= 4/5 years positive; top 5 trades < 50% of profit. n < 100 -> INCONCLUSIVE. FAIL -> disproven, no tuning (no other thresholds or times tried).
Descriptive only (not pass criteria): BUY/SELL split; signal before/after 10:30; data check = H12 reproduced exactly (2,496 trades, +0.105R).
USE if PASS: a tick check (T2-style on the Oct-Nov 2026 tick days) + live SHADOW next to H12 before it can join the live rule. Script v02/research/h31_slow.py.

### H31 RESULT (run 21 Dec 2026 20:2x IST, spec 6fb28b3, script h31_slow.py; data check: H12 reproduced exactly, 2,496 trades +0.105R) - FAIL. DISPROVEN.
8,488 small-gap results stock-days (|gap| < 0.5 ATR20), 5,996 reached a 0.5 ATR move from the previous close by 12:59.
| n | R/trade | t | day-t | BUILD 22-24 | CHECK 25-26 | years + | win % |
|---|---|---|---|---|---|---|---|
| 5,996 | -0.108 | -7.45 | -6.49 | -0.090 (t -4.5) | -0.128 (t -6.1) | 0/5 (2022 -0.14, 2023 -0.11, 2024 -0.06, 2025 -0.13, 2026 -0.13) | 42.4 |
Descriptive: BUY -0.139 (n 2,971) / SELL -0.077 (n 3,025); signal by 10:30 -0.104 (n 4,582) / later -0.119 (n 1,414).
Meaning: costs are ~0.13R per trade, so before costs these late moves are worth about +0.02R - no follow-through and no useful reversal either. The results edge sits
ONLY in the OPENING reaction (the gap, H12); results stocks that open quietly and move later are ordinary noise. No tuning (rule). V0.2 hypotheses tried: 55, survivors 3.

## T4 - CONSERVATIVE FILL CHECK (registered 22 Dec 2026 19:5x IST by the daily session, BEFORE any tick file is loaded; a measurement of replay = reality, not counted)  [TICK, Zerodha]
Why (basics first): on 21 Dec the live BELRISE BUY filled at the tick's offer 261.76, BELOW the trade price 261.81 that triggered the break; on 22 Dec TARIL SELL filled at the
bid 270.90, ABOVE the break level 270.60. A real stop order cannot fill better than the price that just traded: the feed's bid/offer lags the trade price by a moment.
So the live program (and T1/T2) may be slightly optimistic on fills.
Data: Zerodha tick days 23 Nov, 30 Nov, 21 Dec, 22 Dec 2026 (data\ticks-DAY.csv.gz, read only). Population = every stock with tick turnover 09:15-15:30 >= Rs 25 cr and price >= 50
(a feed property, so all liquid stocks are used, not only results stocks - larger sample).
Measure per stock-day: ORB15 range = traded high/low 09:15:00-09:29:59; first tick 09:30-12:59 beyond it -> side. Quote fill (as live now) = offer (BUY) / bid (SELL), else price.
Conservative fill = max(offer, price) for BUY / min(bid, price) for SELL. Exit side: a stop placed 0.5 x ATR-proxy away (proxy = 1.25% of the entry, the typical H12 stop
distance on the two live trades); at the first tick through it: quote exit = bid (BUY) / offer (SELL), conservative = min(bid, price) / max(offer, price).
Gap per side in % of price and in R (divided by 1.25%). Also: the two live trades re-priced with conservative fills.
Decision (fixed now): the conservative fill becomes the live program's convention regardless (paper must never be better than reality - engineering, no strategy change),
installed only outside 09:00-15:30 with a backup. If the mean total gap (entry + exit) is > 0.03R, the SCOREBOARD 'realistic' H12 line is lowered by that amount and the
C2 power estimate is noted as more demanding. Not tested here: Sharekhan days (older feed), trail exits (only stop exits measured), queue position / partial fills.

### T4 RESULT (22 Dec 2026 19:4x IST, spec ae49890 unchanged, script v02/research/t4_fill.py) - the live fills WERE optimistic; conservative fill INSTALLED
1,333 first ORB15 breaks of liquid stocks on 4 Zerodha tick days (23 Nov, 30 Nov, 21 Dec, 22 Dec). At the break tick the quote was better than the traded price in 51% of cases.
Entry gap (quote fill vs conservative fill): mean 0.0435% of price = 0.035R (median 0.004R, p90 0.092R). Stop exits (423): quote better in 60%, mean 0.075% = 0.060R.
Per trade: 0.054R (stop share 32% here); worst case (every exit a stop or trail stop) 0.095R. Steady on every day (entry 0.025-0.047R, exit 0.055-0.069R).
Entry spread median 0.04%. Decision rule met (> 0.03R): the SCOREBOARD 'realistic H12' line is lowered by ~0.05-0.09R; T1/T2 tick R were optimistic by the same amount.
Live trades re-priced (replay with the new code; the old code reproduces the live log exactly): BELRISE 21 Dec entry 261.98 not 261.76 -> +1.77R (Rs +4,412) instead of +1.84R;
TARIL 22 Dec entry 270.50 not 270.90 -> -0.65R (Rs -1,618) instead of -0.53R. Exits of both unchanged (BELRISE bid was already below the trade price; TARIL offer above it).
Not tested: Sharekhan days, queue position / partial fills. Code: v02-live.mjs entry = max(offer, price) BUY / min(bid, price) SELL; exits = min(bid, price) / max(offer, price).

## H32 - H12 UNDER REALISTIC COSTS + COST-SIZE FILTER (registered 23 Dec 2026 19:5x IST by the daily session, BEFORE any data is loaded in this container)  [OLD DATA - minute]
Why (expert diagnosis, cost reduction study): T4 showed live fills cost ~0.054-0.095R more than the research assumed, so H12 is now thin (~+0.00..+0.07R realistic).
Costs are a fixed % of price, but R = 0.5 x ATR20 of price: a stock with a small daily range pays the same % cost on a much smaller stop, so its cost in R is large
(ATR20 2% -> stop 1% -> 0.195% cost = 0.20R; ATR20 5% -> 0.08R). Cutting the trades where cost eats most of the risk is the cheapest cost reduction there is.
Data: 2022-26 minute bundles (D1 clean bars), H12 set exactly (events.build 'results', common.universe, day <= 2026-11-09, |gap|/ATR20 >= 0.5, no cap, orb15 clean=True).
REALISTIC COST (fixed from T4, not tuned): 0.195% round trip + 0.07% slippage (T4 entry 0.0435% + stop-exit 0.075% x ~1/3 stop share, rounded up) = 0.265% of the entry price.
Filter (ONE threshold, fixed now = T4's typical live stop distance, not searched): keep a trade only if the stop distance 0.5 x ATR20 >= 1.25% of price (ATR20 >= 2.5%),
i.e. realistic cost <= 0.212R.
PASS (all, H31 bar): kept set n >= 100; mean R (realistic cost) > 0 with t >= 2 and day-t >= 3; BUILD 2022-24 R > 0 t >= 2; CHECK 2025-26 R > 0 t >= 2; >= 4/5 years positive;
top 5 trades < 50% of profit; AND the SKIPPED trades (ATR20 < 2.5%) have mean R (realistic cost) < 0 in BOTH BUILD and CHECK (otherwise the filter throws away profit -> FAIL).
n < 100 -> INCONCLUSIVE. FAIL -> disproven, no other thresholds tried.
Descriptive only: H12 at realistic cost (all trades); data check = H12 at 0.195% reproduced exactly (2,496 trades, +0.105R); R by ATR20 bands (< 2.5, 2.5-4, >= 4%).
USE if PASS: the filter joins the live program (outside 09:00-15:30, backup + undo, Amit told) - it only removes trades, no new code path; the live record keeps H12 + filter frozen.
Count: hypothesis 56. Script v02/research/h32_costfilter.py.

### H32 RESULT (run 23 Dec 2026 20:1x IST, spec 26c490c unchanged, script h32_costfilter.py; data check: H12 @0.195% reproduced exactly, 2,496 trades +0.105R) - FAIL. Filter not adopted.
| set (cost 0.265%) | n | R/trade | t | day-t | BUILD 22-24 | CHECK 25-26 | years + |
|---|---|---|---|---|---|---|---|
| H12 all (descriptive) | 2,496 | +0.055 | 2.13 | 1.92 | +0.035 (t 1.13) | +0.083 (t 1.89) | 5/5 (2022 +0.002) |
| H32 kept ATR20 >= 2.5% | 1,686 | +0.086 | 2.78 | 2.50 | +0.078 (t 2.09) | +0.097 (t 1.85) | 5/5 |
| skipped ATR20 < 2.5% | 810 | -0.011 | -0.25 | -0.24 | -0.050 | +0.049 | 2/5 |
Bar: day-t 2.50 < 3, CHECK t 1.85 < 2, skipped CHECK +0.049 > 0 -> FAIL on three criteria. By band: ATR20 < 2.5% -0.011R, 2.5-4% +0.076R, >= 4% +0.116R (descriptive, not tuned).
Meaning: the cost-in-R logic points the right way (small-range stocks earn least after costs) but the split is not strong enough on unseen years to justify a rule; no other threshold tried.
IMPORTANT side fact (descriptive, honest): at the stressed 0.265% cost the LIVE rule H12 itself no longer meets its own bar (t 2.13, day-t 1.92, BUILD t 1.13). Caveat: 0.265% may
double-count part of the spread (C1 measured statutory + spread + slippage at 0.11-0.17% for these stocks, and 0.195% already had a buffer), so the truth lies between +0.055R
and +0.105R. This is the most important open number for V0.2 -> next measurement T5 (registered before running): minute-research fill vs conservative tick fill on the SAME
trades of all Zerodha tick days, to fix the realistic cost of H12 once. V0.2 hypotheses tried: 56, survivors 3 (live rule unchanged).

## T5 - TRUE FILL COST OF H12 (registered 27 Dec 2026 10:5x IST, BEFORE any tick file is loaded; a measurement of replay = reality, not counted)  [TICK, Sharekhan]
Why: H32 showed H12 is +0.105R at the research cost 0.195% but only +0.055R (below its bar) at a stressed 0.265%. Which number is real decides whether H12 is solid.
Trades: the 52 H12 research trades (H32_trades.csv, same orb15 clean run) on the 8 tick days 22, 23, 26, 27, 28, 29, 30 Oct and 6 Nov 2026 (the only tick days inside the research
window, day <= 9 Nov; 9 Nov has no H12 trade). Data: data\ticks-DAY.csv (Sharekhan, read only). Research R at 0.195% = file R + 0.0007 / (0.5 x ATR20).
Tick replay per trade (= the live program's method since 23 Dec): range = traded high/low 09:15:00-09:29:59; first tick 09:30:00-12:59:59 beyond it -> side;
entry = max(offer, price) BUY / min(bid, price) SELL; stop 0.5 x ATR20 x entry; trail from +1.5R at 1R behind the best traded price; exit at the first tick through the stop at
min(bid, price) BUY / max(offer, price) SELL; otherwise the last tick before 15:15:00 by the same rule. Cost = statutory only at Rs 2,500 risk (T1 formula) - spread and slippage
are already inside the fill prices. Paired difference per trade = tick R - research R. No-break / other-side / bad-print cases are listed and left out of the mean (reported).
DECISION (fixed now): mean diff >= -0.03R -> 0.195% stays the realistic research cost; -0.07 <= diff < -0.03 -> realistic H12 = +0.105R + diff (SCOREBOARD line set to it);
diff < -0.07R -> the stressed cost is the truth: H12 marked 'LIVE PAPER ON PROBATION' in the SCOREBOARD (live paper continues unchanged - the live record is the real test),
and the next research priority becomes cost reduction (entry mechanics). Also reported: median, SE, 95% band, same sign %. n ~50 = a measurement with a wide band, stated.
Not tested: Zerodha tick days (no H12 research trades there - minute data ends 9 Nov), queue position / partial fills. Script v02/research/t5_truecost.py.
RESULT T5 (run 27 Dec 2026 11:1x IST, spec above unchanged; H12 trades rebuilt from the 2026 minute bundle only - all features are trailing windows, so the Oct-Nov trades are identical: 52 trades, as the spec expected).
| | n | research R (0.195%) | tick R (conservative fills + statutory) | paired diff |
|---|---|---|---|---|
| all 52 | 52 | | | 2 no break (M&MFIN 22 Oct, LT 28 Oct), 2 other side (PGEL 28 Oct, BHARTIARTL 6 Nov) - left out as the spec says |
| used (same side) | 48 | +0.635 | +0.595 | mean -0.041, median +0.012, SE 0.043, 95% [-0.125, +0.043]; same sign 48/48 (100%) |
Bad-print check: the script flagged one |diff| > 1R case, HINDALCO 6 Nov (research +2.09R, tick +0.92R). Inspected: largest deviation of any tick from its 21-tick median = 0.50% (the 09:15:04
opening print 923.60) - NOT a bad print. The gap is real mechanics: the tick range includes that opening print, so the breakout came later and the trail ran differently. It stays in
the mean (spec). Descriptive only: without it n 47, mean -0.017R.
Where the gap comes from (descriptive): 30 of 48 trades within 0.07R (stop-outs and square-offs are nearly identical); the cost sits in trailing exits on ticks (KEI, INFY,
HINDALCO, MPHASIS, TORNTPHARM -0.3 to -1.2R) partly offset by better tick exits (CASTROLIND +0.9, INDUSTOWER +0.4).
DECISION (by the frozen rule): -0.07 <= -0.041 < -0.03 -> REALISTIC H12 = +0.105R - 0.041R = +0.064R per trade (SCOREBOARD line set to it). Not 'on probation'.
Honest limits: n 48 on 8 days, band width +-0.08R -> the realistic H12 lies roughly between -0.02R and +0.15R; Sharekhan ticks only (Zerodha days have no H12 research trades);
queue position / partial fills not modelled. Live paper keeps measuring the real number. Rough t at +0.064R over 2,496 trades ~ 2.5 (day-t lower) - a thin edge, so C2's conclusion
stands even stronger: V0.2 needs more independent event edges and/or cheaper exits. Next cost lever to study = the TRAIL on ticks (where the gap is), not entries.
T5 = measurement, not counted. V0.2 hypotheses tried: 56, survivors 3 (live rule unchanged).

## D2 - DATA CHECKS ASKED BY ADDENDUM 1 / HQ-20261227-1 (W4a survivorship, W4b event timing)  (registered 27 Dec 2026 19:4x IST, BEFORE bhav-compact / news-compact are loaded in this session; a data-correctness measurement, not counted)  [OLD DATA: NSE bhavcopy daily + NSE announcements]
Known before running (from code, not data): the minute bundles were downloaded (kite-history.mjs, Nov 2026) for the symbols in V0's sip-baseline AT THAT TIME (~520 stocks liquid in late 2026)
-> the 2022-24 universe holds only stocks that were still listed AND liquid in 2026: survivorship bias exists by construction. D2 measures how big it is.
Data: data\history-news\bhav-compact.csv (NSE daily, all EQ/BE/BZ symbols, read only), news-compact.csv (read only), symbol list of data\kite\minute\2022 (all files incl. empty ones = the bundle list).
Window 2022-01 .. 2026-11-09 (same as H12). Results events = events.py build() exactly as H12 uses it.
W4a: liquid by NSE daily data = 20-day mean turnover (previous days) >= Rs 25 cr, previous close >= 50, ATR20 = mean (high-low)/close of the previous 20 days; event = results stock-day with
|open/prev_close - 1| / ATR20 >= 0.5 (the H12 qualifier on daily data). MISSING = such events whose symbol is not in the bundle list. A missing symbol whose NSE series ends and a bundle symbol's
series starts within 3 trading days at a price within 3% is counted as a RENAME (not survivorship) and reported separately.
Outcome proxy (daily data only, for BOTH groups, same formula): side = sign(gap); proxy R = (side x (close - open) / open - 0.00195) / (0.5 x ATR20), capped at +-6R (H19-like hold to close; NOT ORB15).
DECISION (fixed now): M = share of events missing (excluding renames). M < 5% -> survivorship immaterial, H12 numbers stand. M >= 5% AND missing proxy below covered proxy by > 2 SE ->
MATERIAL: realistic H12 lowered by M x (difference converted with the H19/H12 ratio, stated) and the 2017-21 / backup final exam must use a point-in-time universe. Otherwise (M >= 5%, no significant
difference) -> bias present in membership but not in returns; H12 numbers stand, stated.
W4b: every H12-type event classified by how it became known: T = a timed results filing between the previous close and 09:15 of day d; B = board-meeting calendar only (no timed pre-open filing).
For B also: does a timed results filing appear on day d during 09:15-15:30 (results came AFTER the 09:30 entry window opened) or after 15:30? Timestamp sanity: share with no time, share at exactly 00:00:00,
any timed filing whose date field and assigned day disagree by > 4 calendar days. Proxy R (formula above) by class, both on the bundle universe.
DECISION (fixed now): look-ahead = a T event whose filing is stamped after 09:15 of d (impossible by construction - checked) or any event using information stamped after the entry; if found -> those
trades are removed and H12 is re-scored at the next minute-data session. Class B is NOT look-ahead (the meeting date is public days before) but the LIVE program only trades B events after a
recording gap (H29 fallback) -> if B is >= 10% of H12 events, research H12 differs from the live rule: reported, and the next minute-data session re-scores H12 on T events only (= the live rule) as a
measurement. Script v02/research/d2_survivor_timing.py.

## K1 - KILL RULE FOR LIVE PAPER H12 + FINAL-EXAM BACKUP (written 27 Dec 2026 19:4x IST, BEFORE the Jan 2027 results season; Addendum 1 points 1 + 2)
Expected live R per trade (after real costs) = +0.064R (T5). Per-trade SD assumed 1.1R (H12 research spread). Checkpoints on the frozen live paper record (from 21 Dec 2026, conservative fills):
after 40 / 80 / 120 / 200 live trades, H12 is DEAD (stops trading in paper, demoted to FAILED, its variants counted as new tries) if the live mean R < -0.28 / -0.18 / -0.14 / -0.09
(= expected - 2 SE at that n). Also suspended at once if the live drawdown reaches 15R (section 8 criterion 4). Pass marks never moved; checked at every weekly review.
FINAL EXAM BACKUP (named before use): 2017-21 stays blocked (NSE refuses the laptop; the shell cannot reach BSE). The official replacement = FE-B: the frozen live paper record itself,
first 100 live H12 trades from 21 Dec 2026, judged ONCE when n = 100: PASS if mean R after real costs > 0; it is unseen by construction (future data). If 2017-21 data arrives before FE-B is judged,
2017-21 is run once as well (with a point-in-time universe if D2 says survivorship is material). PROPOSAL section 8 criterion 1 updated to match.
### D2 RESULT (run 27 Dec 2026 19:4x IST, spec d6a2dd6 unchanged, script d2_survivor_timing.py; NSE daily data only)
W4a SURVIVORSHIP: 3,524 H12-type events (results day, |gap|/ATR20 >= 0.5, liquid by NSE turnover) in 2022-01..2026-11-09; 2,697 (76.5%) are in the bundle list, 827 (23.5%, 388 symbols) are NOT.
Missing by later fate: 12 symbols gone (delisted/merged) 40 events (1.1%); 221 symbols still listed but now < Rs 25 cr 409 events (11.6%); 155 symbols still listed AND liquid but not in V0's list 378 events (10.7%)
(e.g. TANLA, HAPPSTMNDS, GNFC, NAZARA, ABB, ROUTE). Renames: news-compact uses today's names (ETERNAL, TMPV, LTM for 2022) while NSE daily uses old names before a rename -> renamed stocks before
the rename are invisible to THIS check (both groups); the research H12 itself is not affected (bundle + news both use today's names).
Proxy R (gap direction, open -> close, after cost, NOT ORB15): covered -0.291 (SE 0.046), missing -0.425 (SE 0.068); difference -0.134, SE 0.082, z -1.63. By group: gone -0.309, now-illiquid -0.470, liquid-not-in-list -0.388.
DECISION (frozen rule): M = 23.5% >= 5% and the difference is NOT > 2 SE -> bias present in membership but not proven in returns; H12 numbers stand, stated. Honest reading: the sign points the wrong way
(stocks that later lost liquidity did worse), so the H12 research figure may be slightly optimistic; the only clean answer is a point-in-time re-score: 376 of the 388 missing symbols are still listed,
so their minute history can be downloaded from Zerodha (the 12 gone ones cannot). Any final exam (2017-21 or FE-B history parts) must use a point-in-time universe.
W4b EVENT TIMING: 118,727 results-type filings, 0.00% without a time, 0.00% at 00:00:00; 109 of 83,186 pre-open filings map to a day > 4 calendar days after their date field (long weekends/holidays - no look-ahead).
No look-ahead found: every T event is stamped before 09:15 of its day by construction (checked). Classes on the covered events: T (timed pre-open filing) 2,435 = 90.3% (proxy -0.286); B (calendar only) 262 = 9.7%
(proxy -0.331): B-after (results came after the close of d - the trade was BEFORE the results) 134 (5.0%, proxy -0.436), B-in-hours 92 (3.4%, -0.185), B-none 36 (1.3%).
DECISION (frozen rule): B = 9.7% < 10% -> no re-score triggered (just under the line - stated). Research H12 = live rule within ~10% of events; the live program trades B events only after a recording gap (H29).
D2 = measurement, not counted. V0.2 hypotheses tried: 56, survivors 3.

## E2 - LIVE-PROGRAM ENGINEERING BEFORE THE JAN 2027 SEASON (28 Dec 2026 19:4x IST, daily session; no rule change, not counted)
(a) 2027 HOLIDAYS: NSE published circular 173/2026 (NSE/CMTR/78111, 22 Dec 2026). v02/app/nse-holidays-v02.json now holds all 10 weekday closures: 26 Jan, 10 Mar, 22 Mar, 26 Mar,
14 Apr, 15 Apr, 19 Apr, 17 May, 16 Jun, 29 Oct (Diwali Laxmi Pujan, Muhurat evening only - no V0.2 trading). Before, 6 were missing (10 Mar, 22 Mar, 15 Apr, 19 Apr, 17 May, 16 Jun): on the day after each,
the program would have taken the holiday as the previous trading day and MISSED the results filed on the evening before the holiday. Checked: previous-trading-day for 27 Jan / 11 Mar / 23 Mar / 16 Apr / 20 Apr /
18 May / 17 Jun = 25 Jan / 9 Mar / 19 Mar / 13 Apr / 16 Apr / 14 May / 15 Jun. Two sources agree (NSE circular PDF, news report). Old file kept as nse-holidays-v02-before-circular.json.
(b) S2 INPUT PACKER: the S2 shadow needs every stock's Zerodha minute candles for ~31 days (21 for ATR/turnover/20-day high-low, 10 for the opening-volume average), but V0 keeps them as one small file per
stock per day (data\kite\day\DATE\SYM.csv, ~530 files a day) and the evening session can copy at most 50 files per step. v02-live.mjs now, at its live start (09:05, only before 09:14), packs every
finished day folder (2026-11-01 .. yesterday, not yet packed) into ONE file v02\app\data\kday\kday-DATE.bin in the research bundle format ("SYM<TAB>NBYTES\n" + gzip csv), read only on V0's side,
errors logged and ignored, no trade logic touched. New check mode: node v02-live.mjs pack. Test (cloud, fake V0 folder): 6-stock day packed, byte-for-byte round trip, repeat run skips, days < 2026-11-01 skipped.
(c) S2 IMPLEMENTATION (written BEFORE any S2 score is computed): per live day D the evening scorer v02/research/s2_shadow.py (to be written next) rebuilds the H26 inputs from the kday packs with the SAME
code as extract.py / common.py / h26_model.py (daily row, minute grids, features, D1 bad-print cap, trade = enter at the 09:29 close, stop 0.5 ATR20, else 15:14 close, cost 0.195%); 'res' = exactly
the results-event set the live program logged that morning ("results events N: ..." line of v02-live-DAY.log), so S2 and live H12 see the same events; 'oth' = live NSE announcements (V0 news-live
jsonl + V0.1 rss-night, read only) between the previous close and 09:15 matching the events.py KEYS patterns, mapped to symbols the same way as the live program; S2 trades = H26 pick() (pred > 0.10,
top 5 per day) restricted to res == 1, as in the H26 'CHECK results-day trades' line (+0.269R) that S2 was registered on. A day whose 21-day window misses a trading day (kday file absent) is NOT scored and is named.
Data check before the first score: kday packs of 2, 3, 4, 5, 9 Nov 2026 vs the 2026 research bundle on the same days (minute bars must match). Promotion bar unchanged (S2 spec above).
Undo: copy v02-live-before-pack.mjs (md5 695aac0f) over v02-live.mjs; copy nse-holidays-v02-before-circular.json over nse-holidays-v02.json.

## E3 - S2 DATA CHECK RESULT + S2 SCORER DRY RUN (29 Dec 2026 19:5x IST, daily session; measurement / implementation check, not counted)
### Data check (the one fixed in E2c, run first; script v02/research/s2_datacheck.py)
kday packs 2, 3, 4, 5 Nov 2026 vs bundle-2026 (the bundle ends before 9 Nov, so 9 Nov could not be compared): 510 symbols on both sides every day, 0 missing minutes either side,
751,646 minute bars compared, 99.609% identical in open/high/low/close/volume. ALL differences = 2 symbols (BAYERCROP, ONGC) where every price differs by one constant factor
(0.975 / 0.966) and the volume is identical = Zerodha's corporate-action (dividend) back-adjustment: the bundle was downloaded before their ex-date, the day files after.
Consequence (known, accepted): live kday windows mix days downloaded at different times, so around an ex-date a stock's 20-day ATR / r5 / r20 / 20-day high-low can be off by the
dividend size (~2-4% in price terms, a few hundredths of ATR); the live H12 program has the same property. kday 10 Nov 2026 holds empty files (V0 day download failed that day) ->
any S2 day whose 21-day window includes 10 Nov is not scored (none in Dec). Verdict: kday packs = research bundle, PASS.
### Dry run spec (written BEFORE the scorer is run on any day)
Purpose: prove the S2 scorer works end to end on real live days BEFORE the Jan 2027 season. Days: every live day with a kday pack for the day itself: 21, 22, 23, 24, 28 Dec 2026
(29 Dec is packed only at tomorrow's 09:05 start). These days are NOT part of the S2 promotion record (S2 counts from the Jan 2027 season, spec of 18 Dec) - whatever they show.
Script v02/research/s2_shadow.py = E2c exactly: H26 inputs rebuilt from the kday packs with the common.py / h26_model.py formulas, frozen model models/h26.pkl, 'res' = the symbols on
the "results events" line of that day's v02-live log, 'oth' = live NSE announcements (V0 news-live + V0.1 rss-night, same name mapping as v02-live.mjs: nse-names.json, then that
day's kite-instruments file, then the link prefix) stamped from the previous trading day 15:30 to 09:15 matching events.py KEYS, S2 trade = pick() on res == 1 (pred > 0.10, top 5),
enter 09:29 close, stop 0.5 ATR20, else 15:14 close, cost 0.195%.
Implementation checks (must hold, else the scorer is fixed before January and the failure written here): (1) every live 'tradable candidate' (cands-live-DAY.json) is in the
scorer's results universe with atr20 / to20 / pclose within 1% of the live values; (2) the scorer's H12 qualifier (|gap|/ATR20 >= 0.5 on a results stock) on each day agrees with
the live log (BELRISE 21 Dec, TARIL 22 Dec qualified; 23, 24, 28 Dec none). S2 picks + R are printed as an implementation output only.
### E3 DRY RUN RESULT (run 29 Dec 2026 ~20:0x IST, spec 31505b3 unchanged; s2_shadow.py)
Check 1 PASS: all 27 live tradable candidates on 21/22/23/24/28 Dec are in the scorer's results universe with atr20 / to20 / pclose identical to the live values (0.0% difference).
Check 2: 21 Dec scorer qualifiers BELRISE, PATANJALI = live SELECTED (BELRISE, PATANJALI); 23/24/28 Dec none = live. 22 Dec MISMATCH: live selected TARIL (traded, -0.53R), the scorer does not
qualify it: Zerodha's official open 278.00 -> gap -0.36 ATR; live used its FIRST TICK 276.95 (09:15:02, the opening auction trade is not in V0's ticks file) -> gap -0.50 ATR = just over the bar.
-> The scorer is right (= research H12); the LIVE program's 'open' differs from the research open. Measured below as T6.
Implementation outputs (NOT S2 evidence, not counted): S2 picks 21-24 Dec none (best pred 0.10 / 0.09 / -0.01 / -0.06); 28 Dec RVNL BUY +0.14R, ANGELONE BUY +1.00R, CEATLTD BUY -1.15R (sum -0.01R)
- on a day live H12 had no trade (feed late; no candidate reacted).
Fix in s2_shadow.py during the run: an announcement date with an upper-case month ('28-DEC-2026') crashed the Python date parser; it now returns 'no date' exactly as v02-live.mjs effectively does (NaN -> outside the window).

## T6 - WHICH 'OPEN' DOES THE LIVE PROGRAM USE? (registered 29 Dec 2026 ~20:1x IST; measurement of replay = reality, not counted)
Seen already (22 Dec only, 374 liquid stocks; t6_open.py): first live tick vs official open (Zerodha 09:15 candle open): median 0.05 ATR apart, p90 0.18, max 0.67, equal only 13.9%; H12 qualifier
official 6 vs first-tick 9 (3 false extra, 0 missed). V0's pre-open file (preopen-DAY.csv, written live 09:00-09:15) last price before 09:15 = official open for 374/374 (100%).
Test now (21, 23, 24 Dec, not yet looked at): same script. DECISION RULE (fixed now): if pre-open last price = official open for >= 99% of stocks on each of the 3 days, v02-live.mjs takes the
day's open from the pre-open file (last price before 09:15, per stock; a stock without a pre-open price keeps the first tick, logged) - installed tonight outside market hours, backup kept,
H12 rules unchanged (this makes live = the researched rule). Otherwise: not installed, finding written, alternative searched (kite-full ohlc.open).

### T6 RESULT (run 29 Dec 2026 ~20:2x IST, spec 5b4a086 unchanged; t6_open.py, 4 Zerodha tick days, read only)
| day | stocks | pre-open last = official open | first tick = official open | first tick vs official, median / p90 / max (ATR) | H12 qualifiers official / first tick (false extra, missed) |
| 21 Dec | 376 | 100% | 36.2% | 0.024 / 0.220 / 1.20 | 22 / 25 (8, 5) |
| 22 Dec | 374 | 100% | 13.9% | 0.050 / 0.184 / 0.67 | 6 / 9 (3, 0) |
| 23 Dec | 375 | 100% | 20.8% | 0.041 / 0.185 / 0.66 | 7 / 10 (5, 2) |
| 24 Dec | 372 | 100% | 12.4% | 0.048 / 0.186 / 1.95 | 5 / 9 (5, 1) |
Reading: of 40 official qualifier stock-days, the first-tick rule got 8 wrong (missed) and added 21 false ones - the live 'gap reaction' was NOT the researched one on roughly 1 stock in 3.
DECISION (frozen rule met: 100% >= 99% on every day): INSTALLED 29 Dec ~20:2x IST (market closed). v02-live.mjs: open = last pre-open price before 09:15 from V0's preopen-DAY.csv
(read only), also counted in the 09:15-09:30 range (as in the research candle); no pre-open price -> first tick, logged. H12 rules unchanged. Replay with the recorded ticks, old vs new code:
21 Dec identical (BELRISE +1.77R), 22 Dec TARIL not selected (official gap -0.36 ATR; the live trade was -0.65R), 23 + 24 Dec 0 trades both. Old-code replay = the live record exactly.
LIVE RECORD KEPT AS TRADED (no rewrite): 2 trades +1.12R; the TARIL trade is marked 'taken by the first-tick open, not an H12 trade under the corrected open'.
Laptop v02-live.mjs md5 5e6d2ad0 (22,266 b); backup v02-live-before-t6.mjs (md5 ab40e2d4). Undo = copy the backup over v02-live.mjs. Live from 30 Dec. T6 = measurement, not counted.

## E4 - JAN-SEASON READINESS DRY RUN 2 (registered 30 Dec 2026 ~19:5x IST by the daily session, BEFORE any of the files below is loaded; implementation checks, not counted)
Why: the Jan 2027 results season (first large reporters ~9-15 Jan) is the first real test of the live program and of both shadows. T6 went live today; S1 has never been run on a
real live trade with a Zerodha-era book file; S2 was dry-run once (E3). Every part must be proven working BEFORE the season, not discovered broken in it.
(a) FIRST T6 DAY (30 Dec): for the 10 'tradable candidates' (cands-live-2026-12-30.json), Zerodha's official open = open of the 09:15 candle in V0's data\kite\day\2026-12-30\SYM.csv
    (read only). PASS = the 'open = pre-open price' values in today's v02-live log equal the official open for 10/10, and |open/pclose - 1| / atr20 (live atr20 + pclose) < 0.5 for
    every candidate (so 'SELECTED 0' was right). Any miss -> written here and fixed outside market hours before 4 Jan.
(b) S1 IMPLEMENTATION (s1_book_shadow.py, unchanged) on the 2 live trades (trades-live-2026-12-21.csv BELRISE, -22.csv TARIL) with V0's book-2026-12-21/22.csv (read only).
    PASS = both trades get a book row <= 3 min before entry and an OBI value (not 'no data'); a format error = fix the script before January. OBI / keep-skip printed as
    implementation output only - NOT S1 evidence (S1 counts live trades from the Jan season, spec 12 Dec).
(c) S2 SCORER on 29 Dec (kday-2026-12-29 now packed; s2_shadow.py unchanged): E3 checks 1 + 2 must hold (every live tradable candidate in the scorer's universe with atr20 / to20 / pclose
    within 1%; scorer's H12 qualifiers = the live SELECTED list, which was empty). Picks / R printed as implementation output only, not S2 evidence.
Data (all read only, ~110 MB): 10 kite day files, 2 book files, 2 trades files, 30 kday packs, 29 Dec live log + candidates, 29 Dec news-live / rss-night files.
### E4 RESULT (run 30 Dec 2026 ~20:0x IST, spec 75377ec unchanged; scripts unchanged) - PASS (all three). Nothing to fix before the season.
(a) 30 Dec, first T6 day: live 'open = pre-open price' = Zerodha official 09:15 open for 10/10 candidates (ADANIPOWER 186.89, KFINTECH 990, NAM-INDIA 968.1, IDFCFIRSTB 79.94,
    POONAWALLA 518.4, MPHASIS 2263, ADANIENSOL 1255, ANANDRATHI 2484.9, WAAREEENER 1915.5, M&MFIN 261.05); reactions |gap|/ATR20 0.03-0.18 (largest ADANIENSOL 0.183, NAM-INDIA 0.163),
    none >= 0.5 -> live 'SELECTED 0, 0 trades' is correct. Live day: 23 results events (evening of 29 Dec), 10 tradable, 0 trades.
(b) S1 on the 2 live trades: both have a book row < 1 min before entry (Zerodha-era book file format read without change). BELRISE BUY OBI +0.50 (agree +0.50) keep; TARIL SELL OBI -0.18
    (agree +0.18) keep. Implementation output only, not S1 evidence.
(c) S2 on 29 Dec: CHECK1 all 6 live tradable candidates identical (atr20 / to20 / pclose deviation 0.0%); CHECK2 scorer H12 qualifiers none = live SELECTED none; res universe 6 of 22 events,
    oth 5; S2 picks none (best pred 0.068). 30 Dec can be scored after tomorrow's 09:05 pack.
Readiness for the Jan 2027 season: live event capture (T3 + H29 fallback), holidays (E2a), fills (T4), open (T6), S1 and S2 scorers all checked on real live days. E4 = implementation check, not counted.
V0.2 hypotheses tried: 56, survivors 3.

## E5 - S2 SCORER ON 30 + 31 DEC (registered 1 Jan 2027 ~09:5x IST by the daily session, BEFORE any file below is loaded; implementation check, not counted, NOT S2 evidence)
Market hours -> light, read-only: kday packs 26 Nov-31 Dec (~50 MB), v02-live logs + cands 30/31 Dec, V0 news-live 28-30 Dec, V0.1 rss-night 28-31 Dec, kite-instruments 30/31 Dec, nse-names.json. No laptop write.
Script s2_shadow.py unchanged (E3). Must hold: CHECK1 every live tradable candidate (30 Dec 10, 31 Dec 1) in the scorer's results universe with atr20 / to20 / pclose within 1%;
CHECK2 scorer H12 qualifiers = live SELECTED (none on both days). Any failure -> written here and fixed before the season. S2 picks printed as implementation output only.
### E5 RESULT (run 1 Jan 2027 ~10:0x IST, spec 6b51fd0 unchanged; s2_shadow.py unchanged) - PASS (both checks)
CHECK1: 30 Dec 10/10 and 31 Dec 1/1 live tradable candidates in the scorer's results universe, atr20 / to20 / pclose identical (0.0%). CHECK2: scorer H12 qualifiers none on both days = live SELECTED none.
Implementation output (NOT S2 evidence, pre-season): 30 Dec S2 picks ADANIPOWER BUY -1.15R, M&MFIN BUY -0.14R, IDFCFIRSTB BUY +0.48R, KFINTECH BUY -1.13R (sum -1.94R); 31 Dec none.
Dry-run total so far (28 + 30 Dec): 7 S2 picks, -1.95R, on days H12 took no trade. Recorded for honesty only; S2 is judged from the Jan season on >= 100 live trades (spec of 18 Dec).
Side facts: live 1 Jan 12 events, 3 tradable (ASIANPAINT 0.44 ATR, ELECON 0.31, ANANTRAJ 0.18) -> 0 trades correct. 31 Dec evening: both V0 news-live and V0.1 rss-night stopped at 18:30 (laptop off, New Year's Eve) -> filings 18:30-23:59 on 31 Dec not seen live; H29 calendar fallback added 0.

## E6 - K1 KILL-RULE + FE-B MONITOR (registered 1 Jan 2027 ~19:5x IST by the daily session, BEFORE any trade file is read by the new script; tooling, not counted, no rule change)
Why: K1 (27 Dec) says the kill rule is "checked at every weekly review", but nothing computes it. Before the Jan 2027 season the check must be mechanical, not by hand.
Script v02/research/k1_monitor.py (cloud side, READ ONLY on the live trade files; the laptop live program is NOT changed). Input: every v02\app\data\trades-live-DAY.csv with DAY >= 2026-12-21
(the frozen live record K1 names), every row counted exactly as written (no trade removed or re-priced - TARIL 22 Dec stays in although T6 showed it was a first-tick artefact; the record is the record).
Output per run: n, mean R, SD, SE, sum R, peak-to-trough drawdown of cumulative R (in R), the next K1 checkpoint (40/80/120/200) and its threshold (-0.28/-0.18/-0.14/-0.09), status
ALIVE / DEAD (mean R below the threshold AT a checkpoint n is reached) / SUSPENDED (drawdown >= 15R, at any n); FE-B: 'pending (n/100)' until n = 100, then judged ONCE on the first 100 trades
(PASS if mean R > 0) and the verdict written into SCOREBOARD - never re-judged. Check of the script (before use): on a synthetic file set (40 trades mean -0.30R -> DEAD at 40; 40 trades mean -0.20R -> ALIVE;
drawdown 15R -> SUSPENDED; 100 trades mean +0.01R -> FE-B PASS) it must give exactly those verdicts; otherwise fix the script, not the thresholds.
Thresholds are K1's, copied unchanged. Run by every daily session from the Jan season on; result line into SCOREBOARD + LOG.
### E6 RESULT (run 1 Jan 2027 ~20:0x IST, spec 88dde90 unchanged) - READY
Self-test PASS on all four synthetic cases. Honest note: the first try of the FE-B case used random numbers whose first 40 happened to average -0.32R, so the script (correctly) said DEAD at 40;
the test input was replaced by an even +1.01/-0.99 series (mean +0.01R); the script and the thresholds were not changed.
Live record 21 Dec 2026 - 1 Jan 2027 (9 trade files read): n 2 (BELRISE 21 Dec +1.84R, TARIL 22 Dec -0.53R), mean +0.651R, sum +1.30R, drawdown 0.53R -> ALIVE; next check at 40 trades
(dead if mean < -0.28R); FE-B pending (2/100). Far too few trades to say anything about the edge - this only proves the check now runs by itself.

## D3 - POINT-IN-TIME RE-SCORE OF H12 (the D2 follow-up)  (registered 2 Jan 2027 ~19:5x IST by the daily session, BEFORE any file below is loaded and BEFORE any missing-event minute data exists; data-correctness measurement of the live rule, not counted)  [OLD DATA 1-min + NSE daily + NSE announcements]
Why: D2 found 23.5% of H12-type events (827, 388 symbols) are on stocks that are NOT in the minute bundle (V0's current list = survivorship), and their daily proxy was worse (-0.134R, z -1.63,
not significant). The only clean answer is to score H12 on those events too, with the same engine. 376 of the 388 symbols are still listed, so their event-day minute candles can be pulled from Zerodha.
STEP 1 (tonight, cloud): rebuild the D2 event list exactly as D2 (d2_survivor_timing.py logic: bhav-compact daily, to20 >= 25 cr, pclose >= 50, ATR20 from daily ranges, results event, |gap|/ATR20 >= 0.5,
2022-01-01..2026-11-09), keep the 'missing' group (not 'rename', not 'covered'); write v02/app/data/pit-request.csv (sym, day, gap, atr20). Symbols not in the current Zerodha NSE instruments = 'gone' (counted, not scored).
STEP 2 (laptop, Mon 4 Jan 2027 from 16:15 IST, after V0's own 15:35 candle pull and after V0.2's live day is DONE): new file v02/app/v02-pit-download.mjs, started once by v02-live.mjs at the end of a live day
when pit-request.csv exists and pit-done.json does not; reads the Kite key + today's login IN-PROGRAM ONLY (same pattern as V0.4 s1-live.mjs; Claude never opens those files; nothing printed); only if the login
is from today after 06:00; one 1-minute request per event day (09:15-15:30), >= 0.7 s apart, retries with back-off, resumable; writes only v02/app/data/pit/pit-minutes.csv + pit-progress.log + pit-done.json.
No trade logic of v02-live is changed; the hook runs only after the live day has ended.
STEP 3 (next evening session): score the downloaded events with the UNCHANGED research engine (common.orb15, clean=True, same cost 0.195%, stop 0.5 ATR20, trail 1.5/1.0, last entry 13:00, 15:14 exit),
ATR20 from NSE daily ranges (the same formula as the bundle daily), entry from the minute bars only. Events whose day has < 30 minute bars are dropped and counted.
READ-OUT: missing-group trades n, mean R, t, per year; POINT-IN-TIME H12 = research H12 trades (2,496, +0.105R) + missing-group trades, mean R, t, BUILD 22-24 / CHECK 25-26, years positive.
DECISION RULE (frozen now): H12 stays the live rule if the point-in-time H12 still passes its own H12 bar (BUILD t >= 2, CHECK t >= 2, combined t >= 3.0, >= 4/5 years positive, top-5 < 50% of profit).
If it fails that bar -> H12 is SUSPENDED in live paper at the next evening session (reported to Amit with numbers) and the survivor count drops. If the missing-group mean R is more than 2 SE below the covered
research mean, that is written as a proven survivorship bias and every later V0.2 test must use a point-in-time universe. Nothing in the engine or the thresholds is changed after seeing the data.
Limits stated now: the 12 gone symbols (40 events) cannot be scored; renamed stocks before the rename stay as in D2; Zerodha's back-adjusted prices (splits/dividends) move levels, not R (R is a ratio).
### D3 STEP 1 RESULT (2 Jan 2027 ~20:1x IST, spec d768d34 unchanged; script v02/research/d3_request.py = d2 logic lines 1-44 unchanged + request writer)
Bundle list = every symbol in v02\app\data\daily-cache.json (V0's current 494 stocks + indices; D2 used the minute-folder names - same list source, 511 names). Missing group 819 events / 387 symbols
(D2: 827 / 388 - the 8-event difference comes from the list file; stated). On Zerodha now: 776 events / 373 symbols -> v02/research/d3-pit-request.csv (laptop copy v02\app\data\pit-request.csv);
gone: 43 events / 14 symbols (not scorable). By year: 2022 81, 2023 83, 2024 250, 2025 153, 2026 209.
Step 2 tooling: v02/app/v02-pit-download.mjs tested in the cloud with a fake Zerodha (429 / 500 retries, 403 stop + resume, empty day, no duplicates on resume; the first try had a CSV-parse bug
that found 0 instruments - fixed before install). v02-live.mjs: only a hook after main() (live mode, market day, lock holder) that waits to 16:15 and runs the download once; no trade code changed.
Step 3 tooling: v02/research/d3_score.py (common.orb15 clean=True unchanged; grid rules as extract.py), checked on a synthetic 3-event file. No real minute data seen yet.
D3 STEP 2 STATUS (2 Jan 2027 ~20:2x IST): NOT INSTALLED. The app's auto-mode safety check refused to copy v02-pit-download.mjs + the v02-live.mjs hook to the laptop (the program reads the Zerodha key/login,
even though only in-program). The laptop v02-live.mjs is unchanged. Step 2 waits for Amit's explicit OK; nothing is worked around. Until then D3 stays open and H12 keeps its D2 status (bias possible, not proven).

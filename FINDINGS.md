# FINDINGS - V0 important discoveries (owner 14 Dec 09:09: "u shd remember important finds so we can use it later")

Read this at the start of every session and BEFORE answering any question about rules, market, entries or exits.
Every new important finding is added here the same day (date, what, numbers, evidence type, status). Short lines only.
Evidence: [TICK] = live recorded ticks (decides); [OLD] = 5-year minute data (hint for tick-only things); [LIVE] = live paper trades.

## MARKET / DIRECTION
- M1 (3+12 Dec) BEST "MARKET" FOR OUR STOCKS = BREADTH of our 494 stocks (% above their open). Nifty 50 / Nifty 500 above-open FLIP in 2025-26 (not reliable).
  Midcap150 moves most like our stocks (0.96 vs Nifty 0.84) but its direction to the close is only 54-57% right; owner reverted it (3 Dec). [OLD]
- M2 (12 Dec) DIRECTION = breadth NOW vs breadth at 09:15. Entries with breadth rising since 09:15: good entries 55.7% vs 53.1% (2022-24), 53.0% vs 51.5% (2025-26);
  best/steadiest: breadth rising vs both the open AND yesterday's close (56.4/52.5 | 53.3/51.9). Edge small (1-4 points). [OLD, 7,526 entries]
- M3 (owner's own idea, 30 Nov) DIRECTION RIGHT NOW = breadth now vs 15 MIN EARLIER + breakout the same way: 30 Nov +175 (4 trades) vs REF -2,084;
  5 min +128 | 10 min -253 | 30 min -259. ONE day only - not proven. Note: "breadth since the open" goes stale after ~10:00 -> a "right now" check is needed
  before any all-day entry. [TICK, 1 day] STATUS: open idea, worth testing on all tick days.
- M3b (18 Dec, owner asked 5/10/15/30) FILTER TEST on ALL 138 live trades, 25 days (23 Oct-18 Dec, Sharekhan+Zerodha), breadth per minute from recorded candles:
  live -5,267, 16 losing days | 5 min: kept 85 = +2,241, blocked 53 = -7,508, losing days 13 | 10 min +1,173 / 13 | 15 min +982 / 13 | 30 min +1,512 / 12.
  Halves (to 19 Nov | from 25 Nov): 5 min -3,549/+5,790 (live -3,831/-1,436) | 30 min +680/+832 = steadiest. Blocked trades mean -116..-142, t 1.05-1.31 = NOT proven (need >2).
  18 Dec: all 4 block both trades (-504 -> 0). Filter only (new trades it would add not tested; that needs tick replay). [LIVE trades + recorded minute candles]
- M3c (18 Dec, FULL LIVE SIMULATION, owner 15:02 rule) breadth now vs L min ago must move our way at every entry/re-entry (blocked = wait, may enter later until 10:15).
  28 tick days 23 Oct-18 Dec, current live rules as REF (REF = live on 14/16/17/18 Dec): REF +17,699, 142 trades, 14 losing days |
  B5 +11,301 / 15 ld | B10 +7,965 / 15 | B15 +12,862 / 15 | B30 +9,525 / 15. Halves (to 23 Nov | from 25 Nov): REF +20,161 | -2,462; B5 +16,055 | -4,754; B30 +15,456 | -5,931.
  ALL WORSE in both halves. Why: a blocked entry usually goes in seconds/minutes later when breadth ticks our way, at a worse price (18 Dec ANANDRATHI -268 -> -380),
  and some good trades are delayed or missed (9 Dec SWIGGY-day -2,040). The minute filter (M3b) was wrong - it could not see the later entries. REJECTED as entry rule. [TICK]
- M4 (live recorder, to 10 Dec) breadth at entry: WITH 65 trades +1,689 | AGAINST 42 trades -2,509 | STRONGLY AGAINST (<40% / >60%) 18 trades -10,652
  = biggest loss source. Strongly against is worse in BOTH 5-year periods too. Candidate entry rule (owner decides, entries frozen 0x):
  no entry when breadth strongly against / falling since 09:15. [LIVE + OLD]
- M4b Market % rule 60/40 + Nifty choppy (live 30 Nov): blocked EVERY entry that day (breadth 45-64%) -> removed by owner 30 Nov. Direction at 09:20-10:15 -> our stocks to the close ~50-57%; next 30-60 min ~50% for every measure (no short-term edge) [OLD, 3 Dec].
- M5 Market direction does NOT help exits: at sudden drops ~68% real either way (16,031 drops [OLD]); breadth since 09:15 4/11 vs 4/8 real [TICK];
  breadth falling in last 60 s as exit trigger -6,546 [TICK].

- M6 (20 Dec, plan point 4) NEWS LINKED TO OUR STOCKS (evening tagger tools/research/dec2026/news-tag.py, no live change): 25 Nov-18 Dec 1,027 items on 256 of our stocks.
  74 live trades since 25 Nov: 13 had news that day, but almost all of it came AFTER our entry (10:38-14:59, routine filings); before 09:20 only 2 (POWERGRID price-history item, PATANJALI '52-week low' article).
  SWIGGY 9 Dec (+5,758): NSE 'sought clarification' at 10:46 = the exchange asking about the big move, i.e. news FOLLOWED the move. So far news cannot pick our trades before entry. [LIVE + news files]

## EXITS (live from 14 Dec = STEP)
- X7 (18 Dec, owner's MARKET-TURN EXIT, full live replay 28 tick days, entries unchanged) BUY exits at once when the market turns DOWN (breadth falls T points from its high)
  AND the stock is down mtR from entry (SELL mirror); else live exits. REF (live) +17,699 / 14 losing days. M5 0.1R -893 / 19 | M5 0.3R +4,146 / 15 | M5 0.5R +12,300 / 14 |
  M5 breaks last 5-min low -11,632 / 22 | M3 0.1R -1,331 / 20 | M8 0.1R -560 / 17. ALL WORSE (second half too). The exit is right 2 of 3 times (M5 0.1R: 64 of 96 exits
  saved 20,356) but the 1 in 3 trades that recover are the big winners (32 trades, -33,832 given up; 19 Nov 7,216 -> 1,160, 1 Dec 2,639 -> -1,926); re-entries after the exit add cost. [TICK] NOT adopted.
- X7b (19 Dec, owner asked WHY the 1-in-3 came back) 12 biggest recovered trades, minute candles [HINT, minute data]: exit point found for 7. In 6 of 7 the market turned BACK our way 4-15 min later (all exits 09:21-09:39 = early-morning false turns); after the exit those stocks moved +1.4% to +6.8% our way while the median stock moved 0-1% = the stock's OWN strength, not the market. News: none found (SUNTV, KPIT, TATAELXSI; POWERGRID filing 13:26 = after the exit); before 25 Nov no news recorded. Ideas to test: no market-exit in the first ~30 min, or skip when the stock is clearly stronger than the market.
- X7c (19 Dec) HOW OFTEN A BREADTH 'TURN' IS FAKE (turned back within 15 min), 22 days minute breadth [HINT]: 5 points - before 09:50 85% fake (93/109), 09:50-11:00 31% (17/54), after 11:00 7% (5/70); 8 points - before 09:50 66%, after 09:50 0% (0/52). The problem is the TIME (opening noise), not the 5-point size.
- X7d (19 Dec, owner: what made the came-back stocks strong?) full tick replay 28 days, stock state recorded at each of 96 market-exits (32 came back, 64 right) [TICK]: medians almost equal - above VWAP +0.46% vs +0.45%, volume last 3 min vs day avg 0.33 vs 0.41, buyers/sellers 1.05 vs 0.92, stock vs open +1.69% vs +1.61%, distance from day high 0.37% vs 0.46%. NO stock factor separates them. Only sensible hint: Nifty 500 itself (came back: Nifty500 +0.04% our way, right: -0.02%); best searched combo 'Nifty500 not against by >0.15%' (+ r filter) skips 44 exits (22 came back), +22,974 on those exits, both halves +, but chosen from ~3,000 rules = overfit risk; needs a pre-registered full replay.
- X7e (19 Dec, owner: 0.3R + multiple re-entries) full tick replay 29 days [TICK]: REF (live) +17,699 / 14 losing days / 142 trades | 0.3R + unlimited re-entry (to 10:15) +1,776 / 15 / 168 | 0.3R + one re-entry +4,146 / 15 | 0.1R + unlimited +258 / 18 | live exits + unlimited re-entry = same as live (+17,699; with live 1R stops re-entries hardly trigger). Second half: live -2,462 vs -8,205 / -6,911. More re-entries do not recover the lost winners (they get cut again; costs). POLYCAB 19 Nov: live +3,484 | 0.3R: exit -460, re-entry 09:26 held +2,340 = +1,880. NOT adopted.
- X7f (19 Dec, owner: did our stocks move when the market was with or against them?) 138 live trades, minute candles, market state = 5-point breadth turn [HINT]: WINNERS moved our way +40.9% (sum) over 1,989 min with the market and +42.8% over 1,819 min AGAINST it (same speed); LOSERS lost -31.5% with / -33.8% against. Our stocks in play move on their own; the market state does not tell when they move (e.g. SWIGGY 9 Dec +6.6% of its move while the market was against). Fits M5 and X7.
- X7g (19 Dec, owner: only the 1-in-3 that came back) 30 came-back trades (minute candles after the replay exit time) [HINT]: the market turned back WITH us in 30 of 30, median 3.5 min after the exit (exits 09:20-09:33). After the exit they moved our way +25.6% (sum) while the market was with us and +32.0% while it was against/undecided = they rose on their own; e.g. SUNTV +5.4% while the average stock fell 0.4%, BRITANNIA +4.2% vs -0.1%.
- X8 (19 Dec, owner: test A, B, C in one run) full tick replay 29 days (7 Sharekhan + 22 Zerodha), REF = live +17,699 / 14 losing days / 142 trades [TICK]:
  A1 6-min market fall (>=5 pts within 6 min of its start, still down at minute 6, stock lower than at minute 0) -2,389 / 19 losing days - REJECTED;
  A2 same but stock <= -0.3R +16,139 / 14 (-1,560) - no gain;
  B tight exit only for trades entered against the market (BUY breadth <40 / SELL >60: exit at first warning in loss or -0.3R) +22,403 / 14 (+4,704, 2.1 SE), both halves better (21,553 vs 20,161; +850 vs -2,462), no new losing day;
  C no entry against the market (breadth <40 BUY / >60 SELL) +30,162 / 10 losing days / 111 trades (+12,463, 2.9 SE), both halves better (22,004 vs 20,161; +8,158 vs -2,462); skipped 31 trades = -12,463 (26 lost; best skipped SWIGGY 26 Oct +3,230); 5 losing days -> 0, 1 new (26 Oct +2 -> -636).
  C passes the promotion bar (>2 SE, both halves, losing days down) - ENTRY change = owner's "do it" (0x). B is the exit-only alternative.
- X9 (19-20 Dec, owner: keep strong stocks against the market?) full tick replay 29 days, one pass, specs fixed before the run [TICK]: C +30,162 / 10 losing days (= X8, replay consistent).
  vs C: C2 late entry when breadth reaches 40/60 (<=1% / <=0.5% past the break level; both gave the same trades) +23,376 / 12 (-6,786; let 15 back in, 2 won);
  E1 breadth rising 10 min +27,825 / 13 (-2,337); E2 Nifty500 not against +28,664 / 10 (-1,498; 2 back, 0 won); E3 gapped against +22,402 / 12 (-7,760);
  E4 buyers/sellers >=1.5 +25,219 / 11 (-4,943); E5 stock 2x Nifty500 +20,347 / 14 (-9,815; 27 back, 5 won). NO exception beats plain C; the against-market trades it lets back in lose. Keep C as is. -> C LIVE from 21 Dec (owner 'do it' 20 Dec 00:03), shadows NOC / C2 / E2.
- X10 (20 Dec, rule 0z step 2) 5-YEAR CHECK OF C, year 2025 [OLD minute data; entries/market filter valid, exits = hint]: real live engine replayed on 246 days (zmulti2.py + rebuilt rpm.mjs), own 09:20 picks.
  Without C: 1,368 trades -73,909, 148 losing days | WITH C: 1,031 trades -45,917, 129 losing days -> C +27,992 (1.8 SE), better in both halves (H1 -54,386 -> -31,345; H2 -19,523 -> -14,572).
  C helps in 2025 too, BUT the whole system LOSES on 2025 old data (with or without C) -> V1 criterion 7 not met; the entry/edge itself is the open problem (plan point 3).
- X11 (20 Dec, owner: test C2 and E2 on past years too) 5 YEARS 2021-2025, real engine on minute data (zmulti3.py = zmulti2 + NIFTY500 + engine switch; test engine = live engine on sample days) [OLD DATA, entry filters valid, exits hint]:
  year      old rule   C          C2         E2
  2025      -73,909   -45,917   -65,520   -53,993
  2024      -29,733   -13,348   -18,758   -14,246
  2023      -73,276   -50,682   -68,938   -46,461
  2022       -6,189   +15,135   -16,489   +10,925
  2021      -11,021    +4,262    -9,949    +4,043
  5 years -1,94,128  -90,550  -1,79,654  -99,732 ; losing days 723 / 606 / 663 / 608 (of 1,222).
  C beats the old rule EVERY year, +1,03,578 over 5 years (3.5 SE) -> rule 0z step 2 PASSED for C. C2 worse than C every year. E2 close to C but worse overall (-9,182).
  The whole system still loses over 5 years (profit only in 2021-22 with C) -> the core entry is the problem (plan point 3).
- X1 (12 Dec) STEP exit LIVE: no lock at +0.8R; warnings tighten only in loss; +1R stop to entry; trail 1R from +1.5R, 0.7R from +2R, 0.5R from +3R.
  20 tick days: +25,477 vs old +8,415, losing days 8 vs 9, t 2.64, both halves better. [TICK 7 Sharekhan + 13 Zerodha]
- X2 0.7R trail gap from +1.5R: +25,304 (shadow, T07). Tighter (0.5R / 0.3R) cuts big winners (SWIGGY 9 Dec 5,550 vs 1,517). [TICK]
- X3 Stall (10 min) + danger warning, each alone = best: no stall +23,628 | no warning +25,099 | neither +20,120 | both required +24,706 |
  stall 5/15/20 min +23,489 / +24,715 / +24,078. KEEP AS IS (owner 13 Dec 00:45). [TICK 20 days]
- X4 Warning -> exit at once when below entry: +17,100 vs +25,477, 10 vs 8 losing days - REJECTED (kills recoveries: FSL, SUNTV, GODFRYPHLP, TATAELXSI). [TICK]
- X5 Exit at the +0.8R break (with or without a factor): -10,333; every factor/combination loses - REJECTED. Dips mostly recover. [TICK 13 days]
- X6 Sudden-drop helpers: sector breadth crashing >=20 pts in the minute -> 75.5% real (139) vs 69% [OLD]; volume >=1.5x -> 0/5 real, sellers ratio +0.2 -> 4/6
  [TICK, small samples] -> shadow only (R2S).

- **X13 (31 Dec, asked by Amit 09:27 'why no trades') - TRAP + RULE C TOGETHER CAN BLOCK BOTH SIDES [live logs]:** when Nifty moves > 0.2% by 09:20 the trap filter blocks every entry WITH the move, and rule C blocks most entries AGAINST it. No live trade on 21, 22, 29, 30 Dec (Nifty by 09:20: -0.41, -0.27, -0.27, +0.32%) and none by 09:27 on 31 Dec (-0.23%); live trades only on 23 + 24 Dec. (28 Dec: late login.) Corrects the PROGRESS note 'C skipped everything' for 21-22 Dec: the trap filter blocked the sells. Conflicts with the V1 goal of trading every day. Trap tests closed by Amit 18 Dec, BEFORE C was live (20 Dec): asked him whether to reopen as a shadow. NOT DECIDED.
- **X12f (2 Jan) - EXACT GRID NOW 13 DAYS (X12e + 31 Dec + 1 Jan) [TICK, exact, all Zerodha]:** C.T07 -1,871 | C2.T07 -2,063 | C.R2S -2,693 | C.STEP (live) -2,809, 4 losing days, 16 trades | C.OLD -2,836 | C2.STEP -3,001, 7 losing days, 27 trades | C.SIMPLE -5,181 | NOC.STEP -13,653, 12 losing days, 39 trades. RULE C vs no C +10,844, t 3.67, both halves better (4,127 / 6,717). T07 vs live +938, t 1.4; C2 vs live -192, t -0.1. No candidate passes; 13 of ~20 days. E2 = C on every day.
- **X12e (30 Dec) - EXACT GRID NOW 11 DAYS (X12d + 30 Dec) [TICK, exact, all Zerodha]:** C.T07 -2,205 | C2.T07 -2,397 | C.R2S -3,032 | C.STEP (live) -3,143, 4 losing days, 15 trades | C2.STEP -3,335, 7 losing days, 26 trades | NOC.STEP -12,921, 11 losing days of 11, 37 trades. RULE C vs no C +9,778, t 3.45, both halves better (3,720 / 6,058). C2 vs C: -192, t -0.1, first half -2,294, second +2,102 (one day, 30 Dec +2,291, closed the gap). T07 +938, t 1.4. No candidate passes. 30 Dec = a day that opened up (~80% up) and reversed to Nifty -0.68%: C and the trap filter together blocked all entries, C2 sold after the turn.
- **X12d (29 Dec) - EXACT GRID NOW 10 DAYS (X12c + 29 Dec) [TICK, exact, all Zerodha]:** C.T07 -2,205 | C.R2S -3,032 | C.STEP (live) -3,143, 4 losing days, 15 trades | C.FXNOW -3,387 | C2.STEP -5,626 | C.SIMPLE -5,515 | NOC.STEP -10,716, 10 losing days, 34 trades. RULE C vs no C +7,573, t 3.1, both halves better (3,720 / 3,853). T07 +938, t 1.4 (no pass). C2 -2,483 vs C. E2 = C. Still short of the 20-day bar. Live shadow program = evening replay on all 24 (first own-picks day).
- **X12c (27 Dec) - EXACT GRID ON 9 DAYS, replaces X12b [TICK, exact]:** chain rebuilt from 12 Nov (2 Dec and 11 Nov had no Zerodha login -> never in the live baseline). EXACT = 10, 14, 16, 17, 18, 21, 22, 23, 24 Dec: every day the live-rule app gave exactly the live picks and live net (10 Dec NOC.OLD -2,614, 14-18 NOC.STEP, 21-24 C.STEP); all 24 apps picked the live picks. Not exact: 12 Nov-9 Dec (picks differ), 11 Dec (partial day), Sharekhan days.
  Totals (9 days): C.T07 -2,205 (best, +938 vs live, t 1.4, both halves better) | C.R2S -3,032 | C.STEP (live) -3,143, 4 losing days | C.FXNOW -3,387 | C2.STEP -4,939 | C.SIMPLE -5,515 | NOC.STEP -10,107, 9 losing days.
  RULE C vs no C (same exits STEP): +6,964, t 2.84, better in both halves, losing days 9 -> 4 = passes the > 2 SE test on exact days (only 9 days / 32 vs 15 trades - still short of the 20-day bar). E2 = C on every day (never differed). C2 worse than C (-1,796).
  Exit rows: nothing passes (T07 t 1.4). Days 14-18 replay with today's rules; live then had no C.
- X12c split (27 Dec, owner 13:37): C2 adds 7 late trades on the 9 exact days = -1,796 (1 win SRF +498; PWL -1,046, ZYDUSLIFE -503, POONAWALLA -288, CRISIL -216, TATACOMM -204, PTCIL -37). 0.7R trail on the same trades = +938 (PATANJALI 409->717, ANURAS 656->1,286), never worse on any trade. Together no extra effect: C2.T07 = live -1,796 +938 = -858. NOC adds 17 trades = -6,964 (rule C's saving).
- **X12b (24 Dec evening) - EXACT GRID, replaces X12 [TICK, exact days only]:** each of the 24 combos = a separate app (own 09:20 picks, own trades), that morning's baseline rebuilt day by day like updateBaseline (chain from 3 Dec), feed previous close taken from that day's 09:20 record (not in the tick file). Check: live-rule app = live picks + trades + breadth_at_entry.
  EXACT days = 22, 23, 24 Dec only (Zerodha). NOT exact: 3-21 Dec (morning baseline needs 2 Dec / Nov days with no tick file), all Sharekhan days, all of Oct/Nov -> left out.
  Picks: all 24 apps chose the live picks (same picking rules; entry rules differ only after 09:20). C.STEP = live (0 / -837 / -463).
  3-day totals: C2.T07 -172 (best), C.T07 -670, C2.STEP -802, C.STEP (live) -1,300, NOC.STEP -4,137 (worst; rule C saved +2,837 on these days). 9-15 trades per combo.
  0z: nothing passes - 3 days / ~10 trades is far too few (need ~20 days / 100 trades). X8/X9 (C evidence) and X12 used inexact baselines: treat them as hints only.
- **X12 (23 Dec) - NOT EXACT, DO NOT DECIDE ON IT (owner 24 Dec 00:04: every input must be that day's live input): breadth liquid-list came from the 23 Dec baseline, not each day's. Exact rerun with rebuilt per-day baselines pending. [TICK] 32 days = 7 Sharekhan + 25 Zerodha incl. 21-23 Dec, full live replay, owner 16:21-17:18): ENTRY x EXIT GRID, 24 combinations.**
  Net (32 d):        STEP     OLD     T07  SIMPLE     R2S   FXNOW
             C      26,515  13,452  27,464  20,900  14,941     763
             NOC    12,610  -2,706  13,690   9,419    -916 -13,449
             C2     19,612   7,529  20,857  15,799   9,674  -5,964
             E2     25,017  11,954  25,966  22,334  13,443     158
  Best = C + 0.7R trail +27,464 vs live C + STEP +26,515: +949, t = 0.9, worse in the 1st half (-640), better in the 2nd -> FAILS 0z(1). Live pair (C + STEP) is in effect the best.
  Entry: C best in every exit column; C2 -6,903 vs C (t -2.7, worse), E2 -1,498, NOC -13,905. Exit: T07 ~ STEP; SIMPLE, R2S, OLD, FXNOW clearly worse with every entry.
  Losing days: C rows 12 of 32; NOC 17-20. CAVEAT: replays use today's sip-baseline.json (no daily baseline history), so 7 days differ a little from the 19-20 Dec runs (C 29-day was +30,162 then, +27,352 now).

## ENTRIES (frozen 0x - owner decides)
- N1 All-day / all-stock entry: -2,687 to -50,024 on tick days -> OFF until a proven "direction right now" (see M3). [TICK]
- N2 Re-entry blocked when Nifty AND breadth against: +1,290 on 10 re-entries (live since 3 Dec). [LIVE]
- N3b (14 Dec) Trap filter OFF for SELLS only [TICK 24 days]: +2,018 (t 0.57, noise), losing days 10->9; only 6 days changed (14 sells): +2,193 / +2,030 days vs -1,661 (4 Dec) / -582. Not proven. CLOSED by owner 18 Dec 11:29: trap filter stays as before.
- N3 Trap filter 0.2%: removing it lost Rs 35-70k per period over 5 years. [OLD]
- N4 Recorders: late-move spikes lose every day (-7.6 lakh, 23 days); pre-open imbalance picks lose (-58,722, 22 days). Not usable as entries. [LIVE]
- N5 Choppy-market definitions: no clear leader (differences < noise); Nifty 3 crosses kept as reference. [TICK 7 days]
- N6 Idea (30 Nov, untested): trade flat >60 min with no progress -> exit near break-even (INDGN). [TICK, 1 case]

## SYSTEM
- **S-KITE (1 Jan 2027) - ZERODHA API RULES [Zerodha forum / In The Money / Kite docs, read 1 Jan]:** one Kite app = one client ID (another ID gets "user is not enabled for the app"); several apps under one developer account; order-only Personal apps free, price data Rs 500 a month; since 1 Apr 2026 every API ORDER must come from a fixed registered internet address (prices from anywhere), spouse / dependent children / dependent parents may share it; market orders need a protection value; under 10 orders a second needs no exchange registration. Test site: sandbox.kite.trade (limit orders, no money). Sources: forum.kite.trade/t/15264, /t/15070, /t/14226; inthemoneybyzerodha.substack.com/p/sebi-algo-trading-changes-april-2026; kite.trade/docs/connect/v3/sandbox.
- S1 (13 Dec) Lovable = storage + messenger only (live prices, logins); engine, rules, paper trades = laptop. Free plan: 30 build credits/month, 20 Cloud credits/month.
- S2 Free Supabase = 500 MB database limit (then read-only); live_candles 1.86M rows would fill it -> keep only a few days of prices.

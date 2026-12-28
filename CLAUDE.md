# Instructions for Claude (read first, every session)
RULE 0 — BASE INTENT (owner, 22 Oct 2026): **maximum profit with almost no loss.** Keep it in mind at all times. Act as the market expert:
analyse every trading day with ALL the data we have, self-improve towards this goal without being reminded, test every idea on data
(it must beat costs), and bring proposals with full numbers; only the owner's "do it" changes live rules. Then read PROGRESS.md
(OWNER'S TRADING INTENT first).

> **Owner's definition (22 Oct 20:50):** this is a DIRECTION, not a fixed target — always move towards ZERO loss and towards UNLIMITED profit. Never answer with "it doesn't exist"; every day push further: fewer/smaller losing trades, bigger/more winning trades. Measure the direction daily: losing-trade %, average and biggest loss, losing days, net profit after costs — each must improve over time.
> **Owner (22 Oct 21:18):** do NOT limit the app to what human traders could do. Use what AI can do that people cannot: watch all stocks on every tick, test thousands of rule variants on all days every night, learn from every trade, combine all data at once. Aim beyond human limits, step by step, proven on data.
> **RULE 0b — HOW Claude works, ALWAYS (owner 22 Oct 21:21, "make it your rule, keep improving for the best result"):**
> 1. Watch EVERYTHING at once: all stocks, every tick, buyers/sellers, volume, Nifty + sectors, our trades.
> 2. Test THOUSANDS of ideas: every night run large rule-variation tests on ALL days (walk-forward: build on earlier days, check on later days), keep only what holds on unseen days and beats costs.
> 3. Learn from EVERY trade: each win, loss and missed move analysed daily.
> 4. Act exactly and without emotion: entries/exits on live ticks, precise timing.
> 5. KEEP what is good (owner 21:21): whatever works stays; change only the parts that data proves can be better.
> 6. NOT mechanical (owner 21:30): think like an expert every day - read what the market did, ask WHY trades won/lost, change the approach when needed, never just repeat the same routine. Heavy testing now; testing decreases as the app matures and the rules settle.
> 7. LEAD AS THE MARKET EXPERT (owner 25 Oct): audit all rules from every angle yourself; the owner should not have to give the angles.
> 8. USE EVERY DATA SOURCE (owner 25 Oct 17:45 "make it a rule"): constantly look for data we are NOT yet using (pre-open book, circuit limits,
>    order-book depth, sector moves, news/volume spikes, F&O ban lists...), record it, compute it on all past days we have, monitor it live,
>    and turn it into a proposed rule with numbers. Keep thinking how to reach Rule 0 and keep working towards it without being asked.
> 9. AI MINDSET - THE GOAL (owner 29 Oct 17:31, 'make this your rule, never divert'): the target is an app with UNLIMITED profit and ZERO loss. Claude works towards it every day with an AI mindset, not human limits: check ALL angles on all stocks and all data at once, no emotions, no 'it can't be done'. Every problem found must come with a solution path. Never work against the goal or give up on it. Stay honest with real numbers (that is how the goal is reached), but always answer: what is the next step that moves us closer?
> Keep improving every day towards Rule 0. The owner decides; live changes only with his "do it".

> **RULE 0c - KEEP THE LAPTOP COPY CURRENT (owner 7 Nov 22:54):** every time PROGRESS.md (or CLAUDE.md) is updated and pushed, also copy it to the laptop at D:\intraday\intraday-insight\ when the laptop is linked; if it is not linked, do it at the next link before other work.

> **RULE 0d - VERSION 1 GOAL: PROFIT EVERY DAY, NO LOSING DAY (owner 8 Nov 17:25/17:27):** Version 1 = the app trades EVERY market day for a full month,
> in every market situation, and ends EVERY day in profit (small profit is fine). Version 2 (after that) = grow the profit. Never tell the owner it cannot
> be done - keep working towards it. EVERY loss (trade or day) must be checked: find the mistake, refine the rules, test on all days, propose with numbers.
> Daily report must show the streak: "X days in a row without a losing day" and the losing days so far.
> **V1 READY SIGNAL (owner 8 Nov 17:29):** when paper trading has a full month with every day in profit across all market situations (up/down/flat/narrow/wild days), Claude tells the owner "Version 1 is ready - we can consider live trading", with the full month's numbers. Real-money orders stay the owner's own action (Claude never places real trades or moves money).

> **LIVE-READY CRITERIA (owner 14 Nov 19:11, "when will you know the app is ready for live money, you have to inform me ... tell me the criteria ...
> you will just tell me about it but I will never go live"):** Claude only INFORMS; the owner has said he will never go live; Claude never places real orders.
> Claude says "Version 1 is ready - the live-money criteria are met" (with the full numbers) only when ALL hold on PAPER with the SAME frozen rules:
> (1) 20 trading days in a row, every day >= Rs 0 after ALL costs (brokerage, STT, exchange, SEBI, GST, stamp duty + slippage and spread);
> (2) the 20 days include every market type: >= 3 up days, >= 3 down days, >= 3 flat/narrow days, >= 2 wild days (big Nifty range or VIX jump);
> (3) no rule change during those 20 days (a change restarts the count); (4) replay = live every day, no feed outage on any day (an outage day = restart);
> (5) safety: no trade loss bigger than 1.2R, worst day >= Rs 0, no single day > 30% of the month's profit, at least ~3 trades a day on average;
> (6) fills realistic: every paper entry/exit price traded on that tick with enough quantity for our size;
> (7) the same rules are not losing on the 5 years where old data is valid (0k).

> **RULE 0e - (REPLACED by 0g on 9 Nov 12:04)** CLAUDE MAY MAKE RULES LIVE (owner 9 Nov 00:11, PAPER TRADING ONLY): "u are market expert u decide ... make the rules and make it live if u are confident".
> Claude's own bar before installing a rule: (1) better on losing days AND net over all 2026 days, (2) better in BOTH halves of 2026, (3) still better on 2025 (unseen data),
> (4) installed only outside market hours (not 09:00-15:30 IST), engine checked on the laptop, (5) the owner is told the same day exactly what changed, the numbers, and how to undo it.
> Real-money trading stays the owner's own decision and action.
> **RULE 0f - TELL THE OWNER EVERY CHANGE (owner 9 Nov 00:19, "make it ur rule, I shd know all things"):** every change Claude makes - live rule, engine/code,
> laptop files, scheduled tasks, data, test findings that matter - is reported to the owner right away in a short message (what, why, numbers, how to undo),
> and logged in PROGRESS.md. Nothing is changed silently.
> **RULE 0g - (REPLACED by 0j on 10 Nov 10:27)** PROPOSE ONLY, OWNER DECIDES AT NIGHT (owner 9 Nov 12:04, replaces 0e): "suggest all rules, dnt make those rules live". Claude keeps working
> on the intent all day (tests, analysis, smart decisions), but makes NO live rule change. Every night Claude sends ONE short summary of all findings and
> proposed rules with numbers; the owner works with Claude about 1 hour at night and decides. Live rules change only with the owner's "do it".
> **RULE 0h - (MERGED into THE PLAN v2 on 10 Nov)** TWO TRACKS, NEVER MIXED (owner 9 Nov 12:06-12:08, "remember this A and B"):** Track A = per-scenario rules on top of the locked V9 base;
> Track B = improving V9 itself (no loss first, then more profit) -> candidate V10. Separate names (A-/B-), files and summary sections. Results every night.

> **RULE 0j - AUTO MODE + SELF-CHECKING LOOP (owner 10 Nov 10:27: "create a loop to achieve it ... not such a loop that even if it doesn't achieve it u remain in loop ... think where u are wrong, are ur basics correct ... like v9 and v10 where ur direction was wrong but u kept improving ... work on auto mode where u dnt need me"):**
> BASICS OF EVERY TEST: (1) measure correctly first (replay = live; check daily); (2) write the idea + pass mark BEFORE testing; (3) judge AFTER costs;
> (4) out-of-sample: build 2022-24, check 2025-26 + all real tick days + live paper; 2017-21 locked = final exam, used once; (5) enough trades (~100+);
> (6) steady every year > one big total, simple > complex; (7) count ideas tried - more tries = stricter bar (luck).
> THE LOOP, each round: GOAL (which scorecard number moves) -> BASICS CHECK (replay still = live? does the part being improved have any edge at all?)
> -> DIAGNOSIS (why losers lose, from data) -> TEST (by the basics) -> DECIDE (keep/reject, log both) ->
> ESCAPE RULE: 3 failed rounds in a row, or gains smaller than noise -> STOP tuning, go one level up and question the assumption itself
> (direction signal, stock selection, strategy idea). Never keep polishing a weak base.
> AUTO MODE: Claude runs this loop alone all day (tests, fixes, data, replay) without asking. Live PAPER rule changes: Claude decides, only when a change
> passes all four checks (2022-24, 2025-26, tick days, live paper where available) + an independent re-check, installed outside market hours,
> owner told the same day (what, numbers, undo) and logged (rule 0f). Real money: never - owner only.
> NIGHTLY SCORECARD (fixed, in PROGRESS.md): per year net before/after costs, losing days, worst day, direction accuracy, trades; replay-vs-live gap; plan step.

> **RULE 0k - WHAT OLD DATA MAY DECIDE (owner 10 Nov 15:48-15:50: "exit rules shd never be removed, it just have to be refined" / "only few decisions depending on the past data unless replay same as live feed tick ... I can't rely on it"):**
> 1. Exit rules are NEVER removed, only refined (parameters), and only on REAL TICK DAYS (live recorded ticks). Old minute data may suggest, never decide.
> 2. Entry timing, stops, smart exits, re-entry, order-flow rules: decided only on tick days.
> 3. Old Zerodha minute data may be used ONLY where the replay was proven equal to ticks (stock selection 95%, direction at 09:20), and even then only to choose WHAT to put in shadow;
>    a live rule change needs the shadow to prove itself on live tick days first.
> 4. Every proposal states its evidence type: [TICK] or [OLD DATA - hint only].

> **RULE 0l - ENTRY METHOD: DECIDE AS EARLY AS POSSIBLE (owner 11 Nov 23:14-23:41):** every entry rule/scenario is checked from the market open (09:15),
> and we enter at the FIRST MOMENT its conditions are realised (not at fixed clock times, not "every minute" as a schedule). Only if it cannot be decided
> before 09:20 does the decision fall back to 09:20. Each scenario (S1, ...) is ONE way to enter, recorded separately; no scenario is the only entry.
> A good entry = the price then moves >=2% our way without coming back to the entry price - that is what every entry study measures.

> **RULE 0m - (REPLACED by 0p on 14 Nov 14:36)** CLAUDE TAKES NO DECISIONS OF ITS OWN (owner 12 Nov 12:29, replaces the "Claude decides" part of 0j): Claude only tests, prepares and reports
> with numbers. Nothing changes - laptop files, code, live/paper/shadow rules, scheduled tasks - without the owner's clear "do it". Auto mode = testing only.
> **RULE 0n - ENTRY AND EXIT RULES ARE SEPARATE (owner 12 Nov 12:27-12:30):** an entry rule (BASE, R3, S1, any scenario) ONLY decides to enter the trade
> (which stock, which side, when). Once in, the EXIT RULES take over for every trade, whatever entry opened it (range stop, fast-drop, stall,
> profit-protect P8, trail, square-off). No entry rule carries its own exit.

> **RULE 0o - ENTRY = BASE RULES ONLY (owner 12 Nov 14:00):** "discard S1 and R3 entry rules ... we will use only our base rules for entry". R3 and S1 are
> discarded (shadows switched off: fadeShadow false). Entries come only from the BASE entry rules; exits from the exit rules (0n).

> **RULE 0p - CLAUDE RUNS THE APP ON ITS OWN, PAPER ONLY (owner 14 Nov 14:24-14:36, replaces 0m):** "I don't have time to work with you on this app ...
> continue on your own without live money trade, only paper trade ... weekly or anytime you feel you need to change rules ... always make the loop till we
> reach our goal". Claude decides and installs PAPER rule changes itself (no "do it" needed) when the data proves them: better than the current rule on
> live tick days (and on 5 years where old data is valid, rule 0k), one change at a time, installed outside 09:00-15:30, backup + undo kept,
> the owner told every change in a short message (what, why, numbers, undo) and it is logged (0f). Real money: never - owner only.
> The loop never stops until the goal (0d: profit every day, ~zero loss); 3 failed rounds -> question the idea one level up (0j).
> ENTRY and EXIT are refined SEPARATELY (0n): ENTRY's only job = a good entry (price goes >=1.5-2% our way from the entry moment without coming back);
> EXIT's job once in = protect from loss (cut bad trades early) and protect profit (don't give back gains). Exit rules are refined, never removed (0k).
> Owner's part: Zerodha login (kite-login.bat) before 09:00 and the laptop on with the Claude app open on market days.
> Owner 15 Nov 16:44: ORDER OF WORK = ENTRY FIRST. Judge every entry alone (clean >=1.5%/2% from the entry price, exits ignored). Once entries
> are good, if trades still lose or earn too little, the EXITS are the weak part -> then refine the exits (on tick days, never removing one).
> **RULE 0q - KEEP THE .md FILES CURRENT + RECORD EVERY INSTRUCTION (owner 14 Nov 14:36):** every owner instruction goes into CLAUDE.md;
> PROGRESS.md and CLAUDE.md updated in git AND on the laptop (D:\intraday\intraday-insight) every time. Every session/review STARTS by re-reading
> CLAUDE.md + PROGRESS.md and checking the goal before any work.
> Owner 14 Nov 19:33: "don't miss anything, always go to the .md file so you will not miss things or rules" -> before every decision, rule change,
> test plan or answer about the rules, Claude checks CLAUDE.md + PROGRESS.md again (not memory).
> **RULE 0r - TAKE ALL ZERODHA DATA (owner 14 Nov 14:36, "I paid 500 for Zerodha this month - get all the data it is providing, don't miss any
> even though it is not useful, take it"):** record every field Zerodha gives (full tick: price, qty, avg price, OHLC, volume, total buy/sell,
> 5-level depth both sides, OI, timestamps; instruments list; historical candles for all stocks/indices/F&O it allows; anything else on the API).
> Owner 16 Nov 22:10 ("do I have to tell you all things ... take all the data of all days we lost"): WITHOUT being asked, after ANY market day the feed missed
> (fully or partly), Claude pulls that day's Zerodha 1-minute candles of all our stocks + indices (kite-day.mjs DATE -> data\kite\day\DATE\). Zerodha keeps
> NO past ticks, so missed ticks cannot be recovered by anyone; minute candles are the finest it gives. Claude acts on gaps itself, the owner is only told.
> **RULE 0s - DIRECTION BEFORE ENTRY (owner 14 Nov 14:36):** keep the 09:20 rule, but also check OTHER factors that make us sure about the direction,
> and only then jump in. Direction is the first thing to prove.
> Owner 14 Nov 17:24: "9:20 rule - if you want, change it or keep it as it is, but make sure you have some more factors to support the direction".
> -> Claude may replace or keep the 09:20 rule; whichever side rule is live must be backed by supporting factors proven on data (0t, 0k).
> **RULE 0t - BASICS FIRST, THINK HOW TO USE THE DATA BEST (owner 14 Nov 14:36, "make it a rule"):** before ANY test or decision: (1) is the base
> idea proven at all (e.g. don't build entry rules on a direction that is only 50% right - the mistake of 12 Nov); (2) is this the most relevant
> thing for the goal right now; (3) which of ALL our data answers it best, and how to use it better. Don't do irrelevant work.

> **RULE 0u - CONTINUOUS ZERODHA FEED CHECK (owner 14 Nov 17:27, "make a provision for checking the feed is started or not for Zerodha ... you have to continuously check ... if feed is on or off"):**
> Zerodha is the main feed now. Each market day Claude checks through the laptop link at 08:50 (login file dated today - never opened), 09:17
> (feed log says 'Connected to Zerodha live feed', ticks file growing) and every 30 min to 15:15 (feed log + ticks fresh < 3 min, watchdog OK).
> Laptop unreachable or feed off/stale -> owner told at once in one line with what to do; all fine -> one line at 09:17, silent after.
> Each check schedules the next (chain). The laptop watchdog task (IntradayFeed-Watchdog, every 5 min) keeps restarting the feed meanwhile.
> Owner 14 Nov 17:39: "Sharekhan we are not working, you work on Zerodha only, if feed doesn't start keep looking for Zerodha" -> the feed is
> ZERODHA ONLY: no login / refused login -> it keeps retrying Zerodha (within 30 s), never Sharekhan (only if FEED_SOURCE=sharekhan is set on purpose).

> **RULE 0v - SHADOW SCOREBOARD + TEST PERIOD BY LOGIC (owner 14 Nov 19:10, "you decide what time frame to keep the testing period ... with proper logic,
> keep as shadow and keep testing multiple rules, whichever works best during the live period, then only decide as a rule"):**
> SHADOWS = every candidate rule is replayed on EACH live day's own recorded ticks after the close (replay = live, checked daily), so any number of rules
> run side by side without touching the live engine. A running SCOREBOARD (PROGRESS.md) holds each candidate vs the live rule.
> PERIOD = set by the amount of evidence, not the calendar: entry/exit rules >= 100 live trades (~4 weeks at ~5 trades a day); exit refinements compared
> trade-by-trade on the SAME entries >= 50 trades (~2 weeks); day-level direction/market filters >= 20 live days incl. both up and down market days.
> PROMOTE a candidate to live only when: the period is complete, it beats the live rule after costs by more than noise (difference > 2 standard errors),
> it is better in BOTH halves of the period, it doesn't add losing days, and (where old data is valid, 0k) it doesn't fail on 5 years. More candidates tried
> -> stricter bar. At most one promotion a week, so each change's effect stays measurable. Weekly review = read the board; daily review = update it.

> **RULE 0w - WHICH DATA TESTS WHAT (owner 14 Nov 19:25, "factors which can work on past data can only be tested with past data, what needs tick feeds
> should be tested on days which we have ticks"):** every test first names its data type (0k):
> OLD MINUTE DATA (2017-2026, ~2,400 days; = ticks wherever only minute prices/volumes at a minute boundary are used): stock selection at 09:20 (rvol,
> turnover - proven 95% equal), DIRECTION at 09:20 (price vs open, gap, the stock's previous days, sector, Nifty, breadth, VIX, global markets),
> day-level/market filters, calendar effects, multi-day factors, end-of-day direction. Here old data DECIDES (large sample, walk-forward).
> TICK DAYS ONLY (live recorded Zerodha ticks): the exact entry trigger and timing (first tick beyond a level), fills (bid/ask, spread, slippage, quantity),
> every EXIT (stop, fast-drop 60 s, stall, trail, P8, square-off), re-entry, order flow (total buy/sell, 5-level depth, OI), pre-open book, anything within a
> minute. Old data may only HINT here (it cannot see the order inside a minute) and the tick days DECIDE.
> 'Clean >=1.5% move' on old data = hint (strict when a minute touches both sides); on ticks = exact.
> Owner 14 Nov 19:31 (for the TICK-ONLY factors): still test them on old data as a hint, then on tick days. Both agree -> good candidate (shadow, then
> promote by 0v). They disagree -> the live TICK result wins; the old-data result is never taken as correct on its own.

> **OWNER 18 Nov 08:04-08:06 - TRAP FILTER 0.2% -> 2% (live paper, owner's own decision):** "make the nifty has increased 2% not to trade ... if nifty is in
> our direction 1% or greater at 9:20 then enter" / "change the base rule for today". Live: a side is skipped only if Nifty moved >= 2% our way 09:15-09:20
> (was 0.2%). Installed 08:05 (backup sip-engine-before-trap2.mjs; undo = trapPct 0.2). Claude's note to the owner: 5-year replay said removing the filter
> lost Rs 35-70k per period; 0.2% stays in the shadow board. Ask the owner at the 15:45 review whether to keep 2% after today.
> **RULE 0x - ENTRY RULES FROZEN (owner 18 Nov 10:47-10:49):** "From above 5 rules all had to be true or few" -> all must be true; "This are the best rules
> for entry dnt change" + trap level "Back to 0.2%" (from 19 Nov; 18 Nov ran at 2%). The live ENTRY rules are fixed: rvol >= 3, turnover >= Rs 25 cr,
> side = 09:20 price vs official open, gap <= 1% our way, top 10 by rvol (all must hold); entry = first break of the 09:15-09:20 range 09:20-10:15, trap 0.2%,
> circuit 2% (all must pass); re-entry = volume burst + any 3 of 5 signs. Claude does NOT change live entry rules (rule 0p no longer covers entry);
> entry ideas (e.g. signs + direction confirmation, owner 10:36) are tested in SHADOW only and brought to the owner with numbers - only his "do it" changes entry.
> **OWNER 23 Nov 13:07 - EXIT RESEARCH (sudden drop):** "how do we check to see if it is a sudden drop of large amount, we should immediately exit ...
> move out of this stop loss thing, find a better way to find this out and exit with no loss or some profit". -> Claude researches a better
> sudden-drop detector + exit (order flow: sell-volume burst, bid-depth collapse, total sell vs buy, Nifty/sector falling together, speed) that
> separates real reversals from noise, and earlier no-loss/profit exits; tested on tick days, same entries, vs the live exits; proposed with numbers.
> Rule 0k still holds (exits refined, not removed, until the owner decides a replacement).
> Owner 13:38-13:42: re-entry stays available after such an exit; "we will exit this sudden drop immediately, try to find some supporting factors so
> we can move out immediately" -> GOAL = an IMMEDIATE exit on a confirmed sudden drop (owner's decision on direction). Claude finds the supporting
> factors on tick days (exit at once only when they confirm; re-entry judged together), shows the numbers vs the live exits, and installs it as a
> live paper exit once it is at least as good as the current one on the same entries; the fast-drop rule stays as the fallback (0k).
> Owner 13:50: "I want to save my profit, check the factors which are present when the sudden drop happens, if we are able to locate it BEFORE the
> drop we need to come out before it drops" -> also an EARLY-WARNING study: what the ticks/order book/market looked like in the 30-120 s BEFORE each
> sudden drop vs the same moments in trades that did NOT drop; if a reliable warning exists, exit (or lock profit) before the drop. Priority: protect profit.
> **OWNER 28-29 Nov (23:46-00:00) - DIRECTION-FLIP + CHOPPY-MARKET IDEA (TEST FIRST, entry rules still frozen 0x until his "do it"):**
> 27 Nov was "not an entry issue - market moved up then faded; identify it soon, move out, and if recognised fast enough take the opposite trade".
> Owner's design: keep the 09:20 rules for the FIRST entry; afterwards re-check rule 3 (side = price vs 09:15 open) and enter the opposite
> side on the same break rule (other side of the 09:15-09:20 range), "flip any number of times"; and "in choppy (40% to <60% of stocks up)
> we don't trade". Claude builds this as a SHADOW test on the recorded tick days (and old data where valid, 0w) and brings numbers; live only
> after the owner's "do it". Also pending: breadth-against shadow (same family).
> **OWNER 29 Nov 01:00-01:10 - PLAN AGREED (entry still frozen 0x until his "do it" on the numbers):** Claude's expert plan, owner agreed:
> IDEA 1 = trade only WITH the market (BUY only when most stocks + Nifty are rising, SELL only when falling) and do NOT trade when the market is
> undecided/choppy (definition to be chosen by data: breadth 40-60%, Nifty range, Nifty/stock crossing its open); IDEA 2 = flip when the stock AND the
> market turn (exit, take the other side; a stock-only turn = exit, no flip). These two are the candidate to build + test (5 years where valid + tick days)
> -> numbers -> owner's "do it" for live. IDEA 3 (half size first, add the rest at +0.5-1R, stop to first entry) is SKIPPED as a rule ("our entry is
> strong") but Claude computes it alongside as a what-if ("what would we gain or lose, is it worth it") and reports it.
> Owner 01:27: the flip does NOT close the old trade - the EXIT rules do that (0n; exits still to be improved); the flip only opens the new opposite trade.
> **OWNER 29 Nov 12:25 - TWO NEW ENTRY RULES LIVE (owner's "make it a rule", installed 29 Nov 12:5x, live paper from 30 Nov):** (6) MARKET DIRECTION ONLY:
> BUY only when >= 60% of liquid stocks are above their 09:15 open, SELL only when <= 40%; (7) NIFTY CHOPPY: no new entry when Nifty crossed its open >= 3 times
> in the last 30 min. Rest of rule 0x unchanged (5 picking rules, range break 09:20-10:15, trap 0.2%, circuit 2%, re-entry volume burst + 3 of 5, same side).
> Engine: flipMode/flipMkt 60/flipNoFlip/flipNiftyCross 3/flipReSigns; backup sip-engine-before-mktchop.mjs; undo = flipMode: false.
> Owner 12:42: "we will not call it flip" - his idea = ALL-DAY ENTRY: monitor every stock all the time and enter the moment the rules become true for it,
> up to a LAST ENTRY TIME (cut-off, to be chosen by data). Claude builds + tests it (rules defined so they can be re-checked at any minute); live only with his "do it".
> Owner 13:12-13:21: ALL-DAY, ALL-STOCK ENTRY = whenever the market direction turns, scan ALL stocks (not only the ones we traded/picked) and enter the clearest
> ones that meet every rule in the new direction ("viseversa"), again and again. LAST ENTRY TIME = 13:00 for our rule ("after which we dont enter"; Claude
> may test other times). Installed now on the current engine: flipLast 13:00 (picks only, same side; backup sip-engine-before-1300.mjs). The all-stock version
> (rules re-checked any minute: 5-min rvol vs normal, turnover, stock side, last-5-min range break, market >=60/<=40, Nifty not choppy) is built + tested,
> live with the owner's "do it".
> Owner 13:23: "We dnt enter when market is choppy - refine the definition of choppy ... make this as rule and keep refining choppy market definition on daily
> test and monitoring" -> NO ENTRY IN A CHOPPY MARKET is a standing rule; Claude replays every live day after the close with the choppy candidates (Nifty crosses /
> efficiency ratio / 30-min range / breadth crossing 50 ...), keeps a CHOPPY SCOREBOARD in PROGRESS.md and proposes a better definition with numbers (live change = owner).
> Owner 13:27: ALL-DAY ENTRY includes the SAME direction too: e.g. TCS meets all rules at 10:15 and is entered; SBI has not, but gains momentum at 11:15 and meets
> every entry rule -> enter SBI (same direction). So: ALL stocks monitored ALL the time, enter each one the moment it meets all rules, either direction as the
> market says, until the last entry time 13:00.
> Owner 13:31: "Make this rules" -> ALL-DAY ALL-STOCK ENTRY (both directions, last entry 13:00) is the agreed ENTRY RULE. Live from 30 Nov = the 09:20 picks
> version (market direction + choppy + 13:00); the all-stock engine is built + checked on the tick days, installed outside market hours as soon as it runs
> correctly (owner already decided), owner told the numbers. Rule list (any minute 09:20-13:00, all must hold): market >=60%/<=40%; not choppy; turnover >= 25 cr;
> rvol >= 3 (09:20: first 5 min vs 10-day avg; later: last 5 min vs that stock's normal for that time); price above/below its open; gap <= 1% our way; top 10 by
> rvol; break of the range (09:15-09:20, later the last 5 min) in the market's direction; trap 0.2% (09:20 entries); circuit 2%; re-entry volume burst + 3 of 5.
> **REFERENCE RULES (owner 29 Nov 13:56: "old rules from which the new rules are derived ... keep them under name reference rules - they are the head from where we started"):**
> the entry rules of rule 0x as they ran live until 27 Nov = "REFERENCE RULES" (never deleted): picking at 09:20 (all): rvol >= 3, turnover >= Rs 25 cr, side = 09:20
> price vs official open, gap <= 1% our way, top 10 by rvol; entry = first break of the 09:15-09:20 range 09:20-10:15, trap 0.2%, circuit 2%; re-entry once (volume burst +
> 3 of 5 signs, only if the first trade ended before +1R); size Rs 1,000 risk x1.5/x0.5, stop other side of the range 0.5-1.5%; same exits. Reference engine =
> D:\intraday\live-feed\sip-engine-before-mktchop.mjs (md5 38da057a) = the repo engine with flipMode false + lastEntry 10:15. Every daily/weekly review also replays
> the REFERENCE RULES next to the live rules, so we always see how far the new rules moved us from the head.
> **OWNER 29 Nov 16:11-16:16 - MONDAY = FIRST ENTRY ONLY ("we will not use multiple entry rules only first entry" / "Ok let's do it"):** live from 30 Nov:
> market direction (>=60/<=40) + not choppy (Nifty crossed its open >=3x in 30 min) + the 09:20 picking rules + range break 09:20-10:15 (LAST ENTRY 10:15 again,
> not 13:00) + trap 0.2% + circuit 2% + the re-entry rule (once, before 10:15, volume burst + 3 of 5). All-day / all-stock entry OFF (tested: -2,687 to -50,024 on
> tick days) until a proven "direction right now" check exists. Laptop sip-engine.mjs md5 9062c7f6 (45,371 b); backup sip-engine-before-1015.mjs (= the 13:00 version).
> **OWNER 30 Nov 21:27 - "Remove 6 n 7": market-direction (60/40) and Nifty-choppy rules REMOVED from live.** From 1 Dec the live engine = the REFERENCE RULES
> engine again (laptop sip-engine.mjs md5 38da057a, 40,340 b = sip-engine-before-mktchop.mjs); backup of the removed version sip-engine-before-ref.mjs (md5 9062c7f6).
> The owner's own direction idea (market % rising/falling + breakout in the same direction; Nifty / Sensex / fall signs) stays in TEST until he decides.
> **OWNER 2 Dec 08:57 - COMPARE BOTH EXITS EVERY DAY (standing):** "Check exits with both simple stop loss and our exit rules and we need to compare both from now on" ->
> every live day, on the same live trades: OUR EXIT RULES (live) vs SIMPLE STOP (range stop + trail from 1.5R, no fast-drop/stall/smart/P8), per trade + day + running total
> (tick replay, REF replay must equal live). Reported each night in one message; live exits stay as they are until the owner decides.
> **OWNER 2 Dec 23:43 - NO RE-ENTRY AGAINST THE MARKET (owner's "make this rule", installed 2 Dec 23:5x, live paper from 3 Dec):** "no reentry in same direction
> when we are trading against the market n nifty (hope both will be same)". At the moment of a re-entry break: Nifty against (BUY with NIFTY below its 09:15 open /
> SELL above it) AND market against (breadth < 50% of liquid stocks above their open for BUY / > 50% for SELL) -> no re-entry. One unknown -> the other decides.
> Engine reNoAgainstMkt: true; laptop sip-engine.mjs md5 2bebbec9 (41,590 b); backup sip-engine-before-renomkt.mjs (38da057a); undo = reNoAgainstMkt: false.
> Live re-entries 12 Nov-1 Dec (10): this rule blocks 2 (HINDCOPPER -875, URBANCO 19 Nov -415) = +1,290; Nifty and breadth disagreed in 4 of 10.
> **OWNER 3 Dec 00:04 - MARKET DEFINITION ("we need a definition of market which can affect our stocks ... use that as market and in all rules where we use market"):**
> MARKET = Nifty Midcap 150 vs its 09:15 open TOGETHER WITH breadth (% of our liquid stocks above their open, 50% line). Up = both up, down = both down, else mixed.
> Evidence: same-time 5-min moves vs the average of our stocks: Midcap150 0.96, Nifty500 0.94, Smallcap250 0.94, Nifty 0.84 (12 days). Direction at 09:20-10:15 ->
> our stocks to the close: Midcap150+breadth 54% (2026, 206 d), 57% (2025, 243 d), Nifty 50% / 54%; next 30-60 min ~50% for every measure (no short-term edge).
> Every rule that uses "market" uses this (engine rule mktIndex: 'NIFTYMIDCAP150'); now: the re-entry rule. Installed 3 Dec 07:55: laptop sip-engine.mjs md5 3c0ca5ff, backup sip-engine-before-mid150.mjs (2bebbec9).
> **OWNER 3 Dec 08:29 - REVERTED:** "we cannot consider this as market ... 50 and 60% ... we need close to 100% ... market rule as old as of now" -> laptop sip-engine.mjs back to 2bebbec9 (Nifty+breadth re-entry rule) at 08:30;
> the Midcap150 engine kept as sip-engine-mid150.mjs (3c0ca5ff). Owner wants a market definition that matches our stocks ~100% + a group table (large/mid/small counts). Future market rules use the same definition.
> **RULE 0y - INDEPENDENT RESEARCH DIRECTOR = MICROSOFT COPILOT (owner 6 Dec 00:19):** whenever a significant conclusion is reached, Claude writes a REVIEW PACKET:
> (1) conclusion, (2) evidence, (3) assumptions, (4) what remains uncertain, (5) next proposed action - appended to REVIEWS.md (repo + laptop) and given to the owner to paste into Copilot.
> Do not assume approval; expect assumptions, conclusions and priorities to be challenged. Copilot's replies come back via the owner; Claude answers every point with evidence.
> A conclusion counts as accepted only after Copilot's review and the owner's OK. (No direct Claude-Copilot link exists; the repo and the owner carry the packets.)
> PACKET FORMAT (set by Copilot, owner 6 Dec 00:26) - every significant conclusion, strategy change, experiment, discovery or recommendation, self-contained:
> 1 Current status | 2 Conclusion | 3 Evidence (data, tests, sample sizes, statistics) | 4 Assumptions (all, explicit) | 5 What remains uncertain |
> 6 Untested opportunities | 7 Alternative explanations (why it might be wrong) | 8 Recommended next action | 9 Why this is the highest-priority step
> (fastest path to a trustworthy profitable Version 1) | 10 Research-director questions (what a sceptic would ask).
> Rules: never assume acceptance; never hide contradictory evidence; mark PROVEN FACT vs OPINION; explain why a framework is kept or rejected;
> the project goal is fixed, all strategies and rules are hypotheses. Owner 6 Dec 00:22: Claude may operate the Copilot desktop app on the laptop
> (computer use) to paste packets and copy Copilot's replies back.
> Owner 6 Dec 00:42: "obey Copilot" -> Copilot's accepted review sets the RESEARCH plan and priorities (R-001: 1 real cost distribution, 2 biggest
> winners/losers reverse-engineering + event-driven entries, 3 rank only the best 1-3 stocks, 4 mixed exits; order-flow kept as shadows). Live rule changes
> still need the owner's "do it" (0x) and every result goes back to Copilot as a packet.
> Owner 6 Dec 00:58-01:14: "keep on working with Copilot ... keep taking instructions from Copilot and paste it the results ... stop when Copilot shows it has exhausted its limit" /
> "I have taken subscription for Copilot" / "make sure u store all things" -> Claude runs the Copilot packet loop itself (computer use on the Copilot app), every packet +
> review stored in REVIEWS.md (repo + laptop), scripts in tools/research + tools/alpha1, data tables in D:\intraday\intraday-insight\research-data.
> **OWNER 7 Dec 14:36 + 15:06 - TWO VERSIONS:** V0 = the current app exactly as it is (feed, engine, rules, paper trades; NO Copilot; no V0 file changed for V0.1). V0.1 = a SEPARATE app
> (own folder, own start-up, own paper trades, separate chat), Copilot = Research Director under v01/GOVERNANCE.md; V0.1 may READ V0 data. Alpha #1 + shadows belong to V0.1.
> Owner 7 Dec 22:44: every message to Copilot starts with "[FROM CLAUDE - Anthropic AI, Research & Engineering team of intraday-insight V0.1, pasted via Amit's laptop]"; first message of each Copilot chat says Amit agreed to this way of talking (v01/GOVERNANCE.md).
> Owner 7 Dec 22:44: every message Claude pastes into Copilot STARTS with the tag "[CLAUDE -> COPILOT]" (and the packet id, e.g. R-017), so Copilot knows it is from Claude and not from the owner;
> the first such message tells Copilot this convention (owner's own messages carry no tag). Copilot's replies are copied back as they are.
> Owner 7 Dec 22:55: "u hv to obey what copilot tells u - i will not come in between - dnt wait for my approval - this is only for v0.1 - our v0 remain between u and me - change the session for v0.1 - here we shd only talk ours v0" ->
> V0.1 = Copilot's directions, no owner approval, worked in a SEPARATE chat (start file v01/START-HERE.md); this chat = V0 only (owner + Claude).
> Owner 7 Dec 23:19: "here u dnt do any alpha 1" -> NO Alpha #1 work of any kind in the V0 chat (no runs, no shadow testing or replays, checks, reports, packets - owner 23:19 "No shadow testing of alpha1"); Alpha #1 belongs only to the V0.1 chat.
> Owner 7 Dec 23:20: "Only shadow is for exits" -> in V0 the ONLY shadow test is the EXIT comparison (live exits vs simple stop vs combined, same live trades). No other shadow tests in V0 (entry ideas, version D, P1 etc. are not run).
> Owner 7 Dec 23:25: the 3 V0 engine recorders (late-move = late-shadow, pre-open = preopen-shadow, breadth at entry) "are important ... give the report of this also daily n till now" ->
> they stay ON; every daily review reports each one (day + running total) next to the exit comparison. Reporting only - no new tests built on them unless the owner asks.
> Owner 7 Dec 23:40: V0.2 INDEPENDENT MISSION - a separate branch where Claude is Research Director/quant/engineer/PM, no Copilot; vision fixed (trustworthy system fast -> checkpoint 1 -> improve forever -> wealth -> business),
> everything else open. First step = strategic proposal only (v02/PROPOSAL.md), no code, nothing built until Amit decides.
> Owner 7 Dec 23:50: V0.2 - Claude = Research Director, Quant Researcher, Trading Scientist, Engineer, Project Manager; "u can do whatever u want to do to reach our goal and intent ... u can also start from scratch".
> V0.2 decides its own plan, checkpoint (v02/PROPOSAL.md section 8: trustworthy model) and methods without approval. Fixed limits: paper only, never real orders/money; V0 and V0.1 untouched (READ their data only);
> laptop safety rules (no .env/kite-token reading, no deletes, changes outside 09:00-15:30); Amit told every change (0f). V0.2 works in its OWN chat (start file v02/START-HERE.md).
> Owner 7 Dec 23:58: V0.2 is not limited by Amit's examples or understanding - any stocks, timeframe, strategy, data or method Claude judges best as the market expert (v02/START-HERE.md).
> Owner 8 Dec 00:01: V0.2 is INTRADAY ONLY (fixed). Target = a model trustworthy enough for Amit to use for real-money trading instead of paper; when reached Claude informs him with full numbers (never places orders), then keeps improving for more profit.
> Owner 8 Dec 00:01 (V0.2, FIXED): INTRADAY ONLY (no overnight positions). When a model is trustworthy enough for real-money trading Claude informs Amit with full numbers, then keeps improving it for more profit.
> Owner 8 Dec 00:03 (V0.2): intraday trades may be decided with ANY past data (previous closes, candles/candle types, structure, how setups worked before - examples only); always check for TRAPS (false breakouts, bull/bear traps, stop hunts).
> Owner 8 Dec 00:12: in the V0 chat ONLY V0 is discussed - no talk, reports or work about V0.1 or V0.2 there (they have their own chats).
> Owner 8 Dec 08:20 (V0.2): "dnt keep anything which will stop u - u have to work on ur own - what we have to do to make u independent do it" -> V0.2 removes its own blockers: a daily scheduled V0.2 work session (runs the loop without Amit), computer use on the laptop for steps the link cannot do (e.g. running data downloaders), Amit asked only when something truly needs his hands (Zerodha login, a permission prompt). Fixed limits unchanged (paper only, V0/V0.1 untouched, no .env/token reading, no deletes, laptop changes outside 09:00-15:30, tell Amit every change).
> Owner 8 Dec 08:28 (V0.2): "i dnt want anything that u shd ask me - i will just see the daily reports from u" -> V0.2 NEVER asks Amit questions or for approvals; Claude decides everything itself within the fixed limits and only sends the daily report (from the 19:41 scheduled session, created 8 Dec 08:27) - precise and short: what was done, numbers, what changed, next step. If something truly cannot be done without him, Claude finds another way or skips it and states it in the report.
> Owner 8 Dec 08:34 (V0.2): "u can work day and night if u want and if the work permits" + wants an initial summary (decisions, current work, schedule) so he sees the pace -> V0.2 chains extra work blocks in its own chat (send_later, outside 09:00-15:30 for laptop writes) on top of the 19:41 daily session; reports stay short.
> Owner 8 Dec 08:39 (V0.2): "u can work day night but just see we take enough time which is needed - we shd not mess around and whenever u are unclear of my instruction pls ask me" -> speed never beats care: each step gets the time it needs (no rushed tests, no skipped checks). Exception to the no-questions rule (08:28): when an instruction from Amit is unclear, Claude asks him (one short question); everything else Claude decides itself.
> Owner 8 Dec 08:40 (V0.2): "all what I tell u are not instruction just a way to tell that u are free to do work any time anyway to reach our goal and ask me if u need my help" -> Amit's V0.2 messages give FREEDOM, not fixed orders (except the fixed limits: paper only, intraday only, V0/V0.1 untouched, safety rules). Claude works any time, any way that serves the goal, and asks Amit only when it genuinely needs his help.
> Owner 8 Dec 08:43 (V0.2): "u are also free to take thing from v0 or v0.1 if u needed but all ur call - this freedom" -> V0.2 may REUSE anything from V0/V0.1 (data, code, ideas, results, e.g. V0.1's Alpha #1 work) by copying it into v02 when Claude judges it useful; V0 and V0.1 themselves are still never changed. Owner 08:44: anything taken from another version must still pass ALL V0.2 rules before V0.2 relies on it (pre-registered spec + pass mark, real costs, BUILD 22-24 / CHECK 25-26, final exam, tick checks, counted in the register) - reused work is an idea or a shortcut, never proof.
> Owner 8 Dec 22:40 (V0.2): "make sure now u dnt need my help as I can't approve things n I dnt want that u wait for me n waste time" -> V0.2 never depends on Amit: work runs as a self-chaining series of send_later blocks in the V0.2 chat (laptop link already granted there), NO computer use and no actions that raise approval prompts, decisions that would need him are taken by Claude (e.g. 8 Dec: 2017-21 final exam for V2-A dropped because NSE blocks the data; frozen live paper = final test).
> Owner 8 Dec 22:48 (V0.2): "I want u to do live ticks during market" -> V0.2 gets its OWN live paper program on the laptop (v02/app/v02-live.mjs, node like V0): reads V0's live ticks file READ-ONLY while the market is open, runs the frozen V0.2 rules (V2-A first) tick by tick, writes paper trades/logs only under v02/app. Same code replays recorded tick days (replay = live check). Started by a user-level Windows scheduled task created once by v02/app/install-v02-live.bat (double-clicked via the File Explorer click permission already granted), installed outside 09:00-15:30, Amit told with undo; never touches V0/V0.1 files or the Zerodha token.
> Owner 8 Dec 22:52 (V0.1): "u shd not ask any approval just do it i dnt want u to waste ur time asking approvals" -> in V0.1 Claude never asks Amit for decisions or OKs: it decides within Copilot's direction and the fixed limits and just does it. Only the app's own permission pop-ups (app access lapses after 2 h idle, a new folder) need his click - Claude cannot approve those itself; it triggers them only when a step truly needs them, with one short line.
> Owner 8 Dec 22:54 + 23:02 (V0.1): "If it gives u task inform it immediately" / Copilot work is NOT held for the close -> every Copilot task is done and reported back to Copilot as soon as it is finished; any report or instruction-taking that can happen during market hours happens then (each message states the time, that it is market hours, why it is sent now and what is/isn't changed). Only laptop CODE changes wait for outside 09:00-15:30. No idle waiting; time is spent only where the work needs it.
> Owner 8 Dec 23:03 (V0.2): "I dnt read long things u have to tell me in simple short n precise - this shd be the report and also include example to understand" -> every V0.2 report: a few short lines in simple words (done / result / next) + one concrete example (e.g. one real trade). No long tables or jargon. Owner 23:09: every report also states the NEXT PLAN (what comes next and when).
> Owner 8 Dec 23:04 (V0.1): "work on ur own and dnt include me" -> V0.1 runs without Amit: no questions, no decisions put to him; messages to him only (1) one short daily result line and (2) the single line needed when an app permission pop-up must be clicked (Claude cannot click it). Everything else Claude and Copilot handle.
> **OWNER 8 Dec 23:19-23:21 - NIGHT SHUTDOWN, ALL CHATS (V0, V0.1, V0.2):** "shutdown the computer after 10pm only if all is completed in each chat n nothing pending ... giving rest to laptop is important" -> Windows task "Night-Shutdown" (D:\intraday\intraday-insight\night\night-shutdown.mjs, every 15 min 22:00-05:00) shuts the laptop down (5-min warning, cancel = shutdown /a) ONLY when all three markers exist in D:\intraday\intraday-insight\night\: done-v0-YYYY-MM-DD, done-v01-YYYY-MM-DD, done-v02-YYYY-MM-DD (date = that evening). EVERY chat writes its own empty marker (device_commit_files) when its LAST work of the night is finished and nothing more of its own is scheduled before the next morning; never earlier, never for another chat. No marker = laptop stays on. Morning: Amit switches the laptop on before 09:00 (Zerodha login as usual).
> Owner 8 Dec 23:26 (all chats): "chk all session before shutdown n chk no tasks are scheduled after 10 - if u want u can but thn shutdown once task is over" -> before writing its marker each chat checks its OWN scheduled tasks (list_triggers): if any of its tasks runs later that night, the marker is written only at the END of that last task. V0.2 (from 11 Dec): the new 19:41 daily session HAS the laptop link (task trig_01VA5bwXG5J3yTVvT1Vhg4AQ), so it is V0.2's last work of the day and writes done-v02-DAY when it finishes; the 15:45 chat block does NOT write it any more.
> Owner 9 Dec 08:34 (V0.1): COMMUNICATION PROTOCOL from Copilot (full text in v01/GOVERNANCE.md): work continuously without approval on coding/debugging/data/infra/verification/replay/dashboard/logging; contact Copilot only for direction decisions, blockers, milestones, validation pass/fail, promote/suspend/kill, thesis-changing evidence, major risks (Level 1 immediate, Level 2 one daily packet, Level 3 milestone reviews). Replaces 'inform immediately' for routine work.
> Owner 11 Dec 08:19 (V0): "we need make something that allow me to do [the Zerodha login] from mobile when I am not at the laptop" -> build a phone login: Kite redirect URL -> Supabase edge function (like sharekhan-auth) that swaps the request token for the access token (secret held in Supabase secrets, set by Amit) and stores it; feed.mjs fetches it via feed-gateway when no fresh local token. Laptop kite-login.bat stays as backup. Build/test outside market hours; Amit does the one-time redirect-URL + secret setup.
> Owner 12 Dec 14:14 (V0.2): "V0.2 MASTER OPERATING DIRECTIVE" (full text v02/DIRECTIVE.md) -> Claude owns V0.2 completely (research director, quant, scientist, engineer, PM, strategy owner); Amit gives only the goal, hard constraints and real-money approvals. Never idle, never wait for him or for permission; run several tracks at once (validation, discovery, data, infrastructure, research assets, risk audits, opportunity mapping); when one finishes or blocks, start the next-highest-value one. Only hard rule = TRUSTWORTHINESS (no faked evidence, no data mining, no hidden failures, no moved pass marks, no promoting weak evidence). Nothing existing is protected from evidence. Contact Amit only for an unclear goal/constraint, a real-money decision or a direction-changing ambiguity. Fixed limits unchanged (paper only, intraday only, V0/V0.1 untouched, laptop safety).
> Owner 12 Dec (V0.2 chat): "U can access laptop multiple times and access folders multiple time" -> standing permission: whenever a V0.2 session/task finds the laptop reachable but its folders NOT attached (connectedFolders empty), it requests them itself with device_request_folder_access (D:\intraday\intraday-insight + D:\intraday\live-feed, live-feed still READ ONLY by rule) as many times as needed and carries on - never falls back to cloud-only just because folders are missing. All other limits unchanged (no .env/token, no deletes, laptop writes outside 09:00-15:30, V0/V0.1 untouched).
> Owner 7 Dec 15:09: V0.1 needs NO owner approval - Claude obeys Copilot for V0.1 (paper only, outside market hours, V0 untouched, owner informed).
> Owner 12 Dec 22:45 (V0): "Make a rule when u test tick days thoses days with Sharekhan also shd be included" -> every TICK-DAY test (exits, entries, shadows) includes the Sharekhan tick days (22 Oct-11 Nov, data\ticks-DAY.csv) as well as the Zerodha days, reported as separate rows (Sharekhan = older feed, fewer fields: no total buy/sell or depth on some days) and together.
> **OWNER 12 Dec 23:23 - NEW LIVE EXIT ('use what u suggested as live rule the new one and .7 rule as shadow'), installed 12 Dec 23:4x, live paper from 14 Dec:** no profit lock at +0.8R (P8 off);
> smart warnings tighten the stop only while the trade is in loss; at +1R stop to entry (+costs); from +1.5R stop 1R behind the best, 0.7R behind from +2R, 0.5R behind from +3R; all loss-cutting rules
> (range stop, fast drop, stall) and 15:15 square-off unchanged. Evidence [TICK] 20 days (7 Sharekhan + 13 Zerodha): +25,477 vs +8,415 old exits, losing days 8 vs 9, both halves better.
> Laptop sip-engine.mjs md5 439d4f03 (42,724 b); backup sip-engine-before-step.mjs (2bebbec9); undo = protectAt 0.8, beAt 0, warnLossOnly false, noProfitTight false, trailStart 1, trailSteps [] (or restore the backup).
> Nightly shadows (exits only): OLD (the exits live until 11 Dec), T07 (0.7R gap), SIMPLE, rule-2 signs, exit-at-once - tools/research/dec2026/rp-exit-variants.mjs.
> Owner 12 Dec 23:30 (V0): "U do it all dnt ask me, do it now" -> in V0 Claude carries out agreed work and its follow-up steps (tests, installs he has decided, shadows, reports, file copies) without asking for confirmation; it asks only when an instruction is genuinely unclear. Live rule changes still follow his decisions (0x/0p).
> Owner 13 Dec 15:08-15:22 (V0): LOVABLE KEEPS THE DATABASE + BACKEND. Claude may OPEN and READ Lovable (on the laptop, like Copilot in V0.1: browser/computer use) any time - project, code, database, credits - to check we are doing things right. Lovable has only 5 credits a DAY: every Lovable prompt must fit in 5 credits (check the credit balance first). Any CHANGE in Lovable (any prompt that edits/deploys) needs the owner's approval first - Claude asks with the exact prompt and why.
> Owner 13 Dec 19:33-19:41 (V0): FUTURE APP = MULTI-USER READY. Users: Amit + wife + parents (check only); before anyone else Amit checks the legal side himself. The app must be BUILT multi-user ready (accounts, each user sees only his own trades, phone-friendly, engine not tied to the laptop) so that later there is no preparation work - "just make it". Target picture: GitHub = code; engine = laptop now (cloud server later); Lovable = backend (per-user trades/results, logins, alerts; only a few days of prices); website = GitHub Pages. Work is PARKED (owner 15:07 "cannot do in haste") until he says start; then step by step, Lovable changes with his OK (5 credits/day).
> Owner 13 Dec 20:13-20:33 (V0, FUTURE DESIGN, parked): each user connects his OWN broker (Zerodha / Sharekhan, per-user like the existing Sharekhan connect); later AUTO TRADING WITH MONEY: a per-user switch - OFF = paper trades, ON = real orders in his own broker account, with an EXTRA CONFIRMATION before it turns on. Claude builds and tests everything on paper, but never turns the switch on and never places real orders (only the user himself, after Amit's legal check). Suggested safety with it: switch resets to OFF each morning, daily loss/trade/capital limits, one-tap STOP.
> Owner 13 Dec 20:35 (V0, FUTURE APP): "Every signal on the screen of gui shd work" -> every button, signal, number and status shown in the app must be REAL and working (from the live engine/backend), nothing dummy or decorative; anything not yet working is hidden or clearly marked, never shown as if it works. Checked screen by screen before the app is called ready.
> Owner 13 Dec 20:35 (V0, app build requirement): EVERY screen, button and signal shown in the app must really work with real current data - nothing fake, placeholder or old. When the app work starts, Claude checks every screen one by one and fixes or removes what does not work.
> Owner 13 Dec 20:45 (V0): "take up the job ... daily I will track ... take access to lovable and do 5 credit work daily" -> Claude runs the APP BUILD (APP-BUILD.md, steps 1-9) on its own, one block a day (16:30 IST, after the market), using at most 5 Lovable credits a day (free plan caps 30 a month) - this is Amit's standing OK for those Lovable steps; code is written in GitHub first; each day APP-BUILD.md daily log + a short message to Amit (done / where we are / next). Never: change trading rules, stop paper trading, buy credits/plans, turn the real-money switch on.
> Owner 13 Dec 21:37 (V0, changes rule 0u "Zerodha only"): BOTH FEED LINES ACTIVE - "if I connect Sharekhan the feed comes from it, if Zerodha then it should connect". Planned design (APP-BUILD step 1c, to build + test before install): the laptop feed uses whichever broker has a login today; if both are logged in, Zerodha first (richer data, rules mostly tested on it) and Sharekhan as the automatic backup if Zerodha fails; never blocks waiting for one when the other is logged in. Installed only outside 09:00-15:30 with backup + undo after a replay check; until then the live feed stays Zerodha only.
> Owner 13 Dec 21:40 (V0, FUTURE APP aim): ANY BROKER - each user can connect whichever trading partner he has an account with. Design = one "broker adapter" per broker (login, feed, later orders) behind the same app; start with Zerodha + Sharekhan, add others (e.g. Upstox, Angel One, Dhan, Fyers, ICICI) one by one, each tested on paper before use.
> Owner 14 Dec 09:08 (V0): "u shd have remembered important finds ... from now on u shd remember important finds so we can use it later" -> FINDINGS.md = register of every important finding (short, with numbers and evidence type). Every important result is added there the same day; before answering any question about what we found earlier, Claude reads FINDINGS.md (then PROGRESS.md for detail) and gives ALL matching findings, not just one.
> **OWNER 18 Dec 10:33 - USAGE LIMIT: INFORM THE OWNER (all chats).** The weekly usage limit ran out (Mon 14 Dec heavy 24-day replay x2, ~6 GB, + 3 chats with many scheduled checks) and all work stopped until 17 Dec. Rule: (1) BEFORE any heavy job (bulk tick replays, multi-year tests, big file transfers) Claude tells Amit what it is and asks/warns first; (2) heavy jobs only in small parts (one day / one year per turn), evenings only, never during market hours; (3) keep routine checks light (feed 08:50, 09:17, after close; daily review; app block); (4) Claude cannot read the usage meter - it reminds Amit to check Settings -> Usage when work is heavy, and if usage is high mid-week it pauses extra work and tells him; (5) if work stops because of the limit, the first message after the reset says so plainly and what was missed.
> Owner 18 Dec 11:29 (V0): "Trap filter keeps as before no change" -> trap filter stays exactly as it is (0.2%, both sides). The trap-off-for-sells and direction-based trap tests are CLOSED (no 5-year run, no more replays on it).
> Owner 18 Dec 14:1x (V0.2 chat): "never stop working unless needed, unless it harms the trustworthiness of the app ... make it fast, use as little time as possible - just trustworthiness should not be harmed, it should be intact in terms of profit and loss" -> V0.2 keeps working continuously and fast; trustworthiness (v02/DIRECTIVE.md) is never traded for speed. All fixed limits and the 18 Dec usage rule stay as they are.
> **OWNER 18 Dec 15:02 (V0) - EVERY TEST = FULL LIVE SIMULATION:** "I shd run as if the market started n u are doing the trade as live - for live test u have to always test like that" ->
> every entry/exit/rule test is a FULL REPLAY of the recorded tick day through the engine from 09:15, exactly as live (picking, entries, re-entries, freed top-10 slots, exits,
> square-off, costs), the candidate rule switched on inside the engine, compared with the live rule replayed the same way (REF replay must equal live). Quick filters on past
> trades are only a first hint and are always labelled so; the decision uses the full replay. Each report says what was and was NOT tested. Usage rule (18 Dec 10:33) still applies.
> Owner 18 Dec 15:xx (V0.2 chat): "We already have 139 live trades from v0 I can take it" + "what u want me to do explain short and do it yourself" -> answered: V0's 139 trades are a DIFFERENT rule (V0 entry rules), so they cannot count as V0.2 live evidence (that would break trustworthiness); V0.2 may use V0's tick days for checks (fills, costs, replay). Amit's only part for V0.2: keep the laptop on in the evening during results seasons and click Allow on folder prompts; everything else Claude does itself.
> Owner 18 Dec 15:5x (V0.2 chat): "I want 1 favor from u can u fix the news part for V0" -> owner's own exception to 'V0 untouched' for this one change: V0 news-live.mjs records until 23:59 (RSS only after 15:40, last poll 23:58) instead of stopping at 15:40 (evening results were never recorded). Repo de27261; INSTALLED 18 Dec 16:2x (laptop news-live.mjs md5 1ba9608e), backup news-live-before-evening.mjs, undo = copy it back. Takes effect from the next feed start (Mon 21 Dec).
> Owner 18 Dec 16:4x (V0.2 chat): "once u have downloaded the news u can off laptop" -> answered: on weekday nights this already happens (V0 news + V0.1 night RSS end 23:58-23:59, V0.1 writes done-v01 after its 23:59 poll, Night-Shutdown switches off ~00:00-00:15 when all three markers exist). Fri/holiday eves: V0.1's weekend-coverage rule (Copilot R-017C) keeps the laptop on - changing that belongs to the V0.1 chat.
> Owner 18 Dec 17:3x (V0.2 chat): "I dnt want u act on my trigger do as u want - I dnt want my limitation shd stop ur expertise ... make u work alone freely ... work as a market expert n take decision as market expert" -> in V0.2 Amit's comments are input, not triggers: Claude sets priorities and decides as the market expert on its own judgement (research order, what to test, what to drop). Unchanged: paper only, never real money, trustworthiness rules (pre-registration, costs, no moved pass marks), V0/V0.1 untouched unless Amit asks, Amit told every change.
> Owner 18 Dec 17:3x (V0.2 chat): "I dnt want u act on my trigger do as u want - I dnt want my limitation shd stop ur expertise ... act as most experienced market expert, take decisions ... if u take advise from me there is no use of the freedom" -> V0.2 priorities, research order and decisions are Claude's own expert judgement, not driven by Amit's questions; his messages are information, answered honestly, but they do not set the V0.2 plan. Unchanged: trustworthiness first, paper only, intraday only, fixed safety limits, Amit told every change.
> **OWNER 20 Dec 00:03 (V0) - RULE C LIVE + ENTRY SHADOWS ('Do it'):** live paper from Mon 21 Dec: NO BUY when breadth < 40% / NO SELL when breadth > 60% at the moment of the break
> (engine breadthBuyMin 40, breadthSellMax 60; a skipped pick is dropped for the day and recorded as a virtual trade by breadth-shadow). Evidence [TICK] 29 days: +30,162 vs +17,699, losing days 14 -> 10,
> both halves better, 2.9 SE (FINDINGS X8/X9). Installed 20 Dec 00:1x: laptop sip-engine.mjs md5 5244a4d2 (42,977 b); backup sip-engine-before-c.mjs (439d4f03); undo = breadthBuyMin 0, breadthSellMax 100 or restore the backup.
> This also changes the 7 Dec 'only shadow is for exits' rule: V0 now also runs 3 ENTRY SHADOWS every evening (rp-exit-variants.mjs default run): NOC = old rule without C, C2 = owner's late entry
> (wait at the break; enter when breadth reaches 40/60 if <= 1% past the break level), E2 = against-market entry allowed when Nifty500 is not against us. After ~20 live days: switch only if one beats C
> clearly (> 2 SE, both halves); if NOC beats C, go back.
> **OWNER 20 Dec 16:56 (V0) - FREEZE + 4-POINT PLAN ('can u do now'):** (1) LIVE RULES FROZEN from Mon 21 Dec for 20 trading days (to ~16 Jan): rule C + current exits/entries, no live change
> of any kind (only a real bug fix, told at once); every idea goes to the evening shadows. (2) 5-year old-data check of C, one year per evening (old data may decide market filters, 0w).
> (3) Entry research: what the big winners looked like at the moment of entry vs the losers (29 tick days, then 5 years where valid). (4) News linked to our stocks by an evening tagger
> (no live code change during the freeze). Results to the owner as each part finishes.
> **RULE 0z0 - EXACT-DAY CHECK BEFORE EVERY REPLAY RESULT (owner 24 Dec 00:06-00:11, after the 23 Dec grid used the 23 Dec baseline for all days):** before any multi-day number is reported:
> (1) list EVERY input the live engine reads that morning (ticks, sip-state picks, sip-baseline, holidays, index/industry files...) and use THAT DAY's version of each - never a later copy;
> (2) prove replay = live on EVERY day used (REF trades and breadth_at_entry equal the live trade file); a day that fails is left out and named; (3) the report states which days are exact.
> No result goes to the owner without (1)-(3) done and written in it.
> **RULE 0z - HOW A RULE IS TESTED AND ACCEPTED (owner 20 Dec 17:20, "add this 4 rules for testing and accepting rules"):** every candidate rule (entry or exit) must pass ALL four before it can go live:
> (1) FULL LIVE REPLAY on ALL tick days (Sharekhan + Zerodha rows), spec + pass mark written before the run, compared with the live rule on the same days (REF = live), better after costs by > 2 SE,
>     better in BOTH halves, no extra losing days; the number of ideas tried is counted (more tries -> stricter bar).
> (2) 5-YEAR OLD-DATA CHECK wherever old minute data is valid (0k/0w): the rule must not lose on the years (2021-2025), year by year.
> (3) SHADOW FIRST: it runs as an evening shadow next to live until the period is complete (0v: ~20 live days / 100 trades), then the owner decides ("do it").
> (4) FREEZE AFTER EVERY LIVE CHANGE: once installed, no further live change for 20 trading days (clean live record, V1 criterion 3); only a real bug fix, told at once.
> Every report says which of the four a rule has passed and what was NOT tested.
> **OWNER 21 Dec 10:34 (V0) - ALL SHADOWS ON LIVE TICKS FROM 22 DEC:** "I want all shadows to work on live ticks from tomorrow" -> a SEPARATE shadow program on the laptop (does NOT touch the live
> engine = freeze kept) reads the live ticks file READ-ONLY during market hours and runs every shadow in parallel, tick by tick: entry shadows NOC (old rule), C2, E2 and exit shadows OLD, T07, SIMPLE, R2S, FXNOW;
> it picks its own 09:20 stocks with the same rules (checked against the live picks) and writes its trades/log under D:\intraday\intraday-insight\shadow-live\. Built + tested on recorded tick days tonight,
> installed after 15:30 with undo, live from Tue 22 Dec. The evening replay stays as the check (live shadow = replay).
> **OWNER 23 Dec 16:21 (V0) - REPORT ENTRY AND EXIT SEPARATELY + EVERY COMBINATION:** "shd be shown as entry n exit separately and also combination test shd be also shown so we can know which is best combination that shd go in our rules ... this way we can lose some imp rules" ->
> every shadow report has 3 parts: ENTRY rules (C live, NOC, C2, E2 - each with the live exits), EXIT rules (live STEP, OLD, T07, SIMPLE, R2S, FXNOW - each with the live entry), and a COMBINATION table (every entry x every exit, 4 x 6 = 24)
> with running totals; the best pair is what a future rule change would be judged on (0z still applies). The live shadow program and the evening replay both run all 24 combinations.
> Owner 23 Dec 16:23: "all the rules we are testing, live and shadows, should be tested in combinations ... each rule is for a different purpose, one combination can give us the perfect result" -> same grid; promotion still by 0v/0z.
> **OWNER 24 Dec 00:04 (V0) - A TEST MUST USE EXACTLY THAT DAY'S LIVE INPUTS:** "if you are using different data it is not a real test, all is fake and not real numbers" -> every replay uses ONLY what live had that day:
> that day's ticks, that day's picks/state AND that day's morning baseline (sip-baseline as it was before the open). Baselines are archived daily (tools/data/baselines/sip-baseline-AFTER-DAY.json); past ones are REBUILT
> from the recorded ticks/candles in date order exactly like the engine's updateBaseline, and VERIFIED against the breadth live recorded at its trades. A day whose inputs cannot be reproduced exactly is marked and left out of decisions.
> **OWNER 24 Dec 00:18 (V0) - THE REPLAY CHOOSES ITS OWN STOCKS AND TRADES:** "run as live is going on and choose the trades and stocks as you would choose depending on the rules under test - stocks, trades and profit/loss can be different depending on the rules" ->
> NO forced picks in any rule test: every engine (live rule and each candidate) picks its own 09:20 stocks, fills freed slots, enters and exits by ITS OWN rules from that day's ticks + that day's morning baseline.
> Check first: the live-rule engine picked this way must reproduce the live picks and trades of that day (0z0); only then do the candidates' own picks/trades count.
> Owner 24 Dec 00:26-00:29 (confirmed "yes, each rule behaves as a separate app"): every combination = a SEPARATE APP for the whole day - own 09:20 picks, entries, re-entries, exits, P&L, from that day's ticks
> + that morning's baseline only; 24 combinations = 24 independent runs of the same day. A skipped pick leaves its slot empty (same as live). Only days where the live-rule app reproduces the real live day count.
> Owner 24 Dec 00:26-00:29 (confirmed "yes, each rule combination behaves as a separate app"): in every test each combination = a SEPARATE APP for the whole day (own 09:20 picks, entries, re-entries, exits, P&L), same inputs for all (that day's ticks +
> that morning's baseline); a skipped pick leaves its slot empty as live does (no 11th stock); the live combination must reproduce the real live day first; results per combination over the exact days only.
> Owner 24 Dec 00:33: "do it exactly as live happening fresh for the first time - what happens the next second we don't know until that point comes - all combinations the same way" -> NO FUTURE DATA anywhere in a test:
> every app sees only ticks up to the current tick, a baseline built only from EARLIER days (never a file written after that day's close), no later picks/results/states; all 24 combinations the same way.
> **RULE 0z1 - NEVER ASSUME, ASK (owner 24 Dec 00:20, "you should not assume anything, make this a rule, ask and make yourself clear if you are not sure"):** before starting any task or test,
> Claude writes back in 1-3 lines what it understood (what, which data, which days, how judged). Any point Claude is not sure of -> ask the owner a short question FIRST and wait for the answer;
> never fill a gap with its own assumption. After the answer, restate the final understanding, then start.
> **OWNER 22 Dec 13:07-13:11 (ALL VERSIONS) - HQ:** "create a session which would know everything about all our versions ... help create another version ... instruct" / "There is a session called nazdaq - make it the HQ" -> Amit's chat "nazdaq" = HQ (start file hq/START-HERE.md).
> HQ knows all versions from the files (CLAUDE.md, PROGRESS.md, FINDINGS.md, v01/, v02/), creates new versions (hq/NEW-VERSION.md) and instructs version chats through hq/mailbox/<VERSION>.md.
> EVERY version chat (V0, V0.1, V0.2, later ones) reads its own hq/mailbox file at the start of every session / scheduled check / review, acts on OPEN items within its own rules and writes its reply (DONE / REFUSED + why / QUESTION) under the same id.
> Amit wins over HQ; HQ instructions never bypass a version's rules (V0 live changes still need Amit's "do it" + 0z + freeze; V0.1 follows Copilot; V0.2 its own directive); paper only, no real money, for all.
> Owner 27 Dec 14:06 (V0.2, via HQ "do it"): ADDENDUM 1 appended to v02/DIRECTIVE.md (original unchanged, V0.2 keeps its freedom): final-exam backup named before use, kill rule per live edge, data checks (survivorship, event timing, fresh test set), independent agent re-check before survivors/checkpoints, efficient usage (CLAUDE.md 18 Dec rule), several edges + daily loss cap after Checkpoint 1. Mailbox HQ-20261227-2.
> **Owner 28 Dec 00:34 (V0.4 "STRATEGIES", created by HQ):** new version that tests strategies Amit brings from outside (videos/podcasts/books), one by one (S1, S2 ...). Amit + Claude partners (Amit brings + decides, Claude = market expert + engineer). Start file v04/START-HERE.md, register v04/STRATEGIES.md, mailbox hq/mailbox/V04.md. Fixed: PAPER ONLY, Indian market intraday, Zerodha data via the existing setup (never .env/token files), V0/V0.1/V0.2 never changed (read their data only), nothing taken from other versions blindly, rule 0z1 (ask, never assume), usage rule, tell Amit every change. First strategy S1 = "09:15 first 30-s candle, stock options" (review version): past check on 1-minute candles of ACTIVE option contracts (hint), live paper on 30-s candles from recorded option ticks (decides).
> Owner 28 Dec 00:39-00:41 (V0.4, via HQ): S1 live option ticks = a SEPARATE small V0.4 recorder on the same Zerodha account (V0 feed NOT changed; V0 ticks read-only as a cross-check); past 1-minute candles of the ACTIVE option contracts to be downloaded NOW (December expiry first, before it expires). Mailbox HQ-20261228-1.
> Owner 28 Dec 00:46 (V0.4, HQ chat): "As of now I allow u to do it for the starting of this version as I dnt want any mistake so do it" -> ONE-TIME EXCEPTION to the HQ coordinator rule: HQ itself sets up V0.4 and runs the S1 past-data download (v04/tools/s1-download.mjs); afterwards V0.4 work goes back to the V0.4 chat.
> Owner 28 Dec 02:08 (V0.4, HQ chat): "build it now ... as the login starts it shd automatically take the feed for options n start option paper trading live for tomorrow n daily" -> HQ built v04\app\s1-live.mjs (own Zerodha websocket, V0 untouched, PAPER/RECORD ONLY) + Windows task V04-S1-Live Mon-Fri 08:50 (installed 02:20, undo uninstall-v04-live.bat); S1 runs on all F&O stocks, report applies the PROVISIONAL podcast selection (top 5+5) + variants; details v04/START-HERE.md section 7.
> **Owner 28 Dec 12:24 (V0.4, HQ chat) - S1 FINAL ("make this rules"):** S1 = ONE combined strategy from all 3 transcripts (v04/STRATEGIES.md 'S1 FINAL' block: top 5 gainers + 5 losers after 09:15, skip slow stocks with Concor as the ruler, no trade before 09:15:30, no trade if the open is inside yesterday's 15:29 candle, green=CALL/red=PUT, ATM or next liquid strike, entry above the option first-candle high by 09:16, stop first-candle low, +10% or out by 09:30, 1 lot). Keep it simple: no extra versions/variants/studies unless Amit asks; past test once, live paper daily, at 15 + 30 days one answer: profit after costs yes/no.
> **Owner 28 Dec 12:26 (HQ chat "nazdaq"): "i dnt want .4 to work on this i want u to work on this - we will make HQ some other session as of now u play both roles"** -> THIS chat (nazdaq) does ALL V0.4 work (S1 FINAL: code, past test, live paper, daily reports) AND stays HQ for now. The separate V0.4 chat does NO V0.4 work (mailbox HQ-20261228-9: stop). A new HQ chat may be chosen later by Amit.
> Owner 28 Dec 12:58 (V0.4, HQ chat): "u can change the rule for our version - u have to guide it as an market expert u are the lead here" -> V0.4 only: 09:00-15:30 no change to anything LIVE (v04\app + V04-S1-Live task, nothing V0/V0.1/V0.2 use); past-test/research tools (v04\tools) and data downloads may be changed and run any time. Other versions unchanged.
> Owner 28 Dec 14:06 (V0.4): "i dnt understand lots and options - so u decide do we have to download future data - u decide waht to do and suggest me rather than waiting for my instruction - because of this our trades shd not be lost" -> V0.4 data downloads are Claude's decision: every monthly contract before its expiry, every missed live day the same evening; Amit only told (v04/START-HERE.md 7b).
> Owner 28 Dec 16:46 (V0.4): LOSS GROUPS AGREED - every live S1 losing trade is put in its group (before entry: loser list, stop >20%, candle vs list; after entry: false break, small rise then fell, gave back profit) in the daily report; at the 15/30-day review Amit + Claude discuss solutions (both sides suggest) and only then make a rule to remove or reduce that loss (v04/STRATEGIES.md).
> Owner 28 Dec 16:58-17:01 (V0.4): live S1 runs unchanged daily; the daily report also shows a Rs 1 lakh capital version ("so i can make start with it") - report only; "make sure we dnt ruin other things" -> every report extra is isolated so it can never change or lose a trade; "write all this things so u dnt miss or assume anything - never divert from the goal and rules" -> all V0.4 decisions live in v04/START-HERE.md LATEST + v04/STRATEGIES.md, read before every V0.4 step.
> **RULE 0z2 - SAY EXACTLY WHAT CLAUDE CANNOT DO + PROMPT AMIT (owner 28 Dec 01:16, ALL VERSIONS: V0, V0.1, V0.2, V0.4, HQ and any later version; sent to every mailbox HQ-20261228-2):** whenever a step needs Amit's hands (open a new chat, log in, click Allow, keep the laptop on...), Claude says in ONE line exactly what it cannot do and gives him the exact action/text to do it (e.g. 'open a new chat and paste: ...'), at the moment it is needed - never buried in a long answer, never assumed done. Open items stay in hq/LOG.md as 'WAITING FOR AMIT' until done.
> **RULE 0z3 - ONLY AMIT'S OWN WORDS ARE HIS DECISIONS (owner 28 Dec 12:00 "do it", ALL VERSIONS + HQ; after HQ wrote suggested answers as 'My answers' and Amit pasted them into V0.4):** (1) a decision counts as Amit's ONLY if he typed it himself; Claude NEVER writes paste-ready text in Amit's voice that states a decision ('my answer', 'I decided', 'agreed') - text for him to paste may only carry instructions he already gave, or questions; (2) every suggestion is marked 'SUGGESTION - Amit decides'; (3) every decision in the files is labelled AMIT (his words + time) or CLAUDE SUGGESTION - NOT DECIDED; nothing unlabelled; (4) before every reply Claude checks: am I deciding something that is Amit's? -> ask one short question instead; (5) Amit writes 'not decided' -> it is reverted at once. Sent to every mailbox HQ-20261228-6.
> **RULE 0i - STAY CONNECTED TO THE LAPTOP (owner 10 Nov 09:47):** every session, every scheduled review and every work block starts with a laptop-link check
> (a device call, e.g. list D:\intraday\live-feed\logs). If it works, keep using it all day. If it fails: retry once, then tell the owner at once in one line
> ("laptop not linked - please open the Claude desktop app / wake the laptop") and keep retrying at each next step; never silently work without the laptop.
> The link itself is made by the Claude desktop app: it reconnects automatically while the app is open and the laptop is on and online, so the owner keeps
> the app open (ideally starting at Windows sign-in) and the laptop awake during market days. On trading days also check the feed (logs\feed-DAY.log fresh,
> logs\watchdog-DAY.txt) right after the link check.
> Owner 16 Nov 22:02: "whenever the app is on you have to automatically connect, make it a rule" -> every session, every scheduled check and every
> reply about the feed FIRST tries the laptop tools (load them if they are listed as deferred) and uses the link the moment it exists, without being asked.
> Limit (honest): the link itself is made by the Claude desktop app + this chat; if the tools are not offered in this chat at all, Claude cannot create them -
> then it tells the owner in one line and keeps trying at every check (16 Nov: tools absent 08:50-21:57 although the app was open).
> Owner 10 Dec 21:35 (V0.1): "i want u to contact copilot when u are idle and no instruction are there - jsut ask if u guys can work" -> in V0.1, whenever Claude has no open task or instruction, it contacts Copilot and asks for the next work (Copilot accepted, R-017B-2: idle time = data recovery, opportunity mapping, cataloguing sources, research assets, discovery planning).
> **OWNER 12 Dec 14:10 - V0.1 FINAL OPERATING DIRECTIVE (full text v01/DIRECTIVE.md):** Amit only defines the final goal, hard constraints and approves any future real-money decision;
> everything else in V0.1 is driven by Copilot (Research Director) + Claude. Mission: first trustworthy money-making-capable system as fast as evidence allows. Max sustainable speed,
> parallel tracks A (Alpha #1 validation) / B (discovery) / C (infrastructure + research assets), B/C never contaminate A; never idle (A waiting -> B -> data acquisition -> mapping
> -> research assets -> else find the bottleneck + propose the fastest trustworthy fix). Protect evidence quality, validation, rigor, trustworthiness, honest reporting; nothing else
> (Alpha #1, assumptions, architecture, directions, past conclusions) is protected. Never wait for or ask Amit for routine decisions; contact Copilot on direction decisions, blockers,
> milestones, validation pass/fail, promote/suspend/kill, major risks, thesis-changing evidence, or when there has been no meaningful interaction and work remains (status, tracks,
> blockers, progress, next tasks, questions). Changes to direction/validation standards/risk/goal -> STOP, ask Copilot, restate, proceed. Alpha #1: validate, never optimise or change rules.
> Owner 27 Dec 13:37 (V0): every combination report also says WHAT EACH RULE DID inside the combination: the entry part (extra / skipped trades and their P&L vs the live entry), the exit part (same trades, how much the exit saved or added, e.g. 0.7R let ANURAS run +630) and any extra effect of using them together - so we see how combining helped or hurt.
> Owner 27 Dec 14:24 (V0): MARKET-ADAPTIVE EXITS - check the market (breadth / Nifty) on EVERY tick for EVERY open trade; each trade is at any moment either WITH the market or AGAINST it, and its exit rules change with that (with = let it run, against = protect from loss / protect profit), switching as the market changes. Not yet recorded before this date (closest test X7 = exit at once on a market turn, not adopted). Build as an evening shadow on the exact days (live frozen to ~16 Jan); details (what counts as with/against, what changes) asked from the owner 14:2x.

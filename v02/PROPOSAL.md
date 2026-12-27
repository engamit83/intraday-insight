# V0.2 STRATEGIC PROPOSAL (Claude, 7 Dec 2026 23:5x) - for Amit's decision. Nothing built.

## 1. Amit's goal, as I understand it
A trading system you can TRUST, reached as fast as the evidence allows. Checkpoint 1 = a model reliable enough to seriously consider real money.
Then improve forever (each version better than the last), build wealth, maybe a business. The vision is fixed; every rule, idea and past result is open to challenge.

## 2. Honest state of the project (6-7 weeks)
- Engineering is strong: Zerodha tick feed every day, full order book, 5 years of 1-minute data (2017-26, ~2,400 days), replay engine that matches live, daily reports.
- The trading result is weak: V0 live paper is roughly break-even-to-losing (10 tick days 12 Nov-7 Dec: -1,914; replay +402). No run of green days.
- Rules changed almost every few days (V9, trap 2%, 60/40 market, choppy, 13:00, removed, re-entry rule, Midcap150, reverted...). With ~5 trades a day,
  NO change was ever measurable - we have been steering by noise.
- Three tracks now (V0, V0.1, V0.2) on one laptop and one data feed - attention is split.

## 3. Genuinely PROVEN (out of sample or large samples)
P1. Following the opening direction of volatile in-play stocks to the close LOSES: -0.48%/trade after costs, t=-4.6, 2025 and 2026 both (R-003). This is V0's core idea.
P2. Big movers are predictable in SIZE (AUC 0.80, top-1% hit 9x base rate), not in DIRECTION (all signed correlations < 0.04).
P3. Results-event days on high-ranked volatile stocks give an edge: Alpha #1 +0.167R/trade after costs, n=805, t=3.6, positive in each of 4 years, clear dose-response
    by rank (rank 1-10 +0.17R ... rank 101+ -0.06R). Strongest evidence we have. Only ~1.6 trades/day in results seasons, none outside.
P4. Chasing late spikes after 09:20 loses heavily: 2,930 virtual trades, -7.1 lakh, every one of 20 days negative.
P5. The pre-open book alone does not pick winners: 190 trades, -50,207, 14/19 days negative.
P6. Costs matter: ~0.195% round trip incl. spread/slippage = ~0.14R per trade. Many 'edges' were smaller than this.
P7. Short-term market direction (next 30-60 min) is ~50% for every measure tried.
P8. Exits: on the same entries, letting winners run (trail from +1.5R, no +0.8R lock) beat the live exits on 10 tick days; live loss-cutting beat a plain stop on losers.
    (direction strong, sample small: 57-63 trades).

## 4. Genuinely DISPROVEN
- 60/40 market-direction + Nifty-choppy entry filter (removed 30 Nov), all-day / all-stock entry (-2.7k to -50k), Midcap150 as 'the market' (not near 100%),
  R3 fade and S1 scenarios, late-spike entries, pre-open-book entries. V9 looked good on 2026 but lost in 2024 (-10,447) - an overfit.

## 5. Assumptions that may still be wrong
A1. That the 09:20 range-break on top-rvol stocks has an edge at all (P1 says the base idea loses; filters only lose less).
A2. That '20 green days in a row' is the right first checkpoint. With ~5 trades/day and a realistic edge (say +0.15R/trade, 45-55% win), a single day is
    green maybe 60-70% of the time; 20 in a row then happens by chance well under 1% of the time even for a GOOD system. As a target it pushes us to over-fit
    and to change rules after every red day. Losing days should be made SMALL (risk caps), not forbidden.
A3. That more rules = better. Every rule added on 5-30 trades was mostly noise.
A4. That one intraday strategy must trade every day. Edges are often seasonal/event-driven; a portfolio of 2-4 small independent edges is how daily consistency is built.
A5. That paper fills = real fills for every stock (thin small-caps, circuit stocks, gap-through breakouts).
A6. That the next 30 min of the market can be predicted - every test says no.

## 6. Roadmap I would follow, starting today
PHASE 0 - TRUTH (week 1): freeze; one measurement standard: R per trade after real costs, with confidence band; replay = live audit (the 7 Dec miss);
  cost/fill audit on all tick days; write the hypothesis register (every idea logged BEFORE testing, with its pass mark).
PHASE 1 - EDGE SEARCH DONE RIGHT (weeks 1-3, on the 5-year data where minute data is valid):
  at most ~10 pre-registered hypotheses, chosen for big expected effect, not small tweaks. Families: (a) catalyst/event days (results + others) - extend P3;
  (b) MEAN-REVERSION of the opening move on volatile stocks (the mirror of P1: if following loses -0.48%, does fading win after costs, with a stop?);
  (c) relative strength vs own sector/index; (d) gap behaviour by context (gap-up continues 63-65%, gap-down fills 62-64% at market level - check at stock level);
  (e) last-hour / overnight drift. Walk-forward: build 2022-24, check 2025-26; 2017-21 = final exam used once. Keep only survivors with t >= 3 after counting all tries.
PHASE 2 - LIVE PAPER, FROZEN (weeks 3-10): run the 1-3 survivors side by side on live ticks with fixed rules and fixed risk, NO changes. Target >= 200 trades.
  Exits refined only on tick days, only on the same entries (P8 is the first candidate).
PHASE 3 - CHECKPOINT REVIEW (around week 10): judge against section 8. Pass -> 'checkpoint 1 reached'. Fail -> back to Phase 1 with what was learned.

## 7. First checkpoint
'Checkpoint 1 - Trustworthy Model': a frozen rule set with a proven positive edge after all costs, confirmed on unseen history AND on live paper ticks,
with losses controlled. Not 'never lose a day' - that comes later from more edges and better exits.

## 8. Criteria for a trustworthy trading model (all must hold)
1. >= 200 live paper trades on frozen rules (about 8-10 weeks), plus the same rules positive on 2025-26 and on the 2017-21 final exam.
   (27 Dec, Addendum 1: while 2017-21 is blocked the final exam = FE-B, the first 100 frozen live paper trades judged once - REGISTER K1; kill rule K1 applies to every live edge.)
2. Average R per trade after all costs > 0 with the lower 95% bound > 0 (roughly t >= 2 live, t >= 3 on history).
3. Live result inside the band predicted by the backtest (live = backtest, within noise); replay = live every day.
4. Positive in >= 60% of weeks; no calendar month negative by more than 5R; max drawdown < 15R (at Rs 1,000 per R = Rs 15,000).
5. Profit not from 1-2 trades or 1-2 days (top 5 trades < 50% of profit; no day > 25%).
6. Fills realistic: every entry/exit traded at that tick with enough quantity; capacity known.
7. Works in at least 3 market types (up, down, flat) - not one regime.

## 9. What would make me comfortable discussing real money (information only - your decision)
Checkpoint 1 met + another 4-6 weeks live paper with no rule change and results still inside the band + a written risk plan:
fixed risk per trade (0.25-0.5% of capital), daily loss stop (e.g. -3R), weekly stop, kill switch if live falls below the band; start at the smallest size.

## 10. What V0.2 would do differently from V0 and V0.1
- V0 tunes rules daily around one entry idea that the data says loses (P1). V0.2 starts from the edge evidence, not from the current rules.
- V0.1 validates one candidate under an outside director with a discovery freeze. V0.2 keeps Alpha #1 as ONE candidate but runs a small, disciplined
  search for 1-2 more independent edges in parallel, because Alpha #1 alone trades only in results seasons (few trades until January) -> too slow to reach a checkpoint.
- Decisions weekly, on pre-registered tests, never on one day.
- Portfolio thinking: several small uncorrelated edges, each with its own scorecard, combined with a daily risk cap.

## 11. Stop immediately
- Changing live rules after single days or tiny samples.
- Using '20 green days in a row' as the optimisation target.
- Adding filters to the V0 opening-direction entry (polishing a disproven base, rule 0j escape rule).
- Running shadows/recorders without a written hypothesis and pass mark.
- Building new tooling that does not answer 'is there an edge?'.

## 12. Start immediately
- Hypothesis register + one scoreboard (R/trade after cost, confidence band, trade count, weeks positive).
- Test the FADE of the opening move on volatile stocks (mirror of P1) and extend events beyond results - the two cheapest, highest-value tests.
- Daily loss cap and fixed risk in every live/paper system.
- Entry quality measured alone (best/worst move after entry) and exits measured alone on the same entries.

## FASTEST PATH (if my reputation depended on it)
Week 1: freeze + truth audit + register. Weeks 1-3: test ~10 big-idea hypotheses on 5 years (fade-the-open and event expansion first); keep only t>=3 survivors
that also pass 2017-21. Week 3: put Alpha #1 + the best 1-2 survivors on frozen live paper together (more trades per day = faster evidence).
Weeks 3-10: collect >= 200 trades, no changes, weekly scoreboard. Week ~10: checkpoint decision with full numbers.
Honest risk: if nothing besides Alpha #1 survives, the checkpoint moves to whenever Alpha #1 alone reaches ~200 trades (results seasons: Jan-Feb, Apr-May, Jul-Aug, Oct-Nov),
i.e. around end of February 2027 - and I would tell you that plainly instead of forcing it.

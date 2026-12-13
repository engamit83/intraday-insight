# OPPORTUNITY INVENTORY (Copilot R-019, kept current by Claude) - last update 12 Dec 2026 15:5x IST
Status codes: VALIDATED CANDIDATE | WATCH LIST | ON HOLD | PROVEN FALSE (tested implementation) | DATA-BLOCKED | UNTESTED
Evidence strength: strong / moderate / weak / none. Hypotheses tested so far: ~112 (Bonferroni bar t >= ~3.5).

| # | Opportunity family | Status | Reason (evidence) | Evidence strength | Next action |
|---|---|---|---|---|---|
(Independent? field per Copilot R-021 - YES / NO / UNKNOWN - is given as [Ind: ...] at the end of each reason.)
(Family type per Copilot R-022, classified BEFORE testing: A independent information source | B variant of existing source | C timing variant | D selection variant | E execution variant.
 Assigned: S1 A, S2 A, S3/S3b C, S4 A, S5 A, S6 A, S7 A, S8 A, S9 A, S10 D, R-011 09:30 engine C, intraday announcements C, order flow A, breadth/market filters D, exits E.)
| 1 | Alpha #1: results/catalyst event + 09:15 engine rank <= 20, ORB15 | VALIDATED CANDIDATE | R-005..R-009: results+engine t 4.5-4.6 (2023-26), positive skew; live shadow not yet certified (V6 pending: events infra) [Ind: base] | moderate (historical only) | V6 certification Tue 15 Dec -> Shadow Candidate -> live evidence |
| 2 | 09:15 opportunity engine (size of move predictable) | PROVEN (selection), used inside Alpha #1 | R-003: AUC 0.80 out of sample for top-1% movers; direction not predictable | strong (size) | none - building block |
| 3 | Follow first-15-min direction on volatile names | PROVEN FALSE | R-003: -0.48%/trade after costs, t -4.6 | strong (negative) | none |
| 4 | Breakout / pullback / late-entry styles (V0 family) | PROVEN FALSE | R-001..R-005 + V0 history: no style beats costs | strong (negative) | none |
| 5 | Intraday announcements (non-results) continuation/breakout | PROVEN FALSE | R-012: -0.11 to -0.13R, t -10.8/-12.5 | strong (negative) | none |
| 6 | Global overnight -> sector | PROVEN FALSE | R-013: priced in the gap; 0.6-1.1x lift | strong (negative) | none |
| 7 | Pre-open auction imbalance picks | PROVEN FALSE (as built) | R-013: 51% direction, 10 days only | weak | only if richer auction data appears |
| 8 | Tick order flow / book signals (8) | PROVEN FALSE (as shadows) | V0 tick days: none beats 0.15% cost | moderate | V0.2 explores order flow separately |
| 9 | Breadth / market-direction filters | PROVEN FALSE | V0 live + 5y: cost money | moderate | none |
| 10 | 09:30 opportunity engine (H2-1) | PROVEN FALSE | R-011: fresh set exists, breakouts cannot monetise | moderate | none |
| 11 | F&O ban list | SUPPORT FEATURE only | R-013: lift 1.0x alone, 5.5x with engine, tiny coverage | weak | none alone |
| 12 | S1 block/bulk deals (previous day) | DATA-BLOCKED / ON HOLD | R-014: 4.6x on 14 days but confounded with 'day after big move'; history only via blocked NSE API [Ind: UNKNOWN] | weak | find an archive route (Track C) |
| 13 | S2 delivery shock | PROVEN FALSE (Stage 1) | 12 Dec: lift 1.40x, 7/10 strata fail [Ind: YES but no edge] | moderate (negative) | closed (R-019) |
| 14 | S3 results day+1 | PROVEN FALSE as standalone alpha (Stage 1) | 12 Dec: lift 3.16x, +8.15 pp, fails strata (after big move 1.21x, srk<=20 1.45x). USEFUL OBSERVATION: the engine already captures much of the effect; extra value only where engine rank > 50 [Ind: NO - engine captures much of it] | moderate | family closed (R-020) |
| 15 | S3b results day+1, quiet results day | PROVEN FALSE (Stage 1) | 12 Dec: lift 2.87x, +6.22 pp, srk<=20 1.42x [Ind: NO] | moderate | family closed (R-020) |
| 16 | S5 corporate-action ex-dates | PROVEN FALSE (Stage 1) | 12 Dec: lift 1.19x [Ind: YES but no edge] | moderate (negative) | closed (R-019) |
| 17 | S10 sector wave at 09:30 | PROVEN FALSE (Stage 1) | 12 Dec: lift 1.48x (target 09:30->15:15), years 1.27-1.91, decaying [Ind: YES but no edge] | moderate (negative) | closed (R-020) |
| 18 | S7 F&O positioning (stock futures OI change) | PROVEN FALSE Stage 1 (Copilot R-024, size target only) | lift 1.18x, incr 0.99 pp, years 1.05/0.81/1.55/1.44, 7/10 strata fail; coverage 99.4% [Ind: A - new family, no information] | none | Copilot: Proven False? |
| 19 | S4 insider / PIT disclosures | DATA-BLOCKED | NSE API only | none | look for archive route |
| 20 | S6 price-band / ASM-GSM changes | UNTESTED | NSE circular archive, route to check | none | Track C data check |
| 21 | S8 short-selling / SLB | DATA UNAVAILABLE (R-023) | archive 404 on both patterns | none | closed |
| 22 | S9 index rebalancing | UNTESTED (low sample) | ~2 events/yr | none | low priority |
| 23 | Exit refinements on V0 trades (simple stop vs live exits) | RECORD ONLY (V0 shadow) | exit shadow running daily | weak | keep recording |
| 24 | R-021 Opportunity Engine gap analysis | DONE (mapping) | engine top-20 misses 69.6% of top movers; blind spots: UP moves, quiet stocks (small gap), low liquidity, late movers, results-day stocks ranked > 20; regime/VIX not blind spots | descriptive | Copilot to choose which blind spot (if any) becomes a pre-registered hypothesis |
| 25 | R-022 engine boundary (results-day stocks by rank band) | DONE (mapping) | band decided by the opening gap + whether results were already out pre-open; 'missed' results movers = results released during the session (R-012 family, priced within minutes) [Ind: NO] | descriptive | none - explains the R-021 results blind spot |
| 26 | S11 F&O participant positioning (FII/DII/Pro/Client), market level | PRE-REGISTERED [Ind: UNKNOWN] family A | archive route works; downloading | none yet | Stage 1 after download |
| 27 | S12 stock options positioning (options activity shock) | STAGE 1 FAIL (13 Dec) | lift 1.26x, incr 2.55 pp, years 1.05/1.20/1.38/1.45, 6/10 strata fail; within-ATR-quintile lifts 3.4x (Q1)..1.2x (Q5) [Ind: A, Copilot R-024] | none | Copilot: Proven False? |

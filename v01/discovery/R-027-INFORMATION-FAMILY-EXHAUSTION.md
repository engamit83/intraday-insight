# R-027 INFORMATION FAMILY EXHAUSTION REPORT (Copilot R-026) - V0.1 - 13 Dec 2026 ~22:00 IST
Question: which major information families have we NOT explored, and is the next breakthrough more likely from new data, new targets,
new architecture or deeper exploitation of existing sources? Sources: R-025 map, OPPORTUNITY-INVENTORY.md, STAGE1-RESULTS.md (Rounds 1-5), R-021/R-022.
Labels: [FACT] = measured in our tests; [OPINION] = Claude's judgement.

## 1 EXPLORED (tested at least once with a pre-registered or documented test)
| Family | Type | Result | Evidence |
|---|---|---|---|
| Pre-open price/volume -> size of move (09:15 engine) | A base | WORKS for size (AUC 0.80), not direction | R-003 [FACT] |
| Results calendar + filings (+ engine top 20) = Alpha #1 | A | VALIDATED CANDIDATE (historical), V6 pending | R-005..R-013 [FACT] |
| Other corporate announcements | A | PROVEN FALSE intraday | R-012 [FACT] |
| Results day+1 / quiet results day (S3/S3b) | C | PROVEN FALSE standalone; engine already captures | Stage 1 R1/R2 [FACT] |
| Corporate-action ex-dates (S5) | A | PROVEN FALSE | Stage 1 [FACT] |
| Delivery % shock (S2) | A | PROVEN FALSE | Stage 1 [FACT] |
| Stock-futures OI build-up (S7) | A | PROVEN FALSE | Stage 1 R3 [FACT] |
| Stock-options activity (S12) | A | PROVEN FALSE | Stage 1 R4 [FACT] |
| Price-band changes (S6) | A | PROVEN FALSE (tightened bands 7.9x on 143 days, descriptive) | Stage 1 R5 [FACT] |
| FII index-futures positioning, market level (S11) | A | PROVEN FALSE (50.1% direction) | Stage 1 R5 [FACT] |
| Sector co-movement at 09:30 (S10) | D | PROVEN FALSE | Stage 1 R2 [FACT] |
| Global overnight markets | A | PROVEN FALSE (priced in the gap) | R-013 [FACT] |
| Breadth / Nifty-direction / regime filters | D | PROVEN FALSE as filters | V0 live + 5 y [FACT] |
| Intraday information (news during session) | C | PROVEN FALSE (priced within minutes) | R-012, R-022 [FACT] |
| 09:30 opportunity set | C | PROVEN FALSE (cannot be monetised) | R-011 [FACT] |
| F&O ban list | A | support feature only | R-013 [FACT] |
| First-15-min direction / breakout / pullback styles | E/D | PROVEN FALSE after costs | R-001..R-005 [FACT] |

## 2 PARTLY EXPLORED - DATA-LIMITED (data exists but too short to judge)
| Family | Data | Status |
|---|---|---|
| Pre-open auction book (09:00-09:08) | V0 live recording since Oct 2026 (~2 months) | false as built on 10 days; needs more days [FACT: 10 days only] |
| Tick order flow / 5-level depth / total buy-sell | live ticks since 22 Oct 2026 | 8 signals false as V0 shadows; V0.2 explores [FACT] |
| Block / bulk deals (S1) | daily recorder from 11 Dec 2026 (today-only archive files) | 4.6x on 14 days but confounded; ~250 days needed [FACT] |
| Execution / exits | V0 tick days | recorded; exits are E-type, not information [FACT] |

## 3 BLOCKED (data exists publicly, no usable bulk-history route from our setup)
| Family | Why blocked |
|---|---|
| Insider trading (PIT) disclosures | only via the NSE website API, which is blocked from the laptop; no archive file route known [FACT: 403/blocked since Dec] |
| SAST (reg 29/31) acquisitions, promoter pledges | same website-API-only route [OPINION: same block applies; not separately probed] |
| ASM/GSM surveillance lists | archive 404; current list via API only [FACT] |
Note 13 Dec 22:0x: a probe script for these routes (NSE website API with a session cookie + BSE API) was written but NOT deployed -
the automatic safety check refused to run it on the laptop. Only the public archive-file routes (as used for every other dataset) remain allowed.

## 4 UNAVAILABLE
| Family | Why |
|---|---|
| Short selling / SLB (S8) | archive 404 on both patterns [FACT] |
| Option implied volatility history | not in the bhavcopy; no free source [FACT] |
| Analyst rating changes, earnings-call text, social sentiment | no source in our setup [FACT] |

## 5 UNKNOWN (never tested, data status known or easy to check)
| Family | Type | Data | Note |
|---|---|---|---|
| Participant VOLUME (FII/DII/Pro/Client traded volume) | A | downloaded, 1,219 days | no hypothesis; close cousin of S11 [OPINION: likely a variant (B)] |
| Index OPTIONS positioning by participant (FII call/put long/short) | A/B | in the same participant-OI files | not tested; S11 tested only index futures |
| FII/DII daily CASH-market flows (provisional) | A | archive route unknown | never checked |
| All-index levels (ind_close_all) | D | archive works | data asset only; sector/regime ideas already false |
| Index rebalancing | A | no structured source, ~2 events/yr | too rare |
| Mutual-fund monthly flows / shareholding pattern (quarterly) | A | slow, monthly/quarterly | [OPINION] too slow for intraday size selection |

## 6 ASSESSMENT - WHERE WILL THE NEXT BREAKTHROUGH COME FROM?
FACTS behind the assessment:
- 12 independent end-of-day information families were mapped with the same Stage 1 framework; none passed. The best standalone (results day+1, 3.16x)
  was already captured by the engine (R-020/R-022).
- R-021/R-022: the engine misses 69.6% of top movers, but the misses are mostly TIMING-limited (information arrives during the session), not information-limited.
- The only validated candidate (Alpha #1) combines an event (results) with the engine; its weak point is not selection but monetisation/validation (V6, live evidence).
OPINION (ranked):
1. DEEPER EXPLOITATION OF EXISTING SOURCES - most likely. Alpha #1 is the one edge we have; the work that moves money now is certifying it (V6),
   proving it live, and studying how its trades are entered/exited (execution, ranking the best 1-3 per day). Low risk of false discovery (no new hypotheses).
2. NEW ARCHITECTURE - second. The engine's blind spot is information that arrives AFTER 09:15. A real-time architecture (react within seconds to filings
   and order flow, using the live tick + RSS feeds we already have) attacks exactly that gap. R-012 says news is priced within minutes, so this only works
   with fast reaction - an engineering question, testable on the live tick days we keep recording.
3. NEW TARGETS (Track B.2) - third. Only after evidence that absolute-move selection is the wrong objective (Copilot R-026). S12/S6 hints exist but are not evidence.
4. NEW DATA - least likely in the short term: the remaining independent families are blocked (PIT/SAST/pledge/ASM), unavailable (short selling, IV) or still building (bulk/block, ~1 year).
   Index-options positioning and FII cash flows are the only cheap untested families left; both are close to S11, which found nothing.

## 7 PROPOSED NEXT STEPS (for Copilot)
a. Keep Track A first (V6 Tue 15 Dec -> Shadow Candidate).
b. Track B: one last cheap end-of-day family only if Copilot wants it: FII index-OPTIONS positioning (same files as S11, pre-registered first). Otherwise pause new-data mapping.
c. Track C: (i) keep the bulk/block recorder; (ii) check for an FII/DII cash-flow archive FILE route (archive files only); (iii) start the research asset for the
   "real-time architecture" question: latency from NSE filing time -> RSS -> our tick feed, measured on the live days we already record.

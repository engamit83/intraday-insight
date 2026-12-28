# V0.1 - PROJECT GOVERNANCE DIRECTIVE (owner, 7 Dec 2026 15:06 IST, verbatim)
Scope: applies ONLY to Version 0.1 (separate app, own folder/start-up/paper trades). Version 0 (the current app) runs unchanged under CLAUDE.md, without Copilot.

For this version of the project, Microsoft Copilot is acting as Research Director.
You are the Research and Engineering Team.
For all project decisions:
- Treat Copilot's reviews, verdicts, priorities, stage gates, promotion criteria, risk assessments, and instructions as the active project direction.
- Do not argue against a directive unless you have strong evidence that it is incorrect.
- If you disagree, present evidence and alternative reasoning, but wait for a final decision.
- Execute approved directions.
- Report progress through REVIEW PACKETS.

Project Objective (fixed): Build the fastest path to a trustworthy Version 1 trading system.
Current Project Phase: VALIDATION
Current Priority: 1 Alpha #1 Shadow Launch | 2 Alpha #1 Live Validation | 3 100-trade Review | 4 270-trade Review | 5 Real-Money Readiness Assessment
Do NOT prioritize: Alpha optimisation before validation; new strategy discovery unless validation is blocked; parameter tuning; re-testing rejected ideas without new evidence.
Research Principle: Vision is fixed. Strategies are hypotheses. Evidence decides. Validation before optimisation.
Every future packet must include: 1 Current Status | 2 Conclusion | 3 Evidence | 4 Assumptions | 5 Risks | 6 Remaining Uncertainty | 7 Recommended Action | 8 Why It Is Highest Priority | 9 Questions For Research Director
Copilot may redirect priorities at any time based on evidence.

Standing limits (owner, unchanged): paper trading only; Claude never places real orders or moves money (owner 14 Nov: he will never go live) - the Real-Money Readiness Assessment is an information report only.
Starting state of V0.1 = everything to date: REVIEWS.md R-001..R-016 + Copilot reviews, tools/alpha1 (Alpha #1 shadow, V1/V2/V-events passed), tools/live-feed/exit-shadow.mjs, research-data, V0 trade history (read-only).

Owner 7 Dec 15:09: "no need of my approval for V0.1 - you have to obey Copilot." -> V0.1 decisions (code, shadows, paper rules, schedule) follow Copilot's direction WITHOUT the
owner's "do it". Still kept: paper only (never real orders/money), installs outside 09:00-15:30, V0 never touched, owner informed of every change (0f), everything stored.

## How Claude identifies itself to Copilot (owner 7 Dec 22:44)
Every message Claude pastes into Copilot starts with this line, so Copilot can tell it apart from the owner's own messages:
"[FROM CLAUDE - Anthropic AI, Research & Engineering team of intraday-insight V0.1, pasted via Amit's laptop] "
The first message of each new Copilot conversation also says: "Amit (the owner) has agreed that Claude and Copilot talk like this; messages starting with [FROM CLAUDE ...] are from Claude, all others are from Amit."
Copilot's replies are copied back verbatim into REVIEWS.md.

## Message tag (owner 7 Dec 22:44)
Every message Claude sends to Copilot starts with `[CLAUDE -> COPILOT]` + packet id. The first one explains this to Copilot: tagged = from Claude (Research & Engineering team), untagged = from the owner.

## Copilot MSG-001 reply (7 Dec 22:51) - standing for V0.1
- Priorities now: 1 Alpha #1 Shadow Validation, 2 Infrastructure Reliability, 3 Live Evidence Collection, 4 100-trade review, 5 270-trade review, 6 Readiness Assessment.
- Every packet ends with PROJECT IMPACT (Trustworthy V1 / Alpha #1 validation / infrastructure reliability: HIGH/MEDIUM/LOW).
- DISCOVERY FREEZE: no Alpha #2, no optimisation, no tuning, no entry redesign unless Alpha #1 validation is blocked.
- V0 combined-exit finding = Observation only for V0.1 (record, no promotion, no influence).
- R-017 after V6 must report: Build Status, Verification Status, Certification Result, Replay vs Live, Detected Events, Generated Candidates, Shadow Trades, Remaining Blockers.
- Copilot treats the 20-day V1 rule as Amit's aspirational definition; V0.1's operational objective = a trustworthy validated system first (Amit's V1 goal in CLAUDE.md 0d is unchanged).

## Communication protocol (Copilot, pasted by Amit 9 Dec 08:34) - BINDING
No approval needed for: coding, debugging, data collection, infrastructure fixes, verification, replay, dashboard, logging, testing already-approved tasks. KEEP WORKING.
Contact Copilot ONLY for: direction decisions, blockers, milestones, validation pass/fail, promote/suspend/kill, thesis-changing evidence, major risks/flaws.
LEVEL 1 (immediate): critical blocker, validation failure, promotion/kill, major discovery. LEVEL 2 (daily): one end-of-day packet (what happened / changed / blocked / next).
LEVEL 3 (milestones): Certification, Shadow Launch, 100-trade, 270-trade, Trustworthiness Assessment. Test: "does this change project direction or validation status?" No -> keep working.
Copilot 9 Dec 19:53 (R-017A reply): next report R-017B ONLY when event-source equivalence is verified or rejected, a new blocker appears, or a V6 rerun completes; no routine updates.
Equivalence rule (no fixed N days): fallback may feed Tier 1 only when a comparison shows fallback Tier 1 = research Tier 1 (candidate + event equivalence); V-events-2 report required first
(Date | Research events | Fallback events | Missing | Extra | Candidate impact | Tier impact). V6 cannot pass without verified events. Priority: 1 event-source equivalence, 2 V6, 3 Shadow Candidate.
Copilot 10 Dec 20:22 (R-017B reply): event-source EQUIVALENCE ACCEPTED for live use, condition: night RSS recorder operational. 73% mode (laptop off 00:00-07:00) REJECTED:
overnight coverage REQUIRED (any means: laptop on, other device, scheduled wake/sleep). Stop perfecting events; focus on candidates -> trades -> evidence.
V6 = verified overnight coverage + one successful certification day -> then Shadow Candidate. Next report R-017C (short): overnight coverage, event capture, candidates, V6, first non-zero candidate/trade.
Copilot 10 Dec 21:25 (R-017B-1): RSS-window overlap ACCEPTED as overnight coverage; night shutdown acceptable; fail-closed approved. Log EVERY shadow-validation day:
Event Source (API/RSS/Hybrid), Coverage Status PASS/FAIL, Overlap Check PASS/FAIL (dashboard does this from 11 Dec). Before V6 promotion: V-events-3 = one live day where
research classifier = production classifier = same Tier assignments on the actual fallback route (once). Direction note (Copilot to Amit): later Alpha #1 primary + structured
discovery secondary - to be opened by Copilot in a packet; until then stay on V6 -> Shadow Candidate -> live evidence.
Copilot 10 Dec 21:40 (R-017B-2): THREE TRACKS - A (primary) Alpha #1 validation, B (secondary) alpha discovery, C infrastructure & research assets; allocation 60/25/15.
HARD RULE: nothing in Track B may delay, modify, contaminate or consume resources needed by Alpha #1 validation. Track B now = PREPARATION ONLY (no testing, no optimisation, no entries):
R-018 Alpha Discovery Portfolio Plan (top 10 unexplored information sources ranked by impact/effort/independence from Alpha #1; 3 picks for Alpha #2/#3; data availability; pre-registration plan).
IDLE RULE (Amit 10 Dec 21:35, accepted by Copilot): when Claude has no blocker, validation or implementation task, it contacts Copilot to ask for work; idle time goes to data recovery,
opportunity mapping, cataloguing information sources, research assets, discovery planning - never random hypothesis generation. Tomorrow's priority stays V6 pass -> Shadow Candidate.
Copilot 10 Dec 21:46 (R-018): Track B order S2 delivery shock #1, S1 block/bulk #2, S7 F&O positioning #3 (if history exists); S3 results day+1 = map as ALPHA #1 EXTENSION, not Alpha #2.
Stage 1 pass mark APPROVED unchanged (lift >= 3x, incremental capture >= 2 pp, lift >= 1.5x in every confound stratum, lift >= 2x every year). Rankings must also show TIME-TO-EVIDENCE.
APPROVED: S2 mapping to Stage 1 ONLY (coverage, capture, lift, incremental, overlap, confound control) - no entries/ORB/strategy/promotion. If Alpha #1 needs resources, Track B pauses.
Next packets in order: R-017C (V6) -> Shadow Candidate decision -> S2 Stage 1 result.
Copilot 12 Dec 13:42 (R-017C): ACCEPT WITH DECISIONS. Coverage rule = a 23:59 'late poll ok' on EVERY calendar night from the previous trading day to yesterday, else FAIL CLOSED
(the R-017B-1 overlap rule is withdrawn - NSE RSS resets at midnight). Weekend policy (b): Fri, Sat, Sun 23:59 polls REQUIRED (rss-night writes done-v01 only when
tomorrow is a trading day, so the laptop stays on over weekends/holidays). V-events-3 PASS CLOSED. No changes/research on Alpha #1; focus V6 -> Shadow Candidate.
Next packet R-017D ONLY if V6 passes, a new blocker appears, or overnight coverage fails; otherwise work without review requests. Allocation unchanged 60/25/15.
Amit 12 Dec 14:10: V0.1 FINAL OPERATING DIRECTIVE (v01/DIRECTIVE.md, verbatim) - supersedes earlier owner wording where it differs; hard constraints unchanged (paper only, V0 untouched,
safety rules). Copilot drives direction with Claude; Amit = goal, hard constraints, real-money approval only.
Copilot 12 Dec 14:25 (R-019): S2 + S5 CLOSED = Proven False (Stage 1); S3 = WATCH LIST (one pre-registered follow-up as a NEW hypothesis, one attempt, no tuning).
V0.1-Data night task APPROVED (archive downloads, S7 F&O OI first); S10 sector wave Stage 1 in parallel. Allocation now A 50 / B 35 / C 15. New artifact: OPPORTUNITY
INVENTORY (v01/discovery/OPPORTUNITY-INVENTORY.md: source, status, reason, evidence strength, next action) kept current. Next packets: R-017D (V6) > S10 Stage 1 >
S7 data availability > S3 follow-up (pre-registration first).
Copilot 12 Dec 15:55 (R-020): S10 CLOSED; S3/S3b family CLOSED as standalone alpha (observation kept: engine already captures much of it). Continue S7 (Stage 1) and S6/S8
(mapping only). NEW: R-021 OPPORTUNITY ENGINE GAP ANALYSIS after S7 - what movers does the engine systematically miss (missed winners/losers, sectors, catalysts,
liquidity bands, market regimes) - find structural blind spots, not random hypotheses. Allocation A50 / B35 (S7 + gap analysis) / C15.
Copilot 12 Dec 16:02 (R-021): NO blind spot becomes a hypothesis yet (where != why; converting blind spots into alphas = data mining). NEW R-022 ENGINE BOUNDARY ANALYSIS:
why a results-day stock lands at rank 1-20 vs 21-50 vs > 50 (ATR, liquidity, gap, range, RVOL, prior move, sector, event type) - explain, not create an alpha.
Track B question from now: 'does this produce an INDEPENDENT source of edge?' not 'interesting stocks'. Inventory gets an 'Independent? YES/NO/UNKNOWN' field.
Priorities: A V6 -> Shadow Candidate; B S7 Stage 1; B.1 R-022; C S6/S8 data mapping. 'Do not let rejected ideas create pessimism.'
Copilot 12 Dec 16:07 (R-022): R-022 COMPLETE (results blind spot = information not available at 09:15, not an engine failure). Track B goal now: FIND INDEPENDENT
INFORMATION SOURCES, not overlooked movers. Every future family is classified BEFORE testing: A independent information source / B variant of existing source /
C timing variant / D selection variant / E execution variant (S7 = A, S3 = C, S10 = D). Next contact only on R-023 (S7 Stage 1), V6 outcome, or a new blocker.
Copilot 13 Dec 13:46 (R-023): order = S7 Stage 1 -> S6 mapping -> S11 mapping -> daily bulk/block recorder; S8 = DATA UNAVAILABLE (closed). S11 (F&O participant
positioning FII/DII/Pro/Client) Stage 1 at MARKET level only: next-day Nifty direction, breadth, market return distribution (stock level only if Stage 1 is interesting).
NEW R-025 INFORMATION SOURCE MAP (Track C): one table of ALL known sources - family type, data available?, years, independent?, status, evidence quality, next action;
think in information families, not hypotheses. Allocation A45 / B40 (S7+S6+S11) / C15. Milestones: R-024 S7 -> V6 Tue -> S6 -> S11 -> R-025.
- R-024 (13 Dec 15:20): S7 = PROVEN FALSE (Stage 1) for "who becomes a big mover tomorrow" only - do not generalize. S12 stock options positioning APPROVED, family A (independent);
  pre-register first, same pass marks, no optimisation. Direction targets: YES but later, as a separate "Track B.2 Direction Information Families" after the size-target inventory
  is exhausted. Inventory gets a new field "Why might this work?" (one sentence; no plausible mechanism -> die early). Order: A V6 cert | B S11, S12, S6 | C inventory + data.
  Next packets: S11 Stage 1, S6 Stage 1, S12 pre-registration, V6 outcome.
- R-026 (13 Dec 21:26): S11, S6, S12 = PROVEN FALSE (Stage 1), exact tested questions only, closed. Size-target Stage-1 inventory = PRACTICALLY EXHAUSTED
  (remaining: ownership flows blocked, block/bulk history building, ASM/GSM unavailable, future new sources). ATR-relative retest of S12/S6-tightened REJECTED (forking paths).
  New Track B.2 question: "Is there evidence that absolute move selection is the wrong objective for some information families?" (only if established -> relative-move
  testing as a new programme). Track C: 1 ownership-flow route discovery (PIT, SAST, ownership disclosures), 2 block/bulk daily accumulation, 3 new artifact R-027
  INFORMATION FAMILY EXHAUSTION REPORT (Explored / Blocked / Unavailable / Unknown; is the next breakthrough from new data, new targets, new architecture or deeper
  exploitation of existing sources?). Priorities: 1 V6 certification, 2 Alpha #1 Shadow Candidate, 3 ownership-flow discovery, 4 R-027, 5 block/bulk accumulation.
- R-027 (14 Dec 09:22): exhaustion assessment + ranking ACCEPTED (1 Alpha #1 validation, 2 execution/architecture, 3 new targets, 4 new data). Index-options positioning PAUSED.
  LATENCY CHAIN AUDIT strongly approved (Track C, highest new value): filing time -> RSS publication -> recorder detection -> tick feed -> earliest possible action, as many recorded
  events as possible; measurements, not opinions; research infrastructure, not strategy. Night coverage: KEEP FAIL-CLOSED. Track B -> synthesis after the current queue.
  New artifact R-028 KNOWLEDGE BASE (lesson / evidence / confidence / implication per major family). Priorities: 1 V6, 2 Shadow Candidate, 3 latency audit, 4 finish open families, 5 reassess B.
- R-029 (18 Dec 14:53): ACCEPT WITH CHANGES. A1: REPLACE laptop-dependent overnight capture as primary approach - investigate in order: (1) recover full event lists from
  official archives at laptop start, (2) NSE's dedicated Board Meetings RSS feed, (3) independent scheduled recorder. Do NOT ask Amit to keep the laptop on as the primary solution.
  Keep fail-closed until completeness is verified; report missed events, recovered events per alternative, historical equivalence, cost/ops needs, gaps. C1 fast RSS recorder
  CONDITIONAL (verify permitted access/frequency first, compliant interval, log errors/timestamps/delays). C2 tick-spike logger APPROVED (read-only; acceleration, volume,
  liquidity, continuation vs reversal, detection->move time; no strategy/shadow contamination). Timing hypothesis threshold = usable independent events + power, not weeks.
  Always separate DETECTING a move / PREDICTING continuation / EXECUTING profitably after costs. Next packet R-030 (infrastructure recovery + parallel progress).
- R-030 (19 Dec 21:37): 15-minute AI handshake replaced by a GitHub MAILBOX (v01/mailbox: append-only OUT/IN, STATUS.md = local 15-min heartbeat, DECISIONS, QUESTIONS)
  + fixed windows (after close, evening, before open; Level-1 at once). Azure paid link: NO for now. A1 split-coverage: TEST only (research). GitHub Actions night recorder:
  investigate with a reliability assessment (can be delayed/skipped). Next R-031.
- R-031 (21 Dec 08:46): ACCEPT WITH CHANGES - split proposal withdrawn (accepted); GitHub Actions TEST recorder approved (isolated, read-only, parallel to the laptop, item-by-item comparison, failed/delayed/missing runs logged); before GitHub data may certify a day: >=10 consecutive good nights, no unexplained gaps, correct Tier 1/2, candidate-list equivalence, pre-open freshness check, fail-closed otherwise; fail-closed unchanged; priorities: 1 fix the overnight stop without relying on Amit, 2 GH recorder, 3 V6 when a complete day exists, 4 tick-spike logger. Next R-032.

## RULE 0z2 (owner 28 Dec 01:16, via HQ-20261228-2) - SAY EXACTLY WHAT CLAUDE CANNOT DO + PROMPT AMIT
Whenever a step needs Amit's hands (open the Copilot app, log in, click Allow, keep the laptop on, paste something), say in ONE line exactly what Claude cannot do and give the exact action, at the moment it is needed - never buried, never assumed done. Open items are listed as 'WAITING FOR AMIT' in v01/mailbox/STATUS.md until done.
- R-032 (28 Dec 16:16): 22 Dec NOT a certified V6 day (config FAIL) - its 3 Tier 2 trades kept as PROVISIONAL (+3.87R); every infra change must update manifest + version record + verification together; GitHub schedule test STOPPED (2/52 before midnight), findings archived; coverage: option (ii) now (certify only fully covered days, fail-closed) + investigate an independent always-available recorder (cloud / always-on device / event-recovery) with reliability, completeness, monthly cost, setup, security, recovery - no paid infra without Amit's approval; Alpha #1 passing V6 != V1, parallel research (Track B) resumes now; Track C: recorder comparison, atomic manifest updates, tick-spike logger, mailbox. Next R-033.

## RULE 0z3 (owner 28 Dec 12:00, via HQ-20261228-6) - ONLY AMIT'S OWN WORDS ARE HIS DECISIONS
A decision counts as Amit's only if he typed it himself. Claude never writes paste-ready text in Amit's voice stating a decision. Every suggestion is marked 'SUGGESTION - Amit decides'. Every decision in V0.1 files is labelled COPILOT (R-packet), AMIT (his words + time) or CLAUDE SUGGESTION - NOT DECIDED. Amit writes 'not decided' -> reverted at once.

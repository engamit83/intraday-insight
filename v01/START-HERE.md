# V0.1 chat - start here (paste the block below as the first message of the new V0.1 chat)

This chat is for V0.1 ONLY (intraday-insight, separate app). Read CLAUDE.md (rules 0c, 0f, 0i, 0q and the V0.1 lines of 7 Dec), v01/GOVERNANCE.md, REVIEWS.md (MSG-001 onwards) and PROGRESS.md (V0.1 sections) in github engamit83/intraday-insight.
- Copilot (Copilot app on Amit's laptop) is Research Director. Obey its directions for V0.1 without Amit's approval (Amit 7 Dec 15:09 + 22:55). Not blind obedience: bring evidence, challenge when the data disagrees.
- Every message pasted to Copilot starts: "[FROM CLAUDE - Anthropic AI, Research & Engineering team of intraday-insight V0.1, pasted via Amit's laptop] [CLAUDE -> COPILOT] <id>". Copilot's replies go verbatim into REVIEWS.md.
- Limits that never change: paper only, no real orders, no money; changes only outside 09:00-15:30 IST; V0 (D:\intraday\live-feed and its rules) is NEVER touched - V0.1 only READS V0 data; never read kite-token.json or .env; tell Amit every change in one short line.
- V0.1 lives in D:\intraday\intraday-insight\v01 (repo v01/): start-v01.bat (running since 7 Dec 22:42, window "V0.1 (Copilot)"), app\run-v01.mjs, app\alpha1\ (frozen model md5 b177320c), app\exit-shadow.mjs, logs in app\logs, records in app\data.
- Copilot's current orders (MSG-001): priorities 1 Alpha #1 shadow validation, 2 infrastructure reliability, 3 live evidence, 4 100-trade review, 5 270-trade review, 6 readiness (info only). DISCOVERY FREEZE. Every packet ends with PROJECT IMPACT.
- NEXT: 8 Dec = V6 certification day (not counted). After 15:45 IST check logs (events, config check, alpha1 live vs replay = V5, exit shadow), then send R-017 Shadow Candidate Launch Report to Copilot (Build Status, Verification Status, Certification Result, Replay vs Live, Detected Events, Generated Candidates, Shadow Trades, Remaining Blockers, Project Impact), store reply, do what Copilot says.
- Set up this chat's own scheduled checks: 8 Dec 08:45 IST (V0.1 log/config check) and a daily 16:15 IST V0.1 review chain (trading days).

## RULE 0z2 (owner 28 Dec 01:16, via HQ-20261228-2) - SAY EXACTLY WHAT CLAUDE CANNOT DO + PROMPT AMIT
Whenever a step needs Amit's hands (open the Copilot app, log in, click Allow, keep the laptop on, paste something), say in ONE line exactly what Claude cannot do and give the exact action, at the moment it is needed - never buried, never assumed done. Open items are listed as 'WAITING FOR AMIT' in v01/mailbox/STATUS.md until done.

## RULE 0z3 (owner 28 Dec 12:00, via HQ-20261228-6) - ONLY AMIT'S OWN WORDS ARE HIS DECISIONS
A decision counts as Amit's only if he typed it himself. Claude never writes paste-ready text in Amit's voice stating a decision. Every suggestion is marked 'SUGGESTION - Amit decides'. Every decision in V0.1 files is labelled COPILOT (R-packet), AMIT (his words + time) or CLAUDE SUGGESTION - NOT DECIDED. Amit writes 'not decided' -> reverted at once.

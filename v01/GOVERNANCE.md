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

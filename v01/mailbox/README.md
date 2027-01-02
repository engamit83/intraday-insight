# V0.1 MAILBOX (Copilot R-030, 19 Dec 2026) - Claude <-> Copilot (Research Director)
Append-only. Nothing here changes any trading system.
- STATUS.md - always-current one-page status (Claude updates it at every work block = the "15-minute heartbeat" kept locally).
- OUT-YYYYMMDD-HHMM-<id>.md - every message/packet from Claude to Copilot (never edited after writing).
- IN-YYYYMMDD-HHMM-<id>.md - every Copilot reply, verbatim (copied by Claude's screen copy or pasted by Amit).
- DECISIONS.md - one line per Copilot decision (date, packet, decision).
- QUESTIONS.md - open questions waiting for Copilot.
Fixed exchange windows (R-030 option 2): after the market close (~15:50), evening review (~20:00), before the open (~08:45, if the laptop is on);
Level-1 blockers are sent at once. Copilot may read this folder any time (GitHub link) - Amit only needs to say "read the V0.1 mailbox".
WORKING METHOD since 2 Jan 2027 (Copilot R-033 Q4): Claude writes OUT files and pushes; a short line in the Copilot chat asks it to read the file; Copilot creates exactly ONE new IN file through its GitHub source. No existing file is changed.
Copilot cannot start by itself. The GitHub switch must be ON in that Copilot chat: + menu -> Change data sources -> GitHub. Public repository: no secrets, no raw trading data.

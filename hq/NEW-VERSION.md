# How HQ creates a new version (vNN)
1. Write down with Amit (short): goal of the version, what is fixed (paper only, intraday?, data it may use), who directs it (Amit / Claude / Copilot / other), what it may reuse from other versions (copy, never change them).
2. Create folder vNN/ with START-HERE.md (role, read order, rules, first steps, report format), and DIRECTIVE.md if it has its own mission text.
3. Create hq/mailbox/VNN.md (empty, header only).
4. Add a dated owner line to CLAUDE.md ("Owner DD Mon HH:MM (VNN): ...") with the fixed limits.
5. Commit + push; copy CLAUDE.md + vNN/*.md to the laptop (D:\intraday\intraday-insight) when the laptop is linked (rule 0c).
6. Session: either Amit opens a new chat and types: `read vNN/START-HERE.md in engamit83/intraday-insight` - or HQ creates a scheduled session (create_trigger; laptop folders only if needed; usage rule).
7. Log it in hq/LOG.md and tell Amit in 2-3 lines.

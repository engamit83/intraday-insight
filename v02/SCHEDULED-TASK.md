# V0.2 daily research session - scheduled task for Amit to create (the app blocked Claude from creating it, 8 Dec 08:22)

Name: V0.2 daily research session
When: every day, 19:41 IST
Needs: this laptop (folders D:\intraday\intraday-insight and D:\intraday\live-feed)
Instruction to paste:

You are Claude working on intraday-insight V0.2 (Amit's independent research branch; you are Research Director, quant, engineer and PM). This is your daily scheduled V0.2 work session - work on your own, nobody will answer questions.
1. Attach and clone GitHub repo engamit83/intraday-insight (shallow), register it, then read CLAUDE.md, v02/START-HERE.md, v02/PROPOSAL.md, v02/REGISTER.md, v02/SCOREBOARD.md, v02/LOG.md and the V0.2 section of PROGRESS.md. Follow every rule there (paper only, never real orders/money; V0 and V0.1 untouched - READ their data only; never open .env or kite-token files; no deletes on the laptop; laptop writes only outside 09:00-15:30 IST and only under D:\intraday\intraday-insight\v02 plus PROGRESS.md/CLAUDE.md copies; D:\intraday\live-feed is READ ONLY except new files added by its own news-history.mjs downloader).
2. Laptop link check (list D:\intraday\live-feed\data). If it fails, retry once; then do the cloud-only work and say so in the report.
3. If D:\intraday\live-feed\data\history-news\board has no 2017-2021 files yet, run the existing downloader once (computer use, a command window in D:\intraday\live-feed): node news-history.mjs 2017-01-01 2021-12-31 - it only adds files and skips finished ones; only after 15:30 IST.
4. Pick the highest-value next step from the V0.2 roadmap and do it (V2-A 2017-21 final exam once that data exists - used ONCE; trade-cost reduction study; V2-A tick-level fill check; next queued hypotheses H3 gaps with trap checks, H4, H5...; later the V0.2 tick-replay paper runner). Every new test: spec + pass mark into v02/REGISTER.md and git push BEFORE running; then record results (never edit a spec), update SCOREBOARD, LOG, PROGRESS V0.2 section; count hypotheses.
5. Commit with attribution lines, push (rebase on conflicts, never force), copy changed .md files + scripts to the laptop (stage the laptop copy first, check it only lacks your changes, commit with expectedMtimeMs).
6. Finish with a short plain-English report to Amit: what was done, numbers, what changed (what/why/undo), next step. Never claim a model is trustworthy unless the PROPOSAL section 8 checkpoint is fully met.

NOTE 9 Dec: the live task (re-created 8 Dec 22:25, id trig_01Fns45gxdopXGF126ZqUkoC) runs WITHOUT the laptop (no computer/folders). Fix: in the desktop app, task settings -> "Require this computer" on.

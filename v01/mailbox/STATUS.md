# V0.1 STATUS (updated 2026-12-21 15:5x IST by Claude)
- Track A: night 20 Dec NOT covered (last poll 23:55:15, no 23:59 late poll) -> Mon 21 Dec FAILED again. Confirmed 09:20: events-21 FAILED, fallback tier1 58 / tier2 154 record only. 18 + 19 Dec were covered. V6 not started.
  Copilot R-031: P1 find + fix why the laptop stops before 23:59 (no reliance on Amit); P2 GitHub Actions TEST recorder (approved, read-only); P3 V6 on the first complete day.
- Split-coverage idea: WITHDRAWN (Tier 1 = ~97% D-1 evening results announcements).
- Track C: mailbox provisionally operational (R-031 OUT + IN stored); tick-spike logger next.
- Next packet: R-032.
## NEXT (planned 21 Dec 08:5x for the 15:50 block)
- P1 root cause 20 Dec: rss-night run 23:55:15 logged its poll but never the 23:59 late poll; night-shutdown.log ends 23:45 with 'waiting - v01' (no done-v01 marker,
  so NOT our shutdown task); no 00:00 entry -> the laptop slept / was switched off between ~23:56 and 00:00. Fix idea (no reliance on Amit): rss-night holds a
  'system required' request until its 23:59 poll + the V0.1 RSS task set to 'wake the computer to run'. Build in repo, install after 15:30, backup + undo, tell Amit.
- P2 GitHub Actions TEST recorder (approved): workflow with 4 runs/night (21:47/22:47/23:17/23:41 IST) + manual run, raw RSS snapshots to v01/night-gh/DATE/, no secrets.
- Side note: on 20 Dec 00:10-00:40 the NSE RSS returned 0 items (empty right after midnight).
## DONE 21 Dec 15:5x
- P1 installed: rss-night.mjs 'awake hold' (laptop md5 e506630f; backup rss-night-before-awake.mjs 4ab5613e; undo = copy back). Evening runs 19:00-23:58 hold
  Windows awake 11 min each (no power setting changed). First proof tonight: log line 'awake hold started' + 'late poll ok at 23:59'.
- P2 live: .github/workflows/v01-night-rss.yml (21:47/22:47/23:17/23:41 IST + manual). Manual test 15:52 IST: NSE answered GitHub's IP - HTTP 200,
  Online_announcements 619 items, Board_Meetings 5 items -> v01/night-gh/2026-12-21/. Reliability count starts tonight (need >= 10 consecutive nights).
- 21 Dec 19:15 check: awake hold running (19:00 pid 16884, 19:10 pid 15768), polls ok. Proof that matters = tonight's 'late poll ok at 23:59' (checked Tue 08:50).
## 22 Dec 08:5x - MILESTONE: FIRST ADMISSIBLE ALPHA #1 DAY
- Laptop night 21 Dec: awake hold ran 23x, 'late poll ok at 23:59', marker written. events 22 Dec: FALLBACK USED as the event list, night coverage OK, tier1 51 / tier2 95.
  => Tue 22 Dec = first day the Alpha #1 shadow is admissible (V6 can start on it).
- GitHub recorder night 1: FAIL - all 4 runs 6h03m-6h42m late (ran 04:29-05:54 IST, after midnight; only 5 new-day items). Extra hourly probes added for the delay curve.
- 23 Dec 15:5x: night 22 Dec FAILED (laptop down 23:30-23:40 despite awake hold; likely manual off). 23 Dec not admissible. R-032 waits for the Copilot app.
- 24 Dec 15:5x: night 23 Dec FAILED (down 23:50-23:59). Nights covered 1/4. R-032 unsent (Copilot app closed).
- 27 Dec: nights 24-26 MISSED; 28 Dec cannot count. Coverage 1/7 nights. R-032 waiting for the Copilot app.
## WAITING FOR AMIT (rule 0z2) - updated 28 Dec 08:5x
1. DONE 28 Dec 16:1x - R-032 sent (Copilot app opened by Amit). Keep the Copilot app open for later packets.
2. Keep the laptop ON past 00:00 every night incl. weekends/holidays (night coverage). 1 night of 21 Dec-26 Dec covered; 27 Dec covered.
3. Decide: laptop stays on at night, or a paid always-on device/server for the night recorder.
## 28 Dec 16:2x - Copilot R-032: 22 Dec not certified (provisional +3.87R kept); GH schedule stopped; next = recorder options comparison (cloud / always-on device / recovery) for R-033; Track B discovery resumes; tick-spike logger.
## 28 Dec 19:4x - Recorder options compared (discovery/RECORDER-OPTIONS.md): suggestion AWS Lambda Mumbai (Rs 0 expected, needs Amit's account), stop-gap long GitHub job (needs Copilot OK). NOT DECIDED. R-033 draft started. Exact R-032 as-sent text added.
## 28 Dec 19:4x - MAILBOX-TEST-1 FAILED: Copilot cannot read or write the GitHub mailbox. Screen-paste stays.
## WAITING FOR AMIT (28 Dec 19:4x) - AMIT 19:40: 'no i want u both to communicate directly'. Copilot app -> Settings -> Sources -> GitHub -> Connect (his sign-in; not connected yet). Then repeat the mailbox test (read code, write a reply file only under v01/mailbox). No Cowork/scheduled tasks visible in his app; the settings menu offers an upgrade to Premium.
## 29 Dec 08:5x - night 28 Dec MISSED (laptop off after 21:30) -> 29 Dec not admissible. Certified V6 days: 0. Nights covered since the 21 Dec fix: 2 of 8 (21, 27 Dec). WAITING FOR AMIT: GitHub connect in Copilot; AWS account yes/no; laptop on past midnight.
## 29 Dec 16:xx - Track C: spike logger v1 built + checked on one partial day (code check only). Track B: 4 next ideas with pass marks (discovery/TRACKB-NEXT-IDEAS.md), nothing run. R-033 draft updated, unsent (needs the Copilot app). WAITING FOR AMIT: unchanged (see 29 Dec 08:5x).
## 30 Dec 08:5x - night 29 Dec COVERED, config OK -> 30 Dec ADMISSIBLE (T1 22 / T2 89): the first day that can be certified (22 Dec was excluded for its config check). Result after the close. Nights covered since 21 Dec: 3 of 9. Certified days still 0. WAITING FOR AMIT: GitHub connect in Copilot; Copilot app open for R-033; laptop on past midnight; AWS account or old phone.
## 30 Dec 15:5x - 30 Dec MEETS ALL V6 CONDITIONS (first day; replay = live identical) - Copilot to confirm in R-033. 1 trade: CGCL BUY Tier 2 -1.17R. Tier 1: 0 trades. R-033 ready, unsent (Copilot app not running). WAITING FOR AMIT: open the Copilot app + Allow; GitHub connect; laptop on past midnight; AWS account or old phone.
## 31 Dec 08:46 - laptop NOT linked (2 tries): night 30 Dec + today's config UNKNOWN, R-033 not sent. Retry 09:15. Laptop copy of this line pending. WAITING FOR AMIT: laptop on + Claude app open.
## 31 Dec 09:16 - laptop linked again. Night 30 Dec MISSED (last poll 23:00, no late poll; no done-v01 marker and no shutdown-started file for 30 Dec, so not our shutdown task) -> 31 Dec not admissible, no Alpha #1 trades. Nights covered since 21 Dec: 3 of 10. Certified days 0; 30 Dec PROVISIONAL (feed outage 11:19-11:41 during the CGCL trade, found 31 Dec), Copilot decides. R-033 unsent.
## 1 Jan 08:46 - Night 31 Dec MISSED (last poll 18:30) -> 1 Jan not admissible, no Alpha #1 trades. Nights covered since 21 Dec: 3 of 11. Certified days 0. Second infrastructure problem: laptop internet drops in market hours on 24, 28, 29, 30, 31 Dec (V0 logs; 2-22 min). Monday 4 Jan needs the nights of 1, 2 and 3 Jan. R-033 unsent (Copilot closed).
## 2 Jan 14:0x - MAILBOX WORKS BOTH WAYS (AMIT connected GitHub). R-033 sent + answered through GitHub: 30 Dec does not count; certified days 0; feed-continuity check joins V6; S13 data gate approved (no backtest); long GitHub job refused. 1 Jan night COVERED (4 of 12). NEXT: R-034 work. WAITING FOR AMIT: laptop on + online past midnight tonight and Sunday; AWS account or old phone; router check.
## 2 Jan 14:4x - AMIT 13:55 'do it now': feed-check built + tested + installed (run-v01 + MANIFEST together), outage cause found, S13 source found (gate not passed), recorder page, spike logger net columns confirmed. R-034 written.
## 2 Jan 14:2x - R-034 ANSWERED (Copilot, through GitHub). Price-gap check v2 installed (separate verdicts). NEXT for R-035: internet-drop logger + backup-line proposal; exact recorder account request; S13 one bounded session; spike ties; masked-day study. The 17:00 block today uses THIS list (its stored text is older).
## 2 Jan 17:1x - R-035 work done: net-log.mjs (internet-drop logger, first run Mon 4 Jan), S13 bounded session (proposed ON HOLD), spike logger on 3 full days (no usable move after costs so far), recorder request. Packet OUT-20270102-1710-R-035.md written. Supervisor now restarts itself when its file changes; the copy in memory is still the OLD one -> laptop restart needed before Mon 08:30 (else no net-log and no automatic feed-check that day; feed-check then done by hand here).
## 2 Jan 19:3x - R-035 SENT + ANSWERED through GitHub (about 2 min). Done tonight: S14 gate = ON HOLD (24 liquid events of 82, 100 needed); S9 source found, gate open; spike logger v1.1 (quote age, flags); LOST-DAYS.md; V0-RECONNECT-PROPOSAL.md; RECORDER-PERMISSION-REQUEST.md. NEXT: S9 list (10 releases); Mon 4 Jan 08:45 nights + logger; then R-036. WAITING FOR AMIT: laptop on past midnight Sat + Sun; restart Mon before 08:30; Cloudflare account; second internet line.

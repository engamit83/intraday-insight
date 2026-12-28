# APP BUILD - daily tracker (V0)  - owner 13 Dec 2026 20:45: "take up the job ... do 5 credit work daily ... I will track"

Goal: multi-user-ready app, ANY BROKER per user (owner 13 Dec 21:40: one adapter per broker - Zerodha + Sharekhan first, others added one by one) (Amit + wife + parents), every screen real and working, phone-friendly,
per-user broker connect, paper/real switch (OFF = paper, ON = real with extra confirmation - only the user turns it on, never Claude).
Hard limits: trading rules + live paper trading never stop or change; laptop engine changes only outside 09:00-15:30 with backup + undo;
max 5 Lovable credits a day (free plan = 30 a month); code written in GitHub (free); Amit told every change.

## Steps
| # | Step | Lovable credits | Status |
|---|------|-----------------|--------|
| 1 | Security fix (Lovable "Fix all", 5 findings) | free | DONE 14 Dec 16:55: 4 of 5 fixed; 5th = disable sign-ups -> left open (owner keeps Sign Up) |
| 1b | PRIORITY (owner 13 Dec 21:31): Zerodha login from the phone - deploy kite_session table + kite-auth + updated feed-gateway (code ready since 12 Dec); then Amit adds KITE_API_KEY / KITE_API_SECRET in Lovable secrets + the redirect URL in the Kite developer console; test from the phone | 2-4 | DONE 14 Dec 18:01 (deployed); 28 Dec 17:42 Amit added KITE_API_KEY + KITE_API_SECRET in Lovable Cloud Secrets (names checked) + Kite redirect URL -> kite-auth; ?start=1 opens Zerodha's login page with a valid key (checked 17:4x). First real phone login = Tue 29 Dec morning (after 06:00) |
| 1b | PRIORITY (owner 13 Dec 21:31): Zerodha login from the phone - deploy kite-auth + kite_session table + feed-gateway (same day as step 1 if credits allow) | 3-4 | 14 Dec 16:30 |
| 1c | BOTH FEED LINES (owner 13 Dec 21:37): feed uses whichever broker is logged in today (Zerodha first if both, Sharekhan as automatic backup); laptop feed.mjs change, tested on replay, installed outside market hours with backup + undo; Sharekhan login works via the existing Connect Sharekhan (check Amit's Sharekhan API is still active) | 0-1 | to do (after 1b) |
| 2 | Laptop sends each trade + day result to Lovable (per user); trim live prices to a few days | 2-3 | to do |
| 3 | Fix the Lovable preview build | 1-2 | to do |
| 4 | Screens one by one with real data, phone-friendly (GitHub Pages, no credits) | 0 | to do |
| 5 | Zerodha Connect per user (phone login for Amit done in 1b) | 2-3 | to do |
| 6 | Phone alerts (trade in/out, feed off) | 2-3 | to do |
| 7 | Paper/Real switch per user + daily limits + one-tap STOP (tested on paper only) | 4-6 | to do |
| 8 | Real-order connection per broker (built + tested on paper; switch ON = user only, after legal check) | 4-6 | to do |
| 9 | Engine to a cloud server (later, owner decides) | 0 | later |

## Daily log (newest last)
- 13 Dec: plan agreed; Lovable read-only audit done; Fix-all tried -> credits used up (upgrade popup cancelled, nothing bought).
- 13 Dec 21:31: owner asked Zerodha phone login first -> step 1b moved to day 1 (14 Dec). Amit's one-time part after deploy: add Lovable secrets KITE_API_KEY + KITE_API_SECRET, set the Kite app redirect URL (Claude gives the exact URL).
- 13 Dec 21:31: owner asked Zerodha phone login first -> step 1b moved up, done right after the free security fix on 14 Dec.
- 13 Dec 21:37: owner wants both feed lines active (Sharekhan or Zerodha, whichever is logged in) -> step 1c added after the phone login.
- 14 Dec 16:30: day-1 block SKIPPED - laptop unreachable from ~14:00 (Lovable runs in the laptop's browser). Catch-up tries 18:00 / 20:00, else 15 Dec 16:30.
- 14 Dec 18:0x: step 1 done (4/5, sign-up kept), step 1b deployed; Amit's part sent (secrets + redirect URL). Check feed-gateway still works at the 15 Dec 09:17 check (live_candles + no gateway errors).
- 28 Dec 16:3x: owner "start using lovable and start making the changes we had decided". Daily blocks had stopped after 14 Dec (not resumed after the 18 Dec usage stop) - restarting now. Lovable in the laptop's built-in browser is signed out -> WAITING FOR AMIT: sign in to Lovable there (Google). Then: check credits, check step 1b secrets (KITE_API_KEY/SECRET + redirect URL), next step 1c / 2.
- 28 Dec 17:2x: Lovable CONNECTOR connected (Amit). Workspace "Amit's Lovable" = FREE plan -> the connector CANNOT read the credit balance (402 on Free). Free checks done (0 credits): project "Intraday Insight" 0b7f6ea9; last Lovable chat 14 Dec; kite_session table exists but 0 rows (phone login never used - KITE secrets/redirect still Amit's part); live_candles 1,860,932 rows, newest 10 Nov (stale - step 2 trims it). No credit-using work given yet (rule 28 Dec 17:10: check credits first) - WAITING FOR AMIT: credit balance (Lovable top-left) or browser sign-in.
- 28 Dec 17:4x: step 1b finished by Amit (secrets + redirect URL). Check: kite-auth?start=1 -> Zerodha login page OK. Full test = Amit's phone login Tue 29 Dec after 06:00; 08:50 check sees whether the laptop got the token. 0 Lovable credits used today.
- 28 Dec 17:5x CREDITS (Lovable Usage page, read in the laptop browser): "5 daily credits left"; last 30 days 24.9 credits used = Run 15.6 (hosting/background) + Build 9.3; warning "Credit balance is low". Cause of Run use found (free read): 2 OLD server jobs from the v4 server engine still run EVERY MINUTE 08:30-16:29 IST weekdays (cron scout-v4-every-minute -> scout-signals, paper-trader-every-minute -> paper-trader); V0 trades on the laptop, not with these. CLAUDE SUGGESTION - NOT DECIDED: switch these 2 jobs off (free, undo = switch on again) before spending build credits. Asked Amit.
- 28 Dec 17:56: AMIT "ok" (17:55) -> cron jobs scout-v4-every-minute + paper-trader-every-minute set active=false (cron.alter_job, 0 credits). scrip-master-sync-weekdays (once a day 08:45) left on. UNDO: select cron.alter_job(jobid, active := true) from cron.job where jobname in ('scout-v4-every-minute','paper-trader-every-minute'). Check in a few days that Run credits fall.
- 28 Dec 18:0x (AMIT "ok do as u suggest, we have 5 credits" 17:59): ONE Lovable message, cost 1.5 credits. (a) BUILD FIXED (step 3 DONE): cause = package-lock.json missing two Lovable build packages (npm ci failed on every GitHub push); only package-lock.json changed (commit a63689e); preview "build OK". (b) Settings page: new "Zerodha (Kite) Login" card (code by Claude in GitHub 7925a72, free): status line (Logged in today hh:mm / Not logged in today) + Connect Zerodha button (opens kite-auth?start=1). kite-auth redeployed with ?status=1 (JSON: saved_at + logged_in_today, never the token). Step 5 (Zerodha connect) partly done for Amit; per-user version later. Credits left today ~3.5.
- 28 Dec 18:11: FIRST PHONE LOGIN WORKED (Amit) - kite_session saved 18:11:44 IST, user MOG262, token stored encrypted. Step 1b fully DONE. Laptop pickup is tested at the Tue 29 Dec 09:17 check (feed starts ~09:00).

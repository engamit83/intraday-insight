# FINDINGS - V0.1 important discoveries (owner 14 Dec 09:08 rule: register every important finding the same day; read before answering what we found)
Evidence: [OLD] = 2022-26 daily/minute data; [LIVE] = recorded live days; [TICK] = live ticks. Full detail: v01/discovery/*, REVIEWS.md.

## SELECTION (which stocks move)
- F1 (R-003) 09:15 engine predicts SIZE of the day's move (AUC 0.80 out of sample, top-1% movers); DIRECTION ~50%. [OLD]
- F2 (R-005..R-013) Alpha #1 = results event + engine top 20 -> t 4.5-4.6 (2023-26), positive skew. Only validated candidate; live V6 pending. [OLD]
- F3 (R-021/R-022) engine top 20 misses 69.6% of top movers; misses are mostly TIMING (news during the session), not missing information. [OLD]
## END-OF-DAY DATA FAMILIES - ALL PROVEN FALSE for picking tomorrow's big movers (Stage 1, pass = 3x lift)
- F4 S2 delivery shock 1.40x | S3 results day+1 3.16x but engine already has it (1.45x in top 20) | S3b 2.87x | S5 ex-dates 1.19x | S10 sector wave 1.48x. [OLD, 12 Dec]
- F5 S7 futures OI build-up 1.18x | S12 option activity 1.26x (3.4x only inside low-volatility stocks) | S6 price bands 2.10x (tightened 7.9x, n=143) |
  S11 FII index futures -> Nifty direction 50.1% (coin flip). [OLD, 13 Dec]
- F6 (R-026/R-027) the reachable end-of-day data space is practically exhausted; insider/SAST/pledge/short-selling/ASM data blocked or unavailable.
## TIMING (latency audit v1, 14 Dec)
- F7 NSE publishes a filing ~24 s (median) after upload; our news recorder sees it ~4 min later (polling) = the biggest controllable delay. [LIVE, 2,450 items]
- F8 Big-move announcements (>=1% in 30 min, n=17): 7% of the move done at +1 min, 44% at +5 min (random minutes: 4% / 15%); ~37% already done when we see it. [LIVE, small sample]
- F8b (tick check, n=9 big-move filings): ~0% of the move in the first 2 min after publication, 60% by 5 min; our recorder saw them 2-13 min late -> a 15-30 s poll would be early enough. [TICK, tiny sample]
## INFRASTRUCTURE
- F10 (18 Dec) 13-17 Dec: the laptop was off/asleep before 23:59 every night -> 5 days fail-closed in a row, V6 not started. Night coverage depends entirely on the laptop staying on past midnight.
- F9 NSE RSS holds only today's items -> a 23:59 poll is needed every night; a missed night makes the next day fail closed (13 Dec night: laptop off 23:15 -> 14 Dec no trading). Copilot: keep fail-closed.
- F11 (20 Dec): Results board meetings of liquid stocks are intimated >= 2 working days ahead in 99.8% of cases (6,556, 2023-26) [FACT]; but NSE RSS is today-only, so intimations published while the laptop is off are lost (22:00-24:00 = 2.8%, weekends 4.7%). [v01/discovery/A1-SPLIT-TEST.md] CORRECTION 20:1x: Alpha #1 Tier 1 is ~97% results ANNOUNCED on D-1 evening (18 Dec 35/36), so the lead-time fact does not remove the night-poll need.
- F12 (21 Dec): NSE's public archive RSS answers GitHub Actions (cloud) IPs: manual run 15:52 IST HTTP 200, 619 announcements + 5 board meetings [FACT, 1 run]. Schedule reliability still to be measured (>= 10 nights).
- F13 (22 Dec): GitHub Actions schedule on this repo ran 6h03m-6h42m late on night 1 (all 4 runs after midnight IST) -> not usable for pre-midnight coverage as scheduled [FACT, 1 night]. Laptop awake hold made the 23:59 poll work (22 Dec first admissible day).
- F14 (28 Dec): Copilot could NOT open the public GitHub mailbox (raw file and folder: no content; check code not returned) and has no GitHub write tool. Exchange stays screen-paste [FACT, 1 test].
- F15 (2 Jan 2027): Copilot CAN read and write the GitHub mailbox once GitHub is connected AND switched on in that chat (code MB-49DA2E5D returned; commits 3128b54, dffb6b0) [FACT, 2 exchanges]. It cannot start on its own. Replaces F14.
- F16 (2 Jan 2027): price-feed gaps hit 7 of the 8 market days 22 Dec-1 Jan (not 23 Dec). Two kinds [V0 feed logs]: full loss of the laptop's internet (29, 30, 31 Dec, 1 Jan: 'ENOTFOUND') and a frozen connection that came back at once after V0's ~2.5-minute wait (22, 24 Dec). Gaps changed NONE of the 4 Alpha #1 trades (checked with Zerodha minute candles).
- F17 (2 Jan 2027): exact IPO lock-in expiry dates are printed in the NSE listing circular of each IPO (proven on 1: LG Electronics, CML/70771) [FACT, 1 case]. SEBI study: ~-3.5% around day 30 when anchors sold a lot, ~0 around day 90 (multi-day, groups known only afterwards).
- F18 (2 Jan 2027): offer-for-sale days are too rare in liquid stocks: 24 of 82 listed events (Sep 2023-Dec 2026, incomplete list) reach Rs 25 cr a day; 100 were required -> S14 ON HOLD [COUNT, no prices].
- F19 (2 Jan 2027): clean days need BOTH fixes: night recording was missing on 7 of 9 market days since 21 Dec and the price feed broke on 7 of 8 checked; fixing only one gives at most 1 clean day [FACT, v01/discovery/LOST-DAYS.md].
- F20 (2 Jan 2027): official releases exist for 9 of 10 half-yearly Nifty index changes 2022-26 (S9 source found; stock-events not counted) [FACT].

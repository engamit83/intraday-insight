# A1 SPLIT-COVERAGE TEST + NIGHT-RECORDER RELIABILITY (Copilot R-030 Q3 + additional) - V0.1 - 20 Dec 2026 11:xx IST
Research only. Nothing live changed. Fail-closed stays. Script: tools/research/v01-a1split/split.py
Data: NSE board-meeting history (data/history-news/board/*.json, 48 files, meetings 30 Dec 2022 - 9 Nov 2026), fields bm_timestamp (= time the intimation was published)
and bm_date (= meeting date). Kept: purpose/description mentions results, intimation not after the meeting; earliest intimation per (symbol, meeting date).
Working days = weekdays minus NSE holidays (holiday list only for 2026 -> 2023-25 counts can be off by one around holidays; affects a handful of cases).
Liquid = median daily turnover >= Rs 25 cr in 2025-26 (493 symbols).

## Q1 Lead time intimation -> results meeting [PROVEN FACT on this history]
| Universe | Meetings | >= 2 working days | 1 day (after close) | 1 day (before close) | same day | share < 2 days |
|---|---|---|---|---|---|---|
| All | 34,206 | 34,013 | 83 | 26 | 84 | 0.56% |
| Liquid >= 25 cr | 6,556 | 6,544 | 5 | 3 | 4 | **0.18% (12 in ~4 years, ~3 a year)** |
Liquid late cases: VEDL 4 Nov 2023, CIPLA 22 Jan 2024 (Sunday intimation), VOLTAS 12 Aug 2024 (Fri 23:26), RELINFRA 14 Feb 2025, M&M 30 Jul 2025, EXIDEIND 24 Sep 2025,
CHENNPETRO 17 Oct 2025, TMCV 13 Nov 2025, KPIGREEN 16 Jan 2026, TITAGARH 13 Feb 2026, TENNIND 30 May 2026, BHARATCOAL 25 Oct 2026 (some same-day ones may be a second
meeting / adjourned meeting rather than the results meeting - not checked one by one).
=> The 2-working-day rule (LODR) holds for 99.8% of liquid results meetings. A Tier 1 list built only from intimations published by D-2 misses ~0.2% of liquid Tier 1 events.

## Q2 BUT: the split rule alone does NOT remove the night dependency [PROVEN FACT + consequence]
Every NSE archive RSS holds TODAY's items only (probe 18 Dec). An intimation published at 22:30 is lost for ever if nothing polls between 22:30 and 23:59 that day -
even though its meeting is days away. Time of publication, liquid results intimations (6,556):
before 15:30 2,040 (31%) | 15:30-20:00 3,870 (59%) | 20:00-22:00 463 (7.1%) | 22:00-23:00 119 (1.8%) | 23:00-24:00 64 (1.0%) | on weekends 307 (4.7%).
So: a laptop that is off after 22:00 loses ~2.8% of liquid Tier 1 events (off after 20:00: ~9.9%); a laptop off on weekends loses another ~4.7%.
What the split rule changes: a missing 23:59 poll on D-1 no longer loses D's Tier 1 (they were published by D-2) - it only loses the events PUBLISHED that evening,
which belong to later days. The miss becomes MEASURABLE and SMALL instead of a full-day FAILED.
Proposed (research) coverage measure: for each trading day D, Tier 1 completeness = share of the evening hours of each publication day (D-k) that were polled,
weighted by the publication-time distribution above. E.g. laptop polled until 22:00 every day incl. weekends -> expected completeness ~97.2%.

## CORRECTION (20 Dec 20:1x, after reading the live event files) - THE SPLIT RULE PREMISE IS MOSTLY WRONG [PROVEN FACT]
Alpha #1 Tier 1 (events.mjs) is built from announcements published between the previous trading day and today. On 18 Dec the fallback Tier 1 had 36 stocks:
35 'ann_res' (results ANNOUNCED, mostly in the evening/night of D-1), 3 management, 1 analyst meet, only 1 'bm_today' (board meeting today).
So ~97% of Tier 1 are evening/night results publications that CANNOT be known at D-2. The 99.8% lead-time fact is true but covers only the ~3% 'meeting today' part.
=> Split coverage does NOT replace the night poll. Night coverage up to 23:59 stays REQUIRED (fail-closed is right). The only real fixes are: keep the laptop polling until
23:59 every night incl. weekends/holidays (works: 18 + 19 Dec 'late poll ok at 23:59'), or an independent recorder (GitHub Actions test, Q4).
Good news: 18 Dec and 19 Dec nights were fully covered (late poll ok 23:59 both). If tonight (20 Dec) also completes, Mon 21 Dec is the FIRST admissible Alpha #1 day.

## Q3 Reconstructed lists vs research list, effect on Alpha #1 trades - superseded by the correction above (no longer needed)
Needs the laptop (rss-night logs, fallback Tier 1 lists 16-18 Dec, V0 news-live NSE-ANN). Laptop not reachable 20 Dec 11:00 (Sunday). Next laptop session:
rebuild Tier 1 for 14-18 Dec from intimations seen by D-2 only vs the fallback lists; and on 2023-26 history, how many Alpha #1 research trades came from the
0.2% late events (expected: almost none -> performance effect ~nil; to be shown with numbers).

## Q4 GitHub Actions as an independent night recorder - reliability assessment (desk research, nothing created)
Facts (GitHub docs, quoted in community reports): scheduled runs are best effort, can be DELAYED under high load (start of every hour is a high-load time) and, if load is high
enough, DROPPED without any failure notice; minimum interval 5 min; runs only from the default branch; new/low-activity repos are reported to get worse delays (8-14 h in one 2026 report,
in the 00:00-08:00 UTC busy window). Our window 20:00-23:59 IST = 14:30-18:29 UTC, outside that worst window but still subject to hourly peaks.
Design that tolerates this (proposal): runs at several non-zero minutes (e.g. 21:47, 22:47, 23:17, 23:41 IST) - each run captures the whole day so far (RSS = today), so one
delayed/dropped run costs nothing as long as ONE run finishes before 00:00 IST; each run commits its file + a heartbeat; the morning check (laptop) treats "no run after 23:00" as missing.
Unknowns (must be tested before relying on it): (a) does NSE's archive server answer GitHub's cloud IPs (NSE often blocks cloud/data-centre IPs) - one manual test run;
(b) delay statistics for OUR repo over >= 10 nights; (c) Actions minutes on a private repo (2,000 free min/month; ~4 runs x 30 nights x ~1 min = ~120 min - fine).
Compliance: same public archive file the laptop already reads, polled 4x per night - far lighter than our daytime polling.
Recommendation: build a TEST workflow (records only into v01/night-gh/, touches no trading system), run 10+ nights in parallel with the laptop, compare item-for-item,
then decide. Needs Copilot OK (R-031) and Amit's GitHub (Actions enabled on his repo - no cost on the free plan within the minutes).

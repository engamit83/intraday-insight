# NIGHT RECORDER OPTIONS (Copilot R-032 Track C) - 28 Dec 2026 19:3x IST
STATUS: CLAUDE SUGGESTION - NOT DECIDED. Nothing built, bought or switched on. Prices from web pages read 28 Dec; no account checked.

## What the recorder must do
[FACT] The NSE archive RSS holds the WHOLE current day (GH snapshots: 21 Dec 15:52 = 619 items back to 00:59; 27 Dec 23:38 = 47 items back to 07:00) and resets after midnight.
So ONE good fetch shortly before 00:00 IST captures the night; a few extra fetches are the safety margin. It must run every calendar night, weekends + holidays too.
Gap in every option: items published between the last fetch and 00:00. Last fetch must be ~23:59 as in rss-night.mjs.

| Option | Reliability | Completeness | Cost / month | Setup | Security | Recovery |
|---|---|---|---|---|---|---|
| A1 AWS Lambda + EventBridge Scheduler (Mumbai) | High expected, UNTESTED by us | Full if NSE answers AWS Mumbai IPs (UNTESTED) | Rs 0 expected (2 fetches x 30 nights is far inside the free tiers: 14M schedules, 1M requests); storage tiny | Medium: AWS account + card by Amit | New account + key to look after; public data only | Several runs before midnight; alert on a miss |
| A2 Lightsail small Linux server (Mumbai) | High, but we must maintain it | as A1 | ~Rs 560 with GST ($5); $3.50 IPv6-only (NSE over IPv6 untested) | Medium-high | Server to patch | Auto restart |
| A3 Separate free Supabase project (pg_cron + edge function) | Medium: free projects pause after low activity for a week | Untested IPs | Rs 0 | Low-medium | Must NOT share V0's project | pg_cron stops if paused |
| A4 Cloudflare Worker cron (free) | Untested | Untested IPs; 10 ms CPU = store raw only | Rs 0 | Low-medium | New account | 5 cron triggers |
| A5 GitHub Actions LONG job: start about midday IST, then loop inside the job until 23:59 | Medium: absorbs the measured 4.5-7h start delay | NSE answered all 52 scheduled runs | Rs 0 (public repo) | Low: no new account | Already in use, no secrets | Two staggered starts; jobs stop at 6h |
| B Always-on device at home (old Android phone, Raspberry Pi) | Depends on power + Wi-Fi | Same home internet as the laptop | ~Rs 0 if one exists | Medium, needs Amit | Home network | Manual |
| C Recover missed days from other public files | - | UNKNOWN | Rs 0 | Research | Public files only | Would repair past nights |

## Notes
- A5 is a DIFFERENT design from the stopped one: the stopped test needed the START to be on time, A5 only needs it to start some time in the afternoon.
  With delays of 4.5-7h, a 12:00 IST start begins ~16:30-19:00. A start before ~18:00 meets the 6h limit before midnight, so a second start (~14:00 -> 18:30-21:00) is needed.
  Risks: GitHub gives no timing promise; dropped runs possible; a long idle data-recording job may not fit GitHub's intended use of Actions (terms to be read first).
  Copilot STOPPED the GitHub schedule in R-032, so A5 is not started without its explicit OK.
- C candidates to look for (public archive files only; the NSE website API stays off limits): dated announcement/board-meeting files on nsearchives, BSE equivalents. None confirmed to exist.
  Already known: NSE archive RSS feeds are today-only (probe 18 Dec), so RSS itself cannot recover a missed night.

## Suggestion (NOT DECIDED)
1. A1 as the main recorder: free on paper and independent of the laptop and of GitHub's delays. Needs Amit to open the account, and a check that NSE answers from there.
2. A5 as the free stop-gap if Copilot agrees.
3. Whichever is chosen: >= 10 nights beside the laptop, item-by-item comparison, fail-closed until then (R-031 Q2).

Pages read: aws.amazon.com/eventbridge/pricing, aws.amazon.com/lambda/pricing, digitalpritam.in/aws-review, supabase.com/kb/faqs/platform/free-project-pausing, developers.cloudflare.com/workers/platform/limits,
docs.github.com/en/actions/reference/usage-limits-billing-and-administration

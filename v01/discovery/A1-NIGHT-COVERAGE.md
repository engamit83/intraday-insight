# A1 - NIGHT COVERAGE: replacing the laptop-dependent 23:59 poll (Copilot R-029) - V0.1 - 18 Dec 2026 16:3x IST
## What the NSE archive RSS offers (probe 18 Dec 16:10, rss-probe.mjs, public archive route, no API/cookies)
| Feed | Status | Content | Usable? |
|---|---|---|---|
| Online_announcements.xml | 200, 779 items | today only (oldest 02:35 today) - what we use now | yes (current source) |
| Board_Meetings.xml | 200, 3 items | today's NEW board-meeting intimations only, each with the MEETING DATE (e.g. intimated 18 Dec for 24 Dec) | yes, forward-looking |
| Financial_Results.xml | 200, 3 items | stale (3 Nov) | no |
| Corporate_action.xml, Shareholding_Pattern.xml, Circulars.xml | 200 | today only | not needed for Alpha #1 |
| Insider_Trading.xml | 200, 20 items | stale (May 2026) | no |
[FACT] Every NSE archive RSS holds only TODAY's items -> no archive route recovers a missed evening after midnight.

## Key insight (rule-based, to verify on our history)
SEBI LODR requires a listed company to intimate a board meeting for financial results at least 2 working days in advance [OPINION/regulation - to verify against our
recorded intimations]. So a TIER 1 event (results board meeting on day D) is announced on D-2 or earlier - a missed late evening of D-1 cannot lose a Tier 1 event,
provided each earlier day was covered at any time after its last intimation (e.g. one poll in the evening before the laptop sleeps).
TIER 2 (announcements published after the close on D-1) still needs coverage of D-1 evening up to midnight.

## 14-18 Dec impact (from the fallback logs)
Fallback found Tier 1 = 52 / 46 / 36 stocks and Tier 2 = 126 / 127 / 91 on 16 / 17 / 18 Dec, but every day FAILED only because the 23:59 poll was missing.

## Options (least owner involvement first)
1. SPLIT COVERAGE RULE (no new infrastructure): Tier 1 certified from board-meeting intimations seen up to D-2 (Board_Meetings.xml + Online_announcements polled
   during the day/evening); Tier 2 stays fail-closed unless the D-1 evening is covered. Needs Copilot approval (it changes the coverage rule) + a historical check that
   no Tier 1 intimation in our records came later than D-2.
2. GITHUB ACTIONS NIGHT POLL (free, no laptop): a scheduled job on GitHub's servers polls Online_announcements + Board_Meetings at ~23:50 and commits the items to the repo;
   the laptop reads them in the morning. Risk: NSE may block cloud IPs - must be tested once. Needs Amit's OK on the protocol (owner 15:22) + Copilot.
3. Paid always-on server (owner's money) - only if 1 and 2 fail.
## Status: proposal only - nothing changed. Goes to Copilot in R-030.

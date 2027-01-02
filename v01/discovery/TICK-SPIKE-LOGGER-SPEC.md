# TICK-SPIKE LOGGER - SPEC (Copilot R-029 approved, R-032 Track C) - written 29 Dec 2026 BEFORE the first run
Purpose: MEASURE only. No entry, no rule, no profit claim. Reads a finished V0 tick file (read-only), after the close.
Uses only ticks up to the spike to detect it; later ticks are used only for the outcome columns.

Spike (first tick where ALL hold, 09:30-15:00, stocks only, price >= 20):
 1 move over the last 60 s >= 0.6% AND >= 5 x that stock's own average 1-minute absolute move earlier today (at least 10 earlier minutes);
 2 volume in the last 60 s >= 3 x its average volume per minute earlier today;
 3 no spike in the same stock in the last 10 minutes.
Logged: time, stock, direction, size of move and volume, seconds the move took (last tick on the other side of half the move), spread, bid/offer quantity, NIFTY's move in the same 60 s,
the latest company filing seen by V0's recorder in the previous 10 minutes, then the result in the spike's direction at +10 s, 30 s, 1, 2, 5, 15 min:
 gross = last price vs spike price; net = buy at the offer / sell at the bid at the spike, close at the opposite side, minus 0.10% costs.
Control: for each spike, one random other stock at the same moment that is NOT spiking, direction = its own last 60 s move, same outcome columns (fixed random seed).
What would justify a hypothesis later (Copilot R-029: events + power, not weeks): >= 300 spikes on >= 15 days, days split into build / untouched halves, and the continuation at a horizon beating the control.
These thresholds are fixed now and are not tuned on results. Any change = new version, logged.

## FIRST TEST (29 Dec, one small file: 11 Dec, 09:15-09:50 only, 670,095 ticks, 515 symbols)
Code: v01/spike/spike-log.mjs. Runs in 1.4 s; same output on a second run; 25 spikes + 25 controls. The g-columns (last price) of all 25 spikes recomputed with separate Python code: 0 mismatches.
The net columns, detection rule and controls were NOT recomputed separately. No filing matched a spike: 5 identifiable filings fell in 09:20-09:50, none in a stock we stream (so the link is untested on a real match).
Result columns are 25 events in 20 minutes of one morning = a code check, NOT evidence for or against anything.
Known limits: filings are matched by the RSS publication time and only when the link carries the symbol; outcomes near the file's end stay empty; no depth beyond the best bid/offer in this file.
Next: 2-3 full days, one per evening (each ~115 MB, Amit told first), then all recorded days in the same way.

## QUALITY CHECK 2 Jan 2027 (11 Dec file, separate Python code)
Detection: the same 25 spikes found independently. Net columns: 50 of 50 rows match (25 spikes + 25 controls). Gross columns: 48 of 50; the other 2 are controls that had another tick in the same millisecond,
where file order decides which price is "now" (logger uses file order, the check used the last one). Choice of the control stock itself was not re-derived. Still one partial morning: no market claim.

## 3 FULL DAYS, 2 Jan 2027 (22 Dec, 30 Dec, 1 Jan; limits unchanged) - DESCRIPTIVE, 3 of the 15 days required
1,290 spikes, 1,290 controls. Moments whose 15 minutes touch a price gap are left out of the averages (both groups).
Left after that: 1,195 + 1,195. Average move in the spike direction after 1 / 5 / 15 min: -0.022% / -0.030% / -0.019% (controls -0.008% / -0.004% / -0.004%); after spread + 0.10% costs: -0.122% / -0.124% / -0.110%. No significance test. Ties: rule fixed = the file's own order decides which price is 'now' (repeatable); the 2 open differences of 11 Dec came from the checker using the other order.
Net columns and controls were re-checked only on 11 Dec, not on these three days.

## v1.1, 2 Jan 2027 (Copilot R-035 Q2) - detection and limits UNCHANGED
Added columns: age of the quote at the spike and at each horizon. The old 27 columns are identical on all 3 full days. New spike-summary.py keeps every spike and shows the flags.
Flags, 1,290 spikes: 96 near a feed gap, 34 with a quote older than 10 s (at the spike or 5 min later), 2 without a usable price.
Move after 5 min: all -0.039%, no gap -0.029%, no gap + fresh quote -0.025%. After costs, all: -0.132%. Negative on each of the 3 days. Still 3 of 15 days, descriptive.

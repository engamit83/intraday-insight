# S14 OFFER-FOR-SALE (OFS) DAYS - DATA GATE (Copilot R-035 Q3) - written 2 Jan 2027 19:1x, BEFORE counting events and before any price is looked at
Data only. No entries, no returns. An entry test needs a passed gate AND a separate Copilot approval.
EVENT = first bidding day (T, non-retail) of an OFS in a stock listed on NSE. Second day (T+1, retail) is recorded apart.
GATE (all must hold; fixed now):
 1 Coverage: an event list for 2022-2026 that can be rebuilt from a named source, >= 95% of months present; >= 20 events checked against the exchange notice, >= 90% agree on date AND floor price.
 2 Publication time of the seller's notice known for >= 90% of events, from the exchange filing itself. Rule text says by 17:00 on T-1; the rule is NOT used in place of the real time.
 3 >= 100 events left after: 20-day average turnover >= Rs 25 cr before T, series EQ (not trade-for-trade), not in a 5% band, intraday selling possible.
 4 Floor price vs last close before the notice recorded for every event.
 5 Matched control defined: same stock size and turnover group, same day, no OFS within 5 trading days.
 6 Counted by independent (stock, event) and by day; same-day events form one cluster.
FAIL of 1 or 3 -> ON HOLD, event list kept. Missing data is listed, never filled in.

## RESULT 2 Jan 2027 19:3x -> ON HOLD (items 1 and 3 fail by the rule above). No price was looked at.
Sources: Zerodha monthly OFS bulletins (Z), Chittorgarh yearly lists (C; 2025 = 32 records, 2026 = 33, 25 visible each; 2022-24 empty), one news report (N). List: S14-EVENTS-PARTIAL.csv.
Events listed: 82 (Sep 2023 - Dec 2026, incomplete; 2022 to Aug 2023 not collected). Traded-value data found for 56. LIQUID (>= Rs 25 cr, 20-day average before T): 24 = 3 (part of 2023) + 4 (part of 2024) + 5 (2025) + 12 (2026).
 SAIL (Dec 2026) uses traded value up to early Nov 2026, the end of our file. Most offers are in tiny companies. At about 5-12 liquid events a year, 2022-26 cannot be expected to reach 100.
 No data for 26 events: mostly BSE-only or trusts, some may be symbol-name mismatches (not resolved).
Not done: check against exchange notices, real publication time, intraday-selling proof, controls. Not needed once item 3 fails.
Outside support for 'few events': a published study of floor-price leakage used 39 OFS cases for Mar 2012-Jul 2023.
Restart only if the event window is widened (before 2022) by a new, separately written rule. The pass mark is NOT lowered.

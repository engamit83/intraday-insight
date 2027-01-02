# S9 INDEX REBALANCING DAYS - DATA GATE (next in queue, Copilot R-035 Q3) - written 2 Jan 2027 19:2x, before counting. Data only, no prices, no entries.
EVENT = last trading day before a Nifty index change takes effect (index funds trade near that close). Inclusion = forced buying, exclusion = forced selling.
GATE (fixed now): 1 official NSE Indices announcement for every scheduled change 2022-2026, with announcement date AND effective date; 2 >= 8 dates (few dates: statistics by DATE, never by stock);
 3 >= 200 stock-events with 20-day turnover >= Rs 25 cr, not trade-for-trade; 4 announcement known before the entry day; 5 control: same-size stocks, same day, no index change.
FAIL -> ON HOLD.

## FIRST LOOK 2 Jan 2027 19:3x: source FOUND, gate OPEN (not passed, not failed)
Official NSE Indices press releases (niftyindices.com/Press_Release, also nsearchives). Half-yearly broad-index changes found, by announcement date:
 2022: 24 Feb, 1 Sep | 2023: 17 Feb, 17 Aug (effective 29 Sep) | 2024: 28 Feb (effective 28 Mar), 23 Aug (30 Sep) | 2025: 21 Feb, AUGUST NOT FOUND YET | 2026: 23 Feb (30 Mar), 10 Aug (30 Sep; release number to be confirmed).
Item 2: 9 of 10 dates found -> >= 8 met once their effective dates are all read. Item 4: known weeks ahead, where both dates are read.
Item 3: NOT counted. One date can hold many names (Aug 2026: 33 in and 33 out of Smallcap 250), so 200 stock-events is plausible, not shown.
TRAPS: later corrections exist (IREDA March 2024, Vodafone Idea Sept 2024: change revoked) -> the last release before the effective date decides. The same stock moving between indices can have opposite flows -> net flow per stock needed.
WEAKNESS: only about 10 dates. Statistics by date will be weak whatever the number of stocks.
NEXT: read the 10 releases, build the list, count liquid stock-events. No prices.

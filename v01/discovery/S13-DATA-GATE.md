# S13 IPO LOCK-IN EXPIRY - DATA GATE (Copilot R-033 Q2: data only, no returns looked at) - 2 Jan 2027
STATUS: source FOUND and proven on ONE company. Gate NOT yet passed.
Original dated source: NSE listing circular of each IPO (department LISTING, "Listing of Equity Shares of X (IPO)"), annexure "Lock-in up to" by number of shares.
Example LG Electronics India, NSE/CML/70771, 13 Oct 2025 (read from a broker's copy; the NSE archive address of that number did not open, so the archive copy is still to be confirmed):
 15,240,732 shares until 08-Nov-25 | 15,240,807 until 07-Jan-26 | 441,202,033 until 13-Apr-26 | 135,754,500 until 13-Apr-27 | 71,334,320 free.
 This confirms why generic 30/90/180-day rules must not be used: 8 Nov 2025 was a Saturday, so the first possible selling day is later than the printed date.
 The FIRST circular for each IPO (e.g. CML/70759, CML/65020) has no lock-in data; the second one, with the listing date, does.
Size of the sample: SEBI's study (Aug 2026) covers 242 mainboard IPOs listed Apr 2022-Oct 2025 -> up to ~480 anchor expiries plus the 6-month ones, before the liquidity filter. Ours to count.
Prior evidence (SEBI study, several-day windows, not intraday): around day 30 the average price change was about -0.4% / -1.3% / -3.5% for small / middle / large anchor selling; around day 90 close to zero.
 WARNING: those groups are formed by selling that is only known afterwards, so they cannot be traded as shown. Also the move is spread over several days. The intraday part may be too small for costs.
GATE (fixed now, before any price is looked at): (1) exact dates from the exchange circular for >= 90% of mainboard IPOs listed 2022-26; (2) symbol history mapped; (3) >= 200 stock-days with 20-day average turnover >= Rs 25 cr;
 (4) for each, proof that intraday selling was possible that day (series EQ, not trade-for-trade, not in a 5% band); (5) overlapping expiries and same-day clusters marked; (6) a matched control: recent IPO, same age and liquidity, no expiry within 5 days.
Missing data is reported per IPO, never filled in. First trading day on or after the expiry = event day; the day after = second, separately.
Next step: list the circular numbers for all IPOs. Found so far only by search; a complete public list is not yet found. The NSE website API stays off limits.

## BOUNDED SESSION, 2 Jan 2027 17:00 (Copilot R-034 Q2) -> proposed status: ON HOLD with a ready restart path (Copilot decides)
Question 1, a reproducible official source: YES.
 a) BSE: every IPO has a notice "Listing of Equity Shares of X" with an Annexure I. Newer ones state the anchor dates in words (example dated 17 Dec 2026: 2,34,80,753 shares until 14 Jan 2027, 2,34,80,764 until 15 Mar 2027). The notice also gives the allotment date and whether the share is trade-for-trade.
 b) NSE: the second listing circular of each IPO ("Lock in upto" table). Seen for LG Electronics, Unicommerce, Emcure, Senores (2024-25) and Sagar Defence (Dec 2026); copies also on a broker's site under predictable names.
Question 2, coverage >= 90%: NOT SHOWN. 6 IPOs seen out of several hundred. Collecting the rest is a large job (one document per IPO) and was not started.
Question 3, >= 200 liquid stock-days where intraday selling was possible: NOT SHOWN.
Rule given by Copilot: if coverage is inadequate, ON HOLD. By that rule it goes ON HOLD now. Restart needs: a list of mainboard IPOs 2022-26, then BSE Annexure I for each, in small parts.

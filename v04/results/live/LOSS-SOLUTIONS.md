# LOSS GROUPS AND THEIR SOLUTIONS (AMIT 2 Jan 2027 18:00: "choking each time it fails or losses we try to find why and see if there is a solution, so we make grps which has its solution")
Loop for EVERY losing trade: 1 find why -> 2 put it in its one group (new group only if none fits) -> 3 test a fix on ALL trades, winners too -> 4 a fix is SOLVED only if on NEW days it cuts the loss, keeps the winners and the whole result is better -> 5 AMIT decides, then it becomes a rule. Never make a fix for one single trade.
Start values: 29 Dec-1 Jan, 7+ buyers, all stocks, 38 trades / 27 won / +17,821, 11 losing trades = -18,068. Tool tools/r10-groups-fixes.py (16 fixes tried = some look good by luck).
| Group | Why | Trades so far | Fixes tested (total of all 38 trades, our rule +17,821) | Status |
|---|---|---|---|---|
| G3 big stop | stop more than 10% away, stock against us | 2 = -6,816 KALYANKJIL, POWERGRID | stop at most 7% +18,270, 8% +18,143, 5% +17,195, 10% +14,139; skip if stop > 10% +10,212 | OPEN - 7-8% is best so far, but no real difference yet |
| G4 false break | small stop hit soon, never up 5% | 3 = -4,420 SBIN, RBLBANK, MCX | trade only with the market (most first candles) +11,906; only calls +22,982 | OPEN - only calls looks good, puts few |
| G2 gave back | was up 5% or more, then lost | 1 = -3,541 TATAELXSI | at +5% stop to buy price +13,184; at +7% +13,902 | OPEN - both make it worse |
| G5 no move | still losing at 09:30 | 2 = -2,541 JIOFIN, HCLTECH | sell by 9:20 +16,853; by 9:25 +14,499 | OPEN - both make it worse |
| G1 price gap | stock not against us, option lost | 3 = -750 CANBK, BHEL, JUBLFOOD | gap max 3% +3,684; 2% +6,322 | OPEN - small losses, fixes cost far more |
SOLVED EARLIER: too few buyers -> rule 6 = 7+ buyers (Amit 2 Jan 17:31), same 4 days old rule 35 losing trades, now 11. To be confirmed on new days.
## New losing trades from 4 Jan
| Day | Stock | Side | Loss | Why | Group |
|---|---|---|---|---|---|

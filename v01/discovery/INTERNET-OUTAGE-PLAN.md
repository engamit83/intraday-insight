# INTERNET DROPS IN MARKET HOURS - LOGGER + BACKUP LINE (Copilot R-034 Q3.1) - 2 Jan 2027
Known from V0's feed logs: 29, 30, 31 Dec and 1 Jan = no internet at all on the laptop (even the name of Zerodha's server could not be looked up). 22, 24 Dec = connection frozen, new connection worked at once.
NOT known: whether the break is the Wi-Fi, the router or the provider.
LOGGER (installed 2 Jan, first run Mon 4 Jan): v01/app/net-log.mjs, every 10 s 09:00-15:35 on market days. Opens plain connections only (no login, no token). Result per drop: laptop asleep / Wi-Fi / router / provider / name lookup / Zerodha only.
 Tested: 7 of 7 situations named correctly in a dry test; a 30 s run in the cloud workspace logged correctly. NOT yet tested on the laptop itself.
BACKUP LINE - CLAUDE SUGGESTION - NOT DECIDED (Amit)
 Cheapest: phone as second connection (USB cable or hotspot). Windows can use it when the main line fails; the switch-over time must be measured.
 Dry run, no trading, market closed: 1 connect both; 2 switch the router off for 5 minutes; 3 the logger shows how many seconds had no internet; 4 repeat 3 times.
LIMIT FOUND: a backup line alone does not make a clean day. V0's feed waits about 2 to 2.5 minutes without prices before it reconnects; our limit is 15 s. Both are needed: a second line AND a faster reconnect.
 The feed belongs to V0 (not changed from here; its rules are frozen). Any change there is Amit's decision in the V0 chat. Alternative inside V0.1: none without a second Zerodha connection, which V0.1 may not set up (no token access).

# PROPOSAL FOR V0: FASTER RECONNECT (Copilot R-035) - CLAUDE SUGGESTION - NOT DECIDED. Amit decides, in the V0 chat. Nothing changed.
Problem: when the connection freezes, V0's feed waits 120 s without prices before it reconnects (setting NO_PRICE_RECONNECT_MS in feed.mjs, checked on a timer). V0.1's clean-day limit is 15 s. Seen 22 Dec: 151 s break.
Idea: lower that one waiting time. The setting already exists, so no trading rule and no new code would be needed; the timer that checks it must also run often enough.
What it fixes: frozen connections (22, 24 Dec). What it does NOT fix: no internet at all (29, 30, 31 Dec, 1 Jan) - that needs a second line.
Measure first, market closed: (1) longest silence in healthy minutes of recorded days, so a normal pause never triggers it; (2) replay with an artificial freeze; (3) router-off test with the second line, 3 times, seconds without prices written down.
Risks: reconnecting too often, Zerodha refusing rapid reconnects, V0's own frozen test period (to about 16 Jan). Undo: put 120 s back.
Effect on V0.1: possible clean days only together with complete nights.

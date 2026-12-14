# LATENCY CHAIN AUDIT - first measurement (Copilot R-027, Track C research infrastructure) - V0.1 - 14 Dec 2026 ~09:45 IST
Data (read-only, V0 recordings): news-live-DAY.jsonl (V0 live news recorder, 12 market days 25 Nov - 11 Dec, 4,099 unique items: NSE announcements 2,805,
ET 679, PIB 372, SEBI 124, RBI 119) + V0 minute candles (10 days, our ~liquid universe). Scripts: tools/research/v01-latency/lat2.py (lat1.py = V0.1 night recorder, not used for timing).
Timestamps: FILED = time in the NSE attachment file name (company upload, seconds); PUB = RSS item date; SEEN = when V0's recorder stored it; reaction from minute candles.
Measurements only - no strategy, no rule change (Copilot R-027).

## Chain (market-hours announcements 09:15-15:15, n = 2,450; FILED available for 1,545)
| Stage | median | p75 | p90 |
|---|---|---|---|
| Company filing (FILED) -> NSE RSS publication (PUB) | 24 s | 64 s | 156 s |
| RSS publication -> our recorder sees it (SEEN) | 245 s | 359 s | 473 s |
| Total FILED -> SEEN | 301 s (~5 min) | 431 s | 593 s |
Results filings in market hours: 53; PUB -> SEEN median 223 s.
[FACT] The exchange side is fast (half a minute). Our own recorder adds ~4 minutes - this is the polling interval, i.e. a delay WE control.

## How much of the price move is already gone? (market-hour announcements of stocks in our candle universe, n = 249)
Share of the move from the minute before PUB to PUB+30 min that has already happened:
| Group | n | at PUB+1 min | at PUB+5 min | at our SEEN time |
|---|---|---|---|---|
| all announcements | 249 | 6% | 21% | 20% |
| big moves (30-min move >= 1%) | 17 | 7% | 44% | 37% |
| results | 2 | (too few) | | |
CONTROL (random minutes, same stocks/days, lat3.py): all 15,139 samples: 4% at +1 min, 18% at +5 min; random big moves (>=1%, n=627): 4% / 15%.
-> 'all announcements' (6% / 21%) look like random timing (most filings move nothing); BIG-move announcements (44% done at +5 min vs 15% random) react much faster than normal price drift.
[FACT, small sample] Price reacts mostly in the first ~5 minutes after publication; at our current detection time about a third of a big move is already done;
1 minute after publication only ~7% is done.
[OPINION] A recorder polling every ~10-15 s instead of ~4-5 min would see filings while most of the reaction is still ahead. Whether that is tradeable (direction, costs,
fill) is a strategy question for later - not tested here.

## Limits (honest)
- Minute candles: reaction resolution is 1 minute; the tick files can refine this (next step).
- 'Big move' sample is small (17); results in market hours inside our candle universe: 2.
- PUB is NSE's RSS timestamp; the true public dissemination on the NSE website may differ by seconds.
- FILED missing for 37% of items (file names without a timestamp).
## Next steps (Track C, no trading change)
1. Same audit on the 11 Dec + 14 Dec + coming days (more samples, esp. results season), and on TICKS (second resolution) for the big-move items.
2. Measure the poll interval actually used by V0's news recorder vs the RSS refresh rate (what is the fastest safe poll the archive allows?).
3. Report to Copilot with the daily packet.

## v2 (14 Dec 16:4x) - 14 days (25 Nov - 14 Dec), 4,426 items, 2,607 in market hours
Chain unchanged: filed -> RSS 25 s median; RSS -> our recorder 240 s median (p90 463 s). Big moves still 17 (none new on 11/14 Dec). Control: random big moves 3% / 15%.
TICK refinement (lat4.py, 9 big-move items on 30 Nov, 4 Dec, 8 Dec; share of the PUB-60s -> PUB+30min move done):
| +10 s | +30 s | +60 s | +2 min | +5 min | at our SEEN time |
|---|---|---|---|---|---|
| 0% | -2% | -4% | 0% | 60% | 39% |
[FACT, n=9 - very small] On second-level data almost nothing happens in the first 2 minutes after NSE publishes; the move comes between ~2 and 5 minutes.
Our recorder saw these items 2-13 minutes after publication. A 15-30 s poll would see them before the move starts in most of these cases.
[OPINION] The window to act exists (~2 min) but is short; direction of the move is a separate unanswered question.

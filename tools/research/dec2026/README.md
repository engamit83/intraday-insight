# Research scripts, 2-6 Dec 2026 (re-created from the session; paths point to the cloud workspace)
Inputs: 5-year 1-min npz (/home/claude/z/npz<YEAR>/SYMBOL.npz, built from the laptop's data\kite bundles), zmulti2 replay outputs (mdays2/*-Y-REF.json),
staged tick files (data\ticks-DAY.csv[.gz]) and 1-min candles (data\candles-DAY.csv) from D:\intraday\live-feed.
- tr.py / an.py   : 6,761 REF trades 2022-26 -> splits by rvol, gap, risk, minute, range, breadth, side, re-entry (in/out of sample)
- raw.py          : entry judged alone (+1.5R before -1R) on 1-min data, per year
- mom.py          : fade-our-breakouts and first-hour momentum, per year, after costs
- mkt.py / yr.py  : which market measure (Nifty/500/Midcap/Smallcap/breadth) predicts our stocks (20 tick days; full years)
- feat.py         : raw ticks -> per stock per minute (price, volume, aggressor buy/sell volume, top-of-book, whole-book totals)
- build.py        : per-minute -> features every 5 min + forward returns (feat_all.pkl)
- dec.py          : decile tables of each feature vs 30-min move, halves A/B
- exits.py        : the same signals with exits (time / target / simple-stop trail / breakeven) on 1-min OHLC
- rs.py           : "strong against the market" (FORTIS-type) study with sector / flow / book support, simple-stop exit
Results: PROGRESS.md 5 Dec entries and REVIEWS.md R-001.

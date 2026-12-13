# R-025 INFORMATION SOURCE MAP (Copilot R-023) - V0.1 - 13 Dec 2026
Thinking in INFORMATION FAMILIES, not hypotheses (~116 hypotheses tested/registered so far). Family type (R-022): A independent information source | B variant of an
existing source | C timing variant | D selection variant | E execution variant. "Years" = history we hold or can download. Evidence quality: strong / moderate / weak / none.

| # | Information source | Family | Data available? | Years | Independent? | Status | Evidence quality | Next action |
|---|---|---|---|---|---|---|---|---|
| 1 | Price/volume before the open (gap, prior moves, ATR, rvol) -> 09:15 opportunity engine | A (base) | YES (Zerodha minute, feat tables) | 2017-26 | base | PROVEN for SIZE (AUC 0.80); direction not predictable | strong | building block of Alpha #1 |
| 2 | Results calendar + results filings (announcements, board meetings) | A | YES (NSE history 2022-26 + live RSS) | 2022-26 | YES | Alpha #1 = VALIDATED CANDIDATE (with engine top 20) | moderate (historical) | V6 certification Tue 15 Dec |
| 3 | Other corporate announcements (orders, management, M&A, press releases) | A | YES | 2022-26 | YES | PROVEN FALSE intraday (R-012); support feature only | strong (negative) | none |
| 4 | Results day+1 / quiet results day (S3/S3b) | C | YES | 2023-26 | NO (engine captures it) | PROVEN FALSE standalone | moderate | closed |
| 5 | Corporate actions ex-dates (S5) | A | YES | 2022-26 | YES | PROVEN FALSE Stage 1 | moderate (negative) | closed |
| 6 | Delivery % / delivery shock (S2) + MTO file | A | YES (bhav full 2019-26; MTO archive) | 2019-26 | YES | PROVEN FALSE Stage 1 | moderate (negative) | closed |
| 7 | Block / bulk deals (S1) | A | PARTIAL: today-only archive files; recorder started 13 Dec | from 13 Dec 2026 (+14 days 2026) | UNKNOWN | DATA-LIMITED | weak | recorder builds history; revisit at ~250 days |
| 8 | Stock-futures open interest + price (S7 positioning) | A | YES (F&O bhavcopy archive, 1,219 days) | 2022-26 | NO information found | STAGE 1 FAIL 13 Dec (lift 1.18x, incr 0.99 pp, coverage 99.4%) | moderate (negative) | Copilot: Proven False? |
| 9 | F&O participant positioning FII/DII/Pro/Client (S11) | A | YES (archive, downloading) | 2022-26 (to verify) | NO information found | S11 STAGE 1 FAIL 13 Dec (FII index-futures change: 50.1% direction agreement) | moderate (negative) | Copilot |
| 10 | Price-band changes (S6) | A | YES (archive, downloading) | 2022-26 (to verify) | weak overall | S6 STAGE 1 FAIL 13 Dec (lift 2.10x; tightened bands 7.9x on 143 days only) | moderate | Copilot |
| 11 | F&O ban list | A | YES (archive + V0 history) | 2022-26 | partly | SUPPORT FEATURE only (R-013) | weak | none alone |
| 12 | Short selling (S8) | A | NO (archive 404) | - | - | DATA UNAVAILABLE | none | closed |
| 13 | ASM/GSM surveillance lists | A | NO (archive 404; current list via API only) | - | - | DATA UNAVAILABLE | none | look for another route later |
| 14 | Insider / promoter trades (PIT, SAST) | A | NO (NSE API blocked) | - | UNKNOWN | DATA-BLOCKED | none | look for archive route |
| 15 | Index rebalancing announcements | A | NO structured source | - | UNKNOWN | UNTESTED, ~2 events/yr | none | low priority |
| 16 | Global overnight markets -> sectors | A | YES | 2022-26 | YES | PROVEN FALSE (priced in the gap, R-013) | strong (negative) | none |
| 17 | Sector co-movement at 09:30 (S10) | D | YES | 2023-26 | YES (but no edge) | PROVEN FALSE Stage 1 | moderate | closed |
| 18 | Market breadth / regime / Nifty direction filters | D | YES | 2017-26 | partly | PROVEN FALSE as filters (V0 live + 5y) | moderate | none |
| 19 | Pre-open auction (09:00-09:08 order book, imbalance) | A | PARTIAL (V0 live recording since Oct 2026) | ~2 months | UNKNOWN | PROVEN FALSE as built (R-013, 10 days) | weak | only with more recorded days |
| 20 | Tick order flow / 5-level depth / total buy-sell | A | PARTIAL (live ticks since 22 Oct 2026) | ~2 months | UNKNOWN | PROVEN FALSE as shadows (8 signals) | moderate | V0.2 explores separately |
| 21 | Intraday information released during the session (results/news) | C | YES | 2022-26 | NO (priced within minutes) | PROVEN FALSE (R-012, R-022) | strong (negative) | closed |
| 22 | 09:30 opportunity set (post-open strength) | C | YES | 2023-26 | partly | PROVEN FALSE (R-011, monetisation fails) | moderate | closed |
| 23 | Trade execution: exits, stops, costs | E | YES (tick days) | Oct-Dec 2026 | - | RECORD (exit shadow running) | weak | keep recording |
| 24 | Index levels all indices (ind_close_all) | A/D | YES (archive) | 2022-26 | partly | UNTESTED (input for sector/regime work) | none | data asset only |
| 25 | Options data (stock/index option OI, IV, PCR) | A | PARTIAL: option OI in F&O bhavcopy (downloaded), no IV history | 2022-26 (OI only) | NO for size target | S12 STAGE 1 FAIL 13 Dec (lift 1.26x; strong only within low-ATR cells) | moderate (negative) | Copilot |

## WHAT HAS NEVER BEEN EXPLORED (the gaps this map shows)
1 OPTIONS positioning (stock option OI / put-call structure per stock) - data already on the laptop (same F&O files as S7); family A; untested.
2 Participant positioning (S11) - first market-level test pending.
3 Exchange surveillance actions (S6 band changes; ASM/GSM lists not reachable).
4 Ownership / insider flows (PIT, promoter pledges, bulk/block history) - data-blocked or only building now.
Everything else in the price/volume, news/results, sector, breadth and intraday-timing families has been tested at least once, mostly with negative results.

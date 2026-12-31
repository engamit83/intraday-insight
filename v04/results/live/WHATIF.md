# S1 LIVE - SEPARATE BACKGROUND TESTS OF THE FIXES (Amit 29 Dec 15:48 + 16:42)
Same trades as live, ONE rule changed at a time, live rule unchanged. Rs net after costs. Rules + pass marks: v04/STRATEGIES.md.
GAP5 = skip if gap > 5% | SIDE = skip if candle against the list | BE5 = at +5% stop to the buy price | CAP10 = stop at most -10% | T0920 = sell by 09:20.
29 Dec is the day the ideas came from: shown, NOT counted as proof. Counting starts 30 Dec 2026.

| Day | Part | Trades | Live rule | GAP5 | SIDE | BE5 | CAP10 | T0920 | replay = live |
|---|---|---|---|---|---|---|---|---|---|
| 2026-12-29 (not counted) | MAIN | 2 | -3918 | -3918 | -2451 | -2110 | -3918 | -3918 | 2/2 |
| 2026-12-29 (not counted) | BACKGROUND | 18 | -13121 | -6027 | -5401 | -13121 | -15559 | -17366 | 18/18 |
| 2026-12-30 | MAIN | 6 | -9948 | -3826 | -9948 | -7895 | -9948 | -11295 | 6/6 |
| 2026-12-30 | BACKGROUND | 64 | -7073 | 5707 | -7202 | -4886 | -5929 | -9555 | 64/64 |
| 2026-12-31 | MAIN | 8 | 4836 | 7256 | 4836 | 4836 | -298 | 3980 | 8/8 |
| 2026-12-31 | BACKGROUND | 36 | -37099 | -8898 | -43163 | -41857 | -36796 | -36378 | 36/36 |

## Early exit, minute by minute (Amit 29 Dec 17:10)
| Day | Part | 09:30 live | 09:20 | 09:21 | 09:22 | 09:23 | 09:24 | 09:25 | (extra) 09:18 | 09:19 |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-29 (not counted) | MAIN | -3918 | -3918 | -3918 | -3918 | -3918 | -3918 | -3918 | -1148 | -3918 |
| 2026-12-29 (not counted) | BACKGROUND | -13121 | -17366 | -15492 | -14767 | -14209 | -12927 | -13427 | -15673 | -17075 |
| 2026-12-30 | MAIN | -9948 | -11295 | -11138 | -11829 | -11218 | -10729 | -10048 | -12948 | -12170 |
| 2026-12-30 | BACKGROUND | -7073 | -9555 | -3001 | -1347 | -2587 | -5923 | -3979 | -7513 | -12105 |
| 2026-12-31 | MAIN | 4836 | 3980 | 3519 | 2772 | 2772 | 3651 | 3651 | 1235 | 2267 |
| 2026-12-31 | BACKGROUND | -37099 | -36378 | -46266 | -49975 | -51564 | -47786 | -46209 | -49503 | -43565 |

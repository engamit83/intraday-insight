# V0.2 C2 - how many LIVE trades does V2-A need to meet PROPOSAL section 8 (criterion 2: live mean R > 0 with lower 95% bound > 0, ~t >= 2)?
# Planning arithmetic only (not a hypothesis). Inputs = V2-A history numbers already in REGISTER (D1 run): n 1,747, mean +0.121R, t 3.90, 557 trade days in 2022-01..2026-11.
import math
n, m, t, days, years = 1747, 0.121, 3.90, 557, 4.85
sd = m * math.sqrt(n) / t
per_year = n / years
print(f'per-trade SD {sd:.2f}R | trades/year {per_year:.0f} | trade days/year {days/years:.0f} | trades per trade day {n/days:.1f}')
Phi = lambda z: 0.5 * (1 + math.erf(z / math.sqrt(2)))
for mu in (0.07, 0.10, 0.121, 0.15):
    need = (2 * sd / mu) ** 2   # n where the EXPECTED t reaches 2
    need80 = ((2 + 0.84) * sd / mu) ** 2   # n for an 80% chance of t >= 2
    p200 = 1 - Phi(2 - mu * math.sqrt(200) / sd)
    print(f'true edge {mu:+.3f}R: expected t=2 at {need:5.0f} trades ({need/per_year:.1f} yr); 80% sure at {need80:5.0f} ({need80/per_year:.1f} yr); P(t>=2 at 200 trades) {100*p200:.0f}%')
# criterion 3 (live inside the band): chance a TRUE +0.10R system looks worse than the band's lower edge 0 at 200 trades
for mu in (0.07, 0.10, 0.121):
    print(f'true {mu:+.3f}R: P(live mean < 0 after 200 trades) {100*Phi(-mu*math.sqrt(200)/sd):.0f}%')

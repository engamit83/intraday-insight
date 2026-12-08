# V0.2 C1 - trade-cost study for V2-A (spec frozen in v02/REGISTER.md before this ran). Usage: python3 -I c1_cost.py DATA_DIR TRADES_CSV
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
from common import load_daily, COST
DD, TF = sys.argv[1], sys.argv[2]
D = load_daily(DD)[['sym', 'day', 'atr20', 'to20', 'c0929', 'vol15', 'v15avg']]
T = pd.read_csv(TF).merge(D, on=['sym', 'day'], how='left')
T['stop_pct'] = 0.5 * T.atr20
T['grossR'] = T.R + COST / T.stop_pct              # undo the flat 0.195% charge
def statutory(P):
    brok = 2 * np.minimum(20, 0.0003 * P); stt = 0.00025 * P; txn = 2 * 0.0000322 * P; sebi = 2 * 1e-6 * P; stamp = 0.00003 * P
    return (brok + stt + txn + sebi + stamp + 0.18 * (brok + txn + sebi)) / P
tier = pd.cut(T.to20, [0, 50, 100, 250, 500, 1e9], labels=[0.052, 0.044, 0.036, 0.030, 0.025]).astype(float) / 100
to15 = T.v15avg * T.c0929                            # avg rupee turnover of the first 15 min (proxy for liquidity at entry time)
def tstat(x): return x.mean() / x.std() * np.sqrt(len(x))
print(f'trades {len(T)} | stop % median {T.stop_pct.median()*100:.2f} | 20d turnover median Rs {T.to20.median():.0f} cr')
print('turnover tiers:', pd.cut(T.to20, [0, 50, 100, 250, 500, 1e9]).value_counts().sort_index().to_dict())
for sm in (1.0, 1.5):
    print(f'\n-- spread x{sm}')
    for risk in (1000, 2500, 5000, 10000):
        P = risk / T.stop_pct
        c = statutory(P) + tier * sm + 2 * 0.00015
        net = T.grossR - c / T.stop_pct
        part = P / to15 * 100
        yrs = net.groupby(T.yr).mean().round(3).to_dict()
        print(f'risk Rs{risk:>6} | position median Rs{P.median():>9,.0f} | cost avg {c.mean()*100:.3f}% (stat {statutory(P).mean()*100:.3f}) | net R {net.mean():+.3f} t {tstat(net):.2f} | '
              f'years {yrs} | Rs/trade {net.mean()*risk:+,.0f} | pos >5% of 15-min turnover: {(part>5).mean()*100:.0f}% of trades')
print(f'\nflat 0.195% (as tested): net R {T.R.mean():+.3f}')

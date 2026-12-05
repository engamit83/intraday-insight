# collect REF trades from the 5-year replay outputs (zmulti2 mdays2/*-Y-REF.json) into trades5y.json
import json,glob
rows=[]
for f in sorted(glob.glob('/home/claude/z/mdays2/*-Y-REF.json')):
    j=json.load(open(f)); d=j['day']; pk={p['sym']:p for p in j['picks']}
    for t in j['trades']:
        p=pk.get(t['sym'],{}); m=(t['inTs']//1000+19800)%86400//60
        rows.append(dict(day=d,yr=d[:4],dir=t['dir'],rvol=t['rvol'],gap=t['gap'],risk=t['riskPct'],br=t.get('breadth'),best=t['best'],R=t['R'],net=t['net'],re=t['re'],tmin=m,
          rng=(p['high']-p['low'])/p['low']*100 if p.get('low') else None,mult=t['mult'],reason=t['reason']))
json.dump(rows,open('trades5y.json','w')); print(len(rows))

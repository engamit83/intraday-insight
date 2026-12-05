# ENTRY ALONE on 1-min bars: from entry, +1.5R before -1R? (stop first if a bar touches both)
import json,glob,numpy as np,collections,statistics as st,os
Z={}
def load(yr,s):
    if (yr,s) not in Z: p=f'/home/claude/z/npz{yr}/{s}.npz'; Z[(yr,s)]=np.load(p) if os.path.exists(p) else None
    return Z[(yr,s)]
out=[]
for f in sorted(glob.glob('/home/claude/z/mdays2/*-Y-REF.json')):
    j=json.load(open(f)); yr=j['day'][:4]
    for t in j['trades']:
        z=load(yr,t['sym'])
        if z is None: continue
        e=t['entry']; risk=e*t['riskPct']/100; sg=1 if t['dir']=='BUY' else -1; mi=(t['inTs']//1000+19800)//60; dd=mi//1440*1440
        m=(z['t']>mi)&(z['t']<=dd+915); h=z['h'][m]; l=z['l'][m]; c=z['c'][m]
        if len(c)==0: continue
        res='none'
        for hi,lo in zip(h,l):
            fav=(hi-e)/risk if sg>0 else (e-lo)/risk; adv=(e-lo)/risk if sg>0 else (hi-e)/risk
            if adv>=1: res='both' if fav>=1.5 else 'stop'; break
            if fav>=1.5: res='win'; break
        out.append(dict(yr=yr,res=res,endR=float((c[-1]-e)*sg/risk)))
json.dump(out,open('raw5y.json','w'))
for yr in sorted({o['yr'] for o in out}):
    a=[o for o in out if o['yr']==yr]; c=collections.Counter(o['res'] for o in a); print(yr,len(a),{k:f"{100*v/len(a):.0f}%" for k,v in c.items()})

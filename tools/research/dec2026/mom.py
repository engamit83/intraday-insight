# A) fade our breakouts (from raw5y.json)  B) first-hour momentum top/bottom 10 movers 10:15->15:15, after costs, per year
import json,glob,os,numpy as np,collections,statistics as st
COST=0.146; raw=json.load(open('raw5y.json'))
for yr in sorted({o['yr'] for o in raw}):
    a=[o for o in raw if o['yr']==yr]; print('FADE',yr,round(st.mean([1.0 if o['res']=='stop' else -1.5 if o['res'] in('win','both') else -o['endR'] for o in a]),3))
for yr in ['2022','2023','2024','2025','2026']:
    D=collections.defaultdict(dict)
    for f in glob.glob(f'/home/claude/z/npz{yr}/*.npz'):
        s=os.path.basename(f)[:-4]
        if s.startswith('NIFTY') or s=='INDIAVIX': continue
        z=np.load(f); t=z['t']; d=t//1440; mm=t%1440
        for dd in np.unique(d):
            m=d==dd; tt=mm[m]; c=z['c'][m]; o=z['o'][m]; v=z['v'][m]
            i0=np.where(tt==555)[0]; i1=np.where(tt==614)[0]; i2=np.where(tt==914)[0]
            if not(len(i0) and len(i1) and len(i2)) or (c[:i1[0]+1]*v[:i1[0]+1]).sum()/1e7<4: continue
            D[int(dd)][s]=(o[i0[0]],c[i1[0]],c[i2[0]])
    res=[]
    for dd,m in D.items():
        if len(m)<100: continue
        mv=sorted((c1/o0-1,s) for s,(o0,c1,c2) in m.items()); picks=[(s,-1) for _,s in mv[:10]]+[(s,1) for _,s in mv[-10:]]
        res.append(st.mean(sg*(m[s][2]/m[s][1]-1)*100-COST for s,sg in picks))
    print('MOMENTUM',yr,len(res),round(st.mean(res),3))

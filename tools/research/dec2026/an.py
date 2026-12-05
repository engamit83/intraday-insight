import json,statistics as st
R=json.load(open('trades5y.json')); IS=[r for r in R if r['yr']<='2024']; OS=[r for r in R if r['yr']>='2025']
def s(rs): n=len(rs); return '-' if not n else f"n={n:5d} avgR={st.mean(r['R'] for r in rs):+.3f} good={100*sum(r['best']>=1.5 for r in rs)/n:4.0f}% net={sum(r['net'] for r in rs):+,}"
def bucket(name,f,cuts):
    print('\n==',name)
    for lo,hi in cuts:
        a=[r for r in IS if f(r) is not None and lo<=f(r)<hi]; b=[r for r in OS if f(r) is not None and lo<=f(r)<hi]; print(f"  [{lo},{hi}) IS {s(a)} | OS {s(b)}")
bucket('rvol',lambda r:r['rvol'],[(3,5),(5,8),(8,15),(15,999)])
bucket('gap our way',lambda r:None if r['gap'] is None else (r['gap'] if r['dir']=='BUY' else -r['gap']),[(-99,-1),(-1,0),(0,0.5),(0.5,1.01)])
bucket('risk %',lambda r:r['risk'],[(0,0.7),(0.7,1.0),(1.0,1.3),(1.3,9)])
bucket('entry minute',lambda r:r['tmin'],[(560,565),(565,580),(580,600),(600,616)])
bucket('range %',lambda r:r['rng'],[(0,0.8),(0.8,1.5),(1.5,2.5),(2.5,99)])
bucket('breadth with us',lambda r:None if r['br'] is None else (r['br'] if r['dir']=='BUY' else 100-r['br']),[(0,30),(30,45),(45,55),(55,70),(70,101)])
bucket('re-entry',lambda r:r['re'],[(0,1),(1,9)])

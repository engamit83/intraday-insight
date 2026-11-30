import json,os,datetime
Y={}
for y in ('2022','2023','2024','2025','2026','tick'):
    if os.path.exists(f'out/{y}.json'): d=json.load(open(f'out/{y}.json')); d.pop('_days'); Y[y]=d
D0=(datetime.date(2026,10,22)-datetime.date(1970,1,1)).days
def st(y,k):
    d=Y[y].get(k,{}); items=[(int(dd),v) for dd,v in d.items()]
    if y=='tick': items=[x for x in items if x[0]>=D0]
    nets=[sum(v) for _,v in items]; n=sum(len(v) for _,v in items); w=sum(1 for _,v in items for x in v if x>0)
    return sum(nets),n,(100*w/max(n,1)),sum(1 for x in nets if x<0),len(items)
keys=list(Y['2022'])
rows=[]
for k in keys:
    a=[st(y,k) for y in ('2022','2023','2024')]
    rows.append((sum(x[0] for x in a),min(x[0] for x in a),k,a))
rows.sort(key=lambda r:-r[0])
print('TOP by 2022-24 total (build period):')
for tot,mn,k,a in rows[:10]:
    line=f"{k:36} 22-24 {tot:8} ["+' '.join(f'{x[0]:7}' for x in a)+f"] tr/yr {a[0][1]}"
    for y in ('2025','2026','tick'):
        if y in Y: s=st(y,k); line+=f" | {y} {s[0]:7} n{s[1]} w{s[2]:.0f}% L{s[3]}/{s[4]}"
    print(line)
print('\nbest with every build year positive:')
for tot,mn,k,a in [r for r in rows if r[1]>0][:5]:
    line=f"{k:36} 22-24 {tot:8}"
    for y in ('2025','2026','tick'):
        if y in Y: s=st(y,k); line+=f" | {y} {s[0]:7} n{s[1]} L{s[3]}/{s[4]}"
    print(line)
print('\nREF-like W5_V0_RS0_T10_RV3:',[ (y,st(y,'W5_V0_RS0_T10_RV3_TR15_LE615')[0]) for y in Y])

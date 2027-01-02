# AMIT 2 Jan 17:57 goal: trade every day + no losing trade. Test: walk down the list until K stocks pass everything known at 09:15:30 (rules 3-6, 7+ buyers), then rule 7. No future data.
import json,sys
F=[json.load(open(f)) for f in sys.argv[1:]]
def row(name,pick):
    o=[];t=[]
    for J in F:
        l=[x for x in pick(J['res']['all']) if x['status']=='trade'];o.append(sum(x['net'] for x in l));t.append(len(l));row.a+=l
    a=row.a;print(f"{name:34} {len(a)} trades {sum(x['net']>0 for x in a)} won {sum(x['net'] for x in a)} | per day {o} | trades per day {t}",[ (x['name'],x['net']) for x in a if x['net']<0][:12]);row.a=[]
row.a=[];ok=lambda x:x['rules']['6']=='ok'
L=lambda A:sorted([x for x in A if (x.get('pct') or 0)<0],key=lambda x:x['pct']);G=lambda A:sorted([x for x in A if (x.get('pct') or 0)>0],key=lambda x:-x['pct'])
for k in(1,2,3,5):
    row(f'losers, first {k} that pass',lambda A:[x for x in L(A) if ok(x)][:k]);row(f'gainers, first {k} that pass',lambda A:[x for x in G(A) if ok(x)][:k]);row(f'both lists, {k}+{k} that pass',lambda A:[x for x in L(A) if ok(x)][:k]+[x for x in G(A) if ok(x)][:k])
row('now: top 5 + top 5',lambda A:L(A)[:5]+G(A)[:5]);row('all stocks',lambda A:A)

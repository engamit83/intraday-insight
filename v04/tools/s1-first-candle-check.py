import csv,gzip,re
U='/mnt/user-data/uploads/intraday-insight/v04/data/live/'
hm=lambda s:'%02d:%02d:%02d'%(s//3600,s//60%60,s%60)
def cost(b,s):
    e=(b+s)*.0003513;return 40+s*.0015+(40+e)*.18+e+b*.00003
tot={}
for d in('2026-12-29','2026-12-30'):
    part={r['name']:r['part'] for r in csv.DictReader(open(f'/home/claude/intraday-insight/v04/results/live/s1-tests-{d}.csv'))}
    A=[r for r in csv.DictReader(open(U+f'{d}/s1-all-{d}.csv')) if r['status']=='closed'];want={r['optTs'] for r in A};T={}
    for l in gzip.open(U+f'{d}/ticks-{d}.csv.gz','rt'):
        p=l.rstrip('\n').split(',')
        if len(p)<48 or p[2] not in want or not p[17]:continue
        s=(int(p[17])+19800)%86400
        if 33300<=s<=34230:T.setdefault(p[2],[]).append((s,float(p[3]),float(p[19]),float(p[34]),float(p[9]),float(p[10]),float(p[11]),int(p[6])))
    bad=0
    for r in A:
        K=T[r['optTs']];f=[x for x in K if x[0]<33330 and x[7]>0]
        th=max(x[5] for x in f);tl=min(x[6] for x in f);fh=float(r['fcHigh']);fl=float(r['fcLow']);wrong=th>fh+1e-6 or tl<fl-1e-6;bad+=wrong
        c=next((x for x in K if 33330<=x[0]<=33360 and x[1]>th),None);res='no entry by 09:16';net=0
        if c:
            buy=c[3] or c[1];q=int(r['lot']);y=None
            for x in K:
                if x[0]<=c[0]:continue
                if x[1]<=tl or x[1]>=round(buy*1.1,2) or x[0]>=34200:y=x;break
            y=y or K[-1];net=(y[2]-buy)*q-cost(buy*q,y[2]*q);res=f'{hm(c[0])} buy {buy} -> {hm(y[0])} sell {y[2]}'
        k=(d,part[r['name']]);a=tot.setdefault(k,[0,0,0,0,0]);a[0]+=1;a[1]+=float(r['net']);a[2]+=wrong;a[3]+=c is not None;a[4]+=net
        if part[r['name']]=='MAIN':print(d,r['name'],r['optTs'],'first tick',hm(K[0][0]),f'| program high/low {fh}/{fl} | true {th}/{tl}','WRONG' if wrong else 'ok',f"| live net {float(r['net']):.0f} | with true candle: {res} net {net:.0f}")
for k,v in tot.items():print(k,'trades',v[0],'live net',round(v[1]),'| candle wrong',v[2],'| entries with true candle',v[3],'net',round(v[4]))

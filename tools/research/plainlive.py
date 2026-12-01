import json,datetime,sys
day=sys.argv[1]; U='/mnt/user-data/uploads/live-feed/data'
s=json.load(open(f'{U}/sip-state-{day}.json')); T=s.get('closed') or []
COST=0.10628/100
def hms(ms): d=datetime.datetime.utcfromtimestamp(ms/1000)+datetime.timedelta(hours=5,minutes=30); return d.hour*3600+d.minute*60+d.second+d.microsecond/1e6
tr=[]
for x in T:
    sg=1 if x['dir']=='BUY' else -1
    tr.append(dict(sym=x['sym'],sg=sg,e=x['entry'],risk=x['risk'],stop=x['stop0'],qty=x['qty'],tin=hms(x['inTs']),live=x['netRs'],best=0,done=None))
with open(f'{U}/ticks-{day}.csv') as fh:
    next(fh); last={}
    for line in fh:
        a=line.split(',')
        sym=a[1]; 
        if not any(t['sym']==sym for t in tr): continue
        h,m,sec=a[0].split(':'); ts=int(h)*3600+int(m)*60+float(sec)
        p=float(a[2]); bid=float(a[4]) if a[4] else p; ask=float(a[6]) if a[6] else p; last[sym]=(bid,ask,a[0])
        for t in tr:
            if t['sym']!=sym or t['done'] or ts<t['tin']: continue
            # a re-entry exists only if the earlier trade on that stock was closed by then
            if t.get('skip'): continue
            sg=t['sg']; xp=bid if sg>0 else ask
            if ts>=15*3600+15*60: t.update(done='sqoff',x=xp,tout=a[0]); continue
            if (xp<=t['stop']) if sg>0 else (xp>=t['stop']): t.update(done='stop' if t['best']<1.5 else 'trail',x=xp,tout=a[0]); continue
            r=(p-t['e'])*sg/t['risk']
            if r>t['best']:
                t['best']=r
                if r>=1.5:
                    ns=t['e']+sg*(r-1)*t['risk']
                    if (ns-t['stop'])*sg>0: t['stop']=ns
# re-entry check: same symbol twice -> second only if first was done before it
seen={}
for t in sorted(tr,key=lambda t:t['tin']):
    if t['sym'] in seen:
        f=seen[t['sym']]
        h,m,sec=(f.get('tout') or '23:59:59').split(':')
        if not f['done'] or (int(h)*3600+int(m)*60+float(sec))>t['tin']: t['skip']=True
    seen[t['sym']]=t
tot=0;live=0
for t in sorted(tr,key=lambda t:t['tin']):
    if t.get('skip'): print(f"{t['sym']:11} re-entry would not happen (first trade still open) | live {t['live']}"); live+=t['live']; continue
    if not t['done']:
        b,k,tm=last[t['sym']]; t.update(done='OPEN',x=b if t['sg']>0 else k,tout=tm)
    net=round((t['x']-t['e'])*t['sg']*t['qty']-t['e']*t['qty']*COST); tot+=net; live+=t['live']
    print(f"{t['sym']:11} {'BUY ' if t['sg']>0 else 'SELL'} entry {t['e']} exit {round(t['x'],2)} {t['done']:6} at {t['tout'][:8]}  plain {net:6} | live {t['live']}  bestR {t['best']:.2f}")
print('TOTAL plain',tot,'| live',live)

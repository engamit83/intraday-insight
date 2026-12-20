import json,glob,datetime as dt,collections,csv,statistics as st
D='/mnt/user-data/uploads/data/history-news/'
hol=set(json.load(open('/mnt/user-data/uploads/data/nse-holidays.json')))
def wd(a,b):  # working days from a (exclusive) to b (inclusive)
    n=0;d=a
    while d<b:
        d+=dt.timedelta(1)
        if d.weekday()<5 and d.isoformat() not in hol: n+=1
    return n
# liquid: median turnover >= 25 cr over 2025-26
tv=collections.defaultdict(list)
with open(D+'bhav-compact.csv') as f:
    r=csv.reader(f);next(r)
    for row in r:
        if row[0]>='2025-01-01':
            try: tv[row[1]].append(float(row[4]))
            except: pass
liq={s for s,v in tv.items() if len(v)>50 and st.median(v)>=25}
rows={}
for fn in sorted(glob.glob(D+'board/*.json')):
    for x in json.load(open(fn)):
        p=(x.get('bm_purpose') or '')+' '+(x.get('bm_desc') or '')
        if 'result' not in p.lower(): continue
        try:
            m=dt.datetime.strptime(x['bm_date'],'%d-%b-%Y').date()
            t=dt.datetime.strptime(x['bm_timestamp'],'%d-%b-%Y %H:%M:%S')
        except: continue
        if t.date()>m: continue   # post-meeting outcomes
        k=(x['bm_symbol'],m)
        if k not in rows or t<rows[k]: rows[k]=t   # earliest intimation
out={}
for name,sel in [('all',lambda s:True),('liquid>=25cr',lambda s:s in liq)]:
    c=collections.Counter();yr=collections.defaultdict(collections.Counter);late=[]
    for (s,m),t in rows.items():
        if not sel(s): continue
        L=wd(t.date(),m)
        b='>=2' if L>=2 else ('1' if L==1 else '0')
        if L==1 and t.time()<dt.time(15,30): b='1(before close)'
        c[b]+=1;yr[m.year][b]+=1
        if L<2 and len(late)<15: late.append((s,str(m),str(t)))
    n=sum(c.values())
    out[name]={'n':n,'buckets':dict(c),'share_lt2':round((n-c['>=2'])/n*100,2) if n else None,
               'by_year':{y:dict(v) for y,v in sorted(yr.items())},'examples_lt2':late}
print(json.dumps(out,indent=1,default=str))
print('meetings range',min(m for _,m in rows),max(m for _,m in rows),'liquid syms',len(liq))
print('--- intimation time of day (liquid) ---')
h=collections.Counter()
for (s,m),t in rows.items():
    if s in liq:
        hh=t.hour
        h['<15:30' if t.time()<dt.time(15,30) else '15:30-20' if hh<20 else '20-22' if hh<22 else '22-23' if hh<23 else '23-24']+=1
        if t.weekday()>=5: h['weekend']+=1
print(dict(h))

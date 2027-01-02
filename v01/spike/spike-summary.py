# V0.1 Track C: summary with quality flags (Copilot R-035 Q2). All spikes stay in; flags are shown, nothing is dropped silently. Descriptive only.
# python3 spike-summary.py DIR  (new-DAY.csv + feed-check-DAY.json)
import csv,json,sys,glob,os,statistics as st
d,fc=sys.argv[1],sys.argv[2]
sec=lambda t:int(t[:2])*3600+int(t[3:5])*60+float(t[6:])
rows=[]
for f in sorted(glob.glob(d+'/new-*.csv')):
    day=os.path.basename(f)[4:14]; g=[(sec(x['from']),sec(x['reconnected'])) for x in json.load(open(f'{fc}/feed-check-{day}.json'))['market_gaps']]
    for r in csv.DictReader(open(f)):
        t=sec(r['time']); r['gap']=any(a<=t+900 and b>=t-60 for a,b in g)
        q=[float(r[k]) if r[k] else None for k in ('q0','q300')]
        r['stale']=any(x is None or x>10 for x in q); r['noq']=r['n300']==''; rows.append(r)
def line(name,rs):
    for k in ('spike','control'):
        z=[r for r in rs if r['kind']==k]; o=[]
        for c in ('g60','g300','g900','n60','n300','n900'):
            by={}
            for r in z:
                if r[c]: by.setdefault(r['day'],[]).append(float(r[c]))
            o.append('%+.3f [%s]'%(st.mean([x for v in by.values() for x in v]),' '.join('%+.2f'%st.mean(v) for v in by.values())) if by else '-')
        print(f'{name:22}{k:8} n={len(z):5}', ' | '.join(o))
print('columns: move 1/5/15 min | after spread+0.10% 1/5/15 min; [per day]')
line('ALL',rows); line('no feed gap',[r for r in rows if not r['gap']]); line('feed gap near',[r for r in rows if r['gap']])
line('no gap + fresh quote',[r for r in rows if not r['gap'] and not r['stale']])
s=[r for r in rows if r['kind']=='spike']; print('spikes flagged: gap',sum(r['gap'] for r in s),'stale quote >10s',sum(r['stale'] for r in s),'no net price',sum(r['noq'] for r in s),'of',len(s))

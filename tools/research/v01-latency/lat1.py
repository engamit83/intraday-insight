import json,glob,re,pandas as pd,numpy as np
from datetime import datetime,timedelta
rows=[]
for f in sorted(glob.glob('/mnt/user-data/uploads/intraday-insight/v01/app/data/rss-night-*.jsonl')):
    for l in open(f):
        try: r=json.loads(l)
        except: continue
        it=r.get('item',{}); seen=pd.Timestamp(r['seen']).tz_convert('Asia/Kolkata').tz_localize(None)
        try: pub=pd.to_datetime(it.get('date'),format='%d-%b-%Y %H:%M:%S')
        except: pub=pd.NaT
        m=re.search(r'_(\d{2})(\d{2})(\d{4})(\d{2})(\d{2})(\d{2})_',it.get('link',''))
        fil=pd.Timestamp(f'{m[3]}-{m[2]}-{m[1]} {m[4]}:{m[5]}:{m[6]}') if m else pd.NaT
        rows.append(dict(file=f[-16:-6],src=it.get('src'),title=it.get('title'),link=it.get('link'),filed=fil,pub=pub,seen=seen,desc=(it.get('desc') or '')[:120]))
D=pd.DataFrame(rows).drop_duplicates('link',keep='first')
D['filed_to_pub_s']=(D.pub-D.filed).dt.total_seconds()
D['pub_to_seen_s']=(D.seen-D.pub).dt.total_seconds()
D['mkt']=D.pub.dt.time.between(pd.Timestamp('09:15').time(),pd.Timestamp('15:30').time())
D['res']=D.desc.str.lower().str.contains('financial result|outcome of board')
D.to_pickle('lat1.pkl')
print(len(D),'unique items; src',D.src.value_counts().to_dict())
for nm,X in [('all',D),('market hours',D[D.mkt]),('results',D[D.res])]:
    print(nm,len(X),'filed->pub median',X.filed_to_pub_s.median(),'p90',X.filed_to_pub_s.quantile(.9),'| pub->seen median',X.pub_to_seen_s.median(),'p90',X.pub_to_seen_s.quantile(.9))
print(D.filed.isna().mean())

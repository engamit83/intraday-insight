import pandas as pd, numpy as np
N=pd.read_csv('/mnt/user-data/uploads/live-feed/data/history-news/news-compact.csv',dtype=str)
S=pd.read_pickle('S.pkl').reset_index(drop=True)
days=pd.Series(sorted(S.day.unique())); dd=pd.to_datetime(days)
prev=dict(zip(days, [None]+list(days[:-1])))
N['d']=pd.to_datetime(N.date,format='%d-%b-%Y',errors='coerce'); N.loc[N.kind=='secban','d']=pd.to_datetime(N.loc[N.kind=='secban','date'],errors='coerce')
N=N.dropna(subset=['d'])
# map every event to the trading day whose 09:15 is the first open AFTER it is known
N['hm']=N.time.fillna('00:00').str[:5]
def assign(ts_date, after_close):
    # first trading day >= date (if before 09:15 that day) else next trading day
    i=np.searchsorted(dd.values, ts_date.values, side='left')
    i=np.where(after_close, np.searchsorted(dd.values, ts_date.values, side='right'), i)
    i=np.clip(i,0,len(days)-1); return days.values[i]
A=N[N.kind=='announcements'].copy(); A['tday']=assign(A.d, A.hm>='09:15')
t=A.text.str.lower()
A['res']=t.str.contains('financial result|outcome of board|results'); A['ord']=t.str.contains('order|contract|bagging')
A['acq']=t.str.contains('acquisition|amalgamation|merger|scheme of arrangement'); A['rat']=t.str.contains('credit rating')
ann=A.groupby(['tday','symbol']).agg(n_ann=('text','size'),ann_res=('res','sum'),ann_ord=('ord','sum'),ann_acq=('acq','sum'),ann_rat=('rat','sum')).reset_index()
# board meetings (pre-scheduled): results meeting ON the day (results may come intraday) or since last close (reaction today)
Bm=N[N.kind=='board'].copy(); Bm=Bm[Bm.text.str.contains('Result',case=False,na=False)]
Bm['tday_on']=assign(Bm.d, np.zeros(len(Bm),bool))          # meeting date itself (or next trading day if holiday)
on=Bm.groupby(['tday_on','symbol']).size().rename('bm_today').reset_index().rename(columns={'tday_on':'tday'})
Bm['tday_after']=assign(Bm.d, np.ones(len(Bm),bool))         # first open after the meeting day
aft=Bm.groupby(['tday_after','symbol']).size().rename('bm_yday').reset_index().rename(columns={'tday_after':'tday'})
Sb=N[N.kind=='secban'].copy(); Sb['tday']=Sb.d.dt.strftime('%Y-%m-%d'); ban=Sb.groupby(['tday','symbol']).size().rename('fo_ban').reset_index()
Ac=N[N.kind=='actions'].copy(); Ac['tday']=assign(Ac.d,np.zeros(len(Ac),bool)); act=Ac.groupby(['tday','symbol']).size().rename('exdate').reset_index()
E=S[['day','sym']].rename(columns={'day':'tday','sym':'symbol'})
for x in (ann,on,aft,ban,act): E=E.merge(x,on=['tday','symbol'],how='left')
E=E.fillna(0); E.to_pickle('events.pkl')
S2=S.merge(E.rename(columns={'tday':'day','symbol':'sym'}),on=['day','sym'],how='left')
S2['f15abs']=((S2.c1515/S2.o-1)*100).abs()
for c in ['bm_today','bm_yday','ann_res','ann_ord','ann_acq','ann_rat','fo_ban','exdate']:
    g=S2[S2[c]>0]; print(f'{c:9} stock-days {len(g):6} ({len(g)/len(S2)*100:4.1f}%) | |move 09:15-15:15| {g.f15abs.mean():.2f}% vs {S2[S2[c]==0].f15abs.mean():.2f}% | share of top-1% movers {(S2.loc[S2[c]>0,"W"]|S2.loc[S2[c]>0,"L"]).mean()*100:.1f}% vs {(S2.W|S2.L).mean()*100:.1f}% | by year cover: '+str(g.groupby('yr').size().to_dict()))
g=S2[S2.n_ann>0]; print('any overnight announcement', len(g), g.f15abs.mean())
S2.to_pickle('S2.pkl')

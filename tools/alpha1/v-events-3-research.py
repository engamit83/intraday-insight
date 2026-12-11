# Research classifier logic copied from tools/research/dec2026/catalyst.py + r005_events.py (pandas, numpy searchsorted), applied to the saved fallback items.
import json, sys, pandas as pd, numpy as np
fb=json.load(open(sys.argv[1])); P=json.load(open('v-events-3-prod.json')); DAY=sys.argv[2]
days=pd.Series(P['td']); dd=pd.to_datetime(days)
N=pd.DataFrame(fb['items']).rename(columns={'sym':'symbol'}); N['d']=pd.to_datetime(N.date,errors='coerce')
A=N[N.kind=='announcement'].copy()
after=A.time.fillna('00:00').str[:5]>='09:15'
i=np.where(after,np.searchsorted(dd.values,A.d.values,side='right'),np.searchsorted(dd.values,A.d.values,side='left')); A['day']=days.values[np.clip(i,0,len(days)-1)]
t=A.text.str.lower()
CAT={'results':'financial result|outcome of board|results','analyst_meet':'analyst|investor meet|con. call','press_release':'press release|investor presentation',
 'management':'change in management|resignation|appointment|change in director|cessation','acquisition':'acquisition|amalgamation|merger|scheme of arrangement','takeover_sast':'takeover'}
for c,p in CAT.items(): A[c]=t.str.contains(p)
C=A.groupby(['day','symbol'])[list(CAT)].max().reset_index()
B0=N[N.kind=='board'].copy(); B0=B0[B0.text.str.contains('Result',case=False,na=False)].dropna(subset=['d'])
for nm,side in (('bm_on','left'),('bm_after','right')):
    j=np.clip(np.searchsorted(dd.values,B0.d.values,side=side),0,len(days)-1); x=pd.DataFrame({'day':days.values[j],'symbol':B0.symbol.values,nm:True}).drop_duplicates(['day','symbol']); C=C.merge(x,on=['day','symbol'],how='outer')
C=C.fillna(False); C['t1']=C.results|C.bm_on|C.bm_after
C['t2']=~C.t1 & C[['analyst_meet','press_release','management','acquisition','takeover_sast']].any(axis=1)
D=C[C.day==DAY]; t1=sorted(D[D.t1].symbol); t2=sorted(D[D.t2].symbol)
print('research',len(t1),len(t2))
f1=sorted(x['sym'] for x in fb['tier1']); f2=sorted(x['sym'] for x in fb['tier2'])
for nm,a,b in (('T1 research vs prod',t1,P['tier1']),('T2 research vs prod',t2,P['tier2']),('T1 research vs live fallback file',t1,f1),('T2 research vs live fallback file',t2,f2)):
    print(nm,'IDENTICAL' if a==b else 'DIFF', len(a),len(b),'only research:',sorted(set(a)-set(b)),'only other:',sorted(set(b)-set(a)))

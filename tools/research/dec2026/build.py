import pandas as pd, numpy as np, glob
out=[]
for f in sorted(glob.glob('m-*.pkl')):
    a=pd.read_pickle(f); day=a.day.iloc[0]; a['symbol']=a.symbol.astype(str)
    idx=a[a.symbol.isin(['NIFTY','NIFTYMIDCAP150'])]; a=a[~a.symbol.isin(['NIFTY','NIFTYMIDCAP150'])]
    mins=np.arange(555,916)
    pv=lambda v,agg,fill: (a.pivot_table(index='m',columns='symbol',values=v,aggfunc=agg).reindex(mins).ffill() if fill else a.pivot_table(index='m',columns='symbol',values=v,aggfunc=agg).reindex(mins).fillna(0))
    P=pv('px','last',1);V=pv('vol','sum',0);BV=pv('bv','sum',0);SV=pv('sv','sum',0);BQ=pv('bq','last',1);OQ=pv('oq','last',1)
    TB=pv('tb','last',1) if a.tb.notna().any() else None; TS=pv('ts','last',1) if a.ts.notna().any() else None
    to=(P*V).sum()/1e7; liq=to[to>=25].index
    P,V,BV,SV,BQ,OQ=[x[liq] for x in (P,V,BV,SV,BQ,OQ)]
    if TB is not None: TB,TS=TB[liq],TS[liq]
    op=P.iloc[0]; br=(P.gt(op)).mean(axis=1)*100
    ip=idx.pivot_table(index='m',columns='symbol',values='px',aggfunc='last').reindex(mins).ffill()
    for m in range(565,871,5):
        i=m-555; p=P.iloc[i]; r=pd.DataFrame({'day':day,'m':m,'sym':liq})
        r['ret5']=(p/P.iloc[i-5]-1).values*100; r['ret15']=(p/P.iloc[max(i-15,0)]-1).values*100; r['retopen']=(p/op-1).values*100
        bv=BV.iloc[i-4:i+1].sum(); sv=SV.iloc[i-4:i+1].sum(); r['of5']=((bv-sv)/(bv+sv).replace(0,np.nan)).values
        bv=BV.iloc[max(i-14,0):i+1].sum(); sv=SV.iloc[max(i-14,0):i+1].sum(); r['of15']=((bv-sv)/(bv+sv).replace(0,np.nan)).values
        r['topimb']=((BQ.iloc[i]-OQ.iloc[i])/(BQ.iloc[i]+OQ.iloc[i]).replace(0,np.nan)).values
        r['bookimb']=((TB.iloc[i]-TS.iloc[i])/(TB.iloc[i]+TS.iloc[i]).replace(0,np.nan)).values if TB is not None else np.nan
        r['rvol5']=(V.iloc[i-4:i+1].sum()/5/(V.iloc[:i+1].sum()/(i+1)).replace(0,np.nan)).values
        r['br']=br.iloc[i]; r['br15']=br.iloc[i]-br.iloc[max(i-15,0)]
        r['mid']=(ip['NIFTYMIDCAP150'].iloc[i]/ip['NIFTYMIDCAP150'].iloc[0]-1)*100 if 'NIFTYMIDCAP150' in ip else np.nan
        r['nif15']=(ip['NIFTY'].iloc[i]/ip['NIFTY'].iloc[max(i-15,0)]-1)*100 if 'NIFTY' in ip else np.nan
        for h in (15,30,60): r[f'f{h}']=(P.iloc[min(i+h,len(P)-1)]/p-1).values*100
        r['fclose']=(P.iloc[-1]/p-1).values*100; out.append(r)
D=pd.concat(out); D.to_pickle('feat_all.pkl'); print(D.shape)

# FORTIS-type study: stock strong while the market is weak (breadth<45 & Nifty below open; mirror), + SECTOR / FLOW / BOOK support; simple-stop exit.
import pandas as pd, numpy as np, json, collections
COST=0.15; SEC=json.load(open('sectors.json'))   # sector map: symbol -> sector (repo copy needed)
F=pd.read_pickle('feat_all.pkl').set_index(['day','sym','m']); days=sorted({d for d,_,_ in F.index}); A=set(days[:10])
res=collections.defaultdict(lambda: collections.defaultdict(list))
for day in days:
    c=pd.read_csv(f'/mnt/user-data/uploads/live-feed/data/candles-{day}.csv'); c['m']=c.time.str[:2].astype(int)*60+c.time.str[3:5].astype(int); c=c[(c.m>=555)&(c.m<=915)]
    P=c.pivot_table(index='m',columns='symbol',values='close').ffill(); H=c.pivot_table(index='m',columns='symbol',values='high').ffill(); L=c.pivot_table(index='m',columns='symbol',values='low').ffill()
    V=c.pivot_table(index='m',columns='symbol',values='volume').fillna(0); O=c.sort_values('m').groupby('symbol').open.first()
    st=[s for s in P.columns if not s.startswith('NIFTY') and s!='INDIAVIX']; to=(P[st]*V[st]).sum()/1e7; liq=[s for s in st if to[s]>=25]
    R=(P[liq]/O[liq]-1)*100; VW=(P[liq]*V[liq]).cumsum()/V[liq].cumsum().replace(0,np.nan); br=(R>0).mean(axis=1)*100; nif=(P['NIFTY']/O['NIFTY']-1)*100
    done=set()
    for m in range(570,661,5):
        for s in liq:
            if s in done: continue
            r=R.at[m,s]; sec=SEC.get(s); peers=[p for p in liq if SEC.get(p)==sec and p!=s] if sec else []
            secr=R.loc[m,peers].mean() if len(peers)>=3 else np.nan
            for sg in (1,-1):
                if not (((br[m]<45 and nif[m]<0) if sg>0 else (br[m]>55 and nif[m]>0)) and ((r>1 and P.at[m,s]>VW.at[m,s]) if sg>0 else (r<-1 and P.at[m,s]<VW.at[m,s]))): continue
                done.add(s)
                try: f=F.loc[(day,s,m)]; of15,bimb=f.of15,f.bookimb
                except KeyError: of15,bimb=np.nan,np.nan
                tg={'SECTOR':secr==secr and secr*sg>0.3,'FLOW':of15==of15 and of15*sg>0,'BOOK':bimb==bimb and bimb*sg>0.1}
                e=P.at[m,s]; Rr=e*0.01; stop=e-sg*Rr; best=0; out=None
                for mm in range(m+1,916):
                    h,l=H.at[mm,s],L.at[mm,s]
                    if (sg>0 and l<=stop) or (sg<0 and h>=stop): out=(stop-e)*sg/e*100; break
                    best=max(best,((h-e) if sg>0 else (e-l))/Rr)
                    if best>=1.5: stop=max(stop*sg,(e+sg*(best-1)*Rr)*sg)*sg
                if out is None: out=(P[s].iloc[-1]-e)*sg/e*100
                h='A' if day in A else 'B'
                for k,ok in [('RS only',True),('RS+SECTOR',tg['SECTOR']),('RS+FLOW',tg['FLOW']),('RS+SECTOR+FLOW',tg['SECTOR'] and tg['FLOW']),('RS+BOOK',tg['BOOK']),('RS+ALL3',tg['SECTOR'] and tg['FLOW'] and tg['BOOK'])]:
                    if ok: res[k][h].append(out-COST)
                break
for k,v in res.items(): a,b=v['A'],v['B']; print(k,len(a),np.mean(a) if a else 0,len(b),np.mean(b) if b else 0,np.mean(a+b)*1000)

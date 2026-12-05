# bundle -> per stock-day features at 09:30 + outcomes (minute data; valid fields: prices/volumes at minute boundaries)
import gzip, io, sys, numpy as np, pandas as pd
out=[]
def feat(name,raw):
    d=pd.read_csv(io.BytesIO(gzip.decompress(raw)))
    if len(d)<500: return None
    t=d.time.str; d['day']=t[:10]; d['m']=t[11:13].astype(int)*60+t[14:16].astype(int)
    d=d[(d.m>=555)&(d.m<=929)]
    g=d.groupby('day',sort=True)
    o=g.open.first(); close=g.close.last()
    def win(a,b): return d[(d.m>=a)&(d.m<b)].groupby('day')
    w5=win(555,560); w15=win(555,570); rest=win(570,916)
    D=pd.DataFrame({'o':o,'close':close,'c920':w5.close.last(),'c930':w15.close.last(),'v5':w5.volume.sum(),'v15':w15.volume.sum(),
       'h15':w15.high.max(),'l15':w15.low.min(),'hi':rest.high.max(),'lo':rest.low.min(),'c1515':win(570,916).close.last(),
       'dvol':g.volume.sum(),'dh':g.high.max(),'dl':g.low.min(),'vw15':(w15.apply(lambda x:(x.close*x.volume).sum()/max(x.volume.sum(),1)))})
    D=D.dropna(subset=['c930','c1515'])
    if len(D)<30: return None
    pc=D.close.shift(1)
    D['sym']=name; D['gap']=(D.o/pc-1)*100; D['r5']=(D.c920/D.o-1)*100; D['r15']=(D.c930/D.o-1)*100
    D['rng15']=(D.h15-D.l15)/D.o*100; D['loc15']=(D.c930-D.l15)/(D.h15-D.l15).replace(0,np.nan); D['vwd']=(D.c930/D.vw15-1)*100
    D['to15']=D.v15*D.c930/1e7
    D['rv5']=D.v5/D.v5.shift(1).rolling(10).mean(); D['rv15']=D.v15/D.v15.shift(1).rolling(10).mean(); D['rvday1']=(D.dvol/D.dvol.rolling(20).mean()).shift(1)
    D['p1']=(D.close/D.close.shift(1)-1).shift(1)*100; D['p5']=(D.close/D.close.shift(5)-1).shift(1)*100; D['p20']=(D.close/D.close.shift(20)-1).shift(1)*100
    atr=((D.dh-D.dl)/D.close*100).rolling(20).mean().shift(1); D['atr']=atr; D['prng1']=((D.dh-D.dl)/D.close*100).shift(1)
    D['hi20d']=(D.o/D.dh.rolling(20).max().shift(1)-1)*100; D['lo20d']=(D.o/D.dl.rolling(20).min().shift(1)-1)*100
    D['to20']=(D.dvol*D.close/1e7).rolling(20).mean().shift(1)
    D['fwd']=(D.c1515/D.c930-1)*100; D['mfeU']=(D.hi/D.c930-1)*100; D['mfeD']=(D.lo/D.c930-1)*100; D['dmove']=(D.close/D.o-1)*100
    return D.drop(columns=['dh','dl','vw15']).reset_index()
for fn in sys.argv[1:]:
    f=open(fn,'rb')
    while True:
        h=f.readline()
        if not h: break
        n,b=h.decode().rstrip('\n').split('\t'); raw=f.read(int(b))
        try:
            r=feat(n,raw)
            if r is not None: out.append(r)
        except Exception as e: print('ERR',n,e)
A=pd.concat(out); yr=A.day.str[:4].iloc[0]; A.to_pickle(f'feat-{yr}.pkl'); print(yr,A.shape,A.sym.nunique(),sorted(s for s in A.sym.unique() if 'NIFTY' in s or 'INDIA' in s)[:20])

import pandas as pd, numpy as np, json, glob, os, warnings; warnings.filterwarnings('ignore')
S=pd.read_pickle('S2.pkl').reset_index(drop=True); A=pd.read_pickle('allscores.pkl')[['day','sym','srk']]
S=S.merge(A,on=['day','sym'],how='left'); S['f15']=(S.c1515/S.o-1)*100; S['ay']=S.f15.abs()
S['ev']=((S.bm_today+S.bm_yday+S.ann_res)>0); S['alpha1']=S.ev&(S.srk<=20)
SEC=json.load(open('sectors.json')); S['sector']=S.sym.map(SEC).fillna('other')
S['top5']=S.groupby('day').ay.rank(ascending=False)<=5
T=S[S.yr>='2023']
def mapping(name,flag,df=T):
    top=df[df.top5]; cov=flag[df.index].mean()*100
    cap=flag[top.index].mean()*100; base=cov
    inc=(flag[top.index]&~df.loc[top.index,'alpha1']).mean()*100; ov=(flag[df.index]&df.alpha1).sum()/max(flag[df.index].sum(),1)*100
    print(f'{name:44} coverage {cov:5.2f}% of stock-days | captures {cap:5.2f}% of top-5 movers (lift {cap/max(base,1e-9):4.1f}x) | incremental vs Alpha#1 {inc:5.2f}% | overlap with Alpha#1 {ov:4.1f}% of its flags')
print('BASE: Alpha #1 list:'); mapping('Alpha #1 (results + engine<=20)',T.alpha1)
# F&O ban
mapping('F&O ban list (pre-open, 5y)',T.fo_ban>0)
mapping('F&O ban AND engine<=20',(T.fo_ban>0)&(T.srk<=20))
# global -> sector
G={k:pd.read_csv(f'/mnt/user-data/uploads/live-feed/data/global/{k}.csv') for k in ['NASDAQ','SP500','CRUDE_BRENT','GOLD','DOLLAR_INDEX','USDINR','US10Y','USVIX']}
days=sorted(S.day.unique()); out={}
for k,g in G.items():
    g=g.dropna(subset=['close']); g['ret']=g.close.pct_change()*100; g=g.set_index('date')
    # last global close strictly before the Indian day's date (US close happens after Indian close of the previous calendar day)
    idx=np.searchsorted(g.index.values,np.array(days),side='left')-1
    r=g.ret.values[np.clip(idx,0,len(g)-1)]; sd=g.ret.rolling(250).std().values[np.clip(idx,0,len(g)-1)]
    out[k]=pd.Series(r/sd,index=days)
Z=pd.DataFrame(out); T=T.join(Z,on='day')
LINK={'NASDAQ':['it'],'CRUDE_BRENT':['energy'],'GOLD':[],'DOLLAR_INDEX':['it','pharma'],'USDINR':['it','pharma'],'US10Y':['bank','finance'],'SP500':['it']}
for k,secs in LINK.items():
    if not secs: continue
    big=T[k].abs()>=1.5
    mapping(f'{k} |z|>=1.5 overnight -> {"/".join(secs)} stocks',big&T.sector.isin(secs))
# sector co-move: does a big global move make its sector's stocks move more?
for k,secs in LINK.items():
    if not secs: continue
    x=T[T.sector.isin(secs)]; b=x[k].abs()>=1.5
    print(f'   {k:12} -> {"/".join(secs):12}: |move| on big-z days {x[b].ay.mean():.2f}% vs other days {x[~b].ay.mean():.2f}% (n days {x[b].day.nunique()}); same-sign open->15:15 vs global move {(np.sign(x[b].f15)==np.sign(x[b][k])).mean()*100:.0f}%; gap same-sign {(np.sign(x[b].gap)==np.sign(x[b][k])).mean()*100:.0f}%')
T[['day','sym','yr','top5','alpha1','fo_ban','srk','sector']+list(Z.columns)].to_pickle('r013_T.pkl')

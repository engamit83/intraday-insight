import sys,gzip,io,glob,numpy as np,pandas as pd,json,collections
yr=sys.argv[1]
SECT={'Power':'NIFTYENERGY','Capital Goods':'NIFTYINFRA','Construction':'NIFTYINFRA','Construction Materials':'NIFTYINFRA','Realty':'NIFTYREALTY',
 'Metals & Mining':'NIFTYMETAL','Automobile and Auto Components':'NIFTYAUTO','Information Technology':'NIFTYIT','Financial Services':'NIFTYFINSERV',
 'Healthcare':'NIFTYPHARMA','Fast Moving Consumer Goods':'NIFTYFMCG','Oil Gas & Consumable Fuels':'NIFTYENERGY','Media Entertainment & Publication':'NIFTYMEDIA'}
ind={l.split(',')[0].strip():l.strip().split(',',1)[1].strip() for l in open('/home/claude/intraday-insight/tools/data/nifty500-industry.csv') if not l.startswith('SYMBOL')}
D={}
for fn in sorted(glob.glob(f'/mnt/user-data/uploads/live-feed/data/kite/bundle-{yr}-*.bin')):
  f=open(fn,'rb')
  while True:
    h=f.readline()
    if not h: break
    n,b=h.decode().rstrip('\n').split('\t'); raw=f.read(int(b))
    d=pd.read_csv(io.BytesIO(gzip.decompress(raw)))
    D[n]=d
days=sorted({t[:10] for t in D['NIFTY500'].time})
di={d:i for i,d in enumerate(days)}
syms=list(D); si={s:i for i,s in enumerate(syms)}
S,ND,M=len(syms),len(days),375
O=np.full((S,ND,M),np.nan,np.float32);H=O.copy();L=O.copy();C=O.copy();V=O.copy()
for s,d in D.items():
  t=d.time.values
  if len(t)==0: continue
  dd=np.array([di.get(x[:10],-1) for x in t],dtype=int); mm=np.array([(int(x[11:13])*60+int(x[14:16]))-555 for x in t],dtype=int)
  ok=(dd>=0)&(mm>=0)&(mm<M)
  k=si[s]; O[k,dd[ok],mm[ok]]=d.open.values[ok];H[k,dd[ok],mm[ok]]=d.high.values[ok];L[k,dd[ok],mm[ok]]=d.low.values[ok];C[k,dd[ok],mm[ok]]=d.close.values[ok];V[k,dd[ok],mm[ok]]=d.volume.values[ok]
del D
# forward-fill closes within day
for k in range(S):
  c=C[k]; m=np.isnan(c); idx=np.where(~m,np.arange(M),0); np.maximum.accumulate(idx,axis=1,out=idx); C[k]=np.take_along_axis(c,idx,axis=1)
stk=[i for i,s in enumerate(syms) if not s.startswith('NIFTY') and s!='INDIAVIX']
dopen=O[:,:,0]
# breadth per day/minute
above=(C[stk]>dopen[stk][:,:,None]); valid=~np.isnan(C[stk])&~np.isnan(dopen[stk])[:,:,None]
br=100*(above&valid).sum(0)/np.maximum(valid.sum(0),1)  # ND x M
v5=np.nansum(V[:,:,0:5],axis=2)
pclose=np.full((S,ND),np.nan,np.float32)
for k in range(S): pclose[k,1:]=C[k][:-1,-1]
pc_s=pclose[stk]; abv=(C[stk]>pc_s[:,:,None]); vv=~np.isnan(C[stk])&~np.isnan(pc_s)[:,:,None]
pcb=100*(abv&vv).sum(0)/np.maximum(vv.sum(0),1)
# sector breadth from OUR stocks (equal weight, all sizes), per industry
ibr={}
groups=collections.defaultdict(list)
for i in stk: groups[ind.get(syms[i])].append(i)
for g,ix in groups.items():
  ab=(C[ix]>dopen[ix][:,:,None]); va=~np.isnan(C[ix])&~np.isnan(dopen[ix])[:,:,None]
  ibr[g]=(ab&va).sum(0).astype(np.float32); ibr[g+'#n']=va.sum(0).astype(np.float32)
n5=C[si['NIFTY500']]
res=[]
for k in stk:
  s=syms[k]; sec=SECT.get(ind.get(s)); sk=si.get(sec) if sec else None
  for d in range(10,ND):
    op=dopen[k,d]
    if not op or np.isnan(op) or op<50: continue
    base=np.nanmean(v5[k,d-10:d])
    if not base or np.isnan(base) or v5[k,d]<3*base: continue
    p920=C[k,d,4]
    if np.isnan(p920) or p920==op: continue
    sg=1 if p920>op else -1
    c=C[k,d]
    for m in range(5,61):
      if np.isnan(c[m]) or np.isnan(c[m-1]): continue
      if (c[m-1]-c[m])*sg < 0.005*op: continue
      p0=c[m-1]; stop=p0-sg*0.01*op; out='eod'
      for j in range(m+1,361):
        hi,lo=H[k,d,j],L[k,d,j]
        if np.isnan(hi): continue
        adverse=(lo<=stop) if sg==1 else (hi>=stop); back=(hi>=p0) if sg==1 else (lo<=p0)
        if adverse and back: out='amb'; break
        if adverse: out='real'; break
        if back: out='noise'; break
      a5=(n5[d,m]/n5[d,m-1]-1)*100*sg
      ab=(br[d,m]-br[d,m-1])*sg
      asc=None if sk is None else (C[sk,d,m]/C[sk,d,m-1]-1)*100*sg
      g=ind.get(s); 
      if g in groups and len(groups[g])>1:
        a1=ibr[g][d,m]-(1 if c[m]>op else 0); n1=ibr[g+'#n'][d,m]-1; a0=ibr[g][d,m-1]-(1 if c[m-1]>op else 0); n0=ibr[g+'#n'][d,m-1]-1
        ib=float((a1/max(n1,1)-a0/max(n0,1))*100*sg)
      else: ib=None
      res.append(dict(brs=float((br[d,m]-br[d,0])*sg),pcbs=float((pcb[d,m]-pcb[d,0])*sg),br_lvl=float((br[d,m]-50)*sg),ib=ib,y=yr,d=days[d],s=s,side=sg,m=m,n5=float(a5),br=float(ab),sc=None if asc is None or np.isnan(asc) else float(asc),out=out))
      break
json.dump(res,open(f'/tmp/fd/old5-{yr}.json','w'))
print(yr,len(res),collections.Counter(r['out'] for r in res))

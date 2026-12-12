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
# sector breadth from OUR stocks (equal weight, all sizes), per industry
ibr={}
groups=collections.defaultdict(list)
for i in stk: groups[ind.get(syms[i])].append(i)
for g,ix in groups.items():
  ab=(C[ix]>dopen[ix][:,:,None]); va=~np.isnan(C[ix])&~np.isnan(dopen[ix])[:,:,None]
  ibr[g]=(ab&va).sum(0).astype(np.float32); ibr[g+'#n']=va.sum(0).astype(np.float32)
n5=C[si['NIFTY500']]

pclose=np.full((S,ND),np.nan,np.float32)
for k in range(S):
  cc=C[k]; pclose[k,1:]=cc[:-1,-1]
ib_lvl={};
for g,ix in groups.items():
  ib_lvl[g]=None
res=[]
n50=C[si['NIFTY']]
pc_s=pclose[stk]
abv=(C[stk]>pc_s[:,:,None]); vv=~np.isnan(C[stk])&~np.isnan(pc_s)[:,:,None]
pcb=100*(abv&vv).sum(0)/np.maximum(vv.sum(0),1)
for d in range(10,ND):
  cand=[]
  for k in stk:
    op=dopen[k,d]
    if not op or np.isnan(op) or op<50: continue
    base=np.nanmean(v5[k,d-10:d])
    if not base or np.isnan(base) or v5[k,d]<3*base: continue
    p920=C[k,d,4]
    if np.isnan(p920) or p920==op: continue
    sg=1 if p920>op else -1
    pc=pclose[k,d]
    if pc and not np.isnan(pc) and (op/pc-1)*100*sg>1: continue
    tov=np.nansum(V[k,d,0:5]*C[k,d,0:5])
    cand.append((v5[k,d]/base,k,sg))
  cand.sort(reverse=True)
  for rv,k,sg in cand[:10]:
    s=syms[k]; op=dopen[k,d]
    hiR=np.nanmax(H[k,d,0:5]); loR=np.nanmin(L[k,d,0:5])
    lvl=hiR if sg==1 else loR
    m0=None
    for m in range(5,61):
      if np.isnan(H[k,d,m]): continue
      if (sg==1 and H[k,d,m]>lvl) or (sg==-1 and L[k,d,m]<lvl): m0=m; break
    if m0 is None: continue
    entry=lvl*(1+0.0002*sg)
    stop=loR if sg==1 else hiR
    dist=abs(entry-stop)/entry
    dist=min(max(dist,0.005),0.015); stop=entry*(1-sg*dist)
    tgt=entry*(1+sg*0.015); out='none'
    for j in range(m0+1,361):
      hi,lo=H[k,d,j],L[k,d,j]
      if np.isnan(hi): continue
      st=(lo<=stop) if sg==1 else (hi>=stop); tg=(hi>=tgt) if sg==1 else (lo<=tgt)
      if st: out='bad'; break
      if tg: out='good'; break
    if out=='none': out='good' if (C[k,d,360]-entry)*sg>0 else 'bad'
    m=m0
    g=ind.get(s)
    def sb(mm):
      if g not in groups or len(groups[g])<2: return None
      a=ibr[g][d,mm]-(1 if C[k,d,mm]>op else 0); n=ibr[g+'#n'][d,mm]-1; return 100*a/max(n,1)
    rec=dict(y=yr,d=days[d],s=s,sg=sg,m=m,out=out,
      br=float(br[d,m]), brd=float(br[d,m]-br[d,max(m-5,0)]),
      n5l=float((n5[d,m]/dopen[si['NIFTY500'],d]-1)*100), n5d=float((n5[d,m]/n5[d,max(m-5,0)]-1)*100),
      n50l=float((n50[d,m]/dopen[si['NIFTY'],d]-1)*100),
      br0=float(br[d,0]), brs=float(br[d,m]-br[d,0]), pcb0=float(pcb[d,0]), pcbs=float(pcb[d,m]-pcb[d,0]))
    a,b=sb(m),sb(max(m-5,0)); rec['sbl']=a; rec['sbd']=None if a is None or b is None else a-b
    res.append(rec)
json.dump(res,open(f'/tmp/fd/ent2-{yr}.json','w'),default=float)
print(yr,len(res),collections.Counter(r['out'] for r in res))

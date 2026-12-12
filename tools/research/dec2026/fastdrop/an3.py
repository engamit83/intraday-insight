import sys,gzip,csv,json
day,path=sys.argv[1],sys.argv[2]
SECT={'Power':'NIFTYENERGY','Capital Goods':'NIFTYINFRA','Realty':'NIFTYREALTY','Metals & Mining':'NIFTYMETAL','Chemicals':None,
 'Automobile and Auto Components':'NIFTYAUTO','Information Technology':'NIFTYIT','Financial Services':'NIFTYFINSERV',
 'Consumer Durables':'NIFTYCONSDURABLE','Consumer Services':'NIFTYCONSUMPTION','Healthcare':'NIFTYHEALTHCARE'}
ind={l.split(',')[0].strip():l.strip().split(',',1)[1].strip() for l in open('/home/claude/intraday-insight/tools/data/nifty500-industry.csv') if l[0]!='S'}
ev=[l.split() for l in open('/tmp/fd_events.txt') if l.startswith(day)]
tr=list(csv.DictReader(open(f'/mnt/user-data/uploads/live-feed/data/sip-trades-{day}.csv')))
def sec(t): h,m,s=t.split(':'); return int(h)*3600+int(m)*60+float(s)
E_=[]
for d,t,side,sym,ns in ev:
  ts=sec(t)
  # the trade open at that time
  cand=[r for r in tr if r['symbol']==sym and sec(r['entry_time'])<=ts and sec(r['exit_time'])>=ts-1]
  r=cand[0]
  E_.append(dict(t=t,ts=ts,side=side,sym=sym,sect=SECT.get(ind.get(sym)),entry=float(r['entry']),stop0=float(r['stop0']),
    exit=float(r['exit']),reason=r['reason'],net=int(float(r['net_rs'])),exit_ts=sec(r['exit_time'])))
cps=sorted({e['ts']-60 for e in E_}|{e['ts'] for e in E_}|{9*3600+16*60})
IDX=set()
opens={};last={};snaps={};ci=0
path_px={e['sym']:[] for e in E_}
f=gzip.open(path,'rt') if path.endswith('.gz') else open(path)
next(f)
def snap(cp):
  stk=[s for s in opens if not s.startswith('NIFTY') and s!='INDIAVIX']
  if not stk: return
  up=sum(1 for s in stk if last[s]>opens[s]); snaps[cp]=dict(b=100*up/len(stk),**{k:v for k,v in last.items() if k.startswith('NIFTY')})
  for e in E_:
    grp=[s for s in stk if ind.get(s)==ind.get(e['sym']) and s!=e['sym']]
    snaps[cp]['ib_'+e['sym']]=100*sum(1 for s in grp if last[s]>opens[s])/len(grp) if grp else None
for line in f:
  p=line.split(',',3); ts=sec(p[0]); s=p[1]
  try: px=float(p[2])
  except: continue
  if ts<9*3600+15*60: continue
  while ci<len(cps) and ts>cps[ci]: snap(cps[ci]); ci+=1
  if s not in opens: opens[s]=px
  last[s]=px
  if s in path_px: path_px[s].append((ts,px))
while ci<len(cps): snap(cps[ci]); ci+=1
out=[]
for e in E_:
  a,b=snaps[e['ts']-60],snaps[e['ts']]; sg=1 if e['side']=='BUY' else -1; z=snaps.get(9*3600+16*60) or min((v for k,v in snaps.items()),key=lambda v:0)
  n5=(b['NIFTY500']/a['NIFTY500']-1)*100; n50=(b['NIFTY']/a['NIFTY']-1)*100; br=b['b']-a['b']
  sc=(b[e['sect']]/a[e['sect']]-1)*100 if e['sect'] and e['sect'] in a and e['sect'] in b else None
  # after the drop: original stop first (real) or back to entry first (noise)?
  res='neither'
  for ts,px in path_px[e['sym']]:
    if ts<=e['ts'] or ts>15*3600+15*60: continue
    if (px-e['stop0'])*sg<=0: res='REAL (hit original stop)'; break
    if (px-e['entry'])*sg>=0: res='NOISE (back to entry)'; break
  out.append(dict(day=day,t=e['t'],side=e['side'],sym=e['sym'],sect=e['sect'],n5=round(n5,3),n5_against=n5*sg<0,n50=round(n50,3),n50_against=n50*sg<0,
    br_from=round(a['b'],1),br_to=round(b['b'],1),br_against=br*sg<0,sc=None if sc is None else round(sc,3),sc_against=None if sc is None else sc*sg<0,
    ib_from=a['ib_'+e['sym']],ib_to=b['ib_'+e['sym']],ib_against=None if a['ib_'+e['sym']] is None else (b['ib_'+e['sym']]-a['ib_'+e['sym']])*sg<0,ind=ind.get(e['sym']),
    br916=round(z['b'],1),brs=round((b['b']-z['b'])*sg,1),
    after=res,live_net=e['net'],live_reason=e['reason']))
for o in out: print(json.dumps(o))

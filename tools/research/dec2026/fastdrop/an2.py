import sys,gzip,json
day,path=sys.argv[1],sys.argv[2]
ev=[l.split() for l in open('/tmp/fd/fd_events.txt') if l.startswith(day)]
def sec(t): h,m,s=t.split(':'); return int(h)*3600+int(m)*60+float(s)
E_=[dict(t=t,ts=sec(t),side=side,sym=sym) for d,t,side,sym,ns in ev]
want={e['sym'] for e in E_}|{'INDIAVIX'}
lo=min(e['ts'] for e in E_)-400
lo=max(lo,9*3600+15*60); hi=max(e['ts'] for e in E_)+1
rows={s:[] for s in want}
f=gzip.open(path,'rt') if path.endswith('.gz') else open(path); next(f)
for line in f:
  p=line.rstrip('\n').split(',')
  p+=['']*(10-len(p))
  if p[1] not in want: continue
  ts=sec(p[0])
  if ts<lo: continue
  if ts>hi: break
  fl=lambda x: float(x) if x not in ('',None) else None
  rows[p[1]].append((ts,fl(p[2]),fl(p[3]),fl(p[4]),fl(p[5]),fl(p[6]),fl(p[7]),fl(p[8]),fl(p[9])))
def at(rs,ts):
  last=None
  for r in rs:
    if r[0]>ts: break
    last=r
  return last
for e in E_:
  rs=rows[e['sym']]; t=e['ts']; sg=1 if e['side']=='BUY' else -1
  a,b=at(rs,t-60),at(rs,t); base0=at(rs,t-360) or (rs[0] if rs else None)
  o={'day':day,'t':e['t'],'sym':e['sym'],'side':e['side']}
  # volume: shares traded in the drop minute vs avg/min over previous 5 min
  if a and b and base0 and a[2] and b[2] and base0[2]:
    mins=max((a[0]-base0[0])/60,0.5); vd=b[2]-a[2]; vb=(a[2]-base0[2])/mins; o['vol_x']=round(vd/vb,2) if vb>0 else None; o['base_min']=round(mins,1)
  # book: sellers/buyers waiting (for BUY), buyers/sellers (for SELL)
  def ratio(r):
    if not r or not r[7] or not r[8]: return None
    return r[8]/r[7] if sg==1 else r[7]/r[8]
  ra,rb=ratio(a),ratio(b); o['book_from']=None if ra is None else round(ra,2); o['book_to']=None if rb is None else round(rb,2)
  # top of book on our side (bid qty for BUY, offer qty for SELL)
  def top(r):
    if not r: return None
    return r[4] if sg==1 else r[6]
  ta,tb=top(a),top(b); o['top_x']=round(tb/ta,2) if ta and tb is not None else None
  # aggressive trades in window: price at/below bid (BUY) or at/above offer (SELL)
  w=[r for r in rs if t-60<r[0]<=t and r[1] and r[3] and r[5]]
  if w:
    agg=sum(1 for r in w if (r[1]<=r[3] if sg==1 else r[1]>=r[5])); o['agg']=round(agg/len(w),2)
  def spr(r): return None if not r or not r[3] or not r[5] else (r[5]-r[3])/((r[5]+r[3])/2)*100
  sa,sb=spr(a),spr(b); o['spread_from']=None if sa is None else round(sa,3); o['spread_to']=None if sb is None else round(sb,3)
  va,vb2=at(rows['INDIAVIX'],t-60),at(rows['INDIAVIX'],t)
  o['vix']=round((vb2[1]/va[1]-1)*100,2) if va and vb2 and va[1] and vb2[1] else None
  print(json.dumps(o))

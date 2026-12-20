# 20 Dec (owner plan point 4): link recorded news to our stocks WITHOUT changing the live recorder (freeze).
# usage: python3 news-tag.py kite-instruments-DAY.csv out.csv news-live-*.csv
# NSE announcements start with the company name ("Sanofi India Limited - ..."); match it to the NSE instrument 'name';
# market news (ET/PIB/RBI/SEBI) is matched by the company's short name appearing in the text. Output: day,time,symbol,kind,match,subject
import csv,re,sys
inst,out,files=sys.argv[1],sys.argv[2],sys.argv[3:]
def norm(s): s=s.upper(); s=re.sub(r'\b(LIMITED|LTD|THE|INDIA|OF|AND|&|CO|COMPANY|CORPORATION|CORP)\b',' ',s); return re.sub(r'[^A-Z0-9]+',' ',s).strip()
name2sym={};short={}
for r in csv.DictReader(open(inst)):
  if r.get('exchange')!='NSE' or r.get('segment')!='NSE' or r.get('instrument_type')!='EQ': continue
  n=norm(r['name'] or '')
  if n: name2sym.setdefault(n,r['tradingsymbol'])
  w=n.split()
  if w and len(w[0])>=4: short.setdefault(w[0],set()).add(r['tradingsymbol'])
rows=[]
for f in files:
  day=re.search(r'(\d{4}-\d{2}-\d{2})',f).group(1)
  for r in csv.DictReader(open(f)):
    subj=r['subject'];sym=None;how=''
    if r['symbol']=='NSE-ANN':
      head=norm(subj.split(' - ')[0]); sym=name2sym.get(head); how='name' if sym else ''
    else:
      U=norm(subj)
      for n,s in name2sym.items():
        if len(n)>=8 and f' {n} ' in f' {U} ': sym=s;how='text';break
    if sym: rows.append([day,r['seen'],sym,r['kind'],how,subj[:200]])
csv.writer(open(out,'w')).writerows([['day','seen','symbol','kind','match','subject']]+rows)
print('tagged',len(rows))

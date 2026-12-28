"""Voteview 119th Congress CSVs -> site/rc/{H,S}.json, and verify/fill featured votes in site/votes.json.
usage: python3 build_rollcalls.py <voteview_dir> <site_dir> <congress e.g. 119> [--write-featured]
Needs <voteview_dir>/{H,S}<congress>_{rollcalls,votes,members}.csv from https://voteview.com/static/data/out/{rollcalls,votes,members}/
Writes <site_dir>/rc/{H,S}<congress>.json and updates <site_dir>/rc/index.json."""
import csv,json,sys,unicodedata,os,collections
vv,site,CG=sys.argv[1],sys.argv[2],sys.argv[3];WRITE='--write-featured' in sys.argv
n=lambda s:unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode()
ros=json.load(open(f'{site}/roster.json'))['members'];V=json.load(open(f'{site}/votes.json'))
byid={m['id']:m for m in ros}
code=lambda c:{'1':'Y','2':'Y','3':'Y','4':'N','5':'N','6':'N','7':'P','8':'-','9':'-'}.get(c,'.')
os.makedirs(f'{site}/rc',exist_ok=True);report=[];RC={}
for ch,cn in (('H','rep'),('S','sen')):
  rcs=list(csv.DictReader(open(f'{vv}/{ch}{CG}_rollcalls.csv')))
  rcs.sort(key=lambda r:int(r['rollnumber']))
  idx={int(r['rollnumber']):i for i,r in enumerate(rcs)}
  mem={m['icpsr']:m for m in csv.DictReader(open(f'{vv}/{ch}{CG}_members.csv')) if m['chamber']!='President'}
  votes=collections.defaultdict(lambda:['.']*len(rcs))
  for r in csv.DictReader(open(f'{vv}/{ch}{CG}_votes.csv')):
    m=mem.get(r['icpsr'])
    if not m or not m['bioguide_id'] or int(r['rollnumber']) not in idx: continue
    votes[m['bioguide_id']][idx[int(r['rollnumber'])]]=code(r['cast_code'])
  out={'updated':rcs[-1]['date'],'rc':[[int(r['rollnumber']),r['date'],r['bill_number'],r['vote_question'],(r['vote_desc'] or r['dtl_desc'])[:160],r['vote_result'],int(r['yea_count']),int(r['nay_count'])] for r in rcs],
       'v':{k:''.join(v) for k,v in votes.items() if k in byid},
       'nom':{m['bioguide_id']:[round(float(m['nominate_dim1']),3),round(float(m['nominate_dim2']),3)] for m in mem.values() if m['bioguide_id'] in byid and m.get('nominate_dim1') not in (None,'')}}
  json.dump(out,open(f'{site}/rc/{ch}{CG}.json','w'),separators=(',',':'),ensure_ascii=False)
  RC[cn]=(rcs,idx,votes)
  print(ch,len(rcs),'roll calls',len(out['v']),'current members matched;',os.path.getsize(f'{site}/rc/{ch}{CG}.json')//1024,'KB')
# featured votes
keyof=lambda m:n(m['l'])+'|'+m['s']
for b in V['bills']:
  for cn,r in b['votes'].items():
    rcs,idx,votes=RC[cn]
    if not (rcs[0]['date']<=r['date']<=rcs[-1]['date']) and 'rc' not in r: continue
    if r.get('cg',str(119 if r['date']<'2027-01-03' else 120))!=CG: continue
    cands=[x for x in rcs if x['date']==r['date']]
    def score(x):
      ys=sum(1 for m in ros if m['c']==cn and votes.get(m['id'],'')[idx[int(x['rollnumber'])]:idx[int(x['rollnumber'])]+1]=='Y')
      # compare against our stored record
      mine=0;tot=0
      for m in ros:
        if m['c']!=cn or m['since']>r['date']: continue
        a=votes.get(m['id']);
        if not a: continue
        av=a[idx[int(x['rollnumber'])]];k=keyof(m);p=V['partyAtVote'].get(k,m['p'])
        ov=r['over'].get(k,r['d'].get(p,r['d']['D']))
        if av in 'YN-P': tot+=1;mine+= (av==ov) or (av in '-P' and ov=='X')
      return mine/max(tot,1)
    if 'rc' in r: best=[x for x in rcs if int(x['rollnumber'])==r['rc']][0]
    else:
      import re
      t=r.get('tally') or (lambda m:m and (int(m.group(1)),int(m.group(2))))(re.search(('Senate' if cn=='sen' else 'House')+r'[^0-9]*(\d+)[–-](\d+)',b['result']))
      if not t and cn=='sen' and b['num']=='Nomination': t=(lambda m:m and (int(m.group(1)),int(m.group(2))))(re.search(r'(\d+)[–-](\d+)',b['result']))
      pri=lambda x:(score(x),(int(x['yea_count']),int(x['nay_count']))==tuple(t) if t else 0,next((9-i for i,w in enumerate(('Passage','Nomination','Joint Resolution','Concur','Suspend','Discharge','Cloture')) if w in x['vote_question']),0),int(x['rollnumber']))
      best=max(cands,key=pri) if cands else None
    if not best: report.append(f"{b['k']} {cn}: NO roll call on {r['date']}");continue
    sc=score(best);i=idx[int(best['rollnumber'])]
    diffs=[]
    for m in ros:
      if m['c']!=cn or m['since']>r['date']: continue
      a=votes.get(m['id'])
      if not a: continue
      av=a[i];k=keyof(m);p=V['partyAtVote'].get(k,m['p']);ov=r['over'].get(k,r['d'].get(p,r['d']['D']))
      if av=='.': continue
      avx='X' if av in '-P' else av
      if avx!=ov: diffs.append(f"{m['n']} ({m['p']}-{m['s']}): ours {ov}, official {avx}")
    report.append(f"{b['k']} {cn}: roll {best['rollnumber']} {best['date']} {best['bill_number']} {best['vote_question']} {best['yea_count']}-{best['nay_count']} match={sc:.3f} diffs={len(diffs)}"+(''.join('\n    '+d for d in diffs[:12])))
    if WRITE:
      r['rc']=int(best['rollnumber']);new={}
      for m in ros:
        if m['c']!=cn or m['since']>r['date']: continue
        a=votes.get(m['id'])
        if not a or a[i]=='.': continue
        k=keyof(m);p=V['partyAtVote'].get(k,m['p']);avx='X' if a[i] in '-P' else a[i]
        if avx!=r['d'].get(p,r['d']['D']): new[k]=avx
      r['over']=new;r['verified']='voteview'
ix=f'{site}/rc/index.json';I=json.load(open(ix)) if os.path.exists(ix) else {'congresses':[]}
if CG not in I['congresses']: I['congresses'].append(CG);I['congresses'].sort()
json.dump(I,open(ix,'w'))
if WRITE: json.dump(V,open(f'{site}/votes.json','w'),indent=1,ensure_ascii=False)
print('\n'.join(report))

"""Add incorporated-place (and New England town) borders to site/districts/ST.json as field 'b'."""
import shapefile, json, math, os, sys
sys.path.insert(0,'src')
FIPS={'01':'AL','02':'AK','04':'AZ','05':'AR','06':'CA','08':'CO','09':'CT','10':'DE','11':'DC','12':'FL','13':'GA','15':'HI','16':'ID','17':'IL','18':'IN','19':'IA','20':'KS','21':'KY','22':'LA','23':'ME','24':'MD','25':'MA','26':'MI','27':'MN','28':'MS','29':'MO','30':'MT','31':'NE','32':'NV','33':'NH','34':'NJ','35':'NM','36':'NY','37':'NC','38':'ND','39':'OH','40':'OK','41':'OR','42':'PA','44':'RI','45':'SC','46':'SD','47':'TN','48':'TX','49':'UT','50':'VT','51':'VA','53':'WA','54':'WV','55':'WI','56':'WY','60':'AS','66':'GU','69':'MP','72':'PR','78':'VI'}
NE={'09','23','25','33','44','50'}
def dp(p,eps):
    if len(p)<3: return p
    st=[(0,len(p)-1)]; keep=[False]*len(p); keep[0]=keep[-1]=True
    while st:
        a,b=st.pop(); ax,ay=p[a]; bx,by_=p[b]; dx,dy=bx-ax,by_-ay; L=math.hypot(dx,dy) or 1e-9; mi,md=None,eps
        for i in range(a+1,b):
            x,y=p[i]; dd=abs(dy*x-dx*y+bx*ay-by_*ax)/L
            if dd>md: mi,md=i,dd
        if mi: keep[mi]=True; st+=[(a,mi),(mi,b)]
    return [q for q,k in zip(p,keep) if k]
rings={}
def add(path,cond):
    r=shapefile.Reader(path); fn=[f[0] for f in r.fields[1:]]
    for sr in r.iterShapeRecords():
        rec=dict(zip(fn,sr.record))
        if not cond(rec): continue
        st=FIPS.get(rec['STATEFP']);
        if not st: continue
        sh=sr.shape; pts=sh.points; parts=list(sh.parts)+[len(pts)]
        for i in range(len(parts)-1):
            rings.setdefault(st,[]).append(pts[parts[i]:parts[i+1]])
add('/tmp/pl/place/cb_2024_us_place_500k.shp',lambda r:r['LSAD']!='57' and r['STATEFP'] not in NE)
for f in NE: add(f'/tmp/pl/cs{f}/cb_2024_{f}_cousub_500k.shp',lambda r:r['COUSUBFP']!='00000')
tot=0
for st,rs in rings.items():
    fp=f'site/districts/{st}.json'
    if not os.path.exists(fp): continue
    g=json.load(open(fp)); lat0,k,x0,y0,sc=g['proj']
    path=''
    for ring in rs:
        pr=[(((x-360 if st=='AK' and x>0 else x)*k-x0)*sc,(-y-y0)*sc) for x,y in ring]
        xs=[p[0] for p in pr]; ys=[p[1] for p in pr]
        if max(max(xs)-min(xs),max(ys)-min(ys))<0.8: continue
        if len(pr)>4:
            h=len(pr)//2; pr=dp(pr[:h+1],0.3)[:-1]+dp(pr[h:],0.3)
        if len(pr)<3: continue
        path+='M'+'L'.join(f'{x:.1f},{y:.1f}' for x,y in pr)+'Z'
    g['b']=path; g['bk']='towns' if st in {FIPS[f] for f in NE} else 'places'
    json.dump(g,open(fp,'w'),separators=(',',':'))
    tot+=os.path.getsize(fp)
print(len(rings),'states; districts total',tot//1024,'KB')

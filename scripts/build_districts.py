"""Census cb_*_cd119 shapefile -> one small SVG-path file per state for Where They Stand."""
import shapefile, json, math, sys, os
FIPS={'01':'AL','02':'AK','04':'AZ','05':'AR','06':'CA','08':'CO','09':'CT','10':'DE','11':'DC','12':'FL','13':'GA','15':'HI','16':'ID','17':'IL','18':'IN','19':'IA','20':'KS','21':'KY','22':'LA','23':'ME','24':'MD','25':'MA','26':'MI','27':'MN','28':'MS','29':'MO','30':'MT','31':'NE','32':'NV','33':'NH','34':'NJ','35':'NM','36':'NY','37':'NC','38':'ND','39':'OH','40':'OK','41':'OR','42':'PA','44':'RI','45':'SC','46':'SD','47':'TN','48':'TX','49':'UT','50':'VT','51':'VA','53':'WA','54':'WV','55':'WI','56':'WY','60':'AS','66':'GU','69':'MP','72':'PR','78':'VI'}
src,out,congress=sys.argv[1],sys.argv[2],sys.argv[3]
import csv
TOWNS={}
if len(sys.argv)>4:
    for r_ in csv.DictReader(open(sys.argv[4])):
        TOWNS.setdefault(r_['st'],[]).append((r_['name'],int(r_['pop']),float(r_['lat']),float(r_['lon']),r_['capital']=='1'))
r=shapefile.Reader(src); fn=[f[0] for f in r.fields[1:]]
cdf=[f for f in fn if f.startswith('CD') and f.endswith('FP')][0]
by={}
for sr in r.iterShapeRecords():
    rec=dict(zip(fn,sr.record)); st=FIPS.get(rec['STATEFP']); cd=rec[cdf]
    if not st or cd=='ZZ': continue
    sh=sr.shape; pts=sh.points; parts=list(sh.parts)+[len(pts)]
    rings=[[(x-360 if x>0 and st=='AK' else x,y) for x,y in pts[parts[i]:parts[i+1]]] for i in range(len(parts)-1)]
    d=0 if cd in('00','98') else int(cd)
    by.setdefault(st,{}).setdefault(d,[]).extend(rings)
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
W=600
os.makedirs(out,exist_ok=True); sizes=0
for st,ds in by.items():
    allp=[q for rs in ds.values() for ring in rs for q in ring]
    lat0=sum(q[1] for q in allp)/len(allp); k=math.cos(math.radians(lat0))
    xs=[q[0]*k for q in allp]; ys=[-q[1] for q in allp]
    x0,x1,y0,y1=min(xs),max(xs),min(ys),max(ys); sc=min(W/(x1-x0),440/(y1-y0)); H=round((y1-y0)*sc)
    o={}
    for d,rs in ds.items():
        path=''
        for ring in rs:
            pr=[((x*k-x0)*sc,(-y-y0)*sc) for x,y in ring]
            if len(pr)>4:
                h=len(pr)//2; pr=dp(pr[:h+1],0.35)[:-1]+dp(pr[h:],0.35)
            if len(pr)<3: continue
            area=abs(sum(pr[i][0]*pr[i-1][1]-pr[i-1][0]*pr[i][1] for i in range(len(pr))))/2
            if area<0.3 and len(rs)>1: continue
            path+='M'+'L'.join(f'{x:.1f},{y:.1f}' for x,y in pr)+'Z'
        o[str(d)]=path
    tw=[]
    lst=TOWNS.get(st,[]); top=lst[:45]+[t for t in lst[45:] if t[4]]
    for nm,pp,la,lo in [(t[0],t[1],t[2],t[3]) for t in top]:
        if st=='AK' and lo>0: lo-=360
        tx,ty=(lo*k-x0)*sc,(-la-y0)*sc
        if -5<=tx<=W+5 and -5<=ty<=H+5: tw.append([nm,round(tx,1),round(ty,1),pp,1 if any(t[0]==nm and t[4] for t in lst) else 0])
    json.dump(dict(st=st,congress=congress,w=W,h=H,proj=[round(lat0,4),round(k,6),round(x0,5),round(y0,5),round(sc,4)],t=tw,d=o),open(f'{out}/{st}.json','w'),separators=(',',':'))
    sizes+=os.path.getsize(f'{out}/{st}.json')
print(len(by),'states',sizes//1024,'KB')

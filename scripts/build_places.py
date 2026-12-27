"""Census inputs -> places.csv (cities with population) and zips.tsv (ZIP -> lat, lon, districts).

usage: python3 build_places.py <census dir> <out dir>
"""
import csv, sys, re, collections
src, out = sys.argv[1], sys.argv[2]
FIPS = {'01':'AL','02':'AK','04':'AZ','05':'AR','06':'CA','08':'CO','09':'CT','10':'DE','11':'DC','12':'FL','13':'GA','15':'HI','16':'ID','17':'IL','18':'IN','19':'IA','20':'KS','21':'KY','22':'LA','23':'ME','24':'MD','25':'MA','26':'MI','27':'MN','28':'MS','29':'MO','30':'MT','31':'NE','32':'NV','33':'NH','34':'NJ','35':'NM','36':'NY','37':'NC','38':'ND','39':'OH','40':'OK','41':'OR','42':'PA','44':'RI','45':'SC','46':'SD','47':'TN','48':'TX','49':'UT','50':'VT','51':'VA','53':'WA','54':'WV','55':'WI','56':'WY','72':'PR'}
CAP = {'AL':'Montgomery','AK':'Juneau','AZ':'Phoenix','AR':'Little Rock','CA':'Sacramento','CO':'Denver','CT':'Hartford','DE':'Dover','FL':'Tallahassee','GA':'Atlanta','HI':'Urban Honolulu','ID':'Boise City','IL':'Springfield','IN':'Indianapolis','IA':'Des Moines','KS':'Topeka','KY':'Frankfort','LA':'Baton Rouge','ME':'Augusta','MD':'Annapolis','MA':'Boston','MI':'Lansing','MN':'St. Paul','MS':'Jackson','MO':'Jefferson City','MT':'Helena','NE':'Lincoln','NV':'Carson City','NH':'Concord','NJ':'Trenton','NM':'Santa Fe','NY':'Albany','NC':'Raleigh','ND':'Bismarck','OH':'Columbus','OK':'Oklahoma City','OR':'Salem','PA':'Harrisburg','RI':'Providence','SC':'Columbia','SD':'Pierre','TN':'Nashville','TX':'Austin','UT':'Salt Lake City','VT':'Montpelier','VA':'Richmond','WA':'Olympia','WV':'Charleston','WI':'Madison','WY':'Cheyenne','DC':'Washington','PR':'San Juan'}
SUF = re.compile(r'\s+(city and borough|consolidated government|metropolitan government|unified government|metro government|urban county|city|town|village|borough|municipality|CDP|zona urbana|comunidad|township|plantation)(\s*\(balance\))?$')
def clean(n):
    n = n.replace('Nashville-Davidson metropolitan government (balance)', 'Nashville').replace('Louisville/Jefferson County metro government (balance)', 'Louisville')
    n = re.sub(r'-(Davidson|Fayette|Richmond|Clarke|Muscogee|Augusta|Athens)\b.*', '', n) if n.startswith(('Nashville', 'Lexington', 'Augusta', 'Athens', 'Columbus')) else n
    n = re.sub(r'\s*\(balance\)$', '', n)
    n = SUF.sub('', n)
    n = re.sub(r'^(Athens|Augusta|Lexington)-.*', r'\1', n)
    return n.strip().replace('Boise City', 'Boise').replace('Urban Honolulu', 'Honolulu')

gaz = {}
with open(f'{src}/2024_Gaz_place_national.txt', encoding='utf-8') as f:
    r = csv.reader(f, delimiter='\t'); h = [x.strip() for x in next(r)]
    for row in r:
        row = [x.strip() for x in row]; d = dict(zip(h, row))
        gaz[d['GEOID']] = (d['USPS'], d['NAME'], float(d['INTPTLAT']), float(d['INTPTLONG']))
pop = {}
with open(f'{src}/pop.csv', encoding='latin-1') as f:
    for d in csv.DictReader(f):
        if d['SUMLEV'] in ('162', '170', '172') and d['PLACE'] != '99990':
            g = d['STATE'] + d['PLACE']; pop[g] = max(pop.get(g, 0), int(d['POPESTIMATE2024']))
rows = []
for g, p in pop.items():
    if g in gaz and gaz[g][0] in CAP:
        st, name, lat, lon = gaz[g]; nm = clean(name)
        rows.append((st, nm, p, lat, lon, 1 if nm == clean(CAP[st]) or (st == 'DC') else 0))
# Honolulu and San Juan are census-designated or special; pull from gazetteer if missing
have = {(r[0], r[1]) for r in rows}
for g, (st, name, lat, lon) in gaz.items():
    nm = clean(name)
    if st in ('HI', 'PR') and nm in ('Honolulu', 'San Juan') and (st, nm) not in have and name.endswith(('CDP', 'zona urbana')):
        rows.append((st, nm, 350000 if st == 'HI' else 300000, lat, lon, 1)); have.add((st, nm))
rows.sort(key=lambda r: -r[2])
with open(f'{out}/places.csv', 'w', newline='') as f:
    w = csv.writer(f); w.writerow(['st', 'name', 'pop', 'lat', 'lon', 'capital']); w.writerows(rows)
caps = {r[0] for r in rows if r[5]}
print('places', len(rows), 'capitals found', len(caps), 'missing', sorted(set(CAP) - caps))

# ZIP (ZCTA) -> districts, ordered by share of the ZIP's land area
zc = {}
with open(f'{src}/2024_Gaz_zcta_national.txt') as f:
    r = csv.reader(f, delimiter='\t'); next(r)
    for row in r:
        row = [x.strip() for x in row]; zc[row[0]] = (round(float(row[5]), 3), round(float(row[6]), 3))
parts = collections.defaultdict(list)
with open(f'{src}/rel.txt', encoding='utf-8-sig') as f:
    r = csv.DictReader(f, delimiter='|')
    for d in r:
        z = d['GEOID_ZCTA5_20']; cd = d['GEOID_CD119_20']
        if not z or not cd or cd[2:] == 'ZZ': continue
        st = FIPS.get(cd[:2]) or {'60':'AS','66':'GU','69':'MP','78':'VI'}.get(cd[:2])
        if not st: continue
        land = int(d['AREALAND_PART'] or 0); tot = int(d['AREALAND_ZCTA5_20'] or 1) or 1
        parts[z].append((st, 0 if cd[2:] in ('00', '98') else int(cd[2:]), round(100 * land / tot)))
with open(f'{out}/zips.tsv', 'w') as f:
    n = 0
    for z in sorted(parts):
        ps = sorted(parts[z], key=lambda x: -x[2])
        ps = [p for p in ps if p[2] >= 1] or ps[:1]
        lat, lon = zc.get(z, ('', ''))
        f.write('\t'.join([z, str(lat), str(lon), ';'.join(f'{s},{c},{p}' for s, c, p in ps)]) + '\n'); n += 1
print('zips', n, 'multi-district', sum(1 for z in parts if len([p for p in parts[z] if p[2] >= 1]) > 1))

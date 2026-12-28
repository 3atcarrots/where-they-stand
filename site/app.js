(function(){var h=location.hostname;if(/claude|usercontent/i.test(h)){var m=document.getElementById('moved');if(m)m.hidden=false}})();
{
const ST={AL:'Alabama',AK:'Alaska',AZ:'Arizona',AR:'Arkansas',CA:'California',CO:'Colorado',CT:'Connecticut',DE:'Delaware',FL:'Florida',GA:'Georgia',HI:'Hawaii',ID:'Idaho',IL:'Illinois',IN:'Indiana',IA:'Iowa',KS:'Kansas',KY:'Kentucky',LA:'Louisiana',ME:'Maine',MD:'Maryland',MA:'Massachusetts',MI:'Michigan',MN:'Minnesota',MS:'Mississippi',MO:'Missouri',MT:'Montana',NE:'Nebraska',NV:'Nevada',NH:'New Hampshire',NJ:'New Jersey',NM:'New Mexico',NY:'New York',NC:'North Carolina',ND:'North Dakota',OH:'Ohio',OK:'Oklahoma',OR:'Oregon',PA:'Pennsylvania',RI:'Rhode Island',SC:'South Carolina',SD:'South Dakota',TN:'Tennessee',TX:'Texas',UT:'Utah',VT:'Vermont',VA:'Virginia',WA:'Washington',WV:'West Virginia',WI:'Wisconsin',WY:'Wyoming',DC:'District of Columbia',PR:'Puerto Rico',GU:'Guam',VI:'U.S. Virgin Islands',AS:'American Samoa',MP:'Northern Mariana Islands'};
const TERR=['DC','PR','GU','VI','AS','MP'];
const PN={D:'Democrat',R:'Republican',I:'Independent'};
const SWEAR='2027-01-03';
// Statements shown beside votes. Never used in scoring.
const NOTES={
 'Murkowski|AK':{OB:{said:'"Do I like this bill? No. But I tried to take care of Alaska\'s interests." She won a temporary SNAP carve-out for Alaska.',flag:'Words vs. vote: in June 2025 she said she wouldn\'t vote for a bill that takes health insurance away from Alaskans. She says her changes protected Alaska\'s most vulnerable.',src:'https://www.nbcdfw.com/news/business/money-report/gop-sen-murkowski-cast-crucial-vote-for-trumps-megabill-after-getting-key-carveout/3875967/?amp=1'},
   RS:{said:'Called it a "mystery box" and tried to keep funding for Alaska\'s rural public radio stations; her amendment failed.',src:'https://www.murkowski.senate.gov/press/release/murkowski-speaks-out-on-rescission-package'},
   AC:{said:'"We failed... We can\'t just say \'happy holidays, brace for next year.\'"',src:'https://www.boston.com/news/politics/2025/12/11/senate-rejects-extension-of-health-care-subsidies-as-costs-are-set-to-rise-for-millions-of-americans/'}},
 'Paul|KY':{OB:{said:'Opposed it over its deficit impact and the $5 trillion debt-limit increase.',flag:'Different reason: his "no" was against added debt, the opposite of most Democrats\' objection.',src:'https://m.washingtontimes.com/news/2025/jul/1/senate-narrowly-passes-trump-agenda-bill-night-negotiating-votes/'},
   CR:{said:'The only Republican no; said the bill didn\'t cut spending enough.',flag:'Different reason: he opposed it from the opposite side of most Democrats.',src:'https://www.aol.com/articles/senate-approves-bipartisan-deal-end-021737918.html'},
   WP:{said:'Co-sponsored the resolution; warned the strikes "may end up proving to be a strategic failure."',src:'https://abc7.com/post/senate-votes-down-resolution-block-trumps-ability-use-more-military-force-iran-without-authorization-congress/16866053/'}},
 'Collins|ME':{OB:{said:'Opposed it over its impact on Medicaid and rural hospitals.',src:'https://www.washington.edu/federalrelations/2025/07/01/big-beautiful-bill-passes-senate'}},
 'Tillis|NC':{OB:{said:'Opposed the Medicaid cuts, warning people would lose coverage. Announced afterward he wouldn\'t seek reelection.',src:'https://www.axios.com/2025/07/01/republican-senators-vote-big-beautiful-bill-trump'}},
 'Fetterman|PA':{LR:{said:'Said a "secure border" and support for immigration are "fully compatible."',src:'https://www.pbs.org/newshour/politics/senate-passes-immigrant-detention-bill-that-could-be-the-first-measure-trump-signs-into-law'},
   CR:{said:'"I voted YES for the 15th time to REOPEN."',src:'https://www.foxnews.com/politics/eight-senate-democrats-break-ranks-party-leadership-end-historic-government-shutdown.amp'}},
 'Massie|KY':{OB:{said:'"It wasn\'t beautiful enough for me to vote for it." Opposed it over the deficit.',src:'https://www.yahoo.com/news/house-gop-clears-key-hurdle-075405529.html'}},
 'Fitzpatrick|PA':{OB:{said:'Voted for the first House version but opposed the final bill over Senate-added Medicaid cuts.',src:'https://m.washingtontimes.com/news/2025/jul/3/house-passes-big-beautiful-bill-sending-sweeping-tax-spending-cuts/'}},
 'Higgins|LA':{EF:{said:'Said the bill would reveal and injure thousands of innocent people, such as witnesses.',src:'https://www.wafb.com/2025/11/18/clay-higgins-stands-alone-house-passes-epstein-files-transparency-act-427-1/?outputType=amp'}}
};
const EXEC=[
 {id:'potus',n:'Donald J. Trump',l:'Trump',p:'R',role:'President of the United States',ex:'S',
  v:{LR:'S',OB:'S',RS:'S',GN:'S',CR:'S',EF:'S',HF:'S'},
  note:'Presidents don\'t vote in Congress. Signing a bill into law counts as his position. Bills that failed in Congress never reached him.',ph:'202-456-1111',url:'https://www.whitehouse.gov'},
 {id:'nyc',n:'Zohran Mamdani',l:'Mamdani',p:'D',role:'Mayor of New York City',ex:'T',s:'NY',
  v:{LR:'T',OB:'T'},
  note:'No federal votes. Placed only from public statements, drawn with a dashed ring.',
  said:{LR:['Says he supports abolishing ICE; signed a Feb 2026 executive order strengthening the city\'s sanctuary rules. No statement on this bill itself.','https://www.goodmorningamerica.com/news/story/mayor-mamdani-supports-abolishing-ice-calls-humanity-dealing-129385475'],
        OB:['Called it "robbery, plain and simple."','https://www.dailygazette.com/tribune/mamdani-blasts-trump-s-big-beautiful-bill-health-care-funding-cuts-with-swipes-at-cuomo/article_3e97ddc2-b083-5c86-b356-79bf5615b72d.html']},
  url:'https://www.nyc.gov/mayors-office'}
];

const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ascii=s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'');
const keyOf=m=>ascii(m.l)+'|'+m.s;
const ini=n=>n.replace(/[^A-Za-z ]/g,'').split(' ').filter(w=>w.length>1&&!/^(Jr|Sr|II|III)$/.test(w)).map(w=>w[0]).filter((_,i,a)=>i==0||i==a.length-1).join('').toUpperCase();
const VL={Y:'Yes',N:'No',X:'Didn\'t vote',O:'Not in office',D:'Non-voting',S:'Signed',T:'Opposed (said)','-':'No record'};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let M=[],B=[],META={},ROS={},S={st:'',dist:'',ans:{},ch:'sen',hl:'all',mv:'ov',lm:'all',zip:'',share:false,polls:{},qi:0,qmode:'focus',seen:null,qall:false,mall:false,ascope:'st',amap:'n'};
try{Object.assign(S,JSON.parse(localStorage.getItem('wts')||'{}'))}catch(e){}
let BADGE={};
const isBio=id=>/^[A-Z]\d{6}$/.test(id||'');
const bioLink=m=>isBio(m.id)?`<a class="bio" href="https://bioguide.congress.gov/search/bio/${m.id}" target="_blank" rel="noopener">Official photo &amp; bio ↗</a>`:'';
const avatar=(m,big)=>{const sh=BADGE[m.s];const tag=m.ex?'':m.c=='sen'?'★':(TERR.includes(m.s)?'Del':(m.dist==0?'AL':m.dist));return `<span class="av${m.ex?' dash':''}${big?' big':''}" style="--pc:var(--${m.p})" aria-hidden="true">${sh?`<svg viewBox="0 0 100 100"><path d="${sh}"/></svg>`:''}<b>${esc(ini(m.n))}</b>${tag!==''?`<i>${tag}</i>`:''}</span>`};
const save=()=>{try{localStorage.setItem('wts',JSON.stringify(S))}catch(e){}if(typeof pushMine=='function'&&S.share&&COMM[CUID]&&(COMM[CUID].st!=S.st||COMM[CUID].dist!=(S.dist===''?'':String(S.dist))))pushMine()};
const bill=k=>B.find(b=>b.k==k);
const isNew=m=>m.since&&m.since>=SWEAR;

function voteOf(m,k){
  if(m.ex)return m.v[k]||'-';
  const b=bill(k),r=b?.votes[m.c];
  if(!r)return '-';
  if(m.c=='rep'&&TERR.includes(m.s))return 'D';
  if(m.since>r.date)return 'O';
  const key=keyOf(m);
  if(r.over[key])return r.over[key];
  const p=META.partyAtVote?.[key]||m.p;
  return r.d[p]||r.d.D;
}
const billsFor=m=>m.ex?B.filter(b=>m.v[b.k]):B.filter(b=>b.votes[m.c]);
const partyNow=m=>META.partyAtVote?.[keyOf(m)]||m.p;
let PM={};
function partyMaj(){for(const ch of['sen','rep'])for(const b of B)for(const p of['D','R']){const xs=M.filter(m=>m.c==ch&&partyNow(m)==p).map(m=>voteOf(m,b.k)).filter(v=>v=='Y'||v=='N');const y=xs.filter(v=>v=='Y').length;PM[ch+b.k+p]=xs.length?(y*2>xs.length?'Y':y*2<xs.length?'N':null):null}}
const broke=(m,k)=>{if(m.ex)return false;const v=voteOf(m,k),p=partyNow(m)=='I'?'D':partyNow(m),maj=PM[m.c+k+p];return (v=='Y'||v=='N')&&maj&&v!=maj};
const norm=v=>v=='S'?'Y':v=='T'?'N':v;
function matchScore(m){let a=0,t=0;for(const b of B){const u=S.ans[b.k];if(u!=='Y'&&u!=='N')continue;const v=norm(voteOf(m,b.k));if(v!='Y'&&v!='N')continue;t++;if(v==u)a++}return t?{a,t}:null}
const roleOf=m=>m.ex?m.role:(m.c=='sen'?`U.S. Senator · ${ST[m.s]}`:(TERR.includes(m.s)?`Delegate · ${ST[m.s]}`:`U.S. Representative · ${m.s}-${m.dist==0?'At large':m.dist}`));
const acts=m=>`${m.ph?`<a href="tel:${esc(m.ph)}">Call ${esc(m.ph)}</a>`:''}${m.url?`<a href="${esc(m.url)}">Website</a>`:''}${m.cf?`<a href="${esc(m.cf)}">Email form</a>`:''}`;

// ---- full roll-call record (Voteview) ----
const RCD={},RCP={};let RCLOAD=null;
function loadRC(){if(RCLOAD)return RCLOAD;RCLOAD=fetch('rc/index.json').then(r=>r.json()).then(ix=>Promise.all(['H','S'].map(ch=>Promise.all(ix.congresses.map(cg=>fetch('rc/'+ch+cg+'.json').then(r=>r.json()))).then(ds=>{const out={rc:[],v:{}};let off=0;const ids=new Set(ds.flatMap(d=>Object.keys(d.v)));
  out.nom={};for(const d of ds){for(const id of ids)out.v[id]=(out.v[id]||'')+(d.v[id]||'.'.repeat(d.rc.length));out.rc.push(...d.rc);off+=d.rc.length;Object.assign(out.nom,d.nom||{})}RCD[ch]=out;rcMaj(ch)})))).catch(()=>{});return RCLOAD}
function rcMaj(ch){const d=RCD[ch],n=d.rc.length,ms=M.filter(m=>m.c==(ch=='H'?'rep':'sen'));const maj={D:new Array(n),R:new Array(n)};
  for(const p of['D','R']){const ys=new Int16Array(n),ns=new Int16Array(n);for(const m of ms){const pp=partyNow(m)=='I'?'D':partyNow(m);if(pp!=p)continue;const s=d.v[m.id];if(!s)continue;for(let i=0;i<n;i++){const c=s.charCodeAt(i);if(c==89)ys[i]++;else if(c==78)ns[i]++}}for(let i=0;i<n;i++)maj[p][i]=ys[i]>ns[i]?'Y':ns[i]>ys[i]?'N':''}
  RCP[ch]=maj}
function rcStats(m){if(m.ex)return null;const ch=m.c=='rep'?'H':'S',d=RCD[ch];if(!d)return null;const s=d.v[m.id];if(!s)return null;const p=partyNow(m)=='I'?'D':partyNow(m),mj=RCP[ch][p];let tot=0,cast=0,w=0,t=0,miss=0;
  for(let i=0;i<s.length;i++){const c=s[i];if(c=='.')continue;tot++;if(c=='Y'||c=='N'){cast++;if(mj[i]){t++;if(c==mj[i])w++}}else miss++}
  return tot?{tot,cast,miss,w,t,pct:t?Math.round(100*w/t):0,mp:Math.round(100*miss/tot)}:null}
const billUrl=b=>{const m=/^(HR|S|HJRES|SJRES|HRES|SRES|HCONRES|SCONRES|PN)(\d+)$/.exec(b||'');if(!m)return '';const t={HR:'house-bill',S:'senate-bill',HJRES:'house-joint-resolution',SJRES:'senate-joint-resolution',HRES:'house-resolution',SRES:'senate-resolution',HCONRES:'house-concurrent-resolution',SCONRES:'senate-concurrent-resolution'}[m[1]];return m[1]=='PN'?`https://www.congress.gov/nomination/119th-congress/${m[2]}`:`https://www.congress.gov/bill/119th-congress/${t}/${m[2]}`};
const billLab=b=>(b||'').replace(/^HCONRES/,'H.Con.Res. ').replace(/^SCONRES/,'S.Con.Res. ').replace(/^HJRES/,'H.J.Res. ').replace(/^SJRES/,'S.J.Res. ').replace(/^HRES/,'H.Res. ').replace(/^SRES/,'S.Res. ').replace(/^HR/,'H.R. ').replace(/^S(?=\d)/,'S. ').replace(/^PN/,'Nomination PN');
const RCV={Y:'Yes',N:'No',P:'Present','-':"Didn't vote"};
let RCF={id:null,q:'',f:'all',n:25};
function rcList(m){const el=$('rclist');if(!el)return;const ch=m.c=='rep'?'H':'S',d=RCD[ch];if(!d){el.innerHTML='<p class="small mute">Loading the full record…</p>';loadRC().then(()=>{if(RCF.id==m.id)rcList(m)});return}
  const s=d.v[m.id];if(!s){el.innerHTML='<p class="small mute">No roll calls on record yet.</p>';return}
  const p=partyNow(m)=='I'?'D':partyNow(m),mj=RCP[ch][p],q=RCF.q.toLowerCase();const rows=[];
  for(let i=d.rc.length-1;i>=0;i--){const c=s[i];if(c=='.')continue;const r=d.rc[i];const br=(c=='Y'||c=='N')&&mj[i]&&c!=mj[i];
    if(RCF.f=='broke'&&!br)continue;if(RCF.f=='miss'&&!(c=='-'||c=='P'))continue;
    if(q&&!(r[2]+' '+r[3]+' '+r[4]).toLowerCase().includes(q))continue;rows.push([r,c,br])}
  const shown=rows.slice(0,RCF.n);
  el.innerHTML=`<p class="small mute">${rows.length} matching roll call${rows.length==1?'':'s'}</p>`+shown.map(([r,c,br])=>{const u=billUrl(r[2]);return `<div class="rcrow"><div><span class="kv">${esc(r[1])} · ${u?`<a href="${u}" target="_blank" rel="noopener">${esc(billLab(r[2]))}</a>`:esc(billLab(r[2])||'Procedural')} · ${esc(r[3])}</span><p>${esc(r[4]||'')}</p><span class="small mute">${esc(r[5])} ${r[6]}–${r[7]}${br?' · <strong>voted against most of their party</strong>':''}</span></div><span class="chip ${c=='Y'?'Y':c=='N'?'N':'X'}">${RCV[c]||c}</span></div>`}).join('')+(rows.length>RCF.n?`<button class="btn ghost" id="rc-more" style="margin-top:8px">Show 25 more</button>`:'')+`<p class="small" style="margin-top:8px">Spot a vote that looks wrong? <button class="replink" data-report="vote" data-rm="${esc(m.n)}">Report it</button></p>`;
  const mb=$('rc-more');if(mb)mb.onclick=()=>{RCF.n+=25;rcList(m)};
}
function rcSection(m){if(m.ex)return '';RCF={id:m.id,q:'',f:'all',n:25};
  return `<h3 style="margin:22px 0 6px">Every recorded vote</h3><p class="small mute">All roll-call votes since January 2025, from <a href="https://voteview.com">Voteview</a> (UCLA), which compiles the official House and Senate records. The votes above are featured ones with plain-language summaries.</p>
  <div class="rcbar"><input id="rc-q" type="search" placeholder="Search bills, e.g. farm, Iran, H.R. 1" aria-label="Search this member's votes"><div class="seg" role="group" aria-label="Filter"><button data-rcf="all" aria-pressed="true">All</button><button data-rcf="broke" aria-pressed="false">Against party</button><button data-rcf="miss" aria-pressed="false">Missed</button></div></div><div id="rclist"></div>`}
function rcWire(m){const q=$('rc-q');if(!q)return;let t;q.oninput=()=>{clearTimeout(t);t=setTimeout(()=>{RCF.q=q.value.trim();RCF.n=25;rcList(m)},200)};
  document.querySelectorAll('[data-rcf]').forEach(b=>b.onclick=()=>{RCF.f=b.dataset.rcf;RCF.n=25;document.querySelectorAll('[data-rcf]').forEach(x=>x.setAttribute('aria-pressed',x==b));rcList(m)});rcList(m)}

// ---- insights from every roll call: compare, deciding votes, this week, left-right ----
const chOf=m=>m.c=='rep'?'H':'S';
const wonYes=r=>/pass|agreed|confirm|adopt|concur|sustain|ratif|invoked/i.test(r[5])&&!/not |reject|fail|defeat/i.test(r[5]);
function agree(a,b){const ch=chOf(a);if(ch!=chOf(b))return null;const d=RCD[ch];if(!d)return null;const x=d.v[a.id],y=d.v[b.id];if(!x||!y)return null;let s=0,t=0;
  for(let i=0;i<x.length;i++){const p=x[i],q=y[i];if((p=='Y'||p=='N')&&(q=='Y'||q=='N')){t++;if(p==q)s++}}return t?{s,t,pct:Math.round(100*s/t)}:null}
function similar(m){const ch=chOf(m);if(!RCD[ch])return null;const out=[];for(const o of M){if(o.id==m.id||chOf(o)!=ch)continue;const a=agree(m,o);if(a&&a.t>=50)out.push([o,a])}out.sort((a,b)=>b[1].pct-a[1].pct);return out}
function deciding(m){const ch=chOf(m),d=RCD[ch];if(!d)return [];const s=d.v[m.id];if(!s)return [];const p=partyNow(m)=='I'?'D':partyNow(m),mj=RCP[ch][p],out=[];
  for(let i=0;i<s.length;i++){const c=s[i],r=d.rc[i];if(c!='Y'&&c!='N')continue;if(!mj[i]||c==mj[i])continue;if(Math.abs(r[6]-r[7])>5)continue;if((c=='Y')!=wonYes(r))continue;out.push(i)}return out}
function rcLine(r){const u=billUrl(r[2]);return `<span class="kv">${esc(r[1])} · ${u?`<a href="${u}" target="_blank" rel="noopener">${esc(billLab(r[2]))}</a>`:esc(billLab(r[2])||'Procedural')}</span> ${esc(r[4]||r[3])} <span class="small mute">(${esc(r[5])} ${r[6]}–${r[7]})</span>`}
function decLine(m){if(m.ex||!RCD[chOf(m)])return '';const dv=deciding(m);return dv.length?`<span class="dec" title="Close votes (decided by 5 or fewer) where they broke with their party and ended up on the winning side">★ ${dv.length} deciding vote${dv.length==1?'':'s'}</span>`:''}
function insightSection(m){if(m.ex)return '';const ch=chOf(m);if(!RCD[ch])return '<p class="small mute">Loading comparisons…</p>';
  const dv=deciding(m),sim=similar(m)||[],d=RCD[ch];const same=sim.filter(([o])=>partyNow(o)==partyNow(m)),other=sim.filter(([o])=>partyNow(o)!=partyNow(m));
  const nm=([o,a])=>`<button class="linkbtn" data-open="${esc(o.id)}">${esc(o.n)}</button> <span class="small mute">(${esc(o.p)}-${esc(o.s)}) ${a.pct}%</span>`;
  return `<h3 style="margin:22px 0 6px">How they compare</h3>
  <div class="cmp"><label>Compare with <select id="cmp-sel"><option value="">Choose a ${ch=='S'?'senator':'House member'}…</option>${M.filter(o=>chOf(o)==ch&&o.id!=m.id).sort((a,b)=>a.l.localeCompare(b.l)).map(o=>`<option value="${esc(o.id)}">${esc(o.l)}, ${esc(o.n.split(' ')[0])} (${esc(o.p)}-${esc(o.s)})</option>`).join('')}</select></label><div id="cmp-out" class="cmp-out" role="status"></div></div>
  ${other.length?`<p class="small" style="margin:10px 0 2px"><strong>Votes most like them in the other party:</strong> ${other.slice(0,3).map(nm).join(', ')}</p>`:''}
  ${same.length?`<p class="small" style="margin:2px 0"><strong>Least like them in their own party:</strong> ${same.slice(-3).reverse().map(nm).join(', ')}</p>`:''}
  <h3 style="margin:18px 0 6px">Deciding votes</h3><p class="small mute">Close votes, decided by 5 or fewer, where they broke with their party and ended up on the winning side.</p>
  ${dv.length?`<ul class="declist">${dv.slice(-8).reverse().map(i=>`<li>${rcLine(d.rc[i])} · voted <strong>${d.v[m.id][i]=='Y'?'yes':'no'}</strong></li>`).join('')}</ul>${dv.length>8?`<p class="small mute">${dv.length-8} more in the full record below (filter: Against party).</p>`:''}`:'<p class="small">None so far.</p>'}`}
function insightWire(m){const sel=$('cmp-sel');if(!sel)return;sel.onchange=()=>{const o=M.find(x=>x.id==sel.value),out=$('cmp-out');if(!o){out.innerHTML='';return}const a=agree(m,o);
  out.innerHTML=a?`<b>${a.pct}%</b> <span>${esc(m.l)} and ${esc(o.l)} voted the same way on ${a.s.toLocaleString()} of ${a.t.toLocaleString()} roll calls where both voted.</span>`:'<span>No shared votes yet.</span>'}}
function delegationLine(sens){if(sens.length<2||!RCD.S)return '';const a=agree(sens[0],sens[1]);if(!a)return '';return `<p class="small" style="margin:4px 0 0">Your senators voted the same way on <strong>${a.pct}%</strong> of roll calls this Congress.</p>`}
// This week in Congress
function weekHtml(){if(!RCD.H||!RCD.S)return '';const all=[];for(const ch of['S','H'])RCD[ch].rc.forEach((r,i)=>all.push({ch,i,r}));
  const last=all.reduce((a,x)=>x.r[1]>a?x.r[1]:a,'');if(!last)return '';const cut=new Date(new Date(last+'T12:00:00Z')-6*864e5).toISOString().slice(0,10);
  const wk=all.filter(x=>x.r[1]>=cut&&x.r[1]<=last);if(!wk.length)return '';
  const big=wk.filter(x=>/Passage|Nomination|Concur|Joint Resolution|Override/i.test(x.r[3])&&!/Motion to|Cloture|Table/i.test(x.r[3])).sort((a,b)=>(b.r[6]+b.r[7])-(a.r[6]+a.r[7])).slice(0,2);
  const close=wk.filter(x=>x.r[6]+x.r[7]>40&&!/consideration|Motion to|Table|Adjourn|Journal|Previous Question/i.test(x.r[3]+' '+x.r[4])).sort((a,b)=>Math.abs(a.r[6]-a.r[7])-Math.abs(b.r[6]-b.r[7]))[0];
  const mine=S.st?myReps().filter(m=>!m.ex).flatMap(m=>{const ch=chOf(m),s=RCD[ch].v[m.id];if(!s)return [];const p=partyNow(m)=='I'?'D':partyNow(m);return wk.filter(x=>x.ch==ch).filter(x=>{const c=s[x.i];return (c=='Y'||c=='N')&&RCP[ch][p][x.i]&&c!=RCP[ch][p][x.i]}).map(x=>[m,x])}).slice(0,3):[];
  const L=[];const lab=x=>`${x.ch=='S'?'Senate':'House'}: ${esc(x.r[4]||billLab(x.r[2]))} <span class="small mute">(${esc(x.r[5])} ${x.r[6]}–${x.r[7]})</span>`;
  big.forEach(x=>L.push(lab(x)));if(close&&!big.includes(close))L.push(`Closest vote: ${lab(close)}`);
  mine.forEach(([m,x])=>L.push(`<strong>${esc(m.n)}</strong> broke with ${PN[partyNow(m)]}s on ${esc(billLab(x.r[2])||'a procedural vote')}: ${esc((x.r[4]||'').slice(0,80))}`));
  const fmt=d=>new Date(d+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric'});
  return `<section class="week"><span class="kick">This week in Congress · ${fmt(cut)}–${fmt(last)}</span><ul>${L.map(l=>`<li>${l}</li>`).join('')}</ul><p class="small mute">From the latest roll-call data (Voteview). ${wk.length} roll calls that week.</p></section>`}
// left-right map (DW-NOMINATE first dimension)
function nomHtml(){if(!RCD.S||!RCD.H||!RCD.S.nom)return '<p class="small mute">Loading every member\u2019s voting record…</p>';
  const mine=new Set(myReps().map(m=>m.id));let h='';
  for(const [ch,lab] of [['S','Senate'],['H','House']]){const ms=M.filter(m=>chOf(m)==ch&&RCD[ch].nom[m.id]).map(m=>[m,RCD[ch].nom[m.id][0]]).sort((a,b)=>a[1]-b[1]);
    const W=1000,R=ch=='S'?7:4.2,pad=20,rows=[];const pts=ms.map(([m,x])=>{const px=pad+(x+1)/2*(W-2*pad);let row=0;while((rows[row]||[]).some(q=>Math.abs(q-px)<R*2.05))row++;(rows[row]=rows[row]||[]).push(px);return [m,x,px,row]});
    const maxr=Math.max(1,...pts.map(p=>p[3]));const H=(maxr+1)*R*2.1+44;
    h+=`<figure class="nom"><figcaption><b>${lab}</b> <span class="small mute">${ms.length} members</span></figcaption><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${lab} members placed from most liberal (left) to most conservative (right) by their voting record">
    <line x1="${pad}" x2="${W-pad}" y1="${H-26}" y2="${H-26}" class="ax"/><line x1="${W/2}" x2="${W/2}" y1="6" y2="${H-26}" class="mid"/><text x="${pad}" y="${H-6}" class="al">← More liberal</text><text x="${W-pad}" y="${H-6}" class="al" text-anchor="end">More conservative →</text>
    ${pts.map(([m,x,px,row])=>`<circle cx="${px.toFixed(1)}" cy="${(H-26-R-1-row*R*2.1).toFixed(1)}" r="${mine.has(m.id)?R*1.6:R}" class="${mine.has(m.id)?'me':''}" style="fill:var(--${m.p})" data-open="${esc(m.id)}"><title>${esc(m.n)} (${m.p}-${m.s}) · ${x.toFixed(2)}</title></circle>`).join('')}</svg></figure>`}
  return h+`<p class="small mute">Each dot is a member, placed by <a href="https://voteview.com/about">DW-NOMINATE</a>, a standard political-science score computed from every roll call they've cast: members who vote together sit close together. It measures voting patterns, not views on any one issue. Big dots are your members. Tap a dot for the record.</p>`}

function loyalty(m){if(m.ex)return null;let w=0,t=0;const br=[];for(const b of B){if(!b.votes[m.c])continue;const v=voteOf(m,b.k);if(v!='Y'&&v!='N')continue;const p=partyNow(m)=='I'?'D':partyNow(m),maj=PM[m.c+b.k+p];if(!maj)continue;t++;if(v==maj)w++;else br.push(b)}return t?{w,t,br,pct:Math.round(100*w/t)}:null}
function loyHtml(m,full){const lab=partyNow(m)=='I'?'Democrats (their caucus)':PN[partyNow(m)]+'s';const F=rcStats(m);
  if(F)return `<div class="loy"><div class="loyb" role="img" aria-label="${F.pct}% with party"><i style="width:${F.pct}%"></i></div><span><strong>Sides with ${esc(lab)} ${F.pct}%</strong> · misses ${F.mp}% of votes</span>${full?`<span class="small mute">Across all ${F.tot.toLocaleString()} roll calls: ${F.t-F.w} votes against most of their party, ${F.miss} missed.</span>`:''}</div>`;
  const L=loyalty(m);if(!L)return '';
  return `<div class="loy"><div class="loyb" role="img" aria-label="${L.pct}% with party"><i style="width:${L.pct}%"></i></div><span><strong>Voted with most ${esc(lab)} ${L.w} of ${L.t} times</strong>${L.br.length?` · broke ranks ${L.br.length}×`:' · never broke ranks'}</span>${full&&L.br.length?`<span class="small mute">Broke ranks on: ${L.br.map(b=>esc(b.name)).join(', ')}</span>`:''}</div>`}
let LOC=null;fetch('local.json').then(r=>r.json()).then(d=>{LOC=d;setTimeout(()=>{sbInit().then(c=>{if(c)loadSummary()})},300);if(!$('v-reps').hidden&&S.st)renderReps()}).catch(()=>{});
const mon=d=>{if(!d||!/^\d{4}-\d\d/.test(d))return d||'';const [y,m]=d.split('-');return ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][+m-1]+' '+y};
const usaGov=st=>'https://www.usa.gov/states/'+(ST[st]||'').toLowerCase().replace(/[^a-z]+/g,'-');
// ---- community report cards for governors and mayors ----
const CRIT={mayor:[['safety','Public safety'],['housing','Housing costs'],['homeless','Homelessness'],['services','Streets, transit & services'],['budget','Budget & taxes'],['jobs','Jobs & economy'],['honest','Honesty & transparency'],['listens','Listens to residents']],
  gov:[['economy','Jobs & economy'],['cost','Cost of living'],['schools','Schools'],['health','Health care'],['safety','Public safety'],['budget','Budget & taxes'],['honest','Honesty & transparency'],['listens','Listens to residents']]};
const REASONS=['Kept promises','Broke promises','Visible results','Things got worse','Listens to people','Out of touch','Honest','Ethics concerns','Good in a crisis','Too partisan','Works across the aisle','Wastes money'];
const SCALE=['','Poor','Weak','OK','Good','Great'];
let SB=null,SBP=null,SUM={},SUMT=0;
const leaderId=(kind,o,st)=>kind=='gov'?'gov:'+st:'mayor:'+o.city.replace(/[^A-Za-z0-9]+/g,'-');
function sbInit(){if(SBP)return SBP;SBP=(async()=>{if(!CFG.supabaseUrl||!CFG.supabaseKey||CFG.community===false)return null;
  await new Promise((ok,no)=>{if(window.supabase)return ok();const s=document.createElement('script');s.src='vendor/supabase-2.121.0.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)});
  const c=window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseKey,{auth:{persistSession:true,flowType:'pkce',detectSessionInUrl:true}});SB=c;
  c.auth.onAuthStateChange((ev,ses)=>{SBU=ses&&ses.user&&!ses.user.is_anonymous?ses.user:null;if(SBU&&ev=='SIGNED_IN')syncLocal();acctRender()});
  const {data}=await c.auth.getSession();SBU=data&&data.session&&!data.session.user.is_anonymous?data.session.user:null;
  if(/[?&](code|error)=/.test(location.search)){let back=location.hash;try{back=back||localStorage.getItem('wts-back')||'';localStorage.removeItem('wts-back')}catch(e){}
    const err=new URLSearchParams(location.search).get('error_description');history.replaceState(null,'',location.pathname+back);if(back)show();
    if(err||!SBU)setTimeout(()=>note(SBU?'':'That sign-in link didn\u2019t work'+(err?': '+err:'')+'. Links work once and expire after an hour, and must be opened in the same browser where you asked for them. Please ask for a new one.'),300);
    else setTimeout(()=>note('You\u2019re signed in as '+(SBU.email||'')+'. Your ratings now count toward the community results.'),300)}
  return c})().catch(()=>null);return SBP}
let SBU=null;
function note(t){if(!t)return;const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),9000);d.onclick=()=>d.remove()}
async function syncLocal(){if(!SB||!SBU)return;const R=S.rated||{};const rows=Object.entries(R).map(([leader,r])=>({leader,scores:r.scores,weights:r.weights,reasons:r.reasons,resident:r.resident,updated_at:new Date().toISOString()}));
  if(rows.length){const {error}=await SB.from('ratings').upsert(rows);if(!error){S.synced=Object.keys(R);save()}}
  const {data}=await SB.from('ratings').select('leader,scores,weights,reasons,resident');if(data){S.rated={};data.forEach(r=>S.rated[r.leader]={scores:r.scores,weights:r.weights,reasons:r.reasons,resident:r.resident});save()}
  loadSummary()}
function signInHtml(why){return `<form class="signin" data-signin="1"><p class="small"><strong>${esc(why||'Sign in to count your rating.')}</strong> We'll email you a link: no password. Your email is never shown publicly and is used only for signing in and one rating per person. <a href="#privacy">Privacy</a></p><div class="propf"><input type="email" name="email" required autocomplete="email" placeholder="you@example.com" aria-label="Email address"><button class="btn" type="submit">Email me a link</button></div><div class="cfts"></div><p class="small mute" role="status"></p></form>`}
let TSP=null;function tsLoad(){if(!CFG.turnstileSiteKey)return Promise.resolve(null);if(TSP)return TSP;
  TSP=new Promise(res=>{if(window.turnstile)return res(window.turnstile);const sc=document.createElement('script');sc.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';sc.async=true;sc.onload=()=>res(window.turnstile||null);sc.onerror=()=>{TSP=null;res(null)};document.head.appendChild(sc)});return TSP}
async function tsToken(form){const ts=await tsLoad();if(!ts)return CFG.turnstileSiteKey?'':null;const slot=form.querySelector('.cfts');
  return new Promise(res=>{let id;const done=t=>{res(t);setTimeout(()=>{try{ts.remove(id)}catch(e){}},50)};
    id=ts.render(slot,{sitekey:CFG.turnstileSiteKey,appearance:'interaction-only',theme:'auto',callback:t=>done(t),'error-callback':()=>done(''),'expired-callback':()=>done('')})})}
async function sendLink(form){const c=await sbInit();const msg=form.querySelector('[role=status]');if(!c){msg.textContent='Sign-in isn\u2019t set up yet.';return}
  const email=form.email.value.trim();msg.textContent=CFG.turnstileSiteKey?'Checking you\u2019re not a bot…':'Sending…';
  if(!CFG.turnstileSiteKey){try{const r=await fetch('config.json',{cache:'reload'});const n=await r.json();if(n.turnstileSiteKey)CFG.turnstileSiteKey=n.turnstileSiteKey}catch(e){}}
  const captchaToken=await tsToken(form);if(captchaToken===''){msg.textContent='The bot check didn\u2019t load or didn\u2019t pass. Please try again.';return}
  msg.textContent='Sending…';
  try{localStorage.setItem('wts-back',location.hash||'')}catch(e){}
  const opt={emailRedirectTo:location.origin+location.pathname,shouldCreateUser:true};if(captchaToken)opt.captchaToken=captchaToken;
  const {error}=await c.auth.signInWithOtp({email,options:opt});
  msg.textContent=error?(/captcha/i.test(error.message)?'The bot check didn\u2019t go through. Please refresh the page and try again.':'Couldn\u2019t send the link: '+error.message):'Check your email and open the link on this device. Your ratings saved here will be added when you come back.'}
function acctRender(){const el=$('acct');if(!el)return;if(!CFG.supabaseUrl||CFG.community===false){el.innerHTML='';return}
  el.innerHTML=SBU?`<p class="small">Signed in as <strong>${esc(SBU.email||'')}</strong> · <button class="linkbtn" id="so">Sign out</button> · <button class="linkbtn" id="delall">Delete my account</button> · <a href="#privacy">Privacy</a></p>`:signInHtml('Sign in to rate leaders and vote on proposals.');
  const so=$('so');if(so)so.onclick=async()=>{await SB.auth.signOut();SBU=null;acctRender()};
  const da=$('delall');if(da)da.onclick=async()=>{if(!confirm('Delete your account? This removes your email, ratings, proposals and votes from the database for good.'))return;
    let {error}=await SB.rpc('delete_my_account');
    if(error){await SB.from('ratings').delete().eq('user_id',SBU.id);await SB.from('proposal_votes').delete().eq('user_id',SBU.id);note('Your ratings and votes were deleted, but the account itself couldn\u2019t be: '+error.message+'. Use Report an error and we\u2019ll remove it.')}
    else note('Your account and everything in it were deleted.');
    try{await SB.auth.signOut({scope:'local'})}catch(e){}SBU=null;S.rated={};S.pvoted=[];S.myw={};save();loadSummary();acctRender();renderProposals()}}
async function sbUser(){await sbInit();return SBU}
async function loadSummary(){const c=await sbInit();if(!c)return;const {data,error}=await c.from('leader_summary').select('*');if(error||!data)return;SUM={};data.forEach(r=>SUM[r.leader]=r);SUMT=Date.now();if(!$('v-reps').hidden&&S.st)renderReps()}
function commScore(r,kind){if(!r||!r.avg_scores)return null;let s=0,w=0;for(const [k] of CRIT[kind]){const a=r.avg_scores[k];if(a==null)continue;const wt=(r.avg_weights&&r.avg_weights[k])??1;s+=wt*a;w+=wt}return w?Math.round((s/w-1)/4*100):null}
function myScoreFor(r,kind){if(!r||!r.avg_scores)return null;let s=0,w=0;const W=S.myw||{};for(const [k] of CRIT[kind]){const a=r.avg_scores[k];if(a==null)continue;const wt=W[k]??1;if(!wt)continue;s+=wt*a;w+=wt}return w?Math.round((s/w-1)/4*100):null}
function pollHtml(p,kind){if(!p)return `<div class="appr none"><span class="kv">Approval</span><p class="small">No recent public poll found.</p></div>`;
  const a=p.a,d=p.d;return `<div class="appr"><span class="kv">${p.measure=='favorable'?'Favorable rating':'Job approval'} · ${esc(p.dates)}</span>
  <div class="abar" role="img" aria-label="${a}% ${p.measure=='favorable'?'favorable':'approve'}${d!=null?', '+d+'% '+(p.measure=='favorable'?'unfavorable':'disapprove'):''}"><i class="ay" style="width:${a}%"></i>${d!=null?`<i class="an" style="width:${d}%"></i>`:''}</div>
  <p class="small"><strong>${a}% ${p.measure=='favorable'?'favorable':'approve'}</strong>${d!=null?` · ${d}% ${p.measure=='favorable'?'unfavorable':'disapprove'}`:''} · <a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.src)}</a>, ${esc(p.pop)}</p>
  ${p.why&&p.why.length?`<ul class="why">${p.why.map(w=>`<li>${esc(w)}</li>`).join('')}</ul>`:''}</div>`}
function commHtml(id,kind){const r=SUM[id],mine=(S.rated||{})[id];
  if(!r)return `<div class="comm"><span class="kv">People's report card</span><p class="small">${CFG.supabaseUrl&&CFG.community!==false?'Results appear once 5 people have rated.':'Your rating is saved on this device. Shared community results are coming in a later version.'}${mine?' You\u2019ve rated.':''}</p><button class="btn ghost sm" data-rate="${esc(id)}">${mine?'Change my rating':'Rate them'}</button></div>`;
  const cs=commScore(r,kind),ys=myScoreFor(r,kind),tops=Object.entries(r.reasons||{}).sort((a,b)=>b[1]-a[1]).slice(0,3);
  return `<div class="comm"><span class="kv">People's report card · ${r.n} rating${r.n==1?'':'s'}${r.n_res?` (${r.n_res} residents)`:''}</span>
  <div class="cscore"><b>${cs}</b><span>/100 · weighted by what raters said matters most</span></div>
  ${ys!=null&&S.myw?`<p class="small">Using <em>your</em> priorities: <strong>${ys}/100</strong></p>`:''}
  <div class="crit">${CRIT[kind].filter(([k])=>r.avg_scores&&r.avg_scores[k]!=null).sort((a,b)=>((r.avg_weights||{})[b[0]]||0)-((r.avg_weights||{})[a[0]]||0)).map(([k,l])=>`<div><span>${esc(l)}</span><i><b style="width:${Math.round((r.avg_scores[k]-1)/4*100)}%"></b></i><em>${SCALE[Math.round(r.avg_scores[k])]}</em></div>`).join('')}</div>
  ${tops.length?`<p class="small">Why people rated this way: ${tops.map(([t,c])=>`<span class="tag">${esc(t)} · ${c}</span>`).join(' ')}</p>`:''}
  <button class="btn ghost sm" data-rate="${esc(id)}">${mine?'Change my rating':'Add my rating'}</button></div>`}
function openRate(id){const kind=id.startsWith('gov:')?'gov':'mayor',L=LOC;let name='';
  if(kind=='gov'){const st=id.slice(4),g=L.gov[st];const sw=today()>=L.switch&&g.elect;name=(sw?g.elect.n:g.n)+', Governor of '+ST[st]}else{const m=L.mayors.find(x=>leaderId('mayor',x)==id);name=m.n+', Mayor of '+m.city}
  const prev=(S.rated||{})[id]||{scores:{},weights:Object.assign({},S.myw||{}),reasons:[],resident:false};
  const dlg=$('dlg');$('dlg-body').innerHTML=`<button class="x" aria-label="Close" id="dlg-x">×</button><h2 style="font-size:24px">Rate ${esc(name)}</h2>
  <p class="mute small">Takes under a minute. ${CFG.community===false?'In this early version your rating stays on your device.':'You\u2019ll sign in with an email link to count your rating. Results only show once 5 people have rated, and only as totals.'}</p>
  <p id="r-who" class="small mute"></p><form id="rate-f" class="ratef"><fieldset><legend>1. What matters most to you? Pick up to 3</legend><div class="tags">${CRIT[kind].map(([k,l])=>`<label class="tagc"><input type="checkbox" name="pick" value="${k}" ${(prev.weights[k]??0)>=3?'checked':''}><span>${esc(l)}</span></label>`).join('')}</div></fieldset>
   <fieldset><legend>2. How are they doing on those?</legend><div id="r-main"><p class="small mute" id="r-hint">Pick topics above first.</p></div>
   <details id="r-more"><summary class="small">Rate other topics too (optional)</summary><div id="r-other"></div></details></fieldset>
   <fieldset><legend>3. Why? Pick up to 3 (optional)</legend><div class="tags">${REASONS.map(t=>`<label class="tagc"><input type="checkbox" name="why" value="${esc(t)}" ${prev.reasons.includes(t)?'checked':''}><span>${esc(t)}</span></label>`).join('')}</div></fieldset>
   <label class="small"><input type="checkbox" id="r-res" ${prev.resident?'checked':''}> I live ${kind=='gov'?'in this state':'in this city'}</label>
   <div class="acts"><button class="btn" type="submit">Save my rating</button>${(S.rated||{})[id]?'<button class="btn ghost" type="button" id="r-del">Remove my rating</button>':''}</div><p class="small mute" id="r-msg" role="status"></p></form>`;
  try{dlg.showModal()}catch(e){dlg.setAttribute('open','')}$('dlg-x').onclick=()=>dlg.close();
  sbInit().then(()=>{const w=$('r-who');if(!w)return;w.innerHTML=!SB?'':SBU?`Signed in as <strong>${esc(SBU.email||'')}</strong>. Your rating counts toward the community score.`:'<strong>You\u2019ll sign in with your email after saving.</strong> That keeps it to one rating per person.'});
  const f=$('rate-f');const row=([k,l])=>{const d=document.createElement('div');d.className='rrow';d.dataset.k=k;d.innerHTML=`<span class="small">${esc(l)}</span><div class="seg sm2" role="radiogroup" aria-label="${esc(l)}">${[1,2,3,4,5].map(v=>`<label><input type="radio" name="s-${k}" value="${v}" ${(prev.scores[k]||0)==v?'checked':''}><span>${SCALE[v]}</span></label>`).join('')}</div>`;return d};
  const rows={};CRIT[kind].forEach(c=>rows[c[0]]=row(c));
  const place=()=>{const picked=[...f.querySelectorAll('input[name=pick]:checked')].map(x=>x.value);$('r-hint').hidden=!!picked.length;CRIT[kind].forEach(([k])=>(picked.includes(k)?$('r-main'):$('r-other')).appendChild(rows[k]))};
  f.querySelectorAll('input[name=pick]').forEach(c=>c.onchange=()=>{if(f.querySelectorAll('input[name=pick]:checked').length>3)c.checked=false;place()});place();
  if(Object.keys(prev.scores).some(k=>(prev.weights[k]??0)<3))$('r-more').open=true;
  f.querySelectorAll('input[name=why]').forEach(c=>c.onchange=()=>{const on=[...f.querySelectorAll('input[name=why]:checked')];if(on.length>3)c.checked=false});
  f.onsubmit=async e=>{e.preventDefault();const scores={},weights={},picked=[...f.querySelectorAll('input[name=pick]:checked')].map(x=>x.value);for(const [k] of CRIT[kind]){const s=+(f.querySelector(`input[name=s-${k}]:checked`)||{}).value||0;if(s)scores[k]=s;weights[k]=picked.includes(k)?3:(s?1:0)}
    if(!Object.keys(scores).length){$('r-msg').textContent='Rate at least one topic in step 2.';return}
    const reasons=[...f.querySelectorAll('input[name=why]:checked')].map(c=>c.value),resident=$('r-res').checked;
    S.rated=Object.assign(S.rated||{},{[id]:{scores,weights,reasons,resident}});S.myw=Object.assign(S.myw||{},weights);save();
    $('r-msg').textContent='Saved on this device.';
    let done=true;try{const c=await sbInit(),u=await sbUser();if(c&&u){const {error}=await SB.from('ratings').upsert({leader:id,scores,weights,reasons,resident,updated_at:new Date().toISOString()});$('r-msg').textContent=error?'Saved on this device. The shared database didn\u2019t accept it: '+error.message:'Saved. Thank you!';loadSummary()}
      else if(c){done=false;$('r-msg').textContent='Saved on this device.';if(!document.querySelector('#dlg-body > .signin'))$('rate-f').insertAdjacentHTML('afterend',signInHtml('Sign in to add your rating to the community results.'))}const si=document.querySelector('#dlg-body > .signin');if(si){si.scrollIntoView({block:'center',behavior:'smooth'});setTimeout(()=>si.querySelector('input').focus(),400)}}catch(err){}
    if(done)setTimeout(()=>{dlg.close();renderReps()},900)};
  const del=$('r-del');if(del)del.onclick=async()=>{delete S.rated[id];save();try{const u=await sbUser();if(u)await SB.from('ratings').delete().eq('leader',id)}catch(e){}dlg.close();loadSummary();renderReps()};
}
// proposals: what should we measure?
async function renderProposals(){const el=$('props');if(!el)return;const c=await sbInit();
  if(!c){el.innerHTML='<p class="small mute">Proposing and voting on topics opens in a later version. Ideas are welcome through Report an error.</p>';return}
  const {data}=await c.from('proposal_tally').select('*').order('votes',{ascending:false}).limit(15);const mine=new Set(S.pvoted||[]);
  el.innerHTML=(SBU?'':signInHtml('Sign in to propose topics and vote.'))+`<form id="prop-f" class="propf" ${SBU?'':'hidden'}><input id="prop-t" maxlength="40" minlength="3" required placeholder="e.g. Climate resilience, Child care"><select id="prop-k"><option value="both">Mayors and governors</option><option value="mayor">Mayors</option><option value="gov">Governors</option></select><button class="btn" type="submit">Propose</button></form>
  <ul class="plist">${(data||[]).map(p=>`<li><button class="pvote" data-pv="${p.id}" aria-pressed="${mine.has(p.id)}">▲ ${p.votes}</button><span>${esc(p.label)}</span><span class="small mute">${p.kind=='both'?'Both':p.kind=='gov'?'Governors':'Mayors'}</span></li>`).join('')||'<li class="small mute">No proposals yet. Be the first.</li>'}</ul>`;
  $('prop-f').onsubmit=async e=>{e.preventDefault();const u=await sbUser();if(!u)return;const label=$('prop-t').value.trim();if(label.length<3)return;await SB.from('proposals').insert({label,kind:$('prop-k').value});renderProposals()};
  el.querySelectorAll('[data-pv]').forEach(b=>b.onclick=async()=>{const u=await sbUser();if(!u){const f=el.querySelector('[data-signin] input');if(f)f.focus();return}const id=+b.dataset.pv;const on=mine.has(id);
    if(on){await SB.from('proposal_votes').delete().eq('proposal_id',id);S.pvoted=(S.pvoted||[]).filter(x=>x!=id)}else{await SB.from('proposal_votes').insert({proposal_id:id});S.pvoted=(S.pvoted||[]).concat(id)}save();renderProposals()});
}

function lcard(o,kind,st){const sw=LOC&&today()>=LOC.switch&&o.elect,cur=sw?{n:o.elect.n,p:o.elect.p,since:LOC.switch}:o;
  const m={n:cur.n,p:cur.p,s:st,ex:'L'};
  const role=kind=='gov'?`Governor of ${ST[st]}`:`Mayor of ${o.city}`;
  return `<article class="card lcard" style="--pc:var(--${cur.p})"><div class="who">${avatar(m)}<div><h3>${esc(cur.n)}</h3><div class="role">${esc(PN[cur.p]||'Independent')} · ${esc(role)}${cur.since?` · since ${esc(mon(cur.since))}`:''}</div></div></div>
  ${o.re&&!sw?'<span class="agree">Re-elected in November 2026</span>':''}${o.prev&&!sw?`<p class="small mute" style="margin:6px 0 0">Succeeded ${esc(o.prev)} after the 2026 election.</p>`:''}
  ${o.elect&&!sw?`<div class="elect"><b>${kind=='gov'?'Governor':'Mayor'}-elect: ${esc(o.elect.n)} (${esc(o.elect.p)})</b><span>Takes office in ${esc(o.elect.start)}</span></div>`:''}
  ${kind=='mayor'&&o.rank?`<p class="small mute" style="margin:6px 0 0">${esc(o.city)} is the ${ord(o.rank)} largest U.S. city.</p>`:''}
  ${sw?'':pollHtml(o.poll,kind)}${commHtml(leaderId(kind,o,st),kind)}
  <div class="acts">${kind=='gov'?`<a href="${usaGov(st)}">Contact info on USA.gov ↗</a>`:''}<a href="https://www.google.com/search?q=${encodeURIComponent(role+' official website')}">Official website ↗</a></div></article>`}
function localHtml(st){if(!LOC)return '';const g=LOC.gov[st],ms=LOC.mayors.filter(m=>m.s==st);if(!g&&!ms.length)return '';
  let h=`<div class="sec-h" style="margin-top:26px"><h2>State and city leaders</h2><span class="small mute">Updated ${esc(LOC.updated)}</span></div><p class="small mute" style="max-width:70ch">Governors and mayors don't vote in Congress, so they're judged two ways here: the latest independent approval poll, and a report card that you and other residents fill out. You decide what matters most, and the score is weighted by what raters care about. ${esc(LOC.pollnote)} <a href="#method">How the report card works</a></p>`;
  if(g)h+=`<h3>Your governor</h3><div class="grid">${lcard(g,'gov',st)}</div>`;
  if(ms.length)h+=`<h3>${ms.length==1?'Mayor of':'Mayors of'} ${ms.length==1?esc(ms[0].city):'the largest cities in '+esc(ST[st])}</h3><div class="grid">${ms.map(m=>lcard(m,'mayor',st)).join('')}</div>`;
  return h}
function card(m){
  const pc=`var(--${m.p})`;
  const bs=billsFor(m);
  const bsr=bs.slice().sort((x,y)=>lastDate(y).localeCompare(lastDate(x))),more=bsr.length-5;
  const rows=bsr.slice(0,3).map(b=>{const v=voteOf(m,b.k);const n=NOTES[keyOf(m)]?.[b.k];return `<span>${esc(b.name)} <span class="mute small">${esc(b.num)}</span>${broke(m,b.k)?' <span class="flag">Broke with party</span>':''}${n?.flag?' <span class="flag">Flagged</span>':''}</span><span class="chip ${v=='-'?'O':v}">${esc(VL[v])}</span>`}).join('');
  const sc=matchScore(m);
  const nb=isNew(m)?'<span class="newb">New member</span>':'';
  return `<article class="card" style="--pc:var(--${m.p})"><div class="who">${avatar(m)}<div><h3>${esc(m.n)}</h3><div class="role">${esc(PN[m.p])} · ${esc(roleOf(m))}${m.since?` · since ${esc(m.since.slice(0,4))}`:''}</div>${bioLink(m)}</div></div>
  ${nb}${sc?`<span class="agree">Votes the way you would on ${sc.a} of ${sc.t}</span>`:''}${loyHtml(m)}${decLine(m)}
  <div class="vrow">${isNew(m)?'<span class="mute">Sworn in after the votes below were taken. Tracking starts with their first recorded vote.</span><span></span>':''}${rows}</div>
  <div class="acts"><button data-open="${esc(m.id)}">Full record</button>${acts(m)}</div></article>`}

function renderReps(){
  const dl=$('dist'),q=$('q').value.trim().toLowerCase();
  let h='';
  if(q.length>=2){
    const hits=M.filter(m=>ascii(m.n).toLowerCase().includes(ascii(q))).slice(0,24);
    h+=`<div class="sec-h"><h2>Search results</h2><span class="mute small">${hits.length} found</span></div><div class="grid">${hits.map(card).join('')||'<p>No one in Congress matches that name.</p>'}</div>`;
  }
  if(!S.st){$('dist-l').hidden=true;$('reps-out').innerHTML=h+`<div class="sec-h"><h2>Start by choosing your state above</h2></div><p class="mute">Or see the President's record:</p><div class="grid">${card(EXEC[0])}</div>`;return}
  const reps=M.filter(m=>m.c=='rep'&&m.s==S.st).sort((a,b)=>a.dist-b.dist);
  dl.innerHTML=`<option value="">All districts (${reps.length})</option>`+reps.map(r=>`<option value="${r.dist}">${r.dist==0?'At large':'District '+r.dist} · ${esc(r.l)}</option>`).join('');
  dl.value=S.dist;$('dist-l').hidden=reps.length<2;
  const sens=M.filter(m=>m.c=='sen'&&m.s==S.st);
  const mine=S.dist!==''?reps.filter(r=>String(r.dist)===String(S.dist)):reps;
  if(REDRAWN.includes(S.st)){const aft=today()>=SWEAR;h+=`<div class="dchg"><b>⚠ ${aft?`Your district may have changed`:`Your district may change on January 3`}</b><p>${esc(ST[S.st])} ${aft?'started using':'starts using'} new congressional district lines on Jan 3, 2027. Your two senators don't change. Your House district number and member ${aft?'may be different from before':'may be different after that date'}${aft?', and the district map here still shows the old lines until the Census Bureau publishes the new ones':''}.</p><p><a href="https://www.house.gov/representatives/find-your-representative">Check your district by street address on house.gov ↗</a>${aft?' · Until then, all of '+esc(ST[S.st])+"'s House members are listed below.":''}</p></div>`}
  h+=`<div class="sec-h"><h2>${esc(ST[S.st])}</h2><span class="mute small">Roster as of ${esc(ROS.updated)} · <a href="#changes">changes</a></span></div>`;
  if(!Object.keys(S.ans).length)h+=`<div class="note">Take the <a href="#match">quiz</a> to see how often each of them voted the way you would.</div>`;
  h=weekHtml()+h;
  h+=sens.length?`<h3 style="margin-top:18px">Your senators</h3>${delegationLine(sens)}<div class="grid">${sens.map(card).join('')}</div>`:`<p class="note">${esc(ST[S.st])} has no U.S. senators.</p>`;
  h+=`<h3>${mine.length>1?'House members':'Your House member'}</h3><div class="grid">${mine.map(card).join('')}</div>`;
  h+=`<h3>President</h3><div class="grid">${card(EXEC[0])}</div>`;
  h+=localHtml(S.st);
  $('reps-out').innerHTML=h;
}

function profile(id){
  const m=M.find(x=>x.id==id)||EXEC.find(x=>x.id==id);if(!m)return;
  const n=NOTES[keyOf(m)]||{},bs=billsFor(m);
  const bsr2=bs.slice().sort((x,y)=>lastDate(y).localeCompare(lastDate(x)));
  const one=b=>{const v=voteOf(m,b.k),nn=n[b.k],ms=m.said?.[b.k];
   const said=nn?`<p><span class="kv">What they said</span><br>${esc(nn.said)} <a href="${esc(nn.src)}">source</a></p>`:ms?`<p><span class="kv">What they said</span><br>${esc(ms[0])} <a href="${esc(ms[1])}">source</a></p>`:'';
   const fl=nn?.flag?`<p><span class="flag">Flagged</span> ${esc(nn.flag)}</p>`:'';
   const u=S.ans[b.k],vv=norm(v);const ag=(u=='Y'||u=='N')&&(vv=='Y'||vv=='N')?(u==vv?'<span class="agree">Same as your answer</span>':'<span class="flag">Different from your answer</span>'):'';
   return `<div class="vote"><div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start"><div><span class="kv">${esc(b.date)} · ${esc(b.topic)}</span><h3>${esc(b.name)} (${esc(b.num)})</h3></div><span class="chip ${v=='-'?'O':v}">${esc(VL[v])}</span></div>
   <p>${esc(b.plain)}</p><p class="small mute">${esc(b.result)}${broke(m,b.k)?' · <strong>broke with most of their party</strong>':''}</p>${said}${fl}${ag}
   <p class="small">${b.src.map(s=>`<a href="${esc(s[1])}">${esc(s[0])}</a>`).join(' · ')} · <button class="replink" data-report="vote" data-rv="${esc(b.name+' ('+b.num+')')}" data-rm="${esc(m.n)}">Report an error</button></p></div>`};
  const items=bsr2.slice(0,4).map(one).join('')+(bsr2.length>4?`<details class="pmore"><summary>${bsr2.length-4} more featured votes</summary>${bsr2.slice(4).map(one).join('')}</details>`:'');
  const sc=matchScore(m);
  $('dlg-body').innerHTML=`<button class="x" aria-label="Close" id="dlg-x">×</button>
   <div class="who">${avatar(m,1)}<div><h2 id="dlg-h" style="font-size:26px">${esc(m.n)}</h2><div class="role">${esc(PN[m.p])} · ${esc(roleOf(m))}${m.since?` · in this chamber since ${esc(m.since.slice(0,4))}`:''}${m.end?` · term ends ${esc(m.end.slice(0,4))}`:''}</div>${bioLink(m)}</div></div>
   ${m.note?`<p class="note">${esc(m.note)}</p>`:''}${isNew(m)?'<p class="note">New member of the 120th Congress. No reviewed votes yet.</p>':''}
   ${sc?`<span class="agree">Votes the way you would on ${sc.a} of ${sc.t}</span>`:''}${loyHtml(m,1)}
   ${items}
   <p class="small mute">${bs.length} recorded ${bs.length==1?'vote has':'votes have'} been reviewed for this person so far. The full record is at <a href="https://www.congress.gov">congress.gov</a>.</p>
   <div id="ins">${insightSection(m)}</div>
   ${rcSection(m)}
   <div class="acts">${acts(m)}<button class="btn ghost" data-link="m/${esc(m.id)}">Copy link to this page</button></div>`;
  const d=$('dlg');try{d.showModal();$('dlg').dataset.link='m/'+id}catch(e){d.setAttribute('open','')}
  $('dlg-x').onclick=()=>{d.close();if(/^#m\//.test(location.hash))history.replaceState(null,'','#reps')};rcWire(m);insightWire(m);
  if(!m.ex&&!RCD[chOf(m)])loadRC().then(()=>{const el=$('ins');if(el&&d.open){el.innerHTML=insightSection(m);insightWire(m)}});
}

const lastDate=b=>Object.values(b.votes).map(r=>r.date).sort().pop();
const recentB=()=>B.slice().sort((a,b)=>lastDate(b).localeCompare(lastDate(a)));
function qMeta(b){return `${esc(b.topic)} · ${esc(Object.keys(b.votes).map(c=>c=='sen'?'Senate':'House').join(' + '))} vote · ${esc(b.date)}`}
function qReveal(b){const u=S.ans[b.k];if(!u)return '';const reps=myReps().filter(m=>b.votes[m.c]);
  const rs=reps.map(m=>{const v=norm(voteOf(m,b.k));const c=yn(u)&&yn(v)?(u==v?'ok':'no'):'';return `<span class="mt ${c}">${esc(m.l)}: ${esc(VL[voteOf(m,b.k)])}${c=='ok'?' ✓':''}</span>`}).join(' ');
  return `<div class="reveal" role="status"><h3>What actually happened</h3><p>${esc(b.result)}</p>${rs?`<p>Your members: ${rs}</p>`:`<p><a href="#reps">Choose your state</a> to see how your own members voted.</p>`}</div>`}
function qCard(b,i,n,mini){const lead=b.plain.split(/(?<=\.)\s/),first=lead.shift(),rest=lead.join(' ');
  return `<article class="q${mini?' mini':''}" style="--tc:${tc(b)}"><span class="qk">${mini?'':`Question ${i+1} of ${n} · `}${qMeta(b)}</span>${isNewB(b)?'<span class="newtag">New</span>':''}<h2>${esc(b.q)}</h2>
  <p class="lead">${esc(first)}</p>${rest?`<details><summary>More about ${esc(b.num)}</summary><p class="more">${esc(rest)}</p></details>`:''}
  <div class="sides2"><div class="pro"><b>Supporters say</b>${esc(b.pro)}</div><div class="con"><b>Opponents say</b>${esc(b.con)}</div></div>
  <div class="ans" role="group" aria-label="Your answer">${[['Y','Yes'],['N','No'],['S','Not sure']].map(([k,l])=>`<button data-q="${b.k}" data-a="${k}" aria-pressed="${S.ans[b.k]==k}"${k=='S'?' class="skip"':''}>${l}</button>`).join('')}</div>${qReveal(b)}<button class="replink" data-report="summary" data-rv="${esc(b.name+' ('+b.num+')')}">Report an error</button></article>`}
const isNewB=b=>Array.isArray(S.seen)&&!S.seen.includes(b.k);
function quickOrder(){const all=recentB(),by={};all.forEach(b=>(by[b.topic]=by[b.topic]||[]).push(b));const ts=Object.keys(by).sort((a,b)=>lastDate(by[b][0]).localeCompare(lastDate(by[a][0])));const out=[];for(let r=0;out.length<all.length;r++)for(const t of ts)if(by[t][r])out.push(by[t][r]);return out}
function qSet(){const all=recentB();if(S.qall=='new'){const n=all.filter(isNewB).slice(0,3);if(n.length)return n;S.qall=false}
  if(typeof S.qall=='string'&&S.qall.startsWith('t:')){const t=S.qall.slice(2),n=all.filter(b=>b.topic==t);if(n.length)return n;S.qall=false}
  return quickOrder().slice(0,5+(S.qx||0))}
function renderQuiz(){
  const QB=qSet(),n=QB.length;
  S.qi=Math.min(Math.max(0,S.qi||0),n-1);
  const done=QB.filter(b=>S.ans[b.k]).length,list=S.qmode=='list';
  const tps=[...new Set(B.map(b=>b.topic))].sort(),mode=S.qall=='new'?'new':(typeof S.qall=='string'&&S.qall.startsWith('t:'))?S.qall:'quick';
  let h=`<div class="qbar"><span class="qlead">${mode=='new'?'The newest votes':mode=='quick'?`${n} quick questions`:`${n} question${n==1?'':'s'} on ${esc(S.qall.slice(2).toLowerCase())}`} · about ${Math.max(1,Math.round(n*0.4))} min</span><label class="qtopic">Topic <select id="qtopic"><option value="quick">A quick mix</option>${tps.map(t=>`<option value="t:${esc(t)}" ${S.qall=='t:'+t?'selected':''}>${esc(t)}</option>`).join('')}</select></label></div>`;
  {const b=QB[S.qi];
    h+=`<div class="qprog" aria-label="Progress">${QB.map((x,i)=>`<button data-qi="${i}" class="${S.ans[x.k]?'done':''}${i==S.qi?' cur':''}${isNewB(x)?' nw':''}" aria-label="Question ${i+1}${S.ans[x.k]?', answered':''}${isNewB(x)?', new':''}">${i+1}</button>`).join('')}<span>${done} of ${n} answered</span></div>`;
    h+=qCard(b,S.qi,n)+`<div class="qnav"><button data-qi="${S.qi-1}" ${S.qi==0?'disabled':''}>← Back</button>${S.qi<n-1?`<button class="${S.ans[b.k]?'nx':''}" data-qi="${S.qi+1}">${S.ans[b.k]?'Next question →':'Skip →'}</button>`:`<button class="nx" data-qres="1">See your results ↓</button>`}</div>${S.qi==n-1&&mode=='quick'&&n<B.length?`<p class="qmore">Done here? Your results are below. <button class="linkbtn" data-qx="1">Or try 5 more →</button></p>`:''}<p class="qhint">Keyboard: Y yes · N no · ← → move</p>`}
  $('qs').innerHTML=h;
  const qt=$('qtopic');if(qt)qt.onchange=()=>{S.qall=qt.value=='quick'?false:qt.value;S.qi=0;save();renderQuiz()};
  renderRes();renderAlerts();renderPolls();
}
function renderRes(){
  const n=B.filter(b=>S.ans[b.k]=='Y'||S.ans[b.k]=='N').length;
  if(!n){$('res').innerHTML='';return}
  const rows=list=>list.map(m=>{const s=matchScore(m);return s?{m,s,pct:Math.round(100*s.a/s.t)}:null}).filter(Boolean).sort((a,b)=>b.pct-a.pct||b.s.t-a.s.t);
  const bar=r=>`<div class="bar"><button style="all:unset;cursor:pointer;font-weight:600;text-decoration:underline" data-open="${esc(r.m.id)}">${esc(r.m.n)} <span class="mute small">(${esc(r.m.p)}${r.m.s?'-'+esc(r.m.s):''})</span></button><span class="track"><i style="width:${r.pct}%"></i></span><span>${r.s.a} of ${r.s.t}</span></div>`;
  const mine=S.st?M.filter(m=>m.s==S.st&&(m.c=='sen'||S.dist===''||String(m.dist)===String(S.dist))).concat(EXEC.filter(e=>e.id=='potus'||e.s==S.st)):[EXEC[0]];
  $('res').innerHTML=`<div class="sec-h"><h2>Your results</h2><span><button class="play" data-share="1" style="min-height:42px;font-size:15px">Share my results ↗</button> <a href="#map" style="margin-left:10px">See yourself on the map →</a></span></div>
  ${S.st?`<h3 style="margin:14px 0 6px">Your representatives</h3>`:`<p class="note">Choose your state under <a href="#reps">My representatives</a> to see your own senators and House member here.</p>`}${rows(mine).map(bar).join('')}
  <details style="margin-top:14px"><summary>Compare with all 100 senators</summary><p class="small mute">Scores count only questions you answered and votes they cast. With few answers, many senators tie.</p>
  ${rows(M.filter(m=>m.c=='sen')).map(bar).join('')}</details>`;
}

const TC={'Immigration':'#0891b2','Spending & taxes':'#d97706','Economy & tech':'#65a30d','War & foreign policy':'#92400e','Government transparency':'#64748b','Health care':'#059669','Nominations':'#57534e','Elections & voting':'#be185d','Trade & tariffs':'#0d9488','Crime & public safety':'#4338ca'};
const tc=b=>TC[b.topic]||'#2e6f8e';
const Y=v=>{v=norm(v);return v=='Y'?1:v=='N'?0:null};
function mapAll(){return B.filter(b=>b.votes[S.ch]).sort((x,y)=>y.votes[S.ch].date.localeCompare(x.votes[S.ch].date))}
function mapList(){let a=mapAll();if(!S.mall){const sel=a.findIndex(b=>b.k==S.mv);a=a.slice(0,Math.max(5,sel+1))}return [{k:'ov'}].concat(a)}
function stepMap(d){const L=mapList(),i=L.findIndex(b=>b.k==S.mv);S.mv=L[(i+d+L.length)%L.length].k;save();renderMap();const el=document.querySelector('.bchip[aria-pressed=true]');el&&el.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})}
function renderMap(){
  const mine=S.hl=='mine'&&S.st;
  const dot=m=>`<button class="dot${m.ex?' ex':''}${mine&&m.s==S.st?' hl':''}${S.mv!='ov'&&broke(m,S.mv)?' x':''}" style="--pc:var(--${m.p})" data-open="${esc(m.id)}" aria-label="${esc(m.n+', '+PN[m.p]+(m.s?', '+m.s:''))}" title="${esc(m.n+' ('+m.p+(m.s?'-'+m.s:'')+')')}">${BADGE[m.s]?`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${BADGE[m.s]}"/></svg>`:''}<em>${esc(ini(m.n))}</em></button>`;
  const youDot='<span class="dot me" role="img" aria-label="You"><em>You</em></span>';
  const L=mapList();
  if(!L.find(b=>b.k==S.mv))S.mv=L[0].k;
  $('mv').innerHTML=L.map(b=>b.k=='ov'?`<button class="bchip" style="--tc:var(--slate)" data-mv="ov" aria-pressed="${S.mv=='ov'}"><b>Left–right map</b><span>From every vote</span></button>`:`<button class="bchip" style="--tc:${tc(b)}" data-mv="${b.k}" aria-pressed="${S.mv==b.k}"><b>${esc(b.name)}</b><span>${esc(b.topic)} · ${esc(b.date)}</span></button>`).join('')+(mapAll().length>5?`<button class="bchip" style="--tc:var(--rule);justify-content:center" data-mall="1"><b>${S.mall?'Show latest 5':'Show all '+mapAll().length+' votes'}</b><span>${S.mall?'Shorter list':'Older votes too'}</span></button>`:'');
  const pool=M.filter(m=>m.c==S.ch).concat(S.ch=='sen'?EXEC:[]);
  const box=$('mx');box.classList.toggle('dimo',!!mine);
  if(S.mv=='ov'){
    box.innerHTML=`<div class="bhead" style="--tc:var(--slate)"><span class="kick">Overview · every roll call</span><h2>Who votes with whom</h2><p>All ${M.length} members of Congress placed from left to right by their whole voting record this Congress, not by any one vote.</p></div>${nomHtml()}`;
    if(!RCD.S||!RCD.H)loadRC().then(()=>{if(S.mv=='ov'&&!$('v-map').hidden)renderMap()});
  } else {
    const b=bill(S.mv),r=b.votes[S.ch];
    const g=v=>pool.filter(m=>!m.ex&&norm(voteOf(m,b.k))==v);
    const ys=g('Y'),ns=g('N'),xs=pool.filter(m=>!m.ex&&!['Y','N'].includes(norm(voteOf(m,b.k))));
    const tot=ys.length+ns.length+xs.length||1,u=S.ans[b.k];
    const groups=list=>['D','I','R'].map(p=>[p,list.filter(m=>partyNow(m)==p).sort((a,c)=>(a.s||'').localeCompare(c.s||''))]).filter(([,x])=>x.length).map(([p,x])=>`<div class="pg"><span class="pl">${PN[p]}s · ${x.length}</span><div class="dots">${x.map(dot).join('')}</div></div>`).join('');
    const exe=pool.filter(m=>m.ex&&m.v[b.k]);
    const side=(v,lab,list)=>`<div class="side"><h3>${lab} <b>${list.length}</b>${u==v?'<span class="you">You too</span>':''}</h3>${groups(list)}${exe.filter(m=>norm(m.v[b.k])==v).length?`<div class="pg"><span class="pl">Executive branch (stated position)</span><div class="dots">${exe.filter(m=>norm(m.v[b.k])==v).map(dot).join('')}</div></div>`:''}</div>`;
    const cr=pool.filter(m=>broke(m,b.k));
    box.innerHTML=`<div class="bhead" style="--tc:${tc(b)}"><span class="kick">${esc(b.topic)} · ${S.ch=='sen'?'Senate':'House'} · ${esc(b.date)}</span><h2>${esc(b.name)} <span class="mute" style="font-size:.7em">${esc(b.num)}</span></h2><button class="linkbtn small" data-link="v/${b.k}" style="float:right;margin-top:-34px">Copy link</button><p>${esc(b.plain)}</p><p class="small"><strong>Result:</strong> ${esc(b.result)}</p>
      <div class="tally" role="img" aria-label="${ys.length} yes, ${ns.length} no, ${xs.length} other"><i class="ty" style="width:${100*ys.length/tot}%"></i><i class="tx" style="width:${100*xs.length/tot}%"></i><i class="tn" style="width:${100*ns.length/tot}%"></i></div>
      <div class="tkey"><span><strong style="color:var(--ink)">${ys.length}</strong> yes</span><span><strong style="color:var(--ink)">${ns.length}</strong> no</span>${xs.length?`<span>${xs.length} didn't vote or weren't in office yet</span>`:''}<span>Members serving today</span></div></div>
      <div class="sides">${side('Y','Yes',ys)}${side('N','No',ns)}</div>
      ${cr.length?`<div class="cross"><strong>Broke with their party (${cr.length}):</strong> ${cr.map(m=>`<button data-open="${esc(m.id)}">${esc(m.n)} (${esc(m.p)}-${esc(m.s)})</button>`).join('')}</div>`:''}
      ${xs.length?`<p class="small mute" style="margin-top:12px">${['X','O','D'].map(v=>[v,xs.filter(m=>voteOf(m,b.k)==v)]).filter(([,x])=>x.length).map(([v,x])=>`${VL[v]}: ${x.length}${x.length<=8?' ('+x.map(m=>esc(m.n)).join(', ')+')':''}`).join(' · ')}.</p>`:''}
      <p class="small mute">Counts cover members serving today, so they can differ from the official tally. ${b.src.map(s=>`<a href="${esc(s[1])}">${esc(s[0])}</a>`).join(' · ')}</p>`;
  }
  $('ch-sen').setAttribute('aria-pressed',S.ch=='sen');$('ch-rep').setAttribute('aria-pressed',S.ch=='rep');
  $('hl-all').setAttribute('aria-pressed',S.hl!='mine');$('hl-mine').setAttribute('aria-pressed',S.hl=='mine');
}

const SWAP={sen:{name:'Senate',old:{I:2,D:45,R:53},nw:{I:2,D:54,R:44},rows:5,r:3.6},rep:{name:'House',old:{I:0,D:215,R:220},nw:{I:0,D:260,R:175},rows:11,r:1.75}};
const FLIPS=['AK','IA','KS','ME','MS','NC','OH','SC','TX'];
function hemiSeats(N,rows){const R0=38,R1=92,rad=[...Array(rows)].map((_,i)=>R0+(R1-R0)*i/(rows-1)),sum=rad.reduce((a,b)=>a+b,0);
  let per=rad.map(r=>Math.round(N*r/sum));let d=N-per.reduce((a,b)=>a+b,0);per[rows-1]+=d;
  const s=[];per.forEach((n,i)=>{for(let j=0;j<n;j++){const t=Math.PI-(n==1?Math.PI/2:j*Math.PI/(n-1));s.push({x:100+rad[i]*Math.cos(t),y:98-rad[i]*Math.sin(t),t})}});
  return s.sort((a,b)=>b.t-a.t||a.y-b.y)}
const partyAt=(c,i)=>i<c.I?'I':i<c.I+c.D?'D':'R';
function hemiSvg(k){const o=SWAP[k],N=o.old.I+o.old.D+o.old.R,seats=hemiSeats(N,o.rows);
  return `<svg viewBox="0 0 200 104" class="hemi" data-ch="${k}" role="img" aria-label="${o.name}: ${o.old.D+o.old.I} Democrats and independents, ${o.old.R} Republicans now; ${o.nw.D+o.nw.I} and ${o.nw.R} from January 3, 2027">${seats.map((p,i)=>`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${o.r}" data-i="${i}" style="fill:var(--${partyAt(o.old,i)})"/>`).join('')}<text x="100" y="86" text-anchor="middle" class="hc" data-c="D">${o.old.D+o.old.I}</text><text x="100" y="100" text-anchor="middle" class="hl2">D + I  ·  R <tspan data-c="R">${o.old.R}</tspan></text></svg>`}
function swapHtml(){
  const now=new Date(),t=new Date('2027-01-03T17:00:00Z'),days=Math.ceil((t-now)/864e5),done=days<=0;
  return `<div class="swap"><div class="swap-h"><div><span class="kick">${done?'It happened':'Coming '+(days==1?'tomorrow':'in '+days+' days')}</span><h2>The big swap: 119th → 120th Congress</h2><p>Democrats flipped 9 Senate seats and 45 House seats in November 2026. On January 3, 2027, control of both chambers changes hands.</p></div><button class="play" id="swap-play">▶ ${done?'Replay':'Play'} the swap</button></div>
  <div class="hemis">${['sen','rep'].map(k=>`<figure><figcaption><b>${SWAP[k].name}</b> <span class="era" data-era="${k}">119th · now</span></figcaption>${hemiSvg(k)}</figure>`).join('')}</div>
  <div class="flips"><span class="small mute">Senate seats that flipped from Republican to Democrat:</span>${FLIPS.map(s=>`<span class="fl" title="${esc(ST[s])}">${BADGE[s]?`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${BADGE[s]}"/></svg>`:''}${s}</span>`).join('')}</div>
  <p class="small mute">Seat totals: <a href="https://www.cookpolitical.com/analysis/national/national-politics/how-far-will-democratic-waters-recede-next-cycle">Cook Political Report</a> (House 215→260 Democrats, Senate 47→56 including the two independents who caucus with Democrats) and <a href="https://www.wsbtv.com/news/politics/democrats-flipped-9/D2BOROOJZA34BH7KMC35JLKDWM/">AP</a>. Individual new members appear here once the official roster lists them.</p></div>`}
let swapAuto=false;
function playSwap(){
  for(const k of ['sen','rep']){const o=SWAP[k],svg=document.querySelector(`.hemi[data-ch=${k}]`);if(!svg)continue;
    const cs=[...svg.querySelectorAll('circle')];cs.forEach((c,i)=>{c.style.transition='none';c.style.fill=`var(--${partyAt(o.old,i)})`;c.classList.remove('pop')});
    const ch=cs.filter((c,i)=>partyAt(o.old,i)!=partyAt(o.nw,i));void svg.getBBox();
    const step=k=='sen'?160:40;
    ch.forEach((c,j)=>{c.style.transition=`fill .35s ease ${600+j*step}ms`;c.style.animationDelay=`${600+j*step}ms`;const i=+c.dataset.i;setTimeout(()=>{c.style.fill=`var(--${partyAt(o.nw,i)})`;c.classList.add('pop')},10)});
    const T=600+ch.length*step+300,t0=performance.now(),dEl=svg.querySelector('[data-c=D]'),rEl=svg.querySelector('[data-c=R]'),era=document.querySelector(`[data-era=${k}]`);
    era.textContent='119th · now';
    const tick=now=>{const f=Math.min(1,Math.max(0,(now-t0-600)/(T-600)));dEl.textContent=Math.round(o.old.D+o.old.I+(o.nw.D-o.old.D)*f);rEl.textContent=Math.round(o.old.R+(o.nw.R-o.old.R)*f);if(f<1)requestAnimationFrame(tick);else era.textContent='120th · from Jan 3, 2027'};
    requestAnimationFrame(tick);
  }
}
function initSwap(){const b=$('swap-play');if(!b)return;b.onclick=playSwap;
  const el=document.querySelector('.swap');if(!swapAuto&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){swapAuto=true;io.disconnect();setTimeout(playSwap,300)}},{threshold:.4});io.observe(el)}}

// ---- community (My area) ----
const MINN=5;
let CDB=null,CUID=null,COMM={},CST='idle',CRO=false,CWT=null,CBUSY=false,CPEND=false;
const UP=()=>META.upcoming||[];
const yn=v=>v=='Y'||v=='N';
function myDoc(){const a={},p={};for(const b of B)if(yn(S.ans[b.k]))a[b.k]=S.ans[b.k];for(const q of UP())if(yn(S.polls[q.id]))p[q.id]=S.polls[q.id];return{st:S.st,dist:S.st&&S.dist!==''?String(S.dist):'',ans:a,polls:p,day:today()}}
async function initCommunity(){
  const to=setTimeout(()=>{if(CST=='idle'){CST='off';renderArea()}},12000);
  try{
    if(!window.claude||!window.claude.use){CST='off';clearTimeout(to);renderArea();return}
    const db=await window.claude.use('db'),u=await window.claude.use('user');
    if(!db||!u){CST='off';clearTimeout(to);renderArea();return}
    CDB=db;CUID=await u.id();if(!CUID){CST='off';clearTimeout(to);renderArea();return}
    try{const ok=await u.can('data.write');if(ok===false)CRO=true}catch(e){}
    db.collection('answers').onSnapshot(snap=>{clearTimeout(to);const c={};snap.docs.forEach(d=>{const x=d.data();if(x&&typeof x=='object')c[d.id]=x});COMM=c;CST='live';if(S.share&&!COMM[CUID]&&!snap.metadata?.fromCache&&!CRO)pushMine();renderArea();markNav()},()=>{clearTimeout(to);CST='err';renderArea()});
  }catch(e){clearTimeout(to);CST='off';renderArea()}
}
function pushMine(){if(!CDB||!CUID||!S.share||CRO)return;clearTimeout(CWT);CWT=setTimeout(doPush,1200)}
async function doPush(){if(CBUSY){CPEND=true;return}CBUSY=true;
  try{const d=myDoc(),cur=COMM[CUID];if(!cur||JSON.stringify({...cur,day:0})!==JSON.stringify({...d,day:0}))await CDB.doc('answers/'+CUID).set(d)}catch(e){CRO=true;renderArea()}
  CBUSY=false;if(CPEND){CPEND=false;doPush()}}
async function leave(){S.share=false;save();clearTimeout(CWT);try{if(CDB&&CUID)await CDB.doc('answers/'+CUID).delete()}catch(e){}renderArea()}
const inScope=(x,sc)=>sc=='us'?true:sc=='st'?x.st==S.st:(x.st==S.st&&String(x.dist)===String(S.dist));
function tally(sc,kind,key){let y=0,n=0;for(const x of Object.values(COMM)){if(!inScope(x,sc))continue;const v=x[kind]?.[key];if(v=='Y')y++;else if(v=='N')n++}return{y,n,t:y+n}}
const people=sc=>Object.values(COMM).filter(x=>inScope(x,sc)).length;
const scName=sc=>sc=='us'?'Nationwide':sc=='st'?(ST[S.st]||'Your state'):`${S.st}-${S.dist==0?'AL':S.dist}`;
function cbar(t){if(t.t<MINN)return `<div class="ctally">${t.t} of ${MINN} answers needed before results show</div>`;const py=Math.round(100*t.y/t.t);return `<div class="cbar" role="img" aria-label="${py}% yes"><i class="cy" style="width:${py}%"></i><i class="cn" style="width:${100-py}%"></i></div><div class="ctally"><strong style="color:var(--ink)">${py}% yes</strong> · ${100-py}% no · ${t.t} answers</div>`}
function myReps(){if(!S.st)return[];const sen=M.filter(m=>m.c=='sen'&&m.s==S.st);const rep=S.dist!==''?M.filter(m=>m.c=='rep'&&m.s==S.st&&String(m.dist)===String(S.dist)):[];return sen.concat(rep)}
function alertsList(){const out=[];for(const b of B){if(S.seen&&S.seen.includes(b.k))continue;const p=b.poll&&S.polls[b.poll];out.push({b,p})}return out}
function markNav(){const a=document.querySelector('nav.views a[href="#match"]');if(!a)return;const n=alertsList().length;a.querySelector('.navdot')?.remove();if(n)a.insertAdjacentHTML('beforeend','<span class="navdot" aria-label="New"></span>')}
function renderAlerts(){
  const AL=$('m-alerts');if(!AL)return;const L=alertsList();if(!L.length){AL.innerHTML='';return}
  const reps=myReps(),polls=L.filter(x=>x.p),rest=L.filter(x=>!x.p).sort((a,b)=>lastDate(b.b).localeCompare(lastDate(a.b))).slice(0,Math.max(0,3-polls.length)),show=polls.slice(0,3).concat(rest);
  const chips=(b,u)=>reps.filter(m=>b.votes[m.c]).map(m=>{const v=norm(voteOf(m,b.k));const c=yn(u)&&yn(v)?(u==v?'ok':'no'):'';return `<span class="mt ${c}" title="${esc(m.n)}">${esc(m.l)} ${v=='Y'?'yes':v=='N'?'no':'—'}</span>`}).join('');
  const row=({b,p})=>{const u=p||S.ans[b.k];return `<li><span class="nd" style="--tc:${tc(b)}" aria-hidden="true"></span><div><b>${esc(b.name)}</b><span class="small mute">${esc(b.date)}${p?` · you said <strong>${p=='Y'?'yes':'no'}</strong> before the vote`:''}</span>${reps.length&&u?`<span class="mts">${chips(b,u)}</span>`:''}</div>${!u?`<button class="btn ghost sm" data-qjump="${b.k}">Answer</button>`:''}</li>`};
  const todo=show.filter(x=>!(x.p||S.ans[x.b.k])).length;
  AL.innerHTML=`<section class="news" aria-label="New votes"><div class="news-h"><div><span class="kick">New since your last visit</span><h2>${polls.length?'A vote you weighed in on happened':'Fresh votes worth a look'}</h2></div><div class="news-a">${todo?`<button class="play sm" data-qnew="1">Answer ${todo==1?'it':'these '+todo}</button>`:''}<button class="btn ghost sm" data-seenall="1">${todo?'Not now':'Got it'}</button></div></div><ul class="nlist">${show.map(row).join('')}</ul></section>`;
}
function renderAmap(){
  const svg=$('amap');if(!GEO){svg.innerHTML='';return}
  svg.setAttribute('viewBox',`0 0 ${GEO.w} ${GEO.h}`);
  const k=S.amap||'n',isP=k.startsWith('P-'),kind=isP?'polls':'ans';
  const opts=[['n','People taking part']].concat(UP().map(q=>[q.id,q.q.replace(/^Should /,'').slice(0,34)+'…'])).concat(B.slice().sort((a,b)=>(b.date>a.date)-(b.date<a.date)).map(b=>[b.k,b.name]));
  $('asel').innerHTML=opts.map(([v,l])=>`<button data-amap="${v}" aria-pressed="${k==v}">${esc(l)}</button>`).join('');
  const byst={};for(const x of Object.values(COMM)){if(!x.st)continue;const o=byst[x.st]||(byst[x.st]={n:0,y:0,t:0});o.n++;const v=x[kind]?.[k];if(v=='Y'){o.y++;o.t++}else if(v=='N')o.t++}
  const maxn=Math.max(1,...Object.values(byst).map(o=>o.n));
  const col=st=>{const o=byst[st];if(k=='n'){if(!o)return 'var(--na)';const f=o.n/maxn;return `color-mix(in oklab,#1f8a8a ${Math.round(25+75*f)}%,var(--card))`}if(!o||o.t<MINN)return 'var(--na)';const f=o.y/o.t;return f>=.5?`color-mix(in oklab,#1f8a8a ${Math.round(200*(f-.5))}%,#e9e4dc)`:`color-mix(in oklab,#e08a2e ${Math.round(200*(.5-f))}%,#e9e4dc)`};
  svg.innerHTML=Object.entries(GEO.s).map(([st,d])=>{const o=byst[st];const tip=k=='n'?`${ST[st]}: ${o?o.n:0} taking part`:(o&&o.t>=MINN?`${ST[st]}: ${Math.round(100*o.y/o.t)}% yes of ${o.t}`:`${ST[st]}: not enough answers yet`);return `<path d="${d}" style="fill:${col(st)}" class="${st==S.st?'me':''}"><title>${esc(tip)}</title></path>`}).join('');
  $('akey').innerHTML=k=='n'?`<span>Fewer</span><i style="background:linear-gradient(90deg,color-mix(in oklab,#1f8a8a 25%,var(--card)),#1f8a8a)"></i><span>More people</span>`:`<span>Mostly no</span><i style="background:linear-gradient(90deg,#e08a2e,#e9e4dc,#1f8a8a)"></i><span>Mostly yes</span><span>· Gray: under ${MINN} answers</span>`;
}
function pollReveal(b,u){const rs=myReps().filter(m=>b.votes[m.c]).map(m=>{const v=norm(voteOf(m,b.k));const c=yn(v)?(u==v?'ok':'no'):'';return `<span class="mt ${c}">${esc(m.l)}: ${esc(VL[voteOf(m,b.k)])}${c=='ok'?' ✓':''}</span>`}).join(' ');return `<div class="reveal"><h3>The vote: ${esc(b.name)}</h3><p>${esc(b.result)}</p>${rs?`<p>Your members: ${rs}</p>`:`<p><a href="#reps">Choose your state</a> to compare.</p>`}</div>`}
function renderPolls(){const el=$('m-polls');if(!el)return;const one=q=>{const u=S.polls[q.id];const vb=B.find(b=>b.poll==q.id);
  return `<div class="poll" style="--tc:${TC[q.topic]||'#2e6f8e'}"><span class="kick">${esc(q.topic)} · ${vb?'Vote happened':'Not yet scheduled'}</span><h3>${esc(q.q)}</h3><p>${esc(q.plain)}</p><details><summary>Both sides</summary><p><strong>Supporters:</strong> ${esc(q.pro)}</p><p><strong>Opponents:</strong> ${esc(q.con)}</p></details><div class="ans" role="group" aria-label="Your answer">${[['Y','Yes'],['N','No'],['S','Not sure']].map(([k,l])=>`<button data-poll="${q.id}" data-a="${k}" aria-pressed="${u==k}"${k=='S'?' class="skip"':''}>${l}</button>`).join('')}</div>${vb&&yn(u)?pollReveal(vb,u):''}</div>`};const P=UP();el.innerHTML=P.slice(0,2).map(one).join('')+(P.length>2?`<details class="pmore"><summary>${P.length-2} more issues</summary><div class="polls">${P.slice(2).map(one).join('')}</div></details>`:'')}
function renderArea(){
  if(!$('v-area')||$('v-area').hidden){markNav();return}
  const where=S.st?(S.dist!==''?`${S.st}-${S.dist==0?'AL':S.dist}`:ST[S.st]):'';
  let st;
  if(CST=='idle')st='Connecting to community results…';
  else if(CST=='off')st='Community results need you to be signed in to Claude on this page. Your own answers still work here.';
  else if(CST=='err')st='Community results could not load right now.';
  else if(CRO)st='You can see community results. Adding your answers needs an invite from the page owner, for now.';
  else st=S.share?`Your answers count toward ${esc(where||'your state')}. Saved with a random ID, never your name.`:'Not shared. Nothing leaves this page until you choose to add it.';
  const can=CST=='live'&&!CRO;
  $('join').innerHTML=`<h2>${S.share?'You\u2019re counted':'Add your voice to '+(where?esc(where):'your area')}</h2>
   <p>Shares only your state, district and your yes/no answers. Area results appear once ${MINN} or more people there have answered. Turn it off any time and your answers are deleted.</p>
   ${!S.st?`<p><a href="#reps">Choose your state or ZIP on My reps first →</a></p>`:''}
   ${can&&S.st?(S.share?`<button class="play" id="c-leave" style="background:#fff">Remove my answers</button>`:`<button class="play" id="c-join">Add my answers anonymously</button>`):''}
   <div class="st">${st}</div>
   ${CST=='live'?`<div class="pcount"><div><b>${people('us')}</b><span>nationwide</span></div>${S.st?`<div><b>${people('st')}</b><span>${esc(ST[S.st])}</span></div>`:''}${S.st&&S.dist!==''?`<div><b>${people('dist')}</b><span>${esc(where)}</span></div>`:''}</div>`:''}`;
  $('c-join')&&($('c-join').onclick=()=>{S.share=true;save();pushMine();renderArea()});
  $('c-leave')&&($('c-leave').onclick=leave);
  renderAlerts();renderAmap();
  const sc=S.ascope=='dist'&&S.dist===''?'st':(!S.st?'us':S.ascope||'st');
  $('ascope').innerHTML=[['dist','My district'],['st','My state'],['us','Nation']].filter(([v])=>v=='us'||(v=='st'&&S.st)||(v=='dist'&&S.st&&S.dist!=='')).map(([v,l])=>`<button data-ascope="${v}" aria-pressed="${sc==v}">${l}</button>`).join('');
  $('polls').innerHTML=UP().map(q=>{const t=tally(sc,'polls',q.id),u=S.polls[q.id];const vb=B.find(b=>b.poll==q.id);
    return `<div class="poll" style="--tc:${TC[q.topic]||'#2e6f8e'}"><span class="kick">${esc(q.topic)} · ${vb?'Vote happened':'Not yet scheduled'}</span><h3>${esc(q.q)}</h3><p>${esc(q.plain)}</p>
    <details><summary>Both sides</summary><p><strong>Supporters:</strong> ${esc(q.pro)}</p><p><strong>Opponents:</strong> ${esc(q.con)}</p></details>
    <div class="ans" role="group" aria-label="Your answer">${[['Y','Yes'],['N','No'],['S','Not sure']].map(([k,l])=>`<button data-poll="${q.id}" data-a="${k}" aria-pressed="${u==k}">${l}</button>`).join('')}</div>
    ${CST=='live'?`<div><span class="small mute">${esc(scName(sc))}</span>${cbar(t)}</div>`:''}</div>`}).join('');
  // represented table
  const reps=myReps(),rows=B.slice().sort((a,b)=>Object.values(b.votes)[0].date.localeCompare(Object.values(a.votes)[0].date));
  let agreeU=0,totU=0,agreeA=0,totA=0;
  const tr=rows.map(b=>{const t=tally(sc,'ans',b.k),maj=t.t>=MINN&&t.y!=t.n?(t.y>t.n?'Y':'N'):null,u=S.ans[b.k];
    const rs=reps.filter(m=>b.votes[m.c]).map(m=>{const v=norm(voteOf(m,b.k));let cls='na',lab=VL[voteOf(m,b.k)];
      if(yn(v)&&maj){cls=v==maj?'ok':'no';totA++;if(v==maj)agreeA++}
      if(yn(v)&&yn(u)){totU++;if(v==u)agreeU++}
      return `<span class="mt ${cls}" title="${esc(m.n)}">${esc(m.l)}: ${esc(lab)}</span>`}).join('');
    return `<tr><td><strong>${esc(b.name)}</strong><br><span class="small mute">${esc(b.date)} · ${esc(b.topic)}</span></td><td class="hide-s" style="min-width:150px">${CST=='live'?cbar(t):'<span class="ctally">Sign in to see</span>'}</td><td>${yn(u)?`<span class="chip ${u}">${u=='Y'?'Yes':'No'}</span>`:'<a class="small" href="#match">Answer</a>'}</td><td><div class="who2">${rs||`<span class="small mute">${!S.st?'Choose your state':b.votes.rep?'Pick your district on My reps':'—'}</span>`}</div></td></tr>`}).join('');
  $('rep-area').innerHTML=`<div class="rsum"><div><b>${totU?agreeU+' of '+totU:'—'}</b><span>times your members voted the way you would</span></div><div><button class="play" data-share="1" style="min-height:42px;font-size:15px">Share my results ↗</button></div><div><b>${totA?agreeA+' of '+totA:'—'}</b><span>times they voted with ${esc(scName(sc).replace('Nationwide','the national'))} majority here (needs ${MINN}+ answers)</span></div></div>
   <table class="rtab"><thead><tr><th>Vote</th><th class="hide-s">${esc(scName(sc))} answers</th><th>You</th><th>Your members (green = with the area's majority)</th></tr></thead><tbody>${tr}</tbody></table>
   <p class="small mute">Community answers come from people who chose to take part, so they aren't a poll of everyone. Treat them as a rough read of who's using this page.</p>`;
  markNav();
}

// ---- shareable results card ----
const SITE_URL='claude.ai/artifact/VxQcQGB2gkyKjzgVC9T8PT';
function shareData(){const reps=myReps().concat(EXEC.filter(e=>e.id=='potus'));const rows=reps.map(m=>({m,s:matchScore(m)})).filter(r=>r.s);let a=0,t=0;for(const r of rows){if(r.m.ex)continue;a+=r.s.a;t+=r.s.t}return{rows,a,t,n:B.filter(b=>yn(S.ans[b.k])).length}}
async function drawShare(){
  const d=shareData(),W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  try{await document.fonts.ready}catch(e){}
  const serif="'Source Serif 4',Georgia,serif",sans="Inter,system-ui,sans-serif";
  x.fillStyle='#163c4d';x.fillRect(0,0,W,H);
  const g=x.createRadialGradient(W-80,80,10,W-80,80,520);g.addColorStop(0,'rgba(255,216,74,.22)');g.addColorStop(1,'rgba(255,216,74,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.fillStyle='#ffd84a';x.beginPath();x.roundRect(80,80,72,72,18);x.fill();
  x.strokeStyle='#163c4d';x.lineWidth=10;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(100,118);x.lineTo(112,130);x.lineTo(134,104);x.stroke();
  x.fillStyle='#fff';x.font=`800 44px ${serif}`;x.fillText('Where They Stand',172,132);
  x.fillStyle='#cfe0e8';x.font=`600 34px ${sans}`;x.fillText(S.st?`My members of Congress · ${ST[S.st]}${S.dist!==''&&S.dist!=null?' '+S.st+'-'+(S.dist==0?'AL':S.dist):''}`:'My members of Congress',80,250);
  x.fillStyle='#fff';x.font=`800 64px ${serif}`;x.fillText('voted the way I would',80,330);
  x.fillStyle='#ffd84a';x.font=`900 230px ${serif}`;const big=d.t?`${d.a}/${d.t}`:'—';x.fillText(big,74,560);
  x.fillStyle='#cfe0e8';x.font=`600 34px ${sans}`;x.fillText(d.t?`times, on ${d.n} real ${d.n==1?'vote':'votes'} I answered`:'Answer a few votes to see your score',80,620);
  let y=700;const colr={D:'#5b8def',R:'#ef5a5a',I:'#a78bfa'};
  for(const r of d.rows.slice(0,5)){const pct=r.s.a/r.s.t;
    x.fillStyle='#ffffff14';x.beginPath();x.roundRect(80,y,W-160,104,22);x.fill();
    x.fillStyle=colr[r.m.p]||'#ccc';x.beginPath();x.arc(132,y+52,24,0,7);x.fill();
    x.fillStyle='#fff';x.font=`800 20px ${sans}`;x.textAlign='center';x.fillText(ini(r.m.n),132,y+59);x.textAlign='left';
    x.font=`700 34px ${sans}`;let nm=r.m.n;while(x.measureText(nm).width>470&&nm.length>4)nm=nm.slice(0,-2);if(nm!=r.m.n)nm+='…';x.fillText(nm,176,y+48);
    x.fillStyle='#b7cad3';x.font=`500 24px ${sans}`;x.fillText(r.m.ex?'President':`${PN[r.m.p]} · ${r.m.c=='sen'?'Senator':'Representative'}`,176,y+82);
    x.fillStyle='#ffffff22';x.beginPath();x.roundRect(680,y+40,180,24,12);x.fill();x.fillStyle='#ffd84a';x.beginPath();x.roundRect(680,y+40,Math.max(12,180*pct),24,12);x.fill();
    x.fillStyle='#fff';x.font=`800 32px ${sans}`;x.textAlign='right';x.fillText(`${r.s.a}/${r.s.t}`,W-110,y+64);x.textAlign='left';
    y+=122}
  x.fillStyle='#ffd84a';x.fillRect(0,H-150,W,6);
  x.fillStyle='#fff';x.font=`800 38px ${sans}`;x.fillText('How do yours vote? Find out:',80,H-82);
  x.fillStyle='#ffe68a';x.font=`600 28px ${sans}`;x.fillText(SITE_URL,80,H-38);
  return c}
async function openShare(){
  const dlg=$('dlg'),c=await drawShare();const url=c.toDataURL('image/png');
  $('dlg-body').innerHTML=`<button class="x" aria-label="Close" id="dlg-x">×</button><h2 style="font-size:26px">Share your results</h2><p class="mute">Only your scores and members' names are on the image. Your answers aren't.</p><img src="${url}" alt="Your results card" style="width:100%;border-radius:14px;margin:10px 0"><div class="acts" style="flex-wrap:wrap"><button id="sh-share" class="btn">Share…</button><button id="sh-save" class="btn ghost">Save image</button><button id="sh-copy" class="btn ghost">Copy text</button></div><p class="small mute" id="sh-msg" role="status">Or press and hold the image to save it.</p>`;
  try{dlg.showModal()}catch(e){dlg.setAttribute('open','')}
  $('dlg-x').onclick=()=>dlg.close();
  const d=shareData(),txt=d.t?`My members of Congress voted the way I would ${d.a} of ${d.t} times on real votes. How do yours vote? ${'https://'+SITE_URL}`:`See how your members of Congress actually vote: https://${SITE_URL}`;
  const blob=await new Promise(r=>c.toBlob(r,'image/png')),file=new File([blob],'where-they-stand.png',{type:'image/png'});
  const canFile=navigator.canShare&&navigator.canShare({files:[file]});
  if(!navigator.share)$('sh-share').hidden=true;
  $('sh-share').onclick=async()=>{try{await navigator.share(canFile?{files:[file],text:txt}:{text:txt,url:'https://'+SITE_URL})}catch(e){$('sh-msg').textContent='Sharing was canceled or isn\u2019t available here. Save the image instead.'}};
  $('sh-copy').onclick=async()=>{try{await navigator.clipboard.writeText(txt);$('sh-msg').textContent='Copied.'}catch(e){$('sh-msg').textContent=txt}};
  $('sh-save').onclick=async()=>{let ok=false;try{const dl=window.claude&&window.claude.use?await window.claude.use('downloads'):null;if(dl){const buf=new Uint8Array(await blob.arrayBuffer());await dl.save({filename:'where-they-stand.png',data:new Blob([buf],{type:'image/png'})});ok=true}}catch(e){}
    if(!ok){try{const a=document.createElement('a');a.href=url;a.download='where-they-stand.png';document.body.appendChild(a);a.click();a.remove();ok=true}catch(e){}}
    $('sh-msg').textContent=ok?'Saving…':'Press and hold the image to save it.'};
}

// ---- languages ----
const LANGS=[['en','English'],['es','Español'],['zh-Hans','中文（简体）'],['zh-Hant','中文（繁體）'],['tl','Tagalog'],['vi','Tiếng Việt'],['ar','العربية'],['fr','Français'],['ko','한국어'],['ru','Русский'],['ht','Kreyòl ayisyen'],['pt','Português'],['hi','हिन्दी']];
const LNAME={es:'Spanish',"zh-Hans":'Simplified Chinese',"zh-Hant":'Traditional Chinese',tl:'Tagalog (Filipino)',vi:'Vietnamese',ar:'Modern Standard Arabic',fr:'French',ko:'Korean',ru:'Russian',ht:'Haitian Creole',pt:'Portuguese (as used in the U.S.)',hi:'Hindi'};
let DICT=null,MT={},TRQ=new Set(),TRBUSY=false,TROBS=null,TRT=null,SAMPLE=undefined,NAMESET=null,TRFAIL=0;
const trLoad=l=>{if(MT[l])return MT[l];try{MT[l]=JSON.parse(localStorage.getItem('wts-tr-'+l)||'{}')}catch(e){MT[l]={}}return MT[l]};
const trSave=l=>{try{localStorage.setItem('wts-tr-'+l,JSON.stringify(MT[l]))}catch(e){}};
function trSkip(k){if(!/[a-z]{2}/.test(k))return true;if(!NAMESET)NAMESET=new Set(M.map(m=>m.n).concat(EXEC.map(e=>e.n)));if(NAMESET.has(k))return true;if(/^[^a-z]*\((?:[DRI])-[A-Z]{2}\)$/.test(k))return true;return false}
function trNodes(root){const out=[];const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||p.closest('script,style,textarea,svg,[translate=no],.langbox'))return NodeFilter.FILTER_REJECT;return n.data.trim()?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});let n;while(n=w.nextNode())out.push(n);return out}
function applyLang(){
  const l=S.lang||'en';document.documentElement.lang=l=='en'?'en':l;document.documentElement.dir=l=='ar'?'rtl':'ltr';
  if(TROBS)TROBS.disconnect();
  const d=l=='en'?null:(DICT&&DICT[l])||{},mt=l=='en'?null:trLoad(l);
  for(const n of trNodes(document.body)){
    if(n.__t===undefined||n.data!==n.__t){n.__o=n.data}
    const o=n.__o,k=o.trim();let t=o;
    if(l!='en'){const v=d[k]||mt[k];if(v)t=o.replace(k,v);else if(!trSkip(k)&&!n.parentElement.closest('[hidden]'))TRQ.add(k)}
    if(n.data!==t)n.data=t;n.__t=t;
  }
  for(const el of document.querySelectorAll('input[placeholder]')){if(el.__p===undefined)el.__p=el.placeholder;const k=el.__p;el.placeholder=l=='en'?k:((d&&d[k])||(mt&&mt[k])||k)}
  if(TROBS)TROBS.observe(document.body,{subtree:true,childList:true,characterData:true});
  if(l!='en'&&TRQ.size)pumpTr();else trStatus();
}
function trStatus(msg){const el=$('trstat');if(!el)return;const l=S.lang||'en';
  if(l=='en'){el.hidden=true;return}
  if(msg){el.hidden=false;el.textContent=msg;return}
  if(SAMPLE===null&&TRQ.size&&!trStatus.shown){trStatus.shown=1;el.hidden=false;el.textContent='Menus are translated. Sign in to Claude to translate the rest.';setTimeout(()=>{el.hidden=true},7000);return}
  el.hidden=true}
async function getSample(){if(SAMPLE!==undefined)return SAMPLE;try{SAMPLE=window.claude&&window.claude.use?await window.claude.use('sample'):null}catch(e){SAMPLE=null}return SAMPLE}
async function pumpTr(){
  if(TRBUSY)return;const l=S.lang;if(!l||l=='en')return;
  const sp=await getSample();if(!sp||TRFAIL>2){trStatus();return}
  TRBUSY=true;
  try{while(TRQ.size&&S.lang==l){
    const mt=trLoad(l),batch=[];let chars=0;
    for(const k of TRQ){if(mt[k]){TRQ.delete(k);continue}batch.push(k);chars+=k.length;if(batch.length>=40||chars>5000)break}
    if(!batch.length)break;
    trStatus(`Translating into ${LANGS.find(x=>x[0]==l)[1]} with Claude… ${TRQ.size} left`);
    let res=null;
    try{res=await sp.json(`Translate each string in this JSON array from English into ${LNAME[l]}. The text is from a nonpartisan U.S. civic website that shows how members of Congress voted. Rules: keep people's names, bill numbers (like H.R. 1 or S.J.Res. 88), state codes (like TX-18), numbers, dates' digits and symbols (→ ↗ ★ · ×) as they are; keep leading or trailing punctuation and spaces; use neutral, plain, everyday wording; keep "Yes"/"No" as the ordinary words for yes and no. Return ONLY a JSON array of translated strings, the same length and order.\n\n${JSON.stringify(batch)}`,{modelTier:'default'})}
    catch(e){TRFAIL++;if(e&&e.code=='not_granted'){SAMPLE=null}break}
    if(Array.isArray(res)&&res.length==batch.length){batch.forEach((k,i)=>{if(typeof res[i]=='string'&&res[i].trim())mt[k]=res[i]});trSave(l)}else TRFAIL++;
    batch.forEach(k=>TRQ.delete(k));
    applyLangSoon(0);
  }}finally{TRBUSY=false}
  trStatus();
}
function applyLangSoon(ms){clearTimeout(TRT);TRT=setTimeout(applyLang,ms??200)}
async function initLang(){
  const sel=$('lang');sel.innerHTML=LANGS.map(([k,n])=>`<option value="${k}">${n}</option>`).join('');sel.value=S.lang||'en';
  sel.onchange=async()=>{S.lang=sel.value;save();TRFAIL=0;trStatus.shown=0;TRQ.clear();await ensureDict();applyLang()};
  $('trstat').onclick=()=>{$('trstat').hidden=true};
  TROBS=new MutationObserver(()=>{if((S.lang||'en')!='en')applyLangSoon()});
  if((S.lang||'en')!='en'){await ensureDict();applyLang()}
}
async function ensureDict(){if(DICT)return;try{DICT=await (await fetch('i18n.json')).json()}catch(e){DICT={}}}

// ---- corrections: report an error + public log ----
let CFG={repo:'',email:''},CORR=[];
fetch('config.json',{cache:'no-cache'}).then(r=>r.ok?r.json():{}).then(c=>{CFG=Object.assign(CFG,c||{});document.body.classList.toggle('proto',CFG.community===false||!CFG.supabaseUrl)}).catch(()=>{});
fetch('corrections.json').then(r=>r.ok?r.json():[]).then(c=>{CORR=Array.isArray(c)?c:[];if(!$('v-method').hidden)renderCorr()}).catch(()=>{});
const KINDS=[['vote','A member\u2019s vote is recorded wrong'],['summary','A summary is unclear, wrong or slanted'],['contact','Contact info or a link is wrong'],['map','A district, ZIP or map is wrong'],['other','Something else']];
function openReport(ctx){ctx=ctx||{};const dlg=$('dlg');
  const about=[ctx.vote?`Vote: ${ctx.vote}`:'',ctx.member?`Member: ${ctx.member}`:''].filter(Boolean).join(' · ');
  $('dlg-body').innerHTML=`<button class="x" aria-label="Close" id="dlg-x">×</button><h2 style="font-size:26px">Report an error</h2><p class="mute">Thank you. Every report is read, and confirmed fixes are listed publicly on How it works.</p>${about?`<p class="note">${esc(about)}</p>`:''}
  <form id="rep-f" class="repf"><label>What's wrong?<select id="rep-k">${KINDS.map(([k,l])=>`<option value="${k}" ${ctx.kind==k?'selected':''}>${l}</option>`).join('')}</select></label>
  <label>Details<textarea id="rep-d" rows="5" required placeholder="What you saw, and what it should be. A link to the official record helps a lot."></textarea></label>
  <label>Source link (optional)<input id="rep-s" type="url" placeholder="https://clerk.house.gov/… or senate.gov"></label>
  <div class="acts" style="flex-wrap:wrap">${CFG.repo?'<button class="btn" type="submit" data-via="gh">Send on GitHub ↗</button>':''}${CFG.email?`<button class="btn${CFG.repo?' ghost':''}" type="submit" data-via="mail">Send by email</button>`:''}<button class="btn ghost" type="button" id="rep-copy">Copy report</button></div>
  <p class="small mute" id="rep-msg" role="status">${CFG.repo||CFG.email?'Nothing is sent until you press send. Don\u2019t include personal information you don\u2019t want public.':'Copy the report and send it to the site\u2019s owner.'}</p></form>`;
  try{dlg.showModal()}catch(e){dlg.setAttribute('open','')}
  $('dlg-x').onclick=()=>dlg.close();
  const body=()=>{const k=KINDS.find(x=>x[0]==$('rep-k').value)[1];return `**Type:** ${k}\n${about?`**About:** ${about}\n`:''}**Page:** ${location.hash||'#reps'}\n\n${$('rep-d').value.trim()}\n\n${$('rep-s').value.trim()?'**Source:** '+$('rep-s').value.trim():''}`};
  const title=()=>`Correction: ${ctx.vote||ctx.member||KINDS.find(x=>x[0]==$('rep-k').value)[1]}`.slice(0,120);
  let via='gh';$('rep-f').querySelectorAll('[data-via]').forEach(b=>b.onclick=()=>{via=b.dataset.via});
  $('rep-f').onsubmit=e=>{e.preventDefault();if(!$('rep-d').value.trim())return;
    const u=via=='gh'&&CFG.repo?`https://github.com/${CFG.repo}/issues/new?labels=correction&title=${encodeURIComponent(title())}&body=${encodeURIComponent(body())}`:`mailto:${CFG.email}?subject=${encodeURIComponent(title())}&body=${encodeURIComponent(body().replace(/\*\*/g,''))}`;
    window.open(u,'_blank','noopener');$('rep-msg').textContent='Opened in a new tab. Finish sending it there.'};
  $('rep-copy').onclick=async()=>{const t=title()+'\n\n'+body();try{await navigator.clipboard.writeText(t);$('rep-msg').textContent='Copied.'}catch(e){$('rep-msg').textContent=t}};
}
function renderCorr(){const el=$('corr');if(!el)return;
  el.innerHTML=CORR.length?`<ul class="corr">${CORR.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(c=>`<li><span class="kv">${esc(c.date)} · ${esc(c.type=='check'?'Check':'Correction')}</span><p><strong>${esc(c.what)}</strong></p>${c.fix?`<p class="small">${esc(c.fix)}</p>`:''}${c.src&&/^https:\/\//.test(c.src)?`<a class="small" href="${esc(c.src)}">Source</a>`:''}</li>`).join('')}</ul>`:'<p class="mute">No corrections yet.</p>'}

function renderChanges(){
  const t=today(),sworn=t>=SWEAR;
  const nw=M.filter(isNew),cnt=c=>M.filter(m=>m.c==c);
  const pc=xs=>['D','R','I'].map(p=>[p,xs.filter(m=>m.p==p).length]).filter(([,n])=>n).map(([p,n])=>`${n} ${PN[p]}${n>1?'s':''}`).join(', ');
  const votingReps=cnt('rep').filter(m=>!TERR.includes(m.s));
  let h=swapHtml()+`<div class="kpis"><div><b>${sworn?'In session':'Jan 3, 2027'}</b><span>${sworn?'120th Congress':'120th Congress is sworn in'}</span></div><div><b>${esc(ROS.updated)}</b><span>Roster last updated</span></div><div><b>${nw.length}</b><span>Sworn in since Jan 3, 2027</span></div><div><b>${(ROS.left||[]).length}</b><span>Departures recorded</span></div></div>`;
  h+=`<h2>Who serves today</h2><p><strong>Senate:</strong> ${pc(cnt('sen'))}. <strong>House:</strong> ${pc(votingReps)} (voting members), plus ${cnt('rep').length-votingReps.length} non-voting delegates.</p>`;
  if(!sworn||!nw.length)h+=`<p class="note">${sworn?'The 120th Congress has convened, but this roster hasn\'t picked up the new members yet. It refreshes as soon as the public roster does, usually within a few days.':'Democrats won majorities in both chambers in November 2026. Until noon Eastern on January 3, 2027, the members shown are those serving in the outgoing 119th Congress. The roster refreshes after the swearing-in.'}</p>`;
  if(nw.length)h+=`<h2>New members (${nw.length})</h2><p class="mute">No reviewed votes yet. Their records start with their first roll call.</p><div class="grid">${nw.map(card).join('')}</div>`;
  if((ROS.left||[]).length)h+=`<h2>Left Congress since tracking began</h2><ul>${ROS.left.map(x=>`<li>${esc(x.n)} (${esc(x.p)}-${esc(x.s)}), ${x.c=='sen'?'Senate':'House'}</li>`).join('')}</ul>`;
  h+=`<h2>How tracking works</h2><ol><li>The roster comes from the public-domain <a href="https://github.com/unitedstates/congress-legislators">congress-legislators</a> project, which follows official sources. It's refreshed every week, and right after January 3.</li><li>Each refresh records who joined and who left, and marks new members.</li><li>New roll-call votes are added only after review: plain-language summary, both sides' case, and the full vote list checked against the House Clerk or Senate records.</li></ol>`;
  $('chg').innerHTML=h;initSwap();
}

function renderBalance(){
  const el=$('balance');if(!el)return;const tot=B.length;
  const tc={};B.forEach(b=>tc[b.topic]=(tc[b.topic]||0)+1);
  let dv=0,rv=0,dn=0,rn=0;
  for(const b of B){let d=0,r=0;for(const m of M){if(!b.votes[m.c]||!broke(m,b.k))continue;if(partyNow(m)=='R')r++;else d++}if(d)dv++;if(r)rv++;dn+=d;rn+=r}
  const cap=Math.ceil(tot*0.2);
  const bar=(n,max,c)=>`<span class="bbar"><i style="width:${Math.round(100*n/Math.max(1,max))}%;background:${c}"></i></span>`;
  const mx=Math.max(...Object.values(tc));
  el.innerHTML=`<div class="kpis"><div><b>${dv} of ${tot}</b><span>votes where at least one Democrat or independent broke with their party</span></div><div><b>${rv} of ${tot}</b><span>votes where at least one Republican broke with their party</span></div><div><b>${dn} · ${rn}</b><span>individual breaks by Democrats/independents · by Republicans (members serving today)</span></div><div><b>${B.filter(b=>b.votes.sen).length} · ${B.filter(b=>b.votes.rep).length}</b><span>Senate votes · House votes</span></div></div>
  <table class="rtab" style="margin-top:14px"><thead><tr><th>Topic</th><th>Votes</th><th style="width:45%"></th></tr></thead><tbody>${Object.entries(tc).sort((a,b)=>b[1]-a[1]).map(([t,n])=>`<tr><td>${esc(t)}</td><td>${n}${n>cap?' <span class="flag">Over the limit</span>':''}</td><td>${bar(n,mx,TC[t]||'var(--slate)')}</td></tr>`).join('')}</tbody></table>
  <p class="note">${rv>dv*1.3?`<strong>Where we fall short:</strong> Republican breaks show up in more of these votes than Democratic ones. That's partly because Republicans held Congress and the White House in 2025–26, so most close votes were on their agenda and Democrats mostly voted together against it. It's also partly down to which votes have been reviewed so far. We're adding votes where Democrats split, plus more House votes, to even this out.`:`Breaks by each party are roughly even right now.`}${Object.values(tc).some(n=>n>cap)?' Topics marked "Over the limit" will be balanced as more votes are added.':''}</p>`;
}
function renderMethod(){
  renderBalance();renderCorr();renderProposals();acctRender();
  $('bills').innerHTML=B.map(b=>`<div class="vote" style="margin-bottom:10px"><span class="kv">${esc(b.date)} · ${esc(b.topic)} · ${esc(Object.keys(b.votes).map(c=>c=='sen'?'Senate':'House').join(' + '))}</span><h3>${esc(b.name)} (${esc(b.num)})</h3><p>${esc(b.plain)}</p><p class="small mute">${esc(b.result)}</p></div>`).join('');
  $('nb').textContent=`${B.length} bills so far: ${B.filter(b=>b.votes.sen).length} Senate votes and ${B.filter(b=>b.votes.rep).length} House votes.`;
  $('srcs').innerHTML=B.flatMap(b=>b.src).map(s=>`<li><a href="${esc(s[1])}">${esc(s[0])}</a></li>`).join('')+'<li><a href="https://github.com/unitedstates/congress-legislators">congress-legislators roster (public domain)</a></li>';
  const head=['name','party','chamber','state','district','in_chamber_since',...B.map(b=>b.k+'_'+b.num.replace(/[^A-Za-z0-9]/g,'')),'phone','website'];
  const rows=[head].concat(M.map(m=>[m.n,m.p,m.c,m.s,m.dist??'',m.since,...B.map(b=>voteOf(m,b.k)),m.ph||'',m.url||'']));
  $('csv').value=rows.map(r=>r.map(x=>/[",\n]/.test(String(x))?'"'+String(x).replace(/"/g,'""')+'"':x).join(',')).join('\n');
  $('ros-date').textContent=ROS.updated;
}

function show(){
  let v=(location.hash||'#reps').slice(1);
  const dm=/^m\/([A-Z]\d{6}|potus|nyc)$/.exec(v),dv=/^v\/([A-Z]{2})$/.exec(v);
  if(!dm&&!dv){const d=$('dlg');if(d&&d.open&&d.dataset.link)d.close()}
  if(dm){const m=M.find(x=>x.id==dm[1]);v='reps';if(m&&!S.st){S.st=m.s;if(m.c=='rep')S.dist=String(m.dist);save()}setTimeout(()=>profile(dm[1]),50)}
  if(dv&&B.find(b=>b.k==dv[1])){const b=B.find(x=>x.k==dv[1]);S.mv=b.k;S.ch=b.votes[S.ch]?S.ch:Object.keys(b.votes)[0];v='map'}
  const ok=['reps','match','map','changes','rights','method','privacy'].includes(v)?v:'reps';
  document.querySelectorAll('[data-view]').forEach(s=>s.hidden=s.dataset.view!=ok);
  document.querySelectorAll('nav.views a').forEach(a=>a.getAttribute('href')=='#'+ok?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  if(ok=='map')renderMap();if(ok=='match')renderRes();if(ok=='reps'){renderReps();renderUS()}if(ok=='changes')renderChanges();if(ok=='area')renderArea();
  scrollTo(0,0);
}


let GEO=null,CITIES=[];
const SMALL=['VT','NH','MA','RI','CT','NJ','DE','MD','DC','PR','GU','VI','AS','MP'];
const REDRAWN=['AL','CA','FL','LA','MO','NC','OH','TN','TX','UT'];
// nudges so state codes sit on land, in map units
const NUDGE={MI:[22,34],FL:[28,8],LA:[-12,-4],KY:[8,4],VA:[10,6],ID:[-6,26],OK:[16,-2],MN:[-6,10],CA:[-14,10],NY:[8,6],WV:[-3,4],TX:[6,8],NV:[-2,-6],HI:[18,8],AK:[-4,6],ME:[-2,6],SC:[4,2],NC:[10,4],TN:[6,0],MA:[0,0],WA:[6,4]};
const ord=n=>{const s=['th','st','nd','rd'],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0])};
let ZPIN=null;
function lean(st,mode){
  const xs=M.filter(m=>m.s==st&&(mode=='all'||m.c==mode));
  if(!xs.length)return null;
  const d=xs.filter(m=>m.p=='D').length,r=xs.filter(m=>m.p=='R').length,i=xs.length-d-r;
  return{v:(d-r)/xs.length,d,r,i,n:xs.length};
}
function youScore(st){
  const xs=M.filter(m=>m.s==st).map(matchScore).filter(Boolean);
  if(!xs.length)return null;
  const a=xs.reduce((s,x)=>s+x.a,0),t=xs.reduce((s,x)=>s+x.t,0);return{v:a/t,a,t};
}
const leanVar=v=>v===null?'--na':v<=-0.6?'--l0':v<-0.2?'--l1':v<=0.2?'--l2':v<0.6?'--l3':'--l4';
const youVar=v=>v===null?'--na':v<0.34?'--m0':v<0.67?'--m1':'--m2';
function stateInfo(st,mode){
  if(mode=='you'){const y=youScore(st);return{c:youVar(y&&y.v),t:y?`${ST[st]}: voted your way on ${Math.round(100*y.v)}% of your answers`:`${ST[st]}: answer the quiz to compare`}}
  const l=lean(st,mode);
  if(!l)return{c:'--na',t:`${ST[st]}: no ${mode=='sen'?'senators':'voting members'}`};
  const parts=[l.d&&`${l.d} D`,l.r&&`${l.r} R`,l.i&&`${l.i} I`].filter(Boolean).join(' · ');
  return{c:leanVar(l.v),t:`${ST[st]} · ${parts}`};
}
// Greedy label placement: keeps labels from overlapping each other.
function placer(){const boxes=[];return{fits(b){for(const o of boxes)if(b.x<o.x+o.w&&b.x+b.w>o.x&&b.y<o.y+o.h&&b.y+b.h>o.y)return false;return true},add(b){boxes.push(b)}}}
const starPath=(x,y,r)=>{let d='';for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2,rr=i%2?r*.45:r;d+=(i?'L':'M')+(x+rr*Math.cos(a)).toFixed(2)+','+(y+rr*Math.sin(a)).toFixed(2)}return d+'Z'};
function cityLayer(list,vb,px,limit,pl){
  // list: [name,x,y,pop,isCapital]; vb: viewBox [x,y,w,h]; px: screen pixels per map unit
  const fs=11.5/px,out=[];let n=0;
  for(const [nm,x,y,,cap] of list){
    if(x<vb[0]||x>vb[0]+vb[2]||y<vb[1]||y>vb[1]+vb[3])continue;
    if(n>=limit)break;
    const w=(nm.length*6.4+10)/px,h=15/px,right=x+w<vb[0]+vb[2];
    const lb={x:right?x+5/px:x-w-5/px,y:y-h/2,w,h},dot={x:x-4/px,y:y-4/px,w:8/px,h:8/px};
    if(!pl.fits(lb)||!pl.fits(dot))continue;
    pl.add(lb);pl.add(dot);n++;
    const mk=cap?`<path class="star" d="${starPath(x,y,6/px)}" stroke-width="${1/px}"/>`:`<circle class="city" cx="${x}" cy="${y}" r="${2.8/px}" stroke-width="${1.2/px}"/>`;
    out.push(`<g class="town">${mk}<text x="${right?x+6/px:x-6/px}" y="${y+4/px}" text-anchor="${right?'start':'end'}" style="font-size:${fs}px;stroke-width:${3/px}px;font-weight:${cap?700:500}">${esc(nm)}</text></g>`);
  }
  return out.join('');
}
const pinSvg=(x,y,px,label)=>`<g class="pin" aria-hidden="true"><circle class="pulse" cx="${x}" cy="${y}" r="${16/px}"/><path d="M${x},${y}l${-7/px},${-12/px}a${8.5/px},${8.5/px} 0 1 1 ${14/px},0z" fill="var(--ink)" stroke="var(--hi)" stroke-width="${2/px}"/><circle cx="${x}" cy="${y-17/px}" r="${3.4/px}" fill="var(--hi)"/>${label?`<text x="${x}" y="${y-30/px}" text-anchor="middle" style="font-size:${12/px}px;font-weight:800;stroke-width:${3.5/px}px">${esc(label)}</text>`:''}</g>`;

function renderUS(){
  renderDistricts();
  if(!GEO)return;
  const mode=S.lm||'all',svg=$('us');
  const answered=Object.values(S.ans).some(a=>a=='Y'||a=='N');
  let h=Object.entries(GEO.s).map(([st,d])=>{const i=stateInfo(st,mode);return `<path d="${d}" style="fill:var(${i.c})" data-st="${st}" tabindex="0" role="button" aria-label="${esc(i.t)}" data-tip="${esc(i.t)}" class="${S.st==st?'sel':''}"></path>`}).join('');
  svg.innerHTML=h;
  const px=(svg.clientWidth||975)/975,pl=placer();
  let labs='';
  // state codes first
  for(const el of svg.querySelectorAll('path[data-st]')){const st=el.dataset.st,b=el.getBBox();if(b.width*px<24||b.height*px<16)continue;const [dx,dy]=NUDGE[st]||[0,0];const x=b.x+b.width/2+dx,y=b.y+b.height/2+dy;const fs=12/px;pl.add({x:x-fs,y:y-fs*.8,w:fs*2,h:fs*1.1});labs+=`<text class="stc" x="${x}" y="${y+fs*.35}" text-anchor="middle" style="font-size:${fs}px">${st}</text>`}
  const limit=px<.45?10:px<.75?24:44;
  labs+=cityLayer(CITIES.map(c=>[c[0],c[2],c[3],c[4],c[5]]),[0,0,975,610],px,limit,pl);
  if(ZPIN&&ZPIN.nx!=null)labs+=pinSvg(ZPIN.nx,ZPIN.ny,px,'');
  svg.insertAdjacentHTML('beforeend',`<g class="lab">${labs}</g>`);
  $('smalls').innerHTML=SMALL.map(st=>{const i=stateInfo(st,mode);return `<button data-st="${st}" aria-pressed="${S.st==st}" aria-label="${esc(i.t)}" title="${esc(i.t)}" style="background:var(${i.c})">${st}</button>`}).join('');
  document.querySelectorAll('[data-lm]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lm==mode));
  const cityKey='<span><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="3" fill="currentColor"/></svg>City</span><span><svg width="14" height="14" viewBox="-7 -7 14 14" aria-hidden="true"><path d="'+starPath(0,0,6)+'" fill="var(--hi)" stroke="currentColor"/></svg>State capital</span>';
  if(mode=='you'&&!answered)$('lkey').innerHTML='<span>Answer the <a href="#match">quiz</a> first to color states by how often their members vote your way.</span>';
  else if(mode=='you')$('lkey').innerHTML=[['--m2','Your way 67%+'],['--m1','34–66%'],['--m0','Under 34%']].map(([c,l])=>`<span><i style="background:var(${c})"></i>${l}</span>`).join('')+cityKey;
  else $('lkey').innerHTML=[['--l4','Mostly D'],['--l3','Leans D'],['--l2','Split'],['--l1','Leans R'],['--l0','Mostly R']].map(([c,l])=>`<span><i style="background:var(${c})"></i>${l}</span>`).join('')+cityKey;
}
function tips(svgId,tipId){
  const svg=$(svgId),tip=$(tipId);
  svg.addEventListener('pointermove',e=>{const t=e.target.closest('[data-tip]');if(!t||e.pointerType=='touch'){tip.classList.remove('on');return}const r=svg.parentNode.getBoundingClientRect();tip.textContent=t.dataset.tip;tip.style.left=(e.clientX-r.left)+'px';tip.style.top=(e.clientY-r.top)+'px';tip.classList.add('on')});
  svg.addEventListener('pointerleave',()=>tip.classList.remove('on'));
}

const DGEO={};
async function drawDMap(st,reps){
  const w=$('dmapw');
  if(!reps.length){w.hidden=true;return}
  const after=today()>=SWEAR;
  let g=DGEO[st];
  if(!g){try{g=DGEO[st]=await (await fetch('districts/'+st+'.json')).json()}catch(e){w.hidden=true;return}}
  if(S.st!=st)return;
  const pend=after&&g.congress=='119'&&REDRAWN.includes(st);
  if(pend)$('dnote').innerHTML+=` ${esc(ST[st])} uses new district lines starting Jan 3, 2027. The map shows the state until the Census Bureau publishes them; use the tiles or house.gov to find your district.`;
  w.hidden=false;
  const zd=ZPIN&&ZPIN.st==st?ZPIN.ds.map(String):[];
  const fill=r=>!r?'--na':r.p=='D'?(String(S.dist)===String(r.dist)?'--l4':'--l3'):r.p=='R'?(String(S.dist)===String(r.dist)?'--l0':'--l1'):'--I';
  const svg=$('dmap');
  svg.innerHTML=pend?`<path class="d st" d="${Object.values(g.d).join('')}" style="fill:var(--l2)"></path>`:Object.entries(g.d).map(([d,path])=>{const r=reps.length==1?reps[0]:reps.find(x=>String(x.dist)===d);const lab=`${st}-${d}`+' · '+(r?r.n+' ('+r.p+')':'vacant');return `<path class="d${String(S.dist)===d?' on':''}" d="${path}" data-dist="${r?d:''}" data-dn="${d}" tabindex="0" role="button" aria-label="${esc(lab)}" data-tip="${esc(lab)}" style="fill:var(${fill(r)})"></path>`}).join('')+(g.b&&S.tb!==false?`<path class="tb" d="${g.b}"></path>`:'')+(pend?'':`<path class="dl2" d="${Object.values(g.d).join('')}"></path><path class="dl" d="${Object.values(g.d).join('')}"></path>`);
  let vb=[0,0,g.w,g.h];
  const sel=S.dist!==''&&svg.querySelector(`path[data-dn="${CSS.escape(String(S.dist))}"]`);
  if(sel){const b=sel.getBBox(),pad=Math.max(b.width,b.height)*0.6+10,cx=b.x+b.width/2,cy=b.y+b.height/2;let vw=Math.max(b.width+pad*2,60),vh=Math.max(b.height+pad*2,60);const ar=g.w/g.h;if(vw/vh<ar)vw=vh*ar;else vh=vw/ar;vb=[cx-vw/2,cy-vh/2,vw,vh]}
  if(!sel&&zd.length&&!ZPIN.nozoom&&g.proj&&ZPIN.lat!=null){let bx=null;for(const d of zd){const el=svg.querySelector(`path[data-dn="${CSS.escape(d)}"]`);if(!el)continue;const b=el.getBBox();bx=bx?{x0:Math.min(bx.x0,b.x),y0:Math.min(bx.y0,b.y),x1:Math.max(bx.x1,b.x+b.width),y1:Math.max(bx.y1,b.y+b.height)}:{x0:b.x,y0:b.y,x1:b.x+b.width,y1:b.y+b.height}}
    if(bx&&(bx.x1-bx.x0)<g.w*.7){const cx=(bx.x0+bx.x1)/2,cy=(bx.y0+bx.y1)/2,ar=g.w/g.h;let vw=Math.max((bx.x1-bx.x0)*1.5,g.w*.14),vh=Math.max((bx.y1-bx.y0)*1.5,g.h*.14);if(vw/vh<ar)vw=vh*ar;else vh=vw/ar;vb=[cx-vw/2,cy-vh/2,vw,vh]}}
  DCUR={st,g,zd,pend,home:[0,0,g.w,g.h]};
  dSetVB(vb);
}
let DCUR=null,DLT=null;
function dSetVB(vb,live){
  const svg=$('dmap'),c=DCUR;if(!c)return;const g=c.g;
  const minW=g.w/8;let [x,y,w,h]=vb;if(w<minW){const f=minW/w;w*=f;h*=f;x=vb[0]+(vb[2]-w)/2;y=vb[1]+(vb[3]-h)/2}
  if(w>g.w*1.05){w=g.w;h=g.h;x=0;y=0}
  x=Math.min(Math.max(x,-w*.3),g.w-w*.7);y=Math.min(Math.max(y,-h*.3),g.h-h*.7);
  c.vb=[x,y,w,h];svg.setAttribute('viewBox',c.vb.join(' '));$('dzoom').hidden=w>=g.w*.98;
  $('dz-out').disabled=w>=g.w*.98;
  if(live){clearTimeout(DLT);DLT=setTimeout(()=>dLabels(),140);return}
  dLabels();
}
function dLabels(){
  const svg=$('dmap'),c=DCUR;if(!c)return;const {st,g,zd,pend}=c,vb=c.vb;
  svg.querySelector('g.lab')?.remove();
  const px=(svg.clientWidth||600)/vb[2],pl=placer();
  let labs='';
  if(!pend)for(const el of svg.querySelectorAll('path.d')){if(Object.keys(g.d).length<2)break;const b=el.getBBox();if(b.width*px<26||b.height*px<20)continue;const x=b.x+b.width/2,y=b.y+b.height/2,fs=14/px;pl.add({x:x-fs*.9,y:y-fs*.8,w:fs*1.8,h:fs*1.1});labs+=`<text class="dn" x="${x}" y="${y+fs*.35}" text-anchor="middle" style="font-size:${fs}px;stroke-width:${3.5/px}px">${esc(el.dataset.dn)}</text>`}
  const zf=Math.max(1,g.w/vb[2]);labs+=cityLayer(g.t||[],vb,px,Math.round(((svg.clientWidth||600)<500?9:18)*Math.min(2.5,Math.sqrt(zf))),pl);
  if(zd.length&&g.proj&&ZPIN.lat!=null){const [,k,x0,y0,sc]=g.proj;let lo=ZPIN.lon;if(st=='AK'&&lo>0)lo-=360;labs+=pinSvg((lo*k-x0)*sc,(-ZPIN.lat-y0)*sc,px,'')}
  svg.insertAdjacentHTML('beforeend',`<g class="lab">${labs}</g>`);
  const after=today()>=SWEAR;
  $('dcap').textContent=(pend?`${ST[st]}: new district lines take effect Jan 3, 2027.`:Object.keys(g.d).length<2?`${ST[st]} is one district: everyone here shares the same House member.`:REDRAWN.includes(st)&&!after?`Lines for today's members (119th Congress). ${ST[st]} switches to new lines on Jan 3, 2027.`:`District lines for the ${after?'districts in use':'119th Congress'}.`)+' Boundaries and places: U.S. Census Bureau.';
  const tk=$('tbkey');if(tk)tk.innerHTML=g.b?`<span><i class="dk"></i> District lines</span> <label class="tbt"><input type="checkbox" id="tb-on" ${S.tb!==false?'checked':''}><i></i> ${g.bk=='towns'?'Town':'City and town'} borders</label>`:'';
  const cb=$('tb-on');if(cb)cb.onchange=()=>{S.tb=cb.checked;save();renderDistricts()};
}
function renderDistricts(){
  const st=S.st,pn=$('dpanel');
  const reps=st?M.filter(m=>m.c=='rep'&&m.s==st).sort((a,b)=>a.dist-b.dist):[];
  if(!reps.length){pn.hidden=true;return}
  pn.hidden=false;
  const one=reps.length==1,zd=ZPIN&&ZPIN.st==st?ZPIN.ds.map(String):[];
  $('dtitle').textContent=one?(TERR.includes(st)?`${ST[st]} has one non-voting delegate in the House`:`${ST[st]} has one House seat`):`${ST[st]}: ${reps.length} House districts`;
  $('dnote').innerHTML=one?'':'Tap your district on the map or pick a tile. Exact address? <a href="https://www.house.gov/representatives/find-your-representative">Check it on house.gov ↗</a>';
  const cnt=p=>reps.filter(r=>r.p==p).length;
  const tile=r=>`<button data-dist="${r.dist}" class="${zd.includes(String(r.dist))?'zip':''}" aria-pressed="${String(S.dist)===String(r.dist)}" style="--pc:var(--${r.p})" aria-label="${esc((r.dist==0?'At large':'District '+r.dist)+': '+r.n+', '+PN[r.p])}" title="${esc(r.n)}"><b>${r.dist==0?(TERR.includes(st)?'Delegate':'At large'):esc(st+'-'+r.dist)}</b><span>${esc(r.l)}</span></button>`;
  const mx=Math.max(...reps.map(r=>r.dist||0)),slots=[];
  for(let d=1;d<=mx;d++){const r=reps.find(x=>x.dist==d);slots.push(r?tile(r):`<button disabled aria-label="District ${d}: vacant" style="--pc:var(--rule);cursor:default"><b>${esc(st+'-'+d)}</b><span>Vacant</span></button>`)}
  const vac=slots.filter(x=>x.includes('Vacant')).length;
  if(vac)$('dnote').innerHTML+=` ${vac} seat${vac>1?'s are':' is'} vacant right now.`;
  $('dgrid').innerHTML=(one?'':`<button class="all" data-dist="" aria-pressed="${S.dist===''}" style="--pc:var(--rule)"><b>All</b><span>${['D','R','I'].filter(cnt).map(p=>cnt(p)+' '+p).join(' · ')}</span></button>`)+(mx?slots.join(''):reps.map(tile).join(''));
  const cur=S.dist!==''&&reps.find(r=>String(r.dist)===String(S.dist)),ds=$('dsel');
  ds.hidden=!cur||one;
  if(cur&&!one)ds.innerHTML=`<strong>${esc(st+'-'+cur.dist)}: ${esc(cur.n)} (${esc(cur.p)})</strong><button class="btn ghost" style="min-height:40px" data-open="${esc(cur.id)}">Full record</button><a href="#reps" id="jump">See your senators and this member ↓</a>`;
  drawDMap(st,reps);
}
const smooth=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';
function pickState(st,dist='',keepZip=false){
  if(!keepZip&&ZPIN&&ZPIN.st!=st){ZPIN=null;S.zip='';$('zipmsg').innerHTML=''}
  S.st=st;S.dist=dist;save();$('st').value=st;renderUS();renderReps();
  const many=M.filter(m=>m.c=='rep'&&m.s==st).length>1;
  (many&&dist===''?$('dpanel'):$('reps-out')).scrollIntoView({behavior:smooth(),block:'start'});
}

// ZIP lookup: Census ZIP Code Tabulation Areas linked to 119th Congress districts.
const ZC={};
async function lookupZip(z,quiet){
  const msg=h=>{$('zipmsg').innerHTML=h};
  z=(z||'').trim();
  if(!/^\d{5}$/.test(z)){msg('Enter a 5-digit ZIP code.');return}
  let tab=ZC[z[0]];
  if(!tab){msg('Looking it up…');try{tab=ZC[z[0]]=await (await fetch('zips/'+z[0]+'.json')).json()}catch(e){msg('The lookup didn\'t load. Try again, or use the house.gov link below.');return}}
  const e=tab[z];
  if(!e){msg(`We couldn't find ZIP ${esc(z)}. P.O. box and business-only ZIPs have no area on Census maps. Choose your state instead, or use house.gov.`);return}
  const [lat,lon,nx,ny,parts]=e;
  const ps=parts.split(';').map(p=>{const [s,c,sh]=p.split(',');return{s,c:+c,sh:+sh}});
  const st=ps[0].s,inSt=ps.filter(p=>p.s==st),other=[...new Set(ps.filter(p=>p.s!=st).map(p=>p.s))];
  ZPIN={z,lat,lon,nx,ny,st,ds:inSt.map(p=>p.c)};S.zip=z;
  const lines=today()>=SWEAR&&REDRAWN.includes(st);
  const reps=M.filter(m=>m.c=='rep'&&m.s==st),single=reps.length<=1;
  let h=`<strong>ZIP ${esc(z)} is in ${esc(ST[st])}.</strong> `;
  let dist='';
  if(lines)h+=`<span class="dchg-i">⚠</span> ${esc(ST[st])} has new House districts as of Jan 3, 2027, so this ZIP can't tell your district yet. Your senators are below, with all of ${esc(ST[st])}'s House members. <a href="https://www.house.gov/representatives/find-your-representative">Find your district by address on house.gov ↗</a>`;
  else if(single)h+='';
  else if(inSt.length==1){dist=String(inSt[0].c);h+=`It's in the ${ord(inSt[0].c)} Congressional District.`}
  else h+=`It's split between ${inSt.length} districts. Pick yours, or check your street address on house.gov:<div class="pickd">${inSt.map(p=>{const r=reps.find(x=>x.dist==p.c);return `<button type="button" data-dist="${p.c}" style="--pc:var(--${r?r.p:'I'})">${esc(st)}-${p.c}${r?' · '+esc(r.l):''} <span style="font-weight:500">(${p.sh}% of area)</span></button>`}).join('')}</div>`;
  if(!lines&&REDRAWN.includes(st)&&!single)h+=` <span class="small"><span class="dchg-i">⚠</span> ${esc(ST[st])} switches to new district lines on Jan 3, 2027, so your district and House member may change.</span>`;
  if(other.length)h+=` <span class="small">Part of this ZIP crosses into ${other.map(s=>esc(ST[s])).join(', ')}.</span>`;
  msg(h);
  if(quiet){S.st=st;S.dist=S.dist||dist;$('st').value=st;return}
  pickState(st,lines?'':dist,true);
}

function boot(){
  $('st').innerHTML='<option value="">Choose…</option>'+Object.entries(ST).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
  $('st').value=S.st;
  $('st').onchange=e=>{if(ZPIN&&ZPIN.st!=e.target.value){ZPIN=null;S.zip='';$('zipmsg').innerHTML=''}S.st=e.target.value;S.dist='';save();renderReps();renderUS()};
  $('zipform').addEventListener('submit',e=>{e.preventDefault();lookupZip($('zip').value)});
  $('zip').addEventListener('input',e=>{const v=e.target.value.replace(/\D/g,'').slice(0,5);if(v!==e.target.value)e.target.value=v;if(v.length==5)lookupZip(v)});
  tips('us','tip');tips('dmap','dtip');
  {let rw=0,rt;new ResizeObserver(()=>{const w=$('us').clientWidth;if(Math.abs(w-rw)<20)return;rw=w;clearTimeout(rt);rt=setTimeout(()=>{if(!$('v-reps').hidden)renderUS()},120)}).observe($('us'))}
  const vr=M.filter(m=>m.c=='rep'&&!TERR.includes(m.s)).length;
  $('stats').innerHTML=[[M.filter(m=>m.c=='sen').length,'senators'],[vr,'voting House members'],[B.length,'featured votes'],['<span id="rcn">1,742</span>','roll calls on record'],['33,791','ZIP areas mapped']].map(([n,l])=>`<div><b>${n}</b><span>${l}</span></div>`).join('');
  if(S.zip){$('zip').value=S.zip;lookupZip(S.zip,true).then(()=>{renderUS();renderReps()})}
  document.addEventListener('click',e=>{if(e.target.id=='jump'){e.preventDefault();$('reps-out').scrollIntoView({block:'start'})}});
  {const svg=$('dmap'),pts=new Map();let st0=null,moved=0;
    const toSvg=(cx,cy)=>{const r=svg.getBoundingClientRect(),vb=DCUR.vb;return[vb[0]+(cx-r.left)/r.width*vb[2],vb[1]+(cy-r.top)/r.height*vb[3]]};
    const zoomAt=(f,cx,cy,live)=>{if(!DCUR)return;const vb=DCUR.vb,[px,py]=toSvg(cx,cy);dSetVB([px-(px-vb[0])/f,py-(py-vb[1])/f,vb[2]/f,vb[3]/f],live)};
    svg.addEventListener('wheel',e=>{if(!DCUR)return;e.preventDefault();zoomAt(Math.exp(-e.deltaY*0.0022),e.clientX,e.clientY,true)},{passive:false});
    svg.addEventListener('pointerdown',e=>{if(!DCUR)return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=0;st0={vb:[...DCUR.vb],pts:new Map([...pts].map(([k,v])=>[k,{...v}]))};});
    svg.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId)||!st0)return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});const r=svg.getBoundingClientRect(),P=[...pts.values()],P0=[...st0.pts.values()];
      if(P.length==1&&P0.length==1){const dx=P[0].x-P0[0].x,dy=P[0].y-P0[0].y;if(Math.abs(dx)+Math.abs(dy)>5){moved=1;svg.classList.add('drag');try{svg.setPointerCapture(e.pointerId)}catch(_){}}if(moved){const vb=st0.vb;dSetVB([vb[0]-dx/r.width*vb[2],vb[1]-dy/r.height*vb[3],vb[2],vb[3]],true)}}
      else if(P.length>=2&&P0.length>=2){moved=1;const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),f=d(P[0],P[1])/Math.max(1,d(P0[0],P0[1])),cx=(P0[0].x+P0[1].x)/2,cy=(P0[0].y+P0[1].y)/2,vb=st0.vb;const px=vb[0]+(cx-r.left)/r.width*vb[2],py=vb[1]+(cy-r.top)/r.height*vb[3];dSetVB([px-(px-vb[0])/f,py-(py-vb[1])/f,vb[2]/f,vb[3]/f],true)}});
    const up=e=>{pts.delete(e.pointerId);svg.classList.remove('drag');if(pts.size){st0={vb:[...DCUR.vb],pts:new Map([...pts].map(([k,v])=>[k,{...v}]))}}else st0=null};
    svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
    svg.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=0}},true);
    const btnZoom=f=>{if(!DCUR)return;const r=svg.getBoundingClientRect();zoomAt(f,r.left+r.width/2,r.top+r.height/2)};
    $('dz-in').onclick=()=>btnZoom(1.6);$('dz-out').onclick=()=>btnZoom(1/1.6);
  }
  $('dzoom').onclick=()=>{S.dist='';if(ZPIN)ZPIN.nozoom=true;save();renderDistricts();renderReps()};
  $('dmap').addEventListener('keydown',e=>{const t=e.target.closest('[data-dist]');if(t&&(e.key=='Enter'||e.key==' ')){e.preventDefault();t.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
  $('us').addEventListener('keydown',e=>{const t=e.target.closest('[data-st]');if(t&&(e.key=='Enter'||e.key==' ')){e.preventDefault();pickState(t.dataset.st)}});
  $('dist').onchange=e=>{S.dist=e.target.value;save();renderReps();renderDistricts()};
  $('q').oninput=renderReps;
  $('mv').onclick=e=>{if(e.target.closest('[data-mall]')){S.mall=!S.mall;save();renderMap();return}const c=e.target.closest('[data-mv]');if(c){S.mv=c.dataset.mv;save();renderMap()}};$('mv-prev').onclick=()=>stepMap(-1);$('mv-next').onclick=()=>stepMap(1);
  document.addEventListener('click',e=>{
    const o=e.target.closest('[data-open]');if(o){profile(o.dataset.open);return}
    const a=e.target.closest('[data-q]');if(a){S.ans[a.dataset.q]=a.dataset.a;save();renderQuiz();pushMine();return}
    const qi=e.target.closest('[data-qi]');if(qi&&!qi.disabled){S.qi=+qi.dataset.qi;save();renderQuiz();$('qs').scrollIntoView({block:'start',behavior:'smooth'});return}
    const qm=e.target.closest('[data-qmode]');if(qm){S.qmode=qm.dataset.qmode;save();renderQuiz();return}
    if(e.target.closest('[data-qres]')){$('res').scrollIntoView({block:'start',behavior:'smooth'});return}
    const rt=e.target.closest('[data-rate]');if(rt){openRate(rt.dataset.rate);return}
    const lk=e.target.closest('[data-link]');if(lk){const u=location.origin+location.pathname+'#'+lk.dataset.link;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>{lk.textContent='Link copied ✓'},()=>{prompt('Copy this link:',u)});return}
    const rp=e.target.closest('[data-report]');if(rp){e.preventDefault();openReport({kind:rp.dataset.report,vote:rp.dataset.rv,member:rp.dataset.rm});return}
    if(e.target.closest('[data-share]')){openShare();return}
    if(e.target.closest('[data-seenall]')){S.seen=B.map(b=>b.k);if(S.qall=='new')S.qall=false;save();renderQuiz();markNav();return}
    if(e.target.closest('[data-qnew]')){S.qall='new';const L=qSet();S.qi=Math.max(0,L.findIndex(b=>!S.ans[b.k]));S.qmode='focus';save();renderQuiz();$('qs').scrollIntoView({block:'start',behavior:'smooth'});return}
    const qj=e.target.closest('[data-qjump]');if(qj){S.qall='new';const L=qSet();S.qi=Math.max(0,L.findIndex(b=>b.k==qj.dataset.qjump));S.qmode='focus';save();renderQuiz();$('qs').scrollIntoView({block:'start',behavior:'smooth'});return}
    if(e.target.closest('[data-qx]')){S.qx=(S.qx||0)+5;S.qi=S.qx;save();renderQuiz();$('qs').scrollIntoView({block:'start',behavior:'smooth'});return}
    const qa=e.target.closest('[data-qall]');if(qa){S.qall=qa.dataset.qall=='new'?'new':qa.dataset.qall=='1';S.qi=0;save();renderQuiz();return}
    const pl=e.target.closest('[data-poll]');if(pl){S.polls[pl.dataset.poll]=pl.dataset.a;save();renderPolls();return}
    const sn=e.target.closest('[data-seen]');if(sn){S.seen=(S.seen||[]).concat(sn.dataset.seen);save();renderAlerts();markNav();return}
    const am=e.target.closest('[data-amap]');if(am){S.amap=am.dataset.amap;save();renderAmap();return}
    const as=e.target.closest('[data-ascope]');if(as){S.ascope=as.dataset.ascope;save();renderArea();return}
    const st=e.target.closest('[data-st]');if(st){pickState(st.dataset.st);return}
    const dd=e.target.closest('[data-dist]');if(dd){if(dd.dataset.dist===''&&dd.tagName=='path')return;const fromMap=!!dd.closest('#dmap');S.dist=dd.dataset.dist;save();renderDistricts();renderReps();if(!fromMap)$('reps-out').scrollIntoView({block:'start'});return}
    const lm=e.target.closest('[data-lm]');if(lm){S.lm=lm.dataset.lm;save();renderUS();return}
  });
  $('ch-sen').onclick=()=>{S.ch='sen';save();renderMap()};$('ch-rep').onclick=()=>{S.ch='rep';save();renderMap()};
  $('hl-all').onclick=()=>{S.hl='all';save();renderMap()};$('hl-mine').onclick=()=>{S.hl='mine';save();renderMap()};
  $('dlg').addEventListener('click',e=>{if(e.target.id=='dlg')$('dlg').close()});
  $('copy-csv').onclick=async()=>{try{await navigator.clipboard.writeText($('csv').value);$('copy-msg').textContent='Copied.'}catch(e){$('csv').select();$('copy-msg').textContent='Select all in the box below and copy.'}};
  const sworn=today()>=SWEAR,nw=M.filter(isNew).length;
  $('banner').innerHTML=sworn?(nw?`The 120th Congress is in session. ${nw} new members are shown; <a href="#changes">see who changed</a>.`:`The 120th Congress convened on January 3, 2027. New members appear here as soon as the public roster updates. <a href="#changes">Tracking status</a>`):`New Congress: members elected in November take office on Sunday, January 3, 2027, when Democrats take control of both chambers. Until then this shows who is serving now. <a href="#changes">Tracking status</a>`;
  if(!Array.isArray(S.seen)){S.seen=B.map(b=>b.k);save()}
  S.polls=S.polls||{};
  partyMaj();renderQuiz();renderMethod();markNav();initLang();
  if(today()>='2027-02-01'){const nc=$('nav-changes');if(nc)nc.hidden=true}
  setTimeout(()=>loadRC().then(()=>{const v=(location.hash||'#reps').slice(1);if(v=='reps')renderReps();if(v=='changes')renderChanges();renderMethod();const rn=$('rcn');if(rn&&RCD.H)rn.textContent=(RCD.H.rc.length+RCD.S.rc.length).toLocaleString()}),600);
  addEventListener('keydown',e=>{if($('v-match').hidden||e.target.closest('input,select,textarea')||e.metaKey||e.ctrlKey||e.altKey)return;const QB=qSet(),b=QB[S.qi||0];const k=e.key.toLowerCase();if(k=='y'||k=='n'){S.ans[b.k]=k.toUpperCase();save();renderQuiz();pushMine()}else if(e.key=='ArrowRight'&&S.qi<QB.length-1){S.qi++;save();renderQuiz()}else if(e.key=='ArrowLeft'&&S.qi>0){S.qi--;save();renderQuiz()}});
  document.addEventListener('submit',e=>{const f=e.target.closest('[data-signin]');if(f){e.preventDefault();sendLink(f)}});
  if(/[?&]code=/.test(location.search))setTimeout(()=>sbInit(),0);
  $('dlg').addEventListener('close',()=>{delete $('dlg').dataset.link});
  addEventListener('hashchange',show);show();
  window.claude?.hot?.snapshot?.(()=>S);
}

fetch('badges.json').then(r=>r.json()).then(b=>{BADGE=b;const v=(location.hash||'#reps').slice(1);if(v=='map')renderMap();else if(v=='changes')renderChanges();else renderReps()}).catch(()=>{});
Promise.all([fetch('states.json').then(r=>r.json()),fetch('cities.json').then(r=>r.json()).catch(()=>({c:[]}))]).then(([g,c])=>{GEO=g;CITIES=c.c;if(M.length){renderUS();if(!$('v-area').hidden)renderAmap()}}).catch(()=>{const u=$('usmap');if(u)u.hidden=true});
Promise.all([fetch('roster.json').then(r=>r.json()),fetch('votes.json').then(r=>r.json())]).then(([r,v])=>{
  ROS=r;M=r.members;META=v;B=v.bills;
  const start=data=>{if(data&&data.ans)Object.assign(S,data);boot()};
  window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
}).catch(()=>{$('reps-out').innerHTML='<p class="note">The data could not load. Please refresh the page.</p>'});
}

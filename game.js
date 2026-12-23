const $=i=>document.getElementById(i),C=window.CASES,panel=$('panel');
let room=null;
const REG={head:'Head',eyes:'Eyes',mouth:'Mouth and throat',neck:'Neck',heart:'Heart',lungs:'Lungs',abdomen:'Abdomen',skin:'Skin',hands:'Hands',legs:'Legs and feet',neuro:'Nerves and power',spec:'Speculum examination',dve:'Digital vaginal examination'};
const SHORT={legs:'Legs',mouth:'Mouth',neuro:'Power'};
const NORMAL={head:'Normal to look at and touch.',eyes:'Normal. No pallor or jaundice.',mouth:'Moist mouth. The throat looks normal.',neck:'No lumps, and not stiff.',heart:'Normal heart sounds, no murmur.',lungs:'Clear air entry on both sides.',abdomen:'Soft and non-tender.',skin:'No rash or bruising.',hands:'Warm, capillary refill under 2 seconds.',legs:'No swelling or tenderness.',neuro:'Alert. Normal power and sensation.',spec:'Normal. A chaperone is present.',dve:'Nothing abnormal. A chaperone is present.'};
const VT=['Blood pressure','Pulse','Breathing rate','Temperature','Oxygen level','Glucose'],VU=[' mmHg',' /min',' /min',' °C',' on air',' mmol/L'];
const TESTS=['FBC','Renal profile','LFT','ESR / CRP','Glucose / HbA1c','Thyroid function','Troponin','Blood gas','Blood ketones','Coagulation screen','Blood culture','ECG','Peak flow','Chest X-ray','Neck X-ray','Skeletal survey','CT brain','Echocardiogram','Bedside ultrasound','Urine FEME','Dengue NS1 / IgM','Leptospira IgM','Blood film for malaria','Group and cross-match'];
const CLINIC=['HbA1c','Fasting glucose','Fasting lipid profile','Renal profile with eGFR','Urine ACR','Urine FEME','FBC','LFT','Thyroid function','Blood film','Serum ferritin','Haemoglobin analysis','ECG','Fundus photo','Spirometry','Peak flow','Chest X-ray','Echocardiogram','CT brain'];
const KIDS=['FBC','Blood film','Serum ferritin','Haemoglobin analysis','Renal profile with eGFR','LFT','Thyroid function','Urine FEME','Stool ova and cyst','Serum bilirubin','G6PD screen','Mantoux test','Chest X-ray','Hearing test','M-CHAT-R screening','Echocardiogram','CT brain'];
const fu=c=>!!c.book,vl=c=>[...VT,...(c.m||[]).map(x=>x[0])],vv=(c,i)=>i<6?c.v[i]+VU[i]:c.m[i-6][1];
let best={};try{best=JSON.parse(localStorage.getItem('moRoom1free')||'{}')}catch(e){}
let S={scr:'menu'};
const cs=()=>C.find(c=>c.id===S.id);
const fem=c=>/female/.test(c.age)&&!c.look.child&&!c.baby&&!c.look.old,preg=c=>/pregnant/.test(c.age);
const tests=c=>{const kid=c.look.child||c.baby,a=(fu(c)?kid?KIDS:CLINIC:TESTS).slice();if(fu(c)){if(!kid&&fem(c)){a.splice(1,0,'MOGTT');a.push(preg(c)?'Obstetric ultrasound':'Urine pregnancy test')}return a}if(fem(c)&&!preg(c))a.unshift('Urine pregnancy test','Serum hCG');if(preg(c)){a[a.indexOf('Bedside ultrasound')]='Obstetric ultrasound';a.push('CTG')}return a};
const regs=c=>Object.keys(REG).filter(k=>!(k==='spec'||k==='dve')||fem(c));
const mix=(a,seed)=>{let s=[...seed].reduce((x,c)=>x*31+c.charCodeAt(0)|0,S.seed||7);return a.map((v,i)=>[Math.imul(s^i*2654435761,1597334677)>>>0,i]).sort((x,y)=>x[0]-y[0]).map(x=>x[1])};

const ecgs={};const ecg=c=>ecgs[c.id]??=drawECG(+c.v[1],c.ecg||(c.look.child?'child':'normal'),c.name);
const trace=(c,t)=>`<button class="trace" data-ecg><img alt="12-lead ECG of ${c.name}" src="${ecg(c)}"><span>${t}</span></button>`;
const res=(c,k)=>k==='ECG'?'Read the trace yourself.':(c.t[k]||['Normal. It does not change your plan.'])[0];
/* sound: clinic ambience, heartbeat and breath, no music */
let A=null,on=false,amb=null;
const noise=()=>{const b=A.createBuffer(1,A.sampleRate*2,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=A.createBufferSource();s.buffer=b;s.loop=true;return s};
function sound(v){on=v;$('snd').textContent=v?'Sound on':'Sound off';$('snd').setAttribute('aria-pressed',v);if(v&&!A){try{A=new(window.AudioContext||webkitAudioContext)();const n=noise(),f=A.createBiquadFilter();amb=A.createGain();f.type='lowpass';f.frequency.value=260;n.connect(f).connect(amb).connect(A.destination);n.start()}catch(e){A=null;return}}if(amb)amb.gain.value=v?.035:0}
function tone(f,d,g=.08,t=0,type='sine'){if(!on||!A)return;const o=A.createOscillator(),a=A.createGain(),n=A.currentTime+t;o.type=type;o.frequency.value=f;a.gain.setValueAtTime(g,n);a.gain.exponentialRampToValueAtTime(.0005,n+d);o.connect(a).connect(A.destination);o.start(n);o.stop(n+d)}
function auscultate(k){if(!on||!A)return;const c=cs();if(k==='heart'){const b=60/+c.v[1];for(let i=0;i<8;i++){tone(62,.13,.5,i*b);tone(84,.09,.35,i*b+b*.33)}}
 if(k==='lungs'){for(let i=0;i<3;i++){const n=noise(),f=A.createBiquadFilter(),g=A.createGain(),t=A.currentTime+i*1.3;f.type='bandpass';f.frequency.value=420;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.16,t+.45);g.gain.linearRampToValueAtTime(.001,t+1.1);n.connect(f).connect(g).connect(A.destination);n.start(t);n.stop(t+1.2);if(c.id==='anaph'||c.wheeze){tone(410,.7,.05,i*1.3+.4,'triangle');tone(530,.6,.035,i*1.3+.5,'triangle')}if(c.id==='epi'||c.stridor)tone(300,.55,.07,i*1.3+.05,'sawtooth')}}}

// clinic record, and WHO weight-for-age lines (months: 0 2 4 6 9 12 15 18 24 30 36)
const book=c=>`<details class="book" open><summary>${c.book.t}</summary><div><table><tr><th></th>${c.book.cols.map(x=>`<th>${x}</th>`).join('')}</tr>${c.book.rows.map(r=>`<tr>${r.map((x,i)=>i?`<td>${x}</td>`:`<th>${x}</th>`).join('')}</tr>`).join('')}</table></div><p>${c.book.meds}</p></details>`;
const MO=[0,2,4,6,9,12,15,18,24,30,36],WHO={m:{'+2':[4.4,7.1,8.7,9.8,11,12,12.8,13.7,15.3,16.9,18.3],'0':[3.3,5.6,7,7.9,8.9,9.6,10.3,10.9,12.2,13.3,14.3],'-2':[2.5,4.3,5.6,6.4,7.1,7.7,8.3,8.8,9.7,10.5,11.3],'-3':[2.1,3.8,4.9,5.7,6.4,6.9,7.4,7.8,8.6,9.4,10]},f:{'+2':[4.2,6.6,8.2,9.3,10.5,11.5,12.4,13.2,14.8,16.5,18.1],'0':[3.2,5.1,6.4,7.3,8.2,8.9,9.6,10.2,11.5,12.7,13.9],'-2':[2.4,3.9,5,5.7,6.5,7,7.6,8.1,9,10,10.8],'-3':[2,3.4,4.4,5.1,5.8,6.3,6.7,7.2,8.1,8.8,9.6]}};
const charts={};const chart=c=>charts[c.id]??=(()=>{const k=document.createElement('canvas');k.width=1500;k.height=1050;const g=k.getContext('2d'),X=m=>110+m/36*1290,Y=w=>950-w/19*880,G=c.grow;g.fillStyle='#fffdf6';g.fillRect(0,0,1500,1050);
  g.font='26px Arial';for(let m=0;m<=36;m+=2){g.strokeStyle=m%6?'#e4e0d2':'#c3bfae';g.lineWidth=m%6?1.5:2.5;g.beginPath();g.moveTo(X(m),70);g.lineTo(X(m),950);g.stroke();if(m%6===0){g.fillStyle='#33484a';g.textAlign='center';g.fillText(m,X(m),985)}}for(let w=0;w<=19;w++){g.strokeStyle=w%2?'#e4e0d2':'#c3bfae';g.lineWidth=1.5;g.beginPath();g.moveTo(110,Y(w));g.lineTo(1400,Y(w));g.stroke();if(w%2===0){g.fillStyle='#33484a';g.textAlign='right';g.fillText(w,98,Y(w)+9)}}
  g.textAlign='center';g.fillText('Age in months',755,1028);g.save();g.translate(34,510);g.rotate(-Math.PI/2);g.fillText('Weight in kg',0,0);g.restore();g.font='700 32px Arial';g.fillText(`Weight for age, ${G.sex==='m'?'boys':'girls'} 0 to 36 months (WHO)`,755,44);
  for(const [n,col] of[['+2','#c9742b'],['0','#2b8a55'],['-2','#c9742b'],['-3','#c22f2f']]){g.strokeStyle=g.fillStyle=col;g.lineWidth=5;g.beginPath();WHO[G.sex][n].forEach((w,i)=>g[i?'lineTo':'moveTo'](X(MO[i]),Y(w)));g.stroke();g.font='700 28px Arial';g.textAlign='left';g.fillText(n.replace('-','\u2212'),1408,Y(WHO[G.sex][n][10])+10)}
  g.strokeStyle=g.fillStyle='#12355b';g.lineWidth=7;g.beginPath();G.pts.forEach(([m,w],i)=>g[i?'lineTo':'moveTo'](X(m),Y(w)));g.stroke();G.pts.forEach(([m,w])=>{g.beginPath();g.arc(X(m),Y(w),11,0,7);g.fill()});return k.toDataURL('image/png')})();
const grow=c=>`<button class="trace" data-ecg="grow"><img alt="Weight-for-age chart of ${c.name}" src="${chart(c)}"><span>Growth chart: tap to enlarge</span></button>`;

function say(who,t,bad){const s=$('say');s.hidden=false;s.className=bad?'bad':'';s.innerHTML=`<b>${who}</b>${t}`;if(!bad&&room&&who!=='You find'&&who!=='Result'&&who!=='Reading')room.talk(Math.min(4500,900+t.length*38))}
function spend(m){const c=cs();S.time+=m;if(c.limit){S.cond=Math.max(0,S.cond-m/c.limit*100);if(S.cond<=0){S.lost=true;end();return false}}return true}
function harm(t){S.harm.push(t);tone(180,.5,.2,0,'square');if(cs().limit){S.cond=Math.max(1,S.cond-35)}}

function open(id,q){S={scr:'case',id,q:q||null,tab:'History',h:[],e:[],v:[],t:[],dx:null,x:[],time:0,cond:100,harm:[],seed:Date.now()%9973,said:null};room?.set(cs());draw();const c=cs();say(c.speaker||c.name,c.open);tone(880,.25);tone(660,.35,.08,.2)}
// a clinic session: follow-ups, a walk-in, and one emergency that interrupts
function pickClinic(){const take=(f,n)=>C.filter(f).map(x=>[(best[x.id]!=null?1:0)+Math.random(),x.id]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1]),f=[...take(x=>x.cat==='NCD clinic',2),...take(x=>x.cat==='MCH clinic',2),...take(x=>x.triage==='Yellow',1)].sort(()=>Math.random()-.5);f.splice(2+Math.floor(Math.random()*3),0,take(x=>x.triage==='Red',1)[0]);return{ids:f,i:0,got:[],time:0}}
const TABS=['History','Examine','Vitals','Tests','Diagnose','Treat'];
function draw(){
  const m=S.scr!=='case',c=cs(),q=S.q;$('app').classList.toggle('full',m);$('notes').hidden=m;
  $('who').innerHTML=c&&S.scr!=='menu'?`<b>${c.name}</b><small>${c.age}${q&&S.scr!=='sum'?`. Patient ${q.i+1} of ${q.ids.length}`:''}</small>`:'<b>MO Room 1</b><small>First-person clinic cases</small>';
  $('mins').textContent=c&&S.scr==='case'?S.time+' min':'';
  $('cond').hidden=!(S.scr==='case'&&c.limit);if(!$('cond').hidden){$('cond').querySelector('span').textContent=S.cond>60?'Unstable: act quickly':S.cond>30?'Getting worse':'About to collapse';const i=$('cond').querySelector('i');i.style.width=S.cond+'%';i.style.background=S.cond>60?'#4fd39d':S.cond>30?'#f0b93a':'#ff6a55'}
  room?.distress(c&&c.limit&&!m?1-S.cond/100*.75:0);
  $('tabs').innerHTML=m?'':TABS.map(t=>`<button data-tab="${t}" aria-pressed="${S.tab===t}" ${t==='Treat'&&S.dx===null?'disabled':''}>${t}</button>`).join('');
  $('spots').innerHTML=!m&&S.tab==='Examine'&&!S.focus?regs(c).filter(k=>!c.baby&&!['spec','dve','head'].includes(k)).map(k=>`<button class="spot ${S.e.includes(k)?'done':''}" data-e="${k}" data-k="${k}" aria-label="Examine ${REG[k]}"><span>${SHORT[k]||REG[k]}</span></button>`).join(''):'';
  ({menu,case:casePanel,end:debrief,sum:summary})[S.scr]();
}
function menu(){$('say').hidden=true;const n=C.filter(x=>best[x.id]!=null).length;
  panel.innerHTML=`<h2>Who is next?</h2><p>You are the MO. ${n?`${n} of ${C.length} patients seen.`:'These are 4 free cases: a clinic follow-up, a walk-in and two emergencies.'}</p>`+['NCD clinic','Medicine','O&G','Paeds'].map(g=>`<h3>${{Medicine:'Walk-in: medicine','O&G':'Walk-in: O&G',Paeds:'Walk-in: paediatrics','NCD clinic':'NCD clinic: follow-up','MCH clinic':'Mother and child clinic: follow-up'}[g]}</h3><div class="list" style="margin-top:8px">${C.filter(x=>x.cat===g).map(x=>`<button class="case ${x.triage}" data-open="${x.id}"><b>${x.cc}</b><small>${x.name}, ${x.age}. ${fu(x)?'Follow-up':x.triage}${best[x.id]!=null?`. Best ${best[x.id]}/100`:''}</small></button>`).join('')}</div>`).join('')+`<p class="note" style="margin-top:18px">Fictional patients for exam practice. An unofficial study aid, not a guide for treating real patients.</p>`}
function casePanel(){const c=cs(),t=S.tab;let h='';
  if(S.view==='notes'){const li=(a)=>a.length?`<ul class="why">${a.join('')}</ul>`:'<p>Nothing yet.</p>';
    h=`<h2>Your notes</h2><p>${c.cc}</p>${fu(c)?book(c):''}<h3>History</h3>${li(S.h.map(i=>`<li><b>${c.h[i][0]}</b>${c.h[i][1]}</li>`))}<h3>Examination</h3>${li(S.e.map(k=>`<li><b>${REG[k]}</b>${(c.e[k]||[NORMAL[k]])[0]}</li>`))}<h3>Vital signs</h3>${c.grow&&S.v.length===vl(c).length?grow(c):''}${li(S.v.map(i=>`<li><b>${vl(c)[i]}</b>${vv(c,i)}</li>`))}<h3>Tests</h3>${S.t.includes('ECG')?trace(c,'ECG: tap to enlarge'):''}${li(S.t.map(k=>`<li><b>${k}</b>${res(c,k)}</li>`))}<button class="go" data-close>Back to patient</button>`}
  else if(t==='History')h=`${fu(c)?book(c):''}<h2>Ask the ${(c.speaker||'patient').toLowerCase()}</h2><p>1 minute each. Choose what matters.</p><div class="list">${mix(c.h,'h').map(i=>`<button data-h="${i}" class="${S.h.includes(i)?'used':''}">${c.h[i][0]}</button>`).join('')}</div>`;
  else if(t==='Examine')h=S.focus?`<h2>${REG[S.focus]}</h2><p>${(c.e[S.focus]||[NORMAL[S.focus]])[0]}</p>${(c.e[S.focus]||[])[2]?`<p class="r">${c.e[S.focus][2]}</p>`:''}<button class="go" data-unfocus>Examine another part</button>`:`<h2>Where will you examine?</h2><p>Tap the patient or use the list. 1 minute each.</p><div class="list">${regs(c).map(k=>`<button data-e="${k}" class="${S.e.includes(k)?'used':''}">${REG[k]}</button>`).join('')}</div>`;
  else if(t==='Vitals'){const L=vl(c);h=`<h2>${c.m?'Vital signs and measurements':'Vital signs'}</h2><p>All ${L.length} together take 2 minutes.</p>${c.grow&&S.v.length===L.length?grow(c):''}<div class="list">${L.map((v,i)=>`<button data-v="${i}" class="${S.v.includes(i)?'on':''}">${v}<small>${S.v.includes(i)?vv(c,i):'Not taken'}</small></button>`).join('')}</div>${S.v.length<L.length?`<button class="go" data-allv>${c.m?'Measure everything':'Take all vital signs'}</button>`:''}`}
  else if(t==='Tests')h=`<h2>Order tests</h2><p>${c.limit?'2':'5'} minutes each. Unneeded tests cost marks.</p>${S.t.includes('ECG')?trace(c,'12-lead ECG: tap to enlarge and read it'):''}<div class="list">${tests(c).map(k=>`<button data-t="${k}" class="${S.t.includes(k)?'on':''}">${k}${S.t.includes(k)?`<small>${res(c,k)}</small>`:''}</button>`).join('')}</div>`;
  else if(t==='Diagnose')h=S.dx===null?`<h2>${fu(c)?'What is your assessment?':'What is the diagnosis?'}</h2><p>You can't change it once you commit.</p><div class="list">${mix(c.d,'d').map(i=>`<button data-pick="${i}" class="${S.pick===i?'on':''}">${c.d[i][0]}</button>`).join('')}</div><button class="go" data-commit ${S.pick==null?'disabled':''}>Commit to this diagnosis</button>`:`<h2>${c.d[S.dx][0]}</h2><p>This is your working diagnosis. You'll see if it's right at the end.</p><button class="go" data-tab="Treat">Choose treatment</button>`;
  else h=`<h2>What will you do?</h2><p>Choose everything that is needed, and nothing that harms.</p><div class="list">${mix(c.x,'x').map(i=>`<button data-x="${i}" aria-pressed="${S.x.includes(i)}" class="${S.x.includes(i)?'on':''}">${c.x[i][0]}</button>`).join('')}</div><button class="go" data-end ${S.x.length?'':'disabled'}>Give treatment and finish</button>`;
  panel.innerHTML=h}
function marks(){const c=cs(),part=(a,b,m)=>b?Math.round(a/b*m):m;
  const hk=c.h.map((q,i)=>q[2]?i:-1).filter(i=>i>=0),ek=Object.keys(c.e).filter(k=>c.e[k][1]),need=Object.keys(c.t).filter(k=>c.t[k][1]==='need'),waste=S.t.filter(k=>!c.t[k]).length,must=c.x.map((q,i)=>q[1]==='must'?i:-1).filter(i=>i>=0),no=S.x.filter(i=>c.x[i][1]==='no').length;
  const harms=S.harm.length+S.x.filter(i=>c.x[i][1]==='harm').length;
  const r=[['History',part(hk.filter(i=>S.h.includes(i)).length,hk.length,15),15],['Examination',part(ek.filter(k=>S.e.includes(k)).length,ek.length,15),15],['Vital signs',part(S.v.length,vl(c).length,5),5],['Tests',Math.max(0,part(need.filter(k=>S.t.includes(k)).length,need.length,15)-waste*3),15],['Diagnosis',S.dx!==null&&c.d[S.dx][1]?20:0,20],['Treatment',Math.max(0,part(must.filter(i=>S.x.includes(i)).length,must.length,30)-no*4),30]];
  return{r,harms,total:Math.max(0,r.reduce((a,x)=>a+x[1],0)-harms*15-(S.lost?10:0)),hk,ek,need}}
function end(){S.scr='end';S.focus=null;const m=marks();if(S.q){S.q.got.push([S.id,m.total]);S.q.time+=S.time}if(best[S.id]==null||m.total>best[S.id]){best[S.id]=m.total;try{localStorage.setItem('moRoom1free',JSON.stringify(best))}catch(e){}}room?.focus(null);$('say').hidden=true;if(m.harms||S.lost)tone(220,.6,.15);else{tone(660,.2);tone(990,.35,.08,.16)}draw();panel.scrollTop=0}
function debrief(){const c=cs(),m=marks(),right=c.d.find(d=>d[1])[0],ok=S.dx!==null&&c.d[S.dx][1];
  const miss=[...m.hk.filter(i=>!S.h.includes(i)).map(i=>['Ask: '+c.h[i][0],c.h[i][1]]),...m.ek.filter(k=>!S.e.includes(k)).map(k=>['Examine: '+REG[k],c.e[k][0]]),...m.need.filter(k=>!S.t.includes(k)).map(k=>['Order: '+k,c.t[k][0]])];
  const nx=C[(C.indexOf(c)+1)%C.length];
  const tag=(q,i)=>{const p=S.x.includes(i);return q[1]==='must'?(p?['g','Right']:['r','Missed']):q[1]==='ok'?['',p?'Fine to add':'Optional']:q[1]==='no'?(p?['r','Not needed']:['g','Correctly left out']):(p?['r','Harmful']:['g','Harmful, and you avoided it'])};
  panel.innerHTML=`<h2>${S.lost?'The patient collapsed before treatment':m.harms?'Seen, but with a harmful step':ok?'Well managed':'Wrong diagnosis'}</h2>${S.lost?'<p>The resuscitation team has taken over. In a red case, treat as soon as you are sure.</p>':''}<div style="margin:12px 0"><span class="big">${m.total}</span> out of 100, in ${S.time} minutes</div>${m.r.map(x=>`<div class="score"><span>${x[0]}</span><div><i style="width:${x[1]/x[2]*100}%"></i></div><span>${x[1]}/${x[2]}</span></div>`).join('')}${m.harms?`<p class="r">Harmful steps: ${m.harms}, minus ${m.harms*15}</p>`:''}${S.lost?'<p class="r">Collapsed: minus 10</p>':''}
  <div class="learn">${c.learn}</div><h3>Diagnosis</h3><ul class="why"><li><b class="${ok?'g':'r'}">${right}</b>${ok?'You got it.':S.dx===null?'You did not commit to a diagnosis.':'You chose '+c.d[S.dx][0]+'.'}</li></ul>${S.harm.length?`<h3>What went wrong</h3><ul class="why">${S.harm.map(t=>`<li>${t}</li>`).join('')}</ul>`:''}
  ${S.t.includes('ECG')||c.ecg?`<h3>The ECG</h3><p>${c.t.ECG?c.t.ECG[0]:+c.v[1]>100?'Sinus tachycardia, no other change.':'Normal sinus rhythm.'}</p>${trace(c,'Tap to enlarge')}`:''}<h3>Treatment</h3><ul class="why">${c.x.map((q,i)=>{const g=tag(q,i);return `<li><b class="${g[0]}">${g[1]}: ${q[0]}</b>${q[2]}</li>`}).join('')}</ul>${miss.length?`<h3>Clues you missed</h3><ul class="why">${miss.map(x=>`<li><b>${x[0]}</b>${x[1]}</li>`).join('')}</ul>`:''}
  ${c.grow?`<h3>Growth chart</h3>${grow(c)}`:''}${S.q?`<button class="go" data-next>${S.q.i<S.q.ids.length-1?'Call the next patient':'Finish clinic'}</button> <button class="alt" data-menu>Leave clinic</button>`:`<button class="go" data-open="${nx.id}">Next patient</button> <button class="alt" data-open="${c.id}">Try again</button> <button class="alt" data-menu>All patients</button>`}<h3>Help improve this game</h3><p>Did anything look wrong, or not match what you would do? Tell the person who sent you this link, with the patient name and what you would change.</p>`}

function summary(){const q=S.q,a=Math.round(q.got.reduce((s,x)=>s+x[1],0)/q.got.length);panel.innerHTML=`<h2>Clinic finished</h2><div style="margin:12px 0"><span class="big">${a}</span> average out of 100, ${q.time} minutes in total</div><ul class="why">${q.got.map(([id,s])=>{const c=C.find(x=>x.id===id);return `<li><b class="${s>=70?'g':'r'}">${s}/100: ${c.name}</b>${c.d.find(d=>d[1])[0]}</li>`}).join('')}</ul><button class="go" data-clinic>Start another clinic</button> <button class="alt" data-menu>All patients</button>`}
addEventListener('keydown',e=>{if(e.key==='Escape')$('big').hidden=true});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset,c=cs();
  if(b.id==='snd')return sound(!on);
  if(b.id==='notes'){S.view=S.view==='notes'?null:'notes';panel.scrollTop=0;return draw()}
  if('ecg'in d){const gr=d.ecg==='grow';$('big').hidden=false;$('big').querySelector('span').textContent=gr?'Weight for age. The blue line is this child.':'Drag to see all 12 leads';$('big').querySelector('div').innerHTML=gr?`<img class="fit" alt="Weight-for-age chart" src="${chart(c)}">`:`<img alt="12-lead ECG" src="${ecg(c)}">`;$('big').querySelector('[data-shut]').focus();return}
  if('shut'in d){$('big').hidden=true;return}
  if('close'in d){S.view=null;return draw()}
  if(d.open){panel.scrollTop=0;return open(d.open)}
  if('clinic'in d){panel.scrollTop=0;const q=pickClinic();return open(q.ids[0],q)}
  if('next'in d){const q=S.q;panel.scrollTop=0;if(q.i<q.ids.length-1){q.i++;return open(q.ids[q.i],q)}S={scr:'sum',q};room?.set(null);return draw()}
  if('menu'in d){S={scr:'menu'};room?.set(null);panel.scrollTop=0;return draw()}
  if(S.scr!=='case')return;
  if(d.tab){S.tab=d.tab;S.view=null;S.focus=null;room?.focus(null);$('say').hidden=true;panel.scrollTop=0;return draw()}
  if(d.h){const i=+d.h;if(!S.h.includes(i)){S.h.push(i);if(!spend(1))return}say(c.speaker||c.name,c.h[i][1]);tone(520,.06,.05);return draw()}
  if('unfocus'in d){S.focus=null;room?.focus(null);$('say').hidden=true;return draw()}
  if(d.e){const k=d.e,f=c.e[k]||[NORMAL[k]];const first=!S.e.includes(k);if(first){S.e.push(k);if(!spend(1))return;if(f[2])harm(f[2])}S.focus=k;room?.focus(k);say(f[2]?'Stop':'You find',f[0],!!f[2]);auscultate(k);panel.scrollTop=0;return draw()}
  if(d.v){const i=+d.v;if(!S.v.includes(i)){S.v.push(i);tone(980,.12);if(!spend(1))return}say('Reading',vl(c)[i]+': '+vv(c,i));return draw()}
  if('allv'in d){S.v=vl(c).map((_,i)=>i);tone(980,.12);tone(980,.12,.08,.2);if(!spend(2))return;say('Reading',`BP ${c.v[0]}, pulse ${c.v[1]}, breathing ${c.v[2]}, temp ${c.v[3]}, SpO2 ${c.v[4]}, glucose ${c.v[5]}${c.m?'. '+c.m.map(x=>x.join(' ')).join(', '):''}`);return draw()}
  if(d.t){const k=d.t,r=k==='ECG'?['Read the trace yourself.',(c.t[k]||[])[1]]:c.t[k]||['Normal. It does not change your plan.'];if(!S.t.includes(k)){S.t.push(k);if(!spend(c.limit?2:5))return;if(r[1]==='harm')harm(r[2])}say(r[1]==='harm'?'Stop':'Result',r[0]+(r[1]==='harm'?' '+r[2]:''),r[1]==='harm');draw();if(k==='ECG')panel.scrollTop=0;return}
  if(d.pick){S.pick=+d.pick;return draw()}
  if('commit'in d){S.dx=S.pick;S.tab='Treat';panel.scrollTop=0;return draw()}
  if(d.x){const i=+d.x;S.x=S.x.includes(i)?S.x.filter(j=>j!==i):[...S.x,i];return draw()}
  if('end'in d)return end();
});
const OFF={eyes:[64,-6],mouth:[-66,0],neck:[62,8],heart:[56,0],lungs:[-52,0],abdomen:[0,0],skin:[34,6],hands:[-34,8],neuro:[-36,34],legs:[40,20]};
function place(){for(const b of $('spots').children){const p=room.project(b.dataset.k);b.style.display=p?'':'none';if(p){const o=OFF[b.dataset.k];b.style.left=`calc(${p[0]*100}% + ${o[0]}px)`;b.style.top=`calc(${p[1]*100}% + ${o[1]}px)`}}}
const hot=window.claude?.hot;hot?.snapshot(()=>S);
async function boot(d){if(d&&d.scr&&(d.scr==='menu'||d.scr==='sum'||C.some(c=>c.id===d.id)))S=d;draw();
  try{const m=await import('./room.js');room=m.makeRoom($('stage'));$('load').remove();if(cs()){room.set(cs());room.focus(S.focus||null)}draw();const loop=n=>{if(!window.__stop){room.frame(n);place()}requestAnimationFrame(loop)};requestAnimationFrame(loop);window.__room=room;window.__place=place}
  catch(e){console.error(e);$('load').textContent='The 3D room could not load here. You can still play the cases below.'}}
hot?.ready?hot.ready(boot):boot(hot?.data);

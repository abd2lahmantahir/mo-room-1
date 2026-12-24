// © 2026 Dr. Abdullah, MO Room 1. All rights reserved. Do not copy, re-upload or resell. BodyParts3D pictures: CC BY-SA 2.1 Japan.
// Patients: one sculpted head and body each, with the signs painted into skin, eyes and mouth.
import * as T from 'three';
const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.82,...o}),PM=o=>new T.MeshPhysicalMaterial(o);
const add=(p,g,m,x=0,y=0,z=0,s)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);if(s)o.scale.set(...s);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const orb=(p,m,x,y,z,s,n=28)=>add(p,new T.SphereGeometry(1,n,Math.round(n*.7)),m,x,y,z,s);
const paint=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
const g2=(x,y,cx,cy,wx,wy=wx)=>Math.exp(-((x-cx)**2/(2*wx*wx)+(y-cy)**2/(2*wy*wy)));
export const ss=(a,b,t)=>{t=Math.max(0,Math.min(1,(t-a)/(b-a)));return t*t*(3-2*t)};
let sd=1;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
const css=c=>'#'+new T.Color(c).getHexString();
const mixc=(a,b,k)=>new T.Color(a).lerp(new T.Color(b),k);

// every patient gets their own face: small changes in bone, nose, eyes, brows, lips and hair, always the same for the same patient
export function features(L){let h=2166136261;for(const c of String(L.id||L.shirt+L.skin))h=Math.imul(h^c.charCodeAt(0),16777619);h=(h>>>0)%2147483646+1;const r=()=>(h=(h*16807)%2147483647)/2147483647;for(let i=0;i<6;i++)r();
  const k=L.child?.6:1,v=(m,d)=>m+(r()*2-1)*d*k,f=L.sex==='f',kid=L.child,age=L.years||30,has=q=>L.signs.includes(q),pick=a=>a[Math.floor(r()*a.length)];
  const F={w:v(1.02,.1),h:v(.97,.075),jaw:v(f?.24:.17,.13),chin:v(.008,.009),square:kid?.2:f?Math.max(0,v(.1,.5)):Math.max(0,v(.45,.7)),cheek:v(.001,.012),bone:v(.002,.006),nw:v(1.12,.42),nl:v(-.17,.05),nb:v(.95,.7),nt:v(1,.42),ex:v(.333,.036),ez:v(1,.17),et:v(.03,.17),eo:v(-.06,.09),by:v(0,.028),bt:v(1,.5),ba:v(.05,.035),br:v(1,.13),mw:v(1,.2),lu:v(1,.5),ll:v(1.02,.42),ear:v(1,.2),fore:v(-.003,.005),mole:r()<.3?[(r()<.5?-1:1)*(.15+r()*.4),-.62+r()*.75]:null};
  F.hair=kid?f?pick(['pigtail','fringe','bob','part','pony']):pick(['short','fringe','side','buzz','curly','fringe']):f?pick(['part','fringe','bun','pony','bob','side','part','bun']):age>58?pick(['bald','recede','recede','short','bald','side']):age>40?pick(['recede','side','short','buzz','curly','recede']):pick(['short','side','fringe','buzz','curly','spike']);
  F.beard=f||kid?'':pick(age>40?['','moustache','moustache','goatee','full','stubble']:['','','stubble','goatee','moustache','stubble','']);if(has('lips')||has('blue')||has('redlips'))F.beard=F.beard==='full'?'stubble':F.beard==='moustache'?'':F.beard;
  F.glass=!kid&&L.pose!=='temple'&&!['puffy','xanth','redeye','goitre','jaundice','arcus','drowsy'].some(has)&&L.mood!=='pain'&&r()<(age>40?.42:.16)?pick(['round','square']):'';
  F.grey=Math.max(0,Math.min(.75,(age-42)/40))*(.5+r()*.7);F.open=v(.735,.055);return F}

// direction on the unit sphere -> point on the head
function skull(L,x,y,z,smooth){
  const kid=L.child,F=L.F,sw=L.signs.includes('lips')?1.9:1;
  let X=x*(kid?.128:.119)*F.w,Y=y*(kid?.146:.163)*F.h,Z=z*(kid?.137:.143);
  const j=ss(.05,-.95,y);X*=1-F.jaw*(kid?.72:1)*j+F.square*.16*g2(y,0,-.55,0,.22,1)*(z>-.3?1:0.6);Z*=1-.1*ss(-.2,-1,y);
  if(z>0&&!smooth){const f=ss(.1,.5,z),a=Math.abs(x);let d=(F.fore-.006)*g2(x,y,0,.35,.5,.3)+F.bone*g2(a,y,.55,-.05,.13,.08);
    d+=(kid?.012:.02)*F.nt*g2(a,y,0,F.nl,.078*F.nw,.07)+(kid?.006:.0125)*F.nb*g2(a,y,0,0,.052*(.6+.4*F.nw),.14)+.0085*g2(a,y,.1*F.nw,F.nl-.03,.042*F.nw,.042);
    d+=-.0135*g2(a,y,F.ex,.1,.13,.085)+.0045*(2-F.bt*.6)*.7*g2(a,y,F.ex,.3,.17,.05)+((kid?.009:.0055)+F.cheek)*g2(a,y,.46,-.2,.17,.14)+F.chin*g2(a,y,0,-.74,.16,.09);
    d+=sw*(.006*F.lu*g2(a,y,.045,-.395,.09*F.mw,.028)+.0076*F.ll*g2(a,y,0,-.495,.11*F.mw,.034))-.0045*g2(a,y,0,-.443,.15,.013)-.003*g2(a,y,0,-.585,.12,.03)-.002*g2(a,y,0,-.32,.02,.04);
    if(L.signs.includes('puffy'))d+=.0075*g2(a,y,.36,-.03,.15,.055)+.006*g2(a,y,.34,.2,.15,.045)+.005*g2(a,y,.5,-.3,.2,.2);
    if(L.old)d-=.0024*g2(a-.2-(-.22-y)*.4,0,0,0,.022,1)*ss(-.16,-.24,y)*ss(-.62,-.45,y);
    Z+=d*f}
  return[X,Y,Z]}
const front=(L,x,y)=>skull(L,x,y,Math.sqrt(Math.max(.02,1-x*x-y*y)));
const HW=2048,HH=1024,px=(x,y)=>{const z=Math.sqrt(Math.max(0,1-x*x-y*y));return[(Math.atan2(x,z)/(2*Math.PI)+.5)*HW,Math.acos(y)/Math.PI*HH]};
function soft(g,x,y,r,c,a){const h=css(c),k=g.createRadialGradient(x,y,0,x,y,r);k.addColorStop(0,h+Math.round(a*255).toString(16).padStart(2,'0'));k.addColorStop(1,h+'00');g.fillStyle=k;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function blob(q,x,y,r,f=1){q.beginPath();const p=rn()*6;for(let k=0;k<=18;k++){const a=k/18*2*Math.PI,rr=r*(1+.16*Math.sin(a*2+p)+.1*Math.sin(a*3+p*2));q[k?'lineTo':'moveTo'](x+Math.cos(a)*rr*f,y+Math.sin(a)*rr)}q.closePath();q.fill()}

function skin(L,base,W,H,head){
  const has=q=>L.signs.includes(q);sd=parseInt(L.shirt.slice(1),16)%99991+(head?11:57);
  const C=document.createElement('canvas'),B=document.createElement('canvas');C.width=B.width=W;C.height=B.height=H;const g=C.getContext('2d'),b=B.getContext('2d');
  g.fillStyle=css(base);g.fillRect(0,0,W,H);b.fillStyle='#808080';b.fillRect(0,0,W,H);
  const tones=[mixc(base,'#000',.25),mixc(base,'#fff',.18),mixc(base,'#c8443a',.35)];
  for(let i=0;i<(head?260:110);i++)soft(g,rn()*W,rn()*H,20+rn()*70,tones[i%3],.1);
  for(let i=0;i<(head?9000:2400);i++){const v=rn()<.5?96:160;b.fillStyle=`rgba(${v},${v},${v},.28)`;b.fillRect(rn()*W,rn()*H,2,2)}
  const reg=head?()=>{const x=(rn()*2-1)*.85;return px(x,Math.max(-.95,Math.min(.9,.55-rn()*1.45))*Math.sqrt(1-x*x))}:()=>[rn()*W,rn()*H];
  if(has('hives'))for(let i=0;i<(head?15:20);i++){const [x,y]=reg(),r=15+rn()*24;g.filter='blur(6px)';g.fillStyle='#d9483daa';blob(g,x,y,r*1.4,1.15);g.filter='blur(2px)';g.fillStyle='#eda795dd';sd-=0;blob(g,x,y,r*.9,1.15);b.filter='blur(4px)';b.fillStyle='#ececec';blob(b,x,y,r,1.15);g.filter=b.filter='none'}
  if(has('rash')){g.filter='blur(3px)';for(let i=0;i<120;i++){const [x,y]=reg();g.fillStyle=`rgba(${196+rn()*24|0},${66+rn()*24|0},58,${.22+rn()*.33})`;blob(g,x,y,5+rn()*14)}g.filter='none'}
  if(has('bruise')){const at=head?[px(-.5,-.2),px(.3,.45)]:Array.from({length:7},()=>[rn()*W,H*(.2+rn()*.75)]);at.forEach(([x,y],i)=>{const c=['#4b2a5c','#6d3a6b','#7f7a35','#5a3f78','#8a7d45'][i%5];g.filter='blur(9px)';g.fillStyle=c+'88';blob(g,x,y,head?38:34+rn()*16,1.2);g.filter='blur(5px)';g.fillStyle=c+'66';blob(g,x+6,y-4,head?20:18,1);g.filter='none'})}
  if(!head){g.filter='blur(2px)';g.strokeStyle=css(mixc(base,'#4a7f8c',.28))+'55';g.lineWidth=5;for(let i=0;i<3;i++){g.beginPath();g.moveTo(W*(.4+i*.1),0);g.bezierCurveTo(W*(.3+i*.15),H*.3,W*(.6-i*.05),H*.6,W*(.42+i*.09),H);g.stroke()}g.filter='none';
    if(has('petechiae'))for(let i=0;i<300;i++){g.fillStyle=`rgba(138,22,34,${.5+rn()*.4})`;g.beginPath();g.arc(rn()*W,H*(.35+rn()*.65),1.2+rn()*1.8,0,7);g.fill()}}
  else{
    const line=(q,pts,w,c)=>{q.strokeStyle=c;q.lineWidth=w;q.lineCap='round';q.beginPath();pts.forEach((p,i)=>{const [x,y]=px(...p);q[i?'lineTo':'moveTo'](x,y)});q.stroke()};
    const pain=L.mood==='pain',warm=has('flush')?.6:has('pale')?0:.22;
    for(const s of[-1,1]){soft(g,...px(s*.48,-.17),95,'#cf4a3c',warm);soft(g,...px(s*L.F.ex,0),62,'#5b3340',has('pale')||has('jaundice')||L.old?.34:.18);soft(g,...px(s*L.F.ex,.16),62,'#6b4438',.24);soft(g,...px(s*.075*L.F.nw,L.F.nl-.055),13,'#2a100c',.85)}
    soft(g,...px(0,-.17),44,'#cf4a3c',warm*.7);if(has('flush'))soft(g,...px(0,.5),150,'#cf4a3c',.28);if(has('xanth'))for(const s of[-1,1]){g.filter='blur(2px)';g.fillStyle='#efc548f0';for(const [x,y,r] of[[.2,.175,14],[.25,.195,11],[.215,.035,11]]){const [X,Y]=px(s*x,y);blob(g,X,Y,r*.7,1.7);b.filter='blur(3px)';b.fillStyle='#d8d8d8';blob(b,X,Y,r*.7,1.7);b.filter='none'}g.filter='none'}
    {const F=L.F,n=Math.round(170*F.bt*(L.sex==='f'?.8:1)),x0=F.ex-.21*F.br,bc=L.old||F.grey>.4?'#8d8681aa':'#1b1311bb';for(const s of[-1,1])for(let i=0;i<n;i++){const u=rn(),x=x0+u*.42*F.br,y=.285+F.by+Math.sin(u*2.5)*F.ba+(pain?(1-u)**2*.05-u*.03:0)+(rn()-.5)*.045*(.55+.45*F.bt)*(1-u*.65);line(g,[[s*x,y],[s*(x+.03+u*.02),y+.022-u*.04]],2.2,bc)}
    if(F.mole)soft(g,...px(...F.mole),7,'#2b1510',.9)}
    b.filter='blur(2px)';if(pain){for(const s of[-1,1])line(b,[[s*.045,.27],[s*.03,.37]],5,'#3a3a3a');for(const y of[.45,.53])line(b,[[-.24,y-.015],[-.08,y+.012],[.08,y+.012],[.24,y-.015]],4,'#4c4c4c')}
    if(L.old)for(const s of[-1,1]){for(let i=0;i<4;i++)line(b,[[s*.5,.11-i*.025],[s*(.6+i*.01),.16-i*.06]],3.4,'#444');line(b,[[s*.2,-.02],[s*.33,-.055],[s*.46,-.02]],3.4,'#444');line(b,[[s*.17,-.24],[s*.27,-.37],[s*.29,-.48]],6,'#303030')}b.filter='none';
    const lc=has('redlips')?'#c01f28':has('blue')?'#75586f':has('pale')?'#b38a82':has('lips')?'#b25a57':css(mixc('#a24a45',base,.28)),dn=pain?-.03:.012,sw=has('lips')?1.35:1;
    g.filter='blur(2px)';g.fillStyle=lc;for(const up of[1,0]){const a=[],c=[];for(let i=0;i<=24;i++){const hw=.235*L.F.mw,x=(i/24-.5)*2*hw,u=Math.max(0,1-(x/hw)**2),m=-.443+dn*(1-u);a.push([x,m]);c.push([x,up?m+sw*L.F.lu*(.062*Math.sqrt(u)-.016*Math.exp(-((x/.03)**2))):m-sw*L.F.ll*.085*Math.sqrt(u)])}g.beginPath();a.concat(c.reverse()).forEach((p,i)=>{const [x,y]=px(...p);g[i?'lineTo':'moveTo'](x,y)});g.fill()}
    g.filter='blur(1px)';line(g,Array.from({length:21},(_,i)=>{const x=(i/20-.5)*.45*L.F.mw;return[x,-.443+dn*(x/(.235*L.F.mw))**2]}),4,'#4a1c1c');g.filter='none';
    const cr=has('redlips')||has('dry');for(let i=0;i<34;i++){const x=(rn()-.5)*.38,y=-.41-rn()*.1;line(g,[[x,y],[x+.004,y-.03]],cr?2.3:1.1,has('redlips')?'#5d0a10aa':'#5d2a2a66');line(b,[[x,y],[x+.004,y-.03]],2,'#555')}
    if(L.sex!=='f'&&!L.child){const B=L.F.beard,al=B==='stubble'||B==='full'?.42:.12;for(let i=0;i<2600;i++){const x=(rn()-.5)*1.15,y=-.3-rn()*.62;if((Math.abs(x)<.25&&y>-.56&&y<-.36)||x*x+y*y>.97)continue;const [X,Y]=px(x,y);g.fillStyle=`rgba(25,20,22,${al})`;g.fillRect(X,Y,1.7,2.6)}
      const hc=()=>rn()<L.F.grey?'#b9b3abcc':'#17100ecc',hairs=(n,f)=>{for(let i=0;i<n;i++){const q=f();if(!q||q[0]**2+q[1]**2>.95)continue;const [x,y,dx,dy]=q;line(g,[[x,y],[x+dx,y+dy]],2,hc())}},mw=L.F.mw;
      if(B&&B!=='stubble')hairs(B==='goatee'?330:620,()=>{const x=(rn()*2-1)*.225*mw,top=-.3-.05*Math.abs(x)/.2,y=top-rn()*(.075-.02*Math.abs(x)/.2);return Math.abs(x)<.006?null:[x,y,Math.sign(x)*.018,-.022]});
      if(B==='goatee'||B==='full')hairs(B==='full'?700:620,()=>{const y=-.575-rn()*.3,x=(rn()+rn()-1)*(.24-.3*Math.abs(y+.68));return[x,y,(rn()-.5)*.012,-.028]});
      if(B==='full')hairs(2600,()=>{const a=.24+rn()*.6,lo=-.25-.38*(1-(a-.24)/.6)**1.2,y=lo-rn()*(.36-.1*a);return[(rn()<.5?-1:1)*a,y,(rn()-.5)*.012,-.03]})}}
  if(has('sweat'))for(let i=0;i<(head?230:60);i++){const [x,y]=reg(),r=1.8+rn()*4.2,k=b.createRadialGradient(x,y,0,x,y,r);k.addColorStop(0,'#fff');k.addColorStop(1,'#80808000');b.fillStyle=k;b.beginPath();b.arc(x,y,r,0,7);b.fill();g.fillStyle='rgba(255,255,255,.15)';g.beginPath();g.arc(x,y,r*.7,0,7);g.fill()}
  const tc=new T.CanvasTexture(C),tb=new T.CanvasTexture(B);tc.colorSpace=T.SRGBColorSpace;tc.anisotropy=tb.anisotropy=4;
  return PM({map:tc,bumpMap:tb,bumpScale:has('hives')?3:1.6,roughness:has('sweat')?.32:.6,clearcoat:has('sweat')?.7:0,clearcoatRoughness:.22,sheen:.3,sheenRoughness:.6,sheenColor:new T.Color('#ff9c80')})}

function cloth(c,rep=2){const t=paint(256,256,(g,w)=>{g.fillStyle='#808080';g.fillRect(0,0,w,w);g.filter='blur(7px)';for(let i=0;i<34;i++){g.strokeStyle=i%2?'#c4c4c4':'#454545';g.lineWidth=5+rn()*8;const x=rn()*w,y=rn()*w;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+rn()*60-30,y+40,x+rn()*110-55,y+rn()*100);g.stroke()}});t.colorSpace=T.NoColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep,rep);return M(c,{bumpMap:t,bumpScale:3,roughness:.9})}
function strands(c){const t=paint(1024,256,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let i=0;i<1700;i++){g.strokeStyle=css(mixc(c,rn()<.3?'#8a6b55':'#000',rn()*.35))+'aa';g.lineWidth=1+rn()*2;const x=rn()*w;g.beginPath();g.moveTo(x,0);g.quadraticCurveTo(x+rn()*16-8,h/2,x+rn()*26-13,h);g.stroke()}});return M('#fff',{map:t,bumpMap:t,bumpScale:2,roughness:.5,side:T.DoubleSide})}

// tube whose radius changes along a curve
function tube(p,pts,rad,m,n=26){const c=new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a)),false,'centripetal'),geo=new T.TubeGeometry(c,n,1,18),P=geo.attributes.position,q=new T.Vector3(),o=new T.Vector3();
  for(let i=0;i<=n;i++){const u=i/n,f=u*(rad.length-1),k=Math.min(rad.length-2,Math.floor(f)),r=rad[k]+(rad[k+1]-rad[k])*ss(0,1,f-k);c.getPointAt(u,o);for(let j=0;j<=18;j++){const id=i*19+j;q.fromBufferAttribute(P,id).sub(o).multiplyScalar(r).add(o);P.setXYZ(id,q.x,q.y,q.z)}}geo.computeVertexNormals();return add(p,geo,m)}
// smooth rings: [height, half width, half depth, z offset]
function loft(p,rings,m,fold=0){const n=48,R=[];for(let i=0;i<rings.length-1;i++)for(let k=0;k<6;k++){const e=k/6;R.push(rings[i].map((v,q)=>{const a=(rings[i-1]||rings[i])[q],b=rings[i+1][q],c=(rings[i+2]||rings[i+1])[q];return .5*(2*v+(b-a)*e+(2*a-5*v+4*b-c)*e*e+(3*v-a-3*b+c)*e*e*e)}))}R.push(rings[rings.length-1]);
  const P=[],U=[],I=[];R.forEach((r,i)=>{for(let j=0;j<=n;j++){const a=j/n*2*Math.PI,x=Math.sin(a),z=Math.cos(a),k=1+fold*Math.sin(a*11+1)*(1-i/R.length);P.push(Math.sign(x)*Math.abs(x)**.86*r[1]*k,r[0],Math.sign(z)*Math.abs(z)**.9*r[2]*k+r[3]);U.push(j/n*2,i/R.length*1.5)}});
  for(let i=0;i<R.length-1;i++)for(let j=0;j<n;j++){const a=i*(n+1)+j,b=a+n+1;I.push(a,a+1,b,b,a+1,b+1)}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(P,3));geo.setAttribute('uv',new T.Float32BufferAttribute(U,2));geo.setIndex(I);geo.computeVertexNormals();return add(p,geo,m)}
function ballGeo(f,nx,ny){const geo=new T.SphereGeometry(1,nx,ny,-Math.PI/2,Math.PI*2),P=geo.attributes.position;
  for(let i=0;i<P.count;i++)P.setXYZ(i,...f(P.getX(i),P.getY(i),P.getZ(i)));geo.computeVertexNormals();const N=geo.attributes.normal;
  for(let i=0;i<=ny;i++){const a=i*(nx+1),b=a+nx,v=[0,1,2].map(k=>N.array[a*3+k]+N.array[b*3+k]),l=Math.hypot(...v)||1;for(const q of[a,b])N.setXYZ(q,v[0]/l,v[1]/l,v[2]/l)}return geo}
// hair or headscarf: a shell over the head that tucks in at its edge
function shell(hd,L,m,edge,thick,wave){
  const geo=ballGeo((x,y,z)=>{const k=ss(-.015,.13,edge(x,y,z)),[X,Y,Z]=skull(L,x,y,z,true),a=Math.atan2(x,z),t=1+thick*k-.022*(1-k)+wave*k*(.5*Math.sin(a*19+y*5)+.6*Math.sin(a*7+y*3));return[X*t,Y*t,Z*t]},140,100);
  const P=new T.SphereGeometry(1,140,100,-Math.PI/2,Math.PI*2).attributes.position,id=geo.index.array,keep=[];for(let i=0;i<id.length;i+=3)if([0,1,2].some(q=>edge(P.getX(id[i+q]),P.getY(id[i+q]),P.getZ(id[i+q]))>-.05))keep.push(id[i],id[i+1],id[i+2]);geo.setIndex(keep);return add(hd,geo,m)}

function eyeMat(L){const has=q=>L.signs.includes(q);return PM({roughness:.12,clearcoat:1,clearcoatRoughness:.04,map:paint(1024,512,(g,w,h)=>{
  g.fillStyle=has('jaundice')?'#ecc945':has('redeye')?'#f3c9c1':L.old?'#efe6d8':'#f6f3ee';g.fillRect(0,0,w,h);const cx=w/2,cy=h/2;
  for(let i=0;i<(has('redeye')?230:30);i++){let a=rn()*6.283,r=170+rn()*60;g.strokeStyle=`rgba(${185+rn()*25|0},22,28,${has('redeye')?.35+rn()*.5:.2})`;g.lineWidth=1+rn()*(has('redeye')?2.6:1);g.beginPath();g.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);for(let k=0;k<8&&r>92;k++){r-=9+rn()*10;a+=(rn()-.5)*.17;g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}g.stroke()}
  g.filter='blur(3px)';g.fillStyle='#1d0f09';g.beginPath();g.arc(cx,cy,71,0,7);g.fill();g.filter='none';const k=g.createRadialGradient(cx,cy,20,cx,cy,67);k.addColorStop(0,'#80502b');k.addColorStop(.75,'#4e2d18');k.addColorStop(1,'#1d100a');g.fillStyle=k;g.beginPath();g.arc(cx,cy,67,0,7);g.fill();
  for(let i=0;i<130;i++){const a=rn()*6.283;g.strokeStyle=rn()<.5?'#a06c3d66':'#2a160a77';g.lineWidth=1.6;g.beginPath();g.moveTo(cx+Math.cos(a)*27,cy+Math.sin(a)*27);g.lineTo(cx+Math.cos(a)*61,cy+Math.sin(a)*61);g.stroke()}
  if(has('arcus')){g.strokeStyle='#e6e8e2';g.lineWidth=14;g.filter='blur(1.5px)';g.beginPath();g.arc(cx,cy,60,0,7);g.stroke();g.filter='none'}g.fillStyle='#050303';g.beginPath();g.arc(cx,cy,26,0,7);g.fill()})})}

function hand(p,at,dir,up,mat,c,puff){const h=new T.Group(),z=new T.Vector3(...dir).normalize(),y=new T.Vector3(...up),x=new T.Vector3().crossVectors(y,z).normalize();y.crossVectors(z,x);
  h.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));h.position.set(...at);h.name='hand';p.add(h);
  const q=puff?1.25:1,s=at[0]<0?-1:1,tips=[];orb(h,mat,0,0,.032,[.036*q,.0165*q,.05]);
  for(let k=0;k<4;k++){const X=(k-1.5)*.0168,l=[.052,.062,.059,.046][s<0?3-k:k];tube(h,[[X,.002,.06],[X*1.1,.004-c*.006,.062+l*.5],[X*1.14,-c*.02,.062+l*(1-c*.25)],[X*1.14,-c*.034,.062+l*(1.3-c*.6)]],[.0098*q,.0092*q,.0085*q,.0055],mat,12);
    const n=orb(h,PM({color:'#e2a294',roughness:.25,clearcoat:.6}),X*1.14,-c*.024+.0072,.062+l*(1.14-c*.46),[.0054,.0026,.0078],12);n.rotation.x=c*.6;tips.push(n)}
  tube(h,[[-s*.026,0,.012],[-s*.047,-.003,.036],[-s*.053,-.008,.068]],[.013*q,.011*q,.0065],mat,10);h.userData.tips=tips;return h}

export function person(L0){
  const L={style:'short',signs:[],pose:'rest',...L0};L.F=L0.F||features(L);const F=L.F,has=q=>L.signs.includes(q),g=new T.Group(),u=new T.Group(),hd=new T.Group();g.add(u);
  let col=new T.Color(L.skin);if(has('jaundice'))col.lerp(new T.Color('#cf9f2a'),.34);if(has('pale'))col.lerp(new T.Color('#e2ccb2'),.27);if(has('blue'))col.lerp(new T.Color('#9a94a8'),.12);
  const face=skin(L,col,HW,HH,true),arm=skin(L,col,512,512,false),sh=cloth(L.shirt),pt=cloth(L.pants,3),scarf=L.style==='tudung',shoe=M('#2a2f31',{roughness:.5});
  const palm=has('redhands')?PM({color:mixc(col,'#cf3e36',.5),bumpMap:arm.bumpMap,bumpScale:1,roughness:.5}):arm;
  loft(g,[[.4,.15,.13,-.02],[.46,.178,.15,-.01],[.54,.172,.135,0],[.62,.14,.11,0]],pt);
  const shins=[];for(const s of[-1,1]){tube(g,[[s*.085,.5,-.02],[s*.105,.515,.2],[s*.12,.5,.42]],[.088,.083,.066],pt);const k=new T.Group();k.position.set(s*.12,.49,.42);g.add(k);orb(k,pt,0,.003,0,[.067,.067,.067]);tube(k,[[0,0,.004],[0,-.16,.028],[0,-.38,.012]],[.062,.058,.046],pt);orb(k,shoe,0,-.435,.07,[.043,.036,.115]);shins.push(k)}
  const fw=L.sex==='f',W=fw?.9:1,lean=L.lean||0;u.position.set(0,.52,0);u.rotation.x=lean;
  const top=[[.375,.185*W,.1,-.002],[.425,.158*W,.082,-.006],[.462,.1,.066,-.006],[.485,.058,.056,-.004]];
  const tor=loft(u,has('obese')?[[-.03,.2,.16,.02],[.05,.222,.2,.045],[.14,.218,.205,.052],[.24,.198,.168,.03],[.31,.186,.135,.012],[.375,.186,.108,0],[.425,.16,.086,-.006],[.462,.1,.068,-.006],[.485,.058,.056,-.004]]:has('thin')?[[-.03,.135,.098,0],[.07,.125,.092,.004],[.18,.132,.092,.004],[.29,.152,.096,.002],[.375,.168,.088,-.002],[.425,.15,.076,-.006],[.462,.095,.062,-.006],[.485,.055,.053,-.004]]:has('belly')?[[-.03,.17,.135,.01],[.05,.185,.185,.055],[.14,.18,.205,.075],[.24,.16,.15,.035],[.31,.163,.122,.01],...top]:[[-.03,.165*W,.118,0],[.07,.15*W,.112,.005],[.18,.158*W,.112,.004],[.29,.178*W,.116,.004],...top],sh);
  tube(u,[[0,.44,-.012],[0,.53,-.004],[0,.64,.004]],[.056,.047,.052],arm,12);
  if(!scarf){const k=add(u,new T.TorusGeometry(.056,.0075,10,40),M(mixc(L.shirt,'#000',.2)),0,.483,-.003);k.rotation.x=Math.PI/2-.06}
  if(has('goitre'))orb(u,arm,0,.53,.019,[.057,.05,.046],36);
  const mid=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),rest=s=>({e:[s*.262,.17,.05],h:[s*.115,.125+lean*.3,.285],d:[-s*.18,-.1,1],n:[0,1,0],c:.45});
  const POSE={rest,
    chest:s=>s<0?{e:[-.285,.15,.13],h:[-.085,.275,.155],d:[1,.22,.02],n:[0,.1,1],c:1.05}:rest(s),
    belly:s=>({e:[s*.29,.17,.07],h:[s*.115,s<0?.12:.085,.165],d:[-s,-.12,.1],n:[0,.15,1],c:.35}),
    ruq:s=>s<0?{e:[-.29,.16,.08],h:[-.15,.15,.14],d:[1,-.08,.15],n:[0,.1,1],c:.35}:rest(s),
    temple:s=>s<0?{e:[-.285,.4,.2],h:[-.163,.64,.115],d:[.18,1,-.35],n:[-1,.15,.35],c:.35}:rest(s),
    throat:s=>s<0?{e:[-.27,.26,.17],h:[-.09,.45,.12],d:[.85,.5,-.18],n:[-.1,.1,1],c:.5}:{e:[.275,.17,.09],h:[.1,.3,.16],d:[-1,.2,.03],n:[0,.1,1],c:.4},
    limp:s=>({e:[s*.24,.17,0],h:[s*.2,.075,.2],d:[s*.12,-.3,1],n:[s*.5,1,0],c:.6})};
  const arms={};for(const nm of new Set(['rest',L.pose])){const A=new T.Group();u.add(A);arms[nm]=A;for(const s of[-1,1]){const q=POSE[nm](s),a=[s*(scarf?.1:.15*W),scarf?.385:.402,-.008],b=[s*.2*W,.355,0];
    tube(A,[a,b,q.e,mid(q.e,q.h,.55),q.h],scarf?[.062,.056,.047,.041,.036]:[.05,.043,.036,.031,.0235],scarf?sh:arm,36);if(!scarf){tube(A,[[s*.09,.39,-.006],[s*.15*W,.392,-.006],[s*.2*W,.35,.002],mid(b,q.e,.66)],[.05,.06,.06,.057],sh,22)}
    orb(A,scarf?sh:arm,...q.h,scarf?[.034,.034,.034]:[.0232,.0232,.0232],16);const H=hand(A,q.h,q.d,q.n,palm,q.c,has('redhands'));H.userData.y=H.position.y;if(s<0)A.userData.tips=H.userData.tips}}
  if(L.pose!=='rest')arms.rest.visible=false;
  hd.position.set(0,.715,.022);u.add(hd);add(hd,ballGeo((x,y,z)=>skull(L,x,y,z),220,170),face);
  if(!scarf)for(const s of[-1,1]){const e=new T.Group();e.position.set(s*(L.child?.126:.118)*F.w,-.004,-.006);e.scale.setScalar(F.ear);hd.add(e);add(e,new T.TorusGeometry(.0205,.0062,10,26),arm,0,0,0,[1,1.3,1]).rotation.y=Math.PI/2-s*.45;orb(e,arm,0,-.002,.002,[.007,.022,.016])}
  // eyes with lids, lashes and an inner lower lid that shows when you pull it down
  const lids=[],lows=[],em=eyeMat(L),lm=M(mixc(col,'#000',.06),{roughness:.6}),r=.0205*(L.child?1.12:1)*F.ez;
  for(const s of[-1,1]){const p=front(L,s*F.ex,.1),e=new T.Group();e.position.set(p[0],p[1],p[2]-.0125);e.rotation.y=s*.1;e.rotation.z=s*F.et;hd.add(e);
    add(e,new T.SphereGeometry(r,40,28),em).rotation.y=-Math.PI/2;
    const up=add(e,new T.SphereGeometry(r*1.075,36,16,0,Math.PI*2,0,Math.PI/2),lm);up.userData.open=has('puffy')||has('drowsy')?-.08:has('goitre')?-.68:(L.mood==='pain'?-.27:-.42)+F.eo;lids.push(up);
    const ln=add(up,new T.TorusGeometry(r*1.08,.0011,6,30,Math.PI*.8),M('#120c0b'));ln.rotation.set(Math.PI/2,0,Math.PI*.1);
    const lo=add(e,new T.SphereGeometry(r*1.07,36,16,0,Math.PI*2,Math.PI/2,Math.PI/2),lm);lows.push(lo);
    const cj=add(lo,new T.TorusGeometry(r*1.012,.0014,8,30,Math.PI*.8),PM({color:has('pale')?'#ecd9cd':has('redeye')?'#c04440':'#cc7a70',roughness:.2,clearcoat:.8}));cj.rotation.set(Math.PI/2,0,Math.PI*.1)}
  // a mouth that opens: lips, teeth, tongue
  const mp=front(L,0,-.443),mo=new T.Group();mo.position.set(0,mp[1],mp[2]-.0035);mo.rotation.x=.12;hd.add(mo);mo.visible=false;
  const cav=orb(mo,new T.MeshBasicMaterial({color:'#2a0808'}),0,0,0,[1,1,1]);cav.castShadow=false;
  const ring=add(mo,new T.TorusGeometry(1,.13,14,44),PM({color:has('redlips')?'#ad2a2e':has('blue')?'#7a5b70':has('pale')?'#b48c84':'#a5504a',roughness:.38,clearcoat:.35}),0,0,.003);
  const teeth=add(mo,new T.CapsuleGeometry(.003,.026,4,10),PM({color:'#f1ebdc',roughness:.2,clearcoat:.6}),0,.009,.004,[1.25,1,.8]);teeth.rotation.z=Math.PI/2;
  const sb=has('strawberry'),tt=paint(256,256,(q,w)=>{q.fillStyle=sb?'#d8232f':'#c9706c';q.fillRect(0,0,w,w);for(let i=0;i<(sb?620:300);i++){q.fillStyle=sb?(rn()<.6?'#ff8c86':'#8d0d18'):'#dd9a93';q.beginPath();q.arc(rn()*w,rn()*w,sb?1.5+rn()*2.5:1.2,0,7);q.fill()}});
  const tongue=orb(mo,PM({map:tt,bumpMap:tt,bumpScale:sb?4:1,roughness:.25,clearcoat:.7}),0,-.009,.004,[.019,.007,.012]);
  const gum=has('gum')?add(mo,new T.CapsuleGeometry(.0017,.026,4,8),M('#9c0f16',{roughness:.2}),0,.0128,.006):null;if(gum)gum.rotation.z=Math.PI/2;
  if(has('drool')){const w=PM({color:'#f3fbff',roughness:.02,transparent:true,opacity:.55,clearcoat:1}),a=front(L,.11,-.5),c=front(L,.12,-.7);tube(hd,[a,[(a[0]+c[0])/2,(a[1]+c[1])/2,(a[2]+c[2])/2+.002],c,[c[0],c[1]-.032,c[2]-.001]],[.0042,.0034,.0036,.0018],w,18);orb(hd,w,c[0],c[1]-.034,c[2]-.001,[.0045,.0065,.0045],14)}
  if(L.pose==='temple'){const pts=[];for(let i=0;i<8;i++){const p=front(L,-.74+i*.02+(i%2?.013:-.013),-.03+i*.06);pts.push([p[0]*.994,p[1],p[2]*.994])}tube(hd,pts,[.0016,.0034,.0038,.0036,.003,.0012],PM({color:mixc(col,'#a8423e',.26),roughness:.5}),40)}
  if(scarf){const m=cloth(L.tudung,3);m.side=T.DoubleSide;const open=L.pose==='temple'?.86:.73;shell(hd,L,m,(x,y,z)=>z<=0?1:Math.hypot(x/(open===.86?.86:F.open),(y+.12)/(y>-.12?.66:.8))-1,.13,.012);
    loft(u,[[.24,.2,.165,.005],[.33,.205,.15,0],[.42,.168,.12,0],[.5,.115,.105,.004],[.565,.096,.098,.008],[.62,.1,.1,.012]],m,.05)}
  else{const lg=L.style==='long',H=F.hair;sd=77;const m=strands(css(mixc(L.hair||'#15110f','#b5b0aa',L.old?0:F.grey)));
    // where the front hairline sits, for each cut
    const line=(x,a)=>{const side=.5*ss(.62,.98,a);return H==='fringe'?.36+.03*Math.sin(x*26)+.05*a-.32*ss(.6,.95,a):H==='side'?.6+.2*x*(F.et>0?1:-1)-.2*a*a-side*.8:H==='recede'?.79-.12*g2(a,0,0,0,.16,1)*1.2-.16*ss(.45,.9,a)-side*.95:H==='spike'?.6+.035*Math.abs(Math.sin(x*17))-.16*a*a-side:H==='part'?.68-.3*a-.3*side:H==='bun'||H==='pony'||H==='pigtail'?.56-.1*a*a-side*.75:.6-.18*a*a-.02*Math.sin(x*21)-side},
      thick={buzz:.028,curly:.135,spike:.12,bald:.045,recede:.05,side:.1,fringe:.1,bun:.075,pony:.07,pigtail:.055}[H]||(lg?.1:.085),wave={curly:.055,buzz:.004,bun:.008,pony:.008,pigtail:.008,spike:.04}[H]||.02;
    shell(hd,L,m,(x,y,z)=>{const a=Math.abs(x),lim=z>.12?line(x,a):z>-.12?.12-(.12-z)*1.6:-.42;let e=y-lim;if(H==='bald')e=Math.min(z>.2?-.2:y-lim,.42-y+.25*Math.max(0,-z-.6));return e},thick,wave);
    const back=(y,rr)=>orb(hd,m,0,y,-.135,rr);
    if(H==='curly')for(let i=0;i<70;i++){const a=rn()*6.283,y=.52+rn()*.42,q=Math.sqrt(1-y*y),x=Math.sin(a)*q,z=Math.cos(a)*q;if(z>.12&&y<.72)continue;const p=skull(L,x,y,z,true);orb(hd,m,p[0]*1.11,p[1]*1.11,p[2]*1.11,[.02,.017,.02],10)}
    if(H==='bun')orb(hd,m,0,.19*F.h,-.045,[.052,.045,.05]);
    if(H==='pony'){back(.06,[.03,.03,.03]);tube(hd,[[0,.065,-.15],[.05,.03,-.19],[.1,-.07,-.15],[.115,-.2,-.07]],[.026,.034,.032,.008],m,24)}
    if(H==='pigtail')for(const s of[-1,1]){orb(hd,M('#d2577a'),s*.128,.02,-.03,[.016,.016,.016],12);tube(hd,[[s*.128,.02,-.03],[s*.172,-.015,-.022],[s*.172,-.09,-.012],[s*.155,-.14,-.005]],[.018,.03,.026,.006],m,20)}
    if(lg&&!['bun','pony','pigtail'].includes(H)){const hh=H==='bob'?.19:.3,c=add(hd,new T.CylinderGeometry(.118,H==='bob'?.136:.14,hh,60,8,true,Math.PI*.42,Math.PI*1.16),m,0,.015-hh/2,-.022),P=c.geometry.attributes.position;for(let i=0;i<P.count;i++){const a=Math.atan2(P.getX(i),P.getZ(i)),k=(1+.035*Math.sin(a*13)+.02*Math.sin(a*29))*F.w;P.setX(i,P.getX(i)*k);P.setZ(i,P.getZ(i)*k);if(P.getY(i)<.01-hh/2)P.setY(i,P.getY(i)+.02*Math.sin(a*9))}c.geometry.computeVertexNormals()}}
  // glasses come off when you look at the eyes
  let glass=null;if(F.glass){glass=new T.Group();hd.add(glass);const fm=M(['#1d1a19','#5a3a22','#7d8184'][Math.floor(F.w*997)%3],{roughness:.35}),R0=.0335,zs=front(L,F.ex,.1)[2]+.03,ye=front(L,F.ex,.1)[1],xe=front(L,F.ex,.1)[0];
    for(const s of[-1,1]){const n=F.glass==='round'?40:4,g0=new T.TorusGeometry(F.glass==='round'?R0*.94:R0*1.2,.0021,8,n);if(n===4)g0.rotateZ(Math.PI/4);add(glass,g0,fm,s*xe,ye,zs,n===4?[1,.8,1]:null);tube(glass,scarf?[[s*(xe+R0*.9),ye+.006,zs-.002],[s*(xe+R0*1.15),ye+.006,zs-.012],[s*(xe+R0*1.25),ye+.005,zs-.04]]:[[s*(xe+R0*.9),ye+.006,zs-.002],[s*.119*F.w,ye+.006,zs-.07],[s*.121*F.w,ye+.002,.0]],[.002,.002,.002],fm,10)}
    tube(glass,[[-xe+R0*.85,ye+.006,zs],[0,ye+.011,zs+.003],[xe-R0*.85,ye+.006,zs]],[.0019,.0019,.0019],fm,8)}
  if(has('bundle')&&L.baby){const b=person(L.baby),bh=b.userData.hd,w=cloth('#f4ead2',2),B=new T.Group();b.userData.lids.forEach(l=>l.rotation.x=-.22);b.userData.lows.forEach(l=>l.rotation.x=.36);
    B.position.set(.03,.235,.235);B.rotation.set(-.35,0,-1.12);u.add(B);bh.removeFromParent();bh.position.set(0,.17,0);bh.rotation.set(.1,.25,.1);bh.scale.setScalar(.66);B.add(bh);
    tube(B,[[0,-.21,.0],[0,-.12,0],[0,0,0],[0,.075,-.005]],[.035,.072,.083,.06],w,30);const f=add(B,new T.TorusGeometry(.062,.02,14,40),w,0,.09,.002);f.rotation.x=Math.PI/2;const s=tube(B,[[-.07,.07,.045],[0,0,.083],[.075,-.07,.035]],[.006,.009,.006],M('#8cc0b0'),20);g.userData.babyHead=bh}
  if(L.child){g.scale.setScalar(.72);hd.scale.setScalar(1.22)}
  g.userData={babyHead:g.userData.babyHead,glass,L,u,hd,lids,lows,mo,cav,ring,teeth,tongue,gum,tor,arms,shins,tips:arms[L.pose].userData.tips,resttips:arms.rest.userData.tips,hands:Object.values(arms).flatMap(A=>A.children.filter(o=>o.name==='hand')),open:0,pull:0,tremor:has('tremor')};
  return g}

// Moves one person. o: time, breathing rate, distress 0-1, focus, seconds since focus, talking, refill seconds, weak
export function animate(d,o){
  const {t}=o,ph=(t*o.rate/60)%1,br=ph<.4?ss(0,1,ph/.4):1-ss(0,1,(ph-.4)/.6),work=Math.min(1,o.distress+Math.max(0,o.rate-20)/16)*(o.me?1:0),f=o.focus;
  d.tor.scale.z=1+br*(.035+work*.06);d.tor.scale.x=1+br*.012;d.u.position.y=.52+br*(.002+work*.011);
  const want=f==='mouth'?1:o.talking?.16+.3*Math.abs(Math.sin(t*11)*Math.sin(t*5.3+1)):work>.55?.24+br*.12:0;d.open+=(want-d.open)*(f==='mouth'?.12:.45);
  const q=d.open,w=.027-q*.004;d.mo.visible=q>.05;d.cav.scale.set(w,.004+q*.019,.006);d.ring.scale.set(w+.0015,.0055+q*.0195,.026);d.teeth.position.y=.001+q*.0125;d.teeth.visible=q>.2;d.tongue.position.y=-q*.0105;d.tongue.position.z=.002+q*.004;d.tongue.scale.set(.0195,.003+q*.0075,.012+q*.004);if(d.gum){d.gum.position.y=.0045+q*.0125;d.gum.visible=q>.4}
  const eye=f==='eyes';if(d.glass)d.glass.visible=!eye;d.pull+=((eye&&o.since>.8?1:0)-d.pull)*.09;const bl=!eye&&(t+(o.me?0:1.3))%4.3<.13;d.lids.forEach(l=>l.rotation.x=bl?.42:l.userData.open+o.distress*.25);d.lows.forEach(l=>l.rotation.x=(d.L.signs.includes('puffy')?.2:.36)+d.pull*.36);
  const near=eye||f==='mouth',sway=o.distress>.5?Math.sin(t*1.1)*.03:0;d.hd.rotation.set(-d.u.rotation.x*.8+(f?0:o.distress*.2+(d.L.signs.includes('drowsy')?.16+Math.sin(t*.5)*.07:0))+Math.sin(t*.7)*.012+(o.talking?Math.sin(t*4)*.02:0),f?0:Math.sin(t*.45)*.05,near?0:o.distress*.09+sway);d.u.rotation.z=near?0:sway*.5;
  if(d.tremor)d.hands.forEach((h,i)=>h.position.y=h.userData.y+Math.sin(t*58+i)*.0018);
  if(!o.me)return;
  const c=f==='hands'&&o.since>.5?Math.max(0,1-Math.max(0,o.since-1.2)/o.crt):0;d.resttips.forEach((n,i)=>n.material.color.set(d.L.signs.includes('pale')?'#d9b3a4':'#e2a294').lerp(new T.Color('#fffdf6'),i===1||i===2?c:0));
  d.shins[0].rotation.x=-(f!=='neuro'?0:o.weak?.16*Math.max(0,Math.sin(o.since*2.2))+.01*Math.sin(t*40):1.15*ss(.5,1.6,o.since)*(1-ss(4,5,o.since)))}

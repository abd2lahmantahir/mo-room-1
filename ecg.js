// © 2026 Dr. Abdullah, MO Room 1. All rights reserved. Do not copy, re-upload or resell. BodyParts3D pictures: CC BY-SA 2.1 Japan.
// Draws a standard 12-lead ECG: 25 mm/s, 10 mm/mV, 3 rows of 4 leads plus a lead II rhythm strip.
// Only I, II and V1-V6 are modelled. III, aVR, aVL and aVF are calculated from I and II, as a real machine does.
(()=>{
const G=(t,c,w)=>Math.exp(-((t-c)**2)/(2*w*w)),sm=(a,b,t)=>{t=Math.max(0,Math.min(1,(t-a)/(b-a)));return t*t*(3-2*t)};
//        P    Q    R    S    T
const N={I:[.09,-.05,.65,-.12,.2],II:[.15,-.06,1.05,-.16,.3],V1:[.05,0,.2,-.95,-.04],V2:[.07,0,.42,-1.35,.36],V3:[.08,0,.8,-.95,.42],V4:[.09,-.05,1.35,-.5,.42],V5:[.09,-.08,1.25,-.22,.34],V6:[.09,-.08,.95,-.08,.26]};
const KIND={
 stemi:{st:{I:.07,II:-.08,V1:.24,V2:.36,V3:.42,V4:.32,V5:.1,V6:.02},t:{V1:.3,V2:.62,V3:.7,V4:.6,V5:.4,II:.12},q:{V2:-.12,V3:-.18,V4:-.15},r:{V1:.1,V2:.2,V3:.4,V4:.8}},
 lowk:{st:{I:-.04,II:-.07,V3:-.06,V4:-.08,V5:-.08,V6:-.06},tk:.14,u:{I:.05,II:.13,V1:.05,V2:.2,V3:.24,V4:.2,V5:.14,V6:.09}},
 child:{t:{V1:-.2,V2:-.18,V3:-.1},r:{V1:.75,V2:1}},
 highk:{p:.22,pr:-.07,qw:2,t:{I:.45,II:.85,V1:.35,V2:1.25,V3:1.4,V4:1.25,V5:.95,V6:.65},tw:.62,r:{V4:.9,V5:.85,V6:.7,II:.7,I:.45}},
 af:{af:1,p:0},
 rf:{pr:-.085,t:{V1:-.2,V2:-.18,V3:-.1},r:{V1:.75,V2:1}},
 normal:{}};
function beat(lead,t,rr,k){ // t in seconds from the R peak
  const b=N[lead],q=Math.sqrt(rr),tc=.295*q,g=x=>k[x]&&k[x][lead];
  const Q=k.qw||1,d=k.pr||0,W=k.tw||1,T=(g('t')??b[4])*(k.tk||1),st=g('st')||0,qa=g('q')??b[1],r=g('r')??b[2];
  let y=b[0]*(k.p??1)*(G(t,-.145+d,.019)+.6*G(t,-.122+d,.017))+qa*G(t,-.03*Q,.0085*Q)+r*G(t,0,.0105*Q)+b[3]*G(t,.03*Q,.0105*Q);
  y+=T*(t<tc?G(t,tc,.052*q*W):G(t,tc,.034*q*W));
  y+=st*sm(.028,.05,t)*(1-sm(tc-.01,tc+.09*q,t));
  if(g('u'))y+=g('u')*G(t,tc+.125,.028);
  return y}
function lead(name,t,beats,k){
  const w=l=>{let y=0;for(const [c,rr] of beats)if(t>c-.36&&t<c+.7)y+=beat(l,t-c,rr,k);return y};
  if(name==='III')return w('II')-w('I');if(name==='aVR')return-(w('I')+w('II'))/2;if(name==='aVL')return w('I')-w('II')/2;if(name==='aVF')return w('II')-w('I')/2;return w(name)}
window.drawECG=(hr,kind,label)=>{
  const mm=5,W=262*mm,H=132*mm,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),k=KIND[kind]||{};
  let seed=hr*77+kind.length;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  g.fillStyle='#fff6f3';g.fillRect(0,0,W,H);
  for(let i=0;i<=W/mm;i++){g.strokeStyle=i%5?'#f7d3cb':'#eb9f92';g.lineWidth=i%5?1:1.6;g.beginPath();g.moveTo(i*mm+.5,0);g.lineTo(i*mm+.5,H);g.stroke();if(i<=H/mm){g.beginPath();g.moveTo(0,i*mm+.5);g.lineTo(W,i*mm+.5);g.stroke()}}
  const rr=60/hr,beats=[];for(let t=-rr*.75;t<11;){const r=rr*(1+(rnd()-.5)*(k.af?.85:.035));beats.push([t,rr]);t+=r}
  g.fillStyle='#1c2324';g.font='600 17px Arial,sans-serif';g.fillText(label+'     Rate '+hr+'/min     25 mm/s     10 mm/mV',6*mm,5.4*mm);
  const rows=[['I','aVR','V1','V4'],['II','aVL','V2','V5'],['III','aVF','V3','V6'],['II']],x0=9*mm;
  const ph=rnd()*6;
  rows.forEach((r,ri)=>{const y0=(23+ri*31)*mm;g.strokeStyle='#15191b';g.lineJoin='round';g.lineWidth=2.1;
    g.beginPath();g.moveTo(2*mm,y0);g.lineTo(3*mm,y0);g.lineTo(3*mm,y0-10*mm);g.lineTo(7*mm,y0-10*mm);g.lineTo(7*mm,y0);g.lineTo(x0,y0);
    const n=250*mm;let nz=0;for(let i=0;i<=n;i++){const t=i/mm/25,l=r.length>1?r[Math.min(3,Math.floor(t/2.5))]:r[0];nz=nz*.6+(rnd()-.5)*.012;const v=lead(l,t,beats,k)+(k.af?(l==='V1'?.055:.028)*(Math.sin(t*39+ri)+.6*Math.sin(t*51.7+2*ri)+.5*Math.sin(t*31.3)):0)+Math.sin(t*1.5+ph+ri)*.02+nz;g.lineTo(x0+i,y0-v*10*mm)}g.stroke();
    r.forEach((l,i)=>{const x=x0+i*62.5*mm;g.font='700 21px Arial,sans-serif';g.fillText(l,x+6,y0-13*mm);if(i){g.lineWidth=2;g.beginPath();g.moveTo(x,y0-4*mm);g.lineTo(x,y0-7*mm);g.stroke();g.lineWidth=2.1}})});
  return c.toDataURL('image/png')};
})();

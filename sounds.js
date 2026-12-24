// © 2026 Dr. Abdullah, MO Room 1. All rights reserved. Do not copy, re-upload or resell. BodyParts3D pictures: CC BY-SA 2.1 Japan.
// Chest sounds, made from scratch. SOUND.make(type, breathsPerMin | pulse) -> samples at 22050 Hz
(()=>{
const SR=22050;let sd=1;const rn=()=>(sd=(sd*16807)%2147483647)/1073741823.5-1;
// band-limited noise (two high-pass and two low-pass steps)
function band(n,lo,hi){const o=new Float32Array(n),a=Math.exp(-2*Math.PI*hi/SR),b=Math.exp(-2*Math.PI*lo/SR);let l1=0,l2=0,h1=0,x1=0,h2=0,x2=0;for(let i=0;i<n;i++){const w=rn();l1+=(1-a)*(w-l1);l2+=(1-a)*(l1-l2);h1=b*(h1+l2-x1);x1=l2;h2=b*(h2+h1-x2);x2=h1;o[i]=h2}let m=0;for(const v of o)m+=v*v;m=Math.sqrt(m/n);for(let i=0;i<n;i++)o[i]/=m||1;return o}
const bell=(p,k=1)=>p<=0||p>=1?0:Math.sin(Math.PI*Math.pow(p,k))**.8;
function lungs(type,rr){sd=4242+type.length*97;const T=Math.max(1.7,Math.min(4.2,60/rr)),cyc=Math.max(3,Math.round(7.5/T)),n=Math.floor(SR*T*cyc),o=new Float32Array(n);
 const long=type==='long',in1=long?.26:.40,ex0=in1+.03,ex1=long?.97:type==='wheeze'?.95:.80;
 const A=band(n,130,620),B=band(n,100,380),C=band(n,420,1900);
 const G={normal:[.17,.075],wheeze:[.10,.05],silent:[.016,.008],quiet:[.030,.013],long:[.075,.055],stridor:[.10,.05],crackle:[.13,.06],deep:[.24,.19]}[type];
 let ph=0,p2=0,p3=0;
 for(let i=0;i<n;i++){const u=(i/SR%T)/T,I=bell(u/in1,1),E=bell((u-ex0)/(ex1-ex0),.62);let y=A[i]*G[0]*I+B[i]*G[1]*E;const t=i/SR;
  if(type==='wheeze'||type==='silent'){const k=type==='wheeze'?1:.05,f=430+26*Math.sin(t*5.1)-60*((u-ex0)/(ex1-ex0));ph+=2*Math.PI*f/SR;p2+=2*Math.PI*f*1.335/SR;p3+=2*Math.PI*f*1.72/SR;y+=k*E*(.115*(Math.sin(ph)+.32*Math.sin(2*ph))+.07*Math.sin(p2)+.035*Math.sin(p3)*(u>.6))+k*.022*I*Math.sin(p2)}
  if(type==='stridor'){const f=505+70*I+9*Math.sin(t*37);ph+=2*Math.PI*f/SR;let h=0;for(let j=1;j<=6;j++)h+=Math.sin(j*ph)/j;y+=I*(.10*h*(1+.25*Math.sin(t*170))+.05*C[i])+E*.018*C[i]}
  o[i]=y}
 if(type==='crackle')for(let c=0;c<cyc;c++)for(let k=0;k<17;k++){const at=Math.floor((c*T+T*in1*(.52+.46*(k/17)+.012*rn()))*SR),f=560+260*rn(),g=.26+.14*rn();for(let j=0;j<SR*.011&&at+j<n;j++)o[at+j]+=g*Math.exp(-j/(SR*.0021))*Math.sin(2*Math.PI*f*j/SR)}
 return fade(o)}
function heart(bpm,soft,mur){sd=77;const T=60/bpm,b=Math.max(8,Math.round(7/T)),n=Math.floor(SR*(T*b+.2)),o=new Float32Array(n),sys=Math.min(.34,.17+.17*T);
 const thud=(at,fs,len,g)=>{const s=Math.floor(at*SR);for(let j=0;j<SR*len*4&&s+j<n;j++){const t=j/SR,e=Math.min(1,t/.007)*Math.exp(-t/len);let y=0;fs.forEach(([f,a])=>y+=a*Math.sin(2*Math.PI*f*(1-t*.9)*t));o[s+j]+=g*e*y}};
 for(let i=0;i<b;i++){thud(i*T+.05,[[58,.8],[104,.8],[158,.45],[230,.14]],.036,soft?.17:.36);thud(i*T+.05+sys,[[78,.6],[138,.75],[212,.42],[300,.12]],.023,soft?.14:.30)}if(mur){const m=band(n,170,520);for(let i=0;i<b;i++){const s=Math.floor((i*T+.05)*SR),L=Math.floor((sys+.015)*SR);for(let j=0;j<L&&s+j<n;j++)o[s+j]+=.075*m[s+j]*Math.min(1,j/(SR*.03),(L-j)/(SR*.03))}}return fade(o)}
function fade(o){const k=SR*.03;for(let i=0;i<k;i++){o[i]*=i/k;o[o.length-1-i]*=i/k}for(let i=0;i<o.length;i++)o[i]=Math.tanh(o[i]*1.5)*.8;return o}
// what each side of the chest sounds like in each case
const S={epi:'stridor'};
const at=(c,side)=>{const s=S[c.id]||'normal';return Array.isArray(s)?s[side==='R'?0:1]:s};
const SAY={normal:'Normal breath sounds',wheeze:'Wheeze when breathing out',silent:'Nearly silent. Turn the volume up: that is the point.',quiet:'Much quieter than the other side',long:'Quiet, with a long breath out',stridor:'Harsh stridor when breathing in',crackle:'Crackles near the end of breathing in',deep:'Deep, fast breathing, clear'};
let ctx=null,src=null,tm=0;
function stop(){try{src&&src.stop()}catch(e){}src=null;clearTimeout(tm)}
function play(d,done){stop();ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();ctx.resume&&ctx.resume();const b=ctx.createBuffer(1,d.length,SR);b.getChannelData(0).set(d);const s=ctx.createBufferSource(),c=ctx.createDynamicsCompressor?ctx.createGain():ctx.createGain();c.gain.value=1.15;s.buffer=b;s.connect(c).connect(ctx.destination);s.start();src=s;tm=setTimeout(()=>{src=null;done&&done()},d.length/SR*1000)}
window.SOUND={make:(t,r)=>lungs(t,r),heart,at,SAY,stop,SR,
 listen(c,w,done){const rr=+c.v[2],hr=+c.v[1];if(w==='H')play(heart(hr,c.id==='copd',c.id==='rf'),done);else if(w==='H0')play(heart(72),done);else play(lungs(w==='N'?'normal':at(c,w),w==='N'?16:rr),done)}};
})();

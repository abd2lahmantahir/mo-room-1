// © 2026 Dr. Abdullah, MO Room 1. All rights reserved. Do not copy, re-upload or resell. BodyParts3D pictures: CC BY-SA 2.1 Japan.
// The 3D clinic room, the patients and the camera.
import * as T from 'three';
import {person,animate} from './people.js';
const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.82,...o});
const add=(p,g,m,x=0,y=0,z=0,s)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);if(s)o.scale.set(...s);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const box=(p,w,h,d,m,x,y,z)=>add(p,new T.BoxGeometry(w,h,d),m,x,y,z);
const ball=(p,r,m,x,y,z,s)=>add(p,new T.SphereGeometry(r,28,20),m,x,y,z,s);
function limb(p,a,b,r,m){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A);const o=add(p,new T.CapsuleGeometry(r,d.length(),6,16),m);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o}
function paint(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}

export function makeRoom(stage){
  const R=new T.WebGLRenderer({antialias:true});R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.12;
  stage.prepend(R.domElement);
  const S=new T.Scene();S.background=new T.Color('#dbe8e1');
  const cam=new T.PerspectiveCamera(48,1,.05,30);
  S.add(new T.HemisphereLight('#f7fbff','#c9b8a4',2.05));
  const sun=new T.DirectionalLight('#fff4e2',1.7);sun.position.set(-2.6,3.4,1.6);sun.target.position.set(.2,.6,-1.6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;Object.assign(sun.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.5,far:9});S.add(sun,sun.target);
  // floor and walls
  const tile=paint(512,512,(g,w)=>{g.fillStyle='#cbbfa9';g.fillRect(0,0,w,w);for(let i=0;i<1600;i++){g.fillStyle=['#b9a98d','#ddd3c1','#a4947b','#8b9a92'][i%4];g.globalAlpha=.5;g.fillRect(Math.random()*w,Math.random()*w,3,3)}g.globalAlpha=1;g.strokeStyle='#a89a82';g.lineWidth=4;g.strokeRect(0,0,w,w)});
  tile.wrapS=tile.wrapT=T.RepeatWrapping;tile.repeat.set(9,9);
  const fl=add(S,new T.PlaneGeometry(6,6),M('#fff',{map:tile,roughness:.5}),0,0,-1);fl.rotation.x=-Math.PI/2;
  const cream=M('#f2ecd9'),mint=M('#7fb5a5'),wood=M('#a9713f',{roughness:.6}),white=M('#f7f7f2'),steel=M('#aab4b6',{metalness:.6,roughness:.35}),dark=M('#263236');
  box(S,6,3,.1,cream,0,1.5,-3.05);box(S,6,1.02,.02,mint,0,.51,-2.99);box(S,6,.05,.05,white,0,1.03,-2.98);
  for(const x of[-2.35,2.35]){box(S,.1,3,6,cream,x,1.5,-1).castShadow=false;box(S,.02,1.02,6,mint,x-Math.sign(x)*.06,.51,-1)}
  box(S,6,.1,6,white,0,2.95,-1).castShadow=false;
  // window on a Sarawak river
  const view=paint(700,440,(g,w,h)=>{let k=g.createLinearGradient(0,0,0,h);k.addColorStop(0,'#9ed3ee');k.addColorStop(.6,'#eaf6ee');g.fillStyle=k;g.fillRect(0,0,w,h);const hill=(y,a,c,f)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=6)g.lineTo(x,y+Math.sin(x*f)*a+Math.sin(x*f*2.7+1)*a*.4);g.lineTo(w,h);g.fill()};hill(205,24,'#86b7b0',.011);hill(240,18,'#4e9270',.017);
    g.fillStyle='#b58c5b';g.fillRect(0,300,w,h);g.fillStyle='#d9bb8c';for(let i=0;i<40;i++)g.fillRect(Math.random()*w,305+Math.random()*90,50,3);
    g.fillStyle='#5d3e26';g.fillRect(400,248,230,34);g.fillStyle='#8d5836';g.beginPath();g.moveTo(385,250);g.lineTo(415,215);g.lineTo(615,215);g.lineTo(645,250);g.fill();for(let x=410;x<630;x+=24){g.fillStyle='#4a3120';g.fillRect(x,282,5,24)}
    for(let i=0;i<9;i++){const x=20+i*42;g.fillStyle='#2f6f4c';g.beginPath();g.arc(x,280+i%3*8,30,0,7);g.fill()}});
  const win=add(S,new T.PlaneGeometry(1.5,.95),new T.MeshBasicMaterial({map:view}),-1.05,1.72,-2.985);win.castShadow=false;
  for(const [w,h,x,y] of[[1.62,.07,-1.05,2.2],[1.62,.07,-1.05,1.24],[.07,1,-1.83,1.72],[.07,1,-.27,1.72],[.04,.95,-1.05,1.72]])box(S,w,h,.06,white,x,y,-2.97);
  // eye chart and notice
  const chart=paint(300,420,(g,w,h)=>{g.fillStyle='#fffef8';g.fillRect(0,0,w,h);g.fillStyle='#1b2a2c';g.textAlign='center';[['E',110,105],['F P',66,175],['T O Z',46,232],['L P E D',34,280],['P E C F D',25,320],['E D F C Z P',18,352]].forEach(([t,s,y])=>{g.font='700 '+s+'px Archivo,Arial';g.fillText(t,w/2,y)})});
  add(S,new T.PlaneGeometry(.42,.59),M('#fff',{map:chart}),.72,1.72,-2.985);
  // wall clock: shows the real time on the player's phone
  const face=paint(512,512,(g,w)=>{const c=w/2;g.fillStyle='#fffef8';g.fillRect(0,0,w,w);g.fillStyle='#14282a';g.textAlign='center';g.textBaseline='middle';g.font='800 66px Archivo,Arial';for(let i=0;i<60;i++){const a=i*Math.PI/30,q=i%5===0;g.save();g.translate(c,c);g.rotate(a);g.fillRect(q?-5:-2,-242,q?10:4,q?30:16);g.restore();if(q)g.fillText(i/5||12,c+Math.sin(a)*172,c-Math.cos(a)*172+4)}});
  const clock=new T.Group();clock.position.set(.13,1.74,-2.985);S.add(clock);const rim=add(clock,new T.CylinderGeometry(.235,.235,.04,48),dark);rim.rotation.x=Math.PI/2;add(clock,new T.CircleGeometry(.212,48),new T.MeshBasicMaterial({map:face}),0,0,.022).castShadow=false;
  const hand=(w,l,b,c,z)=>{const h=new T.Group();h.position.z=z;add(h,new T.PlaneGeometry(w,l+b),new T.MeshBasicMaterial({color:c}),0,(l-b)/2,0).castShadow=false;clock.add(h);return h};
  const hh=hand(.02,.105,.02,'#14282a',.025),mh=hand(.014,.165,.025,'#14282a',.028),sh=hand(.006,.18,.04,'#d8481f',.031);add(clock,new T.CircleGeometry(.013,20),new T.MeshBasicMaterial({color:'#d8481f'}),0,0,.033);
  const tell=()=>{const d=new Date(),s=d.getSeconds(),m=d.getMinutes()+s/60,t=-Math.PI*2;sh.rotation.z=t*s/60;mh.rotation.z=t*m/60;hh.rotation.z=t*(d.getHours()%12+m/60)/12};tell();
  // examination couch with curtain
  box(S,.72,.12,1.75,M('#2f7f86'),1.62,.66,-2);box(S,.7,.05,1.7,white,1.62,.74,-2);box(S,.6,.1,.32,M('#dfeeee'),1.62,.81,-2.62);for(const x of[1.32,1.92])for(const z of[-2.75,-1.25])box(S,.05,.62,.05,steel,x,.31,z);
  box(S,.02,.03,2.1,steel,1.16,2.25,-2);for(let i=0;i<9;i++)add(S,new T.CylinderGeometry(.045,.055,1.65,10),M(i%2?'#e7a977':'#efbc90'),1.16,1.42,-2.96+i*.075);
  // desk at the right hand, with computer, papers and BP set
  box(S,.95,.05,1.05,wood,.98,.74,-.55);box(S,.9,.7,.05,wood,.98,.37,-1.03);
  box(S,.44,.29,.03,dark,1.12,1.0,-.86).rotation.y=-.55;const scr=add(S,new T.PlaneGeometry(.4,.25),new T.MeshBasicMaterial({map:paint(320,200,(g,w,h)=>{g.fillStyle='#e9f3f1';g.fillRect(0,0,w,h);g.fillStyle='#0f5a5c';g.fillRect(0,0,w,34);g.fillStyle='#fff';g.font='700 18px Arial';g.fillText('Patient record',12,24);g.fillStyle='#a9c3bf';for(let i=0;i<6;i++)g.fillRect(14,52+i*22,120+(i*67)%150,9)})}),1.111,1.0,-.844);scr.rotation.y=-.55;scr.castShadow=false;
  box(S,.05,.16,.05,dark,1.13,.83,-.88);box(S,.22,.01,.3,white,.72,.77,-.62).rotation.y=.2;box(S,.02,.015,.15,M('#d8481f'),.76,.785,-.6).rotation.y=.7;
  box(S,.16,.1,.13,white,.66,.815,-.92);box(S,.11,.05,.005,M('#24433a',{emissive:'#1b6b52',emissiveIntensity:.5}),.66,.83,-.853);
  // sink trolley and plant
  box(S,.6,.8,.42,white,-1.95,.4,-2.7);ball(S,.13,M('#c7683f'),-2.0,.9,-2.7,[1,.8,1]);for(let i=0;i<11;i++){const a=i*.9;limb(S,[-2,.98,-2.7],[-2+Math.cos(a)*.2,1.25+(i%4)*.07,-2.7+Math.sin(a)*.16],.018,M(i%2?'#3f8b57':'#5aa56b'))}
  const chair=(x,z,s=1)=>{const g=new T.Group();g.position.set(x,0,z);const c=M('#2c6e9b');box(g,.5,.05,.48,c,0,.42,0);box(g,.5,.5,.04,c,0,.74,-.25);for(const a of[-.21,.21])for(const b of[-.2,.2])box(g,.03,.42,.03,steel,a,.21,b);S.add(g);return g};
  chair(0,-1.62);const chair2=chair(-.72,-1.78);

  const doc=new T.Group();S.add(doc); // stethoscope and torch
  const st=new T.Group();add(st,new T.CylinderGeometry(.021,.024,.014,24),steel).rotation.x=Math.PI/2;{const c=new T.CatmullRomCurve3([new T.Vector3(0,-.01,.01),new T.Vector3(.03,-.06,.07),new T.Vector3(.09,-.13,.2),new T.Vector3(.16,-.22,.42)]);add(st,new T.TubeGeometry(c,30,.0055,8),M('#1d3c52'))}doc.add(st);st.visible=false;
  const torch=new T.PointLight('#fff3d0',0,1.2);S.add(torch);

  let rate=16,crt=1.2,weak=false,fT=0,pat=null,mum=null,focus=null,talk=0,distress=0,yaw=0,pitch=0,ty=0,tp=0,look=null;
  const anchors={head:[-.03,.76,.12],eyes:[0,.733,.13],mouth:[0,.645,.13],neck:[0,.545,.06],heart:[.055,.27,.125],lungs:[-.085,.31,.125],abdomen:[0,.12,.14],spec:[0,.12,.14],dve:[0,.12,.14],skin:[.19,.15,.17],hands:[-.1,.13,.34],legs:null,neuro:null};
  const V=new T.Vector3();
  function spot(k){if(!pat)return null;pat.updateMatrixWorld(true);if(pat.userData.babyHead)return['eyes','mouth','head','skin','neck'].includes(k)?pat.userData.babyHead.localToWorld(new T.Vector3(0,.02,.12)):pat.userData.babyHead.parent.localToWorld(new T.Vector3(0,-.02,.08));if(k==='legs')return pat.localToWorld(new T.Vector3(.12,.32,.5));if(k==='neuro')return pat.localToWorld(new T.Vector3(-.12,.5,.45));return pat.userData.u.localToWorld(new T.Vector3(...anchors[k]))}
  const pos=new T.Vector3(0,1.3,.35),aim=new T.Vector3(0,1,-1.6),gp=new T.Vector3(),ga=new T.Vector3();
  const D={
    set(c){rate=c?+c.v[2]:16;crt=c&&c.look.crt||1.2;weak=!!c&&c.look.signs.includes('weak');for(const o of[pat,mum])if(o){S.remove(o);o.traverse(q=>{if(q.geometry)q.geometry.dispose();if(q.material){q.material.map?.dispose();q.material.bumpMap?.dispose();q.material.dispose()}})}pat=mum=null;focus=null;yaw=pitch=ty=tp=0;distress=0;chair2.visible=true;if(!c)return;if(c.baby)rate=15;pat=person({...c.look,id:c.id,years:parseInt(c.age),baby:c.baby&&{...c.baby,id:c.id+'b'}});pat.position.set(0,-.02,-1.6);if(c.look.child)pat.position.set(0,.135,-1.62);S.add(pat);if(c.mum){mum=person({...c.mum,id:c.id+'mum'});mum.position.set(-.72,-.02,-1.76);mum.rotation.y=.4;S.add(mum)}},
    focus(k){focus=k;fT=performance.now();ty=tp=0;if(pat){const {arms,L}=pat.userData,q=L.pose,rest=['heart','lungs','abdomen','hands','skin','spec','dve'].includes(k)||(k==='neck'&&q==='throat')||(['head','eyes'].includes(k)&&q==='temple');for(const n in arms)arms[n].visible=n===(rest?'rest':q)}st.visible=['heart','lungs'].includes(k);if(st.visible){st.position.copy(spot(k))}torch.intensity=['eyes','mouth'].includes(k)?.7:0},
    talk(ms){talk=performance.now()+ms},distress(v){distress=v},spot,
    project(k){const p=spot(k);if(!p)return null;V.copy(p).project(cam);return V.z<1&&Math.abs(V.x)<1.1&&Math.abs(V.y)<1.1?[(V.x+1)/2,(1-V.y)/2]:null},
    frame(now){
      const t=now/1000,w=stage.clientWidth,h=stage.clientHeight;if(R.domElement.dataset.s!==w+'x'+h){R.domElement.dataset.s=w+'x'+h;R.setPixelRatio(Math.min(devicePixelRatio,1.75));R.setSize(w,h,false);cam.aspect=w/h;cam.fov=cam.aspect<.8?56:cam.aspect<1.2?48:42;cam.updateProjectionMatrix()}
      const kid=pat&&pat.scale.x<1;
      if(focus&&pat){const p=spot(focus);ga.copy(p);const near=focus==='eyes'||focus==='mouth',low=focus==='hands'||focus==='skin',far=near?.33:focus==='hands'?.3:focus==='skin'||focus==='head'?.4:focus==='neuro'?1:['legs','abdomen','spec','dve'].includes(focus)?.72:.5;gp.set(focus==='head'?-.28:p.x*.4,p.y+(near?.015:low?.26:.1),p.z+far)}
      else if(pat){const co=mum&&!kid;gp.set(kid?-.12:co?-.1:0,kid?1.12:1.24,kid?-.02:.05);ga.set(kid?-.16:co?-.2:0,kid?.84:.94,-1.5)}else{gp.set(0,1.42,.6);ga.set(-.1,1.15,-2.4)}
      const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,k=calm?1:.075;pos.lerp(gp,k);aim.lerp(ga,k);yaw+=(ty-yaw)*.2;pitch+=(tp-pitch)*.2;
      cam.position.copy(pos);cam.position.y+=calm?0:Math.sin(t*1.3)*.0025;cam.lookAt(aim);cam.rotateOnWorldAxis(new T.Vector3(0,1,0),yaw);cam.rotateX(pitch);
      for(const o of[pat,mum]){if(!o)continue;const me=o===pat;animate(o.userData,{t,me,rate:me?rate:15,distress:me?distress:0,focus:me?focus:null,since:(now-fT)/1000,talking:now<talk&&(mum?!me:me),crt,weak})}
      tell();R.render(S,cam)}
  };
  let drag=null;stage.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag=[e.clientX,e.clientY,ty,tp]});addEventListener('pointermove',e=>{if(!drag)return;ty=Math.max(-.95,Math.min(.95,drag[2]+(e.clientX-drag[0])*.004));tp=Math.max(-.45,Math.min(.35,drag[3]+(e.clientY-drag[1])*.003))});addEventListener('pointerup',()=>drag=null);addEventListener('pointercancel',()=>drag=null);
  return D;
}

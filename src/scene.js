/* Salle d'audience 3D (Three.js). Exporte window.Scene3D */
import {WebGLRenderer,Scene,PerspectiveCamera,Color,FogExp2,Group,Mesh,BoxGeometry,CylinderGeometry,SphereGeometry,TorusGeometry,PlaneGeometry,ConeGeometry,MeshStandardMaterial,MeshBasicMaterial,HemisphereLight,PointLight,SpotLight,DirectionalLight,CanvasTexture,RepeatWrapping,Points,BufferGeometry,BufferAttribute,PointsMaterial,AdditiveBlending,Vector3,DoubleSide,ACESFilmicToneMapping,SRGBColorSpace,LatheGeometry,Vector2} from 'three';
const SHOTS={
menu:[[0,3.6,12.5],[0,3.7,-9]],juge:[[0,3.3,0.2],[0,4.5,-9]],pro:[[-1.2,2.7,.6],[-7.5,2.7,-3.6]],def:[[1.2,2.7,.8],[7.5,2.6,-3]],
acc:[[3.2,2.8,-1.8],[9,2.6,-7.2]],tem:[[0,2.5,4.2],[0,2.6,-4]],vic:[[-3,2.6,2.6],[-9.5,2.6,5]],exp:[[-1.5,2.6,3.6],[3,2.8,-6]],gre:[[-1,3,-1.5],[-4.5,2.7,-8]],
dossier:[[-6.4,3.9,-.9],[-6.5,1.25,-3.2]],verdict:[[0,1.7,3.4],[0,5.4,-9]],plafond:[[0,2,7],[0,8.5,-9]]};
function wood(base,dark,n=26){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle=base;g.fillRect(0,0,256,256);for(let i=0;i<n*5;i++){g.strokeStyle=dark;g.globalAlpha=.05+Math.random()*.18;g.lineWidth=.5+Math.random()*2;const y=Math.random()*256;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(80,y+Math.random()*10-5,170,y+Math.random()*10-5,256,y);g.stroke()}const t=new CanvasTexture(c);t.wrapS=t.wrapT=RepeatWrapping;t.colorSpace=SRGBColorSpace;return t}
function marble(){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=(x+y)%2?'#16233f':'#0d1629';g.fillRect(x*128,y*128,128,128);g.strokeStyle='#5b6f97';g.globalAlpha=.12;for(let k=0;k<5;k++){g.beginPath();const a=x*128+Math.random()*128,b=y*128+Math.random()*128;g.moveTo(a,b);g.lineTo(a+Math.random()*60-30,b+Math.random()*60-30);g.stroke()}g.globalAlpha=1}g.strokeStyle='#D4AF37';g.globalAlpha=.25;g.lineWidth=2;for(let i=0;i<=4;i++){g.strokeRect(-2,i*128,516,0);g.strokeRect(i*128,-2,0,516)}const t=new CanvasTexture(c);t.wrapS=t.wrapT=RepeatWrapping;t.repeat.set(5,7);t.colorSpace=SRGBColorSpace;return t}
function soft(inner,outer){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,inner);r.addColorStop(1,outer);g.fillStyle=r;g.fillRect(0,0,64,64);return new CanvasTexture(c)}
function shaft(){const c=document.createElement('canvas');c.width=64;c.height=256;const g=c.getContext('2d');const im=g.createImageData(64,256);for(let y=0;y<256;y++)for(let x=0;x<64;x++){const i=(y*64+x)*4,e=Math.sin(Math.PI*x/63),v=Math.pow(1-y/255,1.4);im.data[i]=im.data[i+1]=im.data[i+2]=255;im.data[i+3]=255*e*e*v}g.putImageData(im,0,0);return new CanvasTexture(c)}
function init(canvas,opts={}){
let R;try{R=new WebGLRenderer({canvas,antialias:!opts.low,powerPreference:'high-performance'})}catch(e){return null}
R.toneMapping=ACESFilmicToneMapping;R.toneMappingExposure=1.75;R.outputColorSpace=SRGBColorSpace;
const S=new Scene();S.background=new Color('#070c18');S.fog=new FogExp2('#0a1226',.032);
const cam=new PerspectiveCamera(50,1,.1,80);
const oak=new MeshStandardMaterial({map:wood('#5a3416','#1d0d04'),roughness:.55,metalness:.05}),dk=new MeshStandardMaterial({map:wood('#38200f','#120803'),roughness:.6}),
gold=new MeshStandardMaterial({color:'#D4AF37',metalness:.9,roughness:.28,emissive:'#4a3608',emissiveIntensity:.5}),stone=new MeshStandardMaterial({color:'#2a3a5e',roughness:.85}),stoneD=new MeshStandardMaterial({color:'#17223d',roughness:.9}),
red=new MeshStandardMaterial({color:'#7f1420',roughness:.95}),paper=new MeshStandardMaterial({color:'#f1e6cc',roughness:.9});
const box=(w,h,d,m,x,y,z,p=S)=>{const o=new Mesh(new BoxGeometry(w,h,d),m);o.position.set(x,y,z);p.add(o);return o};
const cyl=(a,b,h,m,x,y,z,p=S,s=20)=>{const o=new Mesh(new CylinderGeometry(a,b,h,s),m);o.position.set(x,y,z);p.add(o);return o};
const fl=new Mesh(new PlaneGeometry(26,36),new MeshStandardMaterial({map:marble(),roughness:.32,metalness:.35}));fl.rotation.x=-Math.PI/2;S.add(fl);
box(3.2,.03,20,red,0,.02,3);
/* murs et colonnes */
box(26,13,.5,stoneD,0,6.5,-11.2);box(.5,13,36,stoneD,-12.6,6.5,0);box(.5,13,36,stoneD,12.6,6.5,0);box(26,.5,36,stoneD,0,12.6,0);
box(25,3.4,.3,oak,0,1.7,-10.85);for(let i=-5;i<=5;i++)box(1.9,2.6,.12,dk,i*2.25,1.7,-10.66);box(25,.18,.5,gold,0,3.48,-10.75);
for(const s of[-1,1]){box(.3,3.2,34,oak,s*12.2,1.6,0);box(.42,.14,34,gold,s*12.1,3.26,0);
 for(let i=0;i<5;i++){const z=-8+i*5;cyl(.42,.5,9.4,stone,s*11.3,4.9,z);cyl(.72,.55,.5,gold,s*11.3,9.8,z);cyl(.62,.72,.6,stone,s*11.3,.3,z)}}
for(const x of[-8.6,-4.3,4.3,8.6]){cyl(.45,.52,9.4,stone,x,4.9,-10.3);cyl(.75,.56,.5,gold,x,9.8,-10.3)}
box(24,.7,1,stone,0,10.4,-10.4);box(24,.12,1.1,gold,0,10.05,-10.35);
/* fenêtres et faisceaux */
const winM=new MeshBasicMaterial({color:'#6f9be8'}),shT=shaft(),beams=[];
for(const s of[-1,1])for(let i=0;i<4;i++){const z=-5.5+i*5;const w=new Mesh(new PlaneGeometry(2,5.4),winM);w.position.set(s*12.3,6.9,z);w.rotation.y=-s*Math.PI/2;S.add(w);for(const k of[-.5,.5])box(.1,5.4,.07,gold,s*12.25,6.9,z+k);box(.1,.07,2,gold,s*12.25,7.4,z);
 const m=new MeshBasicMaterial({map:shT,color:s<0?'#8fb4ff':'#ffd98a',transparent:true,opacity:.16,blending:AdditiveBlending,depthWrite:false,side:DoubleSide,fog:false});const b=new Mesh(new PlaneGeometry(2.6,13),m);b.position.set(s*7.6,4.4,z);b.rotation.set(0,Math.PI/2*.0,s*-.86);S.add(b);beams.push(b);const b2=b.clone();b2.rotation.y=.8;S.add(b2);beams.push(b2)}
/* estrade et bureau du tribunal */
box(15,.45,5,dk,0,.22,-8.6);box(13,.45,4,dk,0,.65,-9);
box(10.5,1.7,1.1,oak,0,1.75,-7.6);box(11,.16,1.5,dk,0,2.65,-7.6);box(10.6,.07,1.18,gold,0,1,-7.58);
for(let i=-2;i<=2;i++){box(1.7,1.1,.06,dk,i*2.05,1.75,-7.02)}
for(let i=-1;i<=1;i++){const h=i?4.4:5.4;box(1.5,h-1.6,.24,dk,i*2.9,1.6+(h-1.6)/2,-9.6);box(1.2,h-2.1,.1,red,i*2.9,1.7+(h-1.6)/2,-9.45);const a=new Mesh(new TorusGeometry(.6,.06,8,24,Math.PI),gold);a.position.set(i*2.9,h,-9.5);S.add(a)}
/* balance de la justice */
const bal=new Group();bal.position.set(0,7.3,-10.2);S.add(bal);const disc=new Mesh(new CylinderGeometry(1.9,1.9,.12,48),new MeshStandardMaterial({color:'#101b36',roughness:.5,metalness:.4}));disc.rotation.x=Math.PI/2;bal.add(disc);
const ring=new Mesh(new TorusGeometry(1.9,.09,12,64),gold);ring.position.z=.08;bal.add(ring);cyl(.06,.09,2.3,gold,0,-.05,.25,bal);cyl(.5,.6,.12,gold,0,-1.2,.25,bal);const sp=new Mesh(new SphereGeometry(.14,16,12),gold);sp.position.set(0,1.2,.25);bal.add(sp);
const arm=new Group();arm.position.set(0,.95,.28);bal.add(arm);box(2.4,.07,.07,gold,0,0,0,arm);const pans=[];for(const s of[-1,1]){const p=new Group();p.position.set(s*1.15,0,0);arm.add(p);for(const k of[-.32,.32]){const c=cyl(.012,.012,1.02,gold,k/2,-.48,0,p,6);c.rotation.z=-k*.65}const pan=new Mesh(new LatheGeometry([new Vector2(0,-.14),new Vector2(.22,-.11),new Vector2(.38,0)],24),gold.clone());pan.material.side=DoubleSide;pan.position.y=-.98;p.add(pan);pans.push(p)}
/* bureaux des parties */
function desk(x,z,ry){const g=new Group();g.position.set(x,0,z);g.rotation.y=ry;S.add(g);box(3.6,1.15,.14,oak,0,.62,.62,g);box(3.8,.12,1.5,dk,0,1.22,0,g);box(3.62,.05,.18,gold,0,1.05,.64,g);for(const s of[-1,1])box(.14,1.15,1.3,oak,s*1.72,.6,0,g);
 for(let i=0;i<3;i++){const b=box(.62,.07+.03*i,.44,i==1?red:paper,-1.1+i*1.05,1.31+.012*i,(i%2)*.16-.05,g);b.rotation.y=(i-1)*.22}box(.5,.1,.36,red,1.25,1.42,.05,g).rotation.y=.3;
 cyl(.13,.18,.06,gold,-1.55,1.31,-.3,g);cyl(.02,.02,.5,gold,-1.55,1.55,-.3,g);const l=new Mesh(new SphereGeometry(.17,16,8,0,Math.PI*2,0,Math.PI/2),new MeshStandardMaterial({color:'#0f6b4a',emissive:'#1fae78',emissiveIntensity:.35,side:DoubleSide}));l.position.set(-1.55,1.78,-.3);g.add(l);return g}
desk(-6.6,-3.2,Math.PI/2*.75);desk(6.6,-2.6,-Math.PI/2*.75);
/* barre */
{const g=new Group();g.position.set(0,0,-2.6);S.add(g);for(let i=0;i<9;i++){const a=Math.PI*(i/8);cyl(.045,.06,1.1,gold,Math.cos(a)*1.3,.55,Math.sin(a)*.8,g,10)}const t=new Mesh(new TorusGeometry(1.3,.08,10,40,Math.PI),oak);t.rotation.x=Math.PI/2;t.scale.y=.62;t.position.y=1.14;g.add(t)}
/* box des accusés */
{const g=new Group();g.position.set(9.4,0,-7.2);S.add(g);box(3.6,1.3,.16,oak,0,.85,1.5,g);box(.16,1.3,3,oak,-1.8,.85,0,g);box(3.7,.1,.3,gold,0,1.54,1.5,g);box(.3,.1,3.1,gold,-1.8,1.54,0,g);const gl=new MeshStandardMaterial({color:'#9fc2ff',transparent:true,opacity:.1,roughness:.05,metalness:.6});box(3.6,1.9,.04,gl,0,2.5,1.5,g);box(.04,1.9,3,gl,-1.8,2.5,0,g);for(const x of[-1.8,0,1.8])cyl(.035,.035,1.95,gold,x,2.5,1.5,g,8)}
/* bancs du public */
for(let r=0;r<4;r++)for(const s of[-1,1]){const z=5+r*2.1,x=s*5.6;box(7,.12,.62,oak,x,.62,z);box(7,1,.12,oak,x,1.12,z+.34);box(7,.06,.18,gold,x,1.65,z+.34);for(const k of[-3.4,3.4])box(.14,1.3,.7,dk,x+k,.65,z+.05)}
/* rambarde */
for(const s of[-1,1]){box(9,.12,.2,oak,s*6.4,1.15,3.5);for(let i=0;i<12;i++)cyl(.04,.05,1.1,gold,s*(2.2+i*.76),.55,3.5,S,8)}
/* lustres */
const bulbs=[];for(const z of[-3,5]){const g=new Group();g.position.set(0,9.2,z);S.add(g);cyl(.03,.03,3.2,gold,0,1.7,0,g,6);const t=new Mesh(new TorusGeometry(1.25,.06,8,40),gold);t.rotation.x=Math.PI/2;g.add(t);for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const b=new Mesh(new SphereGeometry(.09,8,8),new MeshBasicMaterial({color:'#ffe9b0'}));b.position.set(Math.cos(a)*1.25,.16,Math.sin(a)*1.25);g.add(b);bulbs.push(b)}}
/* lumières */
const hemi=new HemisphereLight('#8fb0ff','#2a1608',.85);S.add(hemi);const moon=new DirectionalLight('#7ea6ff',1.1);moon.position.set(-12,10,4);S.add(moon);
const lus=new PointLight('#ffd590',60,26,1.8);lus.position.set(0,8.4,-2);S.add(lus);const back=new PointLight('#ffcf7a',34,16,1.8);back.position.set(0,6.4,-7.2);S.add(back);const l3=new PointLight('#ffcf8a',22,18,1.8);l3.position.set(0,7.5,7);S.add(l3);
const spot=new SpotLight('#ffe2a8',0,30,.42,.7,1.4);spot.position.set(0,11,2);S.add(spot);S.add(spot.target);
const rl=new PointLight('#ff2a2a',0,34,1.4);rl.position.set(0,6,2);S.add(rl);
/* poussière dorée */
function dust(n,size,op,spread,tex){const p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=(Math.random()-.5)*spread;p[i*3+1]=Math.random()*9.5;p[i*3+2]=(Math.random()-.5)*26}const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(p,3));const m=new PointsMaterial({size,map:tex,transparent:true,opacity:op,depthWrite:false,blending:AdditiveBlending,color:'#ffdf8f',sizeAttenuation:true});const o=new Points(g,m);S.add(o);return o}
const dT=soft('rgba(255,235,180,1)','rgba(255,200,90,0)'),d1=dust(opts.low?220:520,.07,.85,22,dT),d2=dust(opts.low?16:34,.5,.13,18,dT);
/* état caméra */
const P=new Vector3(...SHOTS.menu[0]),L=new Vector3(...SHOTS.menu[1]);let from=[P.clone(),L.clone()],to=[P.clone(),L.clone()],t0=0,dur=1,shake=0,ten=0,tenT=0,mx=0,my=0,smx=0,smy=0,cur='menu',fov=50,fovT=50,run=true,last=0,clk=0,slow=0,pr=Math.min(devicePixelRatio||1,opts.low?1:1.5),drift=1,frames=0;
function size(){const w=innerWidth,h=innerHeight;R.setPixelRatio(pr);R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}size();addEventListener('resize',size);
function shot(n,o={}){const s=SHOTS[n]||SHOTS.menu;cur=n;const a=new Vector3(...s[0]),b=new Vector3(...s[1]);const cut=o.cut;if(cut){/* départ en retrait puis dolly-in */const back=a.clone().sub(b).normalize().multiplyScalar(o.back??2.6);P.copy(a).add(back);P.x+=(o.side??0);L.copy(b)}from=[P.clone(),L.clone()];to=[a,b];t0=clk;dur=(o.dur??(cut?.9:1.5));fovT=o.fov??50;if(innerWidth<innerHeight)fovT+=12;spot.target.position.copy(b);spot.intensity=n==='menu'?0:140;spot.position.set(b.x*.6,11,b.z+5)}
const blue=new Color('#0a1226'),hot=new Color('#2a0a10'),bC=new Color('#8fb0ff'),hC=new Color('#ff9a7a'),bg=new Color('#070c18'),bgH=new Color('#1c060b');
function step(dt){clk+=dt;const k=Math.min(1,(clk-t0)/dur),e=1-Math.pow(1-k,4);P.lerpVectors(from[0],to[0],e);L.lerpVectors(from[1],to[1],e);smx+=(mx-smx)*Math.min(1,dt*3);smy+=(my-smy)*Math.min(1,dt*3);ten+=(tenT-ten)*Math.min(1,dt*2.2);fov+=(fovT-ten*5-fov)*Math.min(1,dt*4);if(Math.abs(cam.fov-fov)>.02){cam.fov=fov;cam.updateProjectionMatrix()}
 const dr=drift*(cur==='menu'?1:.25);cam.position.set(P.x+smx*.7+Math.sin(clk*.13)*1.6*dr+(Math.random()-.5)*shake,P.y-smy*.35+Math.sin(clk*.21)*.22*dr+(Math.random()-.5)*shake,P.z+Math.cos(clk*.11)*.7*dr);cam.lookAt(L.x+smx*.4,L.y-smy*.2,L.z);if(shake>.002)cam.rotation.z+=(Math.random()-.5)*shake*.12;shake*=Math.pow(.02,dt);
 S.fog.color.lerpColors(blue,hot,ten);S.background.lerpColors(bg,bgH,ten);hemi.color.lerpColors(bC,hC,ten);hemi.intensity=.85-.35*ten;rl.intensity=ten*150*(1+.18*Math.sin(clk*7));lus.intensity=60-26*ten;
 arm.rotation.z=Math.sin(clk*.7)*.06+ten*.16*Math.sin(clk*2.2);for(const p of pans)p.rotation.z=-arm.rotation.z;
 beams.forEach((b,i)=>b.material.opacity=(.13+.05*Math.sin(clk*.5+i))*(1-.5*ten));
 for(const[d,v]of[[d1,.16],[d2,.1]]){const a=d.geometry.attributes.position.array;for(let i=0;i<a.length;i+=3){a[i+1]+=dt*v*(.4+(i%7)/7)*(1+ten*3);a[i]+=Math.sin(clk*.4+i)*dt*.08;if(a[i+1]>9.6)a[i+1]=0}d.geometry.attributes.position.needsUpdate=true}}
function frame(ts){if(!run)return;requestAnimationFrame(frame);const dt=Math.min(.05,(ts-last)/1000||.016),real=ts-last;last=ts;if(document.hidden)return;
 /* qualité adaptative */if(++frames>20&&real<400){slow=slow*.95+(real>30?1:0)*.05;if(slow>.7&&pr>.6){pr=Math.max(.6,pr*.75);slow=0;frames=0;size()}}
 step(dt);R.render(S,cam)}
if(!opts.still)requestAnimationFrame(frame);
return{shot,shake:v=>{shake=Math.max(shake,opts.calm?0:v)},tension:v=>{tenT=v},mouse:(x,y)=>{if(!opts.calm){mx=x;my=y}},still:(sec=2)=>{for(let i=0;i<sec*20;i++)step(.05);R.render(S,cam)},calm:v=>{opts.calm=v;drift=v?0:1;if(v){mx=my=shake=0}},stop:()=>{run=false}}}
window.Scene3D={init};

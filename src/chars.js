/* ═══ PERSONNAGES EN 3D ═══
   Visages, cheveux et tenues sont calculés à l'avance en 3D (modèles MakeHuman, licence CC0),
   puis assemblés ici couche par couche et teintés à la demande. */
const LOOK={
jug:{nom:'Présidente Delmas',v:'fv',peau:'#e9b999',ch:'#a9b0bd',coif:'chignon',t:'juge',lun:2,f:1,bo:3},
pro:{nom:'Vous, procureur',v:'hj',peau:'#d9a17a',ch:'#1d1a24',coif:'meche',t:'robe',epi:'#B91C1C'},
def:{nom:'Maître Corvin',v:'hm',peau:'#f0c8a8',ch:'#b99b5e',coif:'plaque',t:'robe',epi:'#23262f',bouc:1},
gre:{nom:'Le greffier',v:'hm',peau:'#b9825a',ch:'#2a2018',coif:'court',t:'costume',c1:'#33415f',c2:'#b08d24',lun:1},
sorel:{v:'hj',peau:'#e2ad86',ch:'#2d1d14',coif:'ras',t:'cuir',barbe:1,cic:1},nina:{v:'fj',peau:'#c98f66',ch:'#5b1f2b',coif:'ondule',t:'pull',c1:'#3d6b5c',f:1,bo:1},maelle:{v:'fj',peau:'#f2cdb0',ch:'#7a4a22',coif:'carre',t:'pull',c1:'#2a3350',f:1},
expert:{v:'hv',peau:'#8f5c36',ch:'#d2d2d6',coif:'court',t:'blouse',lun:1},
delcourt:{v:'hm',peau:'#e8b895',ch:'#3b2a20',coif:'plaque',t:'chef',mous:1},vasseur:{v:'fv',peau:'#f0cbb0',ch:'#d8d2cc',coif:'carre',t:'tailleur',c1:'#5a2036',c2:'#e9d7a8',f:1,bo:3},bruno:{v:'hj',peau:'#d6a07a',ch:'#a4552a',coif:'boucle',t:'serveur'},keller:{v:'fm',peau:'#ecc3a2',ch:'#16151c',coif:'chignon',t:'tailleur',c1:'#3a3f52',c2:'#f1e6cc',f:1,lun:1},
roche:{v:'hm',peau:'#e0aa82',ch:'#5c4632',coif:'plaque',t:'costume',c1:'#7a6233',c2:'#161d33'},julien:{v:'hj',peau:'#7d4f30',ch:'#17120f',coif:'afro',t:'pull',c1:'#8a3d2a',lun:1},gaston:{v:'hv',peau:'#d99c78',ch:'#d5d5d0',coif:'ras',t:'pull',c1:'#4b5a33',mous:1},voisine:{v:'fm',peau:'#f0c7a6',ch:'#b8432f',coif:'chignon',t:'pull',c1:'#6a4a8a',f:1,bo:1},
maxence:{v:'hj',peau:'#e6b48e',ch:'#2f7fae',coif:'pics',t:'cuir'},milan:{v:'hj',peau:'#caa07a',ch:'#241c18',coif:'court',t:'pull',c1:'#52607a',barbe:1},prefet:{v:'hv',peau:'#e8b99b',ch:'#8b8d95',coif:'plaque',t:'prefet'},
harcourt:{v:'fm',peau:'#f3d3bc',ch:'#e9dcc0',coif:'carre',t:'tailleur',c1:'#0e0f14',c2:'#B91C1C',f:1,bij:1},lina:{v:'fj',peau:'#8f5c38',ch:'#1b1310',coif:'long',t:'pull',c1:'#b98a2c',f:1},paul:{v:'hj',peau:'#dba481',ch:'#6d5138',coif:'boucle',t:'pull',c1:'#7a2e2e',barbe:1},
jardinier:{v:'hv',peau:'#c58a60',ch:'#777777',coif:'court',t:'chemise',c1:'#4f6b3a',c2:'#d8d2c2',mous:1},heritier:{v:'hj',peau:'#f0cdb0',ch:'#d7a94b',coif:'meche',t:'costume',c1:'#23304f',c2:'#B91C1C'},temoin:{v:'hm',peau:'#a8703f',ch:'#2b1d15',coif:'court',t:'chemise',c1:'#5b6f8c',c2:'#20242f'},anon:{v:'hm',peau:'#d9a883',ch:'#4a3627',coif:'court',t:'costume',c1:'#39465f',c2:'#c9b98a'}
};
const teinte=(h,k)=>{const n=parseInt(h.slice(1).padEnd(6,h.slice(1)),16),f=v=>Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k)));return'#'+[n>>16,n>>8&255,n&255].map(v=>f(v).toString(16).padStart(2,'0')).join('')};
const FICH={calme:'calme',confiant:'confiant','choqué':'choque',sueur:'sueur','colère':'colere',triste:'triste',peur:'peur'};
const LUN=['','carre','ronde','papillon','soleil'],BOU=['','puce','creole','perle'],BIJ=['','perles','balance','medaille'];
/* Une tenue : [corps, couleurs, ornements, manche] ; couleurs = principale, chemise, cravate ou t-shirt */
const BLANC='#f1ede4',NUIT='#15161b';
const TENUES={
juge:()=>['robe',['#a3121d'],['hermine','rabat'],'large'],
robe:L=>['robe',[NUIT],[L.cou||'rabat','epitoge','fourrure'],'large'],
costume:L=>['costume',[L.c1,BLANC,L.c2],[],'etroit'],
tailleur:L=>['blazer',[L.c1,L.c2,L.c2],[],'etroit'],
cuir:()=>['blazer',['#23242b','#7d828d','#c9c9c9'],[],'etroit'],
pull:L=>['pull',[L.c1],[],'etroit'],
chemise:L=>['chemise',[L.c1,L.c2],[],'etroit'],
blouse:()=>['blazer',['#f4f6fa','#6f97c4','#f1ede4'],[],'etroit'],
chef:()=>['pull',['#f2efe8'],['boutons'],'etroit'],
serveur:()=>['costume',['#1b1c22',BLANC,'#a3121d'],[],'etroit'],
prefet:()=>['costume',['#16244a',BLANC,'#c39a2c'],['medaille'],'etroit']};
/* ─── Couches et teintes ─── */
const CW=700,CH=728,IMG={},CALQ=new Map();
const charge=n=>IMG[n]||(IMG[n]=new Promise(ok=>{const s=SPRITES[n];if(!s){ok(null);return}const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src='data:image/webp;base64,'+s.u}));
const toile=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const pix=(i,w,h)=>{const c=toile(w,h),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,w,h);return x.getImageData(0,0,w,h)};
const rvb=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
const poidsT=(h,poil)=>rvb(h).map(v=>{const l=Math.pow(v/255,2.2);return poil?Math.pow(Math.max(0,(l-.012)/.62),.5):Math.pow(Math.max(0,(l-.01)/.8),.45)});
const garde=(k,f)=>{if(CALQ.has(k)){const v=CALQ.get(k);CALQ.delete(k);CALQ.set(k,v);return v}const v=f();CALQ.set(k,v);if(CALQ.size>56)CALQ.delete(CALQ.keys().next().value);return v};
/* Chaque couche teintable contient trois vues en gris : tissu noir, tissu blanc, transparence */
function calque(n,cols,poil){return garde(n+cols.join(),async()=>{const i=await charge(n);if(!i)return null;const s=SPRITES[n],{w,h,p}=s,d=pix(i,w*p,h).data,c=toile(w,h),x=c.getContext('2d'),o=x.createImageData(w,h),q=o.data,W=w*p,P=cols.map(t=>poidsT(t,poil));
 const nu=P.map((t,k)=>{const r=rvb(cols[k]),m=(r[0]+r[1]+r[2])/3+6;return r.map(v=>1+.3*((v+6)/m-1))});
 for(let y=0,j=0;y<h;y++)for(let X=0;X<w;X++,j+=4){const b=(y*W+X)*4,a=d[b+8*w];if(!a)continue;let D=d[b],L=d[b+4*w];if(poil){const z=D/255;D*=.32+1.05*z;}let r=0,g=0,u=0,f=1;for(let k=P.length-1;k>=0;k--){const z=k?Math.min(1,d[b+4*w*(2+k)]/235)*f:f;if(z<=.004)continue;f-=z;const t=P[k],e=nu[k];r+=z*(D*e[0]+(L-D)*t[0]);g+=z*(D*e[1]+(L-D)*t[1]);u+=z*(D*e[2]+(L-D)*t[2])}q[j]=r;q[j+1]=g;q[j+2]=u;q[j+3]=a}
 x.putImageData(o,0,0);return{c,x:s.x,y:s.y}})}
async function simple(n){const i=await charge(n),s=SPRITES[n];return i&&{c:i,x:s.x,y:s.y}}
const lumi=c=>.3*c[0]+.59*c[1]+.11*c[2];
/* Écart entre la peau calculée et la teinte voulue : la nuance presque entière, la clarté adoucie */
const gainP=(T,m)=>{const z=Math.max(0,Math.min(1,(lumi(T)-165)/45));T=[T[0],T[1]*(1-.05*z),T[2]*(1-.14*z)];const a=lumi(T),b=lumi(m),q=Math.min(.99,Math.pow(a/b,.8));return T.map((v,i)=>Math.pow(v/a/(m[i]/b),.85)*q)};
/* Visage : mélange de la peau claire et de la peau foncée, puis iris, lèvres, sourcils */
function visage(L,e){const v=L.v,k=['V',v,e,L.peau,L.ch,L.iris,L.lev|0,L.tr|0,L.cic|0].join();return garde(k,async()=>{const n0=`tete_${v}_${e}_0`,[a,b,m]=await Promise.all([charge(n0),charge(`tete_${v}_${e}_1`),charge(`masque_${v}_${e}`)]);if(!a||!b||!m)return null;const s=SPRITES[n0],{w,h}=s,A=pix(a,w,h),B=pix(b,w,h).data,q=A.data,M=SPRITES[`masque_${v}_${e}`],mw=M.w,D=pix(m,mw*4,M.h).data;
 const cl=SPRITES[`tete_${v}_calme_0`].m,fo=SPRITES[`tete_${v}_calme_1`].m,T=rvb(L.peau),t=Math.max(0,Math.min(1,(lumi(cl)-lumi(T))/(lumi(cl)-lumi(fo)))),mo=cl.map((c,i)=>c+(fo[i]-c)*t),G=gainP(T,mo);
 const ir=rvb(L.iris||'#4a2f1c'),po=rvb(L.ch),br=po.map(c=>c*.55+8),dx=M.x-s.x,dy=M.y-s.y;
 for(let y=0,j=0;y<h;y++)for(let x=0;x<w;x++,j+=4){if(!q[j+3])continue;const X=x-dx,Y=y-dy,I=X>=0&&Y>=0&&X<mw&&Y<M.h,z=I?(Y*mw*4+X)*4:0,ns=I?D[z+12*mw]/255:0,r=[q[j],q[j+1],q[j+2]];
  for(let c=0;c<3;c++)r[c]=(r[c]+(B[j+c]-r[c])*t)*(1-ns)*G[c]+r[c]*ns*(c===2?.93:1);
  {const u=Math.max(r[0],r[1],r[2]);if(u>196){const z=(196+(u-196)*.62)/u;r[0]*=z;r[1]*=z;r[2]*=z}}
  if(I){const i=D[z]/255,l=D[z+4*mw]/255*(1-ns),s_=D[z+8*mw]/255;if(i>.02){const u=lumi(r)/255,g=u>.62?1:0;for(let c=0;c<3;c++)r[c]+=((g?r[c]:Math.min(255,ir[c]*(.35+u*3.2)))-r[c])*i*.9}
   if(l>.02){const u=lumi(r)/255;if(L.lev){const R=[196,28,52];for(let c=0;c<3;c++)r[c]+=(R[c]*(.35+u*1.15)-r[c])*l*.78}else if(L.v[0]==='f'){r[1]*=1-.09*l;r[2]*=1-.05*l}}
   if(s_>.02){const u=.75+lumi(r)/255*.5;for(let c=0;c<3;c++)r[c]+=(br[c]*u-r[c])*Math.min(1,s_*1.1)*.86}}
  q[j]=r[0];q[j+1]=r[1];q[j+2]=r[2]}
 const c=toile(w,h),g=c.getContext('2d');g.putImageData(A,0,0);g.translate(-s.x,-s.y);g.globalCompositeOperation='source-atop';
 if(L.tr){const al=graineP(7),om=T.map(c=>c*.62|0);for(let i=0;i<85;i++){const u=al(),x=u<.5?262+al()*52:338+al()*56,y=292+al()*44,R=.8+al()*1.3;g.fillStyle=`rgba(${om[0]},${om[1]*.85|0},${om[2]*.7|0},${.22+al()*.33})`;g.beginPath();g.arc(x,y,R,0,7);g.fill()}for(let i=0;i<16;i++){g.beginPath();g.arc(308+al()*30,286+al()*30,.8+al(),0,7);g.fill()}}
 if(L.cic){g.strokeStyle='rgba(150,70,60,.55)';g.lineWidth=3.4;g.lineCap='round';g.beginPath();g.moveTo(400,282);g.quadraticCurveTo(394,306,398,334);g.stroke();g.strokeStyle='rgba(255,215,200,.5)';g.lineWidth=1.2;g.stroke()}
 if(e==='colere'||e==='choque'&&0){const R=g.createRadialGradient(330,300,20,330,300,110);R.addColorStop(0,'rgba(190,30,20,.16)');R.addColorStop(1,'rgba(190,30,20,0)');g.fillStyle=R;g.fillRect(200,150,300,300)}
 if(e==='peur'||e==='sueur'){g.fillStyle=e==='peur'?'rgba(120,150,190,.13)':'rgba(255,255,255,.04)';g.fillRect(200,90,330,470)}
 return{c,x:s.x,y:s.y}})}
const graineP=n=>()=>{n=n+0x6D2B79F5|0;let t=Math.imul(n^n>>>15,1|n);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* ─── Assemblage ─── */
const PLAN=L=>L.plan||(TENUES[L.t]||TENUES.costume)(L);
async function assemble(L,e,sansTete){const T=PLAN(L),voile=L.coif==='voile',ch=voile?L.vo:L.ch,po=!voile,pil=L.mous?'mous':L.bouc?'bouc':L.barbe?'barbe':'',cl=L.coif==='chauve'?0:L.coif;
 const orn=T[2].map(o=>o==='epitoge'?calque('plus_epitoge',[L.epi||'#B91C1C']):o==='rabat'||o==='jabot'?calque('plus_'+o,[BLANC]):simple('plus_'+o));
 const[ar,vi,ba,co,av,lu,bo,bi,to,...or]=await Promise.all([cl&&calque(`chev_${cl}_ar`,[ch],po),visage(L,e),pil&&L.v[0]==='h'&&calque(`barbe_${L.v}_${e}_${pil}`,[L.ch],1),calque('ten_'+T[0],T[1]),cl&&calque(`chev_${cl}_av`,[ch],po),L.lun&&simple('lun_'+LUN[L.lun]),L.bo&&!voile&&simple('bo_'+BOU[L.bo]),L.bij&&simple('plus_'+BIJ[L.bij]),L.toq&&simple('plus_toque'),...orn]);
 const c=toile(CW,CH),g=c.getContext('2d'),d=(o,ctx=g)=>o&&ctx.drawImage(o.c,o.x,o.y);
 const coupe=o=>{if(!o||!to)return o;const k=toile(o.c.width,o.c.height),x=k.getContext('2d');x.drawImage(o.c,0,0);x.translate(-o.x,-o.y);x.globalCompositeOperation='destination-out';x.beginPath();x.moveTo(0,0);x.lineTo(CW,0);x.lineTo(CW,360);x.quadraticCurveTo(560,170,470,150);x.quadraticCurveTo(360,120,240,150);x.quadraticCurveTo(150,170,0,360);x.fill();return{c:k,x:o.x,y:o.y}};
 d(coupe(ar));
 /* tête, avec l'ombre portée des cheveux */
 const t=toile(CW,CH),x=t.getContext('2d');d(vi,x);d(ba,x);x.globalCompositeOperation='source-atop';if(av&&cl!=='ras'){x.save();x.shadowColor='rgba(20,8,4,.5)';x.shadowBlur=13;x.shadowOffsetX=CW+3;x.shadowOffsetY=7;x.drawImage(av.c,av.x-CW,av.y);x.restore()}g.drawImage(t,0,0);
 d(co);const col=T[2].length?or:[];if(L.bij===1){d(bi)}col.forEach(o=>d(o));if(L.bij>1)d(bi);d(bo);
 const lunAp=L.coif==='voile';if(!lunAp)d(lu);d(coupe(av));if(lunAp)d(lu);d(to);return c}
async function brasDe(L){const T=PLAN(L),[a,b,m]=await Promise.all([charge('bras_main0'),charge('bras_main1'),calque('bras_'+T[3],[T[1][0]])]);const c=toile(CW,CH),g=c.getContext('2d'),s=SPRITES.bras_main0;if(!a||!b||!s)return c;const cl=SPRITES[`tete_${L.v}_calme_0`].m,fo=SPRITES[`tete_${L.v}_calme_1`].m,P=rvb(L.peau),t=Math.max(0,Math.min(1,(lumi(cl)-lumi(P))/(lumi(cl)-lumi(fo)))),{w,h}=s,A=pix(a,w,h),B=pix(b,w,h).data,q=A.data,G=gainP(P,cl.map((v,i)=>v+(fo[i]-v)*t));for(let j=0;j<q.length;j+=4)for(let k=0;k<3;k++)q[j+k]=(q[j+k]+(B[j+k]-q[j+k])*t)*G[k];const k=toile(w,h);k.getContext('2d').putImageData(A,0,0);g.drawImage(k,s.x,s.y);if(m)g.drawImage(m.c,m.x,m.y);return c}
/* ─── Affichage : perso() rend un cadre vide, rempli dès que ses couches sont prêtes ─── */
let _u=0;const FICHES=new Map(),FINI=new Map();
function perso(cle,emo='calme',o={}){const L={...(LOOK[cle]||LOOK.anon)},id='p'+(++_u);FICHES.set(id,{L,emo,o});const gt=(x,y,s,d)=>`<path class="goutte" style="animation-delay:${d}s" d="M${x} ${y} q${8*s} ${13*s} 0 ${19*s} q${-8*s} ${-6*s} 0 ${-19*s}Z"/>`;
 const e=emo==='choqué'?'choc':emo==='colère'?'colere':emo,sup=emo==='sueur'||emo==='peur'?gt(236,196,1,0)+gt(396,190,1.2,.5)+gt(410,250,.8,.9):emo==='choqué'?gt(402,184,1.1,.1):'';
 return`<div class="p3 emo-${e}" data-p="${id}" role="img" aria-label="${esc(o.nom||L.nom||'')}, ${emo}"><div class="p3-c"><canvas class="p3-t"></canvas><canvas class="p3-y"></canvas>${sup?`<svg viewBox="0 0 700 728" aria-hidden="true"><defs><linearGradient id="g${id}" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#dff1ff" stop-opacity=".9"/></linearGradient></defs><g fill="url(#g${id})" stroke="#fff" stroke-opacity=".5">${sup}</g></svg>`:''}</div>${o.pointe?'<canvas class="p3-b"></canvas>':''}</div>`}
const cleL=(L,e)=>{const{nom,...r}=L;return JSON.stringify(r)+e};
const rendu=(L,e)=>{const k=cleL(L,e);if(FINI.has(k))return FINI.get(k);const v=assemble(L,e);FINI.set(k,v);if(FINI.size>16)FINI.delete(FINI.keys().next().value);return v};
function pose3(cv,src,lar){const r=Math.min(1,Math.max(.12,lar*Math.min(2,devicePixelRatio||1)/CW)),w=Math.round(CW*r),h=Math.round(CH*r);cv.width=w;cv.height=h;const x=cv.getContext('2d');x.imageSmoothingQuality='high';if(r<.4){let s=src,W=CW,H=CH;while(W/2>w){const t=toile(W/2|0,H/2|0);t.getContext('2d').drawImage(s,0,0,W/2|0,H/2|0);s=t;W=W/2|0;H=H/2|0}x.drawImage(s,0,0,w,h)}else x.drawImage(src,0,0,w,h)}
async function remplit(el){const f=FICHES.get(el.dataset.p);FICHES.delete(el.dataset.p);if(!f)return;const{L,emo,o}=f,e=FICH[emo]||'calme',lar=el.clientWidth||320;if(!L.v)L.v=L.f?'fj':'hj';try{const c=await rendu(L,e);if(!el.isConnected)return;pose3(el.querySelector('.p3-t'),c,lar);el.classList.add('pret');
 if(o.pointe){const b=await brasDe(L),z=el.querySelector('.p3-b');if(z){pose3(z,b,lar);z.classList.add('va')}}
 /* clignement : seules les paupières changent */
 if(lar>170&&(e==='calme'||e==='confiant'||e==='triste')&&!L.fige&&L.lun!==4){const k=await rendu(L,'clin'),y=el.querySelector('.p3-y');if(!el.isConnected||!y)return;const t=toile(CW,CH),g=t.getContext('2d');g.drawImage(k,0,0);g.globalCompositeOperation='destination-in';const m=toile(CW,CH),q=m.getContext('2d');q.filter='blur(3px)';for(const[x,w]of[[293,33],[382,36]]){q.beginPath();q.ellipse(x,264,w,14,0,0,7);q.fill()}g.drawImage(m,0,0);pose3(y,t,lar);y.classList.add('va')}}catch(x){console.error(x)}}
let FILE=[],OCC=false;async function defile(){if(OCC)return;OCC=true;while(FILE.length){const el=FILE.shift();if(el.isConnected)await remplit(el);else FICHES.delete(el.dataset.p);if(FILE.length)await new Promise(r=>setTimeout(r,0))}OCC=false}
const VUS=new IntersectionObserver(l=>{for(const e of l)if(e.isIntersecting){VUS.unobserve(e.target);if(e.target.closest('.acteur,.at-s'))FILE.unshift(e.target);else FILE.push(e.target)}defile()},{rootMargin:'200px'});
new MutationObserver(l=>{for(const m of l)for(const n of m.addedNodes)if(n.nodeType===1){if(n.matches('.p3'))VUS.observe(n);n.querySelectorAll('.p3').forEach(x=>VUS.observe(x))}}).observe(document.documentElement,{childList:true,subtree:true});
/* Les couches les plus utiles sont décodées pendant que le joueur lit le menu */
const prechauffe=()=>{const l=['jug','def','pro'].flatMap(k=>['calme','confiant'].map(e=>[LOOK[k],e]));const f=()=>{const a=l.shift();if(a)rendu({...a[0],v:a[0].v||'fj'},a[1]).then(()=>setTimeout(f,120))};setTimeout(f,1500)};
const avatar=(cle,emo)=>`<div class="avatar">${perso(cle,emo||'calme')}</div>`;

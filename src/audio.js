/* ═══ MOTEUR AUDIO SYNTHÉTISÉ (Web Audio API, aucun fichier) ═══ */
const Son=(()=>{let C,mus,sfx,master,noise,timer,next=0,pas=0,mode='enquete',on={m:false,s:true};
const hz=n=>440*Math.pow(2,(n-69)/12);
/* Quatre accords par boucle, ré mineur ; [basse, notes d'arpège] */
const MOD={
menu:{bpm:66,ac:[[38,[62,65,69,74]],[34,[58,65,70,74]],[41,[60,65,69,72]],[36,[60,64,67,72]]],arp:.035,pad:.05,bat:0},
enquete:{bpm:84,ac:[[38,[62,65,69,72]],[38,[62,65,68,72]],[34,[58,62,65,70]],[33,[57,61,64,69]]],arp:.045,pad:.04,bat:1},
tension:{bpm:132,ac:[[38,[62,65,69,74]],[41,[65,68,72,77]],[34,[58,62,65,70]],[33,[57,61,64,69]]],arp:.07,pad:.05,bat:2},
jour:{bpm:148,ac:[[38,[62,65,68,74]],[39,[63,66,70,75]],[38,[62,65,68,74]],[33,[57,61,64,67]]],arp:.075,pad:.045,bat:3},
verdict:{bpm:100,ac:[[38,[62,65,69,74]],[38,[62,65,70,74]],[37,[61,64,69,73]],[33,[57,61,64,69]]],arp:.02,pad:.08,bat:4}};
function init(){if(C){if(C.state==='suspended')C.resume();return true}const A=window.AudioContext||window.webkitAudioContext;if(!A)return false;try{C=new A()}catch(e){return false}
 master=C.createDynamicsCompressor();master.threshold.value=-14;master.connect(C.destination);mus=C.createGain();mus.gain.value=on.m?.8:0;mus.connect(master);sfx=C.createGain();sfx.gain.value=on.s?.9:0;sfx.connect(master);
 const b=C.createBuffer(1,C.sampleRate*1.2,C.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;noise=b;next=C.currentTime+.05;timer=setInterval(plan,60);return true}
function osc(type,f,t,dur,vol,out,{f2,a=.005,lp,q}={}){const o=C.createOscillator(),g=C.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+dur);let n=o;if(lp){const l=C.createBiquadFilter();l.type='lowpass';l.frequency.value=lp;l.Q.value=q||1;o.connect(l);n=l}n.connect(g);g.connect(out);o.start(t);o.stop(t+dur+.05)}
function bruit(t,dur,vol,out,type='bandpass',f=1000,q=1,f2){const s=C.createBufferSource();s.buffer=noise;const l=C.createBiquadFilter();l.type=type;l.frequency.setValueAtTime(f,t);if(f2)l.frequency.exponentialRampToValueAtTime(f2,t+dur);l.Q.value=q;const g=C.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(l);l.connect(g);g.connect(out);s.start(t,Math.random()*.2);s.stop(t+dur+.02)}
function plan(){if(!C||!on.m||C.state!=='running'||document.hidden){if(C)next=Math.max(next,C.currentTime+.05);return}
 while(next<C.currentTime+.18){const M=MOD[mode],d=60/M.bpm/4,s=pas%16,ac=M.ac[Math.floor(pas/16)%4],t=next;
 if(s===0){for(const n of ac[1].slice(0,3))osc('sawtooth',hz(n-12),t,d*17,M.pad*.5,mus,{a:d*4,lp:mode==='tension'||mode==='jour'?1100:600});osc('sine',hz(ac[0]-12),t,d*15,.16,mus,{a:.02})}
 const bs=M.bat>=2&&M.bat<4?[0,2,4,6,8,10,12,14]:[0,6,8,14];if(bs.includes(s))osc('sawtooth',hz(ac[0]+(s%8===6?12:0)),t,d*1.7,.11,mus,{lp:420,q:4});
 const ar=M.bat>=2&&M.bat<4?1:2;if(s%ar===0&&!(M.bat===4&&s%4)){const n=ac[1][(pas/ar|0)%4]+((pas/ar|0)%8>3?12:0);osc('triangle',hz(n),t,d*2.6,M.arp,mus);if(s%4===0)osc('sine',hz(n+12),t+d*3,d*2,M.arp*.35,mus)}
 if(M.bat===1){if(s===0||s===10)osc('sine',95,t,.16,.2,mus,{f2:42});if(s%4===2)bruit(t,.03,.03,mus,'highpass',7000);if(s===4||s===12)bruit(t,.05,.035,mus,'bandpass',2400,3)}
 if(M.bat===2||M.bat===3){if(s%4===0)osc('sine',125,t,.17,.34,mus,{f2:42});if(s===4||s===12)bruit(t,.13,.13,mus,'bandpass',1800,.8);bruit(t,.025,s%2?.02:.045,mus,'highpass',8000);if(M.bat===3&&s%8===7)osc('square',hz(ac[1][0]+24),t,.05,.02,mus)}
 if(M.bat===4){if(s===0||s===3)osc('sine',70,t,.4,.4,mus,{f2:36})}
 next+=d;pas++}}
const F={
clic(t){osc('triangle',880,t,.06,.12,sfx,{f2:620})},
survol(t){osc('sine',1300,t,.03,.025,sfx)},
frappe(t){osc('square',1050+Math.random()*260,t,.022,.035,sfx,{lp:2600});bruit(t,.012,.03,sfx,'highpass',5000)},
page(t){bruit(t,.22,.22,sfx,'bandpass',2200,.7,5200);bruit(t+.13,.16,.13,sfx,'bandpass',3600,.8,1500)},
marteau(t){for(const k of[0,.32]){osc('sine',210,t+k,.2,.7,sfx,{f2:62});bruit(t+k,.06,.55,sfx,'bandpass',900,1.4);osc('triangle',520,t+k,.05,.25,sfx,{f2:180})}},
tampon(t){osc('sine',130,t,.26,.9,sfx,{f2:36});bruit(t,.09,.6,sfx,'lowpass',1400);bruit(t+.02,.2,.08,sfx,'highpass',3000)},
objection(t){bruit(t,.16,.5,sfx,'highpass',900,.6,6000);osc('sawtooth',90,t+.1,.55,.45,sfx,{f2:34,lp:900});bruit(t+.1,.35,.75,sfx,'lowpass',2600,.6,200);for(const n of[50,57,62,65])osc('sawtooth',hz(n+12),t+.1,.6,.11,sfx,{lp:2600})},
whoosh(t){bruit(t,.28,.22,sfx,'bandpass',500,1.1,3200)},
ok(t){osc('triangle',hz(74),t,.16,.2,sfx);osc('triangle',hz(81),t+.09,.3,.2,sfx)},
erreur(t){osc('sawtooth',116,t,.6,.32,sfx,{f2:52,lp:700});osc('sawtooth',123,t,.6,.26,sfx,{f2:55,lp:700});bruit(t,.3,.25,sfx,'lowpass',500)},
fissure(t){for(let i=0;i<6;i++)bruit(t+i*.035+Math.random()*.02,.03,.3,sfx,'highpass',2600+Math.random()*2500)},
bip(t){osc('square',1200,t,.06,.07,sfx,{lp:3000})},
alarme(t){for(const k of[0,.22,.44])osc('square',k===.22?660:880,t+k,.18,.12,sfx,{lp:2400})},
indice(t){[76,79,84,88].forEach((n,i)=>osc('sine',hz(n),t+i*.07,.4,.16,sfx))},
victoire(t){const m=[[62,0,.12],[62,.12,.12],[62,.24,.12],[66,.36,.3],[64,.66,.15],[66,.81,.15],[69,.96,.3],[74,1.26,.9]];for(const[n,k,d]of m){osc('square',hz(n+12),t+k,d+.12,.09,sfx,{lp:3200});osc('sawtooth',hz(n),t+k,d+.1,.09,sfx,{lp:1800})}for(const n of[50,57,62,66,69])osc('sawtooth',hz(n),t+1.26,1.5,.06,sfx,{lp:1700,a:.02});bruit(t+1.26,1,.12,sfx,'highpass',6000);osc('sine',110,t+1.26,.5,.5,sfx,{f2:45})},
defaite(t){[[62,0],[61,.3],[60,.6],[57,.9]].forEach(([n,k])=>{osc('sawtooth',hz(n),t+k,.55,.13,sfx,{lp:900});osc('sine',hz(n-12),t+k,.7,.2,sfx)})}};
function j(n){if(!C||!on.s||C.state!=='running')return;const t=C.currentTime+.005;try{F[n](t)}catch(e){}
 if(/victoire|objection|defaite/.test(n)&&on.m){const d=n==='objection'?.5:2.6;mus.gain.cancelScheduledValues(t);mus.gain.setTargetAtTime(.18,t,.03);mus.gain.setTargetAtTime(.8,t+d,.4)}}
return{init,j,theme(m){if(MOD[m]&&m!==mode){mode=m;pas=0}},set(k,v){on[k]=v;if(!C)return;(k==='m'?mus:sfx).gain.setTargetAtTime(v?(k==='m'?.8:.9):0,C.currentTime,.05)},get on(){return on},get mode(){return mode}}})();

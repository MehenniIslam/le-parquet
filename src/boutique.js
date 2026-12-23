/* ═══ BOUTIQUE : tenues et accessoires payés en écus, gagnés uniquement en jouant ═══ */
const MARINE='#1d2d5c',BORD='#5d1226',ROUGE='#a3121d',CREME='#eee6d6';
const RAYON={ten:'Tenues',cou:'Rabat',lun:'Lunettes',bo:'Boucles d’oreilles',bij:'Bijoux',toq:'Coiffe'};
/* id : [rayon, nom, prix, valeur portée, description] ; prix 0 = offert */
const ARTICLES={
noire:['ten','Robe noire d’audience',0,'noire','La tenue du quotidien, avec rabat blanc et épitoge.'],
chemise:['ten','Chemise de permanence',120,'chemise','Pour les gardes à vue de trois heures du matin.'],
colroule:['ten','Col ras noir',160,'colroule','Sobre, pour relire un dossier au calme.'],
anthracite:['ten','Costume anthracite',320,'anthracite','Coupe droite, cravate rouge.'],
marine:['ten','Costume bleu marine',380,'marine','Chemise blanche, cravate dorée.'],
blazer:['ten','Veste noire',420,'blazer','Veste cintrée sur chemise crème.'],
camel:['ten','Veste camel',480,'camel','Veste claire sur chemise noire.'],
soie:['ten','Robe de soie noire',650,'soie','Le même modèle, en soie brillante.'],
bordeaux:['ten','Costume bordeaux',700,'bordeaux','Chemise noire, cravate noire.'],
nuit:['ten','Robe bleu nuit',800,'nuit','Soie bleu nuit et rabat blanc.'],
ivoire:['ten','Costume ivoire',950,'ivoire','Impossible à porter sans conviction.'],
rouge:['ten','Robe rouge',1200,'rouge','Grande robe rouge et épitoge.'],
galons:['ten','Robe noire à galons d’or',1600,'galons','Deux galons dorés de chaque côté du rabat.'],
imperiale:['ten','Robe violette à galons d’or',2000,'imperiale','Soie violette, galons dorés.'],
hermine:['ten','Grande robe d’hermine',2800,'hermine','Robe rouge et larges bandes de fourrure mouchetée.'],
rabat:['cou','Rabat plissé',0,0,'Le rabat blanc classique.'],
jabot:['cou','Jabot à volants',220,1,'Cinq volants superposés, avec toutes les robes.'],
carre:['lun','Monture noire',0,1,'Rectangulaire et discrète.'],
ronde:['lun','Rondes dorées',180,2,'Monture fine en métal doré.'],
papillon:['lun','Papillon rouges',260,3,'Pour lever un sourcil avec autorité.'],
soleil:['lun','Verres noirs',360,4,'L’accusé ne saura jamais ce que tu regardes.'],
puce:['bo','Puces dorées',0,1,'Deux points d’or.'],
creole:['bo','Petites créoles',140,2,'Anneaux dorés.'],
pendant:['bo','Perles pendantes',240,3,'Une perle au bout d’un fil d’or.'],
collier:['bij','Collier de perles',450,1,'Un rang de perles sur la tenue.'],
broche:['bij','Broche balance',520,2,'La balance de la justice, en or.'],
medaille:['bij','Médaille',900,3,'Ruban rouge, étoile dorée.'],
toque:['toq','Toque à galons d’or',1100,1,'Velours noir, deux galons dorés.']};
const HABITS={
noire:['robe',[NUIT],'r'],soie:['soie',['#1c1c22'],'r'],nuit:['soie',['#1a2a5e'],'r'],rouge:['robe',[ROUGE],'r'],galons:['robe',[NUIT],'rg'],imperiale:['soie',['#4a2470'],'rg'],hermine:['robe',[ROUGE],'h'],
chemise:['chemise',['#e9edf3','#23252d']],colroule:['pull',['#1d1e24']],anthracite:['costume',['#3b3f47',BLANC,ROUGE]],marine:['costume',[MARINE,BLANC,'#c39a2c']],bordeaux:['costume',[BORD,'#1d1a1f','#141317']],ivoire:['costume',[CREME,'#f6f3ec','#8c1d2b']],blazer:['blazer',['#1c1d22',CREME,CREME]],camel:['blazer',['#b98e58','#1f2026','#1f2026']]};
const planDe=p=>{const h=HABITS[p.ten]||HABITS.noire,r=h[2],cou=p.cou?'jabot':'rabat';return[h[0],h[1],!r?[]:r==='h'?['hermine',cou]:[...(r==='rg'?['galons']:[]),cou,'epitoge','fourrure'],r?'large':'etroit']};
const artDe=(s,v)=>Object.keys(ARTICLES).find(k=>ARTICLES[k][0]===s&&ARTICLES[k][3]===v);
const aMoi=(k,e=E)=>ARTICLES[k][2]===0||e.ach.includes(k);
const soldeDe=e=>Math.max(0,e.sous-e.ach.reduce((s,k)=>s+ARTICLES[k][2],0)),solde=()=>soldeDe(E);
const ecus=n=>n.toLocaleString('fr-FR').replace(/\s/g,'\u00a0')+'\u00a0écus';
/* Un personnage ne porte que ce que son compte possède */
const depouille=(p,e)=>{for(const s in RAYON){const k=artDe(s,p[s]);if(k&&!aMoi(k,e))p[s]=s==='ten'?'noire':0}return p};
let BT=null;
const pieceB=()=>{const m=$('.bt-l');return m?m.scrollLeft:0};
function vBoutique(){VUE='boutique';if(!BT||BT.c!==CPT.id)BT={c:CPT.id,s:'ten',k:null,p:{...CPT.p}};
 rendre(entete('boutique')+`<main class="page atelier boutq"><div class="at-v"><div class="at-s" id="bt-s"></div><div class="bt-a" id="bt-a" aria-live="polite"></div></div><div class="at-f"><div class="bt-h"><h1>Boutique</h1><p class="bt-so">${ic('ecu')}<b id="bt-so"></b></p></div><p class="chapo">Les écus se gagnent seulement en jouant : affaires, affaire du jour et partiels blancs. Aucun argent réel.</p><div class="filtres bt-l" role="group" aria-label="Rayons">${Object.entries(RAYON).map(([k,t])=>`<button class="puce" data-bs="${k}">${t}</button>`).join('')}</div><div class="bt-g" id="bt-g"></div></div></main>`,'v-boutique');majBoutique(1)}
function lookEssai(p,f){const s=LOOK.pro;LOOK.pro=lookDe(p);const r=f();LOOK.pro=s;return r}
function majBoutique(tout){const p=BT.p,k=BT.k||artDe(BT.s,p[BT.s]),a=k&&ARTICLES[k],s=solde();$('#bt-so').textContent=ecus(s);
 $$('[data-bs]').forEach(b=>{const o=b.dataset.bs===BT.s;b.classList.toggle('on',o);b.setAttribute('aria-pressed',o)});
 lookEssai(p,()=>change3($('#bt-s'),perso('pro','confiant',{nom:CPT.p.nom})));
 const porte=a&&CPT.p[a[0]]===a[3],robe=!!(HABITS[p.ten]||[])[2];
 $('#bt-a').innerHTML=!a?`<p>Rien de porté dans ce rayon. Touche un article pour l’essayer.</p>`:`<div><strong>${T(a[1])}</strong><p>${T(a[4])}${a[0]==='cou'&&!robe?' <b>Visible avec une robe.</b>':''}${a[0]==='bo'&&p.coif==='voile'?' <b>Caché sous le voile.</b>':''}</p></div>${porte?(a[2]===0&&(a[0]==='ten'||a[0]==='cou')?'<span class="bt-ok">Tu la portes</span>'.replace('la portes',a[0]==='cou'?'le portes':'la portes'):`<button class="btn" data-a="btote">Retirer</button>`):aMoi(k)?`<button class="btn or" data-a="btmet">Porter</button>`:s>=a[2]?`<button class="btn or" data-a="btach">Acheter pour ${ecus(a[2])}</button>`:`<span class="bt-man">Encore ${ecus(a[2]-s)} à gagner</span>`}`;
 if(tout)$('#bt-g').innerHTML=Object.keys(ARTICLES).filter(x=>ARTICLES[x][0]===BT.s).map(x=>{const r=ARTICLES[x];return`<button type="button" class="bt-c bt-${r[0]}" data-art="${x}"><span class="bt-i">${lookEssai({...CPT.p,[r[0]]:r[3],...(r[0]==='cou'&&!(HABITS[CPT.p.ten]||[])[2]?{ten:'noire'}:{}),...(r[0]==='bo'?{coif:CPT.p.coif==='voile'?'chignon':CPT.p.coif}:{})},()=>perso('pro','calme'))}</span><strong>${T(r[1])}</strong><span class="bt-p"></span></button>`}).join('');
 $$('.bt-c').forEach(b=>{const x=b.dataset.art,r=ARTICLES[x],w=CPT.p[r[0]]===r[3];b.classList.toggle('on',x===k);b.setAttribute('aria-pressed',x===k);b.classList.toggle('cher',!aMoi(x)&&s<r[2]);b.querySelector('.bt-p').innerHTML=w?'<b>Porté</b>':aMoi(x)?'À toi':ecus(r[2])})}
const change3=(el,h)=>{for(const o of[...el.children])if(o.matches('.p3'))o.classList.contains('vieux')&&!o.classList.contains('pret')?o.remove():o.classList.add('vieux');el.insertAdjacentHTML('beforeend',h)};
function porteB(k,v){const s=ARTICLES[k][0];CPT.p[s]=v;CPT.p=propreP(CPT.p);BT.p={...CPT.p};habille();sauve();const m=$('.moi .avatar');if(m)m.outerHTML=avatar('pro','calme');majBoutique()}
const ACTB={btach(){const k=BT.k;if(!k||aMoi(k)||solde()<ARTICLES[k][2])return;E.ach=[...new Set([...E.ach,k])].sort();Son.j('victoire');porteB(k,ARTICLES[k][3])},
btmet(){const k=BT.k||artDe(BT.s,BT.p[BT.s]);Son.j('marteau');porteB(k,ARTICLES[k][3])},
btote(){const k=BT.k||artDe(BT.s,BT.p[BT.s]);BT.k=null;porteB(k,ARTICLES[k][0]==='ten'?'noire':0)}};
function clicBoutique(d){if(d.bs){BT.s=d.bs;BT.k=null;BT.p={...CPT.p};Son.j('clic');majBoutique(1);return true}if(d.art){const a=ARTICLES[d.art];BT.k=d.art;BT.p={...CPT.p,[a[0]]:a[3]};Son.j('clic');majBoutique();return true}return false}

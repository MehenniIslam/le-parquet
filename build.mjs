import {buildSync} from 'esbuild';import fs from 'fs';import {execFileSync} from 'child_process';
const r=f=>fs.readFileSync(f,'utf8');
const three=buildSync({entryPoints:['src/scene.js'],bundle:true,minify:true,format:'iife',write:false,target:'es2020',legalComments:'inline'}).outputFiles[0].text.replace(/<\/script/g,'<\\/script');
execFileSync('npx',['tailwindcss','-c','tailwind.config.cjs','-i','src/styles.css','-o','/tmp/out.css'],{stdio:'inherit'});
const f=(n,p,s,w)=>`@font-face{font-family:'${n}';font-style:${s};font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync('node_modules/@fontsource-variable/'+p).toString('base64')}) format('woff2')}`;
const css=f('Inter','inter/files/inter-latin-wght-normal.woff2','normal','100 900')+f('Playfair Display','playfair-display/files/playfair-display-latin-wght-normal.woff2','normal','400 900')+f('Playfair Display','playfair-display/files/playfair-display-latin-wght-italic.woff2','italic','400 900')+'\n'+r('/tmp/out.css');
const app=['d1_refs','d2_niveaux','d3_affaires','d4_jour','d5_partiels','audio','chars','comptes','partiels','app'].map(x=>r('src/'+x+'.js')).join('\n');
let h=r('src/index.html').replace('/*CSS*/',()=>css).replace('/*THREE*/',()=>three).replace('/*APP*/',()=>app);
fs.mkdirSync('dist',{recursive:true});fs.writeFileSync('dist/le-parquet.html',h);console.log((h.length/1024|0)+' Ko');

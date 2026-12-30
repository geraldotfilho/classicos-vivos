// node go.mjs <porta> <saida> <modo> ... | modos: q k:f,k:f (amostras com letreiro)  | r i n (parte i de n do filme inteiro, com sobra) | p (PNG inicio/meio/fim)
// Variaveis: FLOW=1 tira quem aparece cortado na borda; FLOW=sem-crianca tira tambem o Grilo; SO=7,8 faz so esses planos
import chromium from '@sparticuz/chromium';import {chromium as pw} from 'playwright-core';import http from 'http';import fs from 'fs';
const [,,port,out,mode,...A]=process.argv,D=import.meta.dirname;
const beats=fs.readFileSync(D+'/beats.json','utf8'),vs=JSON.stringify(JSON.parse(fs.readFileSync(D+'/versos.json','utf8')));
http.createServer((q,r)=>{if(q.url=='/'){r.setHeader('content-type','text/html');return r.end(`<meta charset=utf8><script>RES=${mode=='p'?1:2/3};FLOW='${process.env.FLOW||''}';SEMRODA=${process.env.SEMRODA?1:0};BEATS=${beats};VERSOS=${vs}</script><script type=importmap>{"imports":{"three":"/node_modules/three/build/three.module.js"}}</script><script type=module src=/scene.js></script>`)}try{const d=fs.readFileSync(D+q.url);r.setHeader('content-type','text/javascript;charset=utf8');r.end(d)}catch{r.statusCode=404;r.end()}}).listen(+port);
const b=await pw.launch({executablePath:await chromium.executablePath(),args:[...chromium.args,'--use-angle=swiftshader','--enable-unsafe-swiftshader'],headless:true});
const p=await b.newPage();p.on('pageerror',e=>{console.log('ERR '+e.stack);process.exit(1)});p.on('console',m=>/error|warn/.test(m.type())&&!/GPU stall|GL Driver|favicon|404/.test(m.text())&&console.log(m.text().slice(0,300)));
await p.goto(`http://localhost:${port}/`);await p.waitForFunction('window.ready',null,{timeout:60000});const SH=await p.evaluate(()=>SHOTS);
const sv=(f,d)=>fs.writeFileSync(f,Buffer.from(d.split(',')[1],'base64'));const t0=Date.now();let c=0;fs.mkdirSync(out,{recursive:true});
if(mode=='shots')console.log(JSON.stringify(SH));
if(mode=='q')for(const a of A){const[k,u]=a.split(':').map(Number),s=SH[k-1],fr=Math.round(s.fa+(s.fb-1-s.fa)*u);await p.evaluate(([k,f])=>CL(k,f),[k,fr]);sv(`${out}/${String(k).padStart(2,'0')}_${u}.jpg`,await p.evaluate(([k,f])=>LB(k,f),[k,fr]));c++}
if(mode=='f')for(const a of A){const[k,i=0,n=1]=a.split(':').map(Number),s=SH[k-1];for(let f=s.fa-12+i;f<s.fb+12;f+=n){sv(`${out}/p${String(k).padStart(2,'0')}_${String(f-s.fa+12).padStart(3,'0')}.jpg`,await p.evaluate(([k,f])=>CL(k,f),[k,f]));c++}}
if(mode=='r'){const L=[];for(const s of SH)for(let f=s.fa-12;f<s.fb+12;f++)L.push([s,f]);const[i,n]=A.map(Number);for(const d of['l','v'])fs.mkdirSync(`${out}/${d}`,{recursive:true});
 for(let j=i;j<L.length;j+=n){const[s,f]=L[j],g=await p.evaluate(([k,f,v])=>[CL(k,f),v?LB(k,f):0],[s.n,f,f>=s.fa&&f<s.fb]);sv(`${out}/l/p${String(s.n).padStart(2,'0')}_${String(f-s.fa+12).padStart(3,'0')}.jpg`,g[0]);if(g[1])sv(`${out}/v/${String(f).padStart(4,'0')}.jpg`,g[1]);c++}}
if(mode=='p')for(const s of SH.filter(s=>process.env.SO?process.env.SO.split(',').includes(''+s.n):!A[1]||s.n%+A[1]==+A[0]))for(const[n,f]of[['ini',s.fa-12],['meio',Math.round((s.fa+s.fb)/2)],['fim',s.fb+11]]){sv(`${out}/esp_p${String(s.n).padStart(2,'0')}_${n}${process.env.FLOW=='sem-crianca'?'_sem-grilo':''}.png`,await p.evaluate(([k,f])=>PN(k,f),[s.n,f]));c++}
if(c)console.log('ms/q',Math.round((Date.now()-t0)/c));await b.close();process.exit()

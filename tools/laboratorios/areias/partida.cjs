// A partida inteira do laboratório 1, em sequência e só com toques, no navegador (Playwright global; fora do npm).
// Uso, com um servidor na raiz do projeto: node tools/laboratorios/areias/partida.cjs <largura> <altura> [endereço]
// Existe porque testar cada fase em separado deixou passar um defeito que só aparecia na passagem entre elas (2026-12-25).
const {chromium}=require('playwright');const [,,W,H]=process.argv.map(Number), BASE=process.argv[4]||'http://localhost:8123';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const c=await b.newContext({viewport:{width:W,height:H},hasTouch:true});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));const t0=Date.now(),L=(...a)=>console.log(`[${W}x${H} ${((Date.now()-t0)/1000).toFixed(0)}s]`,...a);
await p.goto(BASE+'/viagem-ao-centro-da-terra/laboratorios/areias/index.html?q=4&medir=0&rapido=1');
const E=(f,a)=>p.evaluate(f,a),ate=async(f,a,s=25)=>{try{await p.waitForFunction(f,a,{timeout:s*1000,polling:60});return 1}catch{L('PAROU',f.toString().slice(0,80),JSON.stringify(await E(()=>LAB.estado)));await b.close();process.exit(1)}};
// Número inválido (NaN) no desenho: aqui a tela continua bonita, mas a placa de vídeo do tablet pinta tudo de preto (rio, 2026-12-25)
const sao=async(t)=>{const r=await E(()=>{const L=LAB.lugarAtual();if(!L)return[];const ruim=[],ok=(v)=>v==null||typeof v==='boolean'||(typeof v==='number'?Number.isFinite(v):v.isTexture||!v.toArray||v.toArray().every(Number.isFinite));
  L.pintura.cena.traverse(o=>{if(o.material&&o.material.uniforms)for(const[k,u]of Object.entries(o.material.uniforms))if(!ok(u.value))ruim.push(k);if(o.isInstancedMesh&&!o.instanceMatrix.array.every(Number.isFinite))ruim.push('grãos da paisagem');if(!o.position.toArray().every(Number.isFinite))ruim.push('posição')});return[...new Set(ruim)]});if(r.length){L('NÚMERO INVÁLIDO em',t+':',r.join(', '));await b.close();process.exit(1)}};
const toca=async t=>{const [x,y]=await E(t=>{const v=LAB.mesa.potes[t].grupo.position.clone();v.y=.55;return LAB.palco.naTela(v)},t);await p.touchscreen.tap(x,y)};
const arr=async d=>{const [x,y,r]=await E(()=>[LAB.lupa.cx,LAB.lupa.cy,LAB.lupa.raio]);await p.mouse.move(x-d*r*.7,y);await p.mouse.down();for(let k=1;k<=4;k++)await p.mouse.move(x-d*r*.7+d*r*.35*k,y);await p.mouse.up()};
await ate(()=>window.LAB&&LAB.estado.fase==='mesa');await p.waitForTimeout(300);
for(const t of ['praia','duna','deserto','rio','vulcao']){await toca(t);await ate(t=>LAB.estado.fase==='viagem'&&LAB.estado.lugar===t&&LAB.lupa.aberta,t);await p.waitForTimeout(300);
 if(t==='vulcao'){for(let k=0;k<3;k++){await p.touchscreen.tap(W*.3,H*.22);await p.waitForTimeout(250)}await ate(()=>LAB.mundo.ima)}else if(t==='duna')await p.waitForTimeout(500);
 let k=0;while(k<60&&!await E(()=>LAB.estado.feito||LAB.estado.fase!=='viagem')){await arr(t==='duna'||t==='rio'?1:k%2?-1:1);k++;await sao(t);await p.waitForTimeout(t==='duna'?200:30)}
 await ate(()=>!document.getElementById('pausa').hidden);await p.waitForTimeout(1500);if(await E(()=>LAB.estado.fase!=='viagem'))await ate(()=>false,0,1);   // a pausa espera: não volta sozinha
 for(const i of['#repetir-viagem','#guardar-areia']){const q=await p.locator(i).boundingBox();if(q.x<0||q.x+q.width>W||q.y+q.height>H){L('botão fora da tela',i,q);process.exit(1)}}
 if(t==='rio'){await p.locator('#repetir-viagem').tap();await ate(()=>!LAB.estado.feito&&!LAB.estado.livre);let k=0;while(k<60&&!await E(()=>LAB.estado.feito)){await arr(1);k++;await sao(t);await p.waitForTimeout(30)}await ate(()=>LAB.estado.livre);L('rio repetido')}
 await p.locator('#guardar-areia').tap();await ate(t=>LAB.estado.vistos.includes(t)&&LAB.estado.fase!=='viagem',t)}
L('cinco viagens feitas');await ate(()=>LAB.estado.fase==='etiquetas');await p.waitForTimeout(900);
for(const t of ['praia','rio','vulcao','duna','deserto']){await toca(t);await ate(t=>LAB.estado.aberto===t,t,6);await p.locator(`[data-tipo=${t}]`).tap();await ate(t=>LAB.estado.certas.includes(t),t,6);await p.waitForTimeout(250)}
L('cinco etiquetas');await ate(()=>LAB.estado.fase==='grao');await p.waitForTimeout(900);await toca('vulcao');await ate(()=>LAB.estado.aberto==='vulcao',0,6);await p.waitForTimeout(300);await p.locator('#confirma').tap();await ate(()=>LAB.estado.fase==='fim');L('FIM da partida inteira; erros:',er.length?er:'nenhum');await b.close()})()

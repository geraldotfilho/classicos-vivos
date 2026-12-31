import {T,R,S,cam,W,H,FPS,m,box,cyl,sph,glow,halo,mat,sm,lerp,clamp,V,person,pose,walk,mini,all,CG,SG} from './base.js';
import * as K from './sets.js';
const BT=window.BEATS;export const beat=t=>{let i=BT.findIndex(b=>b>t);if(i<0)i=BT.length-1;if(i<1)i=1;return i-1+(t-BT[i-1])/(BT[i]-BT[i-1])};
const hit=t=>{const f=beat(t)%1;return Math.exp(-f*5)};// 1 na batida
const CEIL=box(0x5b667c,0,5.25,0,10.6,.2,7.6,K.CELL);
const flame=glow(0xffc45e);
// ===== elenco (uma cor forte por personagem)
const cel=K.CELL,ext=K.EXT;
// window.ROUPA (go.mjs --roupa): as cores da ilustração no lugar das cores fortes que separam os bonecos
const TOM={grilo:0x5f9c3a,tome:0x8fa88a,clara:0x4f8a3f,marta:0x4f8a3f,caua:0xcdb48c,juca:0x7a5230,bast:0x7f868e,rosa:0xa8502f,rab:0x6b5138,davi:0x8a8f96,v1:0xb8808a,v2:0x6d8296,v3:0xc9a63a,lenco:0xc0392b},cor=(n,c)=>window.ROUPA?TOM[n]??c:c;
const N={
 robin:person({set:cel,c:0x1f9d3a,s:0xe9b994,hat:0x1a8a32,hair:0x8a4a22,pants:0x1b6e2c}),
 joao:person({set:cel,h:1.95,w:1.28,c:0x7c7a22,s:0xdba884,hair:0x7a3f1c,beard:1,pants:0x4a4a1c}),
 grilo:person({set:cel,h:1.36,c:cor('grilo',0x9fdc3a),s:0x8a5733,hair:0x1d1613,curls:1,pants:0x4c4438}),
 tome:person({set:cel,h:1.8,w:1.12,c:cor('tome',0xf2efe6),s:0x5a3520,hair:0x17110e,beard:1,apron:1,bare:1,pants:0x6a6458}),
 clara:person({set:cel,h:1.64,c:cor('clara',0xd8343a),s:0xf0c3a0,hair:0x7a3d22,scarf:cor('lenco',0xffffff),skirt:1,braidb:1,bun:0}),
 marta:person({set:cel,h:1.52,c:cor('marta',0x9a6fd0),s:0xe8bd90,hair:0xb9c0cb,brow:0x8d939e,bun:1,skirt:1,apron:1}),
 caua:person({set:cel,h:1.74,c:cor('caua',0xf0a72c),s:0x9c6238,hair:0x120d0b,longhair:1,pants:0x5e4326,bag:0}),
 juca:person({set:cel,h:1.6,w:1.1,c:cor('juca',0xe0682a),s:0xe6b48f,hair:0xf2f0ea,brow:0xf2f0ea,must:1,prop:'gaita',pants:0x6a5238}),
 bast:person({set:cel,h:1.78,w:1.1,c:cor('bast',0x8f9cb0),s:0xe0b08c,hair:0x9aa0aa,beard:1,pants:0x4d5561}),
 rosa:person({set:ext,h:1.66,c:cor('rosa',0xc9502b),s:0x7d4d2e,hair:0x1d1613,kerch:0xf0b429,skirt:1,apron:1,prop:'lanterna'}),
 rab:person({set:ext,h:1.7,c:cor('rab',0x1f9c9c),s:0xe8bb96,hair:0xf0f0ee,brow:0xe6e6e2,bald:1,prop:'rabeca',pants:0x5a4a34}),
 tam:person({set:ext,h:1.82,w:1.15,c:0x2f62b8,s:0x5a3520,beard:1,hair:0x1d1613,prop:'tambor',bare:1}),
 davi:person({set:ext,h:1.78,c:cor('davi',0x7d93b0),s:0xe3b08a,hair:0x6b3d1e,helm:0xa9b6c6,prop:'lanca',pants:0x5a6880}),
 mari:person({set:K.WOOD,h:1.7,c:0xe8dcc0,s:0x6b4026,hair:0x17110e,braids:1,hood:0x8a5528,cape:0x8a5528,bag:1,pants:0x5a4228}),
 v1:person({set:ext,h:1.72,c:cor('v1',0xe07aa0),s:0xa66d45,skirt:1,hair:0x1d1613,bun:1,prop:'lanterna'}),
 v2:person({set:ext,h:1.84,w:1.1,c:cor('v2',0x5aa7d8),s:0xe6b693,beard:1,hair:0xb0622c}),
 v3:person({set:ext,h:1.62,c:cor('v3',0xd8d23a),s:0x5a3520,hair:0xc9ccd2,brow:0xc9ccd2,curls:1}),
};
// trancas da Clara
for(const e of[-1,1])cyl(0x7a3d22,e*.17,-.06,.08,.07,.42,.07,N.clara.hd);
// chave e cinto do carcereiro
{const k=new T.Group();N.bast.hip.add(k);k.position.set(.3,-.12,.05);const q=new T.Mesh(new T.TorusGeometry(.07,.018,8,18),mat(0xf0b93a));k.add(q);cyl(0xf0b93a,0,-.18,0,.035,.24,.035,k);box(0xf0b93a,.045,-.27,0,.07,.03,.03,k)}
// multidao
let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,pk=a=>a[Math.floor(rnd()*a.length)];
const skins=[0x5a3520,0x7b4a2d,0xa66d45,0xe6b693,0xd9a783],cl=[0xb5532e,0x4f8f52,0xd4a02c,0x4a78a8,0x8a5a9a,0xb9a27c,0xc27a4e,0xd87a9a],hr=[0x1d1613,0x2a1d15,0x7a4a22,0xc9ccd2,0xc99a45];
const RING=[[3.4,11],[5.9,18],[8.4,25]].flatMap(([r,n],q)=>[...Array(n)].map((_,i)=>({...mini({c:pk(cl),s:pk(skins),hair:pk(hr),skirt:rnd()<.45,h:1.55+rnd()*.28},ext),r,n,i,q})));
const hideAll=()=>{for(const p of all)p.g.visible=false;for(const p of RING)p.g.visible=false};
// ===== luz
function light(o){const[hs,hg,hi]=o.h??[0x9db4e0,0x4a4338,1];K.hemi.color.set(hs);K.hemi.groundColor.set(hg);K.hemi.intensity=hi;const M=o.m??{};K.moon.color.set(M.c??0xbfd0ff);K.moon.intensity=M.i??1;K.moon.position.set(...(M.p??[4,9,-12]));K.moon.target.position.set(...(M.t??[0,0,0]));const z=M.s??9;Object.assign(K.moon.shadow.camera,{left:-z,right:z,top:z,bottom:-z,near:.5,far:M.f??60});K.moon.shadow.camera.updateProjectionMatrix();
 for(const[l,k]of[[K.LA,'A'],[K.LB,'B'],[K.LC,'C']]){const q=o[k];l.intensity=q?q[0]:0;if(q){l.position.set(q[1],q[2],q[3]);l.color.set(q[4]??0xffb45e);l.distance=q[5]??30}}
 S.background=new T.Color(o.bg??0x0f1b30);S.fog=o.fog?new T.Fog(...o.fog):null}
const only=(...g)=>{for(const q of[K.CELL,K.EXT,K.WOOD,K.SHUT,K.SKY])q.visible=g.includes(q)};
const LMP=[0,-1.9,2.75,-2.2];
const cell=(lamp=24,o={})=>{only(K.CELL);K.EXT.position.set(0,0,0);CEIL.visible=!o.top;K.BARS.visible=o.bars??false;K.STOOL.visible=o.stool??false;K.lampH.material.opacity=.35+lamp/80;light({h:[0x93aee6,0x3b3f52,o.amb??.95],m:{c:0xb9cdff,i:o.mi??1.5,p:[3.4,9.2,-13],t:[-.2,0,1.5],s:8,f:40},A:[lamp,...LMP.slice(1),0xffb055,22],B:o.B,C:o.C,bg:0x14243f})};
function cama(p,t,mm,up){cam.up.set(...(up??[0,1,0]));cam.position.set(...p);cam.fov=2*Math.atan(12/mm)*180/Math.PI;cam.updateProjectionMatrix();cam.lookAt(...t)}
const mix=(a,b,u)=>a.map((v,i)=>lerp(v,b[i],u)),ez=u=>u*u*(3-2*u);
// poses base da cela
const SIT={robin:{p:[-3.9,0,-1.55],r:.45,sit:1},joao:{p:[-2.8,0,-1.7],r:.25,sit:1},grilo:{p:[-1.85,0,-1.65],r:.2,sit:1,sh:.52},tome:{p:[-.85,0,-1.7],r:.05,sit:1},clara:{p:[.2,0,-1.7],r:-.05,sit:1},marta:{p:[1.1,0,-1.7],r:-.12,sit:1},caua:{p:[2.45,0,-1.2],r:-.3},juca:{p:[3.95,0,-.6],r:-.75,sit:1}};
const down={nod:.5,f:-.45,ol:.45,tr:1};
const put=(n,q)=>pose(N[n],{...SIT[n],...q});
const sing=(t,k=1)=>({ol:.8,bo:k*(.35+.45*Math.abs(Math.sin(beat(t)*Math.PI*.5+.4))),sway:Math.sin(beat(t)*Math.PI)*.035*k});
const gaita=(t,k)=>({al:[lerp(-.75,-1.15,k),lerp(-.1,.42,k),lerp(-.75,-1.72,k)],ar:[lerp(-.75,-1.15,k),lerp(.1,-.42,k),lerp(-.75,-1.72,k)]});
const band=(t,q)=>{for(const n of['robin','joao','grilo','tome','clara','marta','caua'])put(n,q)};
// roda na cela
const ringC=(t,r=1.75)=>{const o=['robin','joao','grilo','tome','clara','marta','caua','juca'],w=beat(t)*.09;o.forEach((n,i)=>{const a=i/8*6.283+w,b=beat(t)*Math.PI;pose(N[n],{p:[-.3+Math.cos(a)*r,0,1.05+Math.sin(a)*r],r:Math.atan2(-Math.cos(a),-Math.sin(a)),f:1,bo:.6,nod:-.55,al:[-.25,-1.0,-.1],ar:[-.25,1.0,-.1],bob:Math.abs(Math.sin(b))*.05,ll:[-.25*Math.max(0,Math.sin(b)),.4*Math.max(0,Math.sin(b))],lr:[-.25*Math.max(0,-Math.sin(b)),.4*Math.max(0,-Math.sin(b))]})});if(N.juca.prop)N.juca.prop.visible=false};
// vila
const vila=(t,o={})=>{if(!o.moon)K.MR.x=-15;only(K.EXT,K.SKY);K.EXT.position.set(...(o.at??[0,0,0]));K.EXT.rotation.y=o.ry??0;K.CAS.visible=o.cas??true;K.village(t,o);light({h:[0x86a4e0,0x37405a,o.amb??.9],m:{c:0xaec6ff,i:o.mi??1.3,p:o.mp??[-26,40,-22],t:o.mt??[0,0,0],s:o.ms??34,f:120},A:o.A,B:o.B,C:o.C,bg:o.bg??0x142748,fog:o.fog??[0x1a3158,50,190]});K.moonAt(...(o.moon??[-70,70,-160]))};
const roda=(t,k=1,vis=()=>true)=>{for(const p of RING){p.g.visible=vis(p);const dir=p.q%2?-1:1,a=p.i/p.n*6.283+dir*beat(t)*.075/(1+p.q*.35),b=beat(t)*Math.PI+p.i,rr=p.r+.18*Math.sin(beat(t)*Math.PI/2);p.g.position.set(Math.cos(a)*rr,Math.abs(Math.sin(b))*.09*k,Math.sin(a)*rr);p.g.rotation.y=Math.atan2(-Math.cos(a),-Math.sin(a));p.arms[0].rotation.set(-.2,0,-1.15);p.arms[1].rotation.set(-.2,0,1.15);p.b.rotation.z=Math.sin(b)*.05*k}};
const gx=34;
// ===== PLANOS
const CS=[-.3,1.1];
export const SH=[
{a:0,d:'Uma gota cai na cela',v:'cela',f(t){cell(14,{amb:.8});K.puddle(t,[[.62,-.12,.06],[2.55,.3,.1]]);const u=ez(clamp(t/3.05,0,1));cama([CS[0],2.6-.25*u,CS[1]+1.5],[CS[0],0,CS[1]],62)}},
{a:3.05,d:'A vila dorme. Só a cadeia, à direita, tem luz',v:'vila',f(t){K.MR.x=1.3;vila(t,{moon:[-34,58,-150],amb:1.25,mi:1.5,fog:[0x1c3560,70,230]});cama([9,8.5,58],[14.5,7.2,0],27)}},
{a:6.74,d:'Cauã começa a cantar, baixinho',v:'cela',f(t,u){cell(26,{amb:.95,B:[9,1.1,2.1,.9,0xffb868,9]});const k=ez(u);put('caua',{p:[2.2,0,-1],r:-.95,ol:lerp(.0,.12,k),f:.35,nod:lerp(.12,-.22,k),bo:.25+.45*Math.abs(Math.sin(t*2.6)),solo:1,al:[-.15,-.12,-.5],ar:[-.15,.12,-.5],br:.3,tr:.4});put('marta',{...down});const d=lerp(2.9,2.3,k);cama([2.2-.2*d-.35,1.72,-1+d],[2.07,1.7,-1],72)}},
{a:10.40,d:'Seu Juca acompanha na gaita',v:'cela',f(t,u){cell(26,{amb:1,B:[7,2.6,2.2,1.6,0xffb868,9]});const k=sm(.28,.58,u);put('juca',{p:[3.7,0,-.8],r:-.45,f:lerp(.4,.9,k),nod:lerp(.12,.02,k)+.05*Math.sin(beat(t)*Math.PI)*k,ol:lerp(1,.35,k),ox:-1+k,gk:k,...gaita(t,k)});put('caua',{p:[2.35,0,-1.5],r:.2,...sing(t),ol:.1,f:.4});cama([2.55,1.5,2.35],[3.42,1.13,-.8],60)}},
{a:12.88,d:'No chão de pedra, uma semente',v:'cela',f(t,u){cell(18,{amb:.95,B:[2.2,.2,.9,1.2,0xffc070,5]});K.sprout(t,13.95,0);cama([-.75,.78,1.35],[-.85,.02,.34],85)}},
{a:15.08,d:'Mestre Tomé vê a semente',v:'cela',f(t,u){cell(28,{amb:1,B:[6,.3,1.9,.8,0xffb868,8]});const k=sm(.3,.75,u);put('tome',{nod:lerp(.5,.3,k),ol:lerp(.45,.95,k),f:lerp(-.35,.6,k),tr:1-k,br:k,oy:-.5,turn:.02});put('grilo',{...down,nod:.4});put('clara',{...down});cama([-.62,1.2,1.3],[-.84,1.31,-1.6],62)}},
{a:17.14,d:'O broto nasce na pedra',v:'cela',f(t,u){cell(lerp(20,30,u),{amb:1,B:[2.6,.0,.9,1.1,0xffc070,6]});K.sprout(t,13.95,sm(.04,.6,u));const k=ez(clamp((u-.42)/.58,0,1));band(t,down);put('tome',{nod:.32,ol:.9,f:.6,oy:-.5});put('caua',{r:-.2,...sing(t),ol:.15});put('juca',{gk:1,...gaita(t,1),ol:.4,f:.6});cama(mix([-.8,.42,1.15],[-.6,.62,3.0],k),mix([-.85,.1,.35],[-.7,.72,-1.2],k),lerp(58,34,k))}},
{a:21.62,d:'Os amigos levantam o rosto',v:'cela',f(t,u){cell(38,{amb:1.05,B:[10,1,2.6,2,0xffb868,12]});['robin','joao','grilo','tome','clara','marta'].forEach((n,i)=>{const k=sm(.1+i*.07,.42+i*.07,u);put(n,{nod:lerp(.5,-.12,k),ol:lerp(.45,1,k),f:lerp(-.45,.8,k),tr:1-k,bo:k*.5})});put('caua',{...sing(t),f:.8,al:[-.5,-.5,-.9],ar:[-.5,.5,-.9]});put('juca',{gk:1,...gaita(t,1),ol:.4,f:.7});cama([.05,1.6,lerp(4.3,4.0,ez(u))],[.02,1.5,-1.6],28)}},
{a:23.50,d:'Mestre Tomé se levanta',v:'cela',f(t,u){cell(36,{amb:1.05,B:[9,-.6,2.4,2,0xffb868,10]});const k=ez(clamp((u-.12)/.5,0,1));band(t,{f:.7,...sing(t,.8)});put('tome',{sit:1-k,p:[-.85,0,lerp(-1.7,-1.25,k)],lean:lerp(.12,.35*Math.sin(k*3.14),1),f:.9,...sing(t),nod:-.08,al:[lerp(-.75,-.3,k),-.2,-.6],ar:[lerp(-.75,-1.1,k),.25,lerp(-.75,-.7,k)]});for(const[n,s]of[['grilo',1],['clara',-1]])put(n,{nod:-.15*k,turn:.35*s*k,f:.8,bo:.4,ox:s*k});cama([-.55,1.05,3.0],[-.82,lerp(1.12,1.32,k),-1.5],36)}},
{a:25.36,d:'Clara e Mestra Marta, de mãos dadas',v:'cela',f(t,u){cell(30,{amb:.8,mi:2.6,B:[4,.6,2.2,-2.4,0x9fc0ff,8]});const k=ez(clamp((u-.05)/.32,0,1)),w=.0;const hold=-.55;for(const[n,x,s]of[['clara',.38,1],['marta',1.32,-1]])pose(N[n],{p:[x,0,lerp(.35,.1,k)],r:Math.PI,sit:1-k,sh:.5,f:.8,bo:.5,nod:-.2*k,tilt:s*.05,al:s>0?[-.1,-.62,-.05]:[-.25,-.2,-.5],ar:s>0?[-.25,.2,-.5]:[-.1,.62,-.05],sway:Math.sin(beat(t)*Math.PI)*.05*k});put('caua',{p:[2.9,0,-1.6],r:-.6,...sing(t),al:[-.6,-.5,-1],ar:[-.6,.5,-1],f:.8});if(k<.99){}cama([.85,1.35,3.55],[.88,1.42,-1.5],40)}},
{a:29.54,d:'Uma gota só...',v:'cela',f(t){cell(26,{amb:.95});K.puddle(t,[[30.12,0,.04]],{c:0x2a3f5e,ring:0xffe2b0,rc:0xffdf9a});cama([CS[0],2.35,CS[1]+1.5],[CS[0],0,CS[1]],62)}},
{a:32.16,d:'...e juntos, uma roda',v:'cela',f(t,u){cell(46,{amb:1.1,top:1,B:[16,-.3,3.2,1.05,0xffb868,12]});ringC(t,1.8);cama([-.3,8.3,1.6],[-.3,0,1.05],30,[0,0,-1])}},
{a:34.66,d:'A canção sai pela janela',v:'cela',f(t,u){const k=u*u*(3-2*u)*.6+u*.4;const p=new T.CatmullRomCurve3([V(1.25,2.0,2.4),V(1.18,2.9,-.4),V(1.17,3.36,-3.1),V(1.0,3.9,-6.2)],false,'centripetal').getPoint(k);const at=[2,-17,-50];K.EXT.position.set(...at);
 only(K.CELL,K.EXT,K.SKY);K.EXT.rotation.y=0;K.CAS.visible=false;K.village(20);CEIL.visible=true;K.BARS.visible=false;K.STOOL.visible=false;light({h:[0x8dabe8,0x3b4460,1.05],m:{c:0xb9cdff,i:1.4,p:[3.4,9.2,-13],t:[-.2,0,1.5],s:8,f:40},A:[lerp(46,14,k),...LMP.slice(1),0xffb055,22],bg:0x142748,fog:[0x1a3158,60,200]});K.moonAt(0,900,0);
 cama([p.x,p.y,p.z],mix([1.18,3.3,-6],[1.2,-7,-50],sm(.45,1,k)),28)}},
{a:38.76,d:'Na praça vazia, uma janela acende',v:'vila',f(t,u){vila(t,{amb:.95,A:[26*sm(39.6,39.95,t),-9.3,4.9,-4.6,0xffb055,18]});cama([3.2,1.5,11.5],[-7.2,4.1,-6.5],33)}},
{a:41.44,d:'No moinho, outra luz',v:'vila',f(t,u){vila(t,{amb:1.05,mi:1.6,mp:[10,30,50],mt:[-19,2,14],ms:22,A:[34*sm(41.7,41.95,t),-14.6,1.8,15.2,0xffb055,16]});cama([-10.8,2.5,27.5],[-17.9,3.9,13],29)}},
{a:43.20,d:'O rabequeiro sai tocando',v:'vila',f(t,u){vila(t,{amb:.75,A:[46,-5.55,1.9,-11.6,0xffb055,16],B:[10,-3.2,2.6,-6.5,0xffb868,9]});const k=clamp((t-43.35)/2.6,0,1),w=walk(beat(t)*Math.PI,.55);pose(N.rab,{p:mix([-5.36,.24,-11.85],[-4.35,0,-8.7],Math.max(k,0)).map((v,i)=>i==1?(k<.12?.24:lerp(.24,0,sm(.12,.3,k))):v),r:.42,...w,f:.9,ol:.5,tilt:-.28,turn:-.35,al:[-1.25,-.25,-.75],ar:[-1.15,-.05,-1.15+Math.sin(beat(t)*Math.PI*2)*.35],arco:Math.sin(beat(t)*Math.PI*2)});cama([-2.4,1.2,-4.0],[-4.75,1.4,-10.2],50)}},
{a:45.94,d:'Vizinhos vão chegando',v:'vila',f(t,u){vila(t,{amb:.95,A:[26,lerp(3.5,-1.2,u),1.5,1.4,0xffb055,12],B:[24,-9.3,4.9,-4.6,0xffb055,16],C:[20,5,4.6,-11,0xffb055,14]});const x0=lerp(4.6,.2,u);[['v1',0,.2],['v2',1.05,-.35],['v3',2.05,.1]].forEach(([n,dx,z],i)=>pose(N[n],{p:[x0-1.05+dx,0,z],r:-Math.PI/2+.32,...walk(beat(t)*Math.PI+i*1.7,.8),f:.9,...{bo:.5,ol:.8},turn:i==0?.25:-.12,ar:n=='v1'?[-.95,.12,-.35]:[-.4*Math.sin(beat(t)*Math.PI),.12,-.4],al:[.4*Math.sin(beat(t)*Math.PI),-.12,-.4]}));cama([x0-.5,1.28,5.6],[x0-.15,1.2,0],42)}},
{a:48.16,d:'Podem fechar a janela...',v:'janela',f(t,u){only(K.SHUT);const k=ez(clamp((t-48.45)/1.35,0,1));K.SHL.forEach((q,i)=>q.rotation.y=(i?1:-1)*(1-k)*2.35);K.shH.material.opacity=lerp(.55,.16,k);light({h:[0x86a4e0,0x37405a,lerp(1.25,1.0,k)],m:{c:0xaec6ff,i:1.5,p:[-6,9,-288],t:[0,1.5,-300],s:6,f:40},A:[lerp(16,2.5,k),0,2,-298.9,0xffb055,10],bg:0x142748});cama([.5,1.75,-294.2],[0,1.98,-300],44)}},
{a:50.56,d:'...e o portão',v:'castelo',f(t,u){const k=(x=>x*x*(2-x))(clamp((t-50.75)/1.5,0,1));K.gate(k);vila(t,{amb:.95,mi:1.7,mp:[60,34,26],mt:[36,2,0],ms:16,moon:[-120,52,-60],B:[14,30,3,0,0xffb868,16]});cama([43.6,1.05,1.3],[34,3.25,-.1],28)}},
{a:52.90,d:'Bastião, o carcereiro, ouve',v:'cela',f(t,u){cell(40,{amb:.95,bars:true,stool:true,B:[7,.8,2.2,5.9,0xffb868,8],mi:1.0});const k=sm(.25,.55,u);pose(N.bast,{p:[2.6,0,4.95],r:.25,sit:1,sh:.56,turn:lerp(.15,-.5,k),ox:lerp(0,-1,k),ol:lerp(.75,1,k),br:.4+k*.6,f:lerp(.1,.42,k),nod:lerp(.16,0,k)});for(const n of['tome','clara','marta','caua'])put(n,{f:.8,...sing(t)});put('tome',{sit:0,p:[-.6,0,-1.1],f:.8,...sing(t)});cama([2.25,1.45,7.5],[2.36,1.38,4.95],52)}},
{a:54.90,d:'Nenhum muro segura uma canção',v:'castelo',f(t,u){K.gate(1);const k=ez(clamp((t-55.1)/3.9,0,1));vila(t,{amb:lerp(.9,1.05,k),mi:1.5,mp:[60,44,26],mt:[20,0,0],ms:42,fog:[0x1c3560,60,200],moon:[-150,60,-70],A:[60*sm(57,59.5,t),0,7,0,0xffa845,40],B:[14*(1-k),31,3,0,0xffb868,16]});RING.forEach(p=>p.g.visible=false);roda(t,1,p=>p.q>0&&t>56.8);cama([lerp(42.5,29,k),lerp(1.7,24,Math.sqrt(k)*.35+k*.65),1.2],mix([34,3.4,0],[2,.5,-1],Math.min(1,k*1.15)),28)}},
{a:59.74,d:'O tambor chama todo mundo',v:'vila',f(t,u){vila(t,{all:1,amb:1,A:[40,1.2,4.2,2.2,0xffb055,16],B:[20,-3,3,-2,0xffb055,14]});const b=beat(t),r=(b%1),L=Math.floor(b)%2,up=v=>-1.72-.7*Math.pow(Math.abs(Math.sin(v*Math.PI/2)),.8);pose(N.tam,{p:[0,0,0],r:0,f:1,bo:.5,nod:.2,al:[.3,0,up(b)],ar:[.3,0,up(b+1)]});dropsDrum(t);roda(t,1,p=>p.q>0&&p.g.position.z<-2);cama([.55,2.75,1.75],[0,1.02,.42],46)}},
{a:61.48,d:'Dona Rosa se levanta e vai',v:'vila',f(t,u){vila(t,{all:1,amb:.95,A:[30,8.6,2.3,-9.2,0xffb055,12],B:[14,4.5,2.6,-5.2,0xffb868,10]});const k=ez(clamp((u-.1)/.45,0,1)),dir=[Math.sin(-.35),Math.cos(-.35)],bx=6.5+dir[0]*3.6,bz=-15.4+dir[1]*3.6;pose(N.rosa,{p:[bx+dir[0]*k*.7,lerp(-.12,0,k),bz+dir[1]*k*.7],r:-.35+.0,sit:1-k,sh:.5,lean:.3*Math.sin(k*3.14)+.05,f:1,bo:.4*k,nod:-.05,al:[lerp(-.75,-.25,k),-.15,-.6],ar:[lerp(-.5,-.75,k),.22,-.5]});cama([3.6,1.15,-5.9],[bx-.05,1.08,bz],50)}},
{a:63.36,d:'De mãos dadas, a vila inteira',v:'vila',f(t,u){vila(t,{all:1,amb:.62,mi:.9,A:[80,0,5.4,-7,0xffa845,34],B:[30,-6,4,-6,0xffa845,20]});const w=beat(t)*Math.PI;const z0=lerp(12.2,8.0,u);['v2','v1','rab','v3','tam'].forEach((n,i)=>{const p=N[n];pose(p,{p:[-2.15+i*1.06,0,z0+Math.abs(i-2)*.12],r:Math.PI,...walk(w+i%2*Math.PI,.7),al:[-.05,-.72,0],ar:[-.05,.72,0],nod:-.08,sway:Math.sin(w)*.04});if(p.drum)p.drum.visible=false;if(p.bow)p.bow.parent.visible=false;if(p.lan)p.lan.visible=false});roda(t,1,p=>p.q<2&&p.g.position.z<4);cama([.2,1.3,z0+5.4],[0,1.75,z0-6],36)}},
{a:67.42,d:'Uma luz sozinha...',v:'vila',f(t,u){vila(t,{all:1,amb:.72,mi:.7,A:[16,.35,1.7,.35,0xffb055,7]});const s=sm(0,.9,u);pose(N.rosa,{p:[lerp(.35,0,s),0,lerp(.7,0,s)],r:lerp(2.9,3.6,s)+.12*Math.sin(beat(t)*Math.PI/2),...walk(beat(t)*Math.PI,.35*(1-s)),nod:-.75,f:1,bo:.5,al:[-.5,-.7,-.3],ar:[-.9,.55,-.25]});roda(t,1);cama([0,5.0,.62],[0,.5,0],34,[0,0,-1])}},
{a:70.94,d:'...e juntos, força de mar',v:'vila',f(t,u){const k=ez(clamp((t-70.94)/3.6,0,1));vila(t,{all:1,amb:lerp(.78,1.0,k),mi:.8,A:[lerp(20,120,k),0,lerp(2.5,8,k),0,0xffa845,40]});pose(N.rosa,{p:[0,0,0],r:3.6+(window.ROUPA?(70.94-t)*2.09:beat(t)*.1),nod:-.75,f:1,bo:.6,al:[-.5,-1.5,-.3],ar:[-1.1,.7,-.2]});roda(t,1);cama([0,lerp(5.0,27.5,k),lerp(.62,2.2,k)],[0,.5,0],34,[0,0,-1])}},
{a:75.76,d:'Longe dali, Mariana escuta',v:'riacho',f(t,u){only(K.WOOD,K.SKY);K.wflow(t);K.flies(t);light({h:[0x8fb0ee,0x33485a,1.25],m:{c:0xc6d8ff,i:2.0,p:[-6,14,312],t:[0,0,300],s:10,f:50},A:[5,1.9,1.9,303.4,0xffc98a,6],bg:0x142a4c,fog:[0x17304f,10,42]});K.moonAt(-40,60,140);const k=sm(.0,.28,u),h=sm(.3,.62,u);pose(N.mari,{p:[lerp(-.75,0,k),.16,1.5],r:lerp(1.3,.55,h),...walk(6+k*3,1-k),turn:lerp(0,.38,h)-.1,nod:-.08*h,ol:1,br:h*.8,f:lerp(-.05,1,sm(.5,.8,u)),ox:h,al:[-.35,-.15,-.8],ar:[-.6,-.05,-1.35]});cama([1.0,1.9,305.5],[.02,1.42,301.4],46)}},
{a:78.10,d:'E a esperança volta aos olhos de Cauã',v:'cela',f(t,u){cell(40,{amb:1.05,B:[8,1.2,2.0,1.3,0xffb868,8]});const k=sm(.12,.42,u),f=sm(.4,.75,u);put('caua',{p:[.35,0,-.6],r:.05,ol:lerp(.0,1,k),nod:lerp(.18,-.06,k),f:lerp(.15,1,f),br:k*.5,al:[-.1,-.15,-.3],ar:[-.1,.15,-.3]});put('robin',{sit:0,p:[-.75,0,-1.75],r:.2,f:1,turn:.2,ox:1});put('joao',{sit:0,p:[1.55,0,-1.8],r:-.25,f:1,turn:-.15,ox:-1});put('clara',{sit:0,p:[-1.65,0,-1.9],r:.3,f:1});cama([.24,1.76,1.75],[.36,1.73,-.6],78)}},
{a:80.50,d:'O pé de Bastião marca o ritmo',v:'cela',f(t,u){cell(40,{amb:1.0,bars:true,stool:true,B:[14,4.2,1.5,6.6,0xffb868,8]});const h=1-Math.min(1,Math.abs(((beat(t)+.5)%1)-.5)*3.2);const lift=(1-h)*.42;pose(N.bast,{p:[2.6,0,4.95],r:.5,sit:1,sh:.56,turn:0,f:.5,lr:[-1.5,1.35],ll:[-1.42,1.3]});const ft=N.bast.ll.e.children.at(-1);ft.rotation.x=-lift;ft.position.y=-.42+lift*.12;cama([4.5,.62,6.9],[2.95,.42,5.25],42)}},
{a:82.60,d:'O portão continua fechado',v:'castelo',f(t,u){K.gate(1);vila(t,{all:1,amb:.95,mi:1.6,mp:[62,36,-22],mt:[38,2,0],ms:18,moon:[-130,58,-46],A:[70,26,3.2,0,0xffa845,34],B:[6,41.5,2.6,3.6,0x9fc0ff,9]});roda(t,1,p=>p.q>0);pose(N.davi,{p:[38.6,.06,1.75],r:-Math.PI/2-.12,turn:lerp(0,.25,sm(.2,.7,u)),nod:-.08,f:.7,ar:[-.75,.18,-.65]});cama([45.2,1.55,.35],[34,2.85,-.15],34)}},
{a:85.0,b:88.0,d:'',v:'cela',f(t){cell(44,{amb:.95,B:[8,-.3,1.6,1.6,0xffb868,6]});K.puddle(t,[[85.55,0,.08]],{c:0x233a63,ring:0xffd88a,rc:0xffcf7a});cama([CS[0],2.45,CS[1]+1.5],[CS[0],0,CS[1]],62)}}];
SH.forEach((s,i)=>{s.n=i+1;s.b=s.b??SH[i+1].a;s.fa=Math.round(s.a*FPS);s.fb=Math.round(s.b*FPS)});
// gotas no tambor
const dd=[...Array(16)].map(()=>sph(glow(0xffe9c0),0,0,0,.03,.03,.03,K.EXT,false));
function dropsDrum(t){const c=V(0,1.06,.44),d=(beat(t)%1)*.59;dd.forEach((q,i)=>{const a=i/16*6.283;q.visible=true;const r=.14+d*.75;q.position.set(c.x+Math.cos(a)*r,c.y+d*2.0-5.2*d*d,c.z+Math.sin(a)*r);const s=.036*(1-d*.9);q.scale.set(s,s*1.3,s);if(d>.42)q.visible=false})}
const reset=()=>{hideAll();dd.forEach(q=>q.visible=false);K.sprout(0,99,0);K.puddle(0,[]);K.cellMoon.visible=true;for(const p of all){if(p.drum)p.drum.visible=true;if(p.bow)p.bow.parent.visible=true;if(p.lan)p.lan.visible=true;if(p.prop)p.prop.visible=true}const ft=N.bast.ll.e.children.at(-1);ft.rotation.x=0;ft.position.y=-.42};
// ===== letreiros
const VE=window.VERSOS;const C=document.createElement('canvas');const Q=window.RES||1;C.width=W*Q;C.height=H*Q;const x=C.getContext("2d");x.scale(Q,Q);
const tx=(s,X,Y,f,al='left',c='#fff')=>{x.font=f;x.textAlign=al;x.lineJoin='round';x.lineWidth=9;x.strokeStyle='rgba(6,12,24,.85)';x.strokeText(s,X,Y);x.fillStyle=c;x.fillText(s,X,Y)};
function draw(k,t){const s=SH[k-1];reset();const u=clamp((t-s.a)/(s.b-s.a),0,1);s.f(t,u);if(window.FLOW){for(const n of SEM[k]??[])N[n].g.visible=false;if(window.FLOW=='sem-crianca')N.grilo.g.visible=false;if(k==24)N.tam.g.traverse(o=>{if(o.isMesh&&[0xd9b27a,0xe8cfa0].includes(o.material.color?.getHex()))o.visible=false})}R.render(S,cam)}
// versao para o Flow (window.FLOW): sem as pessoas que apareciam so pela metade na borda do quadro
const SEM={3:['marta'],4:['caua'],6:['grilo','clara'],8:['juca'],9:['robin'],28:['robin','joao','clara']};
window.CL=(k,fr)=>{draw(k,fr/FPS);return R.domElement.toDataURL('image/jpeg',.95)};
window.PN=(k,fr)=>{draw(k,fr/FPS);return R.domElement.toDataURL('image/png')};
window.LB=(k,fr)=>{const t=fr/FPS,s=SH[k-1];x.drawImage(R.domElement,0,0,W,H);const F='"DejaVu Sans"';
 if(s.d){x.globalAlpha=1;tx(`${s.n}`,44,74,`bold 40px ${F}`,'left','#ffcf6b');tx(s.d,44+(s.n>9?70:44),74,`bold 36px ${F}`)}
 if(t<3.05){x.globalAlpha=sm(0,.4,t);tx('Rascunho 3D: aqui só valem a câmera e o ritmo',44,124,`30px ${F}`,'left','#cfe0ff')}
 const v=VE.findLast(q=>t>=q.inicio-.1&&t<q.fim+.12);x.globalAlpha=1;if(v)tx(v.verso,W/2,H-54,'bold 50px "DejaVu Serif"','center');
 if(t>86){x.globalAlpha=sm(86,86.8,t);tx('Esperançar',W/2,H/2+10,'bold 150px "DejaVu Serif"','center','#ffe3a3');x.globalAlpha=sm(86.4,87.2,t);tx('Robin Hood · Clássicos Vivos',W/2,H/2+90,`40px ${F}`,'center')}x.globalAlpha=1;return C.toDataURL('image/jpeg',.93)};
window.SHOTS=SH.map(({n,a,b,fa,fb,d})=>({n,a,b,fa,fb,d}));window.ready=1;

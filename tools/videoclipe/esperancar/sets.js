import {T,S,m,box,cyl,sph,glow,halo,mat,person,mini,sm,lerp,clamp,V,BG,SG,CG,KG,TG} from './base.js';
// ===== luzes fixas (intensidades por plano)
export const hemi=new T.HemisphereLight(0x9db4e0,0x4a4338,1);S.add(hemi);
export const moon=new T.DirectionalLight(0xbfd0ff,1);moon.castShadow=true;moon.shadow.mapSize.set(1536,1536);moon.shadow.bias=-.0006;moon.shadow.normalBias=.03;S.add(moon,moon.target);
export const LA=new T.PointLight(0xffb45e,0,30,1.5);LA.castShadow=true;LA.shadow.mapSize.set(640,640);LA.shadow.bias=-.004;LA.shadow.normalBias=.03;S.add(LA);
export const LB=new T.PointLight(0xffb45e,0,40,1.5);S.add(LB);export const LC=new T.PointLight(0xffb45e,0,40,1.5);S.add(LC);
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;const pk=a=>a[Math.floor(rnd()*a.length)];
// ===== CELA
export const CELL=new T.Group();S.add(CELL);
{const st=0x7a8498,g=CELL;box(0x4e586a,0,-.15,1.2,10.4,.3,10,g);
 for(let i=0;i<13;i++)for(let j=0;j<11;j++){const q=box([0x66718a,0x5f6a82,0x6d7890][(i*7+j*3)%3],-4.8+i*.8+(j%2)*.4-.2,-.02,-2.9+j*.8,.76,.06,.76,g);q.castShadow=false}
 box(st,-5.1,2.5,0,.3,5.3,7.4,g);box(st,5.1,2.5,0,.3,5.3,7.4,g);
 const wx=.9,wy=3.35,ww=2.1,wh=1.7;
 box(st,(-5+wx-ww/2)/2,2.5,-3.2,wx-ww/2+5,5.3,.4,g);box(st,(5+wx+ww/2)/2,2.5,-3.2,5-wx-ww/2,5.3,.4,g);box(st,wx,(wy-wh/2)/2,-3.2,ww,wy-wh/2,.4,g);box(st,wx,(wy+wh/2+5.1)/2,-3.2,ww,5.1-wy-wh/2,.4,g);
 for(let i=0;i<34;i++){const x=-4.7+rnd()*9.4,y=.4+rnd()*4.4;if(Math.abs(x-wx)<1.7&&Math.abs(y-wy)<1.3)continue;box(pk([0x8590a5,0x6f798e,0x77829a]),x,y,-2.99,.7+rnd()*.4,.32,.05,g)}
 for(const x of[-.55,0,.55])cyl(0x232833,wx+x,wy,-3.2,.075,wh,.075,g)}
export const BARS=new T.Group();CELL.add(BARS);for(let i=0;i<=12;i++)cyl(0x2b313d,-4.8+i*.8,2.5,3.4,.085,5.2,.085,BARS);box(0x2b313d,0,.5,3.4,10,.1,.12,BARS);box(0x2b313d,0,4.3,3.4,10,.1,.12,BARS);
export const cellMoon=new T.Group();CELL.add(cellMoon);sph(glow(0xf6f1d8),2.2,5.9,-15,1.5,1.5,1.5,cellMoon,false);halo(2.2,5.9,-15.2,6,0xaecbff,.5,cellMoon);
for(let i=0;i<26;i++)sph(glow(0xdfe8ff),-9+rnd()*20,2+rnd()*9,-20,.07,.07,.07,cellMoon,false);
export const lampG=new T.Group();CELL.add(lampG);lampG.position.set(-1.9,2.9,-2.7);box(0x2a2018,0,.32,0,.05,.3,.05,lampG);cyl(0x2a2018,0,.17,0,.3,.05,.3,lampG);cyl(0x2a2018,0,-.2,0,.3,.05,.3,lampG);cyl(glow(0xffc96b),0,-.02,0,.23,.32,.23,lampG,false);export const lampH=halo(0,0,.2,2.6,0xffa845,.6,lampG);
box(0xb99a4c,-1.6,.22,-2.15,6.2,.44,1.0,CELL);for(let i=0;i<60;i++){const q=box(pk([0xd9bd6a,0xc8a955,0xb3913f]),-4.6+rnd()*6,.445+rnd()*.03,-2.6+rnd()*.95,.5,.025,.03,CELL);q.rotation.y=rnd()*3}box(0x6b4a2b,3.95,.24,-.85,.9,.48,.7,CELL);
// banco do carcereiro (fora da grade)
export const STOOL=new T.Group();CELL.add(STOOL);STOOL.position.set(2.6,0,4.9);cyl(0x6b4326,0,.5,0,.5,.07,.5,STOOL);for(const a of[0,2.1,4.2])cyl(0x5a3820,Math.cos(a)*.17,.24,Math.sin(a)*.17,.06,.5,.06,STOOL);
// poca com aneis
export const PUD=new T.Group();CELL.add(PUD);PUD.position.set(-.3,.02,1.1);
export const water=glow(0x1d3a63);{const sh=new T.Shape();for(let i=0;i<=40;i++){const a=i/40*Math.PI*2,r=.62+.07*Math.sin(a*3+1)+.05*Math.sin(a*5);i?sh.lineTo(Math.cos(a)*r*1.35,Math.sin(a)*r):sh.moveTo(Math.cos(a)*r*1.35,Math.sin(a)*r)}
 const g=new T.ShapeGeometry(sh);const q=new T.Mesh(g,water);q.rotation.x=-Math.PI/2;q.position.y=.02;PUD.add(q);const q2=new T.Mesh(g,mat(0x39445a));q2.rotation.x=-Math.PI/2;q2.scale.set(1.07,1.1,1);q2.position.y=.014;PUD.add(q2)}
export const refl=halo(0,0,0,1,0xdfe9ff,.9,PUD);refl.visible=false;
export const reflM=new T.Mesh(new T.CircleGeometry(.15,28),glow(0xf3efd8,{transparent:true,opacity:.9}));reflM.rotation.x=-Math.PI/2;reflM.position.set(.38,.028,-.24);PUD.add(reflM);
const rings=[...Array(9)].map(()=>{const q=new T.Mesh(new T.RingGeometry(.93,1,72),glow(0xcfe2ff,{transparent:true,opacity:0,side:T.DoubleSide}));q.rotation.x=-Math.PI/2;q.position.y=.03;PUD.add(q);return q});
const drop=sph(glow(0xcfe6ff),0,0,0,.045,.07,.045,PUD,false);const crown=[...Array(8)].map(()=>sph(glow(0xdcebff),0,0,0,.02,.02,.02,PUD,false));
export function puddle(t,drops,o={}){ // drops=[[tImpacto,x,z]]
 water.color.set(o.c??0x1d3a63);reflM.material.color.set(o.rc??0xf3efd8);reflM.material.opacity=o.ro??.9;for(const q of rings){q.material.opacity=0;q.material.color.set(o.ring??0xcfe2ff)}drop.visible=false;let k=0,wob=0;crown.forEach(c=>c.visible=false);
 for(const[ti,x,z]of drops){const d=t-ti;if(d<0&&d>-.42){drop.visible=true;drop.position.set(x,.03+9.8/2*d*d*1.0,z);drop.scale.set(.05,.07+(-d)*.05,.05)}
  if(d>=0&&d<4){for(let i=0;i<3&&k<9;i++){const r=(d-i*.22)*.36;if(r>0){const q=rings[k++];q.position.set(x,.03+i*.001,z);q.scale.set(r,r,1);q.material.opacity=clamp((.6-r)/.35,0,1)*(.95-i*.2)}}wob+=Math.exp(-d*1.4)*Math.sin(d*16);
   if(d<.4)crown.forEach((c,i)=>{const a=i/8*6.283;c.visible=true;c.position.set(x+Math.cos(a)*d*.45,.04+d*1.3-4*d*d,z+Math.sin(a)*d*.45);if(c.position.y<.03)c.visible=false})}}
 reflM.scale.set(1+wob*.12,1-wob*.12,1)}
// fresta, semente, broto
export const SEED=new T.Group();CELL.add(SEED);SEED.position.set(-.85,.015,.35);
{const sh=new T.Shape();[[-.5,.02],[-.3,.05],[-.12,.03],[0,.07],[.13,.05],[.3,.07],[.52,.01],[.3,-.03],[.12,-.04],[0,-.07],[-.15,-.05],[-.32,-.02]].forEach((p,i)=>i?sh.lineTo(...p):sh.moveTo(...p));const q=new T.Mesh(new T.ShapeGeometry(sh),glow(0x15171d));q.rotation.x=-Math.PI/2;q.position.y=.002;SEED.add(q)}
const seed=sph(0xb5793a,0,.012,0,.062,.045,.04,SEED);const sG=new T.Group();SEED.add(sG);const stem=cyl(0x5fae3c,0,.5,0,.016,1,.016,sG);const leafs=[-1,1].map(e=>{const a=new T.Group();SEED.add(a);const q=sph(0x74cf47,.05,0,0,.105,.012,.055,a);a.scale.x=e;return a});const sdDrop=sph(glow(0xcfe6ff),0,0,0,.03,.045,.03,SEED,false);const wet=new T.Mesh(new T.CircleGeometry(.13,24),glow(0x222a3a,{transparent:true,opacity:0}));wet.rotation.x=-Math.PI/2;wet.position.y=.001;SEED.add(wet);
export function sprout(t,ti,g){const d=t-ti;sdDrop.visible=d<0&&d>-.35;sdDrop.position.y=.03+4.9*d*d;wet.material.opacity=sm(0,.2,d)*.75;seed.scale.setScalar(1);seed.scale.set(.062,.045*(1-.3*g),.04);const h=.001+.17*sm(0,.75,g);sG.visible=g>.01;sG.scale.y=h;const o=sm(.35,1,g);for(const[i,a]of leafs.entries()){a.visible=g>.2;a.position.y=h;const s=.25+.9*o;a.scale.set((i?1:-1)*s,s,s);a.rotation.z=(i?1:-1)*(1.25-.85*o)}}
// ===== VILA
export const EXT=new T.Group();S.add(EXT);export const G0=new T.Group();EXT.add(G0);
box(0x4a5a44,0,-.4,-20,260,.7,120,G0,true).receiveShadow=true;box(0x4a5a44,0,-.4,60,260,.7,70,G0);
const pav=cyl(0x8d8474,0,-.04,0,31,.12,31,G0);for(let r=1;r<=9;r++){const q=new T.Mesh(new T.RingGeometry(r*1.6-.035,r*1.6+.035,64),mat(0x776e60));q.rotation.x=-Math.PI/2;q.position.y=.03;q.receiveShadow=true;G0.add(q)}
box(0x877c69,24,-.03,0,20,.12,5,G0);
// rio
export const river=glow(0x1c3c68);box(river,0,-.02,21,260,.1,8,G0,false);const streaks=[...Array(46)].map((_,i)=>box(glow(0x5f8fc9,{transparent:true,opacity:.55}),0,.05,17.6+rnd()*6.8,1.5+rnd()*3,.01,.07,G0,false));const mr=[...Array(9)].map((_,i)=>box(glow(0xf0ecd2,{transparent:true,opacity:.8}),0,.06,17.8+i*.8,2.4-Math.abs(i-4)*.2,.01,.16,G0,false));
export const MR={x:-15};export function flow(t){streaks.forEach((q,i)=>{q.position.x=((i*17.3+t*(2.2+i%3*.5))%110)-52});mr.forEach((q,i)=>{q.position.x=MR.x+Math.sin(t*2+i*1.7)*.35})}
export const wins=[];// {mat,on,halo}
const lit=(on)=>{const w={m:glow(0x1b2433),on,h:null};wins.push(w);return w};
export function house(x,z,w,h,d,ry,ons,c=0xcdb48a,door=null){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;G0.add(g);box(0x8d8577,0,h*.22,0,w,h*.44,d,g);box(c,0,h*.68,0,w*1.08,h*.5,d*1.08,g);
 for(const i of[-.5,0,.5])box(0x5a3b22,w*1.06*i,h*.68,d*.545,.16,h*.5,.06,g);for(const y of[.44,.92])box(0x5a3b22,0,h*y,d*.545,w*1.08,.16,.07,g);
 const r=m(new T.CylinderGeometry(.5,.5,1,3),0x3f4a66,0,h*.93+w*.27,0,w*1.12,d*1.28,w*.8,g);r.rotation.x=-Math.PI/2;
 const W=[];[-.27,.27].forEach((i,k)=>{const L=lit(ons[k]??999);box(0x4d3320,w*i,h*.68,d*.548,w*.2,h*.25,.05,g);box(L.m,w*i,h*.68,d*.56,w*.16,h*.2,.05,g,false);box(0x4d3320,w*i,h*.68,d*.575,.05,h*.2,.03,g,false);box(0x4d3320,w*i,h*.68,d*.575,w*.16,.05,.03,g,false);L.h=halo(w*i,h*.68,d*.62,h*.8,0xffa845,0,g);W.push(L)});
 const D=lit(door??999);box(0x3a2616,0,1.1,d*.505,1.35,2.3,.05,g);D.dm=box(D.m,0,1.05,d*.52,1.1,2.1,.05,g,false);D.leaf=box(0x5d3d22,0,1.05,d*.53,1.1,2.1,.06,g);D.h=halo(0,1.2,d*.7,3.6,0xffa845,0,g);box(0x9a927f,0,.12,d*.6,1.7,.24,.7,g);D.door=1;return{g,W,D}}
// ordem em que a vila acende
export const H=[house(-13.5,-7,6,7,6,1.0,[39.6,46.6],0xd6bd90,null),house(-15.5,3.5,6,6.4,6,1.45,[57.2,47.4],0xc9a877,null),house(12.5,-9,6,7,6,-1.0,[56.2,58],0xd6bd90,null),house(-6.5,-15,5.6,7.4,6,.35,[55.9,57.4],0xbf9a6a,43.0),house(6.5,-15.4,5.6,7,6,-.35,[56.6,45.0],0xcaa774,60.0),house(15.8,8.5,5.6,6.4,6,-1.9,[57.8,58.6]),house(-25,-13,6,7,6,1.0,[58.4,59]),house(-24,-24,6,7,6,.7,[57,59.2]),house(24,-20,6,7,6,-.7,[58.8,57.6]),house(-12,-27,6,8,6,.3,[59.3,58.2]),house(12,-28,6,8,6,-.3,[56.9,59.4])];
{const h=house(0,-22,13,10.5,6,0,[57.6,58.3],0xa87848);box(0x6b4326,0,4.9,-18,11,.25,2,G0);for(let i=-5;i<=5;i++)cyl(0x6b4326,i*1.02,5.4,-17.1,.1,1,.1,G0);box(0x6b4326,0,5.9,-17.1,10.6,.12,.12,G0)}
for(let i=0;i<40;i++){const a=rnd()*6.28,r=36+rnd()*30,x=Math.cos(a)*r,z=Math.sin(a)*r*.7-14;if(z>10||(x>26&&z>-34))continue;cyl(0x4a3322,x,1,z,.5,2,.5,G0);m(KG,pk([0x2f4a3a,0x35543f,0x294234]),x,4.4,z,3.6,6,3.6,G0)}
for(const[x,z,s]of[[-60,-75,40],[-15,-90,55],[45,-85,46],[85,-60,36]])sph(0x26384a,x,-6,z,s*1.6,s*.9,s,G0,false);
// moinho d'agua
export const MILL=new T.Group();G0.add(MILL);MILL.position.set(-19,0,13);cyl(0xb9ab92,0,3.5,0,5,7,5,MILL);m(KG,0x3f4a66,0,8.4,0,6.2,3,6.2,MILL);export const WH=new T.Group();MILL.add(WH);WH.position.set(0,2.6,3.6);WH.add(new T.Mesh(new T.TorusGeometry(2.5,.14,8,32),mat(0x7a5230)),(()=>{const q=new T.Mesh(new T.TorusGeometry(2.5,.14,8,32),mat(0x7a5230));q.position.z=.9;return q})());for(let i=0;i<10;i++){const q=new T.Group();q.rotation.z=i*Math.PI/5;WH.add(q);box(0x6b4326,0,1.25,.05,.14,2.5,.1,q);box(0x6b4326,0,1.25,.9,.14,2.5,.1,q);box(0x8f6238,0,2.45,.45,.75,.1,1,q)}cyl(0x3a2616,0,0,.4,.3,1.8,.3,WH).rotation.x=Math.PI/2;
{const D=lit(41.7);box(0x3a2616,2.45,1.15,.5,.1,2.5,1.5,MILL).rotation.y=-.2;D.dm=box(D.m,2.5,1.1,.5,.1,2.2,1.2,MILL,false);D.dm.rotation.y=-.2;D.h=halo(3,1.3,.7,4,0xffa845,0,MILL);const w=lit(41.7);sph(w.m,1.1,5,2.26,.8,1.0,.3,MILL,false);w.h=halo(1.1,5,2.6,3,0xffa845,0,MILL)}
// cordoes de lanternas de papel (poligono, centro livre)
export const lans=[];{const R0=12.2,n=8;for(let i=0;i<n;i++){const a=i/n*6.283+.2,b=(i+1)/n*6.283+.2,A=V(Math.cos(a)*R0,7.2,Math.sin(a)*R0),B=V(Math.cos(b)*R0,7.2,Math.sin(b)*R0);cyl(0x4d3320,A.x,3.6,A.z,.16,7.2,.16,G0);let pv=null;for(let k=0;k<=6;k++){const u=k/6,p=A.clone().lerp(B,u);p.y-=1.5*4*u*(1-u)*.6;if(pv){const q=cyl(0x33291d,0,0,0,.03,pv.distanceTo(p),.03,G0,false);q.position.copy(pv).lerp(p,.5);q.quaternion.setFromUnitVectors(V(0,1,0),p.clone().sub(pv).normalize())}pv=p;if(k&&k<6){const L=lit(57.6+((i*5+k)%13)*.15);sph(L.m,p.x,p.y-.35,p.z,.56,.7,.56,G0,false);L.h=halo(p.x,p.y-.35,p.z,2.2,0xffa845,0,G0);L.lan=1;lans.push(L)}}}}
export function village(t,o={}){const amb=new T.Color(0xffc966),dk=new T.Color(0x1b2433),pl=new T.Color(0x8a7f66);for(const w of wins){const a=o.all??sm(w.on,w.on+.35,t);w.m.color.copy(w.lan?pl.clone().multiplyScalar(.45):dk).lerp(amb,a);if(w.h){w.h.material.opacity=a*(w.lan?.5:w.door?.5:.38);w.h.visible=a>.01}if(w.leaf){w.leaf.visible=a<.02}if(w.dm)w.dm.visible=a>=.02}WH.rotation.z=-t*.9;flow(t)}
// castelo: muro, portao, torre da cadeia (a direita)
export const CAS=new T.Group();EXT.add(CAS);const sw=0x8791a3;
box(sw,34,4,-17.5,1.8,8,29,CAS);box(sw,34,4,17.5,1.8,8,29,CAS);box(sw,34,7,0,1.8,2,7,CAS);for(let z=-31;z<=31;z+=2)box(sw,34,8.5,z,1.8,1,1.1,CAS);
for(let i=0;i<70;i++){const z=-30+rnd()*60,y=.5+rnd()*7;if(Math.abs(z)<3.6)continue;for(const e of[-1,1])box(pk([0x939db0,0x7c869a]),34+e*.91,y,z,.06,.4,1.1,CAS,false)}
for(const e of[-1,1]){box(0x9aa4b6,34,3.2,e*3.3,2.1,6.4,.7,CAS)}
export const TOW=new T.Group();CAS.add(TOW);box(sw,38,8,20,8,16,8,TOW);for(const[a,b]of[[-3.5,3.5],[0,3.5],[3.5,3.5],[-3.5,-3.5],[3.5,-3.5],[0,-3.5]])box(sw,38+a,16.6,20+b,1.6,1.4,1.6,TOW);
export const slit=glow(0xffc25e);box(0x2a3140,37.2,10.4,24.02,2.4,2.4,.1,TOW);box(slit,37.2,10.4,24.05,1.9,1.9,.1,TOW,false);for(const i of[-.5,0,.5])box(0x232833,37.2+i,10.4,24.12,.12,1.9,.06,TOW,false);export const slitH=halo(37.2,10.4,24.6,7,0xffa845,.55,TOW);
box(0x3c4a50,62,-.02,0,54,.12,70,CAS);box(0x6d7484,40,.0,0,11,.12,14,CAS);
// palacio ao fundo
for(const[x,z,h]of[[56,-14,20],[64,-6,26],[60,8,18]]){cyl(sw,x,h/2,z,6,h,6,CAS);m(KG,0x3f4a66,x,h+3,z,7.4,6,7.4,CAS)}
// folhas do portao
export const LEAF=[-1,1].map(e=>{const a=new T.Group();CAS.add(a);a.position.set(34,0,e*2.95);const d=-e;for(let i=0;i<=5;i++){const z=d*(.14+i*.54),h=5.0+.7*Math.sin(i/5*1.57);cyl(0x1d222c,0,h/2+.12,z,.1,h,.1,a);m(KG,0x1d222c,0,h+.3,z,.16,.4,.16,a)}for(const y of[.35,2.6,4.7])box(0x1d222c,0,y,d*1.47,.1,.14,2.9,a);for(const z of[.8,2.1]){const q=new T.Mesh(new T.TorusGeometry(.42,.045,6,20),mat(0x1d222c));q.rotation.y=Math.PI/2;q.position.set(0,3.6,d*z);a.add(q)}if(e<0)box(0x2c3340,-.0,2.6,d*2.75,.2,.7,.5,a);return a});
export const gate=u=>LEAF.forEach((a,i)=>a.rotation.y=(i?-1:1)*(1-u)*1.25);
// ceu
export const SKY=new T.Group();S.add(SKY);export const mo=sph(glow(0xf6f1d8,{fog:false}),0,0,0,5,5,5,SKY,false);export const moH=halo(0,0,0,26,0x9fc2ff,.45,SKY);for(let i=0;i<150;i++){const a=rnd()*6.28,e=.06+rnd()*1.2,r=190;sph(glow(pk([0xffffff,0xcfe0ff,0xfff0cc]),{fog:false}),Math.cos(a)*Math.cos(e)*r,Math.sin(e)*r,Math.sin(a)*Math.cos(e)*r,.55+rnd()*.5,.55+rnd()*.5,.55+rnd()*.5,SKY,false)}
export const moonAt=(x,y,z)=>{mo.position.set(x,y,z);moH.position.set(x,y,z)};
// ===== JANELA DE MADEIRA
export const SHUT=new T.Group();S.add(SHUT);SHUT.position.set(0,0,-300);box(0xd6bd90,0,2,-.3,9,6,.4,SHUT);for(const x of[-1.5,1.5,-3.6,3.6])box(0x5a3b22,x,2,-.06,.26,6,.12,SHUT);box(0x5a3b22,0,.35,-.06,9,.26,.12,SHUT);box(0x5a3b22,0,3.7,-.06,9,.26,.12,SHUT);box(0x3a2616,0,2,-.08,2.1,2.5,.06,SHUT);export const shW=glow(0xffc966);box(shW,0,2,-.05,1.8,2.2,.06,SHUT,false);box(0x6b4326,0,.72,.1,2.3,.14,.4,SHUT);export const shH=halo(0,2,.3,5,0xffa845,.5,SHUT);
export const SHL=[-1,1].map(e=>{const a=new T.Group();SHUT.add(a);a.position.set(e*.95,2,.03);for(let i=0;i<4;i++)box(i%2?0x7d5530:0x8a5f37,-e*(.13+i*.232),0,0,.222,2.24,.07,a);for(const y of[-.75,.75])box(0x54361c,-e*.47,y,.05,.9,.16,.04,a);const q=new T.Shape();for(let i=0;i<=20;i++){const t=i/20*6.283,x=.013*16*Math.sin(t)**3*.6,y=.013*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*.6;i?q.lineTo(x,y):q.moveTo(x,y)}const hh=new T.Mesh(new T.ShapeGeometry(q),shW);hh.position.set(-e*.47,.1,.045);a.add(hh);return a});for(const s of[-1,1])for(let i=0;i<5;i++)sph([0xd8322b,0xf2c23a,0xe07a9a][i%3],-.9+i*.45,.88,.2,.2,.2,.2,SHUT);
// ===== RIACHO NA MATA
export const WOOD=new T.Group();S.add(WOOD);WOOD.position.set(0,0,300);box(0x3a5038,0,-.3,0,80,.5,60,WOOD);const wr=glow(0x1f4a78);box(wr,0,-.02,1.6,80,.1,3.4,WOOD,false);const wst=[...Array(34)].map(()=>box(glow(0x7fb0e4,{transparent:true,opacity:.6}),0,.045,.2+rnd()*2.8,.6+rnd()*1.3,.01,.04,WOOD,false));for(const[x,z,s]of[[-1.6,1.3,.9],[0,1.55,1.05],[1.5,1.2,.8],[3,1.9,.9],[-3.2,2.1,.8]])sph(0x7a8494,x,.0,z,s,.34,s*.8,WOOD);
for(const[x,z]of[[-4.2,-2.4],[-1.9,-4.6],[2.4,-3.4],[5,-2.2],[7.5,-5],[-7,-4.4],[.4,-8],[-10,-7],[10,-8],[4,-10]]){cyl(0x4c3524,x,3,z,.7,6.4,.7,WOOD);for(const[a,b,c,s]of[[0,6.6,0,4],[1.3,5.8,.5,2.6],[-1.3,6,-.3,2.8]])sph(pk([0x2c5a44,0x336349,0x274f3d]),x+a,b,z+c,s,s*.72,s,WOOD)}for(let i=0;i<40;i++){const q=m(KG,pk([0x4c7a4a,0x3f6b45]),-9+rnd()*18,.18,-.4-rnd()*3,.12,.5+rnd()*.4,.12,WOOD);q.rotation.z=rnd()*.5-.25}
export const wflow=t=>wst.forEach((q,i)=>{q.position.x=((i*7.7+t*(1.3+i%3*.3))%22)-11});
// vaga-lumes
const ff=[...Array(10)].map((_,i)=>halo(0,0,0,.22,0xffe27a,.9,WOOD));export const flies=t=>ff.forEach((q,i)=>{q.position.set(-3.5+i*.8+Math.sin(t*.7+i)*.4,1+Math.sin(t*.9+i*2)*.5+i%3*.35,-1.2+Math.cos(t*.5+i)*.5);q.material.opacity=.45+.45*Math.sin(t*2.3+i*1.9)});

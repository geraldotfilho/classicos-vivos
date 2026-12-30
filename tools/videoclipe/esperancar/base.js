import * as T from 'three';
export {T};
const Q=window.RES||1;export const W=1920,H=1080,FPS=24;
export const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W*Q,H*Q);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
export const S=new T.Scene();export const cam=new T.PerspectiveCamera(40,W/H,.03,400);
const M={};export const mat=c=>M[c]||(M[c]=new T.MeshLambertMaterial({color:c}));
export const glow=(c,o={})=>new T.MeshBasicMaterial({color:c,...o});
export const BG=new T.BoxGeometry(1,1,1),SG=new T.SphereGeometry(.5,20,14),CG=new T.CylinderGeometry(.5,.5,1,28),KG=new T.ConeGeometry(.5,1,20),TT=new T.CylinderGeometry(.5,.43,1,20),TG=new T.CylinderGeometry(.36,.5,1,14);
export function m(g,c,x,y,z,sx,sy,sz,p=S,sh=true){const o=new T.Mesh(g,c&&c.isMaterial?c:mat(c));o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=o.receiveShadow=sh;p.add(o);return o}
export const box=(...a)=>m(BG,...a),cyl=(...a)=>m(CG,...a),sph=(...a)=>m(SG,...a);
export const sm=(a,b,t)=>T.MathUtils.smoothstep(t,a,b),lerp=T.MathUtils.lerp,clamp=T.MathUtils.clamp;
export const V=(...a)=>new T.Vector3(...a);
// brilho: disco aditivo
const gc=document.createElement('canvas');gc.width=gc.height=128;{const x=gc.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}
const gt=new T.CanvasTexture(gc);
export function halo(x,y,z,s,c=0xffb050,o=.6,p=S){const q=new T.Sprite(new T.SpriteMaterial({map:gt,color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,fog:false}));q.position.set(x,y,z);q.scale.set(s,s,1);p.add(q);return q}
// ---- personagem principal
export const all=[];
const DS=(c)=>new T.MeshLambertMaterial({color:c,side:T.DoubleSide});
export function person(o){
 const g=new T.Group(),b=new T.Group(),hip=new T.Group(),k=(o.h||1.7)/1.7,w=o.w||1;(o.set||S).add(g);g.add(b);b.scale.setScalar(k);b.add(hip);
 m(TT,o.c,0,.3,0,.47*w,.62,.33*w,hip);sph(o.c,0,.6,0,.46*w,.16,.32*w,hip);cyl(0x3b2716,0,.05,0,.44*w,.07,.32*w,hip);
 if(o.skirt)m(TG,o.skirt===1?o.c:o.skirt,0,-.24,0,.78*w,.62,.7*w,hip);
 if(o.apron){box(0xf3f0e6,0,.2,.158*w,.3*w,.5,.03,hip);if(o.skirt)box(0xf3f0e6,0,-.24,.3*w,.34*w,.5,.03,hip).rotation.x=-.17}
 if(o.scarf)m(new T.TorusGeometry(.13,.05,8,16),o.scarf,0,.62,.02,1,1,1,hip).rotation.x=1.5;
 if(o.cape){const q=m(KG,o.cape,0,.03,-.17,.92*w,1.2,.5,hip);q.material=DS(o.cape)}
 const hd=new T.Group();hd.position.y=.68;hip.add(hd);const nk=cyl(o.s,0,.0,0,.13,.16,.13,hd);
 sph(o.s,0,.2,0,.37,.42,.37,hd);sph(o.s,0,.17,.185,.07,.075,.08,hd);for(const e of[-1,1])sph(o.s,e*.185,.19,0,.06,.1,.07,hd);
 const eyes=[];for(const e of[-1,1]){const eg=new T.Group();eg.position.set(e*.078,.235,.148);eg.rotation.y=e*.3;hd.add(eg);
  sph(glow(0xf4f0e6),0,0,0,.078,.09,.05,eg,false);const pu=sph(glow(0x1c120c),0,0,.018,.052,.062,.034,eg,false);const gl=sph(glow(0xffffff),.012,.014,.036,.014,.014,.01,eg,false);
  const lid=sph(o.s,0,.012,.006,.088,.1,.062,eg,false);const ln=box(0x2a1a12,0,-.01,.036,.066,.008,.008,eg,false);const br=box(o.brow||o.hair||0x2a211c,0,.075,.02,.09,.018,.02,eg,false);const wh=eg.children[0],sq=[wh,pu,gl];sq.forEach(c=>c.userData.y=c.scale.y);eyes.push({eg,pu,gl,lid,ln,br,e,sq})}
 const smile=m(new T.TorusGeometry(.062,.0095,6,14,Math.PI),DS(0x5a2418),0,.1,.176,1,1,1,hd,false);const mouth=sph(0x4a1512,0,.082,.165,.08,.05,.04,hd,false);
 const joy=new T.Group();joy.position.set(0,.115,.178);hd.add(joy);const jm=new T.Mesh(new T.CircleGeometry(1,22,Math.PI,Math.PI),glow(0x4a1512,{side:T.DoubleSide}));joy.add(jm);const tg=new T.Mesh(new T.CircleGeometry(.55,16,Math.PI,Math.PI),glow(0xc8574a,{side:T.DoubleSide}));tg.position.set(0,-.42,.004);joy.add(tg);
 const hc=o.hair||0x2a211c;
 if(!o.bald){sph(hc,0,.285,-.045,.41,.34,.385,hd)}else sph(hc,0,.2,-.06,.4,.24,.34,hd);
 if(o.longhair)for(const e of[-1,1])box(hc,e*.165,.08,-.05,.08,.38,.2,hd);if(o.longhair)box(hc,0,.05,-.14,.34,.42,.1,hd);
 if(o.braids)for(let i=0;i<6;i++)cyl(hc,-.17+i*.068,-.02,-.13-(i%2)*.03,.05,.6,.05,hd);
 if(o.curls)for(let i=0;i<9;i++){const a=i/9*Math.PI*2;sph(hc,Math.cos(a)*.17,.3+Math.sin(i*2.1)*.05,Math.sin(a)*.15-.05,.15,.15,.15,hd)}
 if(o.bun)sph(hc,0,.5,-.1,.2,.18,.2,hd);
 if(o.beard){sph(hc,0,.05,.05,.3,.24,.27,hd);smile.position.z=.2;mouth.position.z=.185;smile.position.y=.105;mouth.position.y=.09;joy.position.set(0,.125,.196)}
 if(o.must)for(const e of[-1,1]){const q=sph(0xf2f0ea,e*.05,.118,.19,.12,.05,.05,hd,false);q.rotation.z=-e*.3}
 if(o.hat){const q=m(KG,o.hat,0,.5,-.02,.5,.34,.54,hd);q.rotation.x=-.12;m(CG,o.hat,0,.36,0,.52,.05,.56,hd);box(0xd8322b,-.2,.55,-.05,.04,.36,.07,hd).rotation.z=.5}
 if(o.helm){m(KG,o.helm,0,.46,-.02,.44,.3,.46,hd);cyl(o.helm,0,.3,-.03,.44,.1,.46,hd);for(const e of[-1,1])box(o.helm,e*.18,.16,-.02,.05,.24,.2,hd)}
 if(o.kerch){sph(o.kerch,0,.31,-.05,.43,.32,.41,hd);sph(o.kerch,0,.12,-.2,.16,.2,.1,hd)}
 if(o.hood){const q=m(new T.SphereGeometry(.27,18,14,0,Math.PI*2,0,Math.PI*.62),DS(o.hood),0,.2,-.045,1,1.12,1.02,hd);q.rotation.x=-.98;for(const e of[-1,1])sph(o.hood,e*.14,-.03,.0,.2,.2,.3,hd)}
 const L=(x,y,len,c1,c2,t,end)=>{const a=new T.Group();a.position.set(x,y,0);hip.add(a);cyl(c1,0,-len/2,0,t,len,t,a);sph(c1,0,0,0,t*1.05,t*1.05,t*1.05,a);const e=new T.Group();e.position.y=-len;a.add(e);cyl(c2,0,-len/2,0,t*.86,len,t*.86,e);sph(c2,0,0,0,t*.95,t*.95,t*.95,e);if(end)sph(o.s,0,-len-.03,0,.105,.125,.09,e);return{a,e}};
 const sl=o.sleeve||o.c,pc=o.pants||0x4c4438,bt=0x4a3020;
 const al=L(-.255*w,.55,.27,sl,o.bare?o.s:sl,.125,1),ar=L(.255*w,.55,.27,sl,o.bare?o.s:sl,.125,1),ll=L(-.115*w,.02,.41,pc,bt,.18),lr=L(.115*w,.02,.41,pc,bt,.18);
 for(const q of[ll,lr])m(BG,0x35220f,0,-.42,.06,.16,.1,.3,q.e);
 if(o.band)cyl(o.band,0,-.14,0,.15,.08,.15,ar.a);if(o.bag){box(0x6b3f1e,.24*w,.02,.12,.2,.2,.1,hip);const q=box(0x6b3f1e,0,.32,.0,.04,.72,.37*w,hip);q.rotation.z=.6}
 const pr={o,g,b,hip,hd,eyes,smile,mouth,joy,al,ar,ll,lr};
 if(o.prop=='gaita'){pr.prop=box(0xe3e7ec,0,.085,.25,.25,.06,.07,hd);}
 if(o.prop=='rabeca'){const v=new T.Group();v.position.set(-.16,.62,.2);v.rotation.set(.1,-.55,0);hip.add(v);sph(0x9a4f1d,0,0,.12,.2,.07,.24,v);sph(0x9a4f1d,0,0,.28,.16,.07,.2,v);box(0x3a1c0c,0,.02,.5,.035,.03,.36,v);pr.bow=box(0xf0e2c0,.06,.06,.22,.7,.02,.02,v)}
 if(o.prop=='tambor'){const d=new T.Group();d.position.set(0,.14,.42);d.rotation.x=.12;hip.add(d);cyl(0x9a3b22,0,-.12,0,.62,.26,.62,d);pr.skin=cyl(0xf0dfb4,0,.02,0,.6,.03,.6,d);m(new T.TorusGeometry(.31,.018,8,32),0xd9a441,0,.02,0,1,1,1,d).rotation.x=Math.PI/2;pr.drum=d;for(const[q,sg]of[[al,1],[ar,-1]]){const s=cyl(0xd9b27a,sg*.07,-.45,0,.03,.38,.03,q.e);s.rotation.z=sg*.38;sph(0xe8cfa0,sg*.14,-.625,0,.065,.065,.065,q.e)}}
 if(o.prop=='lanterna'){const q=new T.Group();q.position.y=-.31;ar.e.add(q);cyl(0x3a2a18,0,-.05,0,.015,.12,.015,q);cyl(0x3a2a18,0,-.1,0,.17,.03,.17,q);cyl(0x3a2a18,0,-.33,0,.17,.03,.17,q);pr.flame=cyl(glow(0xffc45e),0,-.215,0,.13,.2,.13,q,false);pr.lh=halo(0,-.215,0,1.2,0xffa845,.7,q);pr.lan=q}
 if(o.prop=='lanca'){pr.lanca=new T.Group();g.add(pr.lanca);cyl(0x7a5630,.42*k,1.15,.2,.045,2.3,.045,pr.lanca);m(KG,0xcfd6de,.42*k,2.42,.2,.12,.3,.05,pr.lanca)}
 g.visible=false;all.push(pr);return pr}
// poses. f: feliz 0..1; ol: olhos abertos 0..1; bo: boca; ox: olhar lateral
export function pose(p,q={}){const{o}=p;p.g.visible=true;if(q.p)p.g.position.set(...q.p);p.g.rotation.set(0,q.r??0,0);
 const s=q.sit??0,bob=q.bob??0;p.hip.position.y=lerp(.88,q.sh??.52,s)+bob;p.hip.rotation.set(q.lean??(s*.12),q.tw??0,q.sway??0);
 p.hd.rotation.set(q.nod??0,q.turn??0,q.tilt??0);
 for(const e of p.eyes){const a=q.ol??1;e.lid.visible=false;const sq=a<.12?.05:lerp(.35,1,a);for(const c of e.sq)c.scale.y=c.userData.y*sq;e.pu.visible=e.gl.visible=a>=.12;e.sq[0].visible=a>=.12;e.ln.visible=a<.12;e.ln.scale.set(.085,.016,.02);e.pu.position.x=(q.ox??0)*.02;e.gl.position.x=.012+(q.ox??0)*.02;e.pu.position.y=(q.oy??0)*.02;e.gl.position.y=.014+(q.oy??0)*.02;e.br.position.y=.078+(q.br??0)*.02;e.br.rotation.z=-e.e*(q.tr??0)*.35}
 const f=q.f??.4,bo=q.bo??0;p.smile.scale.set(1+.35*Math.max(f,0),-(f)*1.0||.02,1);p.smile.position.y=(o.beard?.105:.1)+f*.015;p.smile.visible=bo<.25;const hp=f>.3;p.joy.visible=bo>=.1&&hp;p.joy.scale.set(.058+.014*f,.018+.066*bo,1);p.mouth.visible=bo>=.1&&!hp;p.mouth.scale.set(.085+.045*Math.max(f,0),.015+.065*bo,.04);
 const A=(l,v)=>{l.a.rotation.set(v[0],v[3]??0,v[1]);l.e.rotation.set(v[2],0,v[4]??0)};
 A(p.al,q.al??(s?[-.75,-.1,-.75]:[-.05,-.1,-.15]));A(p.ar,q.ar??(s?[-.75,.1,-.75]:[-.05,.1,-.15]));
 const G=(l,v)=>{l.a.rotation.set(v[0],0,v[2]??0);l.e.rotation.x=v[1]};
 G(p.ll,q.ll??[lerp(0,-1.5,s),lerp(0,1.45,s)]);G(p.lr,q.lr??[lerp(0,-1.5,s),lerp(0,1.45,s)]);
 if(p.lan){const v=q.ar??[-.75,.1,-.75];p.lan.rotation.set(-(v[0]+v[2])-(q.lean??s*.12),0,-v[1])}if(p.prop&&o.prop=='gaita'){const k=q.gk??0;p.prop.position.set(lerp(.1,0,k),lerp(-.42,.085,k),lerp(.3,.25,k));p.prop.rotation.z=lerp(.5,0,k)}
 if(p.bow)p.bow.position.x=.06+(q.arco??0)*.2;if(p.lanca)p.lanca.visible=true;return p}
export const walk=(ph,a=1)=>{const s=Math.sin(ph)*a;return{ll:[-.5*s,.25+.45*Math.max(0,-Math.cos(ph))*a],lr:[.5*s,.25+.45*Math.max(0,Math.cos(ph))*a],bob:-.03+Math.abs(Math.cos(ph))*.04*a}};
// ---- figurante leve
export function mini(o,set){const g=new T.Group();set.add(g);const k=(o.h||1.7)/1.7;g.scale.setScalar(k);const b=new T.Group();g.add(b);
 if(o.skirt)m(TG,o.c,0,.5,0,.7,1,.62,b);else{for(const e of[-1,1])box(0x4c4438,e*.12,.42,0,.17,.86,.2,b);}
 m(TG,o.c,0,1.16,0,.46,.66,.34,b);sph(o.s,0,1.75,0,.37,.42,.37,b);sph(o.hair,0,1.83,-.05,.41,.34,.38,b);
 const f=new T.Group();f.position.set(0,1.75,0);b.add(f);for(const e of[-1,1])sph(glow(0x1c120c),e*.075,.035,.165,.04,.05,.03,f,false);const sg=m(new T.TorusGeometry(.055,.01,5,10,Math.PI),DS(0x5a2418),0,-.07,.172,1,-1,1,f,false);
 const arms=[-1,1].map(e=>{const a=new T.Group();a.position.set(e*.26,1.42,0);b.add(a);cyl(o.c,0,-.27,0,.12,.55,.12,a);sph(o.s,0,-.58,0,.11,.12,.1,a);return a});g.visible=false;return{g,b,arms,o}}

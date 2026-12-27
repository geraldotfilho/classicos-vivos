// A tela deste laboratório: um desenho só para a chaminé, a pedra derretida e as bolhas (WebGL2, na placa), e figuras por cima.
// Como o Palco do núcleo, a nitidez desce sozinha no tablet fraco; aqui não há 3D, e por isso não há Three.js.
const NIVEIS = [1.5, 1.2, 1, 0.8, 0.62];
export const MAXB = 26, MAXC = 3, MAXD = 6;

const V_MUNDO = `#version 300 es
in vec2 a; void main(){ gl_Position=vec4(a,0.,1.); }`;
/* Mundo: x a partir do meio da chaminé, y para cima a partir da linha da jangada na tela, tudo em U */
const F_MUNDO = `#version 300 es
precision highp float; precision highp int; out vec4 o;
uniform vec2 uRes; uniform float uDpr,uU,uAnc,uCam,uSup,uL,uT,uCortina,uPulso,uLuz,uCalor,uFrente; uniform sampler2D tFundo,tCorte,tLava;
uniform int uN,uNC,uND,uNV; uniform vec4 uB[${MAXB}],uC[${MAXC}],uD[${MAXD}],uV[24]; uniform vec4 uG; uniform vec2 uA[${MAXB}];
float caixa(vec2 p, vec2 h, float r){ vec2 q=abs(p)-h+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
vec2 onda(float y){ return vec2(sin(y*.017)*11.+sin(y*.041+1.7)*6.+sin(y*.093)*2.5, sin(y*.019+2.)*11.+sin(y*.037)*6.+sin(y*.087+.6)*2.5); }
/* Distância até a pedra dura: positiva na chaminé, negativa dentro da pedra. O cantinho é um telhado que sai da parede, com um oco embaixo */
float pedra(vec2 p){
  float yw=p.y+uCam; vec2 w=onda(yw); float d=uL+(p.x<0.?w.x:w.y)-abs(p.x);
  for(int i=0;i<${MAXC};i++){ if(i>=uNC) break; vec4 c=uC[i]; if(abs(p.y-c.y)>c.w+170.) continue;
    float t=caixa(p-vec2(c.x,c.y+c.w+18.),vec2(c.z+30.,50.),34.); d=smin(d,t,40.); d=max(d,-caixa(p-vec2(c.x,c.y),vec2(c.z,c.w),30.)); }
  return d; }
void main(){
  vec2 f=vec2(gl_FragCoord.x,uRes.y*uDpr-gl_FragCoord.y)/uDpr; vec2 p=vec2(f.x-uRes.x*.5,uAnc-f.y)/uU; float yw=p.y+uCam;
  float sup=uSup+uG.y*exp(-pow((p.x-uG.x)/uG.z,2.))+sin(p.x*.028+uT*1.7)*3.5+sin(p.x*.061-uT*2.3)*2.;
  float prof=sup-p.y;                                   // fundura
  if(uFrente>.5&&(prof<16.||prof>52.)) discard;
  float d=pedra(p); vec3 c; vec3 luzQ=vec3(1.,.47,.16);
  float alto=max(0.,p.y-sup), brilho=exp(-alto/300.);
  float dentro=uCortina>0.?1.:0.;
  if(d<0.){                                             // a pedra cortada
    vec3 t=texture(tCorte,vec2(p.x+90.,-yw)/760.).rgb; float q=clamp(1.+d/22.,0.,1.);
    c=t*(.62+.2*brilho); c+=t*luzQ*brilho*.55*exp(d/90.); c+=luzQ*.42*q*q*(prof>0.?1.:brilho*.8); c*=mix(1.,.72,smoothstep(-6.,-40.,d)*.6);
  } else if(prof<0.){                                   // a chaminé, atrás da jangada
    vec3 t=texture(tFundo,vec2(p.x*.95+210.,-(p.y+uCam*.92))/820.).rgb; float sombra=smoothstep(0.,60.,d);
    c=t*(.30+.42*brilho)*mix(.45,1.,sombra); c+=t*luzQ*.95*brilho*brilho; c+=luzQ*.07*brilho;
    float topo=clamp((uAnc-0.)/uU,1.,2000.); float cone=exp(-pow(p.x/(120.+(topo-p.y)*.42),2.))*smoothstep(-60.,topo,p.y); c+=vec3(1.,.93,.72)*uLuz*(cone*.95+pow(clamp(p.y/topo,0.,1.),3.)*.5);
  } else {
    // o dedo e as bolhas arrastam a massa: o desenho dela escorre em volta
    vec2 des=vec2(0.); for(int i=0;i<${MAXD};i++){ if(i>=uND) break; vec2 r=p-uD[i].xy; des+=uD[i].zw*exp(-dot(r,r)/9000.); }
    float dist=1e3, raio=30.; vec2 g=vec2(0.,1.); float inteiro=0.;
    for(int i=0;i<${MAXB};i++){ if(i>=uN) break; vec4 b=uB[i]; vec2 r=p-b.xy; float e=uA[i].x; r=vec2(r.x*e,r.y/e); float l=length(r)+1e-3, di=l-b.z; des-=r/l*18.*b.z/30.*exp(-max(di,0.)/(b.z*.7+10.)); if(di>dist+b.w) continue;
      float h=clamp(.5+.5*(dist-di)/b.w,0.,1.); dist=mix(dist,di,h)-b.w*h*(1.-h)*.5; raio=mix(raio,b.z,h); g=mix(g,r/l,h); inteiro=mix(inteiro,uA[i].y,h); }
    vec2 uv=vec2(p.x+des.x,-(p.y-uSup)-des.y+uT*2.); vec3 t=texture(tLava,uv/640.).rgb;
    float fundo=clamp(prof/620.,0.,1.); c=t*mix(vec3(1.12,1.02,.92),vec3(1.12,.86,.72),fundo)*(1.+uCalor*.24); c+=vec3(.09,.03,0.)*uCalor;
    c*=mix(.62,1.,smoothstep(0.,34.,d));                                                 // encosta na parede
    for(int i=0;i<24;i++){ if(i>=uNV) break; vec2 r=p-uV[i].xy; float l=length(r)/uV[i].z; if(l<1.3){ float a=smoothstep(1.08,.92,l); float lado=clamp(dot(r/uV[i].z,vec2(-.6,.8)),-1.,1.); c=mix(c,c*vec3(.50,.36,.34)*(1.-lado*.45),a*.85*uV[i].w); } }
    c*=1.-.42*exp(-max(dist,0.)/(raio*.22+4.));                                          // sombra em volta da bolha
    if(dist<1.5){                                                                        // a bolha: massinha clara, com a luz de cima e o brilho da pedra embaixo
      float k=clamp(-dist/raio,0.,1.), z=sqrt(max(0.,1.-(1.-k)*(1.-k))); vec3 n=normalize(vec3(g*(1.-k),z+.15));
      float grao=texture(tLava,(p*1.7+vec2(uCam*.3))/520.).g-.5; n=normalize(n+vec3(grao*.18));
      float l1=max(0.,dot(n,normalize(vec3(-.45,.75,.55)))), l2=max(0.,-n.y); vec3 b=mix(vec3(.96,.66,.30),vec3(1.,.93,.74),l1); b+=vec3(.9,.30,.06)*l2*.42; b*=.80+.24*z; b+=pow(l1,26.)*.6; { vec2 q=n.xy; b+=vec3(1.,.95,.8)*.34*smoothstep(.10,.0,abs(length(q)-.80))*smoothstep(.55,.95,dot(normalize(q+1e-4),normalize(vec2(-.6,.8)))); b+=vec3(1.,.6,.3)*.5*smoothstep(.16,.05,length(q-vec2(.42,-.48))); } b=mix(b,b*vec3(1.05,.92,.84),inteiro);
      b=mix(b,vec3(1.,.60,.27),.42*smoothstep(.1,.9,k)*(1.-l1*.45)); b=mix(b*vec3(.74,.46,.32),b,smoothstep(0.,.13,k)); c=mix(c,b,smoothstep(1.5,-1.,dist)); }
    if(prof<54.){                                                                        // a água que carrega a jangada
      float a=smoothstep(54.,46.,prof+sin(p.x*.05+uT)*4.); vec3 w=mix(vec3(.55,.80,.80),vec3(.15,.45,.52),clamp(prof/50.,0.,1.)); float gr=texture(tLava,vec2(p.x*.8+uT*9.,prof*2.)/420.).g; w*=.72+gr*.6; w+=vec3(.95,.98,.92)*smoothstep(9.,2.,prof)*.6; w+=luzQ*.32*smoothstep(20.,54.,prof); c=mix(c,w,a); }
    if(uFrente>.5){ o=vec4(c,1.)*smoothstep(16.,22.,prof)*smoothstep(52.,46.,prof)*smoothstep(0.,14.,d)*.94; return; }
  }
  if(uCortina<1.&&prof>40.){                           // a cortina de pedra que esconde lá embaixo
    float abre=uCortina*(uRes.x/uU*.5+60.), borda=abs(p.x)-abre+(sin(p.y*.05)*9.+sin(p.y*.13)*4.)*smoothstep(0.,.05,uCortina); vec2 desl=vec2(p.x-sign(p.x)*abre,-yw);
    if(borda>0.){ vec3 t=texture(tFundo,desl/560.).rgb; float b=clamp(1.-borda/20.,0.,1.); float topo=smoothstep(44.,56.,prof); c=mix(c,t*vec3(.78,.62,.58)*(1.-.35*smoothstep(200.,700.,prof))+luzQ*.16*exp(-(prof-50.)/70.)+luzQ*b*b*.5*step(.001,uCortina)+luzQ*uPulso*exp(-dot(p-vec2(0.,uSup-230.),p-vec2(0.,uSup-230.))/26000.)*1.1,topo); } }
  float vin=1.-.30*pow(length((f/uRes-.5)*vec2(1.,1.05))*1.35,3.); o=vec4(c*vin,1.);
}`;
const V_FIG = `#version 300 es
in vec2 a; uniform vec2 uRes,uPos,uTam,uPe; uniform float uRot; uniform vec4 uUV; out vec2 v; out float h;
void main(){ vec2 q=(a*.5+.5); vec2 l=(q-uPe)*uTam; float s=sin(uRot),k=cos(uRot); vec2 p=uPos+vec2(l.x*k-l.y*s,l.x*s+l.y*k); v=uUV.xy+q*uUV.zw; h=q.y; gl_Position=vec4(p.x/uRes.x*2.-1.,1.-p.y/uRes.y*2.,0.,1.); }`;
const F_FIG = `#version 300 es
precision mediump float; in vec2 v; in float h; uniform sampler2D t; uniform vec4 uCor; uniform float uQuente; out vec4 o;
void main(){ vec4 c=texture(t,v); vec3 q=mix(vec3(.90,.80,.82),vec3(1.22,.92,.70),smoothstep(.25,1.,h)); c.rgb*=mix(vec3(1.),q,uQuente); o=c*uCor; }`;

export class Tela {
    constructor(canvas, { nivel = null } = {}) {
        const g = this.g = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' }); if (!g) throw new Error('sem WebGL2');
        this.canvas = canvas; this.fixo = nivel !== null; this.nivel = nivel ?? 2; this.qps = 0; this.tempos = []; this.tregua = performance.now() + 3000; this.tex = {}; this.aoMedir = null; this.desenhar = null;
        this.montar(); canvas.addEventListener('webglcontextlost', (e) => e.preventDefault()); canvas.addEventListener('webglcontextrestored', () => { const f = this.fontes; this.tex = {}; this.montar(); for (const [n, [i, r]] of Object.entries(f)) this.textura(n, i, r); });
        this.medir(); addEventListener('resize', () => this.medir());
        let antes = performance.now();
        const laco = (t) => { requestAnimationFrame(laco); if (document.hidden) { antes = t; return; } const ms = t - antes; antes = t; this.vigiar(ms); this.desenhar?.(Math.min(0.05, ms / 1000), t / 1000); };
        requestAnimationFrame(laco);
    }
    montar() {
        const g = this.g; this.fontes = {}; this.mundoP = this.programa(V_MUNDO, F_MUNDO); this.figP = this.programa(V_FIG, F_FIG);
        const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
        g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
    }
    programa(v, f) {
        const g = this.g, p = g.createProgram(); for (const [tipo, s] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]]) { const x = g.createShader(tipo); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS) && !g.isContextLost()) throw new Error(g.getShaderInfoLog(x)); g.attachShader(p, x); }
        g.bindAttribLocation(p, 0, 'a'); g.linkProgram(p); const u = {}, n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS) || 0; for (let i = 0; i < n; i++) { const a = g.getActiveUniform(p, i).name.replace('[0]', ''); u[a] = g.getUniformLocation(p, a); } return { p, u };
    }
    textura(nome, img, repete = false) {
        const g = this.g, t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, img); g.generateMipmap(g.TEXTURE_2D);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); for (const e of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, e, repete ? g.REPEAT : g.CLAMP_TO_EDGE);
        this.fontes[nome] = [img, repete]; this.tex[nome] = { t, w: img.naturalWidth || img.width, h: img.naturalHeight || img.height };
    }
    medir() { this.w = this.canvas.clientWidth || innerWidth; this.h = this.canvas.clientHeight || innerHeight; this.emPe = this.h > this.w; this.dpr = Math.min(devicePixelRatio || 1, NIVEIS[this.nivel]); this.canvas.width = Math.round(this.w * this.dpr); this.canvas.height = Math.round(this.h * this.dpr); this.aoMedir?.(); }
    respirar(ms = 1200) { this.tregua = performance.now() + ms; this.tempos.length = 0; }
    /* Começa no meio. Média de 45 quadros acima de 27 ms: desce um degrau. Com folga por uns segundos, tenta subir; se engasgar, não insiste */
    vigiar(ms) {
        if (ms > 250) return; this.tempos.push(ms); if (this.tempos.length < 45) return;
        const media = this.tempos.reduce((a, b) => a + b) / 45; this.tempos.length = 0; this.qps = Math.round(1000 / media); this.aoContar?.(this.qps);
        if (this.fixo || performance.now() < this.tregua) return;
        if (media > 27 && this.nivel < NIVEIS.length - 1) { this.folga = 0; if (this.subiu) this.teto = this.nivel + 1; this.subiu = false; this.nivel++; this.medir(); this.respirar(600); return; }
        this.folga = media < 19 ? (this.folga || 0) + 1 : 0;
        if (this.folga >= 5 && this.nivel > (this.teto || 0)) { this.folga = 0; this.subiu = true; this.nivel--; this.medir(); this.respirar(600); }
    }
    /* m: os valores do mundo, com o nome do uniforme; frente: só a faixa de água que passa na frente da jangada */
    mundo(m, frente = false) {
        const g = this.g, { p, u } = this.mundoP; g.useProgram(p); if (!frente) { g.viewport(0, 0, this.canvas.width, this.canvas.height); g.disable(g.BLEND); }
        g.uniform2f(u.uRes, this.w, this.h); g.uniform1f(u.uDpr, this.dpr); g.uniform1f(u.uFrente, frente ? 1 : 0); for (const k of ['uU', 'uAnc', 'uCam', 'uSup', 'uL', 'uT', 'uCortina', 'uPulso', 'uLuz', 'uCalor']) g.uniform1f(u[k], m[k]);
        g.uniform4f(u.uG, ...m.uG); g.uniform1i(u.uN, m.n); g.uniform4fv(u.uB, m.B); g.uniform2fv(u.uA, m.A); g.uniform1i(u.uNC, m.nc); g.uniform4fv(u.uC, m.C); g.uniform1i(u.uND, m.nd); g.uniform4fv(u.uD, m.D); g.uniform1i(u.uNV, m.nv); g.uniform4fv(u.uV, m.V);
        ['fundo', 'corte', 'lava'].forEach((n, i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, this.tex[n].t); g.uniform1i(u['t' + n[0].toUpperCase() + n.slice(1)], i); }); g.activeTexture(g.TEXTURE0);
        if (frente) { const y0 = m.uAnc - (m.uSup + Math.max(0, m.uG[1])) * m.uU, y1 = m.uAnc - (m.uSup - 75) * m.uU, d = this.dpr; g.enable(g.SCISSOR_TEST); g.scissor(0, Math.max(0, Math.round((this.h - y1) * d)), this.canvas.width, Math.max(1, Math.round((y1 - y0) * d))); g.enable(g.BLEND); }
        g.drawArrays(g.TRIANGLE_STRIP, 0, 4); if (frente) g.disable(g.SCISSOR_TEST); g.enable(g.BLEND);
    }
    /* Uma figura com o ponto `pe` (fração) em (x, y), em px */
    figura(nome, x, y, w, h, { pe = [0.5, 0.5], rot = 0, alfa = 1, cor = [1, 1, 1], quente = 0, soma = false, uv = [0, 0, 1, 1] } = {}) {
        const T = this.tex[nome]; if (!T || alfa <= 0.004) return; const g = this.g, { p, u } = this.figP; g.useProgram(p); g.bindTexture(g.TEXTURE_2D, T.t); g.uniform1i(u.t, 0);
        g.uniform2f(u.uRes, this.w, this.h); g.uniform2f(u.uPos, x, y); g.uniform2f(u.uTam, w, h); g.uniform2f(u.uPe, ...pe); g.uniform1f(u.uRot, rot); g.uniform4f(u.uUV, ...uv); g.uniform4f(u.uCor, cor[0] * alfa, cor[1] * alfa, cor[2] * alfa, soma ? 0 : alfa); g.uniform1f(u.uQuente, quente); g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    }
}

/* MOTOR 2D · animador-2d. NÃO reescreva este arquivo dentro de um vídeo: ele é o estilo.
   Camadas: bg (longe, paralaxe 0,45) · mid (cenário) · ch (personagens) · [luz do plano] · fx (brilhos, raios) · fgl (frente, desfocada, paralaxe 1,7)
   Por cima: tela (texto/inserto preso na tela) · vinheta · grão · HUD · legenda · fade.
   O cena.js define CENA={dur,luz,cam,legenda,hud,fade,raios,tremor} e function montar(L){} / function quadro(t){}. */
var NS="http://www.w3.org/2000/svg",VW=FORMATO.w,VH=FORMATO.h,VERTICAL=VH>VW;
function $(i){return document.getElementById(i)}
function E(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function G(p,tr){return E("g",{transform:tr||""},p)}
function R(el,tr){el.setAttribute("transform",tr)}
function Rr(g,x,y,w,h,cor,o){var a={x:x,y:y,width:w,height:h,fill:cor};for(var k in o||{})a[k]=o[k];return E("rect",a,g)}
function txt(g,x,y,s,tam,cor,anc,peso,fam,esp){var t=E("text",{x:x,y:y,"text-anchor":anc||"middle","font-family":fam||TM.fonteTitulo,"font-weight":peso||700,"font-size":tam,fill:cor||TM.texto,"letter-spacing":esp===undefined?1:esp},g);t.textContent=s;return t}
var tn={},gd=document.getElementById("gd");
/* ---------- matemática de animação ---------- */
function rnd(i){return Math.abs(Math.sin(i*127.1)*43758.5453)%1}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function lerp(a,b,k){return a+(b-a)*k}
function ease(k){k=clamp(k,0,1);return k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2}           /* começa devagar, acelera, freia */
function easeOut(k){k=clamp(k,0,1);return 1-Math.pow(1-k,3)}
function easeBack(k){k=clamp(k,0,1);var c=1.70158;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)}  /* passa um pouco e volta (pop) */
function k01(t,a,b){return ease((t-a)/(b-a))}                                              /* 0→1 entre os instantes a e b */
function bp(t,a,d,r){r=r||.3;return ease((t-a)/r)*(1-ease((t-a-d)/r))}                    /* sobe em a, segura d s, volta */
function copia(o){return JSON.parse(JSON.stringify(o))}
function mix(a,b,k){var o={},ks={},x;for(x in a)ks[x]=1;for(x in b)ks[x]=1;
 for(x in ks){var va=a[x],vb=b[x];if(va===undefined)va=vb;if(vb===undefined)vb=va;
  if(Array.isArray(va))o[x]=va.map(function(v,i){return lerp(v,vb[i]===undefined?v:vb[i],k)});else if(typeof va==="number")o[x]=lerp(va,vb,k);else o[x]=k<.5?va:vb}return o}
function piscar(t,s){return((t+(s||0)*1.7)%3.3)<.12}
function tremer(t,a){return a*(Math.sin(t*41)*.6+Math.sin(t*67+1)*.4)}
/* ---------- degradês e luzes ---------- */
function VG(a,b){var id="v"+a.slice(1)+b.slice(1);if(!tn[id]){tn[id]=1;var g=E("linearGradient",{id:id,x1:0,y1:0,x2:0,y2:1},gd);E("stop",{offset:0,"stop-color":a},g);E("stop",{offset:1,"stop-color":b},g)}return"url(#"+id+")"}
function GF(c){var id="f"+c.slice(1);if(!tn[id]){tn[id]=1;var g=E("linearGradient",{id:id,x1:0,y1:0,x2:0,y2:1},gd);E("stop",{offset:0,"stop-color":c,"stop-opacity":.6},g);E("stop",{offset:1,"stop-color":c,"stop-opacity":.03},g)}return"url(#"+id+")"}
function brilho(g,x,y,r,cor,op){var id="b"+cor.slice(1);if(!tn[id]){tn[id]=1;var q=E("radialGradient",{id:id},gd);E("stop",{offset:0,"stop-color":cor,"stop-opacity":.9},q);E("stop",{offset:1,"stop-color":cor,"stop-opacity":0},q)}
 return E("circle",{cx:x,cy:y,r:r,fill:"url(#"+id+")",opacity:op===undefined?1:op,style:"mix-blend-mode:screen"},g)}
function cone(g,x,y,len,larg,cor,op){return E("polygon",{points:x+","+y+" "+(x-larg)+","+(y+len)+" "+(x+larg)+","+(y+len),fill:GF(cor||"#fff0c2"),opacity:op||1,style:"mix-blend-mode:screen"},g)}
function feixe(g,x,y,x1,y1,x2,y2,cor,op){return E("polygon",{points:x+","+y+" "+x1+","+y1+" "+x2+","+y2,fill:cor||"#ffe9a8",opacity:op||.14,style:"mix-blend-mode:screen"},g)}
function piscaLuz(t,quedas){var f=.92+.08*Math.sin(t*23);(quedas||[]).forEach(function(q){if(t>q&&t<q+.13)f-=.6});return Math.max(0,f)}
/* ---------- efeitos vivos (todos animam sozinhos) ---------- */
function fogo(g,x,y,s){s=s||1;var gl=brilho(g,x,y-40*s,120*s,"#ff9a1f",.6);
 var fl=[["#e0431c",1],["#ff9a1f",.72],["#ffe08c",.42]].map(function(c){return{p:E("path",{fill:c[0]},g),k:c[1]}});
 var br=[];for(var i=0;i<12;i++)br.push(E("circle",{r:2.2*s,fill:"#ffb347"},g));
 ANIM.push(function(t){var f=.85+.15*Math.sin(t*19)+.08*Math.sin(t*47);gl.setAttribute("r",120*s*f);
  fl.forEach(function(o,n){var w=46*s*o.k,h=(110+14*Math.sin(t*13+n*2))*s*o.k,sx=Math.sin(t*9+n)*8*s*o.k;o.p.setAttribute("d","M"+(x-w)+","+y+"Q"+(x-w*.7)+","+(y-h*.55)+" "+(x+sx)+","+(y-h)+"Q"+(x+w*.7)+","+(y-h*.55)+" "+(x+w)+","+y+"Z")});
  br.forEach(function(c,i){var p=(t*.5+i*.137)%1;c.setAttribute("cx",x+Math.sin(i*5+t*2)*30*s*p);c.setAttribute("cy",y-30*s-p*150*s);c.setAttribute("opacity",1-p)})});return gl}
function fumaca(g,x,y,n,cor){var cs=[];for(var i=0;i<(n||8);i++)cs.push(E("circle",{fill:cor||"#8a93a6"},g));
 ANIM.push(function(t){cs.forEach(function(c,i){var p=(t*.25+i/cs.length)%1;c.setAttribute("cx",x+Math.sin(p*5+i)*22);c.setAttribute("cy",y-p*260);c.setAttribute("r",14+p*40);c.setAttribute("opacity",(1-p)*.35)})})}
function chuva(g,op,n){var ls=[];for(var i=0;i<(n||80);i++)ls.push(E("line",{stroke:"#bcd7ff","stroke-width":2,opacity:op||.3},g));
 ANIM.push(function(t){ls.forEach(function(l,i){var x=rnd(i)*(VW+200)-100,y=((rnd(i+9)*(VH+60))+t*900)%(VH+60)-30;l.setAttribute("x1",x);l.setAttribute("y1",y);l.setAttribute("x2",x-9);l.setAttribute("y2",y+34)})})}
function onda(g,x,y,t0,cor){var r=[0,1,2].map(function(){return E("circle",{cx:x,cy:y,fill:"none","stroke-width":5,stroke:cor||"#fff"},g)});  /* som forte vira ondas */
 ANIM.push(function(t){r.forEach(function(c,n){var p=t-t0-n*.25,on=p>=0&&p<1.2;c.setAttribute("r",on?10+p*160:0);c.setAttribute("opacity",on?1-p/1.2:0)})})}
function nevoa(g,y,op,cor){var gg=G(g,"");gg.setAttribute("filter","url(#bl)");var fs=[];for(var i=0;i<4;i++)fs.push(E("ellipse",{cx:0,cy:y+i*30,rx:VW*.55,ry:34+i*14,fill:cor||"#9aa8bf",opacity:(op||.2)*(1-i*.2)},gg));
 ANIM.push(function(t){fs.forEach(function(f,i){f.setAttribute("cx",VW/2+Math.sin(t*.13+i*1.7)*VW*.25+(i%2?1:-1)*t*6)})})}
function relampago(g,tempos){var r=Rr(g,-200,-200,VW+400,VH+400,"#dfe9ff",{opacity:0,style:"mix-blend-mode:screen"});
 ANIM.push(function(t){var o=0;tempos.forEach(function(q){var p=t-q;if(p>=0&&p<.5)o=Math.max(o,(p<.06?.9:p<.12?.2:p<.18?.7:0)*(1-p*1.6))});r.setAttribute("opacity",Math.max(0,o))});return r}
function particulas(g,n,cor,tipo){var ps=[];for(var i=0;i<n;i++)ps.push(tipo==="moeda"?E("ellipse",{rx:9,ry:9,fill:cor||"#ffd23f",stroke:"#b8860b","stroke-width":2},g):E("circle",{r:1.2+rnd(i)*2.2,fill:cor||"#fff3d0"},g));
 ANIM.push(function(t){ps.forEach(function(p,i){if(tipo==="moeda"){var y=((rnd(i+3)*VH)+t*(160+rnd(i)*120))%(VH+80)-40;p.setAttribute("cx",rnd(i)*VW);p.setAttribute("cy",y);p.setAttribute("rx",9*Math.abs(Math.cos(t*4+i)))}
  else{p.setAttribute("cx",(rnd(i)*VW+Math.sin(t*.5+i)*20+t*8)%VW);p.setAttribute("cy",(rnd(i+7)*VH-t*(6+rnd(i)*10)+VH*4)%VH);p.setAttribute("opacity",.08+.2*Math.abs(Math.sin(t*.8+i)))}})})}
function poeira(n,x0,x1,y0,y1,cor){var ps=[];for(var i=0;i<n;i++)ps.push({e:E("circle",{r:1.4+rnd(i)*2,fill:cor||"#e8f1ff",opacity:.5},$("dust")),bx:x0+rnd(i+1)*(x1-x0),by:y0+rnd(i+2)*(y1-y0),i:i});
 ANIM.push(function(t){ps.forEach(function(d){d.e.setAttribute("cx",d.bx+Math.sin(t*.7+d.i)*18);d.e.setAttribute("cy",y0+((d.by-y0+t*12)%(y1-y0)))})})}
/* onde está o elemento el (ex.: a mão c.m1) no sistema do grupo alvo (ex.: s.fx). Use para feixe de lanterna, objeto seguindo a mão, câmera seguindo. */
var _pt=null;function onde(el,alvo){if(!_pt)_pt=$("sc").createSVGPoint();_pt.x=0;_pt.y=0;var p=_pt.matrixTransform(el.getScreenCTM());return p.matrixTransform(alvo.getScreenCTM().inverse())}
function luzPlano(n){var l=TOM[n]||TOM[TM.luz]||TOM.dia;$("tom").setAttribute("fill",l[0]);$("tom").setAttribute("opacity",l[1])}

/* ---------- CÂMERA ----------
   CENA.cam = {z:[ini,fim], x:[ini,fim], y:[ini,fim], curva:"ease"|"linear", seguir:function(t){return x_px_do_alvo}}
   ou um atalho CAM.* ou CAM.keys([[t,z,x,y],...]) ou function(t){return{z,x,y}}.
   Sempre soma "câmera na mão" (TM.camMao) e tremores CENA.tremor=[[t0,duração,força]]. */
var CAM={
 respira:function(i){i=i||1;return{z:[1,1+.05*i],x:[-18*i,18*i]}},                       /* padrão: nunca parado */
 push:function(i,x,y){i=i||1;return{z:[1,1+.16*i],x:[0,x||0],y:[0,y||0]}},                /* aproxima: tensão, emoção, revelação de detalhe */
 pull:function(i,x,y){i=i||1;return{z:[1+.2*i,1],x:[x||0,0],y:[y||0,0]}},                 /* afasta: revela o lugar, solidão, "olha o tamanho disso" */
 pan:function(dx,z){z=z||1.05;return{z:[z,z+.02],x:[-dx/2,dx/2]}},                        /* varre o cenário lateral */
 tilt:function(dy,z){z=z||1.06;return{z:[z,z],y:[dy/2,-dy/2]}},                           /* sobe (dy>0) revelando altura */
 segue:function(fn,z){z=z||1.05;return{z:[z,z+.02],seguir:fn}},                            /* travelling atrás do personagem */
 keys:function(ks){return function(t){var a=ks[0],b=ks[ks.length-1];if(t<=a[0])return{z:a[1],x:a[2]||0,y:a[3]||0};
  for(var i=0;i<ks.length-1;i++)if(t>=ks[i][0]&&t<=ks[i+1][0]){a=ks[i];b=ks[i+1];var k=ease((t-a[0])/(b[0]-a[0]||1));return{z:lerp(a[1],b[1],k),x:lerp(a[2]||0,b[2]||0,k),y:lerp(a[3]||0,b[3]||0,k)}}
  return{z:b[1],x:b[2]||0,y:b[3]||0}}}};
/* alvo(Q,x_cm,y_cm) → {x,y} da câmera para centralizar esse ponto do mundo (use em CAM.keys: [t, zoom, a.x, a.y]) */
function alvo(Q,xc,yc){return{x:Q.ox+xc*Q.PX-VW/2,y:Q.chao+(yc||0)*Q.PX-VH/2}}
var PARALAXE={lbg:.45,lmid:1,lch:1,lfx:1,lfg:1.7};
function _camFn(C){var c=C.cam;if(typeof c==="function")return c;if(!c)c=CAM.respira();
 return function(t){var k=c.curva==="linear"?clamp(t/C.dur,0,1):ease(t/C.dur),z=c.z?lerp(c.z[0],c.z[1],k):1,x=c.x?lerp(c.x[0],c.x[1],k):0,y=c.y?lerp(c.y[0],c.y[1],k):0;
  if(c.seguir)x+=c.seguir(t)-VW/2;return{z:z,x:x,y:y}}}

/* ---------- MOTOR ---------- */
var Engine={anim:[],C:null,dur:6,subs:[]},ANIM=Engine.anim,L=null;
Engine.init=function(){var C=CENA;Engine.C=C;Engine.dur=C.dur;
 document.body.style.background=TM.fundo;$("ceu").setAttribute("fill",C.ceu||TM.c.escuro);
 $("vg1").setAttribute("stop-opacity",C.vinheta!==undefined?C.vinheta:TM.vinheta);$("grao").setAttribute("opacity",C.grao!==undefined?C.grao:TM.grao);
 if((C.bgBlur===undefined?TM.desfoqueFundo:C.bgBlur))$("bg").setAttribute("filter","url(#bs)");
 luzPlano(C.luz||TM.luz);
 (C.raios||[]).forEach(function(p){E("polygon",{points:p},$("rc"));E("polygon",{points:p,fill:GF(C.corRaio||"#fff3d0"),style:"mix-blend-mode:screen"},$("rays"))});
 L={bg:$("bg"),mid:$("mid"),ch:$("ch"),fx:$("fxl"),fgl:$("fgl"),tela:$("tela")};
 montar(L);
 if(C.raios&&C.raios.length)poeira(C.poeira||34,0,VW,0,VH,C.corRaio);
 if(!C.semAtmos){if(TM.nevoa>0)nevoa(L.ch,VH*.8,TM.nevoa);if(TM.poeira>0)particulas(L.fx,TM.poeira,TM.nome==="terror"?"#c9d4e6":"#fff3d0")}
 _hud(C.hud);_legenda(C);Engine.cam=_camFn(C)};
function _hud(H){if(!H||TM.hud.ligado===false&&!H.forcar)return;var h=$("hud"),F=TM.hud.fonte,x=VERTICAL?44:56,y=VERTICAL?150:80;
 if(TM.hud.halo!==false)E("ellipse",{cx:x+134,cy:y+30,rx:340,ry:150,fill:"url(#hudHalo)"},h);
 txt(h,x,y,H.l1||"",44,TM.hud.cor,"start",700,F);if(H.l2)txt(h,x+2,y+29,H.l2,18,TM.hud.cor2,"start",500,F,2.5);
 if(H.l3){var t3=txt(h,x+2,y+56,"",19,TM.hud.cor,"start",700,F,2.5);H.l3.forEach(function(s,i){var ts=E("tspan",{fill:i%2?TM.hud.num:TM.hud.cor},t3);ts.textContent=s})}
 (H.barras||[]).forEach(function(b,i){var bx=x+2+i*88;txt(h,bx,y+78,b[0],10.5,TM.hud.cor2,"start",500,F,1.5);Rr(h,bx,y+84,72,5,"#3a404b",{rx:2.5});Rr(h,bx,y+84,72*clamp(b[1],0,1),5,b[2]||TM.acento,{rx:2.5})})}
function _legenda(C){var lg=TM.leg,y=C.legY||(VERTICAL?VH*.7:VH-44),tam=VERTICAL?lg.tam*1.15:lg.tam;
 Engine.subs=(C.legenda||[]).map(function(f){var tx=E("text",{x:VW/2,y:y,"text-anchor":"middle","font-family":lg.fonte,"font-weight":lg.peso,"font-size":tam,"stroke-linejoin":"round","paint-order":"stroke fill",opacity:0},$("sub"));
  f.w.forEach(function(w,i){var ts=E("tspan",{fill:lg.cor,stroke:lg.contorno,"stroke-width":lg.larg},tx);ts.textContent=w[0]+(i<f.w.length-1?" ":"");w.e=ts});return{f:f,tx:tx}})}
Engine.frame=function(t){var C=Engine.C,k=Engine.cam(t),hm=C.camMao!==undefined?C.camMao:TM.camMao,cx=VW/2,cy=VH/2;
 var hx=hm*(Math.sin(t*.53)*7+Math.sin(t*1.37+1)*3),hy=hm*(Math.sin(t*.71+2)*4+Math.sin(t*1.9)*1.5);
 (C.tremor||[]).forEach(function(q){var p=t-q[0];if(p>=0&&p<q[1]){var a=q[2]*(1-p/q[1]);hx+=a*Math.sin(t*61);hy+=a*Math.cos(t*53)}});
 for(var id in PARALAXE){var f=PARALAXE[id],z=1+(k.z-1)*(id==="lbg"?.6:id==="lfg"?1.3:1);
  R($(id),"translate("+cx+" "+cy+") scale("+z+") translate("+(-cx-(k.x+hx)*f)+" "+(-cy-(k.y+hy)*f)+")")}
 ANIM.forEach(function(fn){fn(t)});
 if((C.grao!==undefined?C.grao:TM.grao)>0)$("tu").setAttribute("seed",Math.floor(t*24)%97);
 var lg=TM.leg;Engine.subs.forEach(function(s){var on=t>=s.f.w[0][1]&&t<s.f.ate;s.tx.setAttribute("opacity",on?1:0);
  if(on&&!s.fit){s.fit=1;var wl=s.tx.getComputedTextLength(),mx=VW*.9;if(wl>mx)s.tx.setAttribute("font-size",+s.tx.getAttribute("font-size")*mx/wl)}   /* frase longa encolhe para caber */
  s.f.w.forEach(function(w,i){var dito=on&&t>=w[1],prox=s.f.w[i+1],atual=dito&&(!prox||t<prox[1]);
   var cor=w[2]?(COR[w[2]]||w[2]):(atual&&lg.acende?TM.destaque:lg.cor);w.e.setAttribute("fill",cor);
   var op=lg.modo==="acende"?(dito?1:.45):(dito?1:0);w.e.setAttribute("fill-opacity",on?op:0);w.e.setAttribute("stroke-opacity",on?op:0)})});
 var fd=C.fade||[0,0];   /* padrão: corte seco de verdade (antes [.03,.03] deixava 1 quadro preto no começo de cada plano) */$("fade").setAttribute("opacity",1-Math.min(fd[0]?ease(t/fd[0]):1,fd[1]?ease((Engine.dur-t)/fd[1]):1));
 if(window.quadro)quadro(t,k);var tm=$("tm");if(tm)tm.textContent=t.toFixed(2)+" / "+Engine.dur.toFixed(2)+" s"};
Engine.run=function(){Engine.init();window.__render=Engine.frame;window.__DUR=Engine.dur;window.__W=VW;window.__H=VH;
 if(location.search.indexOf("render")>=0){Engine.frame(0);return}
 var t=0,pl=true,last=performance.now();
 function loop(n){var dt=(n-last)/1000;last=n;if(pl){t+=dt;if(t>=Engine.dur)t=0}Engine.frame(t);requestAnimationFrame(loop)}
 $("rp").onclick=function(){t=0;pl=true;$("pp").textContent="❚❚ Pausar"};$("pp").onclick=function(){pl=!pl;$("pp").textContent=pl?"❚❚ Pausar":"▶ Tocar"};requestAnimationFrame(loop)};

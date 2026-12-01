/* KIT DE CENÁRIOS (em cm, chão em y=0, UMA régua para tudo) + INSERTOS/INFOGRÁFICOS (em px da tela).
   Tamanhos reais (pessoa 176): porta 90x210 · pé-direito 260 · degrau 18x28 · corrimão 90 · mesa 75 · sofá 85 · janela: peitoril 100, altura 120.
   Uso: var s=setSala(L,Object.assign(enquadrar("aberto",400),{hora:"noite"}));  s.ch recebe os personagens (mesma régua).
   Todos os sets usam as cores do TEMA (TM.c.*), então o mesmo cenário fica escuro no terror e claro em finanças. */
function W(g,x,y,PX){return G(g,"translate("+x+" "+y+") scale("+PX+")")}
/* ENQUADRAMENTO pela régua: "geral" (15% da tela) · "aberto" (30%) · "medio" (cintura pra cima) · "close" (rosto).
   xFoco = x em cm de quem está em foco; xTela = onde ele fica na tela (padrão: centro; use VW*.38 ou VW*.62 para regra dos terços). */
var QUADROS={geral:{alt:.15,chao:.87},aberto:{alt:.34,chao:.86},medio:{alt:.62,topo:.17},close:{alt:1.3,topo:.2},detalhe:{alt:2.2,topo:.05}};
function enquadrar(tipo,xFoco,xTela,sentado){var q=QUADROS[tipo]||QUADROS.aberto,Hb=VERTICAL?VH*.5:VH,yb=VERTICAL?VH*.16:0;   /* no vertical a ação fica numa faixa 16:9 no meio; a legenda fica abaixo do chão */
 var PX=q.alt*Hb/176,ch=yb+(q.topo!==undefined?q.topo*Hb+176*PX-(sentado?45*PX:0):q.chao*Hb);
 return{ox:Math.round((xTela===undefined?VW/2:xTela)-(xFoco||0)*PX),chao:Math.round(ch),PX:+PX.toFixed(3)}}
function mundo(L,o){o.ox=o.ox===undefined?0:o.ox;o.chao=o.chao===undefined?Math.round(VH*.87):o.chao;o.PX=o.PX||1.2;
 return{o:o,bg:W(L.bg,o.ox,o.chao,o.PX),m:W(L.mid,o.ox,o.chao,o.PX),ch:W(L.ch,o.ox,o.chao,o.PX),fx:W(L.fx,o.ox,o.chao,o.PX),fg:W(L.fgl,o.ox,o.chao,o.PX)}}
function ceuDe(h){return h==="noite"||h==="madrugada"?TM.c.ceuNoite:h==="tarde"?TM.c.ceuTarde:TM.c.ceuDia}
function ceu(g,y0,h,c){E("rect",{x:-8000,y:y0,width:20000,height:h,fill:VG(c[0],c[1])},g)}
function skyline(g,y,n,cor,luzes,seed,hmax){seed=seed||1;hmax=hmax||900;for(var i=0;i<n;i++){var w=120+rnd(i*3+seed)*180,h=300+rnd(i*7+seed)*hmax,x=-1500+i*260;Rr(g,x,y-h,w,h,cor);
 if(luzes)for(var j=0;j<6;j++)if(rnd(i*11+j+seed)>.62)Rr(g,x+20+rnd(j+i)*(w-50),y-h+40+j*120,14,18,TM.c.janelaLuz,{opacity:.75})}}
function lua(g,x,y,r){brilho(g,x,y,r*4,"#dfe8ff",.35);E("circle",{cx:x,cy:y,r:r,fill:"#eef2f6"},g);E("circle",{cx:x+r*.35,cy:y-r*.2,r:r*.85,fill:"#000",opacity:.08},g)}
/* ---------- peças ---------- */
var _jn=0;
function janela(g,x,y,w,h,hora,o){o=o||{};var j=G(g,"translate("+x+" "+y+")"),c=ceuDe(hora),id="jn"+(_jn++);
 Rr(j,-7,-7,w+14,h+14,o.moldura||TM.c.rodape);E("rect",{width:w,height:h,fill:VG(c[0],c[1])},j);
 var cl=E("clipPath",{id:id},gd);Rr(cl,0,0,w,h,"#000");var k=G(j,"");k.setAttribute("clip-path","url(#"+id+")");
 if(hora==="noite"&&o.lua!==false)lua(k,w*.75,h*.3,Math.min(w,h)*.09);
 for(var i=0;i<8;i++){var bw=20+rnd(i+x)*30,bh=30+rnd(i*5+y)*h*.6;Rr(k,i*w/7-10,h-bh,bw,bh,hora==="noite"?TM.c.predio:TM.c.predioLonge,{opacity:.95});
  if(hora==="noite"&&rnd(i*3+x)>.5)Rr(k,i*w/7-4,h-bh+8,4,5,TM.c.janelaLuz,{opacity:.8})}
 Rr(j,w/2-2,0,4,h,o.moldura||TM.c.rodape);Rr(j,-14,h+7,w+28,8,o.moldura||TM.c.rodape);return j}
function porta(g,x,o){o=o||{};var gr=G(g,"");Rr(gr,x-6,-216,102,216,o.batente||TM.c.porta2);Rr(gr,x,-210,90,210,"#07080a");
 var fo=G(gr,"");Rr(fo,x,-210,90,210,o.cor||TM.c.porta);Rr(fo,x,-210,8,210,o.cor2||TM.c.porta2,{opacity:.6});E("circle",{cx:x+78,cy:-100,r:3.5,fill:TM.c.metal},fo);
 if(o.num!==undefined){Rr(fo,x+33,-185,24,14,TM.c.metal,{rx:2});txt(fo,x+45,-174,""+o.num,11,"#1a1d22")}
 return{g:gr,folha:fo,x:x,abrir:function(k){R(fo,"translate("+x+" 0) scale("+(1-.82*clamp(k,0,1))+" 1) translate("+(-x)+" 0)")}}}
function lampada(g,fx,x,y,cor,op){Rr(g,x-20,y,40,6,TM.c.metal);return brilho(fx,x,y+6,120,cor||"#fff2d0",op||.3)}
function quadroParede(g,x,y,w,h,cor){Rr(g,x-4,y-4,w+8,h+8,TM.c.madeira2);E("rect",{x:x,y:y,width:w,height:h,fill:VG(cor||TM.acento,TM.c.parede2)},g)}
function planta(g,x,esc){esc=esc||1;var p=G(g,"translate("+x+" 0) scale("+esc+")");Rr(p,-15,-34,30,34,TM.c.madeira,{rx:3});
 [[-8,-60],[6,-72],[16,-55],[0,-82],[-14,-50]].forEach(function(f){E("ellipse",{cx:f[0],cy:f[1],rx:9,ry:20,fill:TM.c.folha,transform:"rotate("+f[0]*2+" "+f[0]+" "+f[1]+")"},p)});return p}
function sofa(g,x,w,cor){var c=cor||TM.c.tecido,c2=TM.c.tecido2;Rr(g,x,-85,w,50,c2,{rx:10});Rr(g,x,-45,w,30,c,{rx:6});Rr(g,x-12,-62,22,50,c2,{rx:8});Rr(g,x+w-10,-62,22,50,c2,{rx:8});Rr(g,x+6,-15,6,15,TM.c.madeira2);Rr(g,x+w-12,-15,6,15,TM.c.madeira2)}
function mesa(g,x,w,h){h=h||75;Rr(g,x,-h,w,6,TM.c.madeira);Rr(g,x+8,-h+6,6,h-6,TM.c.madeira2);Rr(g,x+w-14,-h+6,6,h-6,TM.c.madeira2)}
function cadeira(g,x,dir){dir=dir||1;Rr(g,x-20,-48,40,6,TM.c.detalhe);Rr(g,x-2,-42,4,30,TM.c.detalhe);Rr(g,x-18,-12,36,4,TM.c.detalhe);Rr(g,x-dir*20-3,-100,6,56,TM.c.detalhe,{rx:3})}
function monitor(g,x,y,w,h){w=w||56;h=h||34;var m=G(g,"translate("+x+" "+y+")");Rr(m,-3,-3,w+6,h+6,"#1d2128",{rx:2});var tela=Rr(m,0,0,w,h,"#0e1726");Rr(m,w/2-3,h+3,6,10,"#1d2128");Rr(m,w/2-12,h+12,24,3,"#1d2128");
 var cont=G(m,"");return{g:m,tela:tela,cont:cont,w:w,h:h}}
function estante(g,x,w,h){h=h||200;Rr(g,x,-h,w,h,TM.c.madeira2);var cs=[TM.perigo,TM.acento,TM.info,TM.c.parede,TM.ok,TM.c.tecido];
 for(var p=0;p<4;p++){Rr(g,x+4,-h+8+p*(h/4),w-8,h/4-12,TM.c.escuro,{opacity:.5});for(var q=0,bx=x+8;bx<x+w-14;q++){var bw=8+rnd(p*9+q)*8;Rr(g,bx,-h+14+p*(h/4)+rnd(q+p)*8,bw,h/4-22-rnd(q+p)*8,cs[(p+q)%6],{opacity:.85});bx+=bw+2}}}
function cama(g,x,cor){Rr(g,x,-55,200,30,cor||TM.c.tecido,{rx:6});Rr(g,x,-30,200,8,TM.c.madeira2);Rr(g,x-6,-95,14,95,TM.c.madeira2,{rx:3});Rr(g,x+192,-60,10,60,TM.c.madeira2);Rr(g,x+10,-70,46,18,"#e9e4d8",{rx:8})}
function abajur(g,fx,x,y,cor){Rr(g,x-3,y-30,6,30,TM.c.metal);E("path",{d:"M"+(x-16)+","+(y-30)+"l6,-24h20l6,24z",fill:"#e8d8b0"},g);return brilho(fx,x,y-40,110,cor||"#ffd27a",.45)}
function arvore(g,x,h,cor,cor2,s){s=s||x;cor=cor||TM.c.folha;Rr(g,x-h*.035,-h*.55,h*.07,h*.55,cor2||TM.c.tronco);
 [[0,-.72,.32],[-.16,-.6,.24],[.17,-.62,.25],[0,-.92,.22]].forEach(function(b,i){E("circle",{cx:x+b[0]*h+rnd(s+i)*8,cy:b[1]*h,r:b[2]*h,fill:cor},g)})}
function pinheiro(g,x,h,cor){Rr(g,x-h*.025,-h*.2,h*.05,h*.2,TM.c.tronco);for(var i=0;i<4;i++){var y=-h*.15-i*h*.21,w=h*(.3-i*.06);E("path",{d:"M"+(x-w)+","+y+"L"+x+","+(y-h*.32)+"L"+(x+w)+","+y+"z",fill:cor||TM.c.folha},g)}}
function carro(g,x,cor){var c=G(g,"translate("+x+" 0)");Rr(c,-200,-110,400,90,cor||TM.perigo,{rx:30});Rr(c,-120,-160,220,60,cor||TM.perigo,{rx:24});Rr(c,-100,-150,90,40,"#2b3440");Rr(c,0,-150,80,40,"#2b3440");
 E("circle",{cx:-120,cy:-20,r:34,fill:"#1b1e23"},c);E("circle",{cx:120,cy:-20,r:34,fill:"#1b1e23"},c);return c}
function poste(g,fx,x,h,aceso){h=h||420;Rr(g,x-5,-h,10,h,"#2b2f36");E("path",{d:"M"+x+","+(-h)+"q0,-30 50,-30",fill:"none",stroke:"#2b2f36","stroke-width":8},g);E("ellipse",{cx:x+52,cy:-h-28,rx:16,ry:6,fill:aceso===false?"#555":"#fff3c4"},g);
 if(aceso===false)return null;cone(fx,x+52,-h-24,h+24,140,"#fff0c2",.5);return brilho(fx,x+52,-h-26,90,"#fff3c4",.6)}
/* interior padrão: parede, teto, rodapé, piso de tábuas */
function _interior(w,o,x0,x1){x0=x0||-800;x1=x1||3400;var m=w.m,b=w.bg,co=TM.c.corte||TM.c.escuro;Rr(b,x0,-1600,x1-x0,3200,co);Rr(m,x0,-1600,x1-x0,1310,co);
 Rr(m,x0,-262,x1-x0,262,o.parede||TM.c.parede);Rr(m,x0,-120,x1-x0,120,o.parede2||TM.c.parede2,{opacity:o.lambri?1:0});
 Rr(m,x0,-290,x1-x0,30,TM.c.teto);Rr(m,x0,-12,x1-x0,12,TM.c.rodape);Rr(m,x0,0,x1-x0,30,o.piso||TM.c.piso);for(var i=x0;i<x1;i+=120)Rr(m,i,0,2,30,TM.c.piso2,{opacity:.6});Rr(m,x0,30,x1-x0,900,co)}

/* ---------- SETS (devolvem refs para animar) ---------- */
function setSala(L,o){var w=mundo(L,o),m=w.m,h=o.hora||"dia";_interior(w,o);
 var jn=janela(m,480,-220,200,140,h);quadroParede(m,140,-210,120,80);sofa(m,90,230);mesa(m,380,90,45);planta(m,800);var p=porta(m,1050,o);
 Rr(m,880,-150,6,150,TM.c.metal);E("path",{d:"M868,-150l8,-36h16l8,36z",fill:"#e8d8b0"},m);var luz=brilho(w.fx,884,-160,170,"#ffd9a0",h==="noite"?.5:.2);
 if(o.raio!==false&&h!=="noite")feixe(w.fx,480,-220,680,-220,980,0,"#fff3d0",.1);
 return{ch:w.ch,fx:w.fx,fg:w.fg,porta:p,janela:jn,luz:luz,w:w}}
function setEscritorio(L,o){var w=mundo(L,o),m=w.m,h=o.hora||"dia";_interior(w,o);
 var jn=janela(m,700,-235,380,170,h,{});estante(m,40,170,210);mesa(m,320,220);var mon=monitor(m,385,-118);cadeira(m,470,-1);planta(m,1150,1.2);
 Rr(m,-200,-240,90,60,TM.acento,{rx:4,opacity:.25});var p=porta(m,1300,o);var luz=lampada(m,w.fx,450,-260,"#f2f6ff",.25);
 return{ch:w.ch,fx:w.fx,fg:w.fg,monitor:mon,janela:jn,porta:p,luz:luz,w:w}}
function setQuarto(L,o){var w=mundo(L,o),m=w.m,h=o.hora||"noite";_interior(w,o);
 var jn=janela(m,560,-215,150,130,h);cama(m,140);Rr(m,370,-50,50,50,TM.c.madeira2);var ab=abajur(m,w.fx,395,-50);
 var gr=G(m,"");Rr(gr,860,-230,190,230,TM.c.madeira2);Rr(gr,866,-224,88,218,TM.c.madeira);var fresta=Rr(gr,954,-224,6,218,"#000");Rr(gr,960,-224,84,218,TM.c.madeira);
 var p=porta(m,1180,o);if(h==="noite"&&o.raio!==false)feixe(w.fx,560,-215,710,-215,900,0,"#bcd0ff",.06);
 return{ch:w.ch,fx:w.fx,fg:w.fg,porta:p,janela:jn,abajur:ab,armario:gr,fresta:fresta,w:w}}
function setCorredor(L,o){var w=mundo(L,o),m=w.m,lamps=[],portas=[];_interior(w,o,-800,4200);
 for(var d=0;d<9;d++){var p=porta(m,100+d*330,{num:o.andar!==undefined?o.andar+""+(d+1):undefined});if(o.aberta===d)p.abrir(.8);portas.push(p)}
 for(var l=0;l<10;l++)lamps.push(lampada(m,w.fx,l*330-20,-260,o.corLuz||"#e8f1ff",.28));
 if(o.pisca)ANIM.push(function(t){lamps.forEach(function(b,i){b.setAttribute("opacity",.28*piscaLuz(t+i*.7,[1.1+i*.37,2.6+i*.21]))})});
 return{ch:w.ch,fx:w.fx,fg:w.fg,lamps:lamps,portas:portas,w:w}}
function _degraus(g,x0,y0,n,dir,sobe){var s=sobe?-18:18,p=[x0+","+y0],x=x0,y=y0;
 for(var i=0;i<n;i++){if(sobe){y+=s;p.push(x+","+y);x+=28*dir;p.push(x+","+y)}else{x+=28*dir;p.push(x+","+y);y+=s;p.push(x+","+y)}}
 p.push(x+","+(y+30),x0+","+(y0+30));E("polygon",{points:p.join(" "),fill:TM.c.rodape},g);
 E("line",{x1:x0,y1:y0-90,x2:x,y2:y-90,stroke:TM.c.metal,"stroke-width":3.2,"stroke-linecap":"round"},g);
 for(var k=0;k<=n;k+=3){var px=x0+28*dir*k,py=y0+s*k;E("line",{x1:px,y1:py-90,x2:px,y2:py,stroke:TM.c.metal,"stroke-width":2.2},g)}return{x:x,y:y}}
function setEscada(L,o){var w=mundo(L,o),m=w.m;Rr(w.bg,-800,-1200,4000,2400,TM.c.escuro);Rr(m,-400,-282,2400,282,TM.c.parede);Rr(m,-400,-300,2400,20,TM.c.teto);
 Rr(m,-400,0,2400,22,TM.c.teto);Rr(m,-400,22,2400,400,TM.c.escuro);Rr(m,-400,3,652,420,TM.c.escuro);_degraus(m,250,0,9,-1,false);_degraus(m,915,0,9,1,true);
 var p=porta(m,760,{num:o.num===undefined?"7":o.num});return{ch:w.ch,fx:w.fx,fg:w.fg,porta:p,w:w}}
function setRua(L,o){var w=mundo(L,o),b=w.bg,m=w.m,h=o.hora||"dia";ceu(b,-2600,2600,ceuDe(h));if(h==="noite")lua(b,1500,-1500,60);
 skyline(b,-80,22,h==="noite"?TM.c.predio:TM.c.predioLonge,h==="noite",o.seed||5);
 Rr(m,-1500,-80,6000,80,TM.c.calcada);Rr(m,-1500,0,6000,240,TM.c.rua);for(var i=0;i<24;i++)Rr(m,-1500+i*260,110,120,10,"#c9c5b8",{opacity:.8});Rr(m,-1500,240,6000,600,TM.c.calcada);
 var luzes=[];[-200,700,1600,2500].forEach(function(x){luzes.push(poste(m,w.fx,x,420,h==="noite"||h==="tarde"))});
 if(o.carros!==false)[[300,TM.perigo],[1250,TM.c.metal]].forEach(function(c){carro(m,c[0],c[1]).setAttribute("transform","translate("+c[0]+" 170)")});
 return{ch:w.ch,fx:w.fx,fg:w.fg,postes:luzes,w:w}}
function setFloresta(L,o){var w=mundo(L,o),b=w.bg,m=w.m,h=o.hora||"noite";ceu(b,-3000,3000,ceuDe(h));if(h==="noite")lua(b,1100,-900,55);
 for(var i=0;i<26;i++)pinheiro(b,-1400+i*170+rnd(i)*60,500+rnd(i*3)*400,TM.c.predioLonge);
 Rr(m,-2000,0,7000,900,TM.c.grama);for(i=0;i<14;i++)pinheiro(m,-900+i*260+rnd(i+9)*90,700+rnd(i*5)*300,TM.c.folha);
 for(i=0;i<40;i++)E("ellipse",{cx:-1200+rnd(i)*4000,cy:4+rnd(i+2)*20,rx:10+rnd(i)*20,ry:3,fill:TM.c.tronco,opacity:.6},m);
 [-300,1500].forEach(function(x){Rr(w.fg,x,-1400,70,2000,"#050506")});
 return{ch:w.ch,fx:w.fx,fg:w.fg,w:w}}
function setCasa(L,o){var w=mundo(L,o),b=w.bg,m=w.m,h=o.hora||"dia",ac=o.acesas;ceu(b,-2600,2600,ceuDe(h));if(h==="noite")lua(b,1400,-1100,50);
 skyline(b,-30,14,TM.c.predioLonge,false,o.seed||8,300);Rr(m,-2000,0,7000,900,TM.c.grama);
 var x0=300,cw=900;Rr(m,x0,-560,cw,560,o.parede||TM.c.parede);E("path",{d:"M"+(x0-60)+",-560L"+(x0+cw/2)+",-860L"+(x0+cw+60)+",-560z",fill:TM.c.porta2},m);
 var jn=[];[[x0+90,-460],[x0+cw-250,-460],[x0+90,-230],[x0+cw-250,-230]].forEach(function(p,i){var on=ac===true||ac===i;Rr(m,p[0]-8,p[1]-8,176,136,TM.c.rodape);jn.push(Rr(m,p[0],p[1],160,120,on?TM.c.janelaLuz:h==="noite"?"#0b0f18":TM.c.vidro));if(on)brilho(w.fx,p[0]+80,p[1]+60,160,TM.c.janelaLuz,.4)});
 var p=porta(m,x0+cw/2-45,{});for(var k=-1800;k<5000;k+=60){if(k>x0-100&&k<x0+cw+100)continue;Rr(m,k,-110,12,110,TM.c.calcada)}Rr(m,-1800,-90,6800,8,TM.c.calcada);
 arvore(m,x0-420,620);arvore(m,x0+cw+380,540);return{ch:w.ch,fx:w.fx,fg:w.fg,janelas:jn,porta:p,w:w}}
function setEstudio(L,o){var w=mundo(L,o),b=w.bg,m=w.m;Rr(b,-3000,-3000,8000,3000,o.fundo||TM.c.parede);
 if(o.grade!==false)for(var i=-2000;i<4000;i+=80){Rr(b,i,-2000,2,2000,TM.c.parede2,{opacity:.6})}for(var j=-2000;j<0;j+=80)Rr(b,-2000,j,6000,2,TM.c.parede2,{opacity:.6});
 Rr(m,-3000,0,8000,1000,o.chao||TM.c.parede2);E("ellipse",{cx:o.foco||600,cy:0,rx:500,ry:30,fill:"#000",opacity:.08},m);
 return{ch:w.ch,fx:w.fx,fg:w.fg,w:w}}

/* ---------- INSERTOS E INFOGRÁFICOS (px; usam a tela toda; ~40% dos planos devem ser assim) ---------- */
function _clara(){return TM.vinheta<.3}
function _fundoIns(L,cor){luzPlano(CENA.luz||"dia");Rr(L.bg,-400,-400,VW+800,VH+800,cor||(_clara()?TM.c.parede:TM.c.escuro))}   /* inserto é limpo: sem a luz escura do plano, a menos que CENA.luz peça */
var INS={
 /* relógio digital grande: {hora:"03:12", sub:"DIA 3", pisca:true} */
 relogio:function(L,o){_fundoIns(L,o.fundo);var t=txt(L.mid,VW/2,VH/2+60,o.hora||"03:12",VERTICAL?200:220,o.cor||TM.perigo);var s=o.sub?txt(L.mid,VW/2,VH/2+140,o.sub,40,TM.c.metal,"middle",500):null;
  ANIM.push(function(x){if(o.pisca!==false)t.setAttribute("opacity",(x%1)<.6?1:.3)})},
 /* celular com notificações chegando: {msgs:["...","..."], intervalo:.6} */
 celular:function(L,o){_fundoIns(L,o.fundo);var c=G(L.mid,""),cw=260,chh=500;Rr(c,-cw/2,-chh/2,cw,chh,"#111318",{rx:30});Rr(c,-cw/2+15,-chh/2+25,cw-30,chh-50,"#1e2632",{rx:16});
  var ns=(o.msgs||["Nova mensagem"]).map(function(s){var g=G(c,"");Rr(g,-105,0,210,60,"#e9ecf1",{rx:10});var tt=txt(g,-95,36,s.length>30?s.slice(0,29)+"…":s,13,"#1a1d22","start",600,"Inter,sans-serif",0);return g});
  ANIM.push(function(t){R(c,"translate("+VW/2+" "+VH/2+")");ns.forEach(function(g,i){var k=easeBack((t-.2-i*(o.intervalo||.6))/.35);R(g,"translate(0 "+(-200+i*70)+") scale("+clamp(k,0,1.1)+")");g.setAttribute("opacity",clamp(k,0,1))})})},
 /* gráfico de linha que se desenha: {pontos:[10,12,9,20,35], cor, rotulo:"PATRIMÔNIO", valor:"R$ 35 mil", dur:2} */
 grafico:function(L,o){_fundoIns(L,o.fundo||(_clara()?"#ffffff":TM.c.escuro));var pts=o.pontos||[10,14,12,22,30,45],mx=Math.max.apply(null,pts),mn=Math.min(0,Math.min.apply(null,pts));
  var x0=VW*.14,x1=VW*.86,y0=VH*.78,y1=VH*.24,cor=o.cor||(pts[pts.length-1]>=pts[0]?TM.ok:TM.perigo),g=L.mid,lin=_clara()?"#e2e8f0":"#2a3140";
  for(var i=0;i<=4;i++)Rr(g,x0,lerp(y0,y1,i/4),x1-x0,2,lin);
  var P=pts.map(function(v,i){return[lerp(x0,x1,i/(pts.length-1)),lerp(y0,y1,(v-mn)/(mx-mn||1))]});
  var d="M"+P.map(function(p){return p[0].toFixed(1)+","+p[1].toFixed(1)}).join("L");var area=E("path",{d:d+"L"+x1+","+y0+"L"+x0+","+y0+"Z",fill:cor,opacity:.12},g);
  var ln=E("path",{d:d,fill:"none",stroke:cor,"stroke-width":8,"stroke-linecap":"round","stroke-linejoin":"round"},g);var len=ln.getTotalLength();ln.setAttribute("stroke-dasharray",len);
  var dot=E("circle",{r:14,fill:cor},g);var halo=E("circle",{r:28,fill:cor,opacity:.25},g);
  if(o.rotulo)txt(g,x0,y1-50,o.rotulo,30,_clara()?"#475569":"#a9b0bb","start",600);var val=o.valor?txt(g,x1,y1-50,o.valor,64,cor,"end",800):null;
  ANIM.push(function(t){var k=ease(t/(o.dur||2));ln.setAttribute("stroke-dashoffset",len*(1-k));area.setAttribute("opacity",.12*k);var p=ln.getPointAtLength(len*k);dot.setAttribute("cx",p.x);dot.setAttribute("cy",p.y);halo.setAttribute("cx",p.x);halo.setAttribute("cy",p.y);halo.setAttribute("r",22+8*Math.sin(t*6));
   if(val){val.setAttribute("opacity",k01(t,(o.dur||2)*.8,(o.dur||2)+.3));}})},
 /* barras que crescem: {itens:[["2023",20],["2024",45]], cor, sufixo:"%"} */
 barras:function(L,o){_fundoIns(L,o.fundo||(_clara()?"#ffffff":TM.c.escuro));var it=o.itens||[["A",30],["B",60],["C",90]],mx=Math.max.apply(null,it.map(function(i){return i[1]})),n=it.length;
  var x0=VW*.15,x1=VW*.85,y0=VH*.8,hm=VH*.5,bw=(x1-x0)/n*.6,g=L.mid,bs=[];
  it.forEach(function(v,i){var x=x0+(x1-x0)*(i+.5)/n-bw/2,b=Rr(g,x,y0,bw,0,i===n-1?(o.cor||TM.acento):(_clara()?"#cbd5e1":"#3a4150"),{rx:8});txt(g,x+bw/2,y0+44,v[0],30,_clara()?"#334155":"#c9d1dc","middle",600);
   var tv=txt(g,x+bw/2,y0-12,"",34,TM.texto,"middle",800);bs.push([b,tv,v[1],x])});
  ANIM.push(function(t){bs.forEach(function(q,i){var k=easeOut((t-.2-i*.25)/.8),h=hm*q[2]/mx*k;q[0].setAttribute("y",y0-h);q[0].setAttribute("height",h);q[1].setAttribute("y",y0-h-14);q[1].textContent=k>0?Math.round(q[2]*k)+(o.sufixo||""):""})})},
 /* contador: {de:0, ate:1000000, prefixo:"R$ ", sufixo:"", rotulo:"EM 10 ANOS", dur:2} */
 numero:function(L,o){_fundoIns(L,o.fundo);var cor=o.cor||TM.acento,n=txt(L.mid,VW/2,VH/2+50,"",VERTICAL?120:150,cor,"middle",800);if(o.rotulo)txt(L.mid,VW/2,VH/2-90,o.rotulo,40,_clara()?"#475569":"#a9b0bb","middle",600,null,4);
  ANIM.push(function(t){var k=easeOut(t/(o.dur||2)),v=lerp(o.de||0,o.ate===undefined?100:o.ate,k);n.textContent=(o.prefixo||"")+Math.round(v).toLocaleString("pt-BR")+(o.sufixo||"");R(n,"translate("+VW/2+" "+(VH/2+50)+") scale("+(1+.06*bp(t,o.dur||2,.1,.15))+") translate("+(-VW/2)+" "+(-VH/2-50)+")")})},
 /* cartela de regra/aviso: {tag:"REGRA 3", frase:"NUNCA ABRA A PORTA", destaque:"PORTA"} */
 cartela:function(L,o){_fundoIns(L,o.fundo);var g=G(L.mid,"");var tg=G(g,"");var tw=(o.tag||"REGRA 1").length*20+40;Rr(tg,VW/2-tw/2,VH/2-120,tw,52,TM.perigo,{rx:6});txt(tg,VW/2,VH/2-82,o.tag||"REGRA 1",32,"#fff");
  var ft=txt(g,VW/2,VH/2+20,"",VERTICAL?60:72,TM.texto,"middle",800,null,2);(o.frase||"").split(" ").forEach(function(p,i,a){var s=E("tspan",{fill:p===o.destaque?TM.perigo:TM.texto},ft);s.textContent=p+(i<a.length-1?" ":"")});
  ANIM.push(function(t){var k=easeBack(t/.35);R(tg,"translate("+VW/2+" "+(VH/2-94)+") scale("+clamp(k,0,1.2)+") translate("+(-VW/2)+" "+(-VH/2+94)+")");ft.setAttribute("opacity",k01(t,.25,.6))})},
 /* título grande: {texto:"CAPÍTULO 2", sub:"A primeira noite"} */
 titulo:function(L,o){_fundoIns(L,o.fundo);var t=txt(L.mid,VW/2,VH/2+20,o.texto||"",VERTICAL?72:96,TM.texto,"middle",800,null,4);var lin=Rr(L.mid,VW/2,VH/2+48,0,6,TM.acento,{rx:3});var s=o.sub?txt(L.mid,VW/2,VH/2+100,o.sub,34,TM.c.metal,"middle",500):null;
  ANIM.push(function(x){var k=ease(x/.6);t.setAttribute("opacity",k);lin.setAttribute("x",VW/2-200*k);lin.setAttribute("width",400*k);if(s)s.setAttribute("opacity",k01(x,.4,.9))})},
 /* checklist: {itens:["Reserva de emergência","Sem dívidas"], passo:.7, titulo:"ANTES DE INVESTIR"} */
 lista:function(L,o){_fundoIns(L,o.fundo||(_clara()?"#ffffff":TM.c.escuro));var it=o.itens||["Item 1","Item 2"],x=VW*.2,y=VH*.3,dy=Math.min(90,VH*.5/it.length),g=L.mid;if(o.titulo)txt(g,VW/2,y-50,o.titulo,40,TM.acento,"middle",800,null,3);
  var rs=it.map(function(s,i){var r=G(g,"");Rr(r,x,y+i*dy,44,44,"none",{stroke:TM.acento,"stroke-width":4,rx:8});var ck=E("path",{d:"M"+(x+10)+","+(y+i*dy+22)+"l10,10l16,-20",fill:"none",stroke:TM.ok,"stroke-width":6,"stroke-linecap":"round"},r);txt(r,x+70,y+i*dy+34,s,34,_clara()?"#0f172a":TM.texto,"start",600);return[r,ck]});
  ANIM.push(function(t){rs.forEach(function(q,i){var k=ease((t-.2-i*(o.passo||.7))/.3);q[0].setAttribute("opacity",k);q[1].setAttribute("opacity",k01(t,.45+i*(o.passo||.7),.6+i*(o.passo||.7)))})})},
 /* A contra B: {a:"POUPANÇA", b:"TESOURO", va:"6%", vb:"11%", vence:"b"} */
 comparar:function(L,o){_fundoIns(L,o.fundo||(_clara()?"#ffffff":TM.c.escuro));var g=L.mid,lados=[["a",VW*.28],["b",VW*.72]];Rr(g,VW/2-2,VH*.2,4,VH*.6,_clara()?"#e2e8f0":"#2a3140");
  var ps=lados.map(function(l,i){var gg=G(g,""),win=o.vence===l[0];txt(gg,l[1],VH*.36,o[l[0]]||l[0].toUpperCase(),42,_clara()?"#334155":"#c9d1dc","middle",700,null,3);txt(gg,l[1],VH*.6,o["v"+l[0]]||"",VERTICAL?90:120,win?TM.ok:(_clara()?"#94a3b8":"#6b7280"),"middle",800);return gg});
  ANIM.push(function(t){ps.forEach(function(p,i){p.setAttribute("opacity",k01(t,.1+i*.4,.45+i*.4))})})},
 /* mapa com rota: {pontos:[[x,y],...] em 0..1, nomes:["CASA","CIDADE"], dur:2} */
 mapa:function(L,o){_fundoIns(L,o.fundo||(_clara()?"#e8eef3":"#0f1724"));var g=L.mid,lin=_clara()?"#cdd8e2":"#1f2a3a";for(var i=0;i<14;i++){Rr(g,0,i*VH/13,VW,2,lin);Rr(g,i*VW/13,0,2,VH,lin)}
  var P=(o.pontos||[[.2,.7],[.45,.5],[.7,.35],[.82,.6]]).map(function(p){return[p[0]*VW,p[1]*VH]});var rota=E("path",{d:"M"+P.map(function(p){return p.join(",")}).join("L"),fill:"none",stroke:TM.acento,"stroke-width":6,"stroke-dasharray":"16 12"},g);
  var cob=E("path",{d:"M"+P.map(function(p){return p.join(",")}).join("L"),fill:"none",stroke:o.fundo||(_clara()?"#e8eef3":"#0f1724"),"stroke-width":10},g);var len=cob.getTotalLength();cob.setAttribute("stroke-dasharray",len+" "+len);
  P.forEach(function(p,i){E("circle",{cx:p[0],cy:p[1],r:12,fill:i===P.length-1?TM.perigo:TM.acento},g);if(o.nomes&&o.nomes[i])txt(g,p[0],p[1]-24,o.nomes[i],26,_clara()?"#0f172a":TM.texto,"middle",700)});
  ANIM.push(function(t){cob.setAttribute("stroke-dashoffset",-len*ease(t/(o.dur||2)))})},
 /* olhos no escuro (terror): {pares:3} */
 olhos:function(L,o){_fundoIns(L,"#020203");var ps=[];for(var i=0;i<(o.pares||3);i++){var g=G(L.mid,"translate("+(VW*(.2+.6*rnd(i+3)))+" "+(VH*(.3+.4*rnd(i+8)))+") scale("+(.6+rnd(i)*.8)+")");
  brilho(g,0,0,50,o.cor||"#cfe9b0",.3);[-1,1].forEach(function(k){E("ellipse",{cx:k*14,cy:0,rx:7,ry:5,fill:o.cor||"#f4f1e6"},g)});ps.push(g)}
  ANIM.push(function(t){ps.forEach(function(g,i){var on=t>(o.t0||.3)+i*.5;g.setAttribute("opacity",on&&!piscar(t,i*2.1)?1:0)})})},
 /* moedas/dinheiro caindo sobre fundo: {n:40} */
 moedas:function(L,o){_fundoIns(L,o.fundo);particulas(L.mid,o.n||40,TM.acento==="#16a34a"?"#ffd23f":TM.acento,"moeda");if(o.texto)txt(L.fx,VW/2,VH/2,o.texto,90,TM.texto,"middle",800)}};

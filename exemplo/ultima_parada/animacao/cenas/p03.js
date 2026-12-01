/* p03 · inserto: painel tremendo em marcha lenta; ponteiro do conta-giros vibrando; chaveiro balançando no contato */
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.push(.5)};var pt,ch,pn;
function montar(L){insFundo(L,"#07090d");var g0=G(L.mid,"translate("+VW*.5+" "+VH*.4+") scale(1.25) translate("+(-VW*.5)+" "+(-VH*.4)+")"),g=G(g0,"");pn=g;Rr(g,-40,VH*.18,VW+80,VH*.5,VG("#1e222b","#121419"),{rx:30});
 var cx=VW*.42,cy=VH*.36;E("circle",{cx:cx,cy:cy,r:170,fill:"#0b0d12",stroke:"#3a3e48","stroke-width":8},g);
 for(var i=0;i<=8;i++){var a=(-220+i*32.5)*Math.PI/180;E("line",{x1:cx+Math.cos(a)*140,y1:cy+Math.sin(a)*140,x2:cx+Math.cos(a)*160,y2:cy+Math.sin(a)*160,stroke:i>6?"#ff4d57":"#dfe6f0","stroke-width":5},g);
  txt(g,cx+Math.cos(a)*112,cy+Math.sin(a)*112+9,String(i),26,"#dfe6f0","middle",700)}
 txt(g,cx,cy+80,"RPM x1000",18,"#8a96aa","middle",700);brilho(L.fx,cx,cy,200,AMBAR,.18);
 pt=E("rect",{x:-4,y:-150,width:8,height:160,rx:4,fill:"#ff8a2a"},G(g,"translate("+cx+" "+cy+")"));E("circle",{cx:cx,cy:cy,r:16,fill:"#2a2e36"},g);
 var ig=G(g,"translate("+VW*.82+" "+VH*.5+")");E("circle",{r:40,fill:"#2a2e36",stroke:"#4a4f5c","stroke-width":5},ig);Rr(ig,-6,-30,12,40,"#b8bcc4",{rx:3});
 ch=G(ig,"translate(0 10)");E("path",{d:"M0,0v60",stroke:"#9aa0aa","stroke-width":3},ch);E("circle",{cy:70,r:12,fill:"none",stroke:"#9aa0aa","stroke-width":4},ch);
 Rr(ch,-18,80,36,50,"#2f5fa8",{rx:8});txt(ch,0,112,"★",22,"#FFD23F","middle",700);
 Rr(L.fx,0,0,VW,VH,PISCA,{opacity:0,id:"pk3",style:"mix-blend-mode:screen"})}
function quadro(t){R(pt.parentNode,"translate("+VW*.42+" "+VH*.38+") rotate("+(-155+Math.sin(t*38)*2.2+Math.sin(t*9)*1.2)+")");
 R(ch,"translate(0 10) rotate("+Math.sin(t*6)*9+")");R(pn,"translate("+tremer(t,1.2)+" "+tremer(t+3,1.2)+")");$("pk3").setAttribute("opacity",pisca(t)*.07)}

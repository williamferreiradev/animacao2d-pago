/* p08 · inserto: rádio AM no painel — ponteiro tremendo na faixa, chiado em ondas na tela */
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.push(.4),hud:hudUP("03:10")};var pt,ondas=[];
function montar(L){insFundo(L,"#07090d");var g=L.mid,y=VH*.34;Rr(g,-40,y-200,VW+80,420,VG("#23272f","#14161b"),{rx:24});
 Rr(g,VW*.08,y-120,VW*.84,240,"#0b0f0b",{rx:16,stroke:"#3a3e48","stroke-width":6});brilho(L.fx,VW/2,y,300,"#7aff9a",.14);
 ["53","60","70","80","90","100","120","140","160"].forEach(function(n,i){var x=VW*.14+i*VW*.09;Rr(g,x,y-95,3,22,"#9fe8b0");txt(g,x+1,y-52,n,20,"#9fe8b0","middle",700)});
 txt(g,VW*.86,y-100,"AM",22,"#9fe8b0","end",800);pt=Rr(g,0,y-110,5,120,"#ff4d57");
 for(var i=0;i<3;i++)ondas.push(E("path",{fill:"none",stroke:"#7aff9a","stroke-width":3,opacity:.75-i*.2},g));
 [VW*.2,VW*.8].forEach(function(x){E("circle",{cx:x,cy:y+160,r:42,fill:"#2a2e36",stroke:"#4a4f5c","stroke-width":5},g)})}
function quadro(t){pt.setAttribute("x",VW*.46+Math.sin(t*31)*4+Math.sin(t*7)*6);var y=VH*.34+50;
 ondas.forEach(function(o,i){var d="M"+VW*.12+","+y;for(var x=0;x<=60;x++){var X=VW*.12+x*VW*.76/60,a=(rnd(Math.floor(t*14)+x*3+i*91)-.5)*(30+i*12)*(.6+.4*Math.sin(t*3+x*.3));d+="L"+X+","+(y+a)}o.setAttribute("d",d)})}

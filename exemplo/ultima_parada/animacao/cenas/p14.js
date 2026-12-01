/* p14 · inserto POV pelo para-brisa: cone do farol na neblina; uma silhueta lá na frente */
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.push(.5),hud:hudUP("03:11")};
var sil;
function montar(L){insFundo(L,"#05070c");var g=L.mid;
 Rr(g,0,0,VW,VH,VG("#070a12","#1b2030"));
 E("polygon",{points:(VW*.5)+","+(VH*.62)+" "+(-VW*.3)+","+(VH*1.1)+" "+(VW*1.3)+","+(VH*1.1),fill:"#ffe6a0",opacity:.22,filter:"url(#bl)"},g);
 E("ellipse",{cx:VW*.5,cy:VH*.55,rx:VW*.55,ry:VH*.12,fill:"#ffe6a0",opacity:.16,filter:"url(#bl)"},g);
 Rr(g,0,VH*.63,VW,VH*.4,"#14161b");Rr(g,VW*.47,VH*.66,VW*.06,8,"#d9d2b0",{opacity:.5});
 sil=infectado(TONHO,"costas");sil.r.setAttribute("opacity",.85);var w=W(g,VW*.5,VH*.6,.55);w.appendChild(sil.r);
 neblinaUP(L,VH*.5,.25);
 Rr(L.tela,0,0,VW,VH*.1,"#0b0d12");Rr(L.tela,0,VH*.74,VW,VH*.26,"#0b0d12");E("path",{d:"M0,"+VH*.1+"q"+VW/2+",-40 "+VW+",0",fill:"#0b0d12"},L.tela);
 Rr(L.tela,VW*.08,VH*.70,VW*.84,10,"#1a1d24",{rx:5});E("path",{d:"M"+VW*.1+","+VH*.12+"l"+VW*.35+","+VH*.55,stroke:"#2a2e36","stroke-width":5},L.tela)}
function quadro(t){var p=viva({to:6,hd:10,a:[3,-3],e:[-6,-6],h:[2,-2],k:[2,2]},t,1);p.to+=Math.sin(t*1.3)*4;pose(sil,p,{});colocar(sil,0,0,1)}

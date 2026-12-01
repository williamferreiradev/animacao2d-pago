/* p05 · inserto: relógio digital do painel 03:10 com os dois pontos piscando; o HUD entra */
var CENA={dur:DUR,luz:"noite",legenda:LEG,cam:CAM.push(.4),hud:hudUP("03:10")};var dp;
function montar(L){insFundo(L,"#07090d");var g=L.mid;Rr(g,-40,VH*.2,VW+80,VH*.42,VG("#1e222b","#121419"),{rx:24});
 Rr(g,VW*.12,VH*.3,VW*.76,VH*.18,"#0a0303",{rx:14,stroke:"#2a2e36","stroke-width":6});brilho(L.fx,VW/2,VH*.39,260,"#ff3a2a",.22);
 txt(g,VW*.32,VH*.43,"03",150,"#ff4a32","middle",700,"monospace",0);txt(g,VW*.68,VH*.43,"10",150,"#ff4a32","middle",700,"monospace",0);
 dp=txt(g,VW*.5,VH*.425,":",150,"#ff4a32","middle",700,"monospace",0)}
function quadro(t){dp.setAttribute("opacity",(t%1)<.5?1:.15)}

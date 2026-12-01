/* p22 · detalhe: o sapato preto do Tonho arrastando no cascalho, bem devagar */
var s,T,Q={ox:0,chao:Math.round(VH*.47),PX:10};Q.ox=Math.round(VW*.5-1800*Q.PX);
var V=12;var CENA={dur:DUR,luz:"noite",legenda:LEG,hud:hudUP("03:11"),cam:function(t){return{z:1.02,x:V*t*Q.PX,y:0}}};
function montar(L){s=setEstrada(L,Object.assign({},Q,{semBus:true,placaX:-900}));brilho(s.fx,1700,-20,90,FAROL,.4);
 for(var i=0;i<120;i++)E("ellipse",{cx:1700+i*2.2+rnd(i)*3,cy:-1+rnd(i+4)*3,rx:.5+rnd(i+1)*.9,ry:.4+rnd(i+2)*.5,fill:i%3?"#4a4d55":"#6a6e76"},s.m);
 T=semRosto(infectado(TONHO,"dir"));s.ch.appendChild(T.r);acab(T,"e",FAROL,.6)}
function quadro(t){var x=1790+V*t,p=arrastar((x-1790)/PASSADA_ARRASTA+.2);pose(T,p,{});colocar(T,x,0,1)}

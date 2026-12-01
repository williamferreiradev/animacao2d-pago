/* p12 · aberto: o Will levanta da poltrona 7 em fases (mão no encosto da frente, empurra, de pé) e anda pelo corredor até a frente; câmera acompanha */
var Q=quadroUP("aberto",1060,VW*.42,10),s,Wl,X0=fila(3)-12;
var CENA={dur:DUR,luz:"noite",legenda:LEG,hud:hudUP("03:10"),cam:function(t){var x=t<.9?X0:lerp(X0,1215,k01(t,.9,2.7));return{z:1.04,x:(x-1060)*Q.PX*.8,y:0}}};
function montar(L){s=setOnibus(L,Object.assign({},Q,{ex:["WILL"],x0:600,x1:1560}));Wl=gente(WILL_UP,"dir");s.ch.appendChild(Wl.r);acab(Wl,"d",AMBAR,1.1)}
function quadro(t){var k=k01(t,.1,.85),x,y,p;
 if(t<.9){x=lerp(X0,X0+28,k);y=lerp(41,0,k);p=mix(POSE.sentado,parado(t,1),k);p.to=lerp(0,14,bp(t,.15,.4,.2));p=braco(Wl,p,1,30,-60,1-k01(t,.6,.9))}
 else{var c=caminho(t,.9,2.7,X0+28,1215,1);x=c.x;y=0;p=c.p;if(!c.anda)p=parado(t,1);p=braco(Wl,p,-1,18,-70,.6*(1-k01(t,2.5,2.7)))}
 pose(Wl,p,{blink:piscar(t,1)});colocar(Wl,x,y,1)}

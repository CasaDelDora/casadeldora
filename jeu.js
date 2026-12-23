/* Le jeu de course : trois voies, on glisse pour éviter les obstacles et ramasser les pièces.
   creeJeu(options) renvoie { ouvre, ferme, ouvert }.
   options : son(nom), vibre(type), fin(pieces) -> texte du résultat, ouvre(), ferme(),
   photos : affiches le long de la piste, mur : image du ciel */
function creeJeu(options){
  const $=id=>document.getElementById(id),boite=$("jeu"),toile=$("jeuToile"),c=toile.getContext("2d");
  const ROSE="#f0388a",ROSEF="#b30f58",PRUNE="#3d0a27",JAUNE="#ffd02e",CREME="#fff8e6",OR="#ffb800";
  const P=5; /* force de la perspective */
  let W,H,cx,hor,base,voie,etat="accueil",anime=0,avant=0;
  const calme=matchMedia("(prefers-reduced-motion:reduce)").matches;
  let t,v,dist,pieces,objets,prochain,decor,prochainDecor,j,secousse,eclats=[],aimant=0,suite=0,bulle=null;
  let affiches=[],mur=null;
  function charge(){ /* une seule fois, à la première ouverture ; les affiches sont réduites pour rester fluides */
    if(mur)return;
    mur=new Image();mur.src=options.mur||"";
    (options.photos||[]).forEach(s=>{const i=new Image();i.onload=()=>{const k=document.createElement("canvas");k.width=k.height=320;k.getContext("2d").drawImage(i,0,0,320,320);affiches.push(k)};i.src=s});
  }
  function jette(x,y,n,force=1){if(calme)return;for(let i=0;i<n&&eclats.length<140;i++){const a=Math.random()*6.28,d=(50+Math.random()*240)*force;eclats.push({x,y,vx:Math.cos(a)*d,vy:Math.sin(a)*d-90,r:2+Math.random()*6*force,k:[JAUNE,ROSE,"#fff","#ff8a00"][i%4],vie:1})}}
  const dis=(texte,vie=1.1)=>{bulle={texte,vie}};

  function taille(){
    const d=Math.min(2,devicePixelRatio||1);W=boite.clientWidth;H=boite.clientHeight;
    toile.width=W*d;toile.height=H*d;c.setTransform(d,0,0,d,0,0);
    cx=W/2;hor=H*.3;base=H*.8;voie=Math.min(W*.29,H*.17);
  }
  const ech=z=>P/(P+z);
  const px=(x,z)=>cx+x*voie*ech(z),py=(y,z)=>hor+(base-hor)*ech(z)-y*voie*ech(z);

  function neuf(){
    t=0;v=12.5;dist=0;pieces=0;objets=[];prochain=22;decor=[];prochainDecor=0;secousse=0;eclats=[];aimant=0;suite=0;bulle=null;
    j={voie:0,x:0,y:0,vy:0,glisse:0,attente:0};
    for(let z=2;z<60;z+=5)ajouteDecor(z);
  }
  function ajouteDecor(z){for(const s of[-1,1])decor.push({z,x:s*(2.5+Math.random()*.7),h:1.5+Math.random()*1.6,k:Math.floor(Math.random()*60)})}

  /* Une rangée laisse toujours au moins une voie franchissable */
  function rangee(z){
    const voies=[-1,0,1].sort(()=>Math.random()-.5),libre=voies[0],dur=Math.min(1,t/30);
    const doux=Math.random()<.25+.4*dur?(Math.random()<.5?"haie":"portique"):"";
    if(doux)objets.push({type:doux,x:libre,z,l:.25});
    let n=0;
    for(const x of voies.slice(1))if(Math.random()<.5+.35*dur){n++;objets.push({type:Math.random()<.62?"bloc":Math.random()<.5?"haie":"portique",x,z,l:.25})}
    for(const o of objets)if(o.type==="bloc"&&o.z===z)o.l=2.4;
    if(!n&&!doux)objets.push({type:"bloc",x:voies[1],z,l:2.4});
    if(t>8&&aimant<=0&&Math.random()<.07){objets.push({type:"aimant",x:libre,z:z+1.5,y:doux==="haie"?1.3:.5});return}
    if(Math.random()<.5)for(let i=-1;i<=2;i++)objets.push({type:"piece",x:libre,z:z+i*1.15,y:doux==="haie"?.45+1.05*(1-(i/2)**2*.8):.35});
  }

  function va(d){
    if(etat!=="joue")return;
    if(d==="g"&&j.voie>-1||d==="d"&&j.voie<1){j.voie+=d==="g"?-1:1;options.son("onglet")}
    if(d==="h"&&j.y===0){j.vy=7.4;j.y=.001;j.glisse=0;options.son("ajout")}
    if(d==="b"){if(j.y>0){j.vy=-11;j.attente=1}else j.glisse=.62;options.son("retire")}
  }

  function avance(dt){
    t+=dt;v=Math.min(28,12.5+t*.24);const pas=v*dt;dist+=pas;
    j.x+=(j.voie-j.x)*Math.min(1,dt*15);
    if(j.y>0){j.vy-=23*dt;j.y+=j.vy*dt;if(j.y<=0){j.y=0;if(j.attente){j.glisse=.62;j.attente=0}}}
    j.glisse=Math.max(0,j.glisse-dt);
    for(const o of objets)o.z-=pas;for(const o of decor)o.z-=pas;
    prochain-=pas;prochainDecor-=pas;
    if(prochain<=0){rangee(58);prochain+=Math.max(10,v*(.95-Math.min(.23,t/260)))}
    if(prochainDecor<=0){ajouteDecor(62);prochainDecor+=5}
    aimant=Math.max(0,aimant-dt);
    if(aimant>0)for(const o of objets)if(o.type==="piece"&&o.z<9&&o.z>-.5){o.x+=(j.x-o.x)*Math.min(1,dt*9);o.y+=(j.y+.45-o.y)*Math.min(1,dt*9)}
    for(const o of objets){
      if(Math.abs(o.x-j.x)>.58)continue;
      if(o.type==="aimant"){
        if(!o.pris&&Math.abs(o.z)<.6&&Math.abs(o.y-(j.y+.45))<1){o.pris=true;aimant=7;options.son("ok");options.vibre("medium");dis("AIMANT !",1.4);jette(px(j.x,0),py(j.y+.5,0),30,1.4)}
        continue;
      }
      if(o.type==="piece"){
        if(!o.pris&&Math.abs(o.z)<.5&&Math.abs(o.y-(j.y+.45))<.75){o.pris=true;pieces++;$("jeuPieces").textContent=pieces;options.son("ramasse");jette(px(j.x,0),py(j.y+.5,0),5,.7);if(++suite%10===0)dis(suite+" D'AFFILÉE !")}
      }else if(o.z<.22&&o.z+o.l>-.22){
        if(o.type==="haie"&&j.y>.36||o.type==="portique"&&j.glisse>0&&j.y<.1)continue;
        return perdu();
      }
    }
    if(objets.some(o=>o.type==="piece"&&!o.pris&&o.z<-2&&!o.rate&&(o.rate=true)))suite=0;
    objets=objets.filter(o=>!o.pris&&o.z+(o.l||0)>-3);decor=decor.filter(o=>o.z>-3);
    $("jeuDistance").textContent=Math.floor(dist)+" m";
  }

  /* ---------- Dessin ---------- */
  const poly=(couleur,...p)=>{c.fillStyle=couleur;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()};
  const rond=(x,y,l,h,r,couleur)=>{c.fillStyle=couleur;c.beginPath();c.roundRect(x,y,l,h,Math.max(0,Math.min(r,l/2,h/2)));c.fill()};
  function couronne(x,y,l){
    const h=l*.7;c.fillStyle=OR;c.beginPath();
    [[-.42,.5],[-.5,-.2],[-.24,.1],[0,-.5],[.24,.1],[.5,-.2],[.42,.5]].forEach(([a,b],i)=>i?c.lineTo(x+a*l,y+b*h):c.moveTo(x+a*l,y+b*h));
    c.closePath();c.fill();
  }
  /* Une boîte : dessus, côté visible, puis face avant */
  function boiteDessin(x,l,z,prof,y0,y1,face,dessus,cote){
    const z2=z+prof,a=x-l/2,b=x+l/2;z=Math.max(z,-3);
    poly(dessus,[px(a,z),py(y1,z)],[px(b,z),py(y1,z)],[px(b,z2),py(y1,z2)],[px(a,z2),py(y1,z2)]);
    const s=x<-.2?b:x>.2?a:null;
    if(s!==null)poly(cote,[px(s,z),py(y0,z)],[px(s,z),py(y1,z)],[px(s,z2),py(y1,z2)],[px(s,z2),py(y0,z2)]);
    poly(face,[px(a,z),py(y0,z)],[px(b,z),py(y0,z)],[px(b,z),py(y1,z)],[px(a,z),py(y1,z)]);
  }
  function dessineObjet(o){
    const e=ech(o.z)*voie;
    if(o.type==="piece"){
      const tour=Math.max(.2,Math.abs(Math.cos(t*4+o.z*.3))),x=px(o.x,o.z),y=py(o.y,o.z),r=e*.17;
      c.fillStyle="#d97f00";c.beginPath();c.ellipse(x,y+r*.14,r*tour,r,0,0,7);c.fill();
      c.fillStyle=OR;c.beginPath();c.ellipse(x,y,r*tour,r,0,0,7);c.fill();
      c.fillStyle="#fff0a8";c.beginPath();c.ellipse(x,y,r*.55*tour,r*.55,0,0,7);c.fill();
    }else if(o.type==="aimant"){
      const x=px(o.x,o.z),y=py(o.y+.08*Math.sin(t*5),o.z),r=e*.36,a=c.globalAlpha;
      c.globalAlpha=a*.35;c.fillStyle="#fff27a";c.beginPath();c.arc(x,y,r*(1.25+.15*Math.sin(t*8)),0,7);c.fill();c.globalAlpha=a;
      c.fillStyle="#fff";c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle=ROSE;c.beginPath();c.arc(x,y,r*.84,0,7);c.fill();couronne(x,y,r*1.05);
    }else if(o.type==="bloc"){
      boiteDessin(o.x,.86,o.z,o.l,0,1.15,ROSE,"#ff86b6",ROSEF);
      const x=px(o.x,o.z);rond(x-e*.33,py(1.02,o.z),e*.66,e*.88,e*.08,PRUNE);couronne(x,py(.58,o.z),e*.42);
    }else if(o.type==="haie"){
      boiteDessin(o.x,.86,o.z,o.l,.12,.44,CREME,"#fff",JAUNE);
      for(let i=0;i<3;i++){const a=o.x-.38+i*.28;poly(ROSE,[px(a,o.z),py(.12,o.z)],[px(a+.13,o.z),py(.12,o.z)],[px(a+.23,o.z),py(.44,o.z)],[px(a+.1,o.z),py(.44,o.z)])}
      for(const a of[-.34,.27])poly(PRUNE,[px(o.x+a,o.z),py(0,o.z)],[px(o.x+a+.07,o.z),py(0,o.z)],[px(o.x+a+.07,o.z),py(.12,o.z)],[px(o.x+a,o.z),py(.12,o.z)]);
    }else{
      for(const a of[-.43,.36])poly(PRUNE,[px(o.x+a,o.z),py(0,o.z)],[px(o.x+a+.07,o.z),py(0,o.z)],[px(o.x+a+.07,o.z),py(1.3,o.z)],[px(o.x+a,o.z),py(1.3,o.z)]);
      boiteDessin(o.x,.92,o.z,o.l,.68,1.3,PRUNE,"#7a2a55",ROSEF);
      const x=px(o.x,o.z),y=py(.98,o.z);c.strokeStyle=JAUNE;c.lineWidth=Math.max(1,e*.08);c.lineCap=c.lineJoin="round";
      c.beginPath();c.moveTo(x-e*.17,y-e*.07);c.lineTo(x,y+e*.1);c.lineTo(x+e*.17,y-e*.07);c.stroke();
    }
  }
  /* Le décor : des cartes géantes plantées au bord de la piste */
  function dessineCarte(o){
    const e=ech(o.z)*voie,l=e*o.h*.68,h=e*o.h,x=px(o.x,o.z)+(o.x<0?-l/2:l/2),y=py(0,o.z);
    if(affiches.length&&o.k%4!==3){
      const k=l*1.12,b=k*.06,haut=y-h;
      rond(x-k*.05,haut+k*.9,k*.1,h-k*.9,0,PRUNE);rond(x-k/2-b,haut-b,k+2*b,k+2*b,k*.1,o.k%2?JAUNE:"#fff");
      c.drawImage(affiches[o.k%affiches.length],x-k/2,haut,k,k);return;
    }
    const [bord,fond]=[[CREME,ROSE],[PRUNE,JAUNE],[CREME,"#ff8a3c"]][o.k%3];
    rond(x-l/2,y-h,l,h,l*.1,bord);rond(x-l*.4,y-h*.93,l*.8,h*.86,l*.06,fond);
    c.fillStyle=bord;c.beginPath();c.arc(x,y-h/2,l*.27,0,7);c.fill();couronne(x,y-h/2,l*.32);
  }
  function dessineJoueur(){
    const u=voie,x=px(j.x,0),sol=py(0,0),y=py(j.y,0),pen=(j.voie-j.x)*.22,bas=j.glisse>0,ph=etat==="joue"?t*(9+v*.35):0;
    c.fillStyle="#3d0a2740";c.beginPath();c.ellipse(x,sol,u*.3*(1-j.y*.25),u*.08,0,0,7);c.fill();
    c.save();c.translate(x,y);c.rotate(pen);c.lineCap="round";
    const trait=(a,b,d,f,l,k)=>{c.strokeStyle=k;c.lineWidth=l*u;c.beginPath();c.moveTo(a*u,b*u);c.lineTo(d*u,f*u);c.stroke()};
    const corps=(dy,h)=>{
      rond(-.21*u,(dy-h)*u,.42*u,h*u,.13*u,ROSE);
      rond(-.14*u,(dy-h+.05)*u,.28*u,(h-.1)*u,.05*u,CREME);rond(-.11*u,(dy-h+.08)*u,.22*u,(h-.16)*u,.03*u,PRUNE);couronne(0,(dy-h/2)*u,.15*u);
    };
    const tete=dy=>{
      c.fillStyle="#5a2a1a";c.beginPath();c.arc(0,dy*u,.17*u,0,7);c.fill();
      c.lineWidth=.03*u;c.strokeStyle=PRUNE;couronne(0,(dy-.17)*u,.34*u);c.stroke();
    };
    if(bas){
      trait(-.1,-.08,-.24,-.03,.11,PRUNE);trait(.1,-.08,.26,-.03,.11,PRUNE);
      corps(-.05,.3);tete(-.42);
    }else{
      const s=j.y>0?.6:Math.sin(ph),k=j.y>0?.18:Math.max(0,s)*.2,k2=j.y>0?.08:Math.max(0,-s)*.2;
      trait(-.1,-.36,-.11,-.05-k,.12,PRUNE);trait(.1,-.36,.11,-.05-k2,.12,PRUNE);
      trait(-.11,-.04-k,-.11,-.03-k,.15,JAUNE);trait(.11,-.04-k2,.11,-.03-k2,.15,JAUNE);
      const b=j.y>0?-.16:s*.1;
      trait(-.22,-.72,-.32,-.52-b,.1,ROSEF);trait(.22,-.72,.32,-.52+b*(j.y>0?-1:1),.1,ROSEF);
      corps(-.34+Math.abs(s)*-.02,.46);tete(-.95);
    }
    c.restore();
  }
  function dessine(){
    c.save();
    if(secousse>0)c.translate((Math.random()-.5)*secousse,(Math.random()-.5)*secousse);
    /* ciel et soleil */
    c.fillStyle="#a3005a";c.fillRect(-20,-20,W+40,hor+30);
    if(mur.complete&&mur.naturalWidth){ /* le mur de graffiti défile doucement */
      const l=Math.max(W*1.25,hor*1.25),h2=l*mur.naturalHeight/mur.naturalWidth,k=(l-W)/2;
      c.save();c.beginPath();c.rect(-20,-20,W+40,hor+22);c.clip();c.drawImage(mur,-k+Math.sin(dist/160)*k*.9-j.x*8,-h2*.13,l,h2);c.restore();
    }
    let gr=c.createLinearGradient(0,0,0,hor);gr.addColorStop(0,"#c4005f40");gr.addColorStop(.55,"#c4005f55");gr.addColorStop(1,"#ff8a00e0");c.fillStyle=gr;c.fillRect(-20,-20,W+40,hor+22);
    c.fillStyle="#ffe14a";c.beginPath();c.arc(cx,hor,H*.12,Math.PI,0);c.fill();
    c.fillStyle="#a00050";
    for(let i=0;i<13;i++){const l=W/12,h=H*(.02+.045*Math.abs(Math.sin(i*2.7)));c.fillRect(i*l-l/2,hor-h,l*.86,h+2)}
    /* sol, piste, lignes */
    gr=c.createLinearGradient(0,hor,0,H);gr.addColorStop(0,"#ff8a00");gr.addColorStop(.18,"#f0067c");gr.addColorStop(1,"#8f0050");c.fillStyle=gr;c.fillRect(-20,hor,W+40,H-hor+20);
    const loin=70,pres=-3.2;
    /* flèches peintes de chaque côté */
    for(let z=-(dist%9)-9+.01;z<loin;z+=9)for(const s of[-1,1]){const a=Math.max(pres,z),b=Math.max(pres,z+3.4),m=Math.max(pres,z+1.7);if(b>a)poly(s>0?"#ffd21f":"#ff7cc0",[px(s*2.1,a),py(0,a)],[px(s*2.9,m),py(0,m)],[px(s*2.1,b),py(0,b)],[px(s*2.6,b),py(0,b)],[px(s*3.4,m),py(0,m)],[px(s*2.6,a),py(0,a)])}
    poly("#ff6fb5",[px(-1.62,loin),py(0,loin)],[px(1.62,loin),py(0,loin)],[px(1.62,pres),py(0,pres)],[px(-1.62,pres),py(0,pres)]);
    for(let z=-(dist%4)-4+.01;z<loin;z+=4){const a=Math.max(pres,z),b=Math.max(pres,z+2);if(b>a)poly("#ff8ac4",[px(-1.62,b),py(0,b)],[px(1.62,b),py(0,b)],[px(1.62,a),py(0,a)],[px(-1.62,a),py(0,a)])}
    for(const x of[-1.6,-.5,.5,1.6])poly(Math.abs(x)>1?"#ffe14a":CREME,[px(x-.025,loin),py(0,loin)],[px(x+.025,loin),py(0,loin)],[px(x+.025,pres),py(0,pres)],[px(x-.025,pres),py(0,pres)]);
    const tout=[...decor.map(o=>[o.z,dessineCarte,o]),...objets.map(o=>[o.z,dessineObjet,o]),[0,dessineJoueur]].filter(a=>a[0]>-3).sort((a,b)=>b[0]-a[0]);
    for(const [z,f,o] of tout){c.globalAlpha=Math.min(1,Math.max(0,(62-z)/12));f(o)}
    c.globalAlpha=1;
    if(aimant>0){c.strokeStyle="#fff27a";c.lineWidth=4;c.globalAlpha=aimant<2?.35+.35*Math.sin(t*18):.75;c.beginPath();c.ellipse(px(j.x,0),py(j.y+.5,0),voie*(.55+.04*Math.sin(t*9)),voie*.68,0,0,7);c.stroke();c.globalAlpha=1}
    if(etat==="joue"&&!calme&&v>17){c.strokeStyle="#ffffff";c.lineWidth=2;c.globalAlpha=Math.min(.45,(v-17)/20);for(let i=0;i<14;i++){const a=i*2.4+.3,d=((dist*.09+i*.37)%1),r0=W*(.35+d*.8);c.beginPath();c.moveTo(cx+Math.cos(a)*r0,hor+Math.sin(a)*r0);c.lineTo(cx+Math.cos(a)*(r0+30+60*d),hor+Math.sin(a)*(r0+30+60*d));c.stroke()}c.globalAlpha=1}
    for(const o of eclats){c.fillStyle=o.k;c.beginPath();c.arc(o.x,o.y,Math.max(0,o.r*Math.min(1,o.vie*1.6)),0,7);c.fill()}
    if(bulle){const k=Math.min(1,bulle.vie*3);c.globalAlpha=k;c.save();c.translate(cx,H*.4);c.rotate(-.06);c.font=`400 ${Math.min(46,W*.11)}px "Lilita One","Arial Black",sans-serif`;c.textAlign="center";c.lineJoin="round";c.lineWidth=12;c.strokeStyle="#26041a";c.strokeText(bulle.texte,0,0);c.fillStyle="#ffe14a";c.fillText(bulle.texte,0,0);c.restore();c.globalAlpha=1}
    c.restore();
  }

  function boucle(m){
    if(!anime)return;
    const dt=Math.min(.034,(m-avant)/1000);avant=m;
    if(etat==="joue")avance(dt);
    for(const o of eclats){o.vy+=620*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.vie-=dt*1.6}eclats=eclats.filter(o=>o.vie>0);
    if(bulle&&(bulle.vie-=dt)<=0)bulle=null;
    if(secousse>0)secousse=Math.max(0,secousse-dt*40);
    dessine();anime=requestAnimationFrame(boucle);
  }
  function ecran(titre,texte,bouton){
    $("jeuTitre").textContent=titre;$("jeuTexte").textContent=texte;$("jeuOk").textContent=bouton;$("jeuPanneau").hidden=false;$("jeuOk").focus({preventScroll:true});
  }
  function perdu(){
    etat="fini";if(!matchMedia("(prefers-reduced-motion:reduce)").matches)secousse=14;
    jette(px(j.x,0),py(j.y+.5,0),60,1.8);
    options.son("perdu");options.vibre("heavy");
    const n=pieces,texte=options.fin(n);pieces=0;
    ecran(`${n} pièce${n>1?"s":""} en ${Math.floor(dist)} m`,texte,"Rejouer");
  }
  function pause(){if(etat==="joue"){etat="pause";ecran("Pause","Ta partie t'attend.","Reprendre")}}
  function lance(){
    if(etat!=="pause"){neuf();$("jeuPieces").textContent=0;$("jeuDistance").textContent="0 m"}
    etat="joue";$("jeuPanneau").hidden=true;options.son("ok");
  }
  function ouvre(){
    if(!boite.hidden)return;
    boite.hidden=false;document.body.classList.add("joue");options.ouvre();
    charge();taille();neuf();etat="accueil";ecran("La course aux pièces","Glisse à gauche ou à droite pour changer de voie, vers le haut pour sauter, vers le bas pour passer dessous. La couronne rose attire les pièces !","Jouer");
    avant=performance.now();anime=requestAnimationFrame(boucle);
  }
  function ferme(){
    if(boite.hidden)return;
    if((etat==="joue"||etat==="pause")&&pieces)options.fin(pieces);
    pieces=0;etat="accueil";cancelAnimationFrame(anime);anime=0;boite.hidden=true;document.body.classList.remove("joue");options.ferme();
  }

  $("jeuOk").onclick=lance;$("jeuFermer").onclick=$("jeuRetour").onclick=ferme;
  let d0=null;
  toile.addEventListener("pointerdown",e=>{d0=[e.clientX,e.clientY];toile.setPointerCapture?.(e.pointerId)});
  toile.addEventListener("pointermove",e=>{
    if(!d0)return;const x=e.clientX-d0[0],y=e.clientY-d0[1];
    if(Math.max(Math.abs(x),Math.abs(y))<26)return;
    d0=null;va(Math.abs(x)>Math.abs(y)?(x<0?"g":"d"):(y<0?"h":"b"));
  });
  for(const n of["pointerup","pointercancel"])toile.addEventListener(n,()=>d0=null);
  addEventListener("keydown",e=>{
    if(boite.hidden)return;
    if(e.key==="Escape"){etat==="joue"?pause():ferme();return}
    const d={ArrowLeft:"g",ArrowRight:"d",ArrowUp:"h",ArrowDown:"b"," ":"h"}[e.key];
    if(d&&etat==="joue"){e.preventDefault();va(d)}
  });
  addEventListener("resize",()=>{if(!boite.hidden)taille()});
  document.addEventListener("visibilitychange",()=>{if(document.hidden)pause()});
  return {ouvre,ferme,ouvert:()=>!boite.hidden};
}

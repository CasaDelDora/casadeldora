/* Le jeu de course : trois voies, on glisse pour éviter les obstacles et ramasser les pièces.
   creeJeu(options) renvoie { ouvre, ferme, ouvert }.
   options : son(nom), vibre(type), fin(pieces) -> texte du résultat, ouvre(), ferme() */
function creeJeu(options){
  const $=id=>document.getElementById(id),boite=$("jeu"),toile=$("jeuToile"),c=toile.getContext("2d");
  const ROSE="#f0388a",ROSEF="#b30f58",PRUNE="#3d0a27",JAUNE="#ffd02e",CREME="#fff8e6",OR="#ffb800";
  const P=5; /* force de la perspective */
  let W,H,cx,hor,base,voie,etat="accueil",anime=0,avant=0;
  let t,v,dist,pieces,objets,prochain,decor,prochainDecor,j,secousse;

  function taille(){
    const d=Math.min(2,devicePixelRatio||1);W=boite.clientWidth;H=boite.clientHeight;
    toile.width=W*d;toile.height=H*d;c.setTransform(d,0,0,d,0,0);
    cx=W/2;hor=H*.3;base=H*.8;voie=Math.min(W*.29,H*.17);
  }
  const ech=z=>P/(P+z);
  const px=(x,z)=>cx+x*voie*ech(z),py=(y,z)=>hor+(base-hor)*ech(z)-y*voie*ech(z);

  function neuf(){
    t=0;v=12.5;dist=0;pieces=0;objets=[];prochain=22;decor=[];prochainDecor=0;secousse=0;
    j={voie:0,x:0,y:0,vy:0,glisse:0,attente:0};
    for(let z=2;z<60;z+=5)ajouteDecor(z);
  }
  function ajouteDecor(z){for(const s of[-1,1])decor.push({z,x:s*(2.5+Math.random()*.7),h:1.5+Math.random()*1.6,k:Math.floor(Math.random()*3)})}

  /* Une rangée laisse toujours au moins une voie franchissable */
  function rangee(z){
    const voies=[-1,0,1].sort(()=>Math.random()-.5),libre=voies[0],dur=Math.min(1,t/30);
    const doux=Math.random()<.25+.4*dur?(Math.random()<.5?"haie":"portique"):"";
    if(doux)objets.push({type:doux,x:libre,z,l:.25});
    let n=0;
    for(const x of voies.slice(1))if(Math.random()<.5+.35*dur){n++;objets.push({type:Math.random()<.62?"bloc":Math.random()<.5?"haie":"portique",x,z,l:.25})}
    for(const o of objets)if(o.type==="bloc"&&o.z===z)o.l=2.4;
    if(!n&&!doux)objets.push({type:"bloc",x:voies[1],z,l:2.4});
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
    for(const o of objets){
      if(Math.abs(o.x-j.x)>.58)continue;
      if(o.type==="piece"){
        if(!o.pris&&Math.abs(o.z)<.5&&Math.abs(o.y-(j.y+.45))<.75){o.pris=true;pieces++;$("jeuPieces").textContent=pieces;options.son("ramasse")}
      }else if(o.z<.22&&o.z+o.l>-.22){
        if(o.type==="haie"&&j.y>.36||o.type==="portique"&&j.glisse>0&&j.y<.1)continue;
        return perdu();
      }
    }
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
    const [bord,fond]=[[CREME,ROSE],[PRUNE,JAUNE],[CREME,"#ff8a3c"]][o.k];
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
    c.fillStyle="#ffe27a";c.fillRect(-20,-20,W+40,hor+30);
    c.fillStyle="#fff3bf";c.beginPath();c.arc(cx,hor,H*.17,Math.PI,0);c.fill();
    c.fillStyle="#ffb1cf";
    for(let i=0;i<13;i++){const l=W/12,h=H*(.035+.06*Math.abs(Math.sin(i*2.7)));c.fillRect(i*l-l/2,hor-h,l*.86,h+2)}
    /* sol, piste, lignes */
    c.fillStyle="#ffc21f";c.fillRect(-20,hor,W+40,H-hor+20);
    const loin=70,pres=-3.2;
    poly("#ff9fc4",[px(-1.62,loin),py(0,loin)],[px(1.62,loin),py(0,loin)],[px(1.62,pres),py(0,pres)],[px(-1.62,pres),py(0,pres)]);
    for(let z=-(dist%4)-4+.01;z<loin;z+=4){const a=Math.max(pres,z),b=Math.max(pres,z+2);if(b>a)poly("#ffb1cf",[px(-1.62,b),py(0,b)],[px(1.62,b),py(0,b)],[px(1.62,a),py(0,a)],[px(-1.62,a),py(0,a)])}
    for(const x of[-1.6,-.5,.5,1.6])poly(Math.abs(x)>1?ROSEF:CREME,[px(x-.025,loin),py(0,loin)],[px(x+.025,loin),py(0,loin)],[px(x+.025,pres),py(0,pres)],[px(x-.025,pres),py(0,pres)]);
    const tout=[...decor.map(o=>[o.z,dessineCarte,o]),...objets.map(o=>[o.z,dessineObjet,o]),[0,dessineJoueur]].filter(a=>a[0]>-3).sort((a,b)=>b[0]-a[0]);
    for(const [z,f,o] of tout){c.globalAlpha=Math.min(1,Math.max(0,(62-z)/12));f(o)}
    c.restore();c.globalAlpha=1;
  }

  function boucle(m){
    if(!anime)return;
    const dt=Math.min(.034,(m-avant)/1000);avant=m;
    if(etat==="joue")avance(dt);
    if(secousse>0)secousse=Math.max(0,secousse-dt*40);
    dessine();anime=requestAnimationFrame(boucle);
  }
  function ecran(titre,texte,bouton){
    $("jeuTitre").textContent=titre;$("jeuTexte").textContent=texte;$("jeuOk").textContent=bouton;$("jeuPanneau").hidden=false;$("jeuOk").focus({preventScroll:true});
  }
  function perdu(){
    etat="fini";if(!matchMedia("(prefers-reduced-motion:reduce)").matches)secousse=14;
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
    taille();neuf();etat="accueil";ecran("La course aux pièces","Glisse à gauche ou à droite pour changer de voie, vers le haut pour sauter, vers le bas pour passer dessous.","Jouer");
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

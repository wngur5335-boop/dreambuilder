/* 청소업 드림빌더 광장: 3D 마을 (three.js) */
window.DBWorld3D=function(THREE,o){
  var S=o.S||36,H=S/2,PC={x:50,y:50};
  function P(x,y){return new THREE.Vector3((x/100-.5)*S,0,(y/100-.5)*S)}
  function toPct(v){return {x:(v.x/S+.5)*100,y:(v.z/S+.5)*100}}
  var el=o.el,cw=el.clientWidth||360,ch=el.clientHeight||390;
  var canvas=document.createElement('canvas');canvas.className='w3c';el.appendChild(canvas);
  var lab=document.createElement('div');lab.className='w3l';el.appendChild(lab);var fx1=document.createElement('div');fx1.className='w3fx';fx1.innerHTML='<i class="tt1"></i><i class="tt2"></i><i class="vg"></i>';el.insertBefore(fx1,lab);
  var dpr=window.devicePixelRatio||1;
  var renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:dpr<2,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(dpr,o.lite?1:1.5));renderer.setSize(cw,ch,false);
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
  var scene=new THREE.Scene();(function(){var c=document.createElement('canvas');c.width=4;c.height=256;var x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'#AFD3F4');g.addColorStop(.55,'#D9E9FA');g.addColorStop(1,'#FBE4EA');x.fillStyle=g;x.fillRect(0,0,4,256);var t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;scene.background=t})();
  scene.fog=new THREE.Fog('#F4E7EE',120,240);
  var UP=new THREE.Vector3(0,1,0);var cam=new THREE.PerspectiveCamera(30,cw/ch,1,320),look=new THREE.Vector3(0,0,0),dir=new THREE.Vector3(.2,1.12,1).normalize(),dist=60;
  function fit(){var a=cw/ch,v=cam.fov*Math.PI/360,hh=Math.atan(Math.tan(v)*a);if(window.__b3)__b3.set(.18,a<.8?1.6:1.12,1).normalize();dist=Math.max((a<.8?14:15.1)/Math.tan(hh),(a<.8?14.6:12.3)/Math.tan(v));cam.aspect=a;cam.updateProjectionMatrix()}
  fit();
  scene.add(new THREE.HemisphereLight('#FFF9F2','#D6BBB3',1.3));
  var sun=new THREE.DirectionalLight('#FFF0DC',1.55);sun.position.set(12,26,10);sun.target.position.set(0,0,0);sun.castShadow=true;
  var sm=o.lite?1024:2048;sun.shadow.mapSize.set(sm,sm);var sc=sun.shadow.camera;sc.left=-H-2;sc.right=H+2;sc.top=H+2;sc.bottom=-H-2;sc.near=1;sc.far=80;sun.shadow.bias=-.0015;
  scene.add(sun);scene.add(sun.target);
  var MC={};function M(c,x){var k=c+(x?JSON.stringify(x):'');if(!MC[k])MC[k]=new THREE.MeshLambertMaterial(Object.assign({color:c},x||{}));return MC[k]}
  var GC={};function G(k,f){return GC[k]||(GC[k]=f())}
  function mesh(g,m,x,y,z,sh){var n=new THREE.Mesh(g,m);n.position.set(x||0,y||0,z||0);if(sh!==0){n.castShadow=sh!==2;n.receiveShadow=true}return n}
  var hit=[];
  // 땅
  var ground=new THREE.Mesh(new THREE.BoxGeometry(S+1.6,1.4,S+1.6),[M('#C99F72'),M('#C99F72'),M('#B9E296'),M('#9A7553'),M('#C99F72'),M('#C99F72')]);
  ground.position.set(0,-.7,0);ground.receiveShadow=true;ground.userData.ground=1;scene.add(ground);hit.push(ground);
  var under=mesh(new THREE.BoxGeometry(S+.6,1.2,S+.6),M('#B48A61'),0,-1.9,0,0);scene.add(under);
  function slab(w,d,x,z,c){var s2=mesh(new THREE.BoxGeometry(w,.06,d),M(c),x,.03,z,2);s2.userData.ground=1;scene.add(s2);hit.push(s2)}
  var PATH='#F3EAD8';
  var pc=P(PC.x,PC.y);
  var plaza=mesh(new THREE.CylinderGeometry(4.6,4.6,.09,32),M('#FBF7EE'),pc.x,.05,pc.z,2);plaza.userData.ground=1;scene.add(plaza);hit.push(plaza);
  var rim=mesh(new THREE.TorusGeometry(4.6,.08,6,48),M('#D9C9A8'),pc.x,.1,pc.z,0);rim.rotation.x=Math.PI/2;scene.add(rim);
  // 분수
  var ft=new THREE.Group();ft.position.copy(pc);scene.add(ft);
  ft.add(mesh(new THREE.CylinderGeometry(1.45,1.6,.5,18),M('#DCE5EF'),0,.25,0));
  var water=mesh(new THREE.CylinderGeometry(1.25,1.25,.06,18),M('#5DB6F2',{emissive:'#1E7BE6',emissiveIntensity:.18}),0,.5,0,2);ft.add(water);
  ft.add(mesh(new THREE.CylinderGeometry(.16,.22,1.1,10),M('#DCE5EF'),0,1,0));
  ft.add(mesh(new THREE.CylinderGeometry(.6,.28,.26,14),M('#E8EEF5'),0,1.55,0));
  var spout=mesh(new THREE.SphereGeometry(.22,10,8),M('#9AD6FB',{emissive:'#5DB6F2',emissiveIntensity:.3}),0,1.78,0,2);ft.add(spout);
  ft.children.forEach(function(c){c.userData.ground=1;hit.push(c)});
  // 사인판 텍스처
  function signTex(t1,t2,gold){var c=document.createElement('canvas');c.width=320;c.height=t2?120:84;var x=c.getContext('2d');
    x.fillStyle=gold?'#FFF7DA':'#FFFFFF';x.strokeStyle=gold?'#E2B33C':'#1E7BE6';x.lineWidth=6;var r=22,w=c.width-6,h=c.height-6;
    x.beginPath();x.moveTo(3+r,3);x.arcTo(3+w,3,3+w,3+h,r);x.arcTo(3+w,3+h,3,3+h,r);x.arcTo(3,3+h,3,3,r);x.arcTo(3,3,3+w,3,r);x.closePath();x.fill();x.stroke();
    x.textAlign='center';x.textBaseline='middle';x.fillStyle='#14243B';x.font='800 40px system-ui,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';x.fillText(t1,c.width/2,t2?44:c.height/2+2);
    if(t2){x.fillStyle=gold?'#B07F0A':'#1E7BE6';x.font='700 28px system-ui,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';x.fillText(t2,c.width/2,88)}
    var t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=2;return {t:t,a:c.width/c.height}}
  function sign(g,t1,t2,y,gold,k){var s=signTex(t1,t2,gold),sp=new THREE.Sprite(new THREE.SpriteMaterial({map:s.t,transparent:true,depthWrite:false}));var hgt=(t2?1.65:1.15)*(k||1);sp.scale.set(hgt*s.a,hgt,1);sp.position.y=y;sp.renderOrder=5;g.add(sp);return sp}
  var pondW=null,fishJ=null,streamM=null,pondG=null,boatG=null,boatKey='',hullG=null,sailG=null;var COL={toilet:['#A6D6F7','#1E7BE6'],floor:['#F8DCAE','#E2863A'],sten:['#DCE3EC','#62748C'],glass:['#C2ECF3','#13A3B5'],fabric:['#F7CADA','#D6577F'],chem:['#D6F0C2','#3B9E4A'],tool:['#E6D5F7','#7A5AF0'],biz:['#FCE7A2','#C99700'],etc:['#F1E1CF','#AE774A']};
  var B={};
  (o.zones||[]).forEach(function(z){var g=new THREE.Group(),p=P(z.x,z.y);g.position.copy(p);scene.add(g);g.lookAt(pc.x,0,pc.z);B[z.id]=g;
    function tag(n){n.userData.zone=z.id;hit.push(n);return n}
    if(z.id==='notice'){g.rotation.set(0,0,0);g.scale.setScalar(1.35);var nb=tag(mesh(new THREE.BoxGeometry(2.3,1.35,.16),M('#FFFFFF'),0,1.35,0));g.add(nb);
      g.add(tag(mesh(new THREE.BoxGeometry(2.5,.16,.3),M('#1E7BE6'),0,2.1,0)));[-1.05,1.05].forEach(function(x){g.add(mesh(new THREE.CylinderGeometry(.08,.08,1.5,6),M('#3D4E66'),x,.75,-.05))});
      [['#FFF3B0',-.6,1.55],['#DDEEFF',.15,1.6],['#FFE3EC',.7,1.3],['#E8F8EE',-.3,1.05]].forEach(function(q){var pp=mesh(new THREE.BoxGeometry(.55,.42,.02),M(q[0]),q[1],q[2],.09,0);pp.rotation.z=(q[1]*.2);g.add(pp)});
      sign(g,'📢 공지사항','🏆 이달의 참여왕',3.0);return}
    if(z.id==='pond'){g.rotation.set(0,0,0);var sand=tag(mesh(new THREE.CylinderGeometry(2.85,2.95,.14,28),M('#E9DCC0'),0,.05,0,2));sand.scale.x=1.1;g.add(sand);
      var pw=tag(mesh(new THREE.CylinderGeometry(2.55,2.55,.06,28),M('#4FA8EC',{emissive:'#1E7BE6',emissiveIntensity:.22}),0,.14,0,2));pw.scale.x=1.12;g.add(pw);pondW=pw;pondG=g;
      [[.9,.6],[-.4,1.2],[1.3,-.9]].forEach(function(l){var lp=mesh(new THREE.CylinderGeometry(.28,.28,.03,10),M('#5FB565'),l[0],.19,l[1],0);g.add(lp)});
      var dock=tag(mesh(new THREE.BoxGeometry(2.2,.14,.9),M('#B07B4F'),-2.1,.32,.3));g.add(dock);[-2.9,-1.4].forEach(function(x){g.add(mesh(new THREE.CylinderGeometry(.07,.07,.5,6),M('#8A5A3B'),x,.1,.75))});
      var rod=mesh(new THREE.CylinderGeometry(.025,.04,1.9,6),M('#5A3A2A'),-1.3,1.05,.3,0);rod.rotation.z=-.75;g.add(rod);
      g.add(mesh(new THREE.SphereGeometry(.09,8,6),M('#FF5A5A'),.05,.22,.3,0));
      for(var rd=0;rd<6;rd++){var rdm=mesh(new THREE.ConeGeometry(.06,.7,4),M('#6E9E4E'),1.9+(rd%3)*.18,.4,-1.3+rd*.12,0);g.add(rdm)}
      fishJ=mesh(new THREE.BoxGeometry(.3,.14,.1),M('#FF9A3C'),.6,-1,-.4,0);g.add(fishJ);
      sign(g,'🎣 낚시터',null,2.1);return}
    if(z.id==='fame'){g.add(tag(mesh(new THREE.CylinderGeometry(1.1,1.3,.45,12),M('#FFE7A0'),0,.22,0)));g.add(tag(mesh(new THREE.CylinderGeometry(.55,.7,.3,12),M('#FFF3CC'),0,.6,0)));
      var cup=tag(mesh(new THREE.CylinderGeometry(.5,.22,.7,14),M('#F4C22F',{emissive:'#E2A400',emissiveIntensity:.25}),0,1.15,0));g.add(cup);
      var hd=mesh(new THREE.TorusGeometry(.26,.06,6,14),M('#F4C22F'),.52,1.25,0);hd.rotation.y=Math.PI/2;g.add(hd);var hd2=hd.clone();hd2.position.x=-.52;g.add(hd2);
      g.add(tag(mesh(new THREE.CylinderGeometry(.1,.14,.3,8),M('#F4C22F'),0,.68,0)));sign(g,'🏆 명예의 전당',null,2.4,1);return}
    if(z.id==='price'){var bd=tag(mesh(new THREE.BoxGeometry(2.4,1.4,.16),M('#FFF6D8'),0,1.35,0));g.add(bd);
      g.add(mesh(new THREE.CylinderGeometry(.08,.08,1.4,6),M('#9C6B45'),-1.05,.7,-.05));g.add(mesh(new THREE.CylinderGeometry(.08,.08,1.4,6),M('#9C6B45'),1.05,.7,-.05));
      for(var i=0;i<3;i++)g.add(mesh(new THREE.BoxGeometry(.55,.42,.02),M(['#FFFFFF','#DDEEFF','#FFE3EC'][i]),-.7+i*.7,1.35,.09,0));
      sign(g,'💰 단가 게시판',z.sub,2.9);return}
    var c=COL[z.id]||['#EEE','#999'];
    g.add(tag(mesh(new THREE.BoxGeometry(2.3,1.6,1.9),M(c[0]),0,.8,0)));
    var roof=tag(mesh(new THREE.ConeGeometry(1.9,1.15,4),M(c[1]),0,2.17,0));roof.rotation.y=Math.PI/4;roof.scale.z=.9;g.add(roof);
    g.add(mesh(new THREE.BoxGeometry(.56,.92,.06),M('#8A5A3B'),0,.46,.96,0));
    g.add(mesh(new THREE.SphereGeometry(.04,6,4),M('#F4C22F'),.17,.48,1,0));
    [-.72,.72].forEach(function(x){g.add(mesh(new THREE.BoxGeometry(.42,.38,.05),M('#E8F6FF',{emissive:'#9fd3ff',emissiveIntensity:.25}),x,1.02,.96,0))});
    g.add(mesh(new THREE.BoxGeometry(.9,.12,.5),M('#FFFFFF'),0,.06,1.2,2));
    sign(g,z.em+' '+z.name,z.sub,3.55)});
  // 타임캡슐 종이 돛단배
  function boats(list,day,fresh,fz){var k=JSON.stringify([list,day,fresh]);if(k===boatKey||!pondG)return;boatKey=k;
    if(boatG){pondG.remove(boatG);boatG.traverse(function(n){if(n.isSprite){n.material.map.dispose();n.material.dispose()}})}
    hit=hit.filter(function(m){return m.userData.boat==null});boatG=new THREE.Group();pondG.add(boatG);
    if(!hullG){hullG=new THREE.CylinderGeometry(.24,.13,.13,4);sailG=new THREE.ConeGeometry(.17,.38,3)}
    var N=list.length,sc=N>30?.85:N>16?1.05:1.3,pp=pondG.position;
    list.forEach(function(b,i){var bg=new THREE.Group(),x,z,a,r;
      if(day){a=i/Math.max(1,N)*Math.PI*2+.3;x=Math.cos(a)*2.95*1.1;z=Math.sin(a)*2.95}else{r=.5+1.45*Math.sqrt((i+.5)/Math.max(N,1));a=((i*2.39996)%Math.PI)-Math.PI/2;x=Math.cos(a)*r*1.08+.15;z=Math.sin(a)*r}
      bg.userData={by:day?.22:.2,ph:i*.9,tx:x,tz:z};bg.position.set(x,bg.userData.by,z);bg.rotation.y=i*1.37;bg.scale.setScalar(sc);
      function tg(n){n.userData.boat=b.id;hit.push(n);return n}
      var hl=tg(mesh(hullG,M(b.mine?'#FFF4C7':'#FFFFFF'),0,0,0,1));hl.rotation.y=Math.PI/4;hl.scale.set(1.5,1,.7);bg.add(hl);
      var sl=tg(mesh(sailG,M(b.mine?'#F4C22F':'#F7FBFF'),0,.27,0,1));sl.scale.z=.22;bg.add(sl);
      if(b.mine||N<=8){var lb=sign(bg,(b.mine?'⭐ ':'')+b.name,null,.62,b.mine,.36/sc);lb.userData.boat=b.id}
      if(fresh&&b.id===fresh){bg.userData.fly=clock;bg.userData.z0=(fz==null?-11-0:Math.min(-2.6,fz-pondG.position.z))}boatG.add(bg)});
    if(day)sign(boatG,'🎁 타임캡슐 여는 날','종이배를 눌러 열어 보기',3.3,1);wake()}
  function boatTick(){if(!boatG)return;var awake=false;boatG.children.forEach(function(c){var u=c.userData;if(u.by==null)return;
      if(u.fly!=null){var z0=u.z0==null?-11:u.z0,z1=-2.2,dur=Math.max(3,(z1-z0)*.38+2),f=(clock-u.fly)/dur;if(f<1){awake=true;var zz;
          if(f<.7){zz=z0+(z1-z0)*(f/.7);var wz=zz+pondG.position.z;c.position.set(H-2.2+Math.sin(wz*.32)*.55-pondG.position.x,.2,zz);c.rotation.y=Math.PI/2+Math.sin(clock*2)*.2}
          else{var g2=(f-.7)/.3,sx=H-2.2+Math.sin((z1+pondG.position.z)*.32)*.55-pondG.position.x;c.position.set(sx+(u.tx-sx)*g2,.2,z1+(u.tz-z1)*g2)}return}u.fly=null}
      c.position.y=u.by+Math.sin(clock*1.6+u.ph)*.03;c.rotation.z=Math.sin(clock*1.3+u.ph)*.06});return awake}
  // 제주 섬과 다리
  var JX=-4,JZ=H+8.3,JR=5.3;
  var sea=new THREE.Mesh(new THREE.PlaneGeometry(260,260),new THREE.MeshLambertMaterial({color:'#8FD0F2'}));sea.rotation.x=-Math.PI/2;sea.position.y=-.55;scene.add(sea);
  var isl=new THREE.Mesh(new THREE.CylinderGeometry(JR,JR+.5,1.1,28),[M('#C99F72'),M('#B9E296'),M('#9A7553')]);isl.position.set(JX,-.55,JZ);isl.receiveShadow=true;isl.userData.ground=1;scene.add(isl);hit.push(isl);
  var beach=mesh(new THREE.CylinderGeometry(JR+.35,JR+.6,.9,28),M('#F1E3C0'),JX,-.62,JZ,2);scene.add(beach);
  (function(){var bx=JX,z0=H+.6,z1=JZ-JR+.3,L=z1-z0,deck=mesh(new THREE.BoxGeometry(1.5,.14,L),M('#C9915E'),bx,.02,(z0+z1)/2,2);deck.userData.ground=1;scene.add(deck);hit.push(deck);
    for(var i=0;i<=Math.ceil(L/1.1);i++){var z=z0+Math.min(L,i*1.1);[-.72,.72].forEach(function(dx){scene.add(mesh(new THREE.BoxGeometry(.1,.5,.1),M('#9A6A44'),bx+dx,.3,z));})}
    [-.72,.72].forEach(function(dx){scene.add(mesh(new THREE.BoxGeometry(.07,.07,L),M('#B07B4F'),bx+dx,.52,(z0+z1)/2,0))});
    [[4.5,.6],[-4.5,-.4],[1.2,4.4],[-2.6,3.8],[3.3,-3.3],[-3.6,-2.9]].forEach(function(q,i){var g=new THREE.Group();g.position.set(JX+q[0],0,JZ+q[1]);scene.add(g);g.add(mesh(new THREE.CylinderGeometry(.08,.14,1.4,6),M('#8A6A48'),0,.7,0));var lf=mesh(new THREE.ConeGeometry(.9,.35,6),M(i%2?'#5FB565':'#74C26A',{flatShading:true}),.1,1.45,0);lf.rotation.z=.2;g.add(lf)});
    var hr=mesh(new THREE.ConeGeometry(.9,1.2,7),M('#7FA36B',{flatShading:true}),JX+3.3,.35,JZ+3.4);scene.add(hr)})();
  // 개울 물고기와 동네 동물
  var rFish=[0,1,2].map(function(i){var f=new THREE.Group(),b=mesh(new THREE.BoxGeometry(.34,.15,.12),M(['#FF9A3C','#FFD24A','#9BD3FF'][i]),0,0,0,0),tl=mesh(new THREE.ConeGeometry(.09,.16,3),M(['#FF9A3C','#FFD24A','#9BD3FF'][i]),-.22,0,0,0);tl.rotation.z=Math.PI/2;f.add(b);f.add(tl);f.position.y=-2;scene.add(f);return {g:f,per:4.5+i*1.7,off:i*2.3}});
  function fishTick(){rFish.forEach(function(F,i){var c=Math.floor((clock+F.off)/F.per),p=((clock+F.off)%F.per)/.9;if(p>1){F.g.position.y=-2;return}var s=Math.sin(c*91.7+i*13)*.5+.5,z=-H+3+s*(2*H-10),x=H-2.2+Math.sin(z*.32)*.55+(p-.5)*.9;F.g.position.set(x,.12+Math.sin(p*Math.PI)*.85,z);F.g.rotation.set(0,Math.PI/2*(s>.5?1:-1),(p-.5)*2.2)})}
  var PETS=[],petG=new THREE.BoxGeometry(1,1,1);
  function pet(kind,x,z){var g=new THREE.Group(),c={cat:['#F2A65A','#FFF4E6'],cat2:['#8D99AE','#EDF2F4'],dog:['#C98B5A','#FFFFFF'],hen:['#FFFFFF','#E94B3C'],bun:['#F4EFE6','#F7B5C4']}[kind];
    function bx(w,h,d,x2,y,z2,col){var m=new THREE.Mesh(petG,M(col));m.scale.set(w,h,d);m.position.set(x2,y,z2);m.castShadow=true;g.add(m);return m}
    var legs=[];if(kind==='hen'){bx(.34,.3,.42,0,.32,0,c[0]);bx(.2,.2,.2,0,.55,.18,c[0]);bx(.06,.09,.12,0,.68,.18,c[1]);bx(.07,.05,.08,0,.55,.31,'#F4B63E');[-.08,.08].forEach(function(x2){legs.push(bx(.04,.18,.04,x2,.09,0,'#F4B63E'))})}
    else if(kind==='bun'){bx(.3,.28,.42,0,.24,0,c[0]);bx(.26,.24,.24,0,.42,.2,c[0]);[-.07,.07].forEach(function(x2){bx(.06,.26,.04,x2,.66,.18,c[0]);bx(.03,.16,.02,x2,.66,.2,c[1])});bx(.12,.12,.1,0,.3,-.24,'#FFFFFF');[-.1,.1].forEach(function(x2){legs.push(bx(.07,.12,.1,x2,.06,.12,c[0]))})}
    else{var dog=kind==='dog';bx(.3,.26,.56,0,.32,0,c[0]);bx(.3,.28,.28,0,.5,.32,c[0]);bx(.16,.1,.08,0,.44,.48,c[1]);
      [-.09,.09].forEach(function(x2){var e=bx(.08,dog?.14:.12,.06,x2,dog?.6:.69,.3,dog?'#8A5A3B':c[0]);if(dog)e.rotation.z=x2>0?.5:-.5});
      var tl=bx(.06,.06,.3,0,.46,-.36,c[0]);tl.rotation.x=dog?.6:-.9;[[-.1,.17],[.1,.17],[-.1,-.17],[.1,-.17]].forEach(function(q){legs.push(bx(.07,.2,.07,q[0],.1,q[1],c[0]))})}
    var sh=new THREE.Mesh(gBlob,blobM);sh.scale.setScalar(.5);sh.rotation.x=-Math.PI/2;sh.position.y=.02;g.add(sh);
    g.position.set(x,0,z);g.scale.setScalar(.85);scene.add(g);PETS.push({g:g,legs:legs,t:new THREE.Vector3(x,0,z),wait:Math.random()*3,hop:kind==='bun'||kind==='hen',sp:kind==='dog'?1.1:kind==='hen'?.5:.7,ph:Math.random()*6})}
  function petGoal(a){for(var k=0;k<8;k++){var x=a.g.position.x+(Math.random()-.5)*7,z=a.g.position.z+(Math.random()-.5)*7;if(Math.abs(x)<H-3&&Math.abs(z)<H-3&&x<H-4.5&&Math.hypot(x-pc.x,z-pc.z)>1.6){a.t.set(x,0,z);return}}a.t.set(pc.x+(Math.random()-.5)*8,0,pc.z+(Math.random()-.5)*8)}
  function petTick(dt){PETS.forEach(function(a){var g=a.g;if(a.wait>0){a.wait-=dt;return}var d=tmp.copy(a.t).sub(g.position);d.y=0;var L=d.length();
      if(L<.08){a.wait=1.5+Math.random()*4;petGoal(a);g.position.y=0;return}d.normalize();g.position.addScaledVector(d,Math.min(L,a.sp*dt));g.rotation.y=Math.atan2(d.x,d.z);a.ph+=dt*(a.hop?9:13);
      g.position.y=a.hop?Math.abs(Math.sin(a.ph))*.12:0;a.legs.forEach(function(l,i){l.rotation.x=Math.sin(a.ph+(i%2?Math.PI:0))*.6})})}
  // 오피스 거리
  var offG=new THREE.Group(),offKey='';scene.add(offG);var TN=['창고','작은 사무실','2층 상가','빌딩','고층 빌딩'];
  function winRow(g,w,y,z,n,col,tag){for(var i=0;i<n;i++){var x=-w/2+(i+.5)*w/n;g.add(tag(mesh(new THREE.BoxGeometry(w/n*.6,.42,.05),M(col,{emissive:col,emissiveIntensity:.2}),x,y,z,0)))}}
  function buildOffice(g,o2){function tag(n){n.userData.office=o2.id;hit.push(n);return n}
    g.add(tag(mesh(new THREE.BoxGeometry(3.1,.08,3.1),M(o2.empty?'#E8E0CF':'#E1D8C6'),0,.04,0,2)));
    if(o2.empty){[[-1.4,-1.4],[1.4,-1.4],[-1.4,1.4],[1.4,1.4]].forEach(function(q){g.add(mesh(new THREE.BoxGeometry(.12,.5,.12),M('#C9B48F'),q[0],.25,q[1]))});
      g.add(tag(mesh(new THREE.BoxGeometry(2.9,.06,.06),M('#C9B48F'),0,.42,1.4,0)));return}
    var t=o2.tier,ac=o2.col||'#1E7BE6',h;
    if(t===0){g.add(tag(mesh(new THREE.BoxGeometry(2.3,1.25,1.9),M('#A99D8A'),0,.62,0)));var rf=tag(mesh(new THREE.BoxGeometry(2.6,.1,2.2),M('#7F8B95'),0,1.38,0));rf.rotation.x=.12;g.add(rf);
      for(var i=0;i<5;i++)g.add(mesh(new THREE.BoxGeometry(.05,.06,2.2),M('#6C7780'),-1.1+i*.55,1.45,0,0));
      g.add(tag(mesh(new THREE.BoxGeometry(1.1,.95,.06),M('#9C6A47'),0,.5,.96,0)));for(i=0;i<4;i++)g.add(mesh(new THREE.BoxGeometry(1.1,.03,.07),M('#7E5236'),0,.2+i*.22,.97,0));
      g.add(mesh(new THREE.BoxGeometry(.5,.45,.5),M('#C8A06A'),1.35,.23,.9));g.add(mesh(new THREE.BoxGeometry(.4,.35,.4),M('#B78F5C'),1.3,.62,.95));h=1.5}
    else if(t===1){g.add(tag(mesh(new THREE.BoxGeometry(2.3,1.5,1.9),M('#F6F2EA'),0,.75,0)));g.add(tag(mesh(new THREE.BoxGeometry(2.45,.14,2.05),M(ac),0,1.55,0)));
      var aw=mesh(new THREE.BoxGeometry(2.2,.06,.55),M(ac),0,1.12,1.2,0);aw.rotation.x=.35;g.add(aw);g.add(mesh(new THREE.BoxGeometry(.6,.9,.05),M('#BFE3FA',{emissive:'#8fd0ff',emissiveIntensity:.2}),-.45,.45,.96,0));
      g.add(mesh(new THREE.BoxGeometry(.7,.5,.05),M('#BFE3FA',{emissive:'#8fd0ff',emissiveIntensity:.2}),.6,.85,.96,0));g.add(mesh(new THREE.CylinderGeometry(.18,.14,.3,8),M('#7C5A3A'),1.35,.15,1.05));g.add(mesh(new THREE.SphereGeometry(.25,8,6),M('#5FB565'),1.35,.45,1.05));h=1.8}
    else{var fl2=t===2?2:t===3?4:7,fh=.85,w=t===4?2.1:2.3,bc=t===2?'#EFE5D6':t===3?'#DCE7F2':'#CCDDF0';h=fl2*fh+.2;
      g.add(tag(mesh(new THREE.BoxGeometry(w,h,1.95),M(bc),0,h/2,0)));
      for(var f=0;f<fl2;f++){winRow(g,w*.86,.55+f*fh,.99,t===2?3:4,t===2?'#BFE3FA':'#9FD0F7',tag);winRow(g,w*.86,.55+f*fh,-.99,t===2?3:4,'#9FD0F7',tag)}
      g.add(mesh(new THREE.BoxGeometry(w+.1,.16,2.05),M(ac),0,h+.08,0,0));
      if(t===2){var aw2=mesh(new THREE.BoxGeometry(w,.06,.5),M(ac),0,.95,1.2,0);aw2.rotation.x=.35;g.add(aw2)}
      if(t>=3){g.add(mesh(new THREE.BoxGeometry(.9,.5,.8),M('#B8C4CF'),.4,h+.4,-.2));}
      if(t===4){g.add(mesh(new THREE.CylinderGeometry(.04,.04,1.2,6),M('#5A6B80'),-.5,h+.7,0));g.add(mesh(new THREE.SphereGeometry(.12,8,6),M('#FF5A5A',{emissive:'#FF2A2A',emissiveIntensity:.6}),-.5,h+1.3,0,0))}
      h+=.3}
    sign(g,(o2.mine?'⭐ ':'')+String(o2.name).slice(0,8)+(o2.cap?' '+o2.cap:''),TN[t],h+.8,o2.mine,.9)}
  var regG=new THREE.Group(),regKey='';scene.add(regG);
  var scatG=null;function scatter(list){if(scatG){scene.remove(scatG);scatG.traverse(function(n){if(n.isInstancedMesh)n.dispose()})}scatG=new THREE.Group();scene.add(scatG);
    var P2=[],i,x,z,hsh=function(a){var s=Math.sin(a*127.1)*43758.5453;return s-Math.floor(s)};
    function blocked(x,z){if(Math.hypot(x-pc.x,z-pc.z)<7.2)return true;if(Math.abs(x)>H-2.2||Math.abs(z)>H-2.2)return true;if(x>H-5.2)return true;
      if(Math.abs(x)<1.6&&z<-4&&z>-9.5)return true;
      for(var k=0;k<list.length;k++){var r=list[k],c=P(r.x,r.y);if(Math.abs(x-c.x)<r.w/2+1.1&&Math.abs(z-c.z)<r.h/2+1.6)return true}return false}
    for(x=-H+3;x<H-3;x+=3.1)for(z=-H+3;z<H-3;z+=3.1){var j=x*31+z*7,xx=x+(hsh(j)-.5)*1.8,zz=z+(hsh(j+1)-.5)*1.8;if(hsh(j+2)<.45||blocked(xx,zz))continue;P2.push([xx,zz,.7+hsh(j+3)*.5,hsh(j+4)])}
    if(!P2.length)return;var n=P2.length,tr=new THREE.InstancedMesh(trunkG,M('#9A6A44'),n),lf=new THREE.InstancedMesh(leafG,M('#5FB565',{flatShading:true}),n),dm=new THREE.Object3D(),col=new THREE.Color();
    P2.forEach(function(q,k){dm.position.set(q[0],.4*q[2],q[1]);dm.rotation.set(0,q[3]*6,0);dm.scale.setScalar(q[2]);dm.updateMatrix();tr.setMatrixAt(k,dm.matrix);
      dm.position.y=1.25*q[2];dm.updateMatrix();lf.setMatrixAt(k,dm.matrix);lf.setColorAt(k,col.set(['#5FB565','#4FA45E','#74C26A','#86CF77'][Math.floor(q[3]*4)]))});
    tr.castShadow=lf.castShadow=true;scatG.add(tr);scatG.add(lf);
    var FL=[];P2.forEach(function(q,k){for(var f=0;f<5;f++){var a2=q[3]*9+f*1.3,r2=.9+((k*7+f*3)%5)*.12;FL.push([q[0]+Math.cos(a2)*r2,q[1]+Math.sin(a2)*r2,(k+f)%5])}});
    if(FL.length){var fm=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.11,0),M('#FFFFFF'),FL.length),fc=['#FF8FB1','#FFD24A','#FFFFFF','#B79CFF','#FF9A6B'];FL.forEach(function(q,k){dm.position.set(q[0],.13,q[1]);dm.rotation.set(0,0,0);dm.scale.setScalar(1);dm.updateMatrix();fm.setMatrixAt(k,dm.matrix);fm.setColorAt(k,col.set(fc[q[2]]))});scatG.add(fm)}
    wake()}
  function regions(list){var k=JSON.stringify(list);if(k===regKey)return;regKey=k;regG.children.slice().forEach(function(c){regG.remove(c)});
    list.forEach(function(r){var p=P(r.x,r.y),g=new THREE.Group();g.position.copy(p);regG.add(g);
      var pa=mesh(new THREE.BoxGeometry(r.w,.05,r.h),M(r.id==='etc'?'#E6EEDF':'#CFE6BE'),0,.025,0,2);pa.userData.ground=1;hit.push(pa);g.add(pa);
      var tx=signTex(r.name,null),sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx.t,transparent:true,depthWrite:false,opacity:.95}));sp.scale.set(1.05*tx.a,1.05,1);sp.position.set(0,.7,-r.h/2-.1);g.add(sp)});scatter(list);wake()}
  function offices(list){var k=JSON.stringify(list);if(k===offKey)return;offKey=k;hit=hit.filter(function(m){return m.userData.office==null});
    offG.children.slice().forEach(function(c){offG.remove(c);c.traverse(function(n){if(n.geometry&&!n.isSprite)n.geometry.dispose();if(n.material&&n.material.map){n.material.map.dispose();n.material.dispose()}})});
    list.forEach(function(o2){var g=new THREE.Group();g.position.copy(P(o2.x,o2.y));offG.add(g);buildOffice(g,o2)});wake()}
  // 소품
  var trunkG=new THREE.CylinderGeometry(.13,.18,.8,6),leafG=new THREE.IcosahedronGeometry(.85,0),leafG2=new THREE.IcosahedronGeometry(.6,0);
  (function(){var T=[],e=H-.7,i;for(i=-H+1.5;i<=H-1.5;i+=3.6){T.push([i,-e]);T.push([-e,i]);}T.push([e,H-6]);
    
    T.forEach(function(t,i){if(Math.abs(t[0])<1.2||Math.abs(t[1])<1.2)return;var g=new THREE.Group();g.position.set(t[0],0,t[1]);scene.add(g);
      g.add(mesh(trunkG,M('#9A6A44'),0,.4,0));var l=mesh(leafG,M(['#5FB565','#4FA45E','#74C26A'][i%3],{flatShading:true}),0,1.25,0);l.rotation.y=i;g.add(l);
      g.add(mesh(leafG2,M(['#74C26A','#5FB565','#86CF77'][i%3],{flatShading:true}),.15,1.85,.05));g.scale.setScalar(.85+(i%3)*.15)})})();
  var benchSeat=new THREE.BoxGeometry(1.3,.1,.42),benchLeg=new THREE.BoxGeometry(.08,.32,.36),benchBack=new THREE.BoxGeometry(1.3,.32,.08);
  [45,135,225,315].forEach(function(a){var r=a*Math.PI/180,g=new THREE.Group();g.position.set(pc.x+Math.cos(r)*3.4,0,pc.z+Math.sin(r)*3.4);g.lookAt(pc.x,0,pc.z);scene.add(g);
    g.add(mesh(benchSeat,M('#C98A55'),0,.36,0));g.add(mesh(benchBack,M('#C98A55'),0,.62,-.2));g.add(mesh(benchLeg,M('#5A6B80'),-.55,.16,0));g.add(mesh(benchLeg,M('#5A6B80'),.55,.16,0))});
  var postG=new THREE.CylinderGeometry(.06,.08,1.9,6),bulbG=new THREE.SphereGeometry(.17,10,8);
  [[-5.4,-5.4],[5.4,-5.4],[-5.4,5.4],[5.4,5.4]].forEach(function(t){var p={x:t[0],z:t[1]};scene.add(mesh(postG,M('#3D4E66'),p.x,.95,p.z));scene.add(mesh(bulbG,M('#FFF1C2',{emissive:'#FFD66B',emissiveIntensity:.8}),p.x,1.95,p.z,0))});
  var fl=new THREE.InstancedMesh(new THREE.SphereGeometry(.11,6,4),M('#ffffff'),48),dm=new THREE.Object3D(),fc=new THREE.Color(),FCOL=['#FF8FB1','#FFD25E','#FFFFFF','#B79CFF','#FF9F6B'];
  for(var f=0;f<48;f++){var ang=f/48*Math.PI*2,rr=4.95+((f*37)%10)/16;dm.position.set(pc.x+Math.cos(ang)*rr,.12,pc.z+Math.sin(ang)*rr);if(Math.abs(Math.cos(ang))>.97||Math.abs(Math.sin(ang))>.97){dm.position.y=-1}dm.updateMatrix();fl.setMatrixAt(f,dm.matrix);fl.setColorAt(f,fc.set(FCOL[f%5]))}
  scene.add(fl);
  // 개울
  var stM=M('#58AEEE',{emissive:'#1E7BE6',emissiveIntensity:.2}),stG=new THREE.BoxGeometry(2.9,.07,1.3);streamM=stM;
  var bankM=M('#E9DCC0');for(var sz=-H-.4;sz<H-5.5;sz+=1.05){var sx=H-2.2+Math.sin(sz*.32)*.55;var bk=mesh(new THREE.BoxGeometry(3.6,.05,1.3),bankM,sx,.035,sz,2);bk.rotation.y=Math.cos(sz*.32)*.3;scene.add(bk);var sb=mesh(stG,stM,sx,.07,sz,2);sb.rotation.y=Math.cos(sz*.32)*.3;sb.userData.zone='pond';scene.add(sb);hit.push(sb);
    if(((sz*10)|0)%3===0)scene.add(mesh(new THREE.DodecahedronGeometry(.18,0),M('#B9B2A6',{flatShading:true}),sx-1.7,.12,sz+.3));if(((sz*10)|0)%4===1)scene.add(mesh(new THREE.ConeGeometry(.05,.55,4),M('#6E9E4E'),sx+1.6,.27,sz))}
  // 탭 표시
  var mark=mesh(new THREE.RingGeometry(.25,.4,20),new THREE.MeshBasicMaterial({color:'#1E7BE6',transparent:true,opacity:0,depthWrite:false}),0,.08,0,0);mark.rotation.x=-Math.PI/2;scene.add(mark);var markT=0;
  // 캐릭터
  var cols=o.cols,skin=M('#FFE1C4'),black=M('#2B2B2B'),white=M('#FFFFFF'),pants=M('#3A4A5E');
  var gLeg=new THREE.BoxGeometry(.21,.5,.23),gBody=new THREE.BoxGeometry(.64,.68,.42),gApr=new THREE.BoxGeometry(.5,.56,.04),gArm=new THREE.BoxGeometry(.17,.54,.19),gHand=new THREE.BoxGeometry(.16,.15,.17),
    gHead=new THREE.SphereGeometry(.45,16,12),gEye=new THREE.BoxGeometry(.075,.12,.04),gHalf=new THREE.SphereGeometry(.48,16,8,0,Math.PI*2,0,Math.PI/2),gCap=new THREE.BoxGeometry(.84,.26,.84),gBrim=new THREE.BoxGeometry(.5,.06,.42),gRim=new THREE.TorusGeometry(.48,.05,6,20),gCheek=new THREE.SphereGeometry(.07,6,4),gHair=new THREE.BoxGeometry(.9,.3,.9),gBlob=new THREE.CircleGeometry(.5,16);
  var blobM=new THREE.MeshBasicMaterial({color:'#000000',transparent:true,opacity:.12,depthWrite:false});
  var A={},speed=3.0;
  function build(a){var L=o.parse(a.look),c=cols[L.c],c2=cols[(L.c+3)%8],g=a.g;while(g.children.length)g.remove(g.children[0]);
    var op=a.away?{transparent:true,opacity:.5}:null,mat=function(col){return op?new THREE.MeshLambertMaterial(Object.assign({color:col},op)):M(col)};
    var cm=mat(c),sk=op?mat('#FFE1C4'):skin;a.legs=[];a.arms=[];
    var bl=new THREE.Mesh(gBlob,blobM);bl.rotation.x=-Math.PI/2;bl.position.y=.02;g.add(bl);
    [-.14,.14].forEach(function(x){var p=new THREE.Group();p.position.set(x,.5,0);p.add(mesh(gLeg,op?mat('#4B5A7A'):pants,0,-.25,0));g.add(p);a.legs.push(p)});
    g.add(mesh(gBody,cm,0,.84,0));g.add(mesh(gApr,op?mat('#ffffff'):white,0,.8,.22,0));g.add(mesh(new THREE.BoxGeometry(.14,.1,.02),cm,0,.88,.245,0));
    [-1,1].forEach(function(s){var p=new THREE.Group();p.position.set(s*.42,1.12,0);p.add(mesh(gArm,cm,0,-.25,0,0));p.add(mesh(gHand,L.i===5?mat('#F4C22F'):sk,0,-.58,0,0));g.add(p);a.arms.push(p)});
    g.add(mesh(gHead,sk,0,1.62,0));
    [-1,1].forEach(function(s){g.add(mesh(gEye,op?mat('#2B2B2B'):black,s*.16,1.66,.42,0));g.add(mesh(gCheek,mat('#FFB0B0'),s*.27,1.54,.36,0))});
    g.add(mesh(new THREE.BoxGeometry(.14,.04,.03),op?mat('#2B2B2B'):black,0,1.5,.44,0));
    if(L.h===0){g.add(mesh(gCap,cm,0,1.98,-.02,0));g.add(mesh(gBrim,mat(c2),0,1.88,.5,0))}
    else if(L.h===1){var bn=mesh(gHalf,mat(c2),0,1.7,0,0);bn.scale.set(1,.85,1);g.add(bn);var kn=mesh(new THREE.ConeGeometry(.13,.34,6),mat(c2),0,1.72,-.48,0);kn.rotation.x=-1.9;g.add(kn)}
    else if(L.h===2){g.add(mesh(gHalf,mat('#FFC83D'),0,1.72,0,0));var rm=mesh(gRim,mat('#EAA912'),0,1.73,0,0);rm.rotation.x=Math.PI/2;g.add(rm);g.add(mesh(new THREE.BoxGeometry(.1,.1,.5),mat('#EAA912'),0,2.18,0,0))}
    else{g.add(mesh(gHair,mat('#3A2A20'),0,1.98,-.03,0));g.add(mesh(new THREE.BoxGeometry(.9,.5,.2),mat('#3A2A20'),0,1.74,-.38,0))}
    var hand=a.arms[1],it=null;
    if(L.i===1)it=mesh(new THREE.BoxGeometry(.26,.14,.18),mat('#FFD43B'),0,-.55,.08,0);
    else if(L.i===2){it=new THREE.Group();it.add(mesh(new THREE.CylinderGeometry(.17,.13,.26,10),mat('#2F86E8'),0,0,0,0));it.add(mesh(new THREE.TorusGeometry(.15,.02,4,12,Math.PI),mat('#5A6B80'),0,.12,0,0));it.position.set(0,-.66,.06)}
    else if(L.i===3){it=new THREE.Group();it.add(mesh(new THREE.CylinderGeometry(.035,.035,1.1,6),mat('#B07B4F'),0,0,0,0));it.add(mesh(new THREE.BoxGeometry(.3,.18,.1),mat('#F2C94C'),0,-.58,0,0));it.position.set(0,-.4,.12)}
    else if(L.i===4){it=new THREE.Group();it.add(mesh(new THREE.CylinderGeometry(.09,.1,.3,8),mat('#FFFFFF'),0,0,0,0));it.add(mesh(new THREE.BoxGeometry(.12,.1,.16),mat('#2FB37A'),0,.19,.04,0));it.position.set(0,-.62,.06)}
    if(it)hand.add(it);
    a.spark=null;if(L.i===6){a.spark=mesh(new THREE.OctahedronGeometry(.14,0),M('#FFD43B',{emissive:'#FFB800',emissiveIntensity:.6}),.5,2.45,0,0);g.add(a.spark)}
    g.traverse(function(n){if(n.isMesh)n.userData.who=a.id});a.hitM=[];g.traverse(function(n){if(n.isMesh)a.hitM.push(n)});a.built=a.look+(a.away?'a':'')}
  function avatar(id){var a={id:id,g:new THREE.Group(),t:new THREE.Vector3(),moving:false,ph:Math.random()*6};a.g.scale.setScalar(.52);scene.add(a.g);
    a.lb=document.createElement('div');a.lb.className='lb3';a.lb.innerHTML='<span class="nm" data-who=""></span><span class="tt"></span>';a.lb.firstChild.setAttribute('data-who',id);lab.appendChild(a.lb);A[id]=a;return a}
  function sync(list){var seen={};list.forEach(function(p){var a=A[p.id]||avatar(p.id);seen[p.id]=1;a.look=p.look;a.away=!!p.away;
      if(a.built!==p.look+(a.away?'a':''))build(a);
      var t=P(p.x,p.y);if(!a.placed){a.g.position.copy(t);a.placed=1;a.g.rotation.y=Math.atan2(pc.x-t.x,pc.z-t.z)}a.t.copy(t);
      var nmE=a.lb.querySelector('.nm');if(nmE.textContent!==p.name){nmE.textContent=p.name;a.lw=0}var tt=a.lb.querySelector('.tt');if(tt.textContent!==(p.title||'')){tt.textContent=p.title||'';a.lw=0}tt.hidden=!p.title;
      a.lb.classList.toggle('me',!!p.me);a.lb.classList.toggle('away',!!p.away);a.me=!!p.me});
    Object.keys(A).forEach(function(id){if(!seen[id]){scene.remove(A[id].g);A[id].lb.remove();delete A[id]}});wake()}
  function go(id,x,y){var a=A[id];if(!a)return 0;a.t.copy(P(x,y));var d=a.t.distanceTo(a.g.position);wake();return Math.round(d/speed*1000)}
  function say(id,t){var a=A[id];if(!a)return;var o2=a.lb.querySelector('.say');if(o2)o2.remove();var b=document.createElement('div');b.className='say';b.textContent=t;a.lb.insertBefore(b,a.lb.firstChild);setTimeout(function(){b.remove()},6500);wake()}
  function emo(id,e){var a=A[id];if(!a)return;var b=document.createElement('div');b.className='emo';b.textContent=e;a.lb.appendChild(b);setTimeout(function(){b.remove()},1700);a.jump=1;wake()}
  // 입력
  var view=o.view==='top'||o.view==='fp'?o.view:'near',nZoom=.46,fYaw=0,fLast=-9,fLook=new THREE.Vector3();var ray=new THREE.Raycaster(),v2=new THREE.Vector2(),down=null,ptrs={},pinch=null,yaw=0,zoom=1,base=dir.clone();window.__b3=base;fit();
  canvas.addEventListener('pointerdown',function(e){ptrs[e.pointerId]={x:e.clientX,y:e.clientY};var ks=Object.keys(ptrs);
    if(ks.length===2){var a=ptrs[ks[0]],b=ptrs[ks[1]];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),z:view==='near'?nZoom:zoom};down=null}else{down={x:e.clientX,y:e.clientY,yaw:yaw,mv:0}}});
  canvas.addEventListener('pointermove',function(e){var pv=ptrs[e.pointerId];if(!pv)return;var dx=e.clientX-pv.x,dy=e.clientY-pv.y;ptrs[e.pointerId]={x:e.clientX,y:e.clientY};var ks=Object.keys(ptrs);
    if(ks.length===2&&pinch){var a=ptrs[ks[0]],b=ptrs[ks[1]];var zz=pinch.z*pinch.d/Math.max(1,Math.hypot(a.x-b.x,a.y-b.y));if(view==='near')nZoom=Math.max(.24,Math.min(1,zz));else zoom=Math.max(.55,Math.min(2.2,zz));wake();return}
    if(down){down.mv+=Math.abs(dx)+Math.abs(dy);if(down.mv>12){if(view==='fp'){fYaw+=dx*.007;fLast=clock}else yaw+=dx*.008;wake()}}});
  function upP(e){delete ptrs[e.pointerId];if(Object.keys(ptrs).length<2)pinch=null}
  canvas.addEventListener('pointercancel',function(e){upP(e);down=null});
  canvas.addEventListener('wheel',function(e){e.preventDefault();var f=e.deltaY>0?1.08:.93;if(view==='near')nZoom=Math.max(.24,Math.min(1,nZoom*f));else zoom=Math.max(.55,Math.min(2.2,zoom*f));wake()},{passive:false});
  canvas.addEventListener('pointerup',function(e){upP(e);if(!down||down.mv>12){down=null;return}down=null;var r=canvas.getBoundingClientRect();
    v2.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(v2,cam);
    var av=[];Object.keys(A).forEach(function(k){if(!A[k].me)av=av.concat(A[k].hitM)});var h=ray.intersectObjects(av,false);if(h.length){o.onPerson(h[0].object.userData.who);return}
    h=ray.intersectObjects(hit,false);if(!h.length)return;var ob=h[0].object;
    if(ob.userData.boat!=null){o.onBoat&&o.onBoat(ob.userData.boat);return}
    if(ob.userData.zone){o.onZone(ob.userData.zone);return}
    if(ob.userData.office!=null){o.onOffice&&o.onOffice(ob.userData.office);return}
    var q=toPct(h[0].point);if(Math.hypot(h[0].point.x-pc.x,h[0].point.z-pc.z)<1.7){var ang=Math.atan2(h[0].point.z-pc.z,h[0].point.x-pc.x);q=toPct({x:pc.x+Math.cos(ang)*1.9,z:pc.z+Math.sin(ang)*1.9})}
    mark.position.set(h[0].point.x,.09,h[0].point.z);markT=1;o.onGround(q.x,q.y)});
  lab.addEventListener('click',function(e){var n=e.target.closest('.nm');if(n)o.onPerson(n.getAttribute('data-who'))});
  // 그리기
  var raf=0,last=0,vis=true,awake=3,fr=0,ft0=0,slowChecked=false,tmp=new THREE.Vector3(),clock=0;
  function setView(v){view=v==='top'||v==='fp'?v:'near';if(view==='top')zoom=1;var fp=view==='fp';cam.fov=fp?70:30;cam.near=fp?.1:1;cam.far=fp?90:320;cam.updateProjectionMatrix();scene.fog.near=fp?22:120;scene.fog.far=fp?70:240;regG.visible=!fp;for(var k in A)if(A[k].me){A[k].g.visible=!fp;if(fp)fYaw=A[k].g.rotation.y}wake()}
  function wake(){awake=Math.max(awake,1.5);if(!raf&&vis&&!document.hidden)raf=requestAnimationFrame(loop)}
  function loop(now){raf=0;if(!vis||document.hidden)return;var dt=Math.min(.05,(now-(last||now))/1000);
    if(last&&now-last<30){raf=requestAnimationFrame(loop);return}last=now;clock+=dt;
    var any=false,meA=null,meMoving=false;
    Object.keys(A).forEach(function(k){var a=A[k],g=a.g;if(a.me)meA=a;tmp.copy(a.t).sub(g.position);tmp.y=0;var d=tmp.length();
      if(d>.05){any=true;if(a.me)meMoving=true;var st=Math.min(d,speed*dt);tmp.normalize();g.position.addScaledVector(tmp,st);var ry=Math.atan2(tmp.x,tmp.z),cur=g.rotation.y,df=((ry-cur+Math.PI*3)%(Math.PI*2))-Math.PI;g.rotation.y=cur+df*Math.min(1,dt*12);
        a.ph+=dt*11;var s=Math.sin(a.ph)*.7;a.legs[0].rotation.x=s;a.legs[1].rotation.x=-s;a.arms[0].rotation.x=-s*.8;a.arms[1].rotation.x=s*.8;g.position.y=Math.abs(Math.sin(a.ph))*.03}
      else{a.legs[0].rotation.x*=.8;a.legs[1].rotation.x*=.8;a.arms[0].rotation.x*=.8;a.arms[1].rotation.x*=.8;g.position.y=Math.sin(clock*2+a.ph)*.015}
      if(a.jump){a.jump+=dt*4;g.position.y+=Math.sin(Math.min(Math.PI,a.jump-1)*1)*.18;if(a.jump>1+Math.PI/1){a.jump=0}any=true}
      if(a.spark){a.spark.rotation.y+=dt*3;a.spark.position.y=2.45+Math.sin(clock*3)*.06}});
    spout.scale.setScalar(1+Math.sin(clock*4)*.08);if(streamM)streamM.emissiveIntensity=.18+Math.sin(clock*2.4)*.06;if(boatTick())wake();fishTick();petTick(dt);if(pondW){pondW.material.emissiveIntensity=.2+Math.sin(clock*1.7)*.05;var fp=(clock%7)/1.1;if(fp<1){fishJ.position.y=.2+Math.sin(fp*Math.PI)*.9;fishJ.rotation.z=(fp-.5)*2.4}else fishJ.position.y=-1}water.material.emissiveIntensity=.16+Math.sin(clock*2)*.04;
    if(markT>0){markT-=dt*1.6;mark.material.opacity=Math.max(0,markT)*.8;mark.scale.setScalar(1+(1-markT)*.8);any=true}
    var tl=(view==='near'&&meA)?tmp.set(meA.g.position.x,0,meA.g.position.z):tmp.set(0,0,meA&&meA.g.position.z>H?6:0);look.lerp(tl,Math.min(1,dt*(view==='near'?3:2)));
    if(view==='fp'&&meA){var mp=meA.g.position;meA.g.visible=false;if(meMoving&&clock-fLast>1.2){var dfy=((meA.g.rotation.y-fYaw+Math.PI*3)%(Math.PI*2))-Math.PI;fYaw+=dfy*Math.min(1,dt*3);any=true}
      cam.position.set(mp.x-Math.sin(fYaw)*.25,.78,mp.z-Math.cos(fYaw)*.25);fLook.set(mp.x+Math.sin(fYaw)*6,.55,mp.z+Math.cos(fYaw)*6);cam.lookAt(fLook)}
    else{dir.copy(base).applyAxisAngle(UP,yaw);cam.position.copy(look).addScaledVector(dir,dist*(view==='near'?nZoom:zoom));cam.lookAt(look)}
    renderer.render(scene,cam);
    var rw=cw,rh=ch,LB=[];Object.keys(A).forEach(function(k){var a=A[k];tmp.copy(a.g.position);tmp.y+=1.45;tmp.project(cam);if(!a.lw){a.lw=Math.max(a.lb.querySelector('.nm').offsetWidth,a.lb.querySelector('.tt').offsetWidth)||60;a.lh=(a.lb.querySelector('.nm').offsetHeight+a.lb.querySelector('.tt').offsetHeight)||30}a.lb.style.visibility=tmp.z>1?'hidden':'';if(tmp.z>1)return;LB.push({a:a,x:(tmp.x+1)/2*rw,y:(1-tmp.y)/2*rh,z:tmp.z})});
    LB.sort(function(p,q){return (q.a.me?1:0)-(p.a.me?1:0)||p.z-q.z});var placed=[];
    LB.forEach(function(L){var w=L.a.lw+6,h=L.a.lh,y=L.y;for(var t=0;t<4;t++){var hitb=placed.some(function(b){return Math.abs(b.x-L.x)<(b.w+w)/2&&y>b.y-b.h&&y-h<b.y});if(!hitb)break;y-=h*.55}
      placed.push({x:L.x,y:y,w:w,h:h});L.a.lb.style.transform='translate('+L.x.toFixed(1)+'px,'+y.toFixed(1)+'px) translate(-50%,-100%)';L.a.lb.style.zIndex=L.a.me?999:Math.round((1-L.z)*900)});
    if(!slowChecked){fr++;if(fr===20)ft0=now;if(fr===80){slowChecked=true;var avg=(now-ft0)/60;if(avg>110&&o.onSlow){o.onSlow();return}}}
    awake-=dt;if(any)awake=Math.max(awake,.6);
    raf=requestAnimationFrame(loop);if(awake<=0&&!any){cancelAnimationFrame(raf);raf=0;slowIdle()}}
  var idleT=0;function slowIdle(){clearTimeout(idleT);idleT=setTimeout(function(){awake=.4;wake()},140)}
  var io=window.IntersectionObserver?new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)wake()}):null;if(io)io.observe(el);
  function onVis(){if(!document.hidden)wake()}document.addEventListener('visibilitychange',onVis);
  var ro=window.ResizeObserver?new ResizeObserver(function(){var w=el.clientWidth,h=el.clientHeight;if(!w||!h||(w===cw&&h===ch))return;cw=w;ch=h;renderer.setSize(cw,ch,false);fit();wake()}):null;if(ro)ro.observe(el);
  wake();
  [['cat',-7.5,5.5],['dog',6.5,7],['hen',-3,-15.5],['hen',-2.2,-16.2],['bun',-6,15],['cat2',9,-9],['dog',-15,1.5]].forEach(function(q){pet(q[0],q[1],q[2])});
  return {sync:sync,go:go,say:say,emo:emo,offices:offices,regions:regions,boats:boats,setView:setView,mode:'3d',destroy:function(){cancelAnimationFrame(raf);clearTimeout(idleT);if(io)io.disconnect();if(ro)ro.disconnect();document.removeEventListener('visibilitychange',onVis);
    scene.traverse(function(n){if(n.geometry)n.geometry.dispose();if(n.material){(Array.isArray(n.material)?n.material:[n.material]).forEach(function(m){if(m.map)m.map.dispose();m.dispose()})}});renderer.dispose();try{renderer.forceContextLoss()}catch(e){}canvas.remove();lab.remove();fx1.remove()}};
};

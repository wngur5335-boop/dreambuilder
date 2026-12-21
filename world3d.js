/* 청소업 드림빌더 광장: 3D 마을 (three.js) */
window.DBWorld3D=function(THREE,o){
  var S=20,PC={x:50,y:44};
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
  scene.fog=new THREE.Fog('#F4E7EE',72,130);
  var UP=new THREE.Vector3(0,1,0);var cam=new THREE.PerspectiveCamera(30,cw/ch,1,220),look=new THREE.Vector3(0,0,0),dir=new THREE.Vector3(.2,1.12,1).normalize(),dist=60;
  function fit(){var a=cw/ch,v=cam.fov*Math.PI/360,hh=Math.atan(Math.tan(v)*a);dist=Math.max(11.6/Math.tan(hh),10.2/Math.tan(v));cam.aspect=a;cam.updateProjectionMatrix()}
  fit();
  scene.add(new THREE.HemisphereLight('#FFF9F2','#D6BBB3',1.3));
  var sun=new THREE.DirectionalLight('#FFF0DC',1.55);sun.position.set(9,20,7);sun.castShadow=true;
  var sm=o.lite?512:1024;sun.shadow.mapSize.set(sm,sm);var sc=sun.shadow.camera;sc.left=-16;sc.right=16;sc.top=16;sc.bottom=-16;sc.near=1;sc.far=60;sun.shadow.bias=-.0015;
  scene.add(sun);
  var MC={};function M(c,x){var k=c+(x?JSON.stringify(x):'');if(!MC[k])MC[k]=new THREE.MeshLambertMaterial(Object.assign({color:c},x||{}));return MC[k]}
  var GC={};function G(k,f){return GC[k]||(GC[k]=f())}
  function mesh(g,m,x,y,z,sh){var n=new THREE.Mesh(g,m);n.position.set(x||0,y||0,z||0);if(sh!==0){n.castShadow=sh!==2;n.receiveShadow=true}return n}
  var hit=[];
  // 땅
  var ground=new THREE.Mesh(new THREE.BoxGeometry(S+1.6,1.4,S+1.6),[M('#C99F72'),M('#C99F72'),M('#B9E296'),M('#9A7553'),M('#C99F72'),M('#C99F72')]);
  ground.position.y=-.7;ground.receiveShadow=true;ground.userData.ground=1;scene.add(ground);hit.push(ground);
  var under=mesh(new THREE.BoxGeometry(S+.6,1.2,S+.6),M('#B48A61'),0,-1.9,0,0);scene.add(under);
  function slab(w,d,x,z,c){var s=mesh(new THREE.BoxGeometry(w,.06,d),M(c),x,.03,z,2);s.userData.ground=1;scene.add(s);hit.push(s)}
  slab(S+1.6,1,0,P(0,24.6).z,'#F6EEDD');slab(S+1.6,1,0,P(0,74.6).z,'#F6EEDD');slab(1,S+1.6,P(34.1,0).x,0,'#F6EEDD');slab(1,S+1.6,P(66.1,0).x,0,'#F6EEDD');
  var pc=P(PC.x,PC.y);
  var plaza=mesh(new THREE.CylinderGeometry(3.1,3.1,.09,28),M('#FBF7EE'),pc.x,.05,pc.z,2);plaza.userData.ground=1;scene.add(plaza);hit.push(plaza);
  var rim=mesh(new THREE.TorusGeometry(3.1,.07,6,40),M('#D9C9A8'),pc.x,.1,pc.z,0);rim.rotation.x=Math.PI/2;scene.add(rim);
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
  function sign(g,t1,t2,y,gold){var s=signTex(t1,t2,gold),sp=new THREE.Sprite(new THREE.SpriteMaterial({map:s.t,transparent:true,depthWrite:false}));var hgt=t2?1.45:1.05;sp.scale.set(hgt*s.a,hgt,1);sp.position.y=y;sp.renderOrder=5;g.add(sp);return sp}
  var COL={toilet:['#A6D6F7','#1E7BE6'],floor:['#F8DCAE','#E2863A'],sten:['#DCE3EC','#62748C'],glass:['#C2ECF3','#13A3B5'],fabric:['#F7CADA','#D6577F'],chem:['#D6F0C2','#3B9E4A'],tool:['#E6D5F7','#7A5AF0'],biz:['#FCE7A2','#C99700'],etc:['#F1E1CF','#AE774A']};
  var B={};
  (o.zones||[]).forEach(function(z){var g=new THREE.Group(),p=P(z.x,z.y);g.position.copy(p);scene.add(g);g.lookAt(pc.x,0,pc.z);B[z.id]=g;
    function tag(n){n.userData.zone=z.id;hit.push(n);return n}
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
  // 소품
  var trunkG=new THREE.CylinderGeometry(.13,.18,.8,6),leafG=new THREE.IcosahedronGeometry(.85,0),leafG2=new THREE.IcosahedronGeometry(.6,0);
  [[4,23],[96,23],[4,74],[96,74],[31,96],[69,96],[32,3],[68,3],[3,49],[97,49]].forEach(function(t,i){var p=P(t[0],t[1]),g=new THREE.Group();g.position.copy(p);scene.add(g);
    g.add(mesh(trunkG,M('#9A6A44'),0,.4,0));var l=mesh(leafG,M(['#5FB565','#4FA45E','#74C26A'][i%3],{flatShading:true}),0,1.25,0);l.rotation.y=i;g.add(l);
    var l2=mesh(leafG2,M(['#74C26A','#5FB565','#86CF77'][i%3],{flatShading:true}),.15,1.85,.05);g.add(l2);g.scale.setScalar(.9+(i%3)*.12)});
  var benchSeat=new THREE.BoxGeometry(1.3,.1,.42),benchLeg=new THREE.BoxGeometry(.08,.32,.36),benchBack=new THREE.BoxGeometry(1.3,.32,.08);
  [45,135,225,315].forEach(function(a){var r=a*Math.PI/180,g=new THREE.Group();g.position.set(pc.x+Math.cos(r)*2.35,0,pc.z+Math.sin(r)*2.35);g.lookAt(pc.x,0,pc.z);scene.add(g);
    g.add(mesh(benchSeat,M('#C98A55'),0,.36,0));g.add(mesh(benchBack,M('#C98A55'),0,.62,-.2));g.add(mesh(benchLeg,M('#5A6B80'),-.55,.16,0));g.add(mesh(benchLeg,M('#5A6B80'),.55,.16,0))});
  var postG=new THREE.CylinderGeometry(.06,.08,1.9,6),bulbG=new THREE.SphereGeometry(.17,10,8);
  [[36.5,22],[63.5,22],[36.5,71.5],[63.5,71.5]].forEach(function(t){var p=P(t[0],t[1]);scene.add(mesh(postG,M('#3D4E66'),p.x,.95,p.z));scene.add(mesh(bulbG,M('#FFF1C2',{emissive:'#FFD66B',emissiveIntensity:.8}),p.x,1.95,p.z,0))});
  var fl=new THREE.InstancedMesh(new THREE.SphereGeometry(.11,6,4),M('#ffffff'),48),dm=new THREE.Object3D(),fc=new THREE.Color(),FCOL=['#FF8FB1','#FFD25E','#FFFFFF','#B79CFF','#FF9F6B'];
  for(var f=0;f<48;f++){var ang=f/48*Math.PI*2,rr=3.35+((f*37)%10)/16;dm.position.set(pc.x+Math.cos(ang)*rr,.12,pc.z+Math.sin(ang)*rr);if(Math.abs(Math.cos(ang))>.93||Math.abs(Math.sin(ang))>.93){dm.position.y=-1}dm.updateMatrix();fl.setMatrixAt(f,dm.matrix);fl.setColorAt(f,fc.set(FCOL[f%5]))}
  scene.add(fl);
  // 탭 표시
  var mark=mesh(new THREE.RingGeometry(.25,.4,20),new THREE.MeshBasicMaterial({color:'#1E7BE6',transparent:true,opacity:0,depthWrite:false}),0,.08,0,0);mark.rotation.x=-Math.PI/2;scene.add(mark);var markT=0;
  // 캐릭터
  var cols=o.cols,skin=M('#FFE1C4'),black=M('#2B2B2B'),white=M('#FFFFFF'),pants=M('#3A4A5E');
  var gLeg=new THREE.BoxGeometry(.21,.5,.23),gBody=new THREE.BoxGeometry(.64,.68,.42),gApr=new THREE.BoxGeometry(.5,.56,.04),gArm=new THREE.BoxGeometry(.17,.54,.19),gHand=new THREE.BoxGeometry(.16,.15,.17),
    gHead=new THREE.SphereGeometry(.45,16,12),gEye=new THREE.BoxGeometry(.075,.12,.04),gHalf=new THREE.SphereGeometry(.48,16,8,0,Math.PI*2,0,Math.PI/2),gCap=new THREE.BoxGeometry(.84,.26,.84),gBrim=new THREE.BoxGeometry(.5,.06,.42),gRim=new THREE.TorusGeometry(.48,.05,6,20),gCheek=new THREE.SphereGeometry(.07,6,4),gHair=new THREE.BoxGeometry(.9,.3,.9),gBlob=new THREE.CircleGeometry(.5,16);
  var blobM=new THREE.MeshBasicMaterial({color:'#000000',transparent:true,opacity:.12,depthWrite:false});
  var A={},speed=3.6;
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
  function avatar(id){var a={id:id,g:new THREE.Group(),t:new THREE.Vector3(),moving:false,ph:Math.random()*6};a.g.scale.setScalar(1.3);scene.add(a.g);
    a.lb=document.createElement('div');a.lb.className='lb3';a.lb.innerHTML='<span class="nm" data-who=""></span><span class="tt"></span>';a.lb.firstChild.setAttribute('data-who',id);lab.appendChild(a.lb);A[id]=a;return a}
  function sync(list){var seen={};list.forEach(function(p){var a=A[p.id]||avatar(p.id);seen[p.id]=1;a.look=p.look;a.away=!!p.away;
      if(a.built!==p.look+(a.away?'a':''))build(a);
      var t=P(p.x,p.y);if(!a.placed){a.g.position.copy(t);a.placed=1;a.g.rotation.y=Math.atan2(pc.x-t.x,pc.z-t.z)}a.t.copy(t);
      a.lb.querySelector('.nm').textContent=p.name;var tt=a.lb.querySelector('.tt');tt.textContent=p.title||'';tt.hidden=!p.title;
      a.lb.classList.toggle('me',!!p.me);a.lb.classList.toggle('away',!!p.away);a.me=!!p.me});
    Object.keys(A).forEach(function(id){if(!seen[id]){scene.remove(A[id].g);A[id].lb.remove();delete A[id]}});wake()}
  function go(id,x,y){var a=A[id];if(!a)return 0;a.t.copy(P(x,y));var d=a.t.distanceTo(a.g.position);wake();return Math.round(d/speed*1000)}
  function say(id,t){var a=A[id];if(!a)return;var o2=a.lb.querySelector('.say');if(o2)o2.remove();var b=document.createElement('div');b.className='say';b.textContent=t;a.lb.insertBefore(b,a.lb.firstChild);setTimeout(function(){b.remove()},6500);wake()}
  function emo(id,e){var a=A[id];if(!a)return;var b=document.createElement('div');b.className='emo';b.textContent=e;a.lb.appendChild(b);setTimeout(function(){b.remove()},1700);a.jump=1;wake()}
  // 입력
  var ray=new THREE.Raycaster(),v2=new THREE.Vector2(),down=null,ptrs={},pinch=null,yaw=0,zoom=1,base=dir.clone();
  canvas.addEventListener('pointerdown',function(e){ptrs[e.pointerId]={x:e.clientX,y:e.clientY};var ks=Object.keys(ptrs);
    if(ks.length===2){var a=ptrs[ks[0]],b=ptrs[ks[1]];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),z:zoom};down=null}else{down={x:e.clientX,y:e.clientY,yaw:yaw,mv:0}}});
  canvas.addEventListener('pointermove',function(e){var pv=ptrs[e.pointerId];if(!pv)return;var dx=e.clientX-pv.x,dy=e.clientY-pv.y;ptrs[e.pointerId]={x:e.clientX,y:e.clientY};var ks=Object.keys(ptrs);
    if(ks.length===2&&pinch){var a=ptrs[ks[0]],b=ptrs[ks[1]];zoom=Math.max(.6,Math.min(1.45,pinch.z*pinch.d/Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))));wake();return}
    if(down){down.mv+=Math.abs(dx)+Math.abs(dy);if(down.mv>12){yaw-=dx*.008;wake()}}});
  function upP(e){delete ptrs[e.pointerId];if(Object.keys(ptrs).length<2)pinch=null}
  canvas.addEventListener('pointercancel',function(e){upP(e);down=null});
  canvas.addEventListener('wheel',function(e){e.preventDefault();zoom=Math.max(.6,Math.min(1.45,zoom*(e.deltaY>0?1.08:.93)));wake()},{passive:false});
  canvas.addEventListener('pointerup',function(e){upP(e);if(!down||down.mv>12){down=null;return}down=null;var r=canvas.getBoundingClientRect();
    v2.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(v2,cam);
    var av=[];Object.keys(A).forEach(function(k){if(!A[k].me)av=av.concat(A[k].hitM)});var h=ray.intersectObjects(av,false);if(h.length){o.onPerson(h[0].object.userData.who);return}
    h=ray.intersectObjects(hit,false);if(!h.length)return;var ob=h[0].object;
    if(ob.userData.zone){o.onZone(ob.userData.zone);return}
    var q=toPct(h[0].point);if(Math.hypot(h[0].point.x-pc.x,h[0].point.z-pc.z)<1.7){var ang=Math.atan2(h[0].point.z-pc.z,h[0].point.x-pc.x);q=toPct({x:pc.x+Math.cos(ang)*1.9,z:pc.z+Math.sin(ang)*1.9})}
    mark.position.set(h[0].point.x,.09,h[0].point.z);markT=1;o.onGround(q.x,q.y)});
  lab.addEventListener('click',function(e){var n=e.target.closest('.nm');if(n)o.onPerson(n.getAttribute('data-who'))});
  // 그리기
  var raf=0,last=0,vis=true,awake=3,fr=0,ft0=0,slowChecked=false,tmp=new THREE.Vector3(),clock=0;
  function wake(){awake=Math.max(awake,1.5);if(!raf&&vis&&!document.hidden)raf=requestAnimationFrame(loop)}
  function loop(now){raf=0;if(!vis||document.hidden)return;var dt=Math.min(.05,(now-(last||now))/1000);
    if(last&&now-last<30){raf=requestAnimationFrame(loop);return}last=now;clock+=dt;
    var any=false,meA=null;
    Object.keys(A).forEach(function(k){var a=A[k],g=a.g;if(a.me)meA=a;tmp.copy(a.t).sub(g.position);tmp.y=0;var d=tmp.length();
      if(d>.05){any=true;var st=Math.min(d,speed*dt);tmp.normalize();g.position.addScaledVector(tmp,st);var ry=Math.atan2(tmp.x,tmp.z),cur=g.rotation.y,df=((ry-cur+Math.PI*3)%(Math.PI*2))-Math.PI;g.rotation.y=cur+df*Math.min(1,dt*12);
        a.ph+=dt*11;var s=Math.sin(a.ph)*.7;a.legs[0].rotation.x=s;a.legs[1].rotation.x=-s;a.arms[0].rotation.x=-s*.8;a.arms[1].rotation.x=s*.8;g.position.y=Math.abs(Math.sin(a.ph))*.06}
      else{a.legs[0].rotation.x*=.8;a.legs[1].rotation.x*=.8;a.arms[0].rotation.x*=.8;a.arms[1].rotation.x*=.8;g.position.y=Math.sin(clock*2+a.ph)*.015}
      if(a.jump){a.jump+=dt*4;g.position.y+=Math.sin(Math.min(Math.PI,a.jump-1)*1)*.35;if(a.jump>1+Math.PI/1){a.jump=0}any=true}
      if(a.spark){a.spark.rotation.y+=dt*3;a.spark.position.y=2.45+Math.sin(clock*3)*.06}});
    spout.scale.setScalar(1+Math.sin(clock*4)*.08);water.material.emissiveIntensity=.16+Math.sin(clock*2)*.04;
    if(markT>0){markT-=dt*1.6;mark.material.opacity=Math.max(0,markT)*.8;mark.scale.setScalar(1+(1-markT)*.8);any=true}
    var tl=meA?tmp.set(meA.g.position.x*.22,0,meA.g.position.z*.18):tmp.set(0,0,0);look.lerp(tl,Math.min(1,dt*2));
    dir.copy(base).applyAxisAngle(UP,yaw);cam.position.copy(look).addScaledVector(dir,dist*zoom);cam.lookAt(look);
    renderer.render(scene,cam);
    var rw=cw,rh=ch;Object.keys(A).forEach(function(k){var a=A[k];tmp.copy(a.g.position);tmp.y+=3.2;tmp.project(cam);a.lb.style.transform='translate('+((tmp.x+1)/2*rw).toFixed(1)+'px,'+((1-tmp.y)/2*rh).toFixed(1)+'px) translate(-50%,-100%)';a.lb.style.zIndex=Math.round((1-tmp.z)*1000)});
    if(!slowChecked){fr++;if(fr===20)ft0=now;if(fr===80){slowChecked=true;var avg=(now-ft0)/60;if(avg>110&&o.onSlow){o.onSlow();return}}}
    awake-=dt;if(any)awake=Math.max(awake,.6);
    raf=requestAnimationFrame(loop);if(awake<=0&&!any){cancelAnimationFrame(raf);raf=0;slowIdle()}}
  var idleT=0;function slowIdle(){clearTimeout(idleT);idleT=setTimeout(function(){awake=.4;wake()},140)}
  var io=window.IntersectionObserver?new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)wake()}):null;if(io)io.observe(el);
  function onVis(){if(!document.hidden)wake()}document.addEventListener('visibilitychange',onVis);
  var ro=window.ResizeObserver?new ResizeObserver(function(){var w=el.clientWidth,h=el.clientHeight;if(!w||!h||(w===cw&&h===ch))return;cw=w;ch=h;renderer.setSize(cw,ch,false);fit();wake()}):null;if(ro)ro.observe(el);
  wake();
  return {sync:sync,go:go,say:say,emo:emo,mode:'3d',destroy:function(){cancelAnimationFrame(raf);clearTimeout(idleT);if(io)io.disconnect();if(ro)ro.disconnect();document.removeEventListener('visibilitychange',onVis);
    scene.traverse(function(n){if(n.geometry)n.geometry.dispose();if(n.material){(Array.isArray(n.material)?n.material:[n.material]).forEach(function(m){if(m.map)m.map.dispose();m.dispose()})}});renderer.dispose();try{renderer.forceContextLoss()}catch(e){}canvas.remove();lab.remove();fx1.remove()}};
};

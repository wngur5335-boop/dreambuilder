/* 청소업 드림빌더 광장: 3D 마을 (three.js) */
window.DBWorld3D=function(THREE,o){
  var S=o.S||36,H=S/2,PC={x:50,y:50},SF=Math.max(1,S/45);
  function P(x,y){return new THREE.Vector3((x/100-.5)*S,0,(y/100-.5)*S)}
  function toPct(v){return {x:(v.x/S+.5)*100,y:(v.z/S+.5)*100}}
  var el=o.el,cw=el.clientWidth||360,ch=el.clientHeight||390;
  var canvas=document.createElement('canvas');canvas.className='w3c';el.appendChild(canvas);
  var sgl=document.createElement('div');sgl.className='w3s';sgl.style.cssText='position:absolute;inset:0;pointer-events:none;overflow:hidden';el.appendChild(sgl);
  if(!document.getElementById('w3sCss')){var cs=document.createElement('style');cs.id='w3sCss';cs.textContent='.w3sg{position:absolute;left:0;top:0;transform-origin:50% 100%;background:rgba(255,255,255,.58);border:1.5px solid rgba(30,123,230,.55);border-radius:12px;padding:2px 10px 3px;text-align:center;white-space:nowrap;line-height:1.25;box-shadow:0 1px 4px rgba(20,36,59,.12);color:#14243B;-webkit-font-smoothing:antialiased;transition:opacity .25s}.w3sg b{display:block;font-size:15px;font-weight:800}.w3sg i{display:block;font-style:normal;font-size:10.5px;font-weight:700;color:#1E7BE6}.w3sg.g{background:rgba(255,247,218,.66);border-color:rgba(226,179,60,.7)}.w3sg.g i{color:#B07F0A}.w3sg.mk{background:rgba(255,244,230,.72);border-color:rgba(242,122,18,.75)}.w3sg.mk b{color:#B2530A}.w3sg.mkb{background:#fff;border:2px solid #2B2118;border-radius:14px;padding:3px 10px 4px;box-shadow:0 2px 0 rgba(0,0,0,.12)}.w3sg.mkb b{font-size:14px;font-weight:900;color:#14243B}.w3sg.mkb:after{content:"";position:absolute;left:50%;bottom:-8px;margin-left:-6px;border:6px solid transparent;border-top-color:#2B2118;border-bottom:0}.w3sg.rg{border:1.5px solid rgba(255,255,255,.75);border-radius:999px;color:#fff;padding:1px 9px 2px;box-shadow:0 1px 4px rgba(20,36,59,.18);opacity:.72}.w3sg.rg b{font-size:12px;font-weight:800}.w3sg.rg i{font-size:10px;font-weight:800;color:#fff;opacity:.95}';document.head.appendChild(cs)}
  var lab=document.createElement('div');lab.className='w3l';el.appendChild(lab);var fx1=document.createElement('div');fx1.className='w3fx';fx1.innerHTML='<i class="tt1"></i><i class="tt2"></i><i class="vg"></i>';el.insertBefore(fx1,lab);
  var dpr=window.devicePixelRatio||1;
  var renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:dpr<2,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(dpr,o.lite?1:1.5));renderer.setSize(cw,ch,false);
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=o.lite?THREE.PCFShadowMap:THREE.PCFSoftShadowMap;
  renderer.toneMapping=THREE.NeutralToneMapping!=null?THREE.NeutralToneMapping:THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
  var scene=new THREE.Scene();(function(){var c=document.createElement('canvas');c.width=4;c.height=256;var x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'#78AEE6');g.addColorStop(.5,'#B7D7F4');g.addColorStop(.82,'#E9EEF2');g.addColorStop(1,'#FBE8D6');x.fillStyle=g;x.fillRect(0,0,4,256);var t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;scene.background=t})();
  scene.fog=new THREE.Fog('#EFE8DF',120*SF,240*SF);
  var UP=new THREE.Vector3(0,1,0);var cam=new THREE.PerspectiveCamera(30,cw/ch,1,320),look=new THREE.Vector3(0,0,0),dir=new THREE.Vector3(.2,1.12,1).normalize(),dist=60,dist0=60;
  var LBX=null,shT=0;if(o.land&&o.land.length>2){var lx0=1e9,lx1=-1e9,lz0=1e9,lz1=-1e9;o.land.concat(o.jeju?[[o.jeju[0]-(o.jeju[2]||5)-1,o.jeju[1]+(o.jeju[2]||5)+1],[o.jeju[0]+(o.jeju[2]||5)+1,o.jeju[1]+(o.jeju[2]||5)+1]]:[]).forEach(function(p){lx0=Math.min(lx0,p[0]);lx1=Math.max(lx1,p[0]);lz0=Math.min(lz0,p[1]);lz1=Math.max(lz1,p[1])});LBX={cx:(lx0+lx1)/2,cz:(lz0+lz1)/2,hw:(lx1-lx0)/2+2,hh:(lz1-lz0)/2+2}}
  function fit(){var a=cw/ch,v=cam.fov*Math.PI/360,hh=Math.atan(Math.tan(v)*a);if(window.__b3)__b3.set(LBX?0:.18,a<.8?1.6:1.12,1).normalize();dist0=Math.max((a<.8?14:15.1)*SF/Math.tan(hh),(a<.8?14.6:12.3)*SF/Math.tan(v));dist=LBX?Math.max(LBX.hw/Math.tan(hh),LBX.hh*.93/Math.tan(v)):dist0;cam.aspect=a;cam.updateProjectionMatrix()}
  fit();
  var hemi=new THREE.HemisphereLight('#EAF2FF','#B6A07C',1.4);scene.add(hemi);
  var SUNV=new THREE.Vector3(13,20,8);var sun=new THREE.DirectionalLight('#FFE5C0',1.75);sun.position.copy(SUNV);sun.target.position.set(0,0,0);sun.castShadow=true;
  var sm=1024;sun.shadow.mapSize.set(sm,sm);var sc=sun.shadow.camera;sc.left=-H-2;sc.right=H+2;sc.top=H+2;sc.bottom=-H-2;sc.near=1;sc.far=80*SF;sun.shadow.bias=-.0012;sun.shadow.normalBias=.02;sun.shadow.radius=3;
  // 그림자: 보는 곳 둘레만 촘촘하게(작은 그림자 지도로도 또렷), 전체 보기일 땐 마을 전체
  var shR=-1,shX=1e9,shZ=1e9;function shFit(cx,cz,r){if(r!==shR){shR=r;sc.left=-r;sc.right=r;sc.top=r;sc.bottom=-r;sc.updateProjectionMatrix()}var tx=r*2/sm*2;cx=Math.round(cx/tx)*tx;cz=Math.round(cz/tx)*tx;if(cx===shX&&cz===shZ)return;shX=cx;shZ=cz;sun.target.position.set(cx,0,cz);sun.position.set(cx+SUNV.x,SUNV.y,cz+SUNV.z);sun.target.updateMatrixWorld()}
  scene.add(sun);scene.add(sun.target);
  // 바닥 가까운 옆면을 살짝 어둡게(구운 그늘 느낌, 계산 거의 없음). 위를 보는 면(바닥·의자 위)은 그대로
  function aoPatch(m){m.onBeforeCompile=function(sh){sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying float vAoY;varying float vAoN;')
      .replace('#include <defaultnormal_vertex>','#include <defaultnormal_vertex>\nvAoN=inverseTransformDirection(transformedNormal,viewMatrix).y;')
      .replace('#include <project_vertex>','#include <project_vertex>\nvec4 aoW=vec4(transformed,1.0);\n#ifdef USE_INSTANCING\naoW=instanceMatrix*aoW;\n#endif\nvAoY=(modelMatrix*aoW).y;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vAoY;varying float vAoN;')
      .replace('#include <color_fragment>','#include <color_fragment>\nfloat aoK=mix(.58,1.,smoothstep(-.05,1.25,vAoY));aoK=mix(aoK,1.,clamp(vAoN,0.,1.));diffuseColor.rgb*=aoK;')};
    m.customProgramCacheKey=function(){return 'ao1'};return m}
  var MC={};function M(c,x){var k=c+(x?JSON.stringify(x):'');if(!MC[k])MC[k]=aoPatch(new THREE.MeshLambertMaterial(Object.assign({color:c},x||{})));return MC[k]}
  var GC={};function G(k,f){return GC[k]||(GC[k]=f())}
  // ── 재질·모양 도우미 (한 번만 만들어 같이 씀) ──
  var AOT=null,AOB=[],AOF=[],TUFT=null,degraded=false,EXCL=[],AMB=false;
  var MON=new Date(Date.now()+9*36e5).getUTCMonth()+1,SEASON=/^(w|sp|su|au)$/.test(o.season||'')?o.season:(MON===12||MON<=2?'w':MON<=5?'sp':MON<=8?'su':'au'),GTINT={w:'#E2ECE6',au:'#F6E9C6'}[SEASON]||'#FFFFFF';
  var LITE=!!o.lite,ANISO=Math.min(LITE?2:8,renderer.capabilities.getMaxAnisotropy?renderer.capabilities.getMaxAnisotropy():4);
  function rnd(s){var x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)}
  function cvs(w,h){var c=document.createElement('canvas');c.width=w;c.height=h||w;return c}
  function tex(c,rep){var t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=ANISO;if(rep)t.repeat.set(rep[0],rep[1]);return t}
  function texRep(t,rx,ry){var c=t.clone();c.repeat.set(rx,ry);c.needsUpdate=true;return c}
  // 이음매 없이 반복되게 가장자리에 넘친 부분을 반대편에도 그림
  function wrapDraw(sz,x,y,r,f){for(var dx=-1;dx<=1;dx++)for(var dy=-1;dy<=1;dy++){var X=x+dx*sz,Y=y+dy*sz;if(X+r<0||X-r>sz||Y+r<0||Y-r>sz)continue;f(X,Y)}}
  // 잔디: 큰 얼룩 + 짧은 풀잎 결
  var GRASS=(function(){var N=LITE?256:512,c=cvs(N),x=c.getContext('2d'),i;x.fillStyle='#A3D27A';x.fillRect(0,0,N,N);
    for(i=0;i<26;i++){var px=rnd(i)*N,py=rnd(i+50)*N,r=N*(.08+rnd(i+90)*.16),col=['rgba(126,178,84,','rgba(182,222,128,','rgba(140,192,92,','rgba(196,226,140,'][i%4];
      wrapDraw(N,px,py,r,function(X,Y){var g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,col+'.45)');g.addColorStop(1,col+'0)');x.fillStyle=g;x.fillRect(X-r,Y-r,r*2,r*2)})}
    x.lineCap='round';var B=LITE?2600:7000;for(i=0;i<B;i++){var bx=rnd(i*3+1)*N,by=rnd(i*3+2)*N,l=(LITE?2:3)+rnd(i*3+3)*(LITE?3:6),a=-1.57+(rnd(i+7)-.5)*.9,d=rnd(i+11);
      x.strokeStyle=d<.5?'rgba(104,156,66,.38)':d<.85?'rgba(196,232,146,.4)':'rgba(230,244,190,.35)';x.lineWidth=d<.5?1.3:1;
      wrapDraw(N,bx,by,l,function(X,Y){x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*l,Y+Math.sin(a)*l);x.stroke()})}
    return tex(c)})();
  // 콘크리트 타일(사무실 마당)
  var TILE=(function(){var N=256,c=cvs(N),x=c.getContext('2d'),q=N/4,i,j;x.fillStyle='#B9B1A3';x.fillRect(0,0,N,N);
    for(i=0;i<4;i++)for(j=0;j<4;j++){var v=Math.round(232+rnd(i*7+j)*14-7);x.fillStyle='rgb('+v+','+(v-4)+','+(v-12)+')';x.fillRect(i*q+2,j*q+2,q-4,q-4)}
    for(i=0;i<900;i++){x.fillStyle='rgba('+(rnd(i)<.5?'90,80,70,':'255,255,255,')+(.05+rnd(i+3)*.08)+')';x.fillRect(rnd(i+5)*N,rnd(i+9)*N,1.5,1.5)}return tex(c)})();
  // 나무 결(벤치·데크)
  var WOOD=(function(){var c=cvs(256,64),x=c.getContext('2d'),i;x.fillStyle='#E9C49A';x.fillRect(0,0,256,64);
    for(i=0;i<40;i++){x.strokeStyle='rgba(120,70,30,'+(.08+rnd(i)*.14)+')';x.lineWidth=1+rnd(i+2)*1.5;var y=rnd(i+4)*64;x.beginPath();x.moveTo(0,y);x.bezierCurveTo(80,y+rnd(i+6)*6-3,170,y+rnd(i+8)*6-3,256,y);x.stroke()}return tex(c)})();
  // 광장 바닥: 둥글게 깐 돌 + 줄눈 + 가장자리 띠, 분수 둘레와 가장자리 살짝 그늘
  var PLAZA=(function(){var N=LITE?512:1024,c=cvs(N),x=c.getContext('2d'),C=N/2,R=C,ppu=R/4.6;x.fillStyle='#C9BBA2';x.fillRect(0,0,N,N);
    var ring=0,r0=1.55*ppu;while(r0<R-.42*ppu){var w=.5*ppu,r1=Math.min(R-.42*ppu,r0+w),mid=(r0+r1)/2,n=Math.max(8,Math.round(2*Math.PI*mid/(.78*ppu))),off=ring*.5;
      for(var k=0;k<n;k++){var a0=(k+off)/n*Math.PI*2,a1=(k+1+off)/n*Math.PI*2,v=rnd(ring*97+k),cc=v<.15?[226,214,190]:v<.3?[247,240,226]:[238,229,211];
        x.beginPath();x.arc(C,C,r1-2,a0+.006,a1-.006);x.arc(C,C,r0+2,a1-.006,a0+.006,true);x.closePath();x.fillStyle='rgb('+cc.join(',')+')';x.fill()}
      r0=r1;ring++}
    x.lineWidth=.42*ppu;x.strokeStyle='#CDB896';x.beginPath();x.arc(C,C,R-.21*ppu,0,Math.PI*2);x.stroke();
    for(var k2=0;k2<48;k2++){var a=k2/48*Math.PI*2;x.strokeStyle='rgba(120,96,60,.35)';x.lineWidth=2;x.beginPath();x.moveTo(C+Math.cos(a)*(R-.42*ppu),C+Math.sin(a)*(R-.42*ppu));x.lineTo(C+Math.cos(a)*R,C+Math.sin(a)*R);x.stroke()}
    x.lineWidth=.3*ppu;x.strokeStyle='#D9C8A8';x.beginPath();x.arc(C,C,1.55*ppu,0,Math.PI*2);x.stroke();
    for(var i=0;i<(LITE?3000:9000);i++){x.fillStyle='rgba('+(rnd(i)<.6?'110,90,60,':'255,255,255,')+(.04+rnd(i+3)*.07)+')';x.fillRect(rnd(i+5)*N,rnd(i+9)*N,2,2)}
    var g=x.createRadialGradient(C,C,1.4*ppu,C,C,2.6*ppu);g.addColorStop(0,'rgba(70,55,35,.28)');g.addColorStop(1,'rgba(70,55,35,0)');x.fillStyle=g;x.fillRect(0,0,N,N);
    g=x.createRadialGradient(C,C,R-.9*ppu,C,C,R);g.addColorStop(0,'rgba(70,55,35,0)');g.addColorStop(1,'rgba(70,55,35,.22)');x.fillStyle=g;x.fillRect(0,0,N,N);
    var t=tex(c);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;return t})();
  function texMat(col,map,x){return aoPatch(new THREE.MeshLambertMaterial(Object.assign({color:col,map:map},x||{})))}

  // 벽(회벽 결 + 옅은 줄눈), 창문(창틀·십자 창살·유리 반사)
  var PLAST=(function(){var N=128,c=cvs(N),x=c.getContext('2d'),i;x.fillStyle='#F4F4F4';x.fillRect(0,0,N,N);for(i=0;i<1400;i++){x.fillStyle='rgba('+(rnd(i)<.55?'60,60,60,':'255,255,255,')+(.03+rnd(i+3)*.06)+')';x.fillRect(rnd(i+5)*N,rnd(i+9)*N,1.5,1.5)}
    x.fillStyle='rgba(0,0,0,.06)';for(i=1;i<4;i++)x.fillRect(0,i*N/4,N,1.5);return tex(c)})();
  var WMC={};function WM(c){return WMC[c]||(WMC[c]=texMat(c,PLAST))}
  var WINT=(function(){var c=cvs(64),x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,64);g.addColorStop(0,'#FFFFFF');g.addColorStop(1,'#93ABC6');x.fillStyle=g;x.fillRect(0,0,64,64);
    x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.moveTo(8,40);x.lineTo(30,8);x.lineTo(42,8);x.lineTo(20,40);x.fill();
    x.strokeStyle='#F3F5F8';x.lineWidth=7;x.strokeRect(3.5,3.5,57,57);x.lineWidth=3;x.beginPath();x.moveTo(32,4);x.lineTo(32,60);x.moveTo(4,30);x.lineTo(60,30);x.stroke();var t=tex(c);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;return t})();
  // 여러 모양을 한 덩어리로 합침(그리는 횟수 줄이기)
  function merge(list){var at={},keys=null,cnt=0;list=list.map(function(g){g=g.index?g.toNonIndexed():g;if(!keys)keys=Object.keys(g.attributes);return g});
    keys=keys.filter(function(k){return list.every(function(g){return g.attributes[k]})});
    list.forEach(function(g){cnt+=g.attributes.position.count});keys.forEach(function(k){var sz=list[0].attributes[k].itemSize,arr=new Float32Array(cnt*sz),o2=0;list.forEach(function(g){arr.set(g.attributes[k].array,o2);o2+=g.attributes[k].array.length});at[k]=new THREE.BufferAttribute(arr,sz)});
    var m=new THREE.BufferGeometry();keys.forEach(function(k){m.setAttribute(k,at[k])});m.computeBoundingSphere();return m}
  function paint(g,f){g=g.index?g.toNonIndexed():g;var p=g.attributes.position,n=g.attributes.normal,c=new Float32Array(p.count*3);for(var i=0;i<p.count;i++){var v=f(p.getX(i),p.getY(i),p.getZ(i),n?n.getY(i):0);c[i*3]=v[0];c[i*3+1]=v[1];c[i*3+2]=v[2]}g.setAttribute('color',new THREE.BufferAttribute(c,3));return g}
  // 몽글몽글한 나뭇잎 덩어리: 공 여러 개를 겹치고 표면을 살짝 울퉁불퉁하게, 아래는 어둡고 위는 밝게
  function blobGeo(parts,lo,hi,sd){var Y0=1e9,Y1=-1e9;parts.forEach(function(q){Y0=Math.min(Y0,q[1]-q[3]);Y1=Math.max(Y1,q[1]+q[3])});
    return merge(parts.map(function(q,pi){var g=new THREE.IcosahedronGeometry(q[3],LITE?1:2);if(g.index)g=g.toNonIndexed();var p=g.attributes.position,nr=new Float32Array(p.count*3),cl=new Float32Array(p.count*3),pv=rnd(pi*13+sd)*.08-.04;
      for(var i=0;i<p.count;i++){var x=p.getX(i),y=p.getY(i),z=p.getZ(i),l=Math.hypot(x,y,z),nx=x/l,ny=y/l,nz=z/l,j=1+(rnd(Math.round(nx*40)*7+Math.round(ny*40)*131+Math.round(nz*40)*17+pi*999+sd)-.5)*.16;
        p.setXYZ(i,q[0]+nx*q[3]*j,q[1]+ny*q[3]*j,q[2]+nz*q[3]*j);nr[i*3]=nx;nr[i*3+1]=ny;nr[i*3+2]=nz;var t=(q[1]+ny*q[3]-Y0)/(Y1-Y0),b=lo+(hi-lo)*t*t*(3-2*t)+pv;cl[i*3]=b*1.02;cl[i*3+1]=b;cl[i*3+2]=b*(.9+t*.06)}
      g.setAttribute('normal',new THREE.BufferAttribute(nr,3));g.setAttribute('color',new THREE.BufferAttribute(cl,3));g.deleteAttribute('uv');return g}))}
  var CANOPY=[blobGeo([[0,0,0,.78],[.5,.12,.12,.56],[-.46,.06,-.2,.56],[.06,.5,-.06,.56],[-.12,-.12,.46,.5],[.18,.2,-.5,.46]],.58,1.08,1),
    blobGeo([[0,0,0,.7],[.36,.38,.1,.5],[-.38,.28,-.08,.52],[.04,.72,0,.46],[0,.1,.45,.44]],.56,1.1,2)];
  function pineGeo(){var L=[];[[0,.9,.25],[.55,.75,.95],[1.05,.55,1.5]].forEach(function(q,i){var g=new THREE.ConeGeometry(q[1],q[1]*1.25,LITE?7:9,1);g.translate(0,q[0],0);L.push(paint(g,function(x,y,z,ny){var b=.55+(y+.6)/2.4*.55;return [b,b,b*.95]}))});return merge(L)}
  var PINE=pineGeo();
  var TRUNK=paint(new THREE.CylinderGeometry(.08,.15,1.0,7,2),function(x,y){var b=.72+(y+.5)*.3;return [b,b,b]});
  // 나무 숲(줄기·잎을 종류마다 한 번에 그림): q=[x,z,크기,0~1 종류]
  var LEAFM=aoPatch(new THREE.MeshLambertMaterial({vertexColors:true})),BARKM=aoPatch(new THREE.MeshLambertMaterial({color:'#8E6240',vertexColors:true})),
    LEAFC=[['#6DBF58','#5DB04E','#7FCB62','#8BD06A','#64B95A'],['#58AE5E','#4CA35A','#6CBE66','#7CC870'],['#3E8E58','#4A9A62','#367F4F']];
  if(SEASON==='au'){LEAFC[0]=['#E8A33A','#D9762B','#F2C14E','#C9552A','#E48A2E','#8BC060'];LEAFC[1]=['#D96A2B','#E8A33A','#B8452A','#F0B84A']}else if(SEASON==='sp'){LEAFC[0]=['#F6B3C7','#F4A0B9','#6DBF58','#F9C9D6','#7FCB62']}
  // 고드름: 끝이 아래로 뾰족한 얇은 얼음(나무 잎 아래·지붕 끝에 매달림)
  var ICEG=new THREE.ConeGeometry(.045,.34,5,1).rotateX(Math.PI).translate(0,-.17,0),ICEM=new THREE.MeshPhongMaterial({color:'#D8F0FF',emissive:'#6FA8D0',emissiveIntensity:.18,shininess:120,specular:'#FFFFFF'});
  function forest(P,grp){var gs=[[],[],[]],dm=new THREE.Object3D(),col=new THREE.Color(),ti=0;P.forEach(function(q){gs[q[3]<.42?0:q[3]<.78?1:2].push(q)});
    var tr=new THREE.InstancedMesh(TRUNK,BARKM,P.length);
    gs.forEach(function(L,gi){if(!L.length)return;var m=new THREE.InstancedMesh(gi<2?CANOPY[gi]:PINE,LEAFM,L.length);
      L.forEach(function(q,k){var sc2=q[2];dm.rotation.set(0,q[3]*40,0);dm.scale.setScalar(sc2);dm.position.set(q[0],.5*sc2,q[1]);dm.updateMatrix();tr.setMatrixAt(ti++,dm.matrix);
        dm.position.y=(gi<2?1.42:.82)*sc2;if(gi<2)dm.scale.set(sc2,sc2*.92,sc2);dm.updateMatrix();m.setMatrixAt(k,dm.matrix);var pl=LEAFC[gi];m.setColorAt(k,col.set(pl[Math.floor(rnd(q[0]*3.1+q[1]*7.7)*pl.length)]))});
      m.castShadow=true;m.receiveShadow=!LITE;grp.add(m);
      if(SEASON==='w'){var per=LITE?4:6,ic=new THREE.InstancedMesh(ICEG,ICEM,L.length*per),n2=0;L.forEach(function(q,k){var sc3=q[2];for(var j=0;j<per;j++){var a=j/per*6.283+q[3]*9,rr=(gi<2?.62:.82)*sc3,yy=(gi<2?.98:.3)*sc3,ln=.6+rnd(k*7+j)*.8;dm.rotation.set(0,0,0);dm.position.set(q[0]+Math.cos(a)*rr,yy,q[1]+Math.sin(a)*rr);dm.scale.set(sc3,sc3*ln,sc3);dm.updateMatrix();ic.setMatrixAt(n2++,dm.matrix)}});ic.count=n2;grp.add(ic)}});
    tr.castShadow=true;grp.add(tr)}
  // 가로등: 받침·기둥·목, 등갓, 등 유리
  function lathe(pts,seg){return new THREE.LatheGeometry(pts.map(function(p){return new THREE.Vector2(p[0],p[1])}),seg||10)}
  var GLOW=(function(){var c=document.createElement('canvas');c.width=c.height=64;var x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);var t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();
  function glowM(c){return new THREE.MeshBasicMaterial({map:GLOW,color:c,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending})}
  function haloM(sz){return new THREE.PointsMaterial({size:sz,map:GLOW,vertexColors:true,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending})}
  var poolG=new THREE.PlaneGeometry(1,1);poolG.rotateX(-Math.PI/2);
  function hsh(k){var h=0;k=String(k);for(var i=0;i<k.length;i++)h=(h*31+k.charCodeAt(i))|0;return Math.abs(h)}
  function mesh(g,m,x,y,z,sh){var n=new THREE.Mesh(g,m);n.position.set(x||0,y||0,z||0);if(sh!==0){n.castShadow=sh!==2;n.receiveShadow=true}return n}
  var hit=[];
  // 땅
  // 땅: o.land(한반도 모양 꼭짓점 [x,z] 목록)이 있으면 그 모양으로, 없으면 네모
  var LAND=o.land&&o.land.length>2?o.land:null,LP=null,LAKE=!!LAND&&o.lake!==false;
  function inPoly(x,z){var c=false;for(var i=0,j=LP.length-1;i<LP.length;j=i++){var a=LP[i],b=LP[j];if(((a[1]>z)!==(b[1]>z))&&(x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0]))c=!c}return c}
  function onLand(x,z,m){m=m||0;if(!LAND)return Math.abs(x)<H-m&&Math.abs(z)<H-m;if(!inPoly(x,z))return false;if(m)for(var a=0;a<8;a++)if(!inPoly(x+Math.cos(a*.785)*m,z+Math.sin(a*.785)*m))return false;return true}
  var ground;
  if(LAND){var shp=new THREE.Shape(),LV=LAND.map(function(q){return new THREE.Vector2(q[0],q[1])});shp.moveTo(LV[0].x,LV[0].y);shp.splineThru(LV.slice(1).concat([LV[0]]));
    LP=shp.getSpacedPoints(420).map(function(v){return [v.x,v.y]});
    var lg=new THREE.ExtrudeGeometry(shp,{depth:1.4,bevelEnabled:false,curveSegments:420});lg.rotateX(Math.PI/2);
    ground=new THREE.Mesh(lg,[texMat(GTINT,texRep(GRASS,1/4.5,1/4.5)),M('#B48A60')]);ground.receiveShadow=true;ground.userData.ground=1;scene.add(ground);hit.push(ground);
    var bgm=new THREE.ExtrudeGeometry(shp,{depth:.9,bevelEnabled:false,curveSegments:300});bgm.rotateX(Math.PI/2);bgm.scale(1.028,1,1.024);scene.add(mesh(bgm,M('#EFE0BC'),0,-.16,0,2))}
  else{ground=new THREE.Mesh(new THREE.BoxGeometry(S+1.6,1.4,S+1.6),[M('#B48A60'),M('#B48A60'),texMat(GTINT,texRep(GRASS,(S+1.6)/4.5,(S+1.6)/4.5)),M('#9A7553'),M('#B48A60'),M('#B48A60')]);
    ground.position.set(0,-.7,0);ground.receiveShadow=true;ground.userData.ground=1;scene.add(ground);hit.push(ground);
    scene.add(mesh(new THREE.BoxGeometry(S+.6,1.2,S+.6),M('#B48A61'),0,-1.9,0,0))}
  function slab(w,d,x,z,c){var s2=mesh(new THREE.BoxGeometry(w,.06,d),M(c),x,.03,z,2);s2.userData.ground=1;scene.add(s2);hit.push(s2)}
  var PATH='#F3EAD8';
  var pc=P(PC.x,PC.y);
  var plaza=mesh(new THREE.CylinderGeometry(4.6,4.6,.09,48),texMat('#FFFFFF',PLAZA),pc.x,.05,pc.z,2);plaza.userData.ground=1;scene.add(plaza);hit.push(plaza);
  var rim=mesh(new THREE.TorusGeometry(4.6,.08,6,64),M('#CDB896'),pc.x,.1,pc.z,0);rim.rotation.x=Math.PI/2;scene.add(rim);
  // 분수
  var ft=new THREE.Group();ft.position.copy(pc);scene.add(ft);
  // 돌 수반 + 물결 비치는 물 + 위 접시에서 흘러내리는 물줄기
  var STONE=texMat('#ECE5D6',PLAST);
  ft.add(mesh(lathe([[0,0],[1.66,0],[1.68,.07],[1.56,.12],[1.54,.4],[1.64,.44],[1.62,.54],[1.36,.56],[1.32,.5],[1.3,.2],[0,.2]],28),STONE,0,0,0));
  var RIP=(function(){var c=cvs(128),x=c.getContext('2d'),i;x.fillStyle='#FFFFFF';x.fillRect(0,0,128,128);for(i=0;i<60;i++){var px=rnd(i)*128,py=rnd(i+3)*128,r=4+rnd(i+6)*14;wrapDraw(128,px,py,r,function(X,Y){x.strokeStyle='rgba(30,90,150,'+(.1+rnd(i+9)*.14)+')';x.lineWidth=1.5;x.beginPath();x.ellipse(X,Y,r,r*.55,0,0,Math.PI*2);x.stroke()})}
    for(i=0;i<40;i++){x.fillStyle='rgba(255,255,255,.7)';x.fillRect(rnd(i+20)*128,rnd(i+40)*128,3,1.5)}return tex(c,[3,3])})();
  var water=mesh(new THREE.CylinderGeometry(1.33,1.33,.06,36),new THREE.MeshPhongMaterial({color:'#4FA8E6',emissive:'#1E7BE6',emissiveIntensity:.18,shininess:110,specular:'#FFFFFF',map:RIP}),0,.47,0,2);water.receiveShadow=true;ft.add(water);
  ft.add(mesh(lathe([[0,.4],[.3,.4],[.3,.5],[.2,.58],[.15,.75],[.19,.95],[.14,1.05],[.12,1.35],[.18,1.42],[0,1.42]],16),STONE,0,0,0));
  ft.add(mesh(lathe([[0,1.38],[.12,1.38],[.3,1.42],[.62,1.55],[.66,1.62],[.6,1.65],[.3,1.6],[0,1.6]],24),STONE,0,0,0));
  ft.add(mesh(new THREE.CylinderGeometry(.56,.56,.03,24),water.material,0,1.6,0,0));
  var FALL=(function(){var c=cvs(64,64),x=c.getContext('2d'),i;for(i=0;i<34;i++){var px=rnd(i)*64;x.fillStyle='rgba(255,255,255,'+(.25+rnd(i+2)*.6)+')';x.fillRect(px,rnd(i+4)*64,1.5+rnd(i+6)*2,12+rnd(i+8)*30)}var t=tex(c,[6,1]);t.colorSpace=THREE.SRGBColorSpace;return t})();
  var fallM=new THREE.MeshBasicMaterial({color:'#D6F1FF',map:FALL,transparent:true,opacity:.75,depthWrite:false,side:THREE.DoubleSide});
  var fall=mesh(new THREE.CylinderGeometry(.66,.98,1.1,28,1,true),fallM,0,1.06,0,0);fall.renderOrder=2;ft.add(fall);
  var spout=mesh(new THREE.ConeGeometry(.09,.5,10,1,true),fallM,0,1.85,0,0);spout.renderOrder=2;ft.add(spout);
  var ftKids=ft.children.slice();var MKC=(o.zones||[]).some(function(z){return z.id==='market'&&Math.abs(z.x-50)<1&&Math.abs(z.y-50)<1});if(MKC)ft.visible=false;
  if(!MKC)ftKids.forEach(function(c){if(c!==fall&&c!==spout){c.userData.ground=1;hit.push(c)}});
  // 사인판 텍스처
  function signTex(t1,t2,gold,c2){var c=document.createElement('canvas');c.width=320;c.height=t2?120:84;var x=c.getContext('2d');
    x.fillStyle=gold?'#FFF7DA':'#FFFFFF';x.strokeStyle=gold?'#E2B33C':'#1E7BE6';x.lineWidth=6;var r=22,w=c.width-6,h=c.height-6;
    x.beginPath();x.moveTo(3+r,3);x.arcTo(3+w,3,3+w,3+h,r);x.arcTo(3+w,3+h,3,3+h,r);x.arcTo(3,3+h,3,3,r);x.arcTo(3,3,3+w,3,r);x.closePath();x.fill();x.stroke();
    x.textAlign='center';x.textBaseline='middle';x.fillStyle='#14243B';var fz=40;do{x.font='800 '+fz+'px system-ui,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';fz-=2}while(fz>26&&x.measureText(t1).width>c.width-28);x.fillText(t1,c.width/2,t2?44:c.height/2+2);
    if(t2){x.fillStyle=c2||(gold?'#B07F0A':'#1E7BE6');var f2=28;do{x.font='700 '+f2+'px system-ui,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';f2-=2}while(f2>18&&x.measureText(t2).width>c.width-28);x.fillText(t2,c.width/2,88)}
    var t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=2;return {t:t,a:c.width/c.height}}
  // 글자 간판: 3D 위치만 따라가고 글자는 HTML로 그려 폰 해상도 그대로 또렷하게
  var SG=[],sgV=new THREE.Vector3(),sgU=new THREE.Vector3(),noop=function(){},FAKEM={map:{dispose:noop},dispose:noop};
  function sign(g,t1,t2,y,gold,k,c2,cls,bg){var a=new THREE.Object3D();a.position.y=y;a.material=FAKEM;g.add(a);
    var d=document.createElement('div');d.className='w3sg'+(gold?' g':'')+(cls?' '+cls:'');var b=document.createElement('b');b.textContent=t1;d.appendChild(b);
    if(t2){var i=document.createElement('i');i.textContent=t2;if(c2)i.style.color=c2;d.appendChild(i)}if(bg)d.style.background=bg;d.style.visibility='hidden';sgl.appendChild(d);
    SG.push({a:a,d:d,hw:(t2?1.65:1.15)*(k||1),w:0,h:0,x:-1e4,y:0,s:0,z:-1,vis:false,top:cls==='rg'});wake();return a}
  // 예전 그림 간판과 같은 가로세로 비율 안에 들게 글자를 줄임(긴 이름이 옆으로 길게 퍼지지 않게)
  function sgFit(q){q.w=q.d.offsetWidth||100;q.h=q.d.offsetHeight||40;var mA=q.top?3.75:(q.d.childNodes.length>1?2.67:3.8);if(q.w/q.h>mA&&q.d.offsetWidth){var f=mA*q.h/q.w;
      Array.prototype.forEach.call(q.d.childNodes,function(n){n.style.fontSize=(parseFloat(getComputedStyle(n).fontSize)*f).toFixed(1)+'px'});q.w=q.d.offsetWidth;q.h=q.d.offsetHeight}}
  function sgOn(o){while(o.parent)o=o.parent;return o===scene}
  var sgUp=new THREE.Vector3();function sgDraw(rw,rh){sgUp.set(0,1,0).applyQuaternion(cam.quaternion);for(var j=SG.length-1;j>=0;j--){var q=SG[j];if(!sgOn(q.a)){q.d.remove();SG.splice(j,1);continue}
      var vv=q.a.visible,pp=q.a.parent;while(vv&&pp){vv=pp.visible;pp=pp.parent}
      q.a.getWorldPosition(sgV);var cdq=sgV.distanceTo(cam.position);sgU.copy(sgV);sgV.project(cam);var show=vv&&sgV.z<1&&sgV.x>-1.3&&sgV.x<1.3&&sgV.y>-1.3&&sgV.y<1.4&&!(view==='fp'&&!q.top&&cdq>26)&&!(LBX&&view==='top'&&!q.top);
      if(show){sgU.addScaledVector(sgUp,q.hw).project(cam);var px=Math.abs(sgU.y-sgV.y)/2*rh;if(!q.h)sgFit(q);
        var sc=Math.min(px/q.h,q.top?1.1:.82);if(sc<.08)show=false;var op=q.top?1:Math.max(.35,Math.min(1,1.25-cdq/(view==='fp'?22:60)));if(Math.abs(op-(q.op||1))>.06){q.op=op;q.d.style.opacity=op.toFixed(2)}}
      if(show!==q.vis){q.vis=show;q.d.style.visibility=show?'':'hidden'}if(!show)continue;
      var x=(sgV.x+1)/2*rw,y=(1-sgV.y)/2*rh,zz=(q.top?20000:10000)-Math.round(sgV.z*9000);
      if(Math.abs(x-q.x)>.25||Math.abs(y-q.y)>.25||Math.abs(sc-q.s)>.008){q.x=x;q.y=y;q.s=sc;q.d.style.transform='translate('+(x-q.w/2).toFixed(1)+'px,'+(y-q.h).toFixed(1)+'px) scale('+sc.toFixed(3)+')'}
      if(zz!==q.z){q.z=zz;q.d.style.zIndex=zz}}}
  function spSign(g,t1,t2,y,gold,k,c2){var s=signTex(t1,t2,gold,c2),sp=new THREE.Sprite(new THREE.SpriteMaterial({map:s.t,transparent:true,depthWrite:false}));var hgt=(t2?1.65:1.15)*(k||1);sp.scale.set(hgt*s.a,hgt,1);sp.position.y=y;sp.renderOrder=5;g.add(sp);return sp}
  var pondW=null,fishJ=null,streamM=null,pondG=null,boatG=null,boatKey='',hullG=null,sailG=null;var COL={toilet:['#A6D6F7','#1E7BE6'],floor:['#F8DCAE','#E2863A'],sten:['#DCE3EC','#62748C'],glass:['#C2ECF3','#13A3B5'],fabric:['#F7CADA','#D6577F'],chem:['#D6F0C2','#3B9E4A'],tool:['#E6D5F7','#7A5AF0'],biz:['#FCE7A2','#C99700'],etc:['#F1E1CF','#AE774A']};
  var B={};
  (o.zones||[]).forEach(function(z){var g=new THREE.Group(),p=P(z.x,z.y);g.position.copy(p);scene.add(g);g.lookAt(pc.x,0,pc.z);B[z.id]=g;
    function tag(n){n.userData.zone=z.id;hit.push(n);return n}
    if(z.id==='board'||z.id==='gear'||z.id==='hof'||z.id==='market'||z.id==='gift'){extraZone(z,g,tag);return}
    if(z.id==='notice'){g.rotation.set(0,0,0);g.scale.setScalar(1.35);var nb=tag(mesh(new THREE.BoxGeometry(2.3,1.35,.16),M('#FFFFFF'),0,1.35,0));g.add(nb);
      g.add(tag(mesh(new THREE.BoxGeometry(2.5,.16,.3),M('#1E7BE6'),0,2.1,0)));[-1.05,1.05].forEach(function(x){g.add(mesh(new THREE.CylinderGeometry(.08,.08,1.5,6),M('#3D4E66'),x,.75,-.05))});
      [['#FFF3B0',-.6,1.55],['#DDEEFF',.15,1.6],['#FFE3EC',.7,1.3],['#E8F8EE',-.3,1.05]].forEach(function(q){var pp=mesh(new THREE.BoxGeometry(.55,.42,.02),M(q[0]),q[1],q[2],.09,0);pp.rotation.z=(q[1]*.2);g.add(pp)});
      sign(g,'📢 공지사항','🏆 이달의 참여왕',3.0);return}
    if(z.id==='pond'){g.rotation.set(0,0,0);var sand=tag(mesh(new THREE.CylinderGeometry(2.85,2.95,.14,28),M('#E9DCC0'),0,.05,0,2));sand.scale.x=1.1;g.add(sand);
      var pw=tag(mesh(new THREE.CylinderGeometry(2.55,2.55,.06,28),M('#4FA8EC',{emissive:'#1E7BE6',emissiveIntensity:.22}),0,.14,0,2));pw.scale.x=1.12;g.add(pw);pondW=pw;pondG=g;
      [[.9,.6],[-.4,1.2],[1.3,-.9]].forEach(function(l){var lp=mesh(new THREE.CylinderGeometry(.28,.28,.03,10),M('#5FB565'),l[0],.19,l[1],0);g.add(lp)});
      var dock=tag(mesh(new THREE.BoxGeometry(2.2,.14,.9),M('#B07B4F'),-2.1,.32,.3));g.add(dock);[-2.9,-1.4].forEach(function(x){g.add(mesh(new THREE.CylinderGeometry(.07,.07,.5,6),M('#8A5A3B'),x,.1,.75))});
      for(var rd=0;rd<6;rd++){var rdm=mesh(new THREE.ConeGeometry(.06,.7,4),M('#6E9E4E'),1.9+(rd%3)*.18,.4,-1.3+rd*.12,0);g.add(rdm)}
      fishJ=fishMesh('붕어');fishJ.scale.setScalar(.34);fishJ.position.set(.6,-1,-.4);g.add(fishJ);
      if(LAKE){g.scale.setScalar(1.75);EXCL.push([g.position.x,g.position.z,7.4]);
        /* 호수공원: 호수 둘레 산책길·벤치·나무·가로등 */
        var walk=new THREE.Mesh(new THREE.RingGeometry(3.2,3.75,40),texMat('#E6D9BE',texRep(TILE,2,2)));walk.rotation.x=-Math.PI/2;walk.position.y=.08;walk.scale.y=1/1.1;walk.scale.x=1.06;walk.receiveShadow=true;walk.userData.ground=1;hit.push(walk);g.add(walk);
        var lawn=new THREE.Mesh(new THREE.RingGeometry(2.9,4.3,40),M('#7FBF62'));lawn.rotation.x=-Math.PI/2;lawn.position.y=.04;lawn.receiveShadow=true;lawn.userData.ground=1;hit.push(lawn);g.add(lawn);
        var bw=M('#A86E42'),bl=M('#3D4E66');[[.6,1],[2.5,1],[4.1,1]].forEach(function(q){var a=q[0],bx=Math.cos(a)*4.0,bz=Math.sin(a)*3.7,bb=new THREE.Group();bb.position.set(bx,0,bz);bb.rotation.y=-a+Math.PI/2;g.add(bb);
          bb.add(mesh(new THREE.BoxGeometry(.9,.06,.3),bw,0,.27,0));bb.add(mesh(new THREE.BoxGeometry(.9,.26,.05),bw,0,.45,.14));[-.36,.36].forEach(function(x){bb.add(mesh(new THREE.BoxGeometry(.05,.27,.28),bl,x,.13,0))})});
        var tc=M('#5FA84E'),tk=M('#7A5537');[1.3,2,3.3,3.8,5,5.7].forEach(function(a,i){var tx=Math.cos(a)*4.7,tz=Math.sin(a)*4.4,s2=.75+(i%3)*.15;g.add(mesh(new THREE.CylinderGeometry(.07,.1,.6*s2,6),tk,tx,.3*s2,tz));g.add(mesh(new THREE.SphereGeometry(.45*s2,10,8),tc,tx,.8*s2,tz))});
        sign(g,'🌊 호수공원','낚시 · 소원배 띄우기',2.25);return}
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
    g.add(tag(mesh(new THREE.BoxGeometry(2.3,1.6,1.9),WM(c[0]),0,.8,0)));
    var roof=tag(mesh(new THREE.ConeGeometry(1.9,1.15,4),M(c[1]),0,2.17,0));roof.rotation.y=Math.PI/4;roof.scale.z=.9;g.add(roof);
    g.add(mesh(new THREE.BoxGeometry(.56,.92,.06),M('#8A5A3B'),0,.46,.96,0));
    g.add(mesh(new THREE.SphereGeometry(.04,6,4),M('#F4C22F'),.17,.48,1,0));
    [-.72,.72].forEach(function(x){g.add(mesh(new THREE.BoxGeometry(.42,.38,.05),M('#E8F6FF',{emissive:'#9fd3ff',emissiveIntensity:.25}),x,1.02,.96,0))});
    g.add(mesh(new THREE.BoxGeometry(.9,.12,.5),M('#FFFFFF'),0,.06,1.2,2));
    sign(g,z.em+' '+z.name,z.sub,3.55)});
  // ── 광장 새 건물: 소식판(분수 옆)·장비 창고(동쪽)·명예의 전당(서쪽) ──
  var BRD,HOF;
  // ── 감귤 마을(광장 한가운데, 분수 자리): 빛나는 둥근 화단 + 큰 웃는 감귤 + '감귤마켓' 간판,
  //    뒤 양쪽 '판매중'(주황)·'구매중'(파랑) 가게와 말풍선, 왼쪽 인기 매물 TOP5 판, 오른쪽 거래 가이드 부스, 둘레 감귤 나무·꽃, 남쪽 입구 문 ──
  var MKB,MKGL,MKI;
  function mkF(){return '"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",system-ui,sans-serif'}
  function mkTex(c){var t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;return t}
  function mkFit(x,t,w,wt,fz,min){do{x.font=wt+' '+fz+'px '+mkF();fz-=2}while(fz>min&&x.measureText(t).width>w);return fz}
  function mkPill(t,col,icon){var c=cvs(512,176),x=c.getContext('2d');rrect(x,8,8,496,160,80);x.fillStyle='#FFFFFF';x.fill();x.lineWidth=14;x.strokeStyle=col;x.stroke();
    rrect(x,24,24,464,128,64);x.lineWidth=3;x.strokeStyle='rgba(0,0,0,.08)';x.stroke();
    x.textAlign='center';x.textBaseline='middle';x.fillStyle=col;mkFit(x,t,330,'900',96,40);x.fillText(t,icon?292:256,92);
    if(icon){x.save();x.translate(118,90);x.strokeStyle=col;x.fillStyle=col;x.lineWidth=10;x.lineJoin='round';x.lineCap='round';
      if(icon==='bag'){rrect(x,-34,-22,68,62,10);x.fill();x.beginPath();x.arc(0,-22,18,Math.PI,0);x.stroke()}else{x.beginPath();x.moveTo(-46,-34);x.lineTo(-30,-34);x.lineTo(-18,18);x.lineTo(34,18);x.lineTo(44,-16);x.lineTo(-26,-16);x.stroke();x.beginPath();x.arc(-12,36,8,0,7);x.arc(28,36,8,0,7);x.fill()}x.restore()}
    return mkTex(c)}
  function mkSignTex(){var c=cvs(LITE?768:1024,LITE?336:448),x=c.getContext('2d'),k=c.width/1024;x.setTransform(k,0,0,k,0,0);
    var g=x.createLinearGradient(0,0,0,448);g.addColorStop(0,'#D98A43');g.addColorStop(1,'#A9592A');rrect(x,0,0,1024,448,40);x.fillStyle=g;x.fill();
    for(var i=0;i<9;i++){x.fillStyle='rgba(80,35,10,'+(.05+rnd(i)*.05)+')';x.fillRect(0,20+i*46,1024,3)}
    rrect(x,18,18,988,412,30);x.lineWidth=10;x.strokeStyle='#F6C27E';x.stroke();
    x.textAlign='center';x.textBaseline='middle';x.font='900 196px '+mkF();x.lineJoin='round';x.lineWidth=22;x.strokeStyle='#5A2E10';x.strokeText('감귤마켓',512,166);
    x.fillStyle='#FFF3DC';x.fillText('감귤마켓',512,160);x.fillStyle='rgba(255,255,255,.35)';x.fillText('감귤마켓',512,156);x.fillStyle='#FFF3DC';x.fillText('감귤마켓',512,160);
    rrect(x,150,292,724,112,30);x.fillStyle='#3A2416';x.fill();x.lineWidth=5;x.strokeStyle='#F6C27E';x.stroke();
    x.fillStyle='#FFFFFF';mkFit(x,'중고거래는 여기서!',660,'800',76,40);x.fillText('중고거래는 여기서!',512,350);return mkTex(c)}
  function mkGuideTex(){var c=cvs(512,128),x=c.getContext('2d');rrect(x,4,4,504,120,26);x.fillStyle='#1E66C8';x.fill();x.lineWidth=6;x.strokeStyle='#FFFFFF';x.stroke();
    x.save();x.translate(70,64);x.fillStyle='#FFFFFF';x.beginPath();x.moveTo(0,-26);x.lineTo(-34,-30);x.lineTo(-34,26);x.lineTo(0,30);x.lineTo(34,26);x.lineTo(34,-30);x.closePath();x.fill();x.strokeStyle='#1E66C8';x.lineWidth=4;x.beginPath();x.moveTo(0,-26);x.lineTo(0,30);x.stroke();x.restore();
    x.fillStyle='#FFFFFF';x.textAlign='left';x.textBaseline='middle';mkFit(x,'거래 가이드',380,'900',72,36);x.fillText('거래 가이드',122,66);return mkTex(c)}
  function mkQTex(){var c=cvs(160,160),x=c.getContext('2d');x.beginPath();x.arc(80,74,66,0,7);x.fillStyle='#FFFFFF';x.fill();x.lineWidth=8;x.strokeStyle='#2B2118';x.stroke();x.beginPath();x.moveTo(60,132);x.lineTo(46,156);x.lineTo(88,138);x.fillStyle='#2B2118';x.fill();
    x.fillStyle='#2B2118';x.font='900 92px '+mkF();x.textAlign='center';x.textBaseline='middle';x.fillText('?',80,80);return mkTex(c)}
  function mkArchTex(){var c=cvs(512,128),x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'#FFB04A');g.addColorStop(1,'#F2700F');rrect(x,4,4,504,120,24);x.fillStyle=g;x.fill();x.lineWidth=6;x.strokeStyle='#FFF3DC';x.stroke();
    x.fillStyle='#FFFFFF';x.textAlign='center';x.textBaseline='middle';mkFit(x,'감귤마을',360,'900',80,40);x.lineWidth=10;x.strokeStyle='#A8480A';x.strokeText('감귤마을',256,68);x.fillText('감귤마을',256,66);return mkTex(c)}
  function mkGlowTex(){var c=cvs(256,16),x=c.getContext('2d'),g=x.createLinearGradient(0,0,256,0);g.addColorStop(0,'rgba(255,214,110,0)');g.addColorStop(.25,'rgba(255,214,110,.95)');g.addColorStop(.32,'rgba(255,236,170,1)');g.addColorStop(1,'rgba(255,190,80,0)');x.fillStyle=g;x.fillRect(0,0,256,16);var t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
  // 웃는 감귤(크기 r)
  function mkOrange(r){var mg=new THREE.Group(),body=mesh(new THREE.SphereGeometry(r,26,18),M('#FF9324'),0,0,0);body.scale.set(1.05,.9,1);mg.add(body);mg.userData.body=body;
    var dot=M('#FFB65C');for(var i=0;i<7;i++){var a=-.9+i*.3,b=.35+rnd(i+3)*.4,dd=mesh(G('mkDot',function(){return new THREE.SphereGeometry(1,6,4)}),dot,Math.sin(a)*r*.98*Math.cos(b-.4),r*.9*Math.sin(b),Math.cos(a)*r*.98*Math.cos(b-.4),0);dd.scale.setScalar(r*.035);mg.add(dd)}
    var lf=mesh(new THREE.SphereGeometry(r*.38,12,8),M('#3FA34D'),r*.33,r*.9,0,0);lf.scale.set(1.5,.3,.75);lf.rotation.z=-.42;mg.add(lf);
    var lf2=mesh(new THREE.SphereGeometry(r*.26,10,6),M('#4DB55A'),-r*.22,r*.88,r*.05,0);lf2.scale.set(1.4,.3,.7);lf2.rotation.z=.5;mg.add(lf2);mg.add(mesh(new THREE.CylinderGeometry(r*.055,r*.07,r*.28,6),M('#6B4A2B'),0,r*.9,0,0));
    var eyeM=G('mkEye',function(){return new THREE.MeshBasicMaterial({color:'#2B1A0E'})}),wh=G('mkWh',function(){return new THREE.MeshBasicMaterial({color:'#FFFFFF'})}),chk=G('mkChk',function(){return new THREE.MeshBasicMaterial({color:'#FF6B6B',transparent:true,opacity:.6,depthWrite:false})});
    [-1,1].forEach(function(s2){var x=s2*r*.31,e=mesh(new THREE.SphereGeometry(r*.12,12,10),eyeM,x,r*.12,r*.9,0);e.scale.set(.8,1.12,.45);mg.add(e);mg.add(mesh(new THREE.SphereGeometry(r*.04,8,6),wh,x+r*.04,r*.18,r*.95,0));
      var ck=mesh(new THREE.CircleGeometry(r*.13,16),chk,s2*r*.52,-r*.07,r*.82,0);ck.rotation.y=s2*.55;mg.add(ck)});
    var sm=mesh(new THREE.TorusGeometry(r*.19,r*.042,8,16,Math.PI),eyeM,0,-r*.08,r*.9,0);sm.rotation.z=Math.PI;sm.rotation.x=-.2;mg.add(sm);return mg}
  function face(o,px,pz){o.position.x=px;o.position.z=pz;o.rotation.y=Math.atan2(-px,-pz)}
  function mkZone3(g,tag){g.rotation.set(0,0,0);var wd=texMat('#B98757',WOOD),wdD=texMat('#8A5A3B',WOOD),cream=M('#FFF8EE'),stone=texMat('#ECE5D6',PLAST),dm=new THREE.Object3D(),col=new THREE.Color();
    var CEN=Math.hypot(g.position.x-pc.x,g.position.z-pc.z)<1;
    // 바닥: 주황 띠 + 화단 둘레 밝은 돌
    var band=mesh(new THREE.RingGeometry(4.0,4.42,64),M('#F6C487'),0,.102,0,0);band.rotation.x=-Math.PI/2;band.receiveShadow=true;g.add(band);
    var inner=mesh(new THREE.CylinderGeometry(2.55,2.55,.035,48),texMat('#F3EBDC',TILE),0,.1,0,2);inner.userData.ground=1;hit.push(inner);g.add(inner);
    // 빛나는 금색 링 두 겹 + 번지는 빛
    var gold=new THREE.MeshBasicMaterial({color:'#FFD36A',toneMapped:false}),gr=mesh(new THREE.TorusGeometry(2.2,.055,8,72),gold,0,.14,0,0);gr.rotation.x=Math.PI/2;g.add(gr);
    var gl=new THREE.MeshBasicMaterial({map:mkGlowTex(),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,opacity:.8}),gp=mesh(new THREE.RingGeometry(1.75,3.0,72,1),gl,0,.13,0,0);gp.rotation.x=-Math.PI/2;gp.renderOrder=2;
    var uv=gp.geometry.attributes.uv,pos=gp.geometry.attributes.position;for(var u=0;u<uv.count;u++){var rr2=Math.hypot(pos.getX(u),pos.getY(u));uv.setXY(u,(rr2-1.75)/1.25,.5)}uv.needsUpdate=true;g.add(gp);MKGL=gl;
    // 둥근 화단
    g.add(tag(mesh(lathe([[0,0],[1.86,0],[1.88,.08],[1.8,.13],[1.78,.48],[1.88,.52],[1.86,.62],[1.62,.64],[1.56,.56],[0,.56]],44),stone,0,0,0)));
    var rim=mesh(new THREE.TorusGeometry(1.87,.035,6,64),gold,0,.62,0,0);rim.rotation.x=Math.PI/2;g.add(rim);
    g.add(mesh(new THREE.CylinderGeometry(1.58,1.58,.05,36),M('#6B4A2B'),0,.58,0,0));
    var bushG=G('mkBush',function(){return new THREE.SphereGeometry(1,12,8)}),BC=['#3E9B4C','#4CAF58','#56B862','#358A43'],bu=new THREE.InstancedMesh(bushG,M('#FFFFFF'),20),n=0;
    for(var i=0;i<14;i++){var a=i/14*Math.PI*2,r=1.28;dm.position.set(Math.cos(a)*r,.72,Math.sin(a)*r);var s=.27+rnd(i*3)*.08;dm.scale.set(s,s*.82,s);dm.rotation.set(0,a,0);dm.updateMatrix();bu.setMatrixAt(n,dm.matrix);bu.setColorAt(n++,col.set(BC[i%4]))}
    for(var j=0;j<6;j++){var a2=j/6*Math.PI*2+.3;dm.position.set(Math.cos(a2)*.7,.74,Math.sin(a2)*.7);dm.scale.set(.3,.26,.3);dm.updateMatrix();bu.setMatrixAt(n,dm.matrix);bu.setColorAt(n++,col.set(BC[(j+1)%4]))}
    bu.castShadow=true;bu.receiveShadow=true;g.add(bu);
    var orG=G('mkOr',function(){return new THREE.SphereGeometry(.072,10,8)});
    function oranges(par,L,sc){var im=new THREE.InstancedMesh(orG,M('#FF8A1E'),L.length);L.forEach(function(q,k){dm.position.set(q[0],q[1],q[2]);dm.scale.set(sc,sc*.88,sc);dm.rotation.set(0,rnd(k)*3,0);dm.updateMatrix();im.setMatrixAt(k,dm.matrix)});im.castShadow=false;par.add(im);return im}
    var OP=[];for(var k=0;k<22;k++){var a3=k/22*Math.PI*2+rnd(k)*.2,r3=k%3?1.28:.7;OP.push([Math.cos(a3)*r3,.9+rnd(k+5)*.08,Math.sin(a3)*r3+.0])}oranges(g,OP,1.55);
    // 큰 웃는 감귤 + 간판
    var big=mkOrange(1.08);big.position.set(0,2.5,-.3);g.add(big);tag(big.userData.body);
    var sg=new THREE.Group();sg.position.set(0,0,1.02);sg.rotation.x=-.1;g.add(sg);
    [-1.2,1.2].forEach(function(x){sg.add(mesh(new THREE.BoxGeometry(.16,1.0,.16),wdD,x,.62,-.04))});
    sg.add(tag(mesh(new THREE.BoxGeometry(3.16,1.44,.16),wdD,0,1.45,-.06)));
    var sf=tag(mesh(new THREE.PlaneGeometry(3.04,1.33),new THREE.MeshBasicMaterial({map:mkSignTex(),toneMapped:false}),0,1.45,.025,0));sg.add(sf);
    // 가게 두 개(뒤 양쪽, 가운데를 바라봄)
    function stall(px,pz,colr,label,icon,bub,fill){var s2=new THREE.Group();face(s2,px,pz);g.add(s2);
      [[-.95,-.5],[.95,-.5],[-.95,.5],[.95,.5]].forEach(function(q){s2.add(tag(mesh(new THREE.BoxGeometry(.09,2.2,.09),wdD,q[0],1.12,q[1])))});
      s2.add(tag(mesh(new THREE.BoxGeometry(2.0,.8,.9),wd,0,.48,.05)));s2.add(mesh(new THREE.BoxGeometry(2.08,.06,.98),cream,0,.9,.05,0));
      s2.add(mesh(new THREE.BoxGeometry(2.02,.34,.03),M(colr),0,.62,.51,0));
      var aw=tag(mesh(new THREE.BoxGeometry(2.25,.06,1.38),texMat('#FFFFFF',stripeTex(colr,'#FFFFFF',9)),0,2.22,.16));aw.rotation.x=.26;s2.add(aw);
      var va=mesh(new THREE.PlaneGeometry(2.25,.28),new THREE.MeshBasicMaterial({map:stripeTex(colr,'#FFFFFF',9),toneMapped:false}),0,1.95,.86,0);s2.add(va);
      s2.add(mesh(new THREE.BoxGeometry(1.5,.08,.08),wdD,0,2.5,.0,0));
      var pl=tag(mesh(new THREE.PlaneGeometry(1.55,.53),new THREE.MeshBasicMaterial({map:mkPill(label,colr,icon),transparent:true,toneMapped:false}),0,2.86,.05,0));pl.rotation.x=-.12;s2.add(pl);
      fill(s2);sign(s2,bub,null,3.62,0,.6,null,'mkb');return s2}
    stall(-2.78,-2.98,'#F27A12','판매중','bag','좋은 매물 많아요!',function(s2){
      s2.add(mesh(new THREE.BoxGeometry(.44,.07,.28),M('#2E3138'),-.55,.97,.05,0));[[-.66,.02],[-.44,.02]].forEach(function(q){s2.add(mesh(new THREE.SphereGeometry(.04,8,6),M('#5A6270'),q[0],1.01,q[1],0))});
      var ph=mesh(new THREE.BoxGeometry(.16,.3,.03),M('#1C1F26'),.05,1.08,-.05,0);ph.rotation.x=-.3;s2.add(ph);
      s2.add(mesh(new THREE.BoxGeometry(.5,.16,.3),wd,.6,1.01,.05,0));oranges(s2,[[.48,1.13,0],[.6,1.13,.05],[.72,1.13,0],[.54,1.13,.12],[.68,1.13,.12],[.6,1.2,.06]],1.1)});
    stall(2.78,-2.98,'#1E7BE6','구매중','cart','필요한 게 있어요!',function(s2){
      s2.add(mesh(new THREE.BoxGeometry(.52,.03,.36),M('#C9D1DB'),-.5,.95,.08,0));var sc=mesh(new THREE.BoxGeometry(.52,.34,.02),M('#2F3A45'),-.5,1.12,-.1,0);sc.rotation.x=-.2;s2.add(sc);
      var sh=mesh(new THREE.BoxGeometry(.34,.12,.16),M('#FFFFFF'),.25,.99,.05,0);s2.add(sh);s2.add(mesh(new THREE.BoxGeometry(.34,.04,.17),M('#1E7BE6'),.25,.95,.05,0));
      var BCc=['#14A37F','#F2C94C','#7A5AF0'];for(var b=0;b<3;b++){s2.add(mesh(new THREE.CylinderGeometry(.06,.07,.26,10),M(BCc[b]),.62+b*.14,1.06,-.12,0))}});
    // 인기 매물 TOP5 판(왼쪽)
    var tb=new THREE.Group();tb.position.set(-3.75,0,.6);tb.rotation.y=.45;g.add(tb);
    [-.92,.92].forEach(function(x){tb.add(tag(mesh(new THREE.BoxGeometry(.13,2.2,.13),wdD,x,1.1,-.02)))});
    tb.add(tag(mesh(new THREE.BoxGeometry(2.0,1.74,.12),wd,0,1.32,-.04)));tb.add(mesh(new THREE.BoxGeometry(2.24,.12,.36),M('#8A5A3B'),0,2.26,-.02,0));
    var face2=new THREE.MeshBasicMaterial({color:'#FFFFFF',toneMapped:false});tb.add(tag(mesh(new THREE.PlaneGeometry(1.84,1.58),face2,0,1.32,.03,0)));
    var bc=cvs(LITE?448:640,LITE?384:550),bt=mkTex(bc);face2.map=bt;face2.needsUpdate=true;MKB={c:bc,t:bt,key:'',data:{}};mkDraw();
    tb.add(mesh(new THREE.BoxGeometry(.3,.26,.3),wd,1.18,.13,.3,0));
    // 거래 가이드 부스(오른쪽)
    var gb=new THREE.Group();gb.position.set(3.75,0,.6);gb.rotation.y=-.45;g.add(gb);
    [-.9,.9].forEach(function(x){gb.add(tag(mesh(new THREE.BoxGeometry(.11,2.15,.11),wdD,x,1.08,-.4)))});
    gb.add(tag(mesh(new THREE.BoxGeometry(1.9,.82,.72),wd,0,.47,.05)));gb.add(mesh(new THREE.BoxGeometry(1.92,.3,.03),M('#1E7BE6'),0,.6,.42,0));gb.add(mesh(new THREE.BoxGeometry(1.98,.06,.8),cream,0,.9,.05,0));
    gb.add(tag(mesh(new THREE.BoxGeometry(2.0,.5,.08),M('#16509E'),0,2.2,-.4)));gb.add(mesh(new THREE.PlaneGeometry(1.94,.46),new THREE.MeshBasicMaterial({map:mkGuideTex(),toneMapped:false}),0,2.2,-.355,0));
    var qq=mesh(new THREE.PlaneGeometry(.62,.62),new THREE.MeshBasicMaterial({map:mkQTex(),transparent:true,toneMapped:false,depthWrite:false}),1.12,2.75,-.3,0);qq.renderOrder=3;gb.add(qq);
    var mini=mkOrange(.3);mini.position.set(.62,1.22,.08);gb.add(mini);tag(mini.userData.body);
    var bk=mesh(new THREE.BoxGeometry(.3,.04,.22),M('#FFFFFF'),-.3,.95,.1,0);bk.rotation.y=.2;gb.add(bk);gb.add(mesh(new THREE.BoxGeometry(.18,.12,.12),M('#E0527A'),-.7,.99,.05,0));
    // 둘레 꽃(작은 송이, 한 번에 그림)
    var flG=G('mkFl',function(){return new THREE.SphereGeometry(.07,6,4)}),FL=['#FFFFFF','#FFE07A','#FFB04A','#FFFFFF'],fl=new THREE.InstancedMesh(flG,M('#FFFFFF'),LITE?36:64),nf=LITE?36:64;
    for(var f=0;f<nf;f++){var a4=f/nf*Math.PI*2+rnd(f)*.05;if(Math.sin(a4)>.93)continue;var r4=4.62+rnd(f+2)*.22;dm.position.set(Math.cos(a4)*r4,.1,Math.sin(a4)*r4);dm.scale.setScalar(.8+rnd(f+7)*.6);dm.updateMatrix();fl.setMatrixAt(f,dm.matrix);fl.setColorAt(f,col.set(FL[f%4]))}fl.castShadow=false;g.add(fl);
    // 감귤 나무 네 그루(광장 둘레), 남쪽 입구 문
    var trunkM=M('#7A5234'),leafM=M('#3F9B4D');
    [[215,5.25],[145,5.25],[325,5.25],[35,5.25]].forEach(function(t,ti){var a5=t[0]*Math.PI/180,tg=new THREE.Group();tg.position.set(Math.cos(a5)*t[1],0,Math.sin(a5)*t[1]);g.add(tg);
      tg.add(mesh(new THREE.CylinderGeometry(.09,.13,1.0,8),trunkM,0,.5,0));
      [[0,1.35,0,.62],[.32,1.18,.1,.42],[-.3,1.2,-.08,.44],[0,1.7,.05,.42]].forEach(function(q){var lb=mesh(bushG,leafM,q[0],q[1],q[2]);lb.scale.set(q[3],q[3]*.9,q[3]);tg.add(lb)});
      var L2=[];for(var o2=0;o2<9;o2++){var aa=o2/9*Math.PI*2,hh=1.15+rnd(o2+ti*9)*.6,rrr=.5+rnd(o2+ti)*.12;L2.push([Math.cos(aa)*rrr,hh,Math.sin(aa)*rrr])}oranges(tg,L2,1.35)});
    var ar=new THREE.Group();ar.position.set(0,0,5.55);g.add(ar);[-1.45,1.45].forEach(function(x){ar.add(mesh(new THREE.BoxGeometry(.18,2.5,.18),wdD,x,1.25,0))});
    ar.add(mesh(new THREE.BoxGeometry(3.2,.16,.24),wdD,0,2.5,0,0));var atm=new THREE.MeshBasicMaterial({map:mkArchTex(),toneMapped:false}),at=mesh(new THREE.PlaneGeometry(2.0,.5),atm,0,2.82,.02,0);ar.add(at);var at2=mesh(new THREE.PlaneGeometry(2.0,.5),atm,0,2.82,-.02,0);at2.rotation.y=Math.PI;ar.add(at2);
    var am=mkOrange(.22);am.position.set(0,3.25,0);ar.add(am);
    if(CEN)EXCL.push([g.position.x,g.position.z,5.2])}
  function mkDraw(){if(!MKB)return;MKI=MKI||{};var c=MKB.c,x=c.getContext('2d'),k=c.width/640,d=MKB.data||{},L=(d.top||[]).slice(0,5),F=mkF();x.setTransform(k,0,0,k,0,0);
    x.fillStyle='#FFF6E8';x.fillRect(0,0,640,550);x.fillStyle='rgba(180,120,60,.06)';for(var i=0;i<12;i++)x.fillRect(0,i*46,640,2);
    rrect(x,0,0,640,96,0);x.fillStyle='#8A5A3B';x.fill();x.fillStyle='#FFF3DC';x.textAlign='left';x.textBaseline='middle';x.font='900 52px '+F;x.fillText('인기 매물 TOP5',30,50);
    x.font='700 24px '+F;x.textAlign='right';x.fillStyle='#FFD9A8';x.fillText(d.n?'거래 중 '+d.n+'개':'',612,52);x.textAlign='left';
    if(!L.length){x.fillStyle='#B0662A';x.font='800 40px '+F;x.textAlign='center';x.fillText('첫 매물을 올려 주세요',320,290);x.font='600 26px '+F;x.fillStyle='#8A6A50';x.fillText('팔기 · 구하기 · 무료 나눔',320,340)}
    L.forEach(function(it,i){var Y=108+i*86;rrect(x,14,Y,612,76,18);x.fillStyle=i===0?'rgba(242,122,18,.16)':'rgba(255,255,255,.85)';x.fill();
      if(i<3){x.save();x.translate(52,Y+38);x.fillStyle=['#F2B705','#B8C2CC','#D08A4E'][i];x.beginPath();x.moveTo(-22,12);x.lineTo(-24,-12);x.lineTo(-11,0);x.lineTo(0,-18);x.lineTo(11,0);x.lineTo(24,-12);x.lineTo(22,12);x.closePath();x.fill();x.restore()}
      else{x.fillStyle='#C9B49E';x.font='900 30px '+F;x.textAlign='center';x.fillText(String(i+1),52,Y+40);x.textAlign='left'}
      var TX=92;if(it.k){TX=170;var im=MKI[it.k];if(!im&&it.u){im=MKI[it.k]=new Image();im.crossOrigin='anonymous';im.onload=function(){im.ok=1;mkDraw()};im.onerror=function(){im.bad=1};im.src=it.u}
        x.save();rrect(x,90,Y+6,64,64,12);x.clip();if(im&&im.ok){var iw=im.naturalWidth||1,ih=im.naturalHeight||1,sc=Math.max(64/iw,64/ih);x.drawImage(im,90+(64-iw*sc)/2,Y+6+(64-ih*sc)/2,iw*sc,ih*sc)}else{x.fillStyle='#EADBC8';x.fillRect(90,Y+6,64,64)}x.restore()}
      else{TX=170;rrect(x,90,Y+6,64,64,12);x.fillStyle='#F1E6D8';x.fill();x.fillStyle='#B39C84';x.font='700 15px '+F;x.textAlign='center';x.fillText('사진',122,Y+31);x.fillText('없음',122,Y+50);x.textAlign='left'}
      var pr=String(it.pr||''),t=String(it.t||'');x.font='800 26px '+F;var pw2=x.measureText(pr).width;
      x.fillStyle='#14243B';x.font='800 29px '+F;while(t.length>1&&x.measureText(t).width>425-(TX-92)-pw2)t=t.slice(0,-2)+'…';x.fillText(t,TX,Y+28);
      x.fillStyle='#8A6A50';x.font='600 20px '+F;var s3=String(it.s||'');while(s3.length>1&&x.measureText(s3).width>420-(TX-92))s3=s3.slice(0,-2)+'…';x.fillText(s3,TX,Y+56);
      x.font='800 26px '+F;x.textAlign='right';x.fillStyle=it.ty==='free'?'#14A37F':it.ty==='buy'?'#1E7BE6':'#E86A00';x.fillText(pr,610,Y+40);x.textAlign='left'});
    MKB.t.needsUpdate=true;wake()}
  // 숨은 선물 상자 10개(진짜 1·가짜 9): 멀리선 비슷해 보이게. 찾을 때까지만 있어요
  var HUNTP=o.huntP||[[-29,-30,'f0'],[27,-28,'p'],[-30,8,'f2'],[27,4,'p'],[-6,-31,'f3'],[8,24,'f0'],[-25,27,'f1'],[22,29,'f2'],[1,14,'p'],[14,-14,'f1']];
  var HUNT=null;function hunt(on,rl){var md=on==='ghost'?'g'+rl:on?'on':'';if(HUNT&&HUNT.userData.md!==md){var k3=[];HUNT.traverse(function(n){k3.push(n)});hit=hit.filter(function(n){return k3.indexOf(n)<0});scene.remove(HUNT);HUNT=null}var gh=on==='ghost';
    if(on&&!HUNT){HUNT=new THREE.Group();HUNT.userData.md=md;scene.add(HUNT);
      var rd=new THREE.MeshPhongMaterial({color:'#D2262E',shininess:60,specular:'#552222'}),gd=new THREE.MeshPhongMaterial({color:'#F2C230',shininess:90,specular:'#FFF2B0'}),dk=M('#3A1A1A'),cr=M('#2A2020');
      HUNTP.forEach(function(q,n){var g=new THREE.Group();g.position.set(q[0],0,q[1]);g.rotation.y=n*1.3;g.scale.setScalar(1.8);HUNT.add(g);var k=q[2];
        var bx=mesh(new THREE.BoxGeometry(.8,.62,.8),rd,0,.31,0);g.add(bx);var lid=new THREE.Group();lid.position.set(0,.62,0);g.add(lid);lid.add(mesh(new THREE.BoxGeometry(.86,.13,.86),rd,0,.065,0));
        if(k!=='f1'){g.add(mesh(new THREE.BoxGeometry(.82,.63,.13),gd,0,.31,0,0));g.add(mesh(new THREE.BoxGeometry(.13,.63,.82),gd,0,.31,0,0));lid.add(mesh(new THREE.BoxGeometry(.88,.14,.14),gd,0,.065,0,0));lid.add(mesh(new THREE.BoxGeometry(.14,.14,.88),gd,0,.065,0,0));
          if(k!=='f0'){[-1,1].forEach(function(sd){var lp=mesh(new THREE.TorusGeometry(.14,.04,8,14),gd,sd*.12,.24,0,0);lp.rotation.y=Math.PI/2;lp.rotation.x=sd*.5;lid.add(lp)})}}
        if(k==='f0'){lid.rotation.z=.5;lid.position.x=.15;lid.position.y=.66;g.add(mesh(new THREE.BoxGeometry(.02,.42,.5),cr,.405,.32,.05,0));[[.55,.04,.3],[.6,.03,-.2],[-.5,.03,.45]].forEach(function(c){var sh=mesh(new THREE.TetrahedronGeometry(.08,0),rd,c[0],c[1],c[2],0);sh.rotation.set(c[0],c[2],1);g.add(sh)})}
        if(k==='f2'){lid.rotation.x=-1.9;lid.position.z=-.44;lid.position.y=.6;g.add(mesh(new THREE.BoxGeometry(.7,.02,.7),dk,0,.6,0,0))}
        if(k==='f3'){g.scale.set(2.0,1.1,1.9);g.rotation.z=.08}
        if(gh&&n===rl){var mk=mesh(new THREE.TorusGeometry(.5,.06,8,24),new THREE.MeshBasicMaterial({color:'#FFD24A'}),0,1.5,0,0);mk.rotation.x=Math.PI/2;g.add(mk)}
        g.traverse(function(m){if(!m.isMesh)return;if(gh){m.material=m.material.clone();m.material.transparent=true;m.material.opacity=.42;m.material.depthWrite=false;return}m.userData.zone='hunt'+n;hit.push(m)});if(!gh){var bc=new THREE.Group();bc.position.set(q[0],0,q[1]);bc.add(mesh(new THREE.CylinderGeometry(.16,.3,9,10,1,true),new THREE.MeshBasicMaterial({color:'#FFE680',transparent:true,opacity:.3,depthWrite:false,side:THREE.DoubleSide}),0,4.5,0,0));var st=mesh(new THREE.OctahedronGeometry(.6,0),new THREE.MeshBasicMaterial({color:'#FFD24A'}),0,9.3,0,0);bc.add(st);HUNT.add(bc)}})}
    if(HUNT&&!on){var k2=[];HUNT.traverse(function(n){k2.push(n)});hit=hit.filter(function(n){return k2.indexOf(n)<0});scene.remove(HUNT);HUNT=null}wake()}
  var GFT;function gift(n){n=n||0;if(!GFT||GFT.n===n)return;GFT.n=n;var q=GFT.q,i=q&&q.d.lastChild;if(!i)return;i.textContent=n?'선물 도착! 눌러서 받기':'눌러서 열기';Array.prototype.forEach.call(q.d.childNodes,function(c){c.style.fontSize=''});q.h=0;wake()}
  function market(d){if(!MKB)return;var k=JSON.stringify(d||{});if(k===MKB.key)return;MKB.key=k;MKB.data=d||{};mkDraw()}
  function stripeTex(a,b,n){var c=cvs(256,64),x=c.getContext('2d');for(var i=0;i<n;i++){x.fillStyle=i%2?b:a;x.fillRect(i*256/n,0,256/n+1,64)}var g=x.createLinearGradient(0,0,0,64);g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(1,'rgba(0,0,0,.12)');x.fillStyle=g;x.fillRect(0,0,256,64);return tex(c)}
  function extraZone(z,g,tag){
    if(z.id==='board'){g.rotation.set(0,Math.hypot(g.position.x-pc.x,g.position.z-pc.z)>5?-.9:-.22,0);var wd=texMat('#8A5A3B',WOOD),dk=M('#2F3A45');
      [-1.32,1.32].forEach(function(x){g.add(tag(mesh(new THREE.BoxGeometry(.14,2.5,.14),wd,x,1.25,0)));g.add(mesh(new THREE.BoxGeometry(.3,.08,.3),dk,x,.04,0))});
      g.add(tag(mesh(new THREE.BoxGeometry(2.78,1.7,.1),wd,0,1.45,-.02)));
      var face=new THREE.MeshBasicMaterial({color:'#FFFFFF',toneMapped:false});var fm=tag(mesh(new THREE.PlaneGeometry(2.56,1.52),face,0,1.45,.035,0));g.add(fm);
      var roof=tag(mesh(new THREE.BoxGeometry(3.0,.1,.5),M('#2F3A45'),0,2.5,.02));g.add(roof);g.add(mesh(new THREE.BoxGeometry(3.0,.16,.06),M('#F08C2B'),0,2.42,.27,0));
      [-1,1].forEach(function(s){var lp=mesh(new THREE.BoxGeometry(.12,.05,.3),dk,s*.9,2.44,.28,0);g.add(lp)});
      sign(g,'📋 광장 소식판','눌러서 질문·투표·최근 글 보기',3.05,0,.85,'#1E7BE6');
      var bc=cvs(LITE?768:1024,LITE?456:608),bt=new THREE.CanvasTexture(bc);bt.colorSpace=THREE.SRGBColorSpace;bt.anisotropy=ANISO;face.map=bt;face.needsUpdate=true;
      BRD={c:bc,t:bt,key:'',tab:0,data:null};boardDraw();return}
    if(z.id!=='board')EXCL.push([g.position.x,g.position.z,z.id==='gear'?2.4:z.id==='market'?3.5:z.id==='gift'?1.5:2.6]);
    if(z.id==='market'){mkZone3(g,tag);return}
    if(z.id==='gift'){var rd=new THREE.MeshPhongMaterial({color:'#D2262E',shininess:60,specular:'#552222'}),gd=new THREE.MeshPhongMaterial({color:'#F2C230',shininess:90,specular:'#FFF2B0'}),gn=new THREE.MeshPhongMaterial({color:'#1F8A4C',shininess:50}),wt=M('#FFFDF8'),bl=new THREE.MeshPhongMaterial({color:'#2F6FD8',shininess:50});
      function box(x,z2,w,h,d,m,rb,ry){var b=new THREE.Group();b.position.set(x,0,z2);b.rotation.y=ry||0;g.add(b);b.add(tag(mesh(new THREE.BoxGeometry(w,h,d),m,0,h/2,0)));b.add(tag(mesh(new THREE.BoxGeometry(w*1.06,h*.18,d*1.06),m,0,h*.93,0)));
        b.add(mesh(new THREE.BoxGeometry(w*1.075,h*1.01,d*.17),rb,0,h/2,0,0));b.add(mesh(new THREE.BoxGeometry(w*.17,h*1.01,d*1.075),rb,0,h/2,0,0));return b}
      g.scale.setScalar(.82);var big=box(0,0,1.05,.9,1.05,rd,gd,.15);[-1,1].forEach(function(sd){var lp=mesh(new THREE.TorusGeometry(.2,.06,8,16),gd,sd*.17,1.05,0,0);lp.rotation.y=Math.PI/2;lp.rotation.x=sd*.5;lp.scale.set(1,.75,1);big.add(lp)});big.add(mesh(new THREE.SphereGeometry(.09,10,8),gd,0,.98,0,0));
      box(-.95,.35,.55,.5,.55,gn,wt,-.35);box(.85,.45,.45,.42,.45,bl,wt,.5);box(.55,-.75,.4,.34,.4,wt,rd,.2);
      
      sign(g,'🎁 선물함','눌러서 열기',2.15,0,.8,'#C42029');GFT={q:SG[SG.length-1],n:-1};return}
    if(z.id==='gear'){var wall=WM('#E6ECF2'),fr=M('#2F3A45'),or=M('#F08C2B'),fl=texMat('#FFFFFF',TILE),W2=3.6,D2=2.6,H2=2.15;
      g.add(tag(mesh(new THREE.BoxGeometry(W2+.5,.12,D2+.9),fl,0,.06,.25,2)));
      g.add(tag(mesh(new THREE.BoxGeometry(W2,H2,.12),wall,0,H2/2+.12,-D2/2)));[-1,1].forEach(function(s){g.add(tag(mesh(new THREE.BoxGeometry(.12,H2,D2),wall,s*W2/2,H2/2+.12,0)))});
      g.add(tag(mesh(new THREE.BoxGeometry(W2+.3,.18,D2+.3),fr,0,H2+.2,0)));g.add(mesh(new THREE.BoxGeometry(W2+.34,.22,.06),or,0,H2+.12,D2/2+.16,0));
      [-W2/2,-.5,.5,W2/2].forEach(function(x){g.add(tag(mesh(new THREE.BoxGeometry(.1,H2,.1),fr,x,H2/2+.12,D2/2)))});g.add(mesh(new THREE.BoxGeometry(W2,.1,.1),fr,0,H2+.07,D2/2));g.add(mesh(new THREE.BoxGeometry(W2,.08,.1),fr,0,.5,D2/2,0));
      var gl=new THREE.MeshPhongMaterial({color:'#CFEAF8',transparent:true,opacity:.28,shininess:120,specular:'#FFFFFF',depthWrite:false});[-1.25,1.25].forEach(function(x){var p=tag(mesh(new THREE.PlaneGeometry(1.2,H2-.45),gl,x,(H2-.45)/2+.55,D2/2+.01,0));p.renderOrder=3;g.add(p)});
      var door=tag(mesh(new THREE.PlaneGeometry(.95,H2-.1),gl,0,(H2-.1)/2+.12,D2/2+.01,0));door.renderOrder=3;g.add(door);g.add(mesh(new THREE.BoxGeometry(.04,.5,.04),M('#C9D1DB'),.36,1.1,D2/2+.06,0));
      var aw=mesh(new THREE.BoxGeometry(W2+.2,.05,.85),texMat('#FFFFFF',stripeTex('#F08C2B','#FFF6EA',10)),0,H2-.05,D2/2+.4,0);aw.rotation.x=.32;g.add(aw);
      // 안: 나무 바닥, 뒷벽 진열대 두 개(선반 3칸 + 상품), 계산대, 고압세척기·청소기·사다리
      g.add(mesh(new THREE.BoxGeometry(W2-.2,.02,D2-.2),texMat('#D9B08A',WOOD),0,.13,0,0));g.add(mesh(new THREE.BoxGeometry(W2-.3,.04,D2-.3),new THREE.MeshBasicMaterial({color:'#FFF4DC'}),0,H2+.09,0,0));
      var sh=M('#7C8A99'),box=new THREE.BoxGeometry(1,1,1),dm=new THREE.Object3D(),col=new THREE.Color(),PCOL=['#1E7BE6','#F2C94C','#E0527A','#14A37F','#F08C2B','#FFFFFF','#7A5AF0','#2C3E5A'],N=0,IP=[];
      [-.95,.95].forEach(function(cx2){[-.62,.62].forEach(function(x){g.add(mesh(new THREE.BoxGeometry(.05,1.55,.42),sh,cx2+x,.9,-D2/2+.3,0))});
        [.45,.9,1.35].forEach(function(y,si){g.add(mesh(new THREE.BoxGeometry(1.3,.04,.44),sh,cx2,y,-D2/2+.3,0));for(var k=0;k<5;k++){var w=.13+rnd(N*3+si)*.1,h=.12+rnd(N*5+k)*.17;IP.push([cx2-.5+k*.25,y+.02+h/2,-D2/2+.3+(rnd(N+k)-.5)*.1,w,h,.14+rnd(N*7)*.08,PCOL[(N+k*3+si)%PCOL.length]]);N++}})});
      var im=new THREE.InstancedMesh(box,M('#FFFFFF'),IP.length);IP.forEach(function(q,k){dm.position.set(q[0],q[1],q[2]);dm.scale.set(q[3],q[4],q[5]);dm.rotation.set(0,0,0);dm.updateMatrix();im.setMatrixAt(k,dm.matrix);im.setColorAt(k,col.set(q[6]))});g.add(im);
      var ct=texMat('#B98757',WOOD);g.add(mesh(new THREE.BoxGeometry(1.1,.75,.45),ct,1.05,.5,.25));g.add(mesh(new THREE.BoxGeometry(1.2,.05,.55),M('#2F3A45'),1.05,.9,.25,0));
      var pw=new THREE.Group();pw.position.set(-1.1,.13,.45);g.add(pw);pw.add(mesh(new THREE.BoxGeometry(.42,.32,.3),M('#F2C94C'),0,.3,0));pw.add(mesh(new THREE.BoxGeometry(.3,.12,.24),M('#2E3138'),0,.52,0,0));[-1,1].forEach(function(s){var wh=mesh(new THREE.CylinderGeometry(.09,.09,.06,12),M('#23262C'),s*.22,.09,-.08,0);wh.rotation.z=Math.PI/2;pw.add(wh)});var hn=mesh(new THREE.TorusGeometry(.16,.025,6,16),M('#2E3138'),.05,.36,.2,0);pw.add(hn);
      var vc=new THREE.Group();vc.position.set(-.35,.13,.55);g.add(vc);vc.add(mesh(new THREE.CylinderGeometry(.16,.18,.34,14),M('#E0527A'),0,.17,0));vc.add(mesh(new THREE.SphereGeometry(.16,12,8,0,Math.PI*2,0,Math.PI/2),M('#2E3138'),0,.34,0,0));var hs=mesh(new THREE.TorusGeometry(.18,.025,6,14,Math.PI*1.3),M('#2E3138'),.12,.4,0,0);hs.rotation.y=1.2;vc.add(hs);
      var ld=new THREE.Group();ld.position.set(1.55,.13,-.55);ld.rotation.z=.18;g.add(ld);[-.18,.18].forEach(function(x){ld.add(mesh(new THREE.BoxGeometry(.05,1.7,.05),M('#C9D1DB'),x,.85,0,0))});for(var r=0;r<5;r++)ld.add(mesh(new THREE.BoxGeometry(.36,.04,.04),M('#C9D1DB'),0,.25+r*.32,0,0));
      // 밖: 입간판, 나무 상자
      var sb=new THREE.Group();sb.position.set(1.4,0,D2/2+.85);sb.rotation.y=-.3;g.add(sb);[-1,1].forEach(function(s){var p=mesh(new THREE.BoxGeometry(.5,.7,.04),M('#2F3A45'),0,.38,s*.1);p.rotation.x=s*.16;sb.add(p)});sb.add(mesh(new THREE.PlaneGeometry(.4,.5),new THREE.MeshBasicMaterial({map:(function(){var c=cvs(128,160),x=c.getContext('2d');x.fillStyle='#22303D';x.fillRect(0,0,128,160);x.fillStyle='#FFD54A';x.font='bold 34px sans-serif';x.textAlign='center';x.fillText('오늘의',64,50);x.fillText('추천',64,90);x.fillStyle='#FFFFFF';x.font='bold 26px sans-serif';x.fillText('장비 →',64,134);var t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})()}),0,.4,.135,0));
      [[-1.55,.95,.1],[-1.25,1.05,-.3]].forEach(function(q){g.add(mesh(new THREE.BoxGeometry(.36,.3,.36),texMat('#C99A62',WOOD),q[0],.27,D2/2+q[1]));});
      sign(g,'🔧 장비 창고','장비 추천 · 회원 가게',3.05,0,.95,'#E2863A');return}
    if(z.id==='hof'){var mar=WM('#F3EEE4'),gd=new THREE.MeshPhongMaterial({color:'#E2B33C',shininess:90,specular:'#FFF2C0',emissive:'#7A5200',emissiveIntensity:.12});
      g.add(tag(mesh(new THREE.CylinderGeometry(2.35,2.45,.14,40),texMat('#FFFFFF',TILE),0,.07,0,2)));g.add(tag(mesh(new THREE.CylinderGeometry(1.95,2.05,.12,40),mar,0,.2,-.15,2)));
      var bw=tag(mesh(new THREE.CylinderGeometry(2.05,2.05,1.9,40,1,true,Math.PI*.62,Math.PI*.76),mar,0,1.2,-.15));bw.material=WM('#EFE7D8');g.add(bw);
      var bwi=mesh(new THREE.CylinderGeometry(1.92,1.92,1.86,40,1,true,Math.PI*.62,Math.PI*.76),new THREE.MeshLambertMaterial({color:'#7B1E2B',side:THREE.BackSide}),0,1.2,-.15,0);g.add(bwi);
      var trim=mesh(new THREE.TorusGeometry(2.0,.06,6,40,Math.PI*.76),gd,0,2.18,-.15,0);trim.rotation.set(Math.PI/2,0,Math.PI*.62-Math.PI/2+Math.PI);g.add(trim);
      var cp=mesh(new THREE.BoxGeometry(1.1,.02,2.4),M('#B3263A'),0,.27,1.3,0);g.add(cp);g.add(mesh(new THREE.BoxGeometry(1.16,.021,2.4),M('#E2B33C'),0,.265,1.3,0));
      [-1,1].forEach(function(s){var p=new THREE.Group();p.position.set(s*.95,.26,-.1);g.add(p);p.add(tag(mesh(lathe([[0,0],[.5,0],[.5,.1],[.42,.16],[.38,.75],[.46,.82],[.46,.92],[0,.92]],24),mar,0,0,0)));
        var rg=mesh(new THREE.TorusGeometry(.4,.03,6,24),gd,0,.8,0,0);rg.rotation.x=Math.PI/2;p.add(rg);var rg2=rg.clone();rg2.position.y=.18;rg2.scale.setScalar(1.08);p.add(rg2);
        [-.55,.55].forEach(function(dx){var vs=mesh(lathe([[0,0],[.12,0],[.14,.08],[.08,.22],[.12,.36],[0,.36]],12),gd,s*dx*.9+s*.6,.26,.7,0);g.add(vs);var fl=mesh(new THREE.IcosahedronGeometry(.12,1),M('#E0527A'),s*dx*.9+s*.6,.7,.7,0);g.add(fl)})});
      sign(g,'🏆 명예의 전당','이달의 참여왕 · 던지기 1등',3.75,1,1.05);
      HOF={g:g,keys:['',''],st:[null,null],sg:[null,null]};return}}
  // 소식판 그림: 탭 3개(답 기다리는 질문·투표·최근 글), 7초마다 넘김
  function rrect(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
  function boardDraw(){if(!BRD)return;var c=BRD.c,x=c.getContext('2d'),W3=c.width,H3=c.height,k=W3/1024,d=BRD.data||{q:[],p:[],r:[]},T3=[['❓ 답 기다리는 질문',d.q,'#E0527A'],['🗳️ 투표',d.p,'#7A5AF0'],['🆕 최근 글',d.r,'#1E7BE6']],tb=BRD.tab%3;
    var F='"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",system-ui,sans-serif';x.setTransform(k,0,0,k,0,0);
    var g=x.createLinearGradient(0,0,0,608);g.addColorStop(0,'#1F2A37');g.addColorStop(1,'#141B24');x.fillStyle=g;x.fillRect(0,0,1024,608);
    T3.forEach(function(t,i){var X=24+i*330,on=i===tb;rrect(x,X,22,314,66,33);x.fillStyle=on?t[2]:'rgba(255,255,255,.08)';x.fill();x.fillStyle=on?'#FFFFFF':'rgba(255,255,255,.7)';x.font='800 30px '+F;x.textAlign='center';x.textBaseline='middle';x.fillText(t[0]+(t[1].length?' '+t[1].length:''),X+157,56)});
    var L=T3[tb][1].slice(0,4);x.textAlign='left';
    if(!L.length){x.fillStyle='rgba(255,255,255,.55)';x.font='700 40px '+F;x.textAlign='center';x.fillText(tb===0?'지금은 모든 질문에 답이 달렸어요 👏':tb===1?'진행 중인 투표가 없어요':'아직 새 글이 없어요',512,330)}
    L.forEach(function(it,i){var Y=112+i*120;rrect(x,24,Y,976,106,22);x.fillStyle=i===0&&tb===0?'rgba(224,82,122,.22)':'rgba(255,255,255,.07)';x.fill();
      x.fillStyle='#FFFFFF';x.font='800 40px '+F;var t=String(it.t||'');while(t.length>1&&x.measureText(t).width>(it.b?720:900))t=t.slice(0,-2)+'…';x.fillText(t,48,Y+40);
      x.fillStyle='rgba(255,255,255,.62)';x.font='600 27px '+F;x.fillText(String(it.s||''),48,Y+82);
      if(it.b){x.font='800 28px '+F;var bw2=x.measureText(it.b).width+36;rrect(x,1000-24-bw2,Y+30,bw2,48,24);x.fillStyle=it.bc||'#E0527A';x.fill();x.fillStyle='#FFFFFF';x.textAlign='center';x.fillText(it.b,1000-24-bw2/2,Y+55);x.textAlign='left'}});
    for(var i=0;i<3;i++){x.beginPath();x.arc(482+i*30,592,6,0,Math.PI*2);x.fillStyle=i===tb?'#FFFFFF':'rgba(255,255,255,.3)';x.fill()}
    BRD.t.needsUpdate=true;wake()}
  function board(d){if(!BRD)return;var k=JSON.stringify(d);if(k===BRD.key)return;var first=!BRD.data;BRD.key=k;BRD.data=d;if(first&&!(d.q||[]).length)BRD.tab=(d.p||[]).length?1:2;boardDraw()}
  var brdT=setInterval(function(){if(!BRD||document.hidden)return;BRD.tab++;boardDraw()},7000);
  // 명예의 전당 동상: [{look,name,sub,label}|null, ...] 두 자리
  function hof(list){if(!HOF)return;[0,1].forEach(function(i){var q=list&&list[i],k=q?JSON.stringify(q):'none';if(k===HOF.keys[i])return;HOF.keys[i]=k;
      if(HOF.st[i]){HOF.g.remove(HOF.st[i]);HOF.st[i]=null}if(HOF.sg[i]){HOF.g.remove(HOF.sg[i]);HOF.sg[i]=null}
      var x=(i?1:-1)*.95,lb=['이달의 참여왕','던지기 이번 주 1등'][i];
      if(q){var a={id:'hof'+i,g:new THREE.Group(),look:q.look||'0'};build(a);a.g.children.forEach(function(ch){if(ch.geometry===gBlob)ch.visible=false});a.g.scale.setScalar(.62);a.g.position.set(x,1.18,-.1);a.g.rotation.y=i?-.25:.25;
        if(a.arms&&a.arms[i?0:1])a.arms[i?0:1].rotation.x=-2.7;a.g.traverse(function(n){if(n.isMesh){n.castShadow=true;n.userData.zone='hof';hit.push(n)}});HOF.g.add(a.g);HOF.st[i]=a.g;
        HOF.sg[i]=sign(HOF.g,(i?'🗑️ ':'🏅 ')+String(q.name||'').slice(0,10),(q.label||lb)+(q.sub?' · '+String(q.sub).slice(0,12):''),2.75,1,.62)}
      else{var e=new THREE.Group();e.position.set(x,1.18,-.1);var qm=mesh(new THREE.OctahedronGeometry(.16,0),new THREE.MeshPhongMaterial({color:'#E2B33C',emissive:'#7A5200',emissiveIntensity:.25,shininess:90}),0,.3,0);e.add(qm);HOF.g.add(e);HOF.st[i]=e;
        HOF.sg[i]=sign(HOF.g,'비어 있어요',lb+' 자리',1.95,0,.55)}});wake()}
  // 타임캡슐 종이 돛단배
  function boats(list,day,fresh,fz){var k=JSON.stringify([list,day,fresh]);if(k===boatKey||!pondG)return;boatKey=k;
    if(boatG){pondG.remove(boatG);boatG.traverse(function(n){if(n.isSprite){n.material.map.dispose();n.material.dispose()}})}
    hit=hit.filter(function(m){return m.userData.boat==null});boatG=new THREE.Group();pondG.add(boatG);
    if(!hullG){hullG=new THREE.CylinderGeometry(.24,.13,.13,4);sailG=new THREE.ConeGeometry(.17,.38,3)}
    var N=list.length,sc=(N>30?.85:N>16?1.05:1.3)*(LAKE?.62:1),pp=pondG.position;
    list.forEach(function(b,i){var bg=new THREE.Group(),x,z,a,r;
      if(day){a=i/Math.max(1,N)*Math.PI*2+.3;x=Math.cos(a)*2.95*1.1;z=Math.sin(a)*2.95}else{r=.5+1.45*Math.sqrt((i+.5)/Math.max(N,1));a=((i*2.39996)%Math.PI)-Math.PI/2;x=Math.cos(a)*r*1.08+.15;z=Math.sin(a)*r}
      bg.userData={by:day?.22:.2,ph:i*.9,tx:x,tz:z};bg.position.set(x,bg.userData.by,z);bg.rotation.y=i*1.37;bg.scale.setScalar(sc);
      function tg(n){n.userData.boat=b.id;hit.push(n);return n}
      var hl=tg(mesh(hullG,M(b.mine?'#FFF4C7':'#FFFFFF'),0,0,0,1));hl.rotation.y=Math.PI/4;hl.scale.set(1.5,1,.7);bg.add(hl);
      var sl=tg(mesh(sailG,M(b.mine?'#F4C22F':'#F7FBFF'),0,.27,0,1));sl.scale.z=.22;bg.add(sl);
      if(b.mine||N<=8){var lb=spSign(bg,(b.mine?'⭐ ':'')+b.name,null,.62,b.mine,.36/sc);lb.userData.boat=b.id}
      if(fresh&&b.id===fresh){bg.userData.fly=clock;bg.userData.z0=(fz==null?-11-0:Math.min(-2.6,(fz-pondG.position.z)/(pondG.scale.z||1)))}boatG.add(bg)});
    if(day)spSign(boatG,'🎁 타임캡슐 여는 날','종이배를 눌러 열어 보기',3.3,1);wake()}
  function boatTick(){if(!boatG)return;var awake=false;boatG.children.forEach(function(c){var u=c.userData;if(u.by==null)return;
      if(u.fly!=null){var z0=u.z0==null?-11:u.z0,z1=-2.2,dur=Math.max(3,(z1-z0)*.38+2),f=(clock-u.fly)/dur;if(f<1){awake=true;var zz;
          if(f<.7){zz=z0+(z1-z0)*(f/.7);var wz=zz+pondG.position.z;c.position.set(LAND?Math.sin(wz*.32)*.4:H-2.2+Math.sin(wz*.32)*.55-pondG.position.x,.2,zz);c.rotation.y=Math.PI/2+Math.sin(clock*2)*.2}
          else{var g2=(f-.7)/.3,sx=LAND?Math.sin((z1+pondG.position.z)*.32)*.4:H-2.2+Math.sin((z1+pondG.position.z)*.32)*.55-pondG.position.x;c.position.set(sx+(u.tx-sx)*g2,.2,z1+(u.tz-z1)*g2)}return}u.fly=null}
      c.position.y=u.by+Math.sin(clock*1.6+u.ph)*.03;c.rotation.z=Math.sin(clock*1.3+u.ph)*.06});return awake}
  // 제주 섬과 다리
  // 동백꽃길: 본토 바닷가에서 제주까지 흙둑 위 꽃잎 길, 양옆 동백 울타리(진초록 잎·분홍 꽃), 꽃잎이 살랑 떨어짐
  var CAM=null,tmpO=null;
  function camPath(bx,z0,z1){var zs=z0-4.6,ze=z1+.5,CL=ze-(z0-.4),cm=(z0-.4+ze)/2,PL=ze-zs,pm=(zs+ze)/2;
    var cw=mesh(new THREE.BoxGeometry(4.6,.62,CL),texMat(GTINT,texRep(GRASS,1,CL/4.5)),bx,-.29,cm,2);cw.receiveShadow=true;cw.userData.ground=1;scene.add(cw);hit.push(cw);
    var sd=mesh(new THREE.BoxGeometry(5.5,.5,CL+.4),M('#F1E3C0'),bx,-.52,cm,2);scene.add(sd);
    var pcv=cvs(128,512),px=pcv.getContext('2d');px.fillStyle='#E9DCC6';px.fillRect(0,0,128,512);for(var i=0;i<900;i++){var r1=rnd(i*1.7),r2=rnd(i*2.3+5),r3=rnd(i*3.1+9);px.fillStyle=r3<.62?'#F27BA0':r3<.86?'#E9507F':r3<.95?'#FFC1D3':'#C9B79C';px.globalAlpha=.55+r1*.45;px.beginPath();px.ellipse(r1*128,r2*512,2.2+r3*3,1.4+r1*2,r2*6,0,7);px.fill()}px.globalAlpha=1;
    var ptx=new THREE.CanvasTexture(pcv);if(THREE.SRGBColorSpace)ptx.colorSpace=THREE.SRGBColorSpace;ptx.wrapT=THREE.RepeatWrapping;ptx.repeat.set(1,PL/6);ptx.anisotropy=ANISO;
    var pth=new THREE.Mesh(new THREE.PlaneGeometry(1.9,PL),new THREE.MeshLambertMaterial({map:ptx}));pth.rotation.x=-Math.PI/2;pth.position.set(bx,.045,pm);pth.receiveShadow=true;pth.userData.ground=1;scene.add(pth);hit.push(pth);
    var BZ=[];for(var z=zs+.3;z<ze-.2;z+=.52){[-1,1].forEach(function(sd2){BZ.push([bx+sd2*(1.5+rnd(z*7+sd2)*.12),z+rnd(z*3+sd2)*.12,.85+rnd(z*5+sd2*2)*.3])})}var NB=BZ.length;
    var lfM=texMat('#2F6B3A',null,{flatShading:true}),lf=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.5,1),lfM,NB),dm=new THREE.Object3D();lf.castShadow=true;lf.receiveShadow=true;
    BZ.forEach(function(q,k){dm.position.set(q[0],.55*q[2],q[1]);dm.rotation.set(0,k*1.7,0);dm.scale.set(.95,1.3*q[2],.95);dm.updateMatrix();lf.setMatrixAt(k,dm.matrix)});lf.userData.camellia=1;scene.add(lf);hit.push(lf);
    var PER=LITE?5:8,fl=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.085,0),new THREE.MeshLambertMaterial({color:'#FFFFFF',emissive:'#5A1030',emissiveIntensity:.25}),NB*PER),FC=[new THREE.Color('#F2709A'),new THREE.Color('#E4467A'),new THREE.Color('#FF9DBA'),new THREE.Color('#D83A6A')],k2=0;
    BZ.forEach(function(q,k){for(var f=0;f<PER;f++){var a=f*2.399+k,yy=.15+((f*37+k*11)%9)/9*.8,rr=Math.sqrt(Math.max(.05,1-yy*yy))*.5;var ey=.55*q[2]+(yy-.15)*.62*q[2]*1.2;
      dm.position.set(q[0]+Math.cos(a)*rr*.95,ey,q[1]+Math.sin(a)*rr*.95);dm.rotation.set(a,a*.7,0);dm.scale.set(1.25,.65,1.25);dm.updateMatrix();fl.setMatrixAt(k2,dm.matrix);fl.setColorAt(k2,FC[(k+f)%4]);k2++}});
    if(fl.instanceColor)fl.instanceColor.needsUpdate=true;fl.userData.camellia=1;scene.add(fl);hit.push(fl);
    var NG=LITE?60:120,gp=new THREE.InstancedMesh(new THREE.CircleGeometry(.07,6),new THREE.MeshLambertMaterial({color:'#FFFFFF',side:THREE.DoubleSide}),NG);for(var g=0;g<NG;g++){var sg=rnd(g*1.3)<.5?-1:1;dm.position.set(bx+sg*(.95+rnd(g*2.1)*.45),.05,zs+rnd(g*3.7)*PL);dm.rotation.set(-Math.PI/2,0,rnd(g)*6);dm.scale.setScalar(.8+rnd(g*5)*.6);dm.updateMatrix();gp.setMatrixAt(g,dm.matrix);gp.setColorAt(g,FC[g%4])}if(gp.instanceColor)gp.instanceColor.needsUpdate=true;scene.add(gp);
    var NP=LITE?18:36,pt=new THREE.InstancedMesh(new THREE.PlaneGeometry(.16,.11),new THREE.MeshLambertMaterial({color:'#F68AAE',side:THREE.DoubleSide,emissive:'#6A1636',emissiveIntensity:.2}),NP),PS=[];
    for(var n=0;n<NP;n++){PS.push({x:bx+(rnd(n*1.9)-.5)*3.4,y:.3+rnd(n*2.7)*2,z:zs+rnd(n*4.3)*PL,v:.25+rnd(n*5.1)*.25,ph:n,s:.8+rnd(n)*.5})}pt.frustumCulled=false;scene.add(pt);
    var g2=new THREE.Group();g2.position.set(bx,0,zs+.2);scene.add(g2);var wm=M('#8A5A3B');[-1,1].forEach(function(s3){g2.add(mesh(new THREE.BoxGeometry(.14,2.3,.14),wm,s3*1.25,1.15,0))});g2.add(mesh(new THREE.BoxGeometry(2.8,.16,.18),wm,0,2.32,0));
    (function(){var c=cvs(512,128),x=c.getContext('2d');if(!x)return;var ff=(getComputedStyle(document.body).fontFamily||'sans-serif');x.fillStyle='#7A4A2C';x.fillRect(0,0,512,128);x.strokeStyle='#F6C2D3';x.lineWidth=8;x.strokeRect(8,8,496,112);x.fillStyle='#FFFFFF';x.textAlign='center';x.textBaseline='middle';x.font='900 56px '+ff;x.fillText('🌺 동백꽃길',256,52,470);x.fillStyle='#FFD6E3';x.font='800 24px '+ff;x.fillText('제주 근처 동백나무에서 꽃 따기',256,100,470);
      var t=new THREE.CanvasTexture(c);if(THREE.SRGBColorSpace)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO;var bd=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.6),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}));bd.position.set(0,2.0,.1);g2.add(bd)})();
    for(var e=zs;e<ze;e+=1.4)EXCL.push([bx,e,2.4]);
    // 제주 동백나무: 다리 끝 제주 쪽에만 (여기 근처에서만 동백꽃을 딸 수 있어요)
    var JT=[[-2.6,.8],[2.6,.8]].map(function(q){return [bx+q[0],ze+q[1]]}),tk=M('#6B4A32'),cl2=texMat('#2E6A39',null,{flatShading:true}),fm3=new THREE.MeshLambertMaterial({color:'#E4467A',emissive:'#5A1030',emissiveIntensity:.25});
    JT.forEach(function(q,i){var g3=new THREE.Group();g3.position.set(q[0],0,q[1]);scene.add(g3);g3.add(mesh(new THREE.CylinderGeometry(.09,.13,.9,7),tk,0,.45,0));var cr=mesh(new THREE.IcosahedronGeometry(.75,1),cl2,0,1.35,0);cr.scale.set(1,1.15,1);cr.userData.camellia=1;hit.push(cr);g3.add(cr);
      for(var f=0;f<11;f++){var a=f*2.399+i,yy=-.5+((f*37+i*7)%9)/9*1.1,rr=Math.sqrt(Math.max(.05,1-yy*yy*.8))*.74,fm=mesh(new THREE.IcosahedronGeometry(.1,0),f%3?fm3:M('#FF9DBA'),Math.cos(a)*rr,1.35+yy*.8,Math.sin(a)*rr,0);fm.scale.set(1.2,.7,1.2);g3.add(fm)}EXCL.push([q[0],q[1],1.3])});
    var zp=z0+(z1-z0)*.45;CAM={bx:bx,zs:zs,ze:ze,zp:zp,jt:JT,pt:pt,PS:PS,PL:PL,burst:[]};camTick(.016,true)}
  function camTick(dt,force){if(!CAM)return false;var near=force||(view!=='top'&&Math.abs(look.x-CAM.bx)<22&&look.z>CAM.zs-24&&look.z<CAM.ze+18);if(!near&&!CAM.burst.length)return false;var dm=tmpO||(tmpO=new THREE.Object3D()),t=clock||0;
    CAM.PS.forEach(function(p,i){p.y-=p.v*dt;p.x+=Math.sin(t*1.3+p.ph)*dt*.25;p.z+=Math.cos(t*.9+p.ph)*dt*.12;if(p.y<.06){p.y=1.8+rnd(i+t)*.8;p.x=CAM.bx+(rnd(i*7+t)-.5)*3.4;p.z=CAM.zs+rnd(i*3+t)*CAM.PL}
      dm.position.set(p.x,p.y,p.z);dm.rotation.set(t*1.7+p.ph,t*1.1+p.ph*2,t*.6);dm.scale.setScalar(p.s);dm.updateMatrix();CAM.pt.setMatrixAt(i,dm.matrix)});
    CAM.pt.instanceMatrix.needsUpdate=true;
    for(var j=CAM.burst.length-1;j>=0;j--){var b=CAM.burst[j];b.t+=dt;if(b.t>1.4){scene.remove(b.g);CAM.burst.splice(j,1);continue}var nb=b.g.children.length;b.g.children.forEach(function(m,k){var a=k/nb*Math.PI*2;m.position.set(Math.cos(a)*b.t*.7,1.1+b.t*1.4-b.t*b.t*1.1,Math.sin(a)*b.t*.7);m.rotation.y+=dt*6;m.material.opacity=Math.max(0,1-b.t/1.4)})}
    return !force}
  function camPick(id){var a=A[id];if(!a||!CAM)return;var g=new THREE.Group();g.position.copy(a.g.position);for(var i=0;i<9;i++){var m=new THREE.Mesh(new THREE.CircleGeometry(.09,6),new THREE.MeshBasicMaterial({color:i%3?'#F2709A':'#FFD1DF',transparent:true,side:THREE.DoubleSide,depthWrite:false}));g.add(m)}scene.add(g);CAM.burst.push({g:g,t:0});wake()}
  var JX=o.jeju?o.jeju[0]:-4,JZ=o.jeju?o.jeju[1]:H+8.3,JR=o.jeju&&o.jeju[2]||5.3,JK=JR/5.3;
  function coastZ(x,z){for(var zz=z;zz>-H;zz-=.25)if(inPoly(x,zz))return zz-.3;return H+.6}
  var sea=new THREE.Mesh(new THREE.PlaneGeometry(260,260),new THREE.MeshLambertMaterial({color:'#8FD0F2'}));sea.rotation.x=-Math.PI/2;sea.position.y=-.55;scene.add(sea);
  var isl=new THREE.Mesh(new THREE.CylinderGeometry(JR,JR+.5,1.1,28),[M('#C99F72'),M('#B9E296'),M('#9A7553')]);isl.position.set(JX,-.55,JZ);isl.receiveShadow=true;isl.userData.ground=1;scene.add(isl);hit.push(isl);
  var beach=mesh(new THREE.CylinderGeometry(JR+.35,JR+.6,.9,28),M('#F1E3C0'),JX,-.62,JZ,2);scene.add(beach);
  (function(){var bx=JX,z0=LAND?coastZ(JX,JZ-JR):H+.6,z1=JZ-JR+.3,L=z1-z0;
    if(LAND&&o.camellia)camPath(bx,z0,z1);else{var deck=mesh(new THREE.BoxGeometry(1.5,.14,L),M('#C9915E'),bx,.02,(z0+z1)/2,2);deck.userData.ground=1;scene.add(deck);hit.push(deck);
    for(var i=0;i<=Math.ceil(L/1.1);i++){var z=z0+Math.min(L,i*1.1);[-.72,.72].forEach(function(dx){scene.add(mesh(new THREE.BoxGeometry(.1,.5,.1),M('#9A6A44'),bx+dx,.3,z));})}
    [-.72,.72].forEach(function(dx){scene.add(mesh(new THREE.BoxGeometry(.07,.07,L),M('#B07B4F'),bx+dx,.52,(z0+z1)/2,0))})}
    [[4.5,.6],[-4.5,-.4],[1.2,4.4],[-2.6,3.8],[3.3,-3.3],[-3.6,-2.9]].forEach(function(q,i){var g=new THREE.Group();g.position.set(JX+q[0]*JK,0,JZ+q[1]*JK);scene.add(g);g.add(mesh(new THREE.CylinderGeometry(.08,.14,1.4,6),M('#8A6A48'),0,.7,0));var lf=mesh(new THREE.ConeGeometry(.9,.35,6),M(i%2?'#5FB565':'#74C26A',{flatShading:true}),.1,1.45,0);lf.rotation.z=.2;g.add(lf)});
    var hr=mesh(new THREE.ConeGeometry(.9,1.2,7),M('#7FA36B',{flatShading:true}),JX+3.3*JK,.35,JZ+3.4*JK);scene.add(hr)})();
  // 제주 귤나무 (나무 5그루 + 귤, 인스턴스 3개라 가벼움)
  (function(){var TQ=[[4.4,-1.7,1],[-4.4,1.5,.92],[-.5,4.6,1.05],[3.9,2.2,.9],[-3.2,-1.8,.95]],n=TQ.length,dm=new THREE.Object3D(),
      tr=new THREE.InstancedMesh(new THREE.CylinderGeometry(.08,.12,.7,6),M('#7A5434'),n),cr=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.62,1),M('#3E8E46',{flatShading:true}),n),
      per=8,fr=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.1,1),M('#FF9418',{emissive:'#FF7A00',emissiveIntensity:.18}),n*per);
    TQ.forEach(function(q,k){var x=JX+q[0]*JK,z=JZ+q[1]*JK,s=q[2];dm.rotation.set(0,k*1.3,0);dm.scale.setScalar(s);dm.position.set(x,.35*s,z);dm.updateMatrix();tr.setMatrixAt(k,dm.matrix);
      dm.position.set(x,1.05*s,z);dm.scale.set(s,.86*s,s);dm.updateMatrix();cr.setMatrixAt(k,dm.matrix);dm.scale.setScalar(1);
      for(var f=0;f<per;f++){var a=f*2.399+k,yy=.15+((f*37+k*11)%9)/9*.75,rr=Math.sqrt(Math.max(.05,1-(yy*yy)))*.6*s;
        dm.position.set(x+Math.cos(a)*rr,1.05*s+(yy-.35)*.53*s,z+Math.sin(a)*rr);dm.updateMatrix();fr.setMatrixAt(k*per+f,dm.matrix)}});
    tr.castShadow=cr.castShadow=true;scene.add(tr);scene.add(cr);scene.add(fr)})();
  // 개울 물고기와 동네 동물
  var rFish=[0,1,2].map(function(i){var f=new THREE.Group(),b=mesh(new THREE.BoxGeometry(.34,.15,.12),M(['#FF9A3C','#FFD24A','#9BD3FF'][i]),0,0,0,0),tl=mesh(new THREE.ConeGeometry(.09,.16,3),M(['#FF9A3C','#FFD24A','#9BD3FF'][i]),-.22,0,0,0);tl.rotation.z=Math.PI/2;f.add(b);f.add(tl);f.position.y=-2;scene.add(f);return {g:f,per:4.5+i*1.7,off:i*2.3}});
  function fishTick(){if(LAND){rFish.forEach(function(F){F.g.visible=false});return}rFish.forEach(function(F,i){var c=Math.floor((clock+F.off)/F.per),p=((clock+F.off)%F.per)/.9;if(p>1){F.g.position.y=-2;return}var s=Math.sin(c*91.7+i*13)*.5+.5,z=-H+3+s*(2*H-10),x=H-2.2+Math.sin(z*.32)*.55+(p-.5)*.9;F.g.position.set(x,.12+Math.sin(p*Math.PI)*.85,z);F.g.rotation.set(0,Math.PI/2*(s>.5?1:-1),(p-.5)*2.2)})}
  /* ---------- 낚시: 물가 어디서나 (낚싯대·찌·줄·물고기·잡은 물고기 들어 올리기) ---------- */
  function fspec(n){var T={
    '붕어':{c:'#8E8A52',b:'#E9DFA8',f:'#6F6A3B'},'피라미':{c:'#9FB4C6',b:'#EEF3F7',f:'#E0786A',h:.15,st:'#E58C7A'},'금붕어':{c:'#FF7A2E',b:'#FFC08A',f:'#FF9A55',h:.25},'미꾸라지':{c:'#8A7448',b:'#C9B486',f:'#7A6440',h:.1,w:.09,el:1.5,wh:1},'빙어':{c:'#C9DCEB',b:'#F4F8FB',f:'#A8C2D6',h:.12,st:'#9FB8CC'},
    '잉어':{c:'#B88A3A',b:'#F1D79A',f:'#A06F2C',h:.24,wh:1},'송어':{c:'#7F93A8',b:'#F3E6E6',f:'#6E8296',st:'#E58A8A',h:.19,sp:'#3E4A57'},'블루길':{c:'#5D7A8C',b:'#F2B65A',f:'#3E5A6B',h:.32,el:.85},
    '메기':{c:'#4F5B6B',b:'#B9C0C8',f:'#3E4855',h:.16,w:.16,wh:2,el:1.2},'쏘가리':{c:'#C2A256',b:'#EEDDA6',f:'#8F7333',sp:'#3B2E1A',h:.23},'향어':{c:'#9C8F78',b:'#E8DFC9',f:'#7E7260',h:.27},'가물치':{c:'#3F4A36',b:'#9AA387',f:'#2E3727',sp:'#1E2418',h:.16,el:1.3},
    '황금잉어':{c:'#FFC928',b:'#FFE68A',f:'#F0A800',h:.24,g:1,wh:1},'철갑상어':{c:'#5E6B78',b:'#C8CDD3',f:'#4B5763',h:.14,ri:1,el:1.45},'무지개송어':{c:'#8FA9B8',b:'#F6EDEF',f:'#7A94A3',st:'#E56AA3',sp:'#4A5866',h:.19,g:3},
    '전어':{c:'#8FA6BF',b:'#F1F5F9',f:'#7890AA',h:.24,sp:'#4E6075'},'고등어':{c:'#2E7D8C',b:'#EEF3F6',f:'#2A6170',st:'#1C4E5A',h:.18,el:1.1},'망둥어':{c:'#9C8B6B',b:'#E3D7BC',f:'#7D6E52',sp:'#5A4C35',h:.15},'쥐치':{c:'#B9A889',b:'#E8DFCC',f:'#9A8A6A',h:.34,el:.85},
    '우럭':{c:'#4A4440',b:'#8E8780',f:'#3A3532',sp:'#2A2522',h:.26},'광어':{c:'#8A7558',b:'#F7F3EA',f:'#76644A',sp:'#5D4C35',h:.36,w:.07,el:.95},'갈치':{c:'#D9E2EA',b:'#F8FAFC',f:'#BCC9D4',h:.08,w:.05,el:2.2,g:3},
    '참돔':{c:'#E86A6A',b:'#FFD7D0',f:'#D85454',sp:'#7FC4FF',h:.3},'방어':{c:'#5E7FA3',b:'#F1F4F7',f:'#4C6A8C',st:'#E8C84A',h:.21,el:1.2},'농어':{c:'#7C8A92',b:'#EEF1F3',f:'#66747C',sp:'#404A50',h:.21,el:1.1},
    '참다랑어':{c:'#23405E',b:'#DCE4EC',f:'#F2C230',h:.27,el:1.15,g:3},'황금 참다랑어':{c:'#F2C230',b:'#FFF0B0',f:'#E89A00',h:.27,el:1.15,g:1},'상어':{c:'#6F8AA6',b:'#F4F7FA',f:'#4A6580',h:.2,el:1.35,sh:1},'돛새치':{c:'#2F5E9A',b:'#E8EEF6',f:'#3E7AC8',h:.2,el:1.5,sail:1,g:3}};return T[n]}
  var FG=null;function fgeo(){if(FG)return FG;var tl=new THREE.Shape();tl.moveTo(0,0);tl.lineTo(-.24,.2);tl.quadraticCurveTo(-.17,0,-.24,-.2);tl.lineTo(0,0);
    var fn=new THREE.Shape();fn.moveTo(-.15,0);fn.quadraticCurveTo(-.05,.17,.1,.02);fn.lineTo(.12,0);fn.lineTo(-.15,0);var pc2=new THREE.Shape();pc2.moveTo(0,0);pc2.quadraticCurveTo(-.06,.06,-.13,.01);pc2.lineTo(0,0);
    var sl=new THREE.Shape();sl.moveTo(-.3,0);sl.quadraticCurveTo(-.1,.42,.18,.06);sl.lineTo(.2,0);sl.lineTo(-.3,0);
    FG={sph:new THREE.SphereGeometry(1,18,12),tail:new THREE.ShapeGeometry(tl),fin:new THREE.ShapeGeometry(fn),pec:new THREE.ShapeGeometry(pc2),sail:new THREE.ShapeGeometry(sl),eye:new THREE.SphereGeometry(.042,10,8),pup:new THREE.SphereGeometry(.024,8,6),dot:new THREE.SphereGeometry(1,8,6),wh:new THREE.CylinderGeometry(.006,.01,.18,4)};return FG}
  function fishMesh(n){var g=new THREE.Group(),G=fgeo();
    if(n==='낡은 장화'){var bm2=M('#5B4636');g.add(mesh(new THREE.BoxGeometry(.2,.38,.22),bm2,-.08,.1,0,0));g.add(mesh(new THREE.BoxGeometry(.4,.14,.22),bm2,.04,-.14,0,0));g.add(mesh(new THREE.BoxGeometry(.42,.04,.24),M('#2E241B'),.04,-.22,0,0));g.add(mesh(new THREE.BoxGeometry(.21,.05,.23),M('#7A5E46'),-.08,.28,0,0));return g}
    if(n==='빈 깡통'){var cn=mesh(new THREE.CylinderGeometry(.12,.12,.3,14),new THREE.MeshPhongMaterial({color:'#C9D2DC',shininess:90}),0,0,0,0);cn.rotation.z=1.25;g.add(cn);var lb=mesh(new THREE.CylinderGeometry(.124,.124,.15,14,1,true),M('#E0453A'),0,0,0,0);lb.rotation.z=1.25;g.add(lb);return g}
    if(n==='걸레 한 장'){var rg=mesh(new THREE.BoxGeometry(.42,.05,.3),M('#E8E2D4'),0,0,0,0);rg.rotation.z=.5;rg.rotation.x=.3;g.add(rg);var rg2=mesh(new THREE.BoxGeometry(.3,.05,.28),M('#D9D0BC'),.1,-.12,0,0);rg2.rotation.z=-.7;g.add(rg2);return g}
    if(n==='보물 상자'){var cw=M('#9A5B2E'),cg=new THREE.MeshPhongMaterial({color:'#F2C230',shininess:100,specular:'#FFF6C8',emissive:'#7A5200',emissiveIntensity:.25});g.add(mesh(new THREE.BoxGeometry(.46,.26,.3),cw,0,-.04,0,0));var lid=mesh(new THREE.CylinderGeometry(.15,.15,.46,10,1,false,0,Math.PI),cw,0,.09,0,0);lid.rotation.z=Math.PI/2;g.add(lid);[-.16,.16].forEach(function(x){g.add(mesh(new THREE.BoxGeometry(.05,.42,.32),cg,x,.02,0,0))});g.add(mesh(new THREE.BoxGeometry(.08,.08,.04),cg,0,.04,.16,0));return g}
    if(n==='스펀지 하나'){g.add(mesh(new THREE.BoxGeometry(.34,.14,.22),M('#FFD43B'),0,.04,0,0));g.add(mesh(new THREE.BoxGeometry(.34,.06,.22),M('#3BA55C'),0,-.06,0,0));return g}
    var s=fspec(n)||fspec('붕어'),h=s.h||.2,w=s.w||.13,el=s.el||1,
      bmat=s.g&&s.g<3?new THREE.MeshPhongMaterial({color:s.c,shininess:120,specular:'#FFF6C8',emissive:s.g>1?'#8A1A00':'#7A5200',emissiveIntensity:.3}):new THREE.MeshPhongMaterial({color:s.c,shininess:s.g?110:55,specular:s.g?'#FFFFFF':'#DDE8F2'}),
      lm=new THREE.MeshPhongMaterial({color:s.b,shininess:30}),fm=new THREE.MeshLambertMaterial({color:s.f,side:THREE.DoubleSide}),bk=M('#1A1A1A');
    var body=new THREE.Mesh(G.sph,bmat);body.scale.set(.5*el,h,w);g.add(body);
    var bel=new THREE.Mesh(G.sph,lm);bel.scale.set(.43*el,h*.6,w*.96);bel.position.set(.02,-h*.36,0);g.add(bel);
    var tl=new THREE.Mesh(G.tail,fm);tl.position.x=-.45*el;tl.scale.set(1,Math.max(.7,h/.2),1);g.add(tl);
    var df=new THREE.Mesh(s.sail?G.sail:G.fin,fm);df.position.set(-.03*el,h*.86,0);df.scale.set(el,s.sail?1.3:1,1);g.add(df);
    var af=new THREE.Mesh(G.fin,fm);af.position.set(-.18*el,-h*.86,0);af.scale.set(.6,-.6,1);g.add(af);
    if(s.st){var sb=new THREE.Mesh(G.sph,M(s.st));sb.scale.set(.42*el,h*.22,w*1.04);sb.position.y=h*.05;g.add(sb)}
    if(s.sp){var spm=M(s.sp);for(var q=0;q<10;q++){var dx=(-.3+(q%5)*.13)*el,dy=(q<5?.35:-.02)*h;[-1,1].forEach(function(z){var e2=Math.max(0,1-Math.pow(dx/(.5*el),2)-Math.pow(dy/h,2));if(e2<=0)return;var d=new THREE.Mesh(G.dot,spm);d.scale.set(.028,.028,.008);d.position.set(dx,dy,z*w*Math.sqrt(e2)*1.01);g.add(d)})}}
    if(s.sh){var sf=new THREE.Mesh(G.fin,fm);sf.position.set(.02*el,h*.82,0);sf.scale.set(1.2,2.6,1);g.add(sf);[-1,1].forEach(function(z){for(var gi=0;gi<3;gi++){var gl2=mesh(new THREE.BoxGeometry(.008,h*.5,.01),M('#3E5368'),.2*el-gi*.04,0,z*w*.92,0);g.add(gl2)}});g.add(mesh(new THREE.BoxGeometry(.12,.012,w*1.2),M('#7A2A33'),.42*el,-h*.35,0,0))}
    if(s.ri){for(var r9=0;r9<6;r9++)g.add(mesh(new THREE.ConeGeometry(.03,.06,4),M('#3E4955'),(.32-r9*.12)*el,h*.98,0,0))}
    var ex=.36*el-(el>1?.06*el:0);[-1,1].forEach(function(z){var pf=new THREE.Mesh(G.pec,fm);pf.position.set(.16*el,-h*.38,z*w*.92);pf.rotation.y=z*.6;g.add(pf);
      g.add(mesh(G.eye,M('#FFFFFF'),ex,h*.26,z*w*.74,0));g.add(mesh(G.pup,bk,ex+.014,h*.26,z*w*.84,0))});
    if(s.wh){for(var k=0;k<s.wh;k++)[-1,1].forEach(function(z){var wm=mesh(G.wh,bk,.5*el+.04,-h*.12-k*.04,z*w*.4,0);wm.rotation.z=Math.PI/2+.5+k*.3;wm.rotation.y=z*.5;g.add(wm)})}
    g.userData.len=el;return g}
  var RODC=[{c:'#8C6A43',h:'#E8D2A8',l:'#F4F4F4'},{c:'#2C3440',h:'#D04A3A',l:'#BFE3FF'},{c:'#1E4E8C',h:'#F2C230',l:'#FFFFFF'},{c:'#E8B81E',h:'#7A3A10',l:'#FFE27A',g:1},{c:'#B81E2A',h:'#F2C230',l:'#9DF3FF',g:2}];
  function rodMesh(k){var R0=RODC[k]||RODC[0],g=new THREE.Group(),seg=[],L=[.62,.56,.5,.44],par=g,
      rm=R0.g?new THREE.MeshPhongMaterial({color:R0.c,shininess:110,specular:'#FFF6C8',emissive:R0.g>1?'#5A0A10':'#6A4A00',emissiveIntensity:.28}):new THREE.MeshPhongMaterial({color:R0.c,shininess:70,specular:'#FFFFFF'}),gm=M('#C9D2DC');
    g.add(mesh(new THREE.CylinderGeometry(.048,.055,.38,8),M(R0.h),0,.02,0,0));g.add(mesh(new THREE.CylinderGeometry(.062,.062,.04,8),M('#3A3F48'),0,.22,0,0));
    var reel=new THREE.Group();reel.position.set(0,.12,.09);g.add(reel);var rs=mesh(new THREE.CylinderGeometry(.075,.075,.07,14),M(R0.g?'#F2C230':'#3A3F48'),0,0,0,0);rs.rotation.z=Math.PI/2;reel.add(rs);reel.add(mesh(new THREE.BoxGeometry(.02,.11,.02),gm,.05,.045,0,0));reel.add(mesh(new THREE.SphereGeometry(.022,8,6),M('#1A1A1A'),.05,.1,0,0));
    L.forEach(function(l,i){var s=new THREE.Group();s.position.y=i?L[i-1]:.24;par.add(s);var r1=.03-i*.0055,r2=Math.max(.008,r1-.0055);s.add(mesh(new THREE.CylinderGeometry(r2,r1,l,7),rm,0,l/2,0,0));if(i){var gr=mesh(new THREE.TorusGeometry(.024,.006,4,8),gm,0,.06,.02,0);gr.rotation.x=Math.PI/2;s.add(gr)}seg.push(s);par=s});
    var tip=new THREE.Object3D();tip.position.y=L[3];par.add(tip);if(R0.g>1){var tg=mesh(new THREE.SphereGeometry(.035,8,6),new THREE.MeshBasicMaterial({color:'#9DF3FF'}),0,0,0,0);tip.add(tg)}
    return {g:g,seg:seg,tip:tip,reel:reel,lc:R0.l,k:k}}
  function bobMesh(k){var g=new THREE.Group(),rd=new THREE.MeshPhongMaterial({color:k>=3?'#F2C230':'#E8322C',shininess:90,specular:'#FFFFFF'});
    g.add(mesh(new THREE.SphereGeometry(.075,14,8,0,Math.PI*2,0,Math.PI/2),rd,0,0,0,0));var wb=mesh(new THREE.SphereGeometry(.075,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2),M('#FFFFFF'),0,0,0,0);g.add(wb);
    g.add(mesh(new THREE.CylinderGeometry(.008,.008,.24,5),M('#2A2A2A'),0,.15,0,0));g.add(mesh(new THREE.SphereGeometry(.024,8,6),new THREE.MeshBasicMaterial({color:k>=4?'#9DF3FF':'#FF8A1E'}),0,.27,0,0));return g}
  var FSH={},FV=new THREE.Vector3(),FV2=new THREE.Vector3(),FV3=new THREE.Vector3(),GRC={'일반':'#14A37F','희귀':'#1E7BE6','영웅':'#7A5AF0','전설':'#F08C2B','SSS':'#E6B800','S급':'#FFC21A'};
  var RIPG=null,RIPS=[],DROPS=[],DROPG=null,DROPM=null;
  function ripple(x,y,z,s){if(!RIPG)RIPG=new THREE.RingGeometry(.78,1,32);var r=null;for(var i=0;i<RIPS.length;i++)if(RIPS[i].t>=RIPS[i].life){r=RIPS[i];break}
    if(!r){if(RIPS.length>=14)return;var m=new THREE.Mesh(RIPG,new THREE.MeshBasicMaterial({color:'#FFFFFF',transparent:true,opacity:.7,depthWrite:false}));m.rotation.x=-Math.PI/2;m.renderOrder=3;scene.add(m);r={m:m,t:0,life:1};RIPS.push(r)}
    r.m.position.set(x,y+.012,z);r.t=0;r.life=1.2;r.s=s||.5;r.m.visible=true}
  function splash(x,y,z,n,sp){if(!DROPG)DROPG=new THREE.SphereGeometry(.035,6,4);if(!DROPM)DROPM=new THREE.MeshBasicMaterial({color:'#E8F6FF',transparent:true,opacity:.9});
    for(var i=0;i<n;i++){var d=null;for(var j=0;j<DROPS.length;j++)if(DROPS[j].t<=0){d=DROPS[j];break}if(!d){if(DROPS.length>=40)break;var m=new THREE.Mesh(DROPG,DROPM);scene.add(m);d={m:m,t:0,v:new THREE.Vector3()};DROPS.push(d)}
      var a=Math.random()*Math.PI*2,r=(.4+Math.random()*.8)*(sp||1);d.m.position.set(x,y+.05,z);d.v.set(Math.cos(a)*r,1.6+Math.random()*1.6*(sp||1),Math.sin(a)*r);d.t=1.2;d.y0=y;d.m.visible=true}}
  function fxWater(dt){var on=false;RIPS.forEach(function(r){if(r.t>=r.life){r.m.visible=false;return}on=true;r.t+=dt;var f=r.t/r.life;r.m.scale.setScalar(.12+f*r.s*1.6);r.m.material.opacity=.75*(1-f)});
    DROPS.forEach(function(d){if(d.t<=0)return;on=true;d.t-=dt;d.v.y-=7*dt;d.m.position.addScaledVector(d.v,dt);if(d.m.position.y<d.y0||d.t<=0){d.t=0;d.m.visible=false}});return on}
  // 물 높이: 호수 안이면 호수 물, 땅 밖이면 바다
  function inPond(x,z){if(!pondG)return false;var p=pondG.position,s=pondG.scale.x||1;return Math.pow((x-p.x)/(2.55*1.12*s),2)+Math.pow((z-p.z)/(2.55*s),2)<1}
  function waterY(x,z){if(inPond(x,z))return pondG.position.y+.17*(pondG.scale.y||1);if(!LAND&&z>-H-.4&&z<H-5.5&&Math.abs(x-(H-2.2+Math.sin(z*.32)*.55))<1.5)return .11;return -.55}
  // 서 있는 땅 높이(호수 나무 데크 위)
  function standY(x,z){if(!pondG)return 0;var p=pondG.position,s=pondG.scale.x||1,lx=(x-p.x)/s,lz=(z-p.z)/s;return Math.abs(lx+2.1)<1.12&&Math.abs(lz-.3)<.48?(.39)*s:0}
  var LNG=null;
  function fishOn(id,rk){var a=A[id];if(!a)return null;var F=FSH[id];if(F&&F.a===a){if(rk!=null&&F.rod.k!==rk){a.arms[1].remove(F.rod.g);F.rod=rodMesh(rk);F.rod.g.position.set(0,-.58,0);a.arms[1].add(F.rod.g);F.bob.parent.remove(F.bob);F.bob=bobMesh(rk);scene.add(F.bob);F.line.forEach(function(l){l.material.color.set(F.rod.lc)})}return F}
    if(F)fishOff(id);if(!LNG)LNG=new THREE.CylinderGeometry(1,1,1,4,1,true);
    var rod=rodMesh(rk||0);rod.g.position.set(0,-.58,0);a.arms[1].add(rod.g);var bob=bobMesh(rk||0);scene.add(bob);
    var lm=new THREE.MeshBasicMaterial({color:rod.lc,transparent:true,opacity:.9}),line=[];for(var i=0;i<12;i++){var l=new THREE.Mesh(LNG,lm);l.renderOrder=2;scene.add(l);line.push(l)}
    var dots=new THREE.Group(),dm=new THREE.MeshBasicMaterial({color:'#FFFFFF',transparent:true,opacity:.85,depthWrite:false});for(var j=0;j<14;j++)dots.add(new THREE.Mesh(DROPG||(DROPG=new THREE.SphereGeometry(.035,6,4)),dm));scene.add(dots);dots.visible=false;
    var tr=new THREE.Mesh(new THREE.RingGeometry(.32,.42,28),new THREE.MeshBasicMaterial({color:'#FFFFFF',transparent:true,opacity:.85,depthWrite:false}));tr.rotation.x=-Math.PI/2;tr.visible=false;scene.add(tr);
    var sh=new THREE.Mesh(new THREE.CircleGeometry(1,20),new THREE.MeshBasicMaterial({color:'#12304A',transparent:true,opacity:0,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.scale.set(.55,.22,1);scene.add(sh);
    F={a:a,rod:rod,bob:bob,line:line,lm:lm,dots:dots,tr:tr,sh:sh,st:'idle',t:0,tg:new THREE.Vector3(),bp:new THREE.Vector3(),p:0,ten:0,nt:0};FSH[id]=F;a.fish=1;return F}
  function fishOff(id){var F=FSH[id];if(!F)return;delete FSH[id];var a=F.a;try{if(F.rod.g.parent)F.rod.g.parent.remove(F.rod.g)}catch(e){}
    [F.bob,F.dots,F.tr,F.sh,F.fishG,F.glow,F.bj].concat(F.line).concat((F.sch||[]).map(function(f){return f.m})).forEach(function(n){if(n&&n.parent)n.parent.remove(n)});if(a){a.fish=0;a.g.position.y=0}wake()}
  // st: aim(던질 곳 보기) cast(던지기) wait(기다림) nib(톡톡) bite(입질) reel(릴 감기, p 0~1, ten 0~1) catch(잡음: fish, cm, gr) miss(놓침) off
  function fishing(id,st,op){op=op||{};var a=A[id];if(!a)return false;if(st==='off'){fishOff(id);return true}
    var F=fishOn(id,op.rod);if(!F)return false;var gp=a.g.position;
    if(op.x!=null){var t=P(op.x,op.y);F.tg.set(t.x,waterY(t.x,t.z),t.z);var dx=t.x-gp.x,dz=t.z-gp.z;if(dx*dx+dz*dz>.01){F.face=Math.atan2(dx,dz)}}
    if(F.face!=null){a.g.rotation.y=F.face;a.t.set(gp.x,0,gp.z)}
    if(st==='reel'){if(op.p!=null)F.p=op.p;if(op.ten!=null)F.ten=op.ten;if(F.st!=='reel'){F.st='reel';F.t=0;F.auto=op.p==null}if(op.boss&&!F.bj){var bj=fishMesh(String(op.boss));bj.scale.setScalar(1.25);bj.visible=false;scene.add(bj);F.bj=bj;F.bjt=1.2}wake();return true}
    if(F.bj){if(F.bj.parent)F.bj.parent.remove(F.bj);F.bj=null}
    if(st==='nib'){F.nt=.5;var w=F.bp;ripple(w.x,F.tg.y,w.z,.36);splash(w.x,F.tg.y,w.z,2,.25);wake();return true}
    if(st==='catch'){F.st='catch';F.t=0;if(F.fishG&&F.fishG.parent)F.fishG.parent.remove(F.fishG);var fg=fishMesh(op.fish||'붕어'),junk=!fspec(op.fish||'붕어'),sc=junk?.75:Math.min(1.2,.3+(op.cm||30)/100*.45);fg.scale.setScalar(sc);scene.add(fg);F.fishG=fg;F.from=F.bp.clone();
      if(F.glow&&F.glow.parent)F.glow.parent.remove(F.glow);F.glow=null;if(!junk&&op.gr&&op.gr!=='일반'){var gc=GRC[op.gr]||'#FFFFFF',gg=new THREE.Group(),gm=new THREE.MeshBasicMaterial({color:gc,transparent:true,opacity:.55,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending});
        var rg=new THREE.Mesh(new THREE.RingGeometry(.36,.56,32),gm);rg.rotation.x=-Math.PI/2;rg.position.y=.04;gg.add(rg);if(op.gr==='전설'||op.gr==='SSS'||op.gr==='S급'||op.gr==='영웅'){var pl=new THREE.Mesh(new THREE.CylinderGeometry(.4,.52,op.gr==='영웅'?1.5:2.4,24,1,true),gm.clone());pl.material.opacity=.22;pl.position.y=(op.gr==='영웅'?.75:1.2);gg.add(pl)}
        gg.position.set(gp.x,standY(gp.x,gp.z),gp.z);scene.add(gg);F.glow=gg}
      splash(F.bp.x,F.tg.y,F.bp.z,14,1.2);ripple(F.bp.x,F.tg.y,F.bp.z,.9);wake();return true}
    if(st==='bite'){F.st='bite';F.t=0;splash(F.bp.x,F.tg.y,F.bp.z,12,.9);ripple(F.bp.x,F.tg.y,F.bp.z,.75);wake();return true}
    if(st==='miss'){F.st='miss';F.t=0;wake();return true}
    if(st!=='catch')F.face2=null;
    if(st==='cast'){F.st='cast';F.t=0;F.c0=null;F.dots.visible=false;F.tr.visible=false;wake();return true}
    if(st==='aim'){F.st='aim';F.t=0;wake();return true}
    if(st==='wait'){F.st='wait';F.t=0;F.bp.copy(F.tg);wake();return true}
    return true}
  function lineSet(F,A0,B0,sag){var n=F.line.length,pv=FV3,cur=new THREE.Vector3(),prv=new THREE.Vector3().copy(A0);
    for(var i=0;i<n;i++){var t=(i+1)/n;cur.lerpVectors(A0,B0,t);cur.y-=sag*4*t*(1-t);var l=F.line[i];pv.subVectors(cur,prv);var L=pv.length();l.position.copy(prv).addScaledVector(pv,.5);l.scale.set(.011,Math.max(.001,L),.011);l.quaternion.setFromUnitVectors(UPV,pv.normalize());prv.copy(cur)}}
  var UPV=new THREE.Vector3(0,1,0);
  // 물고기 그림자 떼: 찌 둘레를 헤엄치다 한 마리가 찌로 다가와 입질·챔질
  var SHG=null;
  function shGeo(){if(SHG)return SHG;var sp=new THREE.Shape();sp.moveTo(.5,0);sp.quadraticCurveTo(.28,.17,-.12,.12);sp.quadraticCurveTo(-.3,.06,-.36,0);sp.lineTo(-.55,.16);sp.lineTo(-.5,0);sp.lineTo(-.55,-.16);sp.lineTo(-.36,0);sp.quadraticCurveTo(-.3,-.06,-.12,-.12);sp.quadraticCurveTo(.28,-.17,.5,0);SHG=new THREE.ShapeGeometry(sp,6);SHG.rotateX(-Math.PI/2);return SHG}
  function schOk(F,x,z){var c=F.tg,dx=x-c.x,dz=z-c.z;if(dx*dx+dz*dz>3.6)return false;if(dx*F.dx+dz*F.dz<-.25)return false;if(inPond(c.x,c.z)&&!inPond(x,z))return false;return true}
  function schPick(F,f){for(var i=0;i<8;i++){var a=Math.random()*Math.PI*2,r=.4+Math.random()*1.4,x=F.tg.x+Math.cos(a)*r,z=F.tg.z+Math.sin(a)*r;if(schOk(F,x,z)){f.tx=x;f.tz=z;return}}f.tx=F.tg.x+F.dx*.9;f.tz=F.tg.z+F.dz*.9}
  function schTick(F,g,dt){var st=F.st;if(!F.tg||F.tg.lengthSq()===0)return;var dx=F.tg.x-g.position.x,dz=F.tg.z-g.position.z,dl=Math.sqrt(dx*dx+dz*dz)||1;F.dx=dx/dl;F.dz=dz/dl;
    var want=(st==='aim'||st==='cast'||st==='wait'||st==='bite');if(!F.sch){if(!want)return;F.sch=[];var n=inPond(F.tg.x,F.tg.z)?3:4;for(var i=0;i<n;i++){var m=new THREE.Mesh(shGeo(),new THREE.MeshBasicMaterial({color:'#0B2236',transparent:true,opacity:0,depthWrite:false}));m.renderOrder=2;var sc=i?.48+Math.random()*.24:.78;m.scale.setScalar(sc);scene.add(m);var f={m:m,sp:.35+Math.random()*.25,o:0,ph:Math.random()*6};schPick(F,f);f.x=f.tx;f.z=f.tz;schPick(F,f);f.h=Math.atan2(f.tz-f.z,f.tx-f.x);F.sch.push(f)}}
    var wy=F.tg.y,bp=F.bp,alive=false;
    F.sch.forEach(function(f,i){var tk=i===0,go=.42,spd=f.sp,tx,tz;
      if(st==='bite'){if(tk){tx=bp.x+F.dx*.3;tz=bp.z+F.dz*.3;spd=2;go=.6}else{if(!f.fl){f.fl=1;f.tx=f.x+(f.x-bp.x)*3;f.tz=f.z+(f.z-bp.z)*3}spd=2.4;go=0}}
      else if(st==='wait'&&tk&&F.t>1){var cl=F.nt>0;tx=bp.x+(cl?F.dx*.18:Math.cos(F.t*.9)*.5);tz=bp.z+(cl?F.dz*.18:Math.sin(F.t*.9)*.5);spd=cl?1.6:.5;go=.5}
      else if(want){f.fl=0;if((f.x-f.tx)*(f.x-f.tx)+(f.z-f.tz)*(f.z-f.tz)<.04)schPick(F,f)}else go=0;
      if(tx==null){tx=f.tx;tz=f.tz}
      var th=Math.atan2(tz-f.z,tx-f.x),dh=th-f.h;while(dh>Math.PI)dh-=Math.PI*2;while(dh<-Math.PI)dh+=Math.PI*2;f.h+=dh*Math.min(1,dt*(spd>1?7:2.2));
      var dd=Math.sqrt((tx-f.x)*(tx-f.x)+(tz-f.z)*(tz-f.z)),mv=Math.min(dd,spd*dt*(st==='bite'&&tk?1:.6+.4*Math.min(1,dd)));f.x+=Math.cos(f.h)*mv;f.z+=Math.sin(f.h)*mv;
      f.o+=(go-f.o)*Math.min(1,dt*(go?1.6:3));f.m.material.opacity=f.o;f.m.visible=f.o>.01;if(f.o>.01)alive=true;
      f.m.position.set(f.x,wy+.006,f.z);f.m.rotation.y=-f.h+Math.sin(clock*(spd>1?14:6)+f.ph)*.18});
    if(!want&&!alive){F.sch.forEach(function(f){scene.remove(f.m);f.m.material.dispose()});F.sch=null}}
  function fshTick(dt){var any=fxWater(dt);for(var id in FSH){var F=FSH[id],a=F.a;if(A[id]!==a){fishOff(id);continue}var g=a.g;FV.copy(a.t).sub(g.position);FV.y=0;if(FV.length()>.35){fishOff(id);continue}any=true;F.t+=dt;var ra=a.arms[1],la=a.arms[0],rd=F.rod,st=F.st,bend=0;if(rd.g.parent!==ra){if(rd.g.parent)rd.g.parent.remove(rd.g);ra.add(rd.g)}
      g.position.y=standY(g.position.x,g.position.z);if(F.face!=null&&st!=='catch')g.rotation.y=F.face;rd.g.visible=st!=='catch';
      if(st==='idle'||st==='aim'){ra.rotation.x=-2.55+Math.sin(clock*2)*.04;la.rotation.x=-.3;rd.g.rotation.x=2.05}
      else if(st==='cast'){var f=Math.min(1,F.t/.32);ra.rotation.x=-2.55+(1.8*(f<1?f*f:1));if(F.t>.32)ra.rotation.x=-.75-(Math.min(1,(F.t-.32)/.4))*.25;la.rotation.x=-.3;bend=f<1?-.06:0}
      else if(st==='wait'){ra.rotation.x=-1+Math.sin(clock*1.3)*.03;la.rotation.x=-.45}
      else if(st==='bite'){ra.rotation.x=-1.05+Math.sin(clock*22)*.05;la.rotation.x=-.45;bend=.12+Math.sin(clock*25)*.06}
      else if(st==='reel'){var tn=F.ten;ra.rotation.x=-1.35+Math.sin(clock*18)*.03*tn;la.rotation.x=-1.05;bend=.06+.2*tn;rd.reel.rotation.x-=dt*(6+tn*10)}
      else if(st==='catch'){ra.rotation.x=la.rotation.x=-2.95}
      else if(st==='miss'){ra.rotation.x=-1+Math.min(1,F.t*3)*.5;la.rotation.x=-.3}
      rd.seg.forEach(function(s,i){if(i)s.rotation.x=bend*(i===3?1.3:1)});
      g.updateMatrixWorld(true);rd.tip.getWorldPosition(FV);
      var wy=F.tg.y,bp=F.bp,b=F.bob;
      if(st==='idle'||st==='aim'){bp.set(FV.x,FV.y-.42,FV.z);b.position.copy(bp);b.rotation.set(0,0,Math.sin(clock*3)*.15);FV2.set(FV.x,FV.y-.34,FV.z);lineSet(F,FV,FV2,0);
        if(st==='aim'&&F.tg.lengthSq()>0){F.dots.visible=true;F.tr.visible=true;F.tr.position.set(F.tg.x,wy+.02,F.tg.z);F.tr.scale.setScalar(1+Math.sin(clock*5)*.08);var hgt=1.1+FV.distanceTo(F.tg)*.12;F.dots.children.forEach(function(d,i){var t=(i+1)/15,tt=(t+clock*.35)%1;d.position.lerpVectors(FV,F.tg,tt);d.position.y+=hgt*4*tt*(1-tt);d.scale.setScalar(.75+.25*Math.sin(tt*Math.PI))})}else{F.dots.visible=false;F.tr.visible=false}}
      else if(st==='cast'){var ft=Math.max(0,Math.min(1,(F.t-.22)/.7));if(F.t<=.22||!F.c0){bp.set(FV.x,FV.y-.42,FV.z);F.c0=bp.clone()}else{var h2=1.3+F.c0.distanceTo(F.tg)*.15;bp.lerpVectors(F.c0,F.tg,ft);bp.y+=h2*4*ft*(1-ft)}
        b.position.copy(bp);b.rotation.z=(1-ft)*6;lineSet(F,FV,bp,.1*(1-ft));if(ft>=1){F.st='wait';F.t=0;bp.copy(F.tg);ripple(bp.x,wy,bp.z,.55);splash(bp.x,wy,bp.z,5,.45)}}
      else if(st==='wait'){var nb=F.nt>0?(F.nt-=dt,Math.max(0,Math.sin(F.nt*26))*.09):0;b.position.set(bp.x,wy+.02+Math.sin(clock*2.1)*.012-Math.max(0,nb),bp.z);b.rotation.set(Math.sin(clock*1.7)*.08,0,Math.sin(clock*1.3)*.08);if(Math.random()<dt*.4)ripple(bp.x,wy,bp.z,.22);lineSet(F,FV,b.position,.18+FV.distanceTo(bp)*.03)}
      else if(st==='bite'){var pk=Math.min(1,F.t/.12),dr=Math.min(.35,F.t*.3);b.position.set(bp.x+F.dx*dr+Math.sin(clock*31)*.03,wy-.05-pk*.17-Math.abs(Math.sin(clock*13))*.05,bp.z+F.dz*dr);b.rotation.set(Math.sin(clock*27)*.5,0,Math.sin(clock*23)*.5);if((F.rt=(F.rt||0)-dt)<=0){F.rt=.28;ripple(bp.x,wy,bp.z,.45);if(Math.random()<.5)splash(bp.x,wy,bp.z,3,.5)}lineSet(F,FV,b.position,.02)}
      else if(st==='reel'){if(F.auto)F.p=Math.min(.85,F.p+dt*.2),F.ten=.5+Math.sin(F.t*3)*.3;var gx=g.position.x+Math.sin(F.face||0)*1.1,gz=g.position.z+Math.cos(F.face||0)*1.1,p=F.p,zz=Math.sin(F.t*2.3)*(1-p)*.7,px=-Math.cos(F.face||0),pz=Math.sin(F.face||0);
        bp.set(F.tg.x+(gx-F.tg.x)*p+px*zz,wy,F.tg.z+(gz-F.tg.z)*p+pz*zz);b.position.set(bp.x,wy-.04-Math.abs(Math.sin(clock*9))*.03*F.ten,bp.z);b.rotation.set(Math.sin(clock*14)*.3,0,0);
        F.sh.position.set(bp.x-Math.sin(F.face||0)*.35,wy+.01,bp.z-Math.cos(F.face||0)*.35);F.sh.rotation.z=-(F.face||0)+Math.sin(F.t*5)*.3;F.sh.material.opacity=.32;
        if((F.rt=(F.rt||0)-dt)<=0){F.rt=.5-F.ten*.3;ripple(bp.x,wy,bp.z,.35+F.ten*.3);if(F.ten>.55)splash(bp.x,wy,bp.z,2+Math.round(F.ten*4),.6)}lineSet(F,FV,b.position,.01);
        if(F.bj){var J=F.bj;F.bjt-=dt;if(F.bjt<=0&&!J.visible){J.visible=true;J.u=0;J.x0=bp.x;J.z0=bp.z;J.dr=Math.random()<.5?1:-1;splash(bp.x,wy,bp.z,12,1.1);ripple(bp.x,wy,bp.z,.8)}
          if(J.visible){J.u+=dt/.9;var u=Math.min(1,J.u);J.position.set(J.x0+px*J.dr*u*.9,wy+2.1*4*u*(1-u)-.1,J.z0+pz*J.dr*u*.9);J.rotation.set(0,(F.face||0)+Math.PI/2*J.dr,(u-.5)*-2.2*J.dr);if(u>=1){J.visible=false;F.bjt=2.2+Math.random()*1.2;splash(J.position.x,wy,J.position.z,14,1.2);ripple(J.position.x,wy,J.position.z,.9)}}}}
      else if(st==='catch'){var ct=Math.min(1,F.t/.75),fc=F.face2!=null?F.face2:(F.face2=Math.atan2(cam.position.x-g.position.x,cam.position.z-g.position.z)),hold=FV2.set(g.position.x+Math.sin(fc)*.3,g.position.y+g.scale.y*2.15,g.position.z+Math.cos(fc)*.3),fg=F.fishG;g.rotation.y=fc;F.sh.material.opacity=0;b.visible=false;F.line.forEach(function(l){l.visible=false});
        if(ct<1){fg.position.lerpVectors(F.from,hold,ct);fg.position.y+=1.2*4*ct*(1-ct);fg.rotation.set(0,fc,ct*Math.PI*4)}else{fg.position.copy(hold);fg.position.y+=Math.sin(clock*3)*.02;fg.rotation.set(0,fc,Math.sin(clock*9)*.12)}
        if(F.glow){F.glow.rotation.y+=dt*.6;F.glow.children.forEach(function(n,i){n.material.opacity=(i?.2:.5)+Math.sin(clock*4)*.08})}}
      else if(st==='miss'){var mt=Math.min(1,F.t/.6);bp.lerp(FV2.set(FV.x,FV.y-.42,FV.z),Math.min(1,dt*5));b.position.copy(bp);F.sh.material.opacity=Math.max(0,.32-mt*.4);lineSet(F,FV,bp,.05);if(F.t>.7){F.st='idle';F.t=0}}
      if(st!=='catch'){b.visible=true;F.line.forEach(function(l){l.visible=true})}
      if(st!=='reel'&&st!=='miss')F.sh.material.opacity=0;schTick(F,g,dt)}
    return any}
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
  function petGoal(a){for(var k=0;k<8;k++){var x=a.g.position.x+(Math.random()-.5)*7,z=a.g.position.z+(Math.random()-.5)*7;if(onLand(x,z,2)&&(LAND||x<H-4.5)&&Math.hypot(x-pc.x,z-pc.z)>1.6){a.t.set(x,0,z);return}}a.t.set(pc.x+(Math.random()-.5)*8,0,pc.z+(Math.random()-.5)*8)}
  function petTick(dt){PETS.forEach(function(a){var g=a.g;if(a.wait>0){a.wait-=dt;return}var d=tmp.copy(a.t).sub(g.position);d.y=0;var L=d.length();
      if(L<.08){a.wait=1.5+Math.random()*4;petGoal(a);g.position.y=0;return}d.normalize();g.position.addScaledVector(d,Math.min(L,a.sp*dt));g.rotation.y=Math.atan2(d.x,d.z);a.ph+=dt*(a.hop?9:13);
      g.position.y=a.hop?Math.abs(Math.sin(a.ph))*.12:0;a.legs.forEach(function(l,i){l.rotation.x=Math.sin(a.ph+(i%2?Math.PI:0))*.6})})}
  // 오피스 거리
  var offG=new THREE.Group(),offKey='';scene.add(offG);var TN=['무너진 창고','작은 사무실','2층 상가','빌딩','고층 빌딩'];
  var WINM={};function winMat(col,lit){var k=col+(lit?'1':'0');if(!WINM[k]){var m=new THREE.MeshLambertMaterial({color:col,emissive:col,emissiveIntensity:.2,map:WINT,emissiveMap:WINT});m.userData.win=[col,lit];WINM[k]=m;winNight(m)}return WINM[k]}
  function winNight(m){var n=(typeof ENV!=='undefined'&&ENV)?ENV.night:0,c=m.userData.win[0];if(m.userData.win[1]){m.color.set(mixC(c,'#FFE9B8',n));m.emissive.set(mixC(c,'#FFB547',n));m.emissiveIntensity=.2+n*1.35}else{m.color.set(mixC(c,'#34405A',n*.8));m.emissive.set(c);m.emissiveIntensity=.2*(1-n)}}
  function winRow(g,w,y,z,n,col,tag,lt){for(var i=0;i<n;i++){var x=-w/2+(i+.5)*w/n;g.add(tag(mesh(new THREE.BoxGeometry(w/n*.6,.42,.05),lt?winMat(col,lt()):(WMC['w'+col]||(WMC['w'+col]=new THREE.MeshLambertMaterial({color:col,emissive:col,emissiveIntensity:.2,map:WINT,emissiveMap:WINT}))),x,y,z,0)))}}
  function boardTex(t){var cv=document.createElement('canvas');cv.width=512;cv.height=320;var x=cv.getContext('2d');
    var gr=x.createLinearGradient(0,0,0,320);gr.addColorStop(0,'#E2B77E');gr.addColorStop(1,'#C08A4E');x.fillStyle=gr;x.fillRect(0,0,512,320);
    x.strokeStyle='rgba(90,55,25,.28)';x.lineWidth=3;for(var i=1;i<7;i++){x.beginPath();x.moveTo(0,i*45+Math.sin(i)*5);x.bezierCurveTo(160,i*45+8,340,i*45-8,512,i*45+4);x.stroke()}
    x.strokeStyle='#6B4226';x.lineWidth=22;x.strokeRect(11,11,490,298);
    x.fillStyle='#24140A';x.textAlign='center';x.textBaseline='middle';var W2=440,fs=96,L=[];
    function wrap(f){x.font='900 '+f+'px sans-serif';var out=[],cur='';Array.from(t).forEach(function(ch){if(x.measureText(cur+ch).width>W2&&cur){out.push(cur);cur=ch.trim()?ch:''}else cur+=ch});if(cur)out.push(cur);return out}
    while(fs>34){L=wrap(fs);if(L.length<=2&&L.length*fs*1.15<=250)break;fs-=6}L=L.slice(0,3);
    L.forEach(function(s2,i){x.fillText(s2,256,160+(i-(L.length-1)/2)*fs*1.12)});
    var tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=4;return tx}
  var EVT=null,EVC=null;function evTex(fresh){if(EVT&&!fresh)return EVT;if(EVC&&fresh){var t2=new THREE.CanvasTexture(EVC);t2.colorSpace=THREE.SRGBColorSpace;return t2}var cv=document.createElement('canvas');EVC=cv;cv.width=cv.height=128;var x=cv.getContext('2d');
    x.fillStyle='#FFFFFF';x.beginPath();x.arc(64,64,62,0,Math.PI*2);x.fill();x.fillStyle='#22C36E';x.beginPath();x.arc(64,64,54,0,Math.PI*2);x.fill();x.fillStyle='#FFFFFF';x.beginPath();x.moveTo(72,14);x.lineTo(34,72);x.lineTo(60,72);x.lineTo(52,114);x.lineTo(94,52);x.lineTo(66,52);x.closePath();x.fill();
    EVT=new THREE.CanvasTexture(cv);EVT.colorSpace=THREE.SRGBColorSpace;return fresh?evTex(1):EVT}
  // 전기차 충전기: 전기 밴 가진 대표 사무실 앞
  var EVS={},evKeep={};
  function charger(g,o2){var c=new THREE.Group(),t=o2.tier,sx=t===0?1.25:-1.22,sz=1.25;c.position.set(sx,0,sz);c.rotation.y=sx>0?-.5:.5;c.scale.setScalar(1.35);g.add(c);
    var wh=M('#F4F7FB'),bl=M('#1E7BE6'),dk=M('#25303D');
    c.add(mesh(new THREE.BoxGeometry(.7,.04,.55),M('#2BB673'),0,.1,.1,2));
    var pd=mesh(new THREE.BoxGeometry(.34,.05,.24),M('#FFFFFF'),0,.13,.16,0);c.add(pd);
    c.add(mesh(new THREE.BoxGeometry(.34,1.15,.26),wh,0,.68,0));c.add(mesh(new THREE.BoxGeometry(.38,.1,.3),bl,0,1.3,0));
    c.add(mesh(new THREE.BoxGeometry(.36,.06,.28),dk,0,.12,0));
    var scr=mesh(new THREE.BoxGeometry(.24,.2,.02),new THREE.MeshLambertMaterial({color:'#0E2A1E',emissive:'#20E07A',emissiveIntensity:.35}),0,.98,.135,0);c.add(scr);
    var bolt=mesh(new THREE.PlaneGeometry(.2,.2),new THREE.MeshBasicMaterial({map:evTex(1),transparent:true}),0,.66,.132,0);c.add(bolt);
    var hol=mesh(new THREE.BoxGeometry(.1,.12,.08),dk,.2,.62,.02,0);c.add(hol);var coil=mesh(new THREE.TorusGeometry(.13,.025,6,14),dk,.22,.42,.05,0);coil.rotation.y=Math.PI/2;c.add(coil);
    EVS[o2.id]={g:g,c:c,scr:scr,coil:coil,cab:null,lab:null,pct:-1,on:false,t:0};}
  var evAcc=0,evLast=0;function evTick(dt){var nw=performance.now()/1000;evAcc+=Math.min(5,nw-(evLast||nw));evLast=nw;var any=false;for(var id in EVS){var e=EVS[id];e.scr.material.emissiveIntensity=e.on?.55+Math.sin(clock*5)*.35:.3;}
    if(evAcc<.5)return any;var step=evAcc;evAcc=0;
    for(var id2 in EVS){var e2=EVS[id2],a=A[id2],cp=new THREE.Vector3();e2.c.getWorldPosition(cp);
      var near=a&&a.vk===6&&a.riding&&a.veh&&a.t.distanceTo(a.g.position)<.05&&Math.hypot(a.g.position.x-cp.x,a.g.position.z-cp.z)<5.2;
      if(near&&!e2.on){e2.on=true;if(e2.pct<0)e2.pct=20+Math.floor(Math.random()*30);evCable(e2,a)}
      else if(!near&&e2.on){e2.on=false;evOff(e2)}
      if(e2.on){var np=Math.min(100,e2.pct+step*2.5);if(Math.floor(np/5)!==Math.floor(e2.pct/5)||!e2.lab)evLabel(e2,np);e2.pct=np;var pm=a.veh.userData.port;if(pm)pm.material.emissiveIntensity=np>=100?.9:.6}}
    return any}
  function evCable(e,a){var pm=a.veh.userData.port,p1=new THREE.Vector3(),p0=new THREE.Vector3();e.coil.getWorldPosition(p0);if(pm)pm.getWorldPosition(p1);else p1.copy(a.g.position).setY(.9);
    var mid=p0.clone().lerp(p1,.5);mid.y=Math.min(p0.y,p1.y)-.35;var cu=new THREE.QuadraticBezierCurve3(p0,mid,p1);
    e.a=a;e.cab=new THREE.Mesh(new THREE.TubeGeometry(cu,16,.03,5,false),M('#25303D'));scene.add(e.cab);e.coil.visible=false}
  function evOff(e){if(e.cab){scene.remove(e.cab);e.cab.geometry.dispose();e.cab=null}e.coil.visible=true;if(e.lab){e.c.remove(e.lab);e.lab.material.map.dispose();e.lab.material.dispose();e.lab=null}
    if(e.a&&e.a.veh&&e.a.veh.userData.port)e.a.veh.userData.port.material.emissiveIntensity=0;e.a=null}
  function evLabel(e,p){if(e.lab){e.c.remove(e.lab);e.lab.material.map.dispose();e.lab.material.dispose()}e.lab=spSign(e.c,p>=100?'🔋 다 찼어요':'⚡ 충전 중 '+Math.floor(p)+'%',null,1.85,p>=100,.7)}
  function wallBoard(g,t,tier,tag){var b=new THREE.Group(),wd=M('#7A4A2A'),face=new THREE.MeshLambertMaterial({map:boardTex(t)});
    b.position.set(tier===0?.62:.52,tier===0?.78:1.0,tier===0?1.08:1.0);g.add(b);
    b.add(mesh(new THREE.BoxGeometry(1.18,.8,.06),wd,0,0,0));b.add(tag(mesh(new THREE.BoxGeometry(1.06,.68,.02),face,0,0,.04,0)));
    [-.42,.42].forEach(function(x){b.add(mesh(new THREE.CylinderGeometry(.025,.025,.06,6),M('#3A3F46'),x,.27,.04,0))});b.rotation.z=tier===0?-.06:0}
  var OFM=[];
  function buildOffice(g,o2,noHit){function tag(n){n.userData.office=o2.id;if(!noHit)hit.push(n);return n}
    if(!o2.empty&&o2.board)wallBoard(g,o2.board,o2.tier,tag);
    g.add(tag(mesh(new THREE.BoxGeometry(3.1,.08,3.1),OFM[o2.empty?0:1]||(OFM[o2.empty?0:1]=texMat(o2.empty?'#E6DDCB':'#FFFFFF',TILE)),0,.04,0,2)));
    if(o2.empty){[[-1.4,-1.4],[1.4,-1.4],[-1.4,1.4],[1.4,1.4]].forEach(function(q){g.add(mesh(new THREE.BoxGeometry(.12,.5,.12),M('#C9B48F'),q[0],.25,q[1]))});
      g.add(tag(mesh(new THREE.BoxGeometry(2.9,.06,.06),M('#C9B48F'),0,.42,1.4,0)));return}
    var t=o2.tier,ac=o2.col||'#1E7BE6',h,wsd=hsh(o2.id),wi=0,wr=[1,1,.66,.7,.76][t]||.7,lt=noHit?null:function(){wi++;var r=Math.sin((wsd%9973+wi*7.31)*12.9898)*43758.5453;return (r-Math.floor(r))<wr},w1=function(){return lt?winMat('#BFE3FA',1):M('#BFE3FA',{emissive:'#8fd0ff',emissiveIntensity:.2})};
    if(t===0){var wm=M('#8C8170'),wd=M('#6B5E4E'),rs=M('#9A6B4A'),zn=M('#7F8B95'),pl=M('#9C6A47');
      function pc(gm,mm,x,y,z,rx,ry,rz,tg){var n=mesh(gm,mm,x,y,z);n.rotation.set(rx||0,ry||0,rz||0);g.add(tg?tag(n):n);return n}
      // 뒷벽: 판자 사이사이 구멍
      [[-.95,.5,1.0],[-.45,.38,.76],[.2,.55,1.1],[.75,.3,.6],[1.05,.45,.9]].forEach(function(q){pc(new THREE.BoxGeometry(.4,q[2],.07),q[0]>0?wm:wd,q[0],q[2]/2,-.92,0,0,(q[1]-.45)*.15,1)});
      // 왼쪽 벽: 반쯤 무너짐
      pc(new THREE.BoxGeometry(.07,1.05,.7),wm,-1.12,.52,-.55,0,0,.05,1);pc(new THREE.BoxGeometry(.07,.45,.6),wd,-1.12,.22,.25,0,0,-.12,1);
      // 오른쪽 벽: 구멍 난 판자
      pc(new THREE.BoxGeometry(.07,1.1,.45),wm,1.12,.55,-.65,0,0,0,1);pc(new THREE.BoxGeometry(.07,.5,.4),wd,1.12,.85,0,0,0,.1,1);pc(new THREE.BoxGeometry(.07,.35,.5),wm,1.12,.18,.5,0,0,0,1);
      // 기둥
      [[-1.12,-.92],[1.12,-.92],[1.12,.92]].forEach(function(q){pc(new THREE.BoxGeometry(.1,1.2,.1),wd,q[0],.6,q[1])});pc(new THREE.BoxGeometry(.1,.7,.1),wd,-1.12,.35,.92,0,0,.2);
      // 지붕: 녹슨 슬레이트 몇 장만 남음, 하나는 떨어져 기대 있음
      pc(new THREE.BoxGeometry(.8,.05,1.2),zn,-.6,1.2,-.35,.18,0,.06,1);pc(new THREE.BoxGeometry(.7,.05,.9),rs,.55,1.15,-.5,.12,0,-.1,1);pc(new THREE.BoxGeometry(.5,.05,.7),zn,.6,1.08,.45,.25,.2,.05,1);
      pc(new THREE.BoxGeometry(.8,.05,1.1),rs,1.45,.55,.2,0,0,1.15,1);pc(new THREE.BoxGeometry(2.4,.08,.08),wd,0,1.22,-.9,0,0,.04);
      // 문짝: 한쪽 경첩만 남아 기울어짐
      pc(new THREE.BoxGeometry(.6,.9,.05),pl,-.25,.45,.95,0,.35,-.18,1);for(var i=0;i<3;i++)pc(new THREE.BoxGeometry(.5,.03,.06),M('#7E5236'),-.25,.2+i*.25,.97,0,.35,-.18);
      pc(new THREE.BoxGeometry(.9,.08,.12),pl,.6,.08,1.1,0,.5,0);pc(new THREE.BoxGeometry(.7,.08,.12),wd,-.9,.06,1.25,0,-.7,.05);
      // 잔해
      [[-.6,.08,.3,.22],[.3,.06,-.2,.15],[.9,.1,.75,.25],[-1.4,.07,-.2,.18]].forEach(function(q){pc(new THREE.BoxGeometry(q[3],q[3]*.6,q[3]),M(q[0]>0?'#A99D8A':'#7A6E5E'),q[0],q[1],q[2],0,q[0]*2,0)});
      var tr=mesh(new THREE.TorusGeometry(.18,.08,6,12),M('#2E3138'),1.45,.09,-.9);tr.rotation.x=Math.PI/2;g.add(tr);
      g.add(mesh(new THREE.BoxGeometry(.5,.45,.5),M('#C8A06A'),-1.5,.23,.95));h=1.3}
    else if(t===1){g.add(tag(mesh(new THREE.BoxGeometry(2.3,1.5,1.9),WM('#F6F2EA'),0,.75,0)));g.add(tag(mesh(new THREE.BoxGeometry(2.45,.14,2.05),M(ac),0,1.55,0)));
      var aw=mesh(new THREE.BoxGeometry(2.2,.06,.55),M(ac),0,1.12,1.2,0);aw.rotation.x=.35;g.add(aw);g.add(mesh(new THREE.BoxGeometry(.6,.9,.05),w1(),-.45,.45,.96,0));
      g.add(mesh(new THREE.BoxGeometry(.7,.5,.05),w1(),.6,.85,.96,0));g.add(mesh(new THREE.CylinderGeometry(.18,.14,.3,8),M('#7C5A3A'),1.35,.15,1.05));g.add(mesh(new THREE.SphereGeometry(.25,8,6),M('#5FB565'),1.35,.45,1.05));h=1.8}
    else{var fl2=t===2?2:t===3?4:7,fh=.85,w=t===4?2.1:2.3,bc=t===2?'#EFE5D6':t===3?'#DCE7F2':'#CCDDF0';h=fl2*fh+.2;
      g.add(tag(mesh(new THREE.BoxGeometry(w,h,1.95),WM(bc),0,h/2,0)));
      for(var f=0;f<fl2;f++){winRow(g,w*.86,.55+f*fh,.99,t===2?3:4,t===2?'#BFE3FA':'#9FD0F7',tag,lt);winRow(g,w*.86,.55+f*fh,-.99,t===2?3:4,'#9FD0F7',tag,lt)}
      g.add(mesh(new THREE.BoxGeometry(w+.1,.16,2.05),M(ac),0,h+.08,0,0));
      if(t===2){var aw2=mesh(new THREE.BoxGeometry(w,.06,.5),M(ac),0,.95,1.2,0);aw2.rotation.x=.35;g.add(aw2)}
      if(t>=3){g.add(mesh(new THREE.BoxGeometry(.9,.5,.8),M('#B8C4CF'),.4,h+.4,-.2));}
      if(t===4){g.add(mesh(new THREE.CylinderGeometry(.04,.04,1.2,6),M('#5A6B80'),-.5,h+.7,0));g.add(mesh(new THREE.SphereGeometry(.12,8,6),M('#FF5A5A',{emissive:'#FF2A2A',emissiveIntensity:.6}),-.5,h+1.3,0,0))}
      h+=.3}
    if(o2.ev&&!noHit)charger(g,o2);
    if(!noHit)sign(g,(o2.mine?'⭐ ':'')+String(o2.name).slice(0,8)+(o2.cap?' '+o2.cap:''),(o2.rn?'📍'+o2.rn+' · ':'')+TN[t],h+.8,o2.mine,.9,o2.rc)}
  var RGM={};var regG=new THREE.Group(),regKey='';scene.add(regG);
  var scatG=null;function scatter(list){if(scatG){scene.remove(scatG);scatG.traverse(function(n){if(n.isInstancedMesh)n.dispose()})}scatG=new THREE.Group();scene.add(scatG);
    var P2=[],i,x,z,hsh=function(a){var s=Math.sin(a*127.1)*43758.5453;return s-Math.floor(s)};
    function blocked(x,z){if(Math.hypot(x-pc.x,z-pc.z)<7.2)return true;for(var e2=0;e2<EXCL.length;e2++)if(Math.hypot(x-EXCL[e2][0],z-EXCL[e2][1])<EXCL[e2][2]+1.2)return true;if(!onLand(x,z,2.2))return true;if(!LAND&&x>H-5.2)return true;
      if(Math.abs(x)<1.6&&z<-4&&z>-9.5)return true;
      for(var k=0;k<list.length;k++){var r=list[k],c=P(r.x,r.y);if(Math.abs(x-c.x)<r.w/2+1.1&&Math.abs(z-c.z)<r.h/2+1.6)return true}return false}
    var STP=LAND?4.2:3.1;for(x=-H+3;x<H-3;x+=STP)for(z=-H+3;z<H-3;z+=STP){var j=x*31+z*7,xx=x+(hsh(j)-.5)*1.8,zz=z+(hsh(j+1)-.5)*1.8;if(hsh(j+2)<.45||blocked(xx,zz))continue;P2.push([xx,zz,.7+hsh(j+3)*.5,hsh(j+4)])}
    if(!P2.length)return;AOT=P2;forest(P2,scatG);aoPaint();var dm=new THREE.Object3D(),col=new THREE.Color();
    var FL=[];P2.forEach(function(q,k){for(var f=0;f<5;f++){var a2=q[3]*9+f*1.3,r2=.9+((k*7+f*3)%5)*.12;FL.push([q[0]+Math.cos(a2)*r2,q[1]+Math.sin(a2)*r2,(k+f)%5])}});
    if(FL.length){var fm=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.11,0),M('#FFFFFF'),FL.length),fc=['#FF8FB1','#FFD24A','#FFFFFF','#B79CFF','#FF9A6B'];FL.forEach(function(q,k){dm.position.set(q[0],.13,q[1]);dm.rotation.set(0,0,0);dm.scale.setScalar(1);dm.updateMatrix();fm.setMatrixAt(k,dm.matrix);fm.setColorAt(k,col.set(fc[q[2]]))});scatG.add(fm)}
    wake()}
  function regions(list){var k=JSON.stringify(list);if(k===regKey)return;regKey=k;hit=hit.filter(function(m){return m.userData.region==null});regG.children.slice().forEach(function(c){regG.remove(c)});
    list.forEach(function(r){var p=P(r.x,r.y),g=new THREE.Group();g.position.copy(p);regG.add(g);
      var rc=new THREE.Color(r.col||'#8A94A6'),pc=new THREE.Color(r.id==='etc'?'#F4F2EA':'#FFFFFF').multiply(new THREE.Color(GTINT)).lerp(rc,r.id==='etc'?.12:.2),pk=pc.getHexString()+r.w+'x'+r.h,pa=mesh(new THREE.BoxGeometry(r.w,.05,r.h),RGM[pk]||(RGM[pk]=texMat('#'+pc.getHexString(),texRep(GRASS,r.w/4.5,r.h/4.5))),0,.025,0,2);pa.userData.ground=1;hit.push(pa);g.add(pa);
      var bm=new THREE.MeshLambertMaterial({color:r.col||'#8A94A6',transparent:true,opacity:.55,depthWrite:false});[[0,-r.h/2,r.w+.2,.16],[0,r.h/2,r.w+.2,.16],[-r.w/2,0,.16,r.h+.2],[r.w/2,0,.16,r.h+.2]].forEach(function(q){g.add(mesh(new THREE.BoxGeometry(q[2],.08,q[3]),bm,q[0],.06,q[1]))});
      if(r.cnt!=null){var fg=new THREE.Group();fg.position.set(-r.w/2+.35,0,-r.h/2+.35);g.add(fg);var pm=M('#E9EEF4'),fm2=new THREE.MeshLambertMaterial({color:r.col||'#8A94A6',side:THREE.DoubleSide});
        var po2=mesh(new THREE.CylinderGeometry(.06,.08,3.6,8),pm,0,1.8,0);po2.userData.region=r.id;hit.push(po2);fg.add(po2);fg.add(mesh(new THREE.SphereGeometry(.13,10,8),M('#F2C94C'),0,3.65,0,0));fg.add(mesh(new THREE.CylinderGeometry(.22,.26,.14,12),M('#3A3F47'),0,.07,0));
        var cg2=new THREE.PlaneGeometry(1.5,.95,6,1),pa2=cg2.attributes.position;for(var vi=0;vi<pa2.count;vi++){var vx=pa2.getX(vi)+.75;pa2.setZ(vi,Math.sin(vx*3.2)*.09*vx)}cg2.computeVertexNormals();
        var cl=mesh(cg2,fm2,.78,3.1,0,1);cl.userData.region=r.id;hit.push(cl);fg.add(cl);fg.rotation.y=.5}
      var sa=sign(g,'📍 '+r.name,r.cnt!=null?'대표 '+r.cnt+'명':null,r.cnt!=null?4.25:3.4,0,1.3,'#fff','rg',r.col||'#3F6B33');sa.position.z=-r.h/2-.2});
    if(typeof lxSet==='function'){var k=lxFix;list.forEach(function(r){var p=P(r.x,r.y),ex=r.w/2+.35,ez=r.h/2+.35;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){lxSet(k++,p.x+q[0]*ex,p.z+q[1]*ez)})});lxDone(k)}
    scatter(list);wake()}
  function offices(list){var k=JSON.stringify(list);if(k===offKey)return;offKey=k;hit=hit.filter(function(m){return m.userData.office==null});
    for(var ek in EVS){var eo=EVS[ek];if(eo.cab){scene.remove(eo.cab);eo.cab.geometry.dispose()}var keep=list.some(function(x){return x.id===ek&&x.ev});EVS[ek]=null;delete EVS[ek];if(keep)evKeep[ek]=eo.pct}
    offG.children.slice().forEach(function(c){offG.remove(c);c.traverse(function(n){if(n.geometry&&!n.isSprite)n.geometry.dispose();if(n.material&&n.material.map){n.material.map.dispose();n.material.dispose()}})});
    AOF=list;aoPaint();list.forEach(function(o2){var g=new THREE.Group();g.position.copy(P(o2.x,o2.y));offG.add(g);buildOffice(g,o2);if(EVS[o2.id]&&evKeep[o2.id]!=null)EVS[o2.id].pct=evKeep[o2.id]});offLights(list);offDots(list);offIce(list);wake()}
  var offIceM=null;function offIce(list){if(offIceM){scene.remove(offIceM);offIceM.dispose();offIceM=null}if(SEASON!=='w')return;var Q=[];list.forEach(function(o2){if(o2.empty||!(o2.tier>=1))return;var c=P(o2.x,o2.y),t=o2.tier,y=t===1?1.48:(t===2?2:t===3?4:7)*.85+.2,hw=t===1?1.2:((t===4?2.1:2.3)+.1)/2-.05;
      [1.02,-1.02].forEach(function(z,zi){for(var x=-hw;x<=hw+.01;x+=.27){var k=Q.length;Q.push([c.x+x,y,c.z+z,.55+rnd(k*3.7+o2.tier)*.9])}})});if(!Q.length)return;
    var m=new THREE.InstancedMesh(ICEG,ICEM,Q.length),d=new THREE.Object3D();Q.forEach(function(q,k){d.position.set(q[0],q[1],q[2]);d.scale.set(1,q[3],1);d.updateMatrix();m.setMatrixAt(k,d.matrix)});scene.add(m);offIceM=m}
  // 사무실 접속 불: 주차장 빈자리 표시등처럼 작은 기둥 위 공 하나 (주인 접속 중=초록, 아니면 빨강). 공·기둥 각각 한 번에 그림
  var dtBG=new THREE.SphereGeometry(.17,10,8),dtPG=new THREE.CylinderGeometry(.035,.035,1,6),dtBM=new THREE.MeshBasicMaterial({color:'#fff'}),dtPM=M('#6B7280'),dtL=null,DTON={},DTG=new THREE.Color('#22C55E'),DTR=new THREE.Color('#EF4444');
  function offDots(list){if(dtL){scene.remove(dtL.b);scene.remove(dtL.p);dtL.b.dispose();dtL.p.dispose();dtL=null}
    var L=list.filter(function(o2){return !o2.empty});if(!L.length)return;var n=L.length,b=new THREE.InstancedMesh(dtBG,dtBM,n),p=new THREE.InstancedMesh(dtPG,dtPM,n),d=new THREE.Object3D(),ids=[];
    L.forEach(function(o2,k){var q=P(o2.x,o2.y),sx=o2.tier===0?-1.38:1.38,h=o2.tier>=3?1.5:1.1;ids.push(o2.id);
      d.position.set(q.x+sx,h/2,q.z+1.42);d.scale.set(1,h,1);d.updateMatrix();p.setMatrixAt(k,d.matrix);
      d.position.set(q.x+sx,h+.12,q.z+1.42);d.scale.setScalar(1);d.updateMatrix();b.setMatrixAt(k,d.matrix);b.setColorAt(k,DTON[o2.id]?DTG:DTR)});
    b.instanceMatrix.needsUpdate=true;p.instanceMatrix.needsUpdate=true;if(b.instanceColor)b.instanceColor.needsUpdate=true;scene.add(p);scene.add(b);dtL={b:b,p:p,ids:ids}}
  function presence(on){on=on||{};var ch=false;if(dtL)dtL.ids.forEach(function(id,k){var v=!!on[id];if(v!==!!DTON[id]||dtL.first!==1){dtL.b.setColorAt(k,v?DTG:DTR);ch=true}});DTON={};for(var u in on)if(on[u])DTON[u]=1;if(dtL){dtL.first=1;if(ch&&dtL.b.instanceColor){dtL.b.instanceColor.needsUpdate=true;wake()}}}
  // 사무실 문 앞 등: 단계마다 자리, 창고는 희미하게
  var ofBM=new THREE.MeshBasicMaterial({color:'#EDE6D3'}),ofPM=glowM('#FFC56E'),ofHM=haloM(1.5),ofL=null,ofBG=new THREE.SphereGeometry(.09,8,6);
  var DOOR=[[.15,1.02,.72],[-.45,.98,1.03],[0,.8,1.06],[0,1.0,1.04],[0,1.0,1.04]];
  function offLights(list){if(ofL){scene.remove(ofL.b);scene.remove(ofL.p);scene.remove(ofL.h);ofL.b.dispose();ofL.p.dispose();ofL.h.geometry.dispose();ofL=null}
    var L=list.filter(function(o2){return !o2.empty});if(!L.length)return;var n=L.length,b=new THREE.InstancedMesh(ofBG,ofBM,n),p=new THREE.InstancedMesh(poolG,ofPM,n),hp=new Float32Array(n*3),hc=new Float32Array(n*3),d=new THREE.Object3D(),c=new THREE.Color();
    L.forEach(function(o2,k){var q=P(o2.x,o2.y),dp=DOOR[o2.tier]||DOOR[1],k2=o2.tier===0?.45:1,big=o2.tier>=3?1.25:1;d.position.set(q.x+dp[0],dp[1],q.z+dp[2]);d.scale.setScalar(1);d.updateMatrix();b.setMatrixAt(k,d.matrix);b.setColorAt(k,c.setScalar(o2.tier===0?.8:1));
      d.position.set(q.x+dp[0]*.5,.075,q.z+1.75);d.scale.set(3.4*big,1,2.6*big);d.updateMatrix();p.setMatrixAt(k,d.matrix);p.setColorAt(k,c.setScalar(k2));
      hp[k*3]=q.x+dp[0];hp[k*3+1]=dp[1];hp[k*3+2]=q.z+dp[2]+.06;hc[k*3]=k2;hc[k*3+1]=k2*.8;hc[k*3+2]=k2*.5});
    var hg=new THREE.BufferGeometry();hg.setAttribute('position',new THREE.BufferAttribute(hp,3));hg.setAttribute('color',new THREE.BufferAttribute(hc,3));var h=new THREE.Points(hg,ofHM);
    b.frustumCulled=p.frustumCulled=h.frustumCulled=false;p.renderOrder=1;h.renderOrder=6;scene.add(b);scene.add(p);scene.add(h);ofL={b:b,p:p,h:h};lightNight()}

  // 소품
  var trunkG=new THREE.CylinderGeometry(.13,.18,.8,6),leafG=new THREE.IcosahedronGeometry(.85,0),leafG2=new THREE.IcosahedronGeometry(.6,0);
  (function(){var T=[],e=H-.7,i;if(LAND){var acc=0;for(i=1;i<LP.length;i++){var a=LP[i-1],b=LP[i];acc+=Math.hypot(b[0]-a[0],b[1]-a[1]);if(acc<4.2)continue;acc=0;var dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,nx=-dz/l,nz=dx/l,px=b[0]+nx*2.6,pz=b[1]+nz*2.6;if(!inPoly(px,pz)){px=b[0]-nx*2.6;pz=b[1]-nz*2.6}if(onLand(px,pz,1.2)&&Math.hypot(px-pc.x,pz-pc.z)>9&&!(CAM&&Math.abs(px-CAM.bx)<3.4&&pz>CAM.zs-1.5))T.push([px,pz])}}else{for(i=-H+1.5;i<=H-1.5;i+=3.6){T.push([i,-e]);T.push([-e,i]);}T.push([e,H-6])}
    
    var BP=[];T.forEach(function(t,i){if(Math.abs(t[0])<1.2||Math.abs(t[1])<1.2)return;BP.push([t[0],t[1],.85+(i%3)*.15,rnd(i*7.3)])});AOB=BP;var bg=new THREE.Group();scene.add(bg);forest(BP,bg)})();
  var benchSeat=merge([-.14,0,.14].map(function(z){return new THREE.BoxGeometry(1.34,.05,.12).translate(0,.025,z)})),benchLeg=merge([new THREE.BoxGeometry(.06,.36,.06).translate(0,0,.14),new THREE.BoxGeometry(.06,.36,.06).translate(0,0,-.14),new THREE.BoxGeometry(.06,.05,.4).translate(0,-.03,0),new THREE.BoxGeometry(.05,.05,.42).translate(0,.2,0)]),benchBack=merge([-.08,.08].map(function(y){return new THREE.BoxGeometry(1.34,.11,.045).translate(0,y,0)}).concat([new THREE.BoxGeometry(.05,.34,.05).translate(-.55,-.02,-.03),new THREE.BoxGeometry(.05,.34,.05).translate(.55,-.02,-.03)]));var BWM=texMat('#E39A5E',WOOD);
  var BENCH=[];(MKC?[30,150,66,114]:[45,135,225,315]).forEach(function(a,bi){var r=a*Math.PI/180,g=new THREE.Group(),br=MKC?(bi<2?3.62:3.7):3.4;g.position.set(pc.x+Math.cos(r)*br,0,pc.z+Math.sin(r)*br);g.lookAt(pc.x,0,pc.z);scene.add(g);BENCH.push(g);
    var st2=mesh(benchSeat,BWM,0,.36,0);st2.userData.bench=bi;hit.push(st2);g.add(st2);var bk2=mesh(benchBack,BWM,0,.62,-.2);bk2.rotation.x=-.12;bk2.userData.bench=bi;hit.push(bk2);g.add(bk2);g.add(mesh(benchLeg,M('#3A3F47'),-.55,.16,0));g.add(mesh(benchLeg,M('#3A3F47'),.55,.16,0))});
  var postG=lathe([[0,-.95],[.16,-.95],[.16,-.86],[.12,-.8],[.075,-.7],[.05,-.58],[.042,.72],[.07,.78],[.07,.85],[.04,.9],[.04,.95],[0,.95]],10),bulbG=lathe([[0,-.17],[.06,-.17],[.12,-.09],[.14,.02],[.12,.11],[.06,.17],[0,.17]],12),LPM=M('#2F3A45');
  var capG=lathe([[0,-.05],[.21,-.07],[.23,-.04],[.12,.03],[.06,.09],[.035,.15],[.05,.19],[0,.23]],12);
  var LP4=[[-5.4,-5.4],[5.4,-5.4],[-5.4,5.4],[5.4,5.4]];
  var LAMPS=[];LP4.forEach(function(t,li){var p={x:t[0],z:t[1]};var po=mesh(postG,LPM,p.x,.95,p.z);po.userData.lamp=li;hit.push(po);scene.add(po);scene.add(mesh(capG,LPM,p.x,2.16,p.z));
    var bm=new THREE.MeshLambertMaterial({color:'#FFF1C2',emissive:'#FFD66B',emissiveIntensity:.8}),bu=mesh(bulbG,bm,p.x,1.95,p.z,0);bu.userData.lamp=li;hit.push(bu);scene.add(bu);
    var pl=new THREE.PointLight('#FFD98A',0,9,1.6);pl.position.set(p.x,1.8,p.z);scene.add(pl);var gl=new THREE.Mesh(poolG,glowM('#FFD07A'));gl.scale.set(5.2,1,5.2);gl.position.set(p.x,.07,p.z);gl.renderOrder=1;scene.add(gl);
    LAMPS.push({on:true,bm:bm,pl:pl,gl:gl})});
  var LXC=8+6+4*24,LX0=4,lxN=0,lxD=new THREE.Object3D();
  var lxPost=new THREE.InstancedMesh(postG,LPM,LXC),lxCap=new THREE.InstancedMesh(capG,LPM,LXC),lxBulb=new THREE.InstancedMesh(bulbG,new THREE.MeshBasicMaterial({color:'#FFFFFF'}),LXC),lxPool=new THREE.InstancedMesh(poolG,glowM('#FFD07A'),LXC);
  lxPost.userData.lampX=lxBulb.userData.lampX=lxCap.userData.lampX=1;[lxPost,lxCap,lxBulb,lxPool].forEach(function(m){m.count=0;m.frustumCulled=false;scene.add(m)});lxPool.renderOrder=1;hit.push(lxPost,lxBulb,lxCap);
  var hlP=new Float32Array((LX0+LXC)*3),hlC=new Float32Array((LX0+LXC)*3),hlG=new THREE.BufferGeometry();hlG.setAttribute('position',new THREE.BufferAttribute(hlP,3));hlG.setAttribute('color',new THREE.BufferAttribute(hlC,3));
  var halo=new THREE.Points(hlG,haloM(2.1));halo.frustumCulled=false;halo.renderOrder=6;scene.add(halo);
  LP4.forEach(function(t,i){hlP.set([t[0],1.95,t[1]],i*3)});
  function lxSet(k,x,z){if(k>=LXC)return;lxD.scale.setScalar(1);lxD.rotation.set(0,0,0);lxD.position.set(x,.95,z);lxD.updateMatrix();lxPost.setMatrixAt(k,lxD.matrix);lxD.position.set(x,2.16,z);lxD.updateMatrix();lxCap.setMatrixAt(k,lxD.matrix);
    lxD.position.set(x,1.95,z);lxD.updateMatrix();lxBulb.setMatrixAt(k,lxD.matrix);lxD.position.set(x,.07,z);lxD.scale.set(4.6,1,4.6);lxD.updateMatrix();lxPool.setMatrixAt(k,lxD.matrix);hlP.set([x,1.95,z],(LX0+k)*3);
    while(LAMPS.length<=LX0+k)LAMPS.push({on:true,x:LAMPS.length-LX0})}
  function lxDone(n){lxN=Math.min(n,LXC);[lxPost,lxCap,lxBulb,lxPool].forEach(function(m){m.count=lxN;m.instanceMatrix.needsUpdate=true;m.boundingSphere=null});hlG.setDrawRange(0,LX0+lxN);hlG.attributes.position.needsUpdate=true;lightNight()}
  // 광장 둘레 8개 + 낚시터 2개 (고정), 지역 모서리는 regions()에서
  var lxFix=0;for(var la=0;la<8;la++){var lr=(22.5+la*45)*Math.PI/180;lxSet(lxFix++,pc.x+Math.cos(lr)*6.3,pc.z+Math.sin(lr)*6.3)}
  if(pondG){if(LAKE){for(var lq=0;lq<6;lq++){var la2=lq/6*Math.PI*2+.26;lxSet(lxFix++,pondG.position.x+Math.cos(la2)*7.4,pondG.position.z+Math.sin(la2)*6.9)}}else{lxSet(lxFix++,pondG.position.x-3.7,pondG.position.z-1.3);lxSet(lxFix++,pondG.position.x-1.6,pondG.position.z-3.4)}}
  lxDone(lxFix);
  // ── 바닥 그늘(구운 효과): 나무·건물·분수·의자 밑을 부드럽게 어둡게. 바닥 위에 얇은 반투명 판 하나 ──
  var AOW=S+1.6,aoN=LITE?512:1024,aoC=cvs(aoN),aoX=aoC.getContext('2d'),aoT=new THREE.CanvasTexture(aoC);aoT.colorSpace=THREE.SRGBColorSpace;
  var aoM=new THREE.Mesh(new THREE.PlaneGeometry(AOW,AOW),new THREE.MeshBasicMaterial({color:'#1F1A10',map:aoT,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:false}));
  aoM.rotation.x=-Math.PI/2;aoM.position.y=.104;aoM.renderOrder=1;scene.add(aoM);
  var aoQ=0;function aoPaint(){if(aoQ)return;aoQ=setTimeout(function(){aoQ=0;aoDraw();wake()},60)}
  function aoDraw(){var x=aoX,k=aoN/AOW;x.clearRect(0,0,aoN,aoN);
    function cx(v){return (v+AOW/2)*k}
    function dot(px,pz,r,a){var X=cx(px),Y=cx(pz),R=r*k,g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,'rgba(0,0,0,'+a+')');g.addColorStop(.55,'rgba(0,0,0,'+(a*.55)+')');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(X-R,Y-R,R*2,R*2)}
    function box(px,pz,w,d,a,sp){for(var i=0;i<6;i++){var e=sp*i/5;x.fillStyle='rgba(0,0,0,'+(a/6)+')';x.fillRect(cx(px-w/2-e),cx(pz-d/2-e),(w+e*2)*k,(d+e*2)*k)}}
    (AOT||[]).concat(AOB||[]).forEach(function(q){dot(q[0],q[1],1.25*q[2],.34)});
    (AOF||[]).forEach(function(o2){if(o2.empty)return;var q=P(o2.x,o2.y),t=o2.tier;if(t===0)box(q.x,q.z,2.2,1.8,.28,.7);else box(q.x,q.z,t===4?2.1:2.3,1.95,t>=3?.5:.42,t>=3?1.1:.8)});
    dot(pc.x,pc.z,2.3,.3);BENCH.forEach(function(b){dot(b.position.x,b.position.z,.95,.2)});
    LAMPS.forEach(function(L,i){if(i<LX0)return});for(var i=0;i<LX0+lxN;i++){var hx=hlP[i*3],hz=hlP[i*3+2];if(hx||hz)dot(hx,hz,.45,.22)}
    aoT.needsUpdate=true;seasonDraw()}
  // 광장 둘레 낮은 덤불 + 바닥 풀 다발(가까이서 볼 때 입체감)
  (function(){var B=[],i;for(i=0;i<40;i++){var a=i/40*Math.PI*2,ca=Math.abs(Math.cos(a)),sa=Math.abs(Math.sin(a));if(ca>.97||sa>.97)continue;var la=((a*180/Math.PI)-22.5+360)%45;if(la<5||la>40)continue;B.push([pc.x+Math.cos(a)*5.95,pc.z+Math.sin(a)*5.95,a])}
    var dm=new THREE.Object3D(),col=new THREE.Color(),bm=new THREE.InstancedMesh(CANOPY[0],LEAFM,B.length);
    B.forEach(function(q,k){dm.position.set(q[0],.2,q[1]);dm.rotation.set(0,q[2]*3,0);dm.scale.set(.5+rnd(k)*.15,.36,.5+rnd(k+3)*.15);dm.updateMatrix();bm.setMatrixAt(k,dm.matrix);bm.setColorAt(k,col.set(['#4E9E4A','#5AAA52','#468F45'][k%3]))});
    bm.castShadow=true;scene.add(bm);
    var bl=[];for(i=0;i<5;i++){var a2=i/5*Math.PI*2+.3,lean=.25+rnd(i)*.2;bl.push(paint(new THREE.ConeGeometry(.022,.2+rnd(i+9)*.1,3,1).translate(0,.1,0).rotateZ(Math.cos(a2)*lean).rotateX(Math.sin(a2)*lean).translate(Math.cos(a2)*.05,0,Math.sin(a2)*.05),function(x,y){var b=.55+y*2.4;return [b*.95,b,b*.8]}))}
    var TG=merge(bl),N2=LITE?260:760,tm=new THREE.InstancedMesh(TG,new THREE.MeshLambertMaterial({vertexColors:true}),N2),n=0;
    for(i=0;i<N2*3&&n<N2;i++){var x=(rnd(i*2.1)-.5)*(S-2),z=(rnd(i*3.7+1)-.5)*(S-2);if(Math.hypot(x-pc.x,z-pc.z)<5.2||(LAND?!onLand(x,z,1):x>H-4.8)||EXCL.some(function(e){return Math.hypot(x-e[0],z-e[1])<e[2]}))continue;
      dm.position.set(x,0,z);dm.rotation.set(0,rnd(i)*6,0);dm.scale.setScalar(.7+rnd(i+5)*.7);dm.updateMatrix();tm.setMatrixAt(n,dm.matrix);tm.setColorAt(n,col.set(['#7DBA5A','#93C964','#6DAE52','#A6D46E'][n%4]));n++}
    tm.count=n;scene.add(tm);TUFT=tm})();
  // ── 계절 꾸밈: 12~2월 겨울(눈·트리), 3~5월 봄(벚꽃), 6~8월 여름(파라솔), 9~11월 가을(단풍·호박) ──
  var SG2=new THREE.Group();scene.add(SG2);
  (function(){var sp=new THREE.Group(),p=MKC?new THREE.Vector3(pc.x-4.25,0,pc.z+4.55):new THREE.Vector3(pc.x-3.45,0,pc.z);sp.position.copy(p);SG2.add(sp);var dm=new THREE.Object3D(),col=new THREE.Color();
    function glowB(c){return new THREE.MeshBasicMaterial({color:c,toneMapped:false})}
    if(SEASON==='w'){var tr=mesh(TRUNK,BARKM,0,.5,0);tr.scale.setScalar(1.2);sp.add(tr);sp.add(mesh(new THREE.CylinderGeometry(.42,.36,.36,16),M('#B3263A'),0,.18,0));
      var pg=new THREE.InstancedMesh(PINE,LEAFM,1);dm.position.set(0,1.2,0);dm.scale.set(1.3,1.6,1.3);dm.updateMatrix();pg.setMatrixAt(0,dm.matrix);pg.setColorAt(0,col.set('#2F7D4A'));pg.castShadow=true;sp.add(pg);
      var OR=[],LT=[],i;for(i=0;i<46;i++){var t=rnd(i*3.1),y=.9+t*2.9,r=(1-t)*1.22+.1,a=i*2.399;OR.push([Math.cos(a)*r,y,Math.sin(a)*r])}
      for(i=0;i<90;i++){var t2=i/90,y2=.8+t2*3.2,r2=(1-t2)*1.3+.08,a2=t2*Math.PI*2*5.5;LT.push([Math.cos(a2)*r2,y2,Math.sin(a2)*r2])}
      var om=new THREE.InstancedMesh(new THREE.SphereGeometry(.11,10,8),new THREE.MeshPhongMaterial({color:'#FFFFFF',shininess:100,specular:'#FFFFFF'}),OR.length),OC=['#E53945','#F2C94C','#1E7BE6','#E53945','#C9D1DB','#B83280'];
      OR.forEach(function(q,k){dm.position.set(q[0],q[1],q[2]);dm.scale.setScalar(1);dm.updateMatrix();om.setMatrixAt(k,dm.matrix);om.setColorAt(k,col.set(OC[k%OC.length]))});sp.add(om);
      var lm=new THREE.InstancedMesh(new THREE.SphereGeometry(.045,6,4),glowB('#FFFFFF'),LT.length),LC=['#FFE6A0','#FFF4D0','#FFD27A'];LT.forEach(function(q,k){dm.position.set(q[0],q[1],q[2]);dm.updateMatrix();lm.setMatrixAt(k,dm.matrix);lm.setColorAt(k,col.set(LC[k%3]))});sp.add(lm);
      var star=mesh(new THREE.OctahedronGeometry(.26,0),glowB('#FFD54A'),0,4.25,0,0);star.scale.set(1,1.25,.45);sp.add(star);
      [[.75,.6,'#E53945','#F2C94C'],[-.55,.85,'#1E7BE6','#FFFFFF'],[.2,1.05,'#14A37F','#E53945'],[-.95,-.15,'#F2C94C','#B83280']].forEach(function(q,k){var s2=.32+k%2*.08,b=mesh(new THREE.BoxGeometry(s2,s2*.8,s2),M(q[2]),q[0],s2*.4,q[1]);b.rotation.y=k;sp.add(b);[0,Math.PI/2].forEach(function(ry){var rb=mesh(new THREE.BoxGeometry(s2+.02,s2*.8+.02,.06),M(q[3]),q[0],s2*.4,q[1],0);rb.rotation.y=k+ry;sp.add(rb)})});
      sign(sp,'🎄 메리 크리스마스',null,4.95,1,.8)}
    else if(SEASON==='sp'){var t3=mesh(TRUNK,BARKM,0,.75,0);t3.scale.set(1.8,1.5,1.8);sp.add(t3);var cg=new THREE.InstancedMesh(CANOPY[1],LEAFM,2);[[0,2.35,0,1.9],[.7,2.0,.4,1.2]].forEach(function(q,k){dm.position.set(q[0],q[1],q[2]);dm.scale.setScalar(q[3]);dm.updateMatrix();cg.setMatrixAt(k,dm.matrix);cg.setColorAt(k,col.set(k?'#F9C9D6':'#F5A9C0'))});cg.castShadow=true;sp.add(cg);sign(sp,'🌸 봄 벚꽃',null,4.6,0,.8,'#D6577F')}
    else if(SEASON==='su'){var pole=mesh(new THREE.CylinderGeometry(.04,.04,2.3,8),M('#E9EEF4'),0,1.15,0);sp.add(pole);var um=mesh(new THREE.ConeGeometry(1.4,.55,16,1,true),texMat('#FFFFFF',stripeTex('#1E7BE6','#FFFFFF',16)),0,2.25,0);um.material.side=THREE.DoubleSide;sp.add(um);
      sp.add(mesh(new THREE.CylinderGeometry(.55,.55,.05,24),M('#FFFFFF'),0,.75,0));sp.add(mesh(new THREE.CylinderGeometry(.05,.08,.75,8),M('#C9D1DB'),0,.37,0));
      [[-.85,.2],[.85,-.1]].forEach(function(q,k){var ch=new THREE.Group();ch.position.set(q[0],0,q[1]);ch.lookAt(p.x,0,p.z);sp.add(ch);ch.add(mesh(new THREE.BoxGeometry(.42,.05,.42),M('#F2C94C'),0,.45,0));ch.add(mesh(new THREE.BoxGeometry(.42,.45,.05),M('#F2C94C'),0,.68,-.2));[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]].forEach(function(l){ch.add(mesh(new THREE.BoxGeometry(.04,.45,.04),M('#E9EEF4'),l[0],.22,l[1],0))})});
      sign(sp,'🌞 여름 쉼터',null,3.1,0,.8,'#E2863A')}
    else{var PK=[[0,0,.42],[.55,.25,.3],[-.5,.3,.34],[.2,-.5,.28],[-.3,-.45,.24]];PK.forEach(function(q,k){var pk=mesh(new THREE.SphereGeometry(q[2],16,12),M(k%2?'#E8892C':'#F09A2E'),q[0],q[2]*.75,q[1]);pk.scale.y=.75;sp.add(pk);sp.add(mesh(new THREE.CylinderGeometry(.03,.04,.14,6),M('#5A7A3A'),q[0],q[2]*1.45,q[1],0))});
      [[-1.0,-.1],[1.05,0]].forEach(function(q,k){var hb=mesh(new THREE.BoxGeometry(.9,.5,.55),texMat('#E8C66A',WOOD),q[0],.25,q[1]);hb.rotation.y=k?.4:-.3;sp.add(hb)});sign(sp,'🍂 가을',null,2.0,0,.8,'#C9552A')}
    EXCL.push([p.x,p.z,1.9])})();
  // 계절 바닥: 겨울 눈 덮임, 봄 꽃잎, 가을 낙엽 (얇은 판 하나에 그림)
  var ssC=null,ssT=null,ssM=null;if(SEASON!=='su'){ssC=cvs(LITE?512:1024);ssT=new THREE.CanvasTexture(ssC);ssT.colorSpace=THREE.SRGBColorSpace;var ssO={map:ssT,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3};ssM=new THREE.Mesh(new THREE.PlaneGeometry(AOW,AOW),SEASON==='w'?new THREE.MeshPhongMaterial(Object.assign(ssO,{shininess:140,specular:'#FFFFFF'})):new THREE.MeshLambertMaterial(ssO));ssM.rotation.x=-Math.PI/2;ssM.position.y=.106;ssM.renderOrder=1;ssM.receiveShadow=true;scene.add(ssM)}
  function seasonDraw(){if(!ssC)return;var x=ssC.getContext('2d'),N=ssC.width,k=N/AOW,i;x.clearRect(0,0,N,N);function cx(v){return (v+AOW/2)*k}
    if(SEASON==='w'){// 빙판길: 광장에서 네 방향으로 뻗은 얼어붙은 길 + 군데군데 얼어붙은 물웅덩이
      function ice(X,Y,rx,ry,rot){x.save();x.translate(X,Y);x.rotate(rot);var g=x.createRadialGradient(0,0,0,0,0,1);x.scale(rx,ry);g.addColorStop(0,'rgba(222,242,255,.82)');g.addColorStop(.72,'rgba(200,230,250,.7)');g.addColorStop(1,'rgba(190,225,248,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,1,0,Math.PI*2);x.fill();x.restore()}
      [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(dv,di){var L=15+rnd(di)*4;for(var tt=0;tt<L;tt+=.45){var r=5.2+tt,w=.75+Math.sin(tt*.9+di)*.18,off=Math.sin(tt*.35+di*2)*.6,px=pc.x+dv[0]*r-dv[1]*off,pz=pc.z+dv[1]*r+dv[0]*off;ice(cx(px),cx(pz),w*k,.6*k,dv[0]?0:Math.PI/2)}});
      for(i=0;i<(LITE?18:34);i++){var X=(rnd(i*5.1)-.5)*(AOW-6),Z=(rnd(i*7.3+.2)-.5)*(AOW-6);if(Math.hypot(X-pc.x,Z-pc.z)<6)continue;ice(cx(X),cx(Z),(.7+rnd(i+.4)*1.1)*k,(.45+rnd(i+.8)*.6)*k,rnd(i)*3)}
      x.globalCompositeOperation='lighter';x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=Math.max(1,.05*k);for(i=0;i<(LITE?60:140);i++){var a=rnd(i*2.2)*6.283,r2=5.4+rnd(i*1.7)*16,dv2=[[1,0],[-1,0],[0,1],[0,-1]][i%4],sx=cx(pc.x+dv2[0]*r2),sz=cx(pc.z+dv2[1]*r2);x.beginPath();x.moveTo(sx,sz);x.lineTo(sx+Math.cos(a)*.5*k,sz+Math.sin(a)*.5*k);x.stroke()}x.globalCompositeOperation='source-over'}
    else{var C2=SEASON==='sp'?['#F7B6C8','#FAD2DE','#F39BB4','#FFFFFF']:['#E07A2C','#C9552A','#F2B84A','#A8432A','#E8A33A'];(AOT||[]).concat(AOB||[]).forEach(function(q,j){for(var n=0;n<(SEASON==='sp'?10:16);n++){var a=rnd(j*31+n)*6.28,r=rnd(j*17+n*3)*1.9*q[2];x.save();x.translate(cx(q[0]+Math.cos(a)*r),cx(q[1]+Math.sin(a)*r));x.rotate(a*3);x.fillStyle=C2[(j+n)%C2.length];x.globalAlpha=.85;x.beginPath();x.ellipse(0,0,.12*k,.07*k,0,0,Math.PI*2);x.fill();x.restore()}});
      for(i=0;i<70;i++){var a3=rnd(i*.71)*6.28,r3=3.8+rnd(i*1.3)*.7;x.fillStyle=C2[i%C2.length];x.beginPath();x.ellipse(cx(pc.x+Math.cos(a3)*r3),cx(pc.z+Math.sin(a3)*r3),.1*k,.06*k,a3,0,Math.PI*2);x.fill()}}
    ssT.needsUpdate=true}

  // 밤하늘: 달(은은한 빛 번짐) + 별. 카메라를 따라다녀서 늘 같은 자리 하늘에 보임
  var nightG=new THREE.Group();nightG.visible=false;scene.add(nightG);var MOONV=new THREE.Vector3(-.32,.36,.88).normalize();
  (function(){var c=cvs(256),x=c.getContext('2d'),g=x.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'rgba(255,248,220,1)');g.addColorStop(.2,'rgba(255,246,214,1)');g.addColorStop(.23,'rgba(255,236,180,.42)');g.addColorStop(.45,'rgba(255,226,160,.14)');g.addColorStop(1,'rgba(255,220,150,0)');x.fillStyle=g;x.fillRect(0,0,256,256);
    x.fillStyle='rgba(214,204,176,.55)';[[110,112,9],[140,138,7],[122,146,5],[146,112,4]].forEach(function(q){x.beginPath();x.arc(q[0],q[1],q[2],0,Math.PI*2);x.fill()});
    var t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;var m=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,fog:false,toneMapped:false}));m.scale.set(15,15,1);m.position.copy(MOONV).multiplyScalar(55);m.renderOrder=-1;nightG.add(m);
    var N=LITE?120:260,a=new Float32Array(N*3),i;for(i=0;i<N;i++){var u=rnd(i*1.3)*Math.PI*2,v=.08+rnd(i*2.7)*.9,r=Math.sqrt(1-v*v);a.set([Math.cos(u)*r*60,v*60,Math.sin(u)*r*60],i*3)}
    var sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(a,3));var st=new THREE.Points(sg,new THREE.PointsMaterial({color:'#FFFFFF',size:1.6,sizeAttenuation:false,transparent:true,opacity:.85,depthWrite:false,fog:false,toneMapped:false}));st.renderOrder=-2;nightG.add(st)})();
  // 구름(내 시점에서만 보임)
  var cloudG=new THREE.Group();cloudG.visible=false;scene.add(cloudG);
  (function(){var c=cvs(256,128),x=c.getContext('2d');[[128,78,60],[80,84,44],[176,86,46],[108,60,40],[156,58,38],[52,92,30],[206,92,30]].forEach(function(q){var g=x.createRadialGradient(q[0],q[1],0,q[0],q[1],q[2]);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.6,'rgba(255,255,255,.6)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,256,128)});
    var t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;for(var i=0;i<12;i++){var a=i/12*Math.PI*2+rnd(i)*.4,r=70+rnd(i+4)*25,sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,fog:false,opacity:.85}));sp.position.set(Math.cos(a)*r,16+rnd(i+8)*14,Math.sin(a)*r);var w=26+rnd(i+2)*22;sp.scale.set(w,w*.42,1);cloudG.add(sp)}})();
  var fl=new THREE.InstancedMesh(new THREE.SphereGeometry(.11,6,4),M('#ffffff'),48),dm=new THREE.Object3D(),fc=new THREE.Color(),FCOL=['#FF8FB1','#FFD25E','#FFFFFF','#B79CFF','#FF9F6B'];
  for(var f=0;f<48;f++){var ang=f/48*Math.PI*2,rr=4.95+((f*37)%10)/16;dm.position.set(pc.x+Math.cos(ang)*rr,.12,pc.z+Math.sin(ang)*rr);if(Math.abs(Math.cos(ang))>.97||Math.abs(Math.sin(ang))>.97){dm.position.y=-1}dm.updateMatrix();fl.setMatrixAt(f,dm.matrix);fl.setColorAt(f,fc.set(FCOL[f%5]))}
  scene.add(fl);
  // 개울
  var stM=M('#58AEEE',{emissive:'#1E7BE6',emissiveIntensity:.2}),stG=new THREE.BoxGeometry(2.9,.07,1.3);streamM=stM;
  var bankM=M('#E9DCC0');if(!LAND)for(var sz=-H-.4;sz<H-5.5;sz+=1.05){var sx=H-2.2+Math.sin(sz*.32)*.55;var bk=mesh(new THREE.BoxGeometry(3.6,.05,1.3),bankM,sx,.035,sz,2);bk.rotation.y=Math.cos(sz*.32)*.3;scene.add(bk);var sb=mesh(stG,stM,sx,.07,sz,2);sb.rotation.y=Math.cos(sz*.32)*.3;sb.userData.zone='pond';scene.add(sb);hit.push(sb);
    if(((sz*10)|0)%3===0)scene.add(mesh(new THREE.DodecahedronGeometry(.18,0),M('#B9B2A6',{flatShading:true}),sx-1.7,.12,sz+.3));if(((sz*10)|0)%4===1)scene.add(mesh(new THREE.ConeGeometry(.05,.55,4),M('#6E9E4E'),sx+1.6,.27,sz))}
  // 탭 표시
  var mark=mesh(new THREE.RingGeometry(.25,.4,20),new THREE.MeshBasicMaterial({color:'#1E7BE6',transparent:true,opacity:0,depthWrite:false}),0,.08,0,0);mark.rotation.x=-Math.PI/2;scene.add(mark);var markT=0;
  // 캐릭터
  var cols=o.cols,skin=M('#FFE1C4'),black=M('#2B2B2B'),white=M('#FFFFFF'),pants=M('#3A4A5E');
  var gLeg=new THREE.BoxGeometry(.21,.5,.23),gBody=new THREE.BoxGeometry(.64,.68,.42),gApr=new THREE.BoxGeometry(.5,.56,.04),gArm=new THREE.BoxGeometry(.17,.54,.19),gHand=new THREE.BoxGeometry(.16,.15,.17),
    gHead=new THREE.SphereGeometry(.45,16,12),gEye=new THREE.BoxGeometry(.075,.12,.04),gHalf=new THREE.SphereGeometry(.48,16,8,0,Math.PI*2,0,Math.PI/2),gCap=new THREE.BoxGeometry(.84,.26,.84),gBrim=new THREE.BoxGeometry(.5,.06,.42),gRim=new THREE.TorusGeometry(.48,.05,6,20),gCheek=new THREE.SphereGeometry(.07,6,4),gHair=new THREE.BoxGeometry(.9,.3,.9),gBlob=new THREE.CircleGeometry(.5,16);
  var blobM=new THREE.MeshBasicMaterial({color:'#000000',transparent:true,opacity:.12,depthWrite:false});
  var A={},speed=3.0;
  // 투명 망토(옷 7): 입은 사람의 캐릭터·탈것·펫을 거의 투명하게. 재질은 복사해서 바꿈(공유 재질은 그대로)
  function ghost(root,list,op){root.traverse(function(n){if(!n.isMesh)return;if(n.geometry===gBlob){n.visible=false;return}var m=n.material;if(!m||m.userData&&m.userData.ck)return;m=m.clone();m.transparent=true;m.opacity=op;m.depthWrite=false;m.userData={ck:1,b:op};n.material=m;n.castShadow=false;list.push(m)})}
  // 이동 빠르기: 탈것 속도, 투명 망토는 가장 빠른 용(3.3)·로드스터(3.4)보다 빠른 CKSP. 둘 중 빠른 쪽
  var CKSP=3.7,GBSP=3.3;function spdOf(a,b){return a.ck?Math.max(CKSP,b):a.gb?Math.max(GBSP,b):b}
  function ckTick(){for(var k in A){var a=A[k];if(!a.ck||!a.ckM||!a.ckM.length)continue;var ph=(a.ph||0)*.07,f=.62+.5*(.5+.5*Math.sin(clock*2.3+ph))+.18*Math.sin(clock*5.1+ph*3);for(var i=0;i<a.ckM.length;i++){var m=a.ckM[i];m.opacity=m.userData.b*f}}}
  function build(a){var L=o.parse(a.look),c=cols[L.c],c2=cols[(L.c+3)%8],g=a.g;while(g.children.length)g.remove(g.children[0]);
    var op=a.away?{transparent:true,opacity:.5}:null,mat=function(col){return op?new THREE.MeshLambertMaterial(Object.assign({color:col},op)):M(col)};
    var cm=mat(c),sk=op?mat('#FFE1C4'):skin;a.legs=[];a.arms=[];var O=L.o||0,SV=O===6?'C':'',bm=O===2?mat('#26324A'):O===4?mat('#F4F6F9'):O===5?mat('#C3313B'):O===6?mat('#D2262E'):O===7?mat('#B9CDE6'):cm,lm=O===2?mat('#26324A'):O===4?mat('#E6EAF0'):O===5?mat('#6B7380'):O===6?mat(SV==='C'?'#2A2D33':'#C42029'):O===7?mat('#A9BEDB'):(op?mat('#4B5A7A'):pants);a.jets=null;if(O===8){bm=mat('#6F8AA6');lm=mat('#5E7A94')}else if(O===9){bm=mat('#7FB069');lm=mat('#6A9A58')}
    var bl=new THREE.Mesh(gBlob,blobM);bl.rotation.x=-Math.PI/2;bl.position.y=.02;g.add(bl);
    [-.14,.14].forEach(function(x){var p=new THREE.Group();p.position.set(x,.5,0);p.add(mesh(gLeg,lm,0,-.25,0));g.add(p);a.legs.push(p)});
    g.add(mesh(gBody,bm,0,.84,0));
    if(O===0){g.add(mesh(gApr,op?mat('#ffffff'):white,0,.8,.22,0));g.add(mesh(new THREE.BoxGeometry(.14,.1,.02),cm,0,.88,.245,0))}
    else if(O===1){g.add(mesh(new THREE.BoxGeometry(.68,.6,.46),mat('#C8F03C'),0,.86,0));[.74,.94].forEach(function(y){g.add(mesh(new THREE.BoxGeometry(.69,.06,.47),mat('#E4E9F0'),0,y,0,0))})}
    else if(O===2){g.add(mesh(new THREE.BoxGeometry(.22,.42,.02),mat('#FFFFFF'),0,.94,.215,0));g.add(mesh(new THREE.BoxGeometry(.07,.32,.03),mat('#C0392B'),0,.88,.23,0))}
    else if(O===3){g.add(mesh(new THREE.BoxGeometry(.56,.34,.2),mat(c2),0,1.3,-.28,0));g.add(mesh(new THREE.BoxGeometry(.42,.16,.02),mat(c2),0,.7,.215,0))}
    else if(O===5){var sv=mat('#9AA2AE'),nv=mat('#5A616C'),gw=M('#3DE3FF',{emissive:'#3DE3FF',emissiveIntensity:.8});g.add(mesh(new THREE.BoxGeometry(.6,.42,.08),nv,0,.92,.21,0));[.86,.98].forEach(function(y){g.add(mesh(new THREE.BoxGeometry(.46,.04,.02),gw,0,y,.255,0))});g.add(mesh(new THREE.BoxGeometry(.72,.08,.5),nv,0,.56,0,0));[-1,1].forEach(function(s){g.add(mesh(new THREE.BoxGeometry(.3,.16,.44),sv,s*.42,1.2,0,0));g.add(mesh(new THREE.BoxGeometry(.22,.03,.36),gw,s*.42,1.29,0,0))});var bp=new THREE.Group();bp.position.set(0,.95,-.3);g.add(bp);bp.add(mesh(new THREE.BoxGeometry(.52,.5,.2),nv,0,0,0,0));a.jets=[];[-.16,.16].forEach(function(x){bp.add(mesh(new THREE.CylinderGeometry(.09,.11,.42,12),sv,x,-.06,-.12,0));bp.add(mesh(new THREE.CylinderGeometry(.07,.07,.03,12),gw,x,-.28,-.12,0));var fl=mesh(new THREE.ConeGeometry(.08,.5,10),new THREE.MeshBasicMaterial({color:'#7FF0FF',transparent:true,opacity:.85,depthWrite:false,blending:THREE.AdditiveBlending}),x,-.55,-.12,0);fl.rotation.x=Math.PI;fl.visible=L.v===13;bp.add(fl);a.jets.push(fl)})}
    else if(O===6){var fur=op?mat('#FFFFFF'):M('#FFFDF8'),blt=mat('#22252B'),gl2=new THREE.MeshPhongMaterial({color:'#F2C230',shininess:90,specular:'#FFF2B0'});
      g.add(mesh(new THREE.BoxGeometry(.72,.11,.5),fur,0,.53,0,0));g.add(mesh(new THREE.BoxGeometry(.13,.5,.03),fur,0,.86,.215,0));g.add(mesh(new THREE.BoxGeometry(.56,.09,.46),fur,0,1.2,0,0));
      g.add(mesh(new THREE.BoxGeometry(.67,.1,.45),blt,0,.73,0,0));g.add(mesh(new THREE.BoxGeometry(.19,.15,.04),gl2,0,.73,.235,0));g.add(mesh(new THREE.BoxGeometry(.1,.07,.05),blt,0,.73,.24,0));
      if(SV==='C'){var cp=mesh(new THREE.BoxGeometry(.74,.62,.06),mat('#B81E26'),0,.9,-.25,0);cp.rotation.x=.08;g.add(cp);g.add(mesh(new THREE.BoxGeometry(.76,.08,.08),fur,0,.6,-.27,0));var hd=mesh(new THREE.SphereGeometry(.3,14,10,0,Math.PI*2,0,Math.PI/2),mat('#B81E26'),0,1.18,-.26,0);hd.scale.set(1.15,.5,.6);g.add(hd);
        var ml=mesh(new THREE.CylinderGeometry(.44,.56,.26,4,1),mat('#B81E26'),0,1.1,0,0);ml.rotation.y=Math.PI/4;ml.scale.set(1.18,1,.82);g.add(ml);var mlh=mesh(new THREE.CylinderGeometry(.57,.57,.06,4,1),fur,0,.97,0,0);mlh.rotation.y=Math.PI/4;mlh.scale.set(1.18,1,.82);g.add(mlh);g.add(mesh(new THREE.SphereGeometry(.06,8,6),gl2,0,1.06,.31,0));var sk2=mesh(new THREE.CylinderGeometry(.4,.47,.2,4,1),bm,0,.45,0,0);sk2.rotation.y=Math.PI/4;sk2.scale.set(1.05,1,.72);g.add(sk2);var sh2=mesh(new THREE.CylinderGeometry(.48,.49,.07,4,1),fur,0,.34,0,0);sh2.rotation.y=Math.PI/4;sh2.scale.set(1.05,1,.72);g.add(sh2)}
      [-1,1].forEach(function(s2){var p2=a.legs[s2<0?0:1];p2.add(mesh(new THREE.BoxGeometry(.25,SV==='C'?.32:.26,.3),blt,0,SV==='C'?-.35:-.38,.03,0));p2.add(mesh(new THREE.BoxGeometry(.27,.08,.29),fur,0,SV==='C'?-.18:-.24,.01,0));if(SV==='C')p2.add(mesh(new THREE.BoxGeometry(.1,.07,.03),gl2,0,-.32,.185,0))})}
    else if(O===7){var ckm=mat('#C9DCF2'),ckd=mat('#9FB6D6'),ckg=new THREE.MeshPhongMaterial({color:'#E8F4FF',shininess:110,specular:'#FFFFFF',emissive:'#8FC8FF',emissiveIntensity:.35});
      var rb=mesh(new THREE.CylinderGeometry(.36,.62,1.02,10,1,true),ckm,0,.62,-.02,0);rb.material=rb.material.clone();rb.material.side=THREE.DoubleSide;g.add(rb);
      var sh7=mesh(new THREE.CylinderGeometry(.47,.5,.16,10),ckm,0,1.16,-.02,0);g.add(sh7);var cl7=mesh(new THREE.TorusGeometry(.5,.035,6,22),ckd,0,1.08,-.02,0);cl7.rotation.x=Math.PI/2;g.add(cl7);
      var hm7=mesh(new THREE.TorusGeometry(.6,.04,6,22),ckd,0,.13,-.02,0);hm7.rotation.x=Math.PI/2;g.add(hm7);g.add(mesh(new THREE.SphereGeometry(.07,10,8),ckg,0,1.14,.46,0));
      [-1,1].forEach(function(s7){var fd=mesh(new THREE.BoxGeometry(.03,.9,.06),ckd,s7*.14,.64,.31+0*s7,0);fd.rotation.z=s7*.12;g.add(fd)})}
    else if(O===8){/* 상어 옷 */var sdk=mat('#4A6580');g.add(mesh(new THREE.BoxGeometry(.5,.5,.02),mat('#F4F7FA'),0,.82,.215,0));[-1,1].forEach(function(sd){for(var gq=0;gq<3;gq++)g.add(mesh(new THREE.BoxGeometry(.02,.2,.06),sdk,sd*(.24-gq*.045),1.02,.2,0))});var sfn=mesh(new THREE.BoxGeometry(.07,.44,.34),sdk,0,1.28,-.3,0);sfn.rotation.x=-.5;g.add(sfn);
      var stl=new THREE.Group();stl.position.set(0,.62,-.24);g.add(stl);stl.add(mesh(new THREE.BoxGeometry(.24,.2,.3),bm,0,0,-.14,0));var stu=mesh(new THREE.BoxGeometry(.06,.38,.16),sdk,0,.14,-.34,0);stu.rotation.x=-.6;stl.add(stu);var std=mesh(new THREE.BoxGeometry(.06,.24,.14),sdk,0,-.1,-.32,0);std.rotation.x=.6;stl.add(std)}
    else if(O===9){/* 거북이 옷: 등껍질 */var shm=mat('#8A6A3A'),shl=mat('#B08A4E');var sh9=mesh(gHalf,shm,0,.92,-.2,0);sh9.rotation.x=-Math.PI/2;sh9.scale.set(1.12,.62,1.08);sh9.material=sh9.material.clone();sh9.material.side=THREE.DoubleSide;g.add(sh9);
      [[0,1.02],[-.18,.84],[.18,.84],[0,.7],[-.17,1.08],[.17,1.08]].forEach(function(q){var hx=mesh(new THREE.CylinderGeometry(.09,.09,.03,6),shl,q[0],q[1],-.46,0);hx.rotation.x=Math.PI/2;g.add(hx)});g.add(mesh(new THREE.BoxGeometry(.46,.5,.02),mat('#F2D27A'),0,.82,.215,0))}
    else{g.add(mesh(new THREE.BoxGeometry(.86,.7,.22),mat('#F4F6F9'),0,1.72,-.32,0));g.add(mesh(new THREE.BoxGeometry(.4,.16,.05),mat('#BFE0FF'),0,1.47,.42,0))}
    [-1,1].forEach(function(s){var p=new THREE.Group();p.position.set(s*.42,1.12,0);p.add(mesh(gArm,bm,0,-.25,0,0));p.add(mesh(gHand,L.i===5?mat('#F4C22F'):sk,0,-.58,0,0));if(O===6)p.add(mesh(new THREE.BoxGeometry(.21,.09,.23),op?mat('#FFFFFF'):M('#FFFDF8'),0,-.49,0,0));g.add(p);a.arms.push(p)});
    g.add(mesh(gHead,sk,0,1.62,0));
    [-1,1].forEach(function(s){g.add(mesh(gEye,op?mat('#2B2B2B'):black,s*.16,1.66,.42,0));g.add(mesh(gCheek,mat('#FFB0B0'),s*.27,1.54,.36,0))});
    g.add(mesh(new THREE.BoxGeometry(.14,.04,.03),op?mat('#2B2B2B'):black,0,1.5,.44,0));
    if(O===5){var hm=mesh(new THREE.SphereGeometry(.56,18,14),mat('#C3313B'),0,1.66,-.02,0);hm.scale.set(1,.98,1);g.add(hm);var vz=mesh(new THREE.BoxGeometry(.8,.24,.1),new THREE.MeshPhongMaterial({color:'#3DE3FF',emissive:'#1AA8C8',emissiveIntensity:.5,shininess:120,specular:'#FFFFFF',transparent:true,opacity:.92}),0,1.66,.5,0);g.add(vz);g.add(mesh(new THREE.BoxGeometry(.06,.3,.06),mat('#5A616C'),0,2.2,-.02,0))}
    else if(O===7){var hdm=mat('#C9DCF2'),hd7=mesh(new THREE.SphereGeometry(.56,18,14,0,Math.PI*2,0,Math.PI*.62),hdm,0,1.6,-.05,0);hd7.material=hd7.material.clone();hd7.material.side=THREE.DoubleSide;hd7.rotation.x=-.32;hd7.scale.set(1,1.08,1.02);g.add(hd7);
      var tip=mesh(new THREE.ConeGeometry(.2,.42,10),hdm,0,2.12,-.36,0);tip.rotation.x=-.9;g.add(tip);var rim7=mesh(new THREE.TorusGeometry(.42,.035,6,20),mat('#9FB6D6'),0,1.66,.36,0);rim7.rotation.x=-.32;rim7.scale.set(1,1.12,1);g.add(rim7)}
    else if(L.h===0){g.add(mesh(gCap,cm,0,1.98,-.02,0));g.add(mesh(gBrim,mat(c2),0,1.88,.5,0))}
    else if(L.h===1){var bn=mesh(gHalf,mat(c2),0,1.7,0,0);bn.scale.set(1,.85,1);g.add(bn);var kn=mesh(new THREE.ConeGeometry(.13,.34,6),mat(c2),0,1.72,-.48,0);kn.rotation.x=-1.9;g.add(kn)}
    else if(L.h===2){g.add(mesh(gHalf,mat('#FFC83D'),0,1.72,0,0));var rm=mesh(gRim,mat('#EAA912'),0,1.73,0,0);rm.rotation.x=Math.PI/2;g.add(rm);g.add(mesh(new THREE.BoxGeometry(.1,.1,.5),mat('#EAA912'),0,2.18,0,0))}
    else if(L.h===4){var st=mat('#E8C97A');g.add(mesh(new THREE.CylinderGeometry(.78,.82,.05,24),st,0,1.9,0,0));g.add(mesh(new THREE.CylinderGeometry(.4,.46,.34,20),st,0,2.08,0,0));g.add(mesh(new THREE.CylinderGeometry(.465,.465,.09,20),mat('#E0527A'),0,1.96,0,0))}
    else if(L.h===5){var wh=mat('#FFFFFF');g.add(mesh(new THREE.CylinderGeometry(.44,.42,.5,20),wh,0,2.12,0,0));[[0,.18],[.2,.08],[-.2,.08],[0,-.18],[.14,-.12],[-.14,-.12]].forEach(function(q){g.add(mesh(new THREE.SphereGeometry(.22,10,8),wh,q[0],2.42,q[1],0))});g.add(mesh(new THREE.CylinderGeometry(.46,.46,.08,20),mat('#E8EEF5'),0,1.9,0,0))}
    else if(L.h===6){var gd=new THREE.MeshPhongMaterial({color:'#FFC928',shininess:90,specular:'#FFF6C8',emissive:'#7A5200',emissiveIntensity:.15});g.add(mesh(new THREE.CylinderGeometry(.4,.4,.2,20,1,true),gd,0,2.02,0,0));
      for(var ci=0;ci<6;ci++){var an=ci/6*Math.PI*2;g.add(mesh(new THREE.ConeGeometry(.08,.24,4),gd,Math.sin(an)*.38,2.22,Math.cos(an)*.38,0));g.add(mesh(new THREE.OctahedronGeometry(.055,0),mat(['#E0527A','#2F86E8','#14A37F'][ci%3]),Math.sin(an)*.41,2.02,Math.cos(an)*.41,0))}}
    else if(L.h===8){/* 상어 모자 */var shg=mat('#6F8AA6'),shw=mat('#FFFFFF');var sh8=mesh(gHalf,shg,0,1.7,0,0);sh8.scale.set(1.08,1.05,1.08);g.add(sh8);var sf8=mesh(new THREE.BoxGeometry(.07,.42,.36),mat('#4A6580'),0,2.18,-.05,0);sf8.rotation.x=-.5;g.add(sf8);
      for(var t8=0;t8<7;t8++){var an8=-.9+t8*.3,tt8=mesh(new THREE.ConeGeometry(.045,.1,4),shw,Math.sin(an8)*.5,1.68,Math.cos(an8)*.5,0);tt8.rotation.x=Math.PI;g.add(tt8)}[-1,1].forEach(function(sd){g.add(mesh(new THREE.BoxGeometry(.05,.07,.05),mat('#151A20'),sd*.42,1.96,.22,0))})}
    else if(L.h===9){/* 문어 모자 */var om=mat('#E8566E'),od=mat('#C93E58');var oh=mesh(new THREE.SphereGeometry(.5,16,12),om,0,2.08,-.06,0);oh.scale.set(1,1.1,1);g.add(oh);
      for(var o9=0;o9<8;o9++){var oa=o9/8*Math.PI*2,tn=mesh(new THREE.CylinderGeometry(.05,.09,.32,6),od,Math.sin(oa)*.47,1.72,Math.cos(oa)*.47,0);tn.rotation.x=Math.cos(oa)*.5;tn.rotation.z=-Math.sin(oa)*.5;g.add(tn)}[-1,1].forEach(function(sd){g.add(mesh(new THREE.SphereGeometry(.09,10,8),mat('#FFFFFF'),sd*.18,2.12,.4,0));g.add(mesh(new THREE.SphereGeometry(.045,8,6),mat('#151A20'),sd*.18,2.12,.48,0))})}
    else if(L.h===7){var hr=mat('#D2262E'),hf=op?mat('#FFFFFF'):M('#FFFDF8'),HV='C';
      if(HV==='C'){var bn2=mesh(gHalf,hr,0,1.74,0,0);bn2.scale.set(1.04,1.05,1.04);g.add(bn2);var bd2=mesh(new THREE.TorusGeometry(.47,.09,8,22),hf,0,1.8,0,0);bd2.rotation.x=Math.PI/2;g.add(bd2);g.add(mesh(new THREE.SphereGeometry(.17,12,10),hf,0,2.3,0,0))}
      else{var bd3=mesh(new THREE.TorusGeometry(.46,.085,8,22),hf,0,1.9,0,0);bd3.rotation.x=Math.PI/2;g.add(bd3);g.add(mesh(new THREE.CylinderGeometry(.27,.47,.34,18),hr,0,2.07,0,0));
        var tp=new THREE.Group();tp.position.set(0,2.22,0);tp.rotation.z=-.95;tp.rotation.x=-.25;g.add(tp);tp.add(mesh(new THREE.CylinderGeometry(.06,.27,.5,14),hr,0,.24,0,0));tp.add(mesh(new THREE.SphereGeometry(.14,12,10),hf,0,.52,0,0))}}
    else{g.add(mesh(gHair,mat('#3A2A20'),0,1.98,-.03,0));g.add(mesh(new THREE.BoxGeometry(.9,.5,.2),mat('#3A2A20'),0,1.74,-.38,0))}
    var hand=a.arms[1],it=null;
    if(L.i===1)it=mesh(new THREE.BoxGeometry(.26,.14,.18),mat('#FFD43B'),0,-.55,.08,0);
    else if(L.i===2){it=new THREE.Group();it.add(mesh(new THREE.CylinderGeometry(.17,.13,.26,10),mat('#2F86E8'),0,0,0,0));it.add(mesh(new THREE.TorusGeometry(.15,.02,4,12,Math.PI),mat('#5A6B80'),0,.12,0,0));it.position.set(0,-.66,.06)}
    else if(L.i===3){it=new THREE.Group();it.add(mesh(new THREE.CylinderGeometry(.035,.035,1.1,6),mat('#B07B4F'),0,0,0,0));it.add(mesh(new THREE.BoxGeometry(.3,.18,.1),mat('#F2C94C'),0,-.58,0,0));it.position.set(0,-.4,.12)}
    else if(L.i===4){it=new THREE.Group();it.add(mesh(new THREE.CylinderGeometry(.09,.1,.3,8),mat('#FFFFFF'),0,0,0,0));it.add(mesh(new THREE.BoxGeometry(.12,.1,.16),mat('#2FB37A'),0,.19,.04,0));it.position.set(0,-.62,.06)}
    else if(L.i===7){it=new THREE.Group();var rod=mesh(new THREE.CylinderGeometry(.025,.04,1.7,6),mat('#6B4A2E'),0,.5,.35,0);rod.rotation.x=1.0;it.add(rod);it.add(mesh(new THREE.CylinderGeometry(.08,.08,.08,10),mat('#2E3138'),0,-.25,.12,0));var ln=mesh(new THREE.BoxGeometry(.01,.9,.01),mat('#FFFFFF'),0,.75,1.05,0);it.add(ln);it.add(mesh(new THREE.SphereGeometry(.06,8,6),mat('#E53935'),0,.3,1.05,0));it.position.set(0,-.6,.05)}
    else if(L.i===8){it=new THREE.Group();var gd2=new THREE.MeshPhongMaterial({color:'#FFC928',shininess:90,specular:'#FFF6C8'});it.add(mesh(new THREE.CylinderGeometry(.16,.07,.24,14),gd2,0,.12,0,0));[-1,1].forEach(function(sd){var hn=mesh(new THREE.TorusGeometry(.07,.018,6,10,Math.PI),gd2,sd*.17,.14,0,0);hn.rotation.z=sd*Math.PI/2;it.add(hn)});it.add(mesh(new THREE.CylinderGeometry(.03,.03,.1,8),gd2,0,-.04,0,0));it.add(mesh(new THREE.BoxGeometry(.18,.06,.14),mat('#5A3E2B'),0,-.12,0,0));it.position.set(0,-.62,.12)}
    else if(L.i===10){it=new THREE.Group();var st3=mesh(new THREE.CylinderGeometry(.03,.03,1.5,6),mat('#9AA6B2'),0,.2,.3,0);st3.rotation.x=.9;it.add(st3);var hdm=mesh(new THREE.BoxGeometry(.5,.05,.18),mat('#2F86E8'),0,-.32,.92,0);it.add(hdm);for(var fi=0;fi<7;fi++)it.add(mesh(new THREE.BoxGeometry(.04,.14,.16),mat('#F2F4F7'),-.21+fi*.07,-.4,.92,0));it.position.set(0,-.6,.05)}
    else if(L.i===11){it=new THREE.Group();it.add(mesh(new THREE.CylinderGeometry(.06,.06,.5,8),mat('#5A6B80'),0,0,.1,0));var nz=mesh(new THREE.BoxGeometry(.34,.06,.12),mat('#2E3138'),0,-.27,.32,0);it.add(nz);var tb=mesh(new THREE.CylinderGeometry(.03,.03,.6,6),mat('#2E3138'),0,-.05,.25,0);tb.rotation.x=.7;it.add(tb);
      var cn=new THREE.Group();cn.position.set(-.1,-.3,-.75);cn.add(mesh(new THREE.CylinderGeometry(.22,.24,.36,14),mat('#E53935'),0,0,0,0));cn.add(mesh(new THREE.CylinderGeometry(.16,.16,.06,12),mat('#2E3138'),0,.2,0,0));it.add(cn);it.position.set(0,-.62,.05)}
    else if(L.i===12){it=new THREE.Group();var gun=mesh(new THREE.BoxGeometry(.12,.2,.28),mat('#FFC928'),0,-.05,.05,0);it.add(gun);var lc=mesh(new THREE.CylinderGeometry(.025,.025,1.0,6),mat('#9AA6B2'),0,-.02,.6,0);lc.rotation.x=Math.PI/2;it.add(lc);it.add(mesh(new THREE.CylinderGeometry(.04,.03,.1,8),mat('#2E3138'),0,-.02,1.1,0));
      var hs=mesh(new THREE.CylinderGeometry(.025,.025,.9,6),mat('#2E3138'),0,-.4,-.2,0);hs.rotation.x=-.5;it.add(hs);var pk=new THREE.Group();pk.position.set(0,-.2,-.9);pk.add(mesh(new THREE.BoxGeometry(.4,.36,.3),mat('#FFC928'),0,0,0,0));pk.add(mesh(new THREE.BoxGeometry(.42,.06,.32),mat('#2E3138'),0,-.19,0,0));it.add(pk);it.position.set(0,-.62,.05)}
    else if(L.i===14){it=new THREE.Group();var rgM=new THREE.MeshPhongMaterial({color:'#F2C23A',shininess:110,specular:'#FFF6C8'}),cpM=new THREE.MeshLambertMaterial({color:'#E9507F',emissive:'#5A1030',emissiveIntensity:.3}),cyM=M('#FFD54A');var rg=mesh(new THREE.TorusGeometry(.085,.022,8,20),rgM,0,0,0,0);rg.rotation.x=Math.PI/2;it.add(rg);var fw=new THREE.Group();fw.position.set(0,.03,.1);it.add(fw);for(var pi2=0;pi2<5;pi2++){var pa3=pi2/5*Math.PI*2,pe=mesh(new THREE.SphereGeometry(.06,10,8),cpM,Math.cos(pa3)*.06,0,Math.sin(pa3)*.06,0);pe.scale.set(1,.45,1);fw.add(pe)}fw.add(mesh(new THREE.SphereGeometry(.03,8,6),cyM,0,.025,0,0));it.scale.setScalar(1.5);it.position.set(0,-.62,.06)}
    else if(L.i===13){it=new THREE.Group();var njB=new THREE.MeshPhongMaterial({color:'#22262D',shininess:40,specular:'#555B66'}),njS=mat('#3E444E'),njG=new THREE.MeshPhongMaterial({color:'#7AC143',shininess:60,specular:'#D8F5B8'}),njA=new THREE.MeshPhongMaterial({color:'#D6DDE6',shininess:120,specular:'#FFFFFF'}),njD=mat('#9AA4B2'),njR=mat('#121418');
      it.add(mesh(new THREE.CylinderGeometry(.05,.058,.36,14),njB,0,.02,0,0));it.add(mesh(new THREE.CylinderGeometry(.062,.062,.15,14),njS,0,.04,0,0));[-.02,.1].forEach(function(y){it.add(mesh(new THREE.TorusGeometry(.062,.008,6,16),njB,0,y,0,0)).rotation.x=Math.PI/2});
      var njT=mesh(new THREE.TorusGeometry(.03,.012,6,14),njB,0,.225,0,0);it.add(njT);it.add(mesh(new THREE.BoxGeometry(.03,.13,.034),njG,0,.03,.06,0));it.add(mesh(new THREE.CylinderGeometry(.058,.05,.025,14),njG,0,.195,0,0));
      it.add(mesh(new THREE.CylinderGeometry(.045,.07,.07,4),njB,0,-.19,0,0));it.add(mesh(new THREE.BoxGeometry(.16,.06,.075),njB,0,-.24,0,0));it.add(mesh(new THREE.BoxGeometry(.05,.03,.08),njG,0,-.225,.005,0));
      it.add(mesh(new THREE.BoxGeometry(.86,.06,.05),njA,0,-.29,0,0));it.add(mesh(new THREE.BoxGeometry(.84,.008,.052),njD,0,-.272,0,0));it.add(mesh(new THREE.BoxGeometry(.88,.032,.022),njR,0,-.334,0,0));
      [-1,1].forEach(function(sd){it.add(mesh(new THREE.BoxGeometry(.045,.095,.07),njB,sd*.435,-.3,0,0))});it.scale.setScalar(1.5);it.position.set(0,-.62,.2);it.rotation.x=.85}
    else if(L.i===9){it=mesh(new THREE.OctahedronGeometry(.17,0),new THREE.MeshPhongMaterial({color:'#4FC3F7',shininess:120,specular:'#FFFFFF',emissive:'#1E88E5',emissiveIntensity:.35,transparent:true,opacity:.92}),0,-.72,.1,0)}
    if(it){hand.add(it);it.userData.item=1}a.itemG=it||null;
    a.spark=null;if(L.i===6){a.spark=mesh(new THREE.OctahedronGeometry(.14,0),M('#FFD43B',{emissive:'#FFB800',emissiveIntensity:.6}),.5,2.45,0,0);g.add(a.spark)}
    a.gb=L.s===3;if(L.s===3){var gold=M('#E9B825',{emissive:'#B8860B',emissiveIntensity:.35}),gl2=M('#FFF1A8',{emissive:'#FFD43B',emissiveIntensity:.5});a.legs.forEach(function(p2,li){p2.add(mesh(new THREE.BoxGeometry(.28,.26,.36),gold,0,-.4,.05,0));p2.add(mesh(new THREE.BoxGeometry(.3,.05,.38),gl2,0,-.27,.05,0));p2.add(mesh(new THREE.BoxGeometry(.28,.05,.05),gl2,0,-.5,.235,0));var sd=li?-1:1,wg=mesh(new THREE.BoxGeometry(.02,.12,.2),gl2,sd*.15,-.33,-.06,0);wg.rotation.x=-.6;p2.add(wg);var wg2=mesh(new THREE.BoxGeometry(.02,.08,.14),gl2,sd*.15,-.27,-.12,0);wg2.rotation.x=-.9;p2.add(wg2)})}else if(L.s){var SHC=L.s===1?['#6F8AA6','#FFFFFF']:['#E0483A','#FF8A6A'];a.legs.forEach(function(p2){p2.add(mesh(new THREE.BoxGeometry(.26,.16,.34),mat(SHC[0]),0,-.43,.04,0));p2.add(mesh(new THREE.BoxGeometry(.26,.05,.03),mat(SHC[1]),0,-.47,.215,0));
      if(L.s===1){var ff=mesh(new THREE.BoxGeometry(.04,.12,.12),mat('#4A6580'),0,-.31,-.04,0);ff.rotation.x=-.5;p2.add(ff)}else{p2.add(mesh(new THREE.SphereGeometry(.07,8,6),mat(SHC[0]),.12,-.38,.17,0));p2.add(mesh(new THREE.SphereGeometry(.07,8,6),mat(SHC[0]),-.12,-.38,.17,0))}})}
    a.ck=O===7;a.ckM=[];if(a.ck)ghost(g,a.ckM,a.id==='thumb'?.42:.075);
    g.traverse(function(n){if(n.isMesh)n.userData.who=a.id});a.hitM=[];g.traverse(function(n){if(n.isMesh)a.hitM.push(n)});a.built=a.look+(a.away?'a':'');a.bn=(a.bn||0)+1}
  function avatar(id){var a={id:id,g:new THREE.Group(),t:new THREE.Vector3(),moving:false,ph:Math.random()*6};a.g.scale.setScalar(.52);scene.add(a.g);
    a.lb=document.createElement('div');a.lb.className='lb3';a.lb.innerHTML='<span class="nm" data-who=""></span><span class="tt"></span>';a.lb.firstChild.setAttribute('data-who',id);lab.appendChild(a.lb);A[id]=a;return a}
  var VSP=[1,1.7,2.4,2.6,2.8,3,2.7,2.9,3.1,3.3,3.1,3.1,3.4,2.8,3.2,3.4],VPET={4:11,5:10,7:18,8:20,9:22,10:24,11:25,15:26},VFLY={5:1,8:1,9:1,10:1,11:1,15:1},FLYP={8:1,9:1,10:1,20:1,21:1,22:1,23:1,24:1,25:1,26:1},SSSP={22:1,23:1,26:1},gWh=new THREE.CylinderGeometry(.3,.3,.16,14),gTire=new THREE.TorusGeometry(.32,.06,6,16);
  function ext(pts,w,mm,bev,sh){var S=new THREE.Shape();pts.forEach(function(p,i){if(i)S.lineTo(p[0],p[1]);else S.moveTo(p[0],p[1])});bev=bev||0;
    var g=new THREE.ExtrudeGeometry(S,{depth:Math.max(.01,w-2*bev),bevelEnabled:bev>0,bevelThickness:bev,bevelSize:bev,bevelSegments:3,curveSegments:6});g.rotateY(-Math.PI/2);g.translate((w-2*bev)/2,0,0);g.computeVertexNormals();
    var n=new THREE.Mesh(g,mm);if(sh!==0){n.castShadow=true;n.receiveShadow=true}return n}
  function cyl(r,l,mm,x,y,z,seg,sh){var n=mesh(new THREE.CylinderGeometry(r,r,l,seg||16),mm,x,y,z,sh);n.rotation.z=Math.PI/2;return n}
  function PV(k){return !!VPET[k]}
  function vehicle(k,c,c2){if(k===13){var sg=new THREE.Group();sg.userData={suit:1};sg.visible=false;return sg}if(PV(k)){var mv=new THREE.Group(),fl=!!VFLY[k],MP=petMesh(VPET[k]||10);scene.remove(MP.g);var sc=fl?2.6:1.25,top=fl?.17*sc:1.07*sc;MP.g.scale.setScalar(sc);MP.g.position.y=.5-top;mv.add(MP.g);mv.userData={P:MP,lift:fl?top-.5+2.6:top-.5};mv.visible=false;return mv}
    var v=new THREE.Group(),tint=new THREE.MeshPhongMaterial({color:'#28415A',transparent:true,opacity:.5,depthWrite:false,shininess:90,specular:'#D8ECFF'}),
      tire=M('#23262C'),rim=new THREE.MeshPhongMaterial({color:'#D7DDE5',shininess:80,specular:'#FFFFFF'}),dark=M('#1C1F25'),chrome=new THREE.MeshPhongMaterial({color:'#C9D1DB',shininess:100,specular:'#FFFFFF'}),
      paint=new THREE.MeshPhongMaterial({color:c,shininess:70,specular:'#666666'}),head=M('#FFF8DA',{emissive:'#FFE9A0',emissiveIntensity:.7}),tail=M('#E53935',{emissive:'#C62828',emissiveIntensity:.5});
    function wheel(x,z,r){r=r||.3;v.add(cyl(r,.22,tire,x,r,z,18));v.add(cyl(r*.6,.24,rim,x,r,z,14,0));for(var i=0;i<5;i++){var sp=mesh(new THREE.BoxGeometry(.25,r*1.05,.05),rim,x,r,z,0);sp.rotation.x=i*Math.PI/5*2;v.add(sp)}v.add(cyl(r*.18,.27,dark,x,r,z,8,0))}
    function arch(x,z,r,w){var a2=mesh(new THREE.CylinderGeometry(r,r,w,18,1,true,0,Math.PI),dark,x,r*.86,z,0);a2.rotation.z=Math.PI/2;a2.material=new THREE.MeshLambertMaterial({color:'#1C1F25',side:THREE.DoubleSide});v.add(a2)}
    if(k===1){var fr=new THREE.MeshPhongMaterial({color:c2,shininess:80}),bl=M('#2A2D33');
      [.62,-.62].forEach(function(z){var t=mesh(new THREE.TorusGeometry(.33,.045,8,22),bl,0,.36,z);t.rotation.y=Math.PI/2;v.add(t);var r2=mesh(new THREE.TorusGeometry(.27,.012,4,18),rim,0,.36,z,0);r2.rotation.y=Math.PI/2;v.add(r2);
        for(var i=0;i<6;i++){var sp=mesh(new THREE.BoxGeometry(.01,.54,.01),rim,0,.36,z,0);sp.rotation.x=i*Math.PI/6;v.add(sp)}var fd=mesh(new THREE.TorusGeometry(.38,.03,4,14,Math.PI*.8),fr,0,.36,z,0);fd.rotation.y=Math.PI/2;fd.rotation.z=Math.PI*.1;v.add(fd)});
      function tube(y1,z1,y2,z2,r){var d=Math.hypot(y2-y1,z2-z1),t=mesh(new THREE.CylinderGeometry(r||.035,r||.035,d,8),fr,0,(y1+y2)/2,(z1+z2)/2);t.rotation.x=Math.atan2(z2-z1,y2-y1);v.add(t)}
      tube(.36,-.62,.82,-.12);tube(.36,-.62,.4,.05);tube(.4,.05,.82,-.12);tube(.82,-.12,.8,.45);tube(.4,.05,.8,.45,.03);tube(.36,.62,.95,.5);
      v.add(mesh(new THREE.BoxGeometry(.2,.07,.32),M('#3A2A20'),0,.88,-.16));v.add(mesh(new THREE.BoxGeometry(.66,.04,.04),bl,0,1.0,.5));[-.33,.33].forEach(function(x){v.add(mesh(new THREE.BoxGeometry(.07,.07,.1),M('#5A3E2B'),x,1.0,.5,0))});
      var bk=new THREE.Group();bk.position.set(0,.9,.72);v.add(bk);
      bk.add(mesh(new THREE.BoxGeometry(.4,.02,.3),M('#B9874E'),0,-.12,0));[-.2,.2].forEach(function(x){bk.add(mesh(new THREE.BoxGeometry(.02,.24,.3),M('#B9874E'),x,0,0,0))});[-.15,.15].forEach(function(z){bk.add(mesh(new THREE.BoxGeometry(.4,.24,.02),M('#B9874E'),0,0,z,0))});
      v.add(mesh(new THREE.BoxGeometry(.14,.1,.06),head,0,.82,.62,0));v.add(mesh(new THREE.BoxGeometry(.04,.04,.14),bl,0,.36,.05,0));v.scale.setScalar(.72)}
    else if(k===2){
      v.add(ext([[-1.15,.34],[1.1,.34],[1.2,.5],[1.2,.82],[1.05,.98],[.82,1.13],[-1.1,1.13],[-1.18,.95],[-1.18,.5]],1.52,paint,.06));
      v.add(ext([[-1.06,1.13],[.8,1.13],[.48,1.88],[-1.0,1.88]],1.38,tint,.02,0));
      v.add(ext([[-1.08,1.86],[.52,1.86],[.46,1.97],[-1.03,1.99]],1.46,M('#F4F6F9'),.04));
      [[.66,1.5,-.5],[-.22,1.5,0],[-1.03,1.5,.04]].forEach(function(q){[-.7,.7].forEach(function(x){var pl=mesh(new THREE.BoxGeometry(.07,.8,.1),paint,x,q[1],q[0],0);pl.rotation.x=q[2];v.add(pl)})});
      [-.74,.74].forEach(function(x){v.add(mesh(new THREE.BoxGeometry(.03,.5,1.8),dark,x*1.03,.72,-.02,0));v.add(mesh(new THREE.BoxGeometry(.04,.04,.16),chrome,x*1.03,.98,.18,0));v.add(mesh(new THREE.BoxGeometry(.04,.04,.16),chrome,x*1.03,.98,-.55,0));
        var mr=mesh(new THREE.BoxGeometry(.16,.12,.08),paint,x*1.12,1.2,.66);v.add(mr);v.add(mesh(new THREE.BoxGeometry(.04,.32,.04),dark,x*1.06,2.02,-.25,0))});
      [-.48,.48].forEach(function(x){var hl=cyl(.11,.06,head,x,.82,1.2,16,0);hl.rotation.set(Math.PI/2,0,0);v.add(hl);var ring=mesh(new THREE.TorusGeometry(.12,.025,6,16),chrome,x,.82,1.215,0);v.add(ring);
        v.add(mesh(new THREE.BoxGeometry(.16,.2,.04),tail,x*1.1,.85,-1.2,0))});
      v.add(mesh(new THREE.BoxGeometry(.62,.13,.05),dark,0,.58,1.22,0));v.add(mesh(new THREE.BoxGeometry(1.5,.16,.14),M('#3B4250'),0,.42,1.2));v.add(mesh(new THREE.BoxGeometry(1.5,.16,.14),M('#3B4250'),0,.42,-1.2));
      v.add(mesh(new THREE.BoxGeometry(.36,.12,.02),M('#FFFFFF'),0,.42,1.28,0));v.add(mesh(new THREE.BoxGeometry(.36,.12,.02),M('#FFFFFF'),0,.6,-1.24,0));
      [.74,-.74].forEach(function(z){arch(0,z,.36,1.54);wheel(-.66,z);wheel(.66,z)})}
    else if(k===6){var bodyW=new THREE.MeshPhongMaterial({color:'#F7F9FC',shininess:90,specular:'#9AA4B2'}),acc=new THREE.MeshPhongMaterial({color:c,shininess:80,specular:'#777777'}),evb=M('#1EA7FF',{emissive:'#1EA7FF',emissiveIntensity:.55}),gl2=new THREE.MeshPhongMaterial({color:'#1B2A3A',shininess:120,specular:'#BFDFFF'});v.position.z=-.7;
      // 차체: 앞이 짧고 둥근 상자형 전기 승합차
      v.add(ext([[-1.72,.34],[1.5,.34],[1.76,.44],[1.86,.66],[1.86,.98],[1.7,1.2],[-1.72,1.2],[-1.78,1.0],[-1.78,.48]],1.78,acc,.08));v.add(mesh(new THREE.BoxGeometry(1.8,.1,3.5),bodyW,0,1.2,-.06,0));
      v.add(ext([[-1.66,1.24],[1.6,1.24],[1.12,2.0],[-1.66,2.0]],1.64,tint,.02,0));
      v.add(ext([[-1.74,1.98],[1.16,1.98],[1.02,2.12],[-1.68,2.16]],1.74,bodyW,.06));v.add(mesh(new THREE.BoxGeometry(1.3,.03,2.2),gl2,0,2.15,-.35,0));
      // 앞 유리 위 검은 띠와 창틀
      [[1.3,1.62,-.58],[.1,1.6,0],[-.75,1.6,0],[-1.64,1.6,.02]].forEach(function(q){[-.8,.8].forEach(function(x){var pl=mesh(new THREE.BoxGeometry(.06,.8,.12),bodyW,x,q[1],q[0],0);pl.rotation.x=q[2];v.add(pl)})});
      // 옆 색띠(옷 색)와 파란 전기 선
      [-.9,.9].forEach(function(x){v.add(mesh(new THREE.BoxGeometry(.03,.06,3.3),bodyW,x*1.005,.9,-.02,0));v.add(mesh(new THREE.BoxGeometry(.03,.035,3.3),evb,x*1.006,.72,-.02,0));
        v.add(mesh(new THREE.BoxGeometry(.03,.02,1.5),dark,x*1.006,1.08,-.5,0));v.add(mesh(new THREE.BoxGeometry(.04,.05,.2),chrome,x*1.01,.98,-.2,0));
        var lt=mesh(new THREE.BoxGeometry(.04,.5,.5),new THREE.MeshLambertMaterial({map:evTex(1),transparent:true}),x*1.012,.64,.5,0);v.add(lt);
        var mr=mesh(new THREE.BoxGeometry(.16,.1,.07),bodyW,x*1.12,1.28,1.18);v.add(mr);v.add(mesh(new THREE.BoxGeometry(.06,.5,.06),tail,x*1.0,1.3,-1.8,0))});
      // 앞: 그릴 없이 매끈한 판 + 가로 한 줄 빛
      var bar=M('#E8FDFF',{emissive:'#9EF0FF',emissiveIntensity:.9});v.add(mesh(new THREE.BoxGeometry(1.66,.06,.05),bar,0,1.08,1.88,0));[-.64,.64].forEach(function(x){v.add(mesh(new THREE.BoxGeometry(.34,.1,.05),bar,x,.99,1.88,0))});
      v.add(mesh(new THREE.BoxGeometry(1.2,.24,.04),gl2,0,.68,1.89,0));v.add(mesh(new THREE.PlaneGeometry(.22,.22),new THREE.MeshBasicMaterial({map:evTex(1),transparent:true}),0,.68,1.915,0));v.add(mesh(new THREE.BoxGeometry(1.5,.035,.05),evb,0,.5,1.9,0));
      v.add(mesh(new THREE.BoxGeometry(1.76,.16,.14),M('#2E3542'),0,.42,1.82));v.add(mesh(new THREE.BoxGeometry(1.76,.16,.14),M('#2E3542'),0,.42,-1.8));
      v.add(mesh(new THREE.BoxGeometry(1.5,.045,.03),tail,0,1.14,-1.82,0));v.add(mesh(new THREE.BoxGeometry(.36,.12,.02),M('#FFFFFF'),0,.66,-1.83,0));
      // 지붕 짐받이(사다리 올리는 업무용)
      [-.55,.55].forEach(function(x){v.add(mesh(new THREE.BoxGeometry(.05,.05,2.3),chrome,x,2.24,-.45,0))});[-1.45,-.45,.55].forEach(function(z){v.add(mesh(new THREE.BoxGeometry(1.2,.04,.05),dark,0,2.22,z,0))});
      // 충전구(왼쪽 뒤)
      var port=mesh(new THREE.BoxGeometry(.04,.2,.26),new THREE.MeshLambertMaterial({color:'#2B3A4A',emissive:'#20E07A',emissiveIntensity:0}),-.905,1.0,-1.3,0);v.add(port);v.userData.port=port;
      [1.12,-1.12].forEach(function(z){arch(0,z,.38,1.8);wheel(-.78,z,.32);wheel(.78,z,.32);[-.78,.78].forEach(function(x){var cap=cyl(.2,.25,M('#E9EEF4'),x,.32,z,16,0);v.add(cap)})})}
    else if(k===14){var SL='B',DL=[],wd=texMat(SL==='C'?'#F4F7FB':'#9A5B34',WOOD),red=new THREE.MeshPhongMaterial({color:SL==='C'?'#EAF2FA':'#C8202B',shininess:SL==='A'?20:80,specular:'#663333'}),gld=new THREE.MeshPhongMaterial({color:SL==='C'?'#C9D6E6':'#E2B23A',shininess:110,specular:'#FFF2B0'}),fur=M('#FFFDF8'),dkw=M(SL==='C'?'#9FB4CC':'#5A3420');
      var bodyM=SL==='A'?wd:red,trimM=SL==='A'?red:gld;v.position.set(0,0,.25);
      // 썰매 몸통(옆에서 본 모양을 두께로): 앞은 둥글게 말리고 뒤는 높은 등받이
      v.add(ext([[-1.15,.42],[1.0,.42],[1.42,.62],[1.5,.9],[1.32,1.06],[1.08,.92],[.55,.78],[-.75,.8],[-1.05,1.42],[-1.32,1.5],[-1.42,1.2],[-1.35,.62]],1.5,bodyM,.08));
      v.add(ext([[-1.08,.74],[.5,.74],[1.02,.88],[1.08,.94],[.52,.84],[-1.0,.86]],1.58,trimM,.03));v.add(ext([[-1.22,1.36],[-1.06,1.32],[-1.3,1.48]],1.56,trimM,.02));
      v.add(mesh(new THREE.BoxGeometry(1.22,.18,1.05),SL==='C'?M('#7FA8D6'):M('#2B4D8C'),0,.7,-.3,0));v.add(mesh(new THREE.BoxGeometry(1.22,.6,.2),SL==='C'?M('#7FA8D6'):M('#2B4D8C'),0,1.0,-.9,0));
      [-1,1].forEach(function(s){var rx=s*.62;v.add(mesh(new THREE.BoxGeometry(.08,.07,2.6),trimM,rx,.06,.05,0));var cu=mesh(new THREE.TorusGeometry(.32,.045,8,18,Math.PI*1.25),trimM,rx,.38,1.35,0);cu.rotation.y=Math.PI/2;cu.rotation.z=-.15;v.add(cu);
        [-.8,0,.8].forEach(function(z){v.add(mesh(new THREE.BoxGeometry(.06,.36,.06),trimM,rx,.24,z,0))});
        if(SL==='C')[-.5,.25].forEach(function(z){var sf=new THREE.Group();sf.position.set(s*.77,.82,z);for(var q=0;q<3;q++){var br=mesh(new THREE.BoxGeometry(.03,.3,.02),M('#7FB6F0',{emissive:'#7FB6F0',emissiveIntensity:.4}),0,0,0,0);br.rotation.x=q*Math.PI/3;sf.add(br)}v.add(sf)})});
      var sk=mesh(new THREE.SphereGeometry(.42,14,10),M(SL==='C'?'#5B7FB8':'#A0272F'),0,1.05,-1.05,0);sk.scale.set(1,1.1,.9);v.add(sk);v.add(mesh(new THREE.TorusGeometry(.12,.04,6,12),gld,0,1.48,-1.05,0));
      [[.3,1.1,-1.35,'#2F9E5B'],[-.32,1.02,-1.3,'#F2C230']].forEach(function(q){var bx=mesh(new THREE.BoxGeometry(.3,.3,.3),M(q[3]),q[0],q[1],q[2],0);bx.rotation.y=.4;v.add(bx)});
      function deer(x,z,col){var r=new THREE.Group();r.position.set(x,0,z);v.add(r);var bm=M(col),lt=M(SL==='C'?'#FFFFFF':'#E8D2B4'),hf=M('#3A2A20'),an=M(SL==='C'?'#D9E6F2':'#E9D9B8');
        var bd=mesh(new THREE.SphereGeometry(.42,14,10),bm,0,1.12,0,0);bd.scale.set(.82,.78,1.45);r.add(bd);r.add(mesh(new THREE.SphereGeometry(.26,10,8),lt,0,1.0,.42,0));
        var nk=mesh(new THREE.CylinderGeometry(.13,.18,.6,10),bm,0,1.5,.6,0);nk.rotation.x=.6;r.add(nk);var hd=mesh(new THREE.SphereGeometry(.22,12,10),bm,0,1.82,.82,0);hd.scale.set(.9,.95,1.15);r.add(hd);
        r.add(mesh(new THREE.SphereGeometry(.11,10,8),lt,0,1.74,1.04,0));r.add(mesh(new THREE.SphereGeometry(.055,8,6),M('#2B2B2B'),0,1.78,1.14,0));[-1,1].forEach(function(s){r.add(mesh(new THREE.SphereGeometry(.035,6,4),M('#1D1D1D'),s*.12,1.88,.98,0));
          var ea=mesh(new THREE.ConeGeometry(.06,.18,6),bm,s*.17,1.98,.74,0);ea.rotation.z=s*-1.0;r.add(ea);
          var a1=mesh(new THREE.CylinderGeometry(.025,.035,.42,6),an,s*.13,2.15,.72,0);a1.rotation.z=s*-.35;a1.rotation.x=-.25;r.add(a1);var a2=mesh(new THREE.CylinderGeometry(.02,.025,.2,6),an,s*.26,2.3,.8,0);a2.rotation.z=s*-1.1;r.add(a2);var a3=mesh(new THREE.CylinderGeometry(.02,.025,.18,6),an,s*.17,2.35,.62,0);a3.rotation.x=-.9;r.add(a3);var a4=mesh(new THREE.CylinderGeometry(.018,.022,.16,6),an,s*.22,2.4,.74,0);a4.rotation.z=s*-.2;r.add(a4)});
        [[-.17,.35],[.17,.35],[-.17,-.38],[.17,-.38]].forEach(function(q,i){var lg=new THREE.Group();lg.position.set(q[0],.95,q[1]);lg.rotation.x=lg.userData.b=[.55,-.35,-.5,.45][i];DL.push(lg);r.add(lg);lg.add(mesh(new THREE.CylinderGeometry(.06,.05,.85,8),bm,0,-.42,0,0));lg.add(mesh(new THREE.CylinderGeometry(.065,.07,.1,8),hf,0,-.87,0,0))});
        var tl=mesh(new THREE.SphereGeometry(.09,8,6),lt,0,1.28,-.62,0);r.add(tl);
        r.add(mesh(new THREE.TorusGeometry(.2,.035,6,14),M('#C8202B'),0,1.52,.55,0));r.children[r.children.length-1].rotation.x=1.0;r.add(mesh(new THREE.SphereGeometry(.06,8,6),gld,0,1.36,.7,0));
        [-1,1].forEach(function(s){var st=mesh(new THREE.BoxGeometry(.03,.05,1.0),M('#C8202B'),s*.3,1.08,-.6,0);r.add(st)});return r}
      var dc=SL==='C'?'#F5F5F2':'#8B5A3C';if(SL==='A')deer(0,2.45,dc);else{deer(-.36,2.5,dc);deer(.36,2.5,dc)}
      [-1,1].forEach(function(s){var ln=mesh(new THREE.BoxGeometry(.025,.025,1.25),M('#C8202B'),s*(SL==='A'?.25:.45),.98,1.55,0);ln.rotation.x=-.12;v.add(ln)});
      if(SL==='B'){var lp=mesh(new THREE.SphereGeometry(.09,10,8),M('#FFE9A0',{emissive:'#FFD45A',emissiveIntensity:1}),0,1.25,1.5,0);v.add(lp);[-1,1].forEach(function(s){for(var q=0;q<6;q++){var sp=mesh(new THREE.OctahedronGeometry(.07,0),new THREE.MeshBasicMaterial({color:'#FFE680',transparent:true,opacity:.85-q*.12}),s*.62,.1-q*.02,-1.4-q*.42,0);sp.rotation.y=q;v.add(sp)}})}
      v.userData={dl:DL};
    }
    else if(k===12){var gold=new THREE.MeshPhongMaterial({color:'#D4A72C',shininess:110,specular:'#FFF2B0'}),lth=new THREE.MeshPhongMaterial({color:'#3A2620',shininess:30,specular:'#5A4030'}),carb=M('#202329');v.position.set(.38,0,.3);
      // 낮고 긴 2인승 오픈 스포츠카(오리지널 디자인): 긴 앞, 낮은 허리선, 뒤가 넓은 차체
      v.add(ext([[-2.05,.34],[1.95,.34],[2.15,.42],[2.18,.55],[2.04,.66],[1.6,.73],[.76,.83],[-.9,.86],[-1.5,.9],[-1.95,.82],[-2.12,.66],[-2.12,.42]],1.7,paint,.11));
      v.add(ext([[-1.94,.46],[-.7,.46],[-.86,.8],[-1.2,.92],[-1.8,.88]],1.86,paint,.09));v.add(ext([[.82,.46],[1.94,.46],[1.98,.62],[1.72,.8],[1.2,.88],[.95,.84]],1.82,paint,.09));
      // 실내: 검은 바닥, 가죽 시트 두 개, 시트 뒤 둥근 혹(뒤 덮개)
      v.add(mesh(new THREE.BoxGeometry(1.5,.06,1.5),dark,0,.87,-.05,0));
      [-.38,.38].forEach(function(x){var sb=mesh(new THREE.BoxGeometry(.52,.6,.14),lth,x,1.1,-.62,0);sb.rotation.x=.16;v.add(sb);v.add(mesh(new THREE.BoxGeometry(.5,.035,.02),gold,x,1.2,-.54,0));
        v.add(ext([[-.7,.86],[-.72,1.16],[-.95,1.15],[-1.7,.9]],.46,paint,.05).translateX(x))});
      // 앞 유리와 금색 창틀(지붕 없음)
      v.add(ext([[.78,.84],[.82,.84],[.46,1.36],[.42,1.36]],1.5,tint,0,0));
      [-.76,.76].forEach(function(x){var ap=mesh(new THREE.BoxGeometry(.05,.66,.05),gold,x,1.1,.62,0);ap.rotation.x=-.6;v.add(ap)});v.add(mesh(new THREE.BoxGeometry(1.58,.05,.06),gold,0,1.37,.44,0));
      // 운전대(앉는 자리 앞)
      var sw=mesh(new THREE.TorusGeometry(.15,.025,6,18),dark,-.38,1.06,.3,0);sw.rotation.x=-.5;v.add(sw);v.add(mesh(new THREE.BoxGeometry(1.4,.1,.22),carb,0,.95,.6,0));
      // 앞: 가는 LED 눈, 아래 큰 흡입구, 금색 립
      [-.56,.56].forEach(function(x){var hl=mesh(new THREE.BoxGeometry(.44,.06,.06),head,x,.62,2.12,0);hl.rotation.z=x>0?-.12:.12;v.add(hl)});
      v.add(mesh(new THREE.BoxGeometry(1.1,.14,.05),dark,0,.45,2.17,0));v.add(mesh(new THREE.BoxGeometry(1.5,.03,.12),gold,0,.36,2.12,0));
      // 뒤: 가로 한 줄 빨간 등, 작은 오리꼬리 스포일러, 쌍 배기구
      v.add(mesh(new THREE.BoxGeometry(1.62,.05,.04),tail,0,.76,-2.14,0));v.add(ext([[-1.9,.84],[-2.17,.86],[-2.17,.93],[-1.96,.91]],1.6,carb,0,0));
      [-.3,.3].forEach(function(x){var ex=cyl(.06,.2,chrome,x,.42,-2.12,12,0);ex.rotation.set(Math.PI/2,0,0);v.add(ex)});v.add(mesh(new THREE.BoxGeometry(.36,.12,.02),M('#FFFFFF'),0,.56,-2.15,0));
      // 옆: 금색 줄, 뒤 바퀴 앞 공기 흡입구, 거울
      [-1,1].forEach(function(s){v.add(mesh(new THREE.BoxGeometry(.02,.03,3.5),gold,s*.875,.7,0,0));v.add(mesh(new THREE.BoxGeometry(.03,.18,.34),carb,s*.935,.66,-.72,0));
        v.add(mesh(new THREE.BoxGeometry(.04,.03,.4),chrome,s*.875,.8,-.2,0));var mr=mesh(new THREE.BoxGeometry(.18,.1,.09),paint,s*.96,1.0,.5);v.add(mr)});
      // 바퀴: 넓은 타이어 + 금색 휠(최고 등급 표시)
      [1.36,-1.36].forEach(function(z){arch(0,z,.4,z>0?1.82:1.88);[-.82,.82].forEach(function(x){v.add(cyl(.35,.3,tire,x,.35,z,20));v.add(cyl(.25,.32,gold,x,.35,z,16,0));
        for(var i=0;i<5;i++){var sp=mesh(new THREE.BoxGeometry(.33,.42,.05),gold,x,.35,z,0);sp.rotation.x=i*Math.PI/5*2;v.add(sp)}v.add(cyl(.07,.35,dark,x,.35,z,8,0))})})}
    else{var pearl=new THREE.MeshPhongMaterial({color:'#F2F4F7',shininess:80,specular:'#888888'});v.position.z=-.75;
      v.add(ext([[-1.8,.36],[1.62,.36],[1.86,.52],[1.88,.92],[1.72,1.14],[-1.8,1.14],[-1.86,.9],[-1.86,.52]],1.76,pearl,.07));
      v.add(ext([[-1.76,1.14],[1.66,1.14],[1.1,1.98],[-1.74,1.98]],1.62,tint,.02,0));
      v.add(ext([[-1.8,1.96],[1.14,1.96],[1.02,2.14],[-1.74,2.18]],1.72,pearl,.05));
      v.add(mesh(new THREE.BoxGeometry(1.79,.12,3.62),paint,0,1.0,-.05,0));
      [[1.38,1.55,-.58],[.2,1.56,0],[-.6,1.56,0],[-1.74,1.56,.02]].forEach(function(q){[-.8,.8].forEach(function(x){var pl=mesh(new THREE.BoxGeometry(.06,.84,.12),dark,x,q[1],q[0],0);pl.rotation.x=q[2];v.add(pl)})});
      [-.78,.78].forEach(function(x){v.add(mesh(new THREE.BoxGeometry(.05,.05,2.6),chrome,x*.95,2.22,-.35,0));v.add(mesh(new THREE.BoxGeometry(.02,.02,1.7),dark,x*1.13,1.1,-.6,0));v.add(mesh(new THREE.BoxGeometry(.04,.04,.18),chrome,x*1.13,.95,-.1,0));
        v.add(mesh(new THREE.BoxGeometry(.18,.13,.08),pearl,x*1.15,1.24,1.25));v.add(mesh(new THREE.BoxGeometry(.06,.5,.06),tail,x*1.1,1.2,-1.86,0))});
      v.add(mesh(new THREE.BoxGeometry(1.7,.06,.04),head,0,.98,1.88,0));v.add(mesh(new THREE.BoxGeometry(1.2,.3,.05),dark,0,.64,1.89,0));
      for(var gi=0;gi<4;gi++)v.add(mesh(new THREE.BoxGeometry(1.16,.025,.06),chrome,0,.53+gi*.075,1.9,0));
      v.add(mesh(new THREE.BoxGeometry(1.76,.18,.16),M('#3B4250'),0,.42,1.88));v.add(mesh(new THREE.BoxGeometry(1.76,.18,.16),M('#3B4250'),0,.42,-1.88));
      v.add(mesh(new THREE.BoxGeometry(.36,.12,.02),M('#FFFFFF'),0,.42,1.97,0));v.add(mesh(new THREE.BoxGeometry(1.5,.04,.03),tail,0,1.12,-1.9,0));
      [1.15,-1.15].forEach(function(z){arch(0,z,.38,1.78);wheel(-.76,z,.32);wheel(.76,z,.32)})}
    v.visible=false;return v}
  function setVeh(a,k){k=+k||0;if(a.vk===k&&a.vb===a.bn)return;if(a.riding)ride(a,false);a.vk=k;a.vb=a.bn;a.riding=false;if(a.veh){a.g.remove(a.veh);a.veh=null}
    if(k>0){var L=o.parse(a.look);a.veh=vehicle(k,cols[L.c],cols[(L.c+3)%8]);a.g.add(a.veh);if(a.ck)ghost(a.veh,a.ckM,.075);a.veh.traverse(function(n){if(n.isMesh){n.userData.who=a.id;a.hitM&&a.hitM.push(n)}})}}
  function suitFly(a,dt,mv){var g=a.g,ty=.95+Math.sin(clock*2.2+a.ph*.1)*.07;g.position.y+=(ty-g.position.y)*Math.min(1,dt*2.5);var lx=mv?.45:.15,ax=mv?.7:.12;a.legs.forEach(function(l,i){l.rotation.x+=((lx+(i?.08:0))-l.rotation.x)*Math.min(1,dt*6)});if(!(a.bmT>0))a.arms.forEach(function(r){r.rotation.x+=(ax-r.rotation.x)*Math.min(1,dt*6)});else a.bmT-=dt;
    if(a.jets)a.jets.forEach(function(f,i){f.visible=true;var k=(mv?1.25:.8)+Math.sin(clock*40+i*2)*.15;f.scale.set(1,k,1);f.position.y=-.3-.25*k})}
  // 황금 썰매 금빛 꼬리: 누르면 8초 동안 썰매 뒤로 반짝이가 길게 남아요
  var TRL=[],gTrl=new THREE.OctahedronGeometry(.12,0),TRC=['#FFC83D','#FFD24A','#FFB800','#FFE680'];
  function goldTrail(a){if(!a.riding||a.vk!==14)return 0;a.trT=clock+8;a.trN=0;wake();return 1}
  function trailSpawn(a,dt){if(!(a.trT>clock))return;a.trN=(a.trN||0)+dt;var pv=new THREE.Vector3();while(a.trN>.025){a.trN-=.025;[-1,1].forEach(function(sd){var m;if(TRL.length<170){m=new THREE.Mesh(gTrl,new THREE.MeshBasicMaterial({color:TRC[TRL.length%4],transparent:true,opacity:1,depthWrite:false}));scene.add(m);TRL.push(m)}else{m=TRL.shift();TRL.push(m)}
      pv.set(sd*.62+(Math.random()-.5)*.3,.25+Math.random()*.25,-1.05-Math.random()*.3);a.g.localToWorld(pv);m.position.copy(pv);m.userData.t=0;m.userData.vy=-.12-Math.random()*.18;m.userData.r=Math.random()*3;m.visible=true;m.scale.setScalar(.7+Math.random()*.8)})}}
  function trailTick(dt){var on=false;for(var i=0;i<TRL.length;i++){var m=TRL[i],u=m.userData;if(!m.visible)continue;u.t+=dt;if(u.t>2.6){m.visible=false;continue}on=true;m.position.y=Math.max(.05,m.position.y+u.vy*dt);m.rotation.y+=dt*4;m.rotation.x+=dt*2;m.material.opacity=Math.max(0,1-u.t/2.6)*(.75+.25*Math.sin(u.t*14+u.r))}return on}
  function slFly(a,dt){trailSpawn(a,dt);var g=a.g,ty=1.6+Math.sin(clock*1.6)*.08;g.position.y+=(ty-g.position.y)*Math.min(1,dt*2.5);var ud=a.veh&&a.veh.userData;if(ud&&ud.dl)ud.dl.forEach(function(l,i){l.rotation.x=l.userData.b+Math.sin(clock*9+i*1.3)*.4})}
  function ride(a,on){if(!a.veh)on=false;if(a.riding===on)return;a.riding=on;if(!on&&a.jets)a.jets.forEach(function(f){f.visible=false});if(a.veh)a.veh.visible=on;var car=on&&(a.vk===2||a.vk===3||a.vk===6||a.vk===12||a.vk===14);a.legs.forEach(function(l){l.visible=!car});
    var hp=a.arms&&a.arms[1];a.g.children.forEach(function(n){if(n.geometry===gBlob)n.visible=!(on&&a.vk>=2)})}
  function petMesh(n){var g=new THREE.Group(),P={g:g,n:n,fly:!!FLYP[n],wings:[],legs:[]};
    var C1=['','#F2A65A','#C89B6D','#F7F2EE','#FFD84A','#F07A2E','#2D3340','#F7F7F7','#8A6A4A','#4AA3F0','#3FBF8A','#8B5A3C','#E8A15A','#6DB35F','#FFFFFF','#8E8E96','#7A5236','#F4F7FA','#FFFFFF','#D9DEE5','#3D8BF0','#FF6A1F','#F2C230','#3A3F8F','#E0483A','#BFE8FF','#6F8AA6'][n]||'#CCCCCC',C2=['','#FFF1E0','#FFF1E0','#FFC6D0','#FF9A3C','#FFFFFF','#FFFFFF','#222222','#E9D7B8','#FFFFFF','#8E6CF0','#3A2418','#FFF3E0','#3C6B34','#FF9A3C','#2B2B30','#E8D2B0','#DDE6EE','#F7A8D8','#2F7FD0','#9FE3FF','#FFD84A','#FFF6C8','#B9C8FF','#FFB13C','#FFFFFF','#F4F7FA'][n]||'#FFFFFF',
      gl=n===22?{emissive:'#C48A00',emissiveIntensity:.45}:n===23?{emissive:'#2A2F9A',emissiveIntensity:.35}:n===21?{emissive:'#FF3A00',emissiveIntensity:.3}:n===25?{emissive:'#6FCFFF',emissiveIntensity:.25}:null,m1=M(C1,gl),m2=M(C2,gl&&n!==21?{emissive:gl.emissive,emissiveIntensity:gl.emissiveIntensity*.6}:null),eye=M('#222222');
    function anchor(par,x,y,z){var h=new THREE.Object3D();h.position.set(x,y,z);par.add(h);P.head=h}
    function leg(x,z,h,mm){var l=new THREE.Group();l.position.set(x,h,z);l.add(mesh(new THREE.BoxGeometry(.12,h,.12),mm||m1,0,-h/2,0));g.add(l);P.legs.push(l)}
    if(n<=3||n===5||n===7||n===15||n===16||n===17){g.add(mesh(new THREE.BoxGeometry(.42,.3,.62),m1,0,.36,0));g.add(mesh(new THREE.BoxGeometry(.4,.36,.36),m1,0,.6,.36));
      [-.1,.1].forEach(function(x){g.add(mesh(new THREE.BoxGeometry(.05,.06,.02),eye,x,.64,.55,0))});g.add(mesh(new THREE.BoxGeometry(.18,.1,.06),m2,0,.52,.55,0));
      if(n===3)[-.08,.08].forEach(function(x){g.add(mesh(new THREE.BoxGeometry(.08,.34,.06),m1,x,.94,.34))});
      else if(n===2)[-.2,.2].forEach(function(x){g.add(mesh(new THREE.BoxGeometry(.06,.2,.14),M('#8A6040'),x,.66,.34))});
      else if(n===7){[-.15,.15].forEach(function(x){g.add(mesh(new THREE.BoxGeometry(.1,.1,.06),m2,x,.82,.36));g.add(mesh(new THREE.BoxGeometry(.1,.1,.02),m2,x,.64,.545,0))})}
      else if(n===16||n===17){[-.14,.14].forEach(function(x){g.add(mesh(new THREE.BoxGeometry(.1,.09,.06),n===16?M('#5A3A24'):m1,x,.82,.34))});g.add(mesh(new THREE.BoxGeometry(.07,.05,.03),eye,0,.56,.585,0))}
      else [-.12,.12].forEach(function(x){var e=mesh(new THREE.ConeGeometry(.07,.16,4),n===5?M('#3A2A20'):m1,x,.84,.36);g.add(e)});
      if(n===15){g.add(mesh(new THREE.BoxGeometry(.42,.09,.025),m2,0,.645,.54,0));[-.1,.1].forEach(function(x){g.add(mesh(new THREE.BoxGeometry(.06,.07,.02),M('#FFFFFF'),x,.645,.556,0))})}
      var t=mesh(new THREE.BoxGeometry(n===15||n===16?.12:.08,n===15||n===16?.12:.08,n===16?.44:.34),n===5?m2:m1,0,.48,-.42);t.rotation.x=n===16?-.2:-.6;g.add(t);if(n===15)[0,1].forEach(function(q){var r2=mesh(new THREE.BoxGeometry(.13,.13,.06),m2,0,.43-q*.1,-.5-q*.11,0);r2.rotation.x=-.6;g.add(r2)});
      if(n===17)g.scale.multiplyScalar(1.25);
      leg(-.13,.22,.22,n===7?m2:m1);leg(.13,.22,.22,n===7?m2:m1);leg(-.13,-.22,.22,n===7?m2:m1);leg(.13,-.22,.22,n===7?m2:m1)}
    else if(n===4||n===6||n===14){var h0=n===6?.55:n===14?.42:.38;g.add(mesh(new THREE.BoxGeometry(.4,h0,.36),m1,0,.12+h0/2,0));if(n===6)g.add(mesh(new THREE.BoxGeometry(.28,h0*.75,.02),m2,0,.1+h0/2,.18,0));
      g.add(mesh(new THREE.BoxGeometry(.32,.28,.3),m1,0,.26+h0,0));[-.08,.08].forEach(function(x){g.add(mesh(new THREE.BoxGeometry(.05,.06,.02),eye,x,.3+h0,.16,0))});
      g.add(mesh(new THREE.BoxGeometry(n===14?.2:.12,.06,n===14?.18:.12),M('#FF9A3C'),0,.22+h0,n===14?.22:.2,0));[-1,1].forEach(function(sd){var w=new THREE.Group();w.position.set(sd*.22,.1+h0*.7,0);w.add(mesh(new THREE.BoxGeometry(.05,h0*.6,.24),n===6?M('#2D3340'):m1,0,-.1,0,0));g.add(w);P.wings.push(w)});
      leg(-.08,0,.12,M('#FF9A3C'));leg(.08,0,.12,M('#FF9A3C'))}
    else if(n===8||n===9||n===21){g.add(mesh(new THREE.BoxGeometry(.34,.4,.32),m1,0,0,0));g.add(mesh(new THREE.BoxGeometry(.24,.26,.02),m2,0,-.02,.165,0));
      g.add(mesh(new THREE.BoxGeometry(.3,.26,.28),m1,0,.3,.02));[-.07,.07].forEach(function(x){g.add(mesh(new THREE.BoxGeometry(n===8?.09:.05,n===8?.09:.06,.02),n===8?M('#FFD24A'):eye,x,.33,.17,0))});
      g.add(mesh(new THREE.BoxGeometry(.06,.06,.1),M('#FF9A3C'),0,.26,.2,0));if(n===8)[-.1,.1].forEach(function(x){g.add(mesh(new THREE.ConeGeometry(.05,.12,4),m1,x,.48,0,0))});
      [-1,1].forEach(function(sd){var w=new THREE.Group();w.position.set(sd*.17,.08,0);w.add(mesh(new THREE.BoxGeometry(n===21?.5:.36,.04,n===21?.28:.22),n===9?M('#2F7FD0'):n===21?m2:M('#6E5238'),sd*(n===21?.25:.18),0,0,0));g.add(w);P.wings.push(w)});
      g.add(mesh(new THREE.BoxGeometry(.16,.04,.2),n===9?M('#2F7FD0'):m1,0,-.12,-.22,0));
      if(n===21){anchor(g,0,.26,.27);var fm=M('#FFD84A',{emissive:'#FF9A00',emissiveIntensity:.6});[[-.08,0],[0,.05],[.08,0]].forEach(function(q){var c=mesh(new THREE.ConeGeometry(.06,.42,4),fm,q[0],-.1+q[1],-.38,0);c.rotation.x=-1.9;g.add(c)});var cr=mesh(new THREE.ConeGeometry(.05,.16,4),fm,0,.5,0,0);cr.rotation.x=-.4;g.add(cr)}}
    else if(n===11||n===18){var uni=n===18;g.add(mesh(new THREE.BoxGeometry(.46,.42,1.05),m1,0,.8,0));var nk2=mesh(new THREE.BoxGeometry(.24,.5,.26),m1,0,1.12,.5);nk2.rotation.x=.45;g.add(nk2);
      var hd2=new THREE.Group();hd2.position.set(0,1.38,.66);g.add(hd2);hd2.add(mesh(new THREE.BoxGeometry(.24,.24,.46),m1,0,0,.08));hd2.add(mesh(new THREE.BoxGeometry(.2,.16,.12),M('#5E3B27'),0,-.05,.34,0));
      [-.1,.1].forEach(function(x){hd2.add(mesh(new THREE.BoxGeometry(.03,.05,.05),eye,x*1.25,.05,.2,0));hd2.add(mesh(new THREE.ConeGeometry(.04,.12,4),m1,x*.7,.17,-.08,0))});
      if(uni){var hn2=mesh(new THREE.ConeGeometry(.05,.3,6),M('#F2C230',{emissive:'#C48A00',emissiveIntensity:.4}),0,.22,.22,0);hn2.rotation.x=.7;hd2.add(hn2)}
      for(var mi=0;mi<5;mi++){var mn=mesh(new THREE.BoxGeometry(.06,.16,.1),uni?M(['#FF8FB8','#FFC46B','#8FE0A0','#7FC4FF','#B79CFF'][mi]):m2,0,1.0+mi*.09,.36+mi*.07,0);mn.rotation.x=.45;g.add(mn)}var tl2=mesh(new THREE.BoxGeometry(.1,.42,.12),uni?M('#B79CFF'):m2,0,.72,-.6);tl2.rotation.x=-.5;g.add(tl2);
      g.add(mesh(new THREE.BoxGeometry(.5,.08,.42),M(uni?'#8E6CF0':'#7A2E2E'),0,1.03,-.02,0));g.add(mesh(new THREE.BoxGeometry(.52,.04,.5),M('#E3C27A'),0,.99,-.02,0));
      [[-.15,.38],[.15,.38],[-.15,-.38],[.15,-.38]].forEach(function(q){var l=new THREE.Group();l.position.set(q[0],.6,q[1]);l.add(mesh(new THREE.BoxGeometry(.12,.6,.12),m1,0,-.3,0));l.add(mesh(new THREE.BoxGeometry(.13,.08,.14),M(uni?'#E8C14A':'#2A1A10'),0,-.58,0,0));g.add(l);P.legs.push(l)})}
    else if(n===12){g.add(mesh(new THREE.BoxGeometry(.4,.32,.44),m1,0,.22,0));g.add(mesh(new THREE.BoxGeometry(.3,.2,.3),m2,0,.16,.1,0));g.add(mesh(new THREE.BoxGeometry(.34,.28,.26),m1,0,.36,.24));
      [-.12,.12].forEach(function(x){g.add(mesh(new THREE.BoxGeometry(.09,.09,.04),M('#F7C6B8'),x,.54,.22,0));g.add(mesh(new THREE.BoxGeometry(.05,.06,.02),eye,x*.7,.4,.375,0));g.add(mesh(new THREE.BoxGeometry(.08,.07,.04),m2,x*1.2,.3,.36,0))});
      g.add(mesh(new THREE.BoxGeometry(.05,.04,.02),M('#E07A8A'),0,.35,.38,0));leg(-.12,.14,.08);leg(.12,.14,.08);leg(-.12,-.14,.08);leg(.12,-.14,.08)}
    else if(n===13){g.add(mesh(new THREE.BoxGeometry(.52,.2,.6),m2,0,.22,0));g.add(mesh(new THREE.BoxGeometry(.4,.12,.46),M('#4E8A44'),0,.36,0));g.add(mesh(new THREE.BoxGeometry(.56,.04,.64),M('#C9B26A'),0,.13,0,0));
      var th=new THREE.Group();th.position.set(0,.22,.36);g.add(th);th.add(mesh(new THREE.BoxGeometry(.2,.17,.22),m1,0,0,.06));[-.06,.06].forEach(function(x){th.add(mesh(new THREE.BoxGeometry(.04,.05,.02),eye,x,.03,.175,0))});
      g.add(mesh(new THREE.BoxGeometry(.06,.06,.12),m1,0,.2,-.36,0));leg(-.2,.2,.12);leg(.2,.2,.12);leg(-.2,-.2,.12);leg(.2,-.2,.12)}
    else if(n===19){var rb=mesh(new THREE.CylinderGeometry(.34,.36,.16,20),m1,0,.12,0);g.add(rb);g.add(mesh(new THREE.CylinderGeometry(.24,.24,.04,18),M('#5A6270'),0,.215,0,0));
      g.add(mesh(new THREE.BoxGeometry(.1,.06,.06),M('#9FE3FF',{emissive:'#2F7FD0',emissiveIntensity:.9}),0,.25,.12,0));[-.08,.08].forEach(function(x){g.add(mesh(new THREE.BoxGeometry(.06,.05,.02),M('#2F7FD0',{emissive:'#2F7FD0',emissiveIntensity:.8}),x,.15,.36,0))});
      g.add(mesh(new THREE.BoxGeometry(.44,.08,.06),M('#2D3340'),0,.1,.33,0));P.spin=[];[-1,1].forEach(function(sd){var br=new THREE.Group();br.position.set(sd*.26,.04,.26);[0,1,2].forEach(function(q){var bb=mesh(new THREE.BoxGeometry(.2,.015,.03),M('#2F7FD0'),0,0,0,0);bb.rotation.y=q*Math.PI/3;br.add(bb)});g.add(br);P.spin.push(br)})}
    else if(n===26){/* 상어: 하늘을 헤엄쳐요 */var dk=M('#4A6580'),wh=M('#FFFFFF');g.add(mesh(new THREE.BoxGeometry(.44,.4,.92),m1,0,0,0));g.add(mesh(new THREE.BoxGeometry(.38,.14,.82),m2,0,-.16,.04,0));
      g.add(mesh(new THREE.BoxGeometry(.38,.32,.26),m1,0,-.01,.56));g.add(mesh(new THREE.BoxGeometry(.3,.22,.16),m1,0,.02,.74));g.add(mesh(new THREE.BoxGeometry(.3,.05,.12),M('#7A2A33'),0,-.11,.72,0));
      for(var tq=0;tq<4;tq++)g.add(mesh(new THREE.BoxGeometry(.035,.04,.02),wh,-.1+tq*.067,-.085,.79,0));[-.17,.17].forEach(function(x){g.add(mesh(new THREE.BoxGeometry(.03,.07,.07),M('#151A20'),x*1.12,.06,.62,0))});
      var df=mesh(new THREE.BoxGeometry(.06,.36,.3),dk,0,.32,0);df.rotation.x=-.45;g.add(df);var tf=new THREE.Group();tf.position.set(0,.02,-.48);g.add(tf);tf.add(mesh(new THREE.BoxGeometry(.24,.2,.32),m1,0,0,-.12));var tu=mesh(new THREE.BoxGeometry(.06,.42,.16),dk,0,.18,-.32);tu.rotation.x=-.6;tf.add(tu);var tdn=mesh(new THREE.BoxGeometry(.06,.26,.14),dk,0,-.12,-.3);tdn.rotation.x=.6;tf.add(tdn);P.tail=tf;
      [-1,1].forEach(function(sd){var w=new THREE.Group();w.position.set(sd*.22,-.12,.18);var fn=mesh(new THREE.BoxGeometry(.34,.04,.2),dk,sd*.15,0,0,0);fn.rotation.z=sd*-.3;w.add(fn);g.add(w);P.wings.push(w)});anchor(g,0,.2,.3)}
    else if(n===23){g.add(mesh(new THREE.BoxGeometry(.5,.42,.95),m1,0,0,0));g.add(mesh(new THREE.BoxGeometry(.42,.14,.8),m2,0,-.18,.04,0));g.add(mesh(new THREE.BoxGeometry(.42,.34,.2),m1,0,-.02,.55));
      [-.2,.2].forEach(function(x){g.add(mesh(new THREE.BoxGeometry(.03,.07,.07),M('#FFFFFF',{emissive:'#FFFFFF',emissiveIntensity:.6}),x*1.3,.04,.42,0))});
      var tf=new THREE.Group();tf.position.set(0,.04,-.5);g.add(tf);tf.add(mesh(new THREE.BoxGeometry(.24,.2,.34),m1,0,0,-.12));tf.add(mesh(new THREE.BoxGeometry(.7,.05,.22),m2,0,.04,-.36,0));P.tail=tf;
      var st2=M('#FFF6B0',{emissive:'#FFE680',emissiveIntensity:.9});[[.12,.21,.2],[-.15,.21,-.1],[.05,.21,-.3],[-.05,.21,.32]].forEach(function(q){g.add(mesh(new THREE.BoxGeometry(.05,.02,.05),st2,q[0],q[1],q[2],0))});
      [-1,1].forEach(function(sd){var w=new THREE.Group();w.position.set(sd*.25,-.1,.2);w.add(mesh(new THREE.BoxGeometry(.32,.04,.18),m2,sd*.16,0,0,0));g.add(w);P.wings.push(w)});anchor(g,0,.24,.22)}
    else{g.add(mesh(new THREE.BoxGeometry(.36,.34,.8),m1,0,0,0));g.add(mesh(new THREE.BoxGeometry(.26,.2,.6),M('#F6E7A8'),0,-.1,0,0));
      var nk=mesh(new THREE.BoxGeometry(.2,.4,.2),m1,0,.24,.42);nk.rotation.x=.5;g.add(nk);var hd=new THREE.Group();hd.position.set(0,.48,.56);g.add(hd);
      hd.add(mesh(new THREE.BoxGeometry(.32,.26,.4),m1,0,0,0));hd.add(mesh(new THREE.BoxGeometry(.24,.12,.2),m1,0,-.06,.26,0));anchor(hd,0,-.05,.4);[-.09,.09].forEach(function(x){hd.add(mesh(new THREE.BoxGeometry(.05,.06,.02),M('#FFD24A'),x,.06,.2,0));var hn=mesh(new THREE.ConeGeometry(.04,.22,4),M('#F6E7A8'),x,.2,-.08,0);hn.rotation.x=-.5;hd.add(hn)});
      for(var k=0;k<4;k++){var tl=mesh(new THREE.BoxGeometry(.24-k*.05,.2-k*.04,.24),m1,0,-.02+k*.03,-.5-k*.22,0);g.add(tl)}g.add(mesh(new THREE.ConeGeometry(.08,.16,4),m2,0,.1,-1.42,0));
      for(var q=0;q<3;q++)g.add(mesh(new THREE.ConeGeometry(.05,.12,4),m2,0,.22,.2-q*.25,0));
      [-1,1].forEach(function(sd){var w=new THREE.Group();w.position.set(sd*.18,.12,.05);w.add(mesh(new THREE.BoxGeometry(.7,.04,.5),m2,sd*.36,0,0,0));w.add(mesh(new THREE.BoxGeometry(.06,.06,.5),m1,sd*.36,.03,.22,0));g.add(w);P.wings.push(w)});
      leg(-.12,.26,.18);leg(.12,.26,.18);leg(-.12,-.26,.18);leg(.12,-.26,.18)}
    if(SSSP[n]){var au=new THREE.Group();au.position.y=P.fly?-.3:.05;var rg=new THREE.Mesh(new THREE.TorusGeometry(.62,.035,6,28),new THREE.MeshBasicMaterial({color:'#FFD84A',transparent:true,opacity:.75,depthWrite:false}));rg.rotation.x=Math.PI/2;au.add(rg);
      var spM=new THREE.MeshBasicMaterial({color:'#FFFBE0'}),spG=new THREE.OctahedronGeometry(.07,0);for(var si2=0;si2<5;si2++){var sp2=new THREE.Mesh(spG,spM),an2=si2/5*Math.PI*2;sp2.position.set(Math.cos(an2)*.62,.15+(si2%2)*.3,Math.sin(an2)*.62);au.add(sp2)}g.add(au);P.aura=au}
    g.scale.setScalar(P.fly?.62:.55);scene.add(g);return P}
  function petAnim(P,dt2){if(P.aura){P.aura.rotation.y+=dt2*1.6;P.aura.children.forEach(function(c,i){if(i)c.rotation.y+=dt2*4})}if(P.spin)P.spin.forEach(function(b,i){b.rotation.y+=(i?-1:1)*dt2*14});if(P.tail)P.tail.rotation.x=Math.sin(clock*2.2)*.25}
  function setPet(a,n){n=+n||0;if(a.away)n=0;var ck=!!a.ck;if(a.pn===n&&a.pck===ck)return;a.pn=n;a.pck=ck;var op0=a.pet?a.pet.g.position.clone():null;if(a.pet){scene.remove(a.pet.g);a.pet=null}if(n>0){a.pet=petMesh(n);var ap=a.g.position;if(op0)a.pet.g.position.copy(op0);else a.pet.g.position.set(ap.x-.6,a.pet.fly?1:0,ap.z-.6);if(ck)ghost(a.pet.g,a.ckM,.075)}}
  function petFollow(dt2){Object.keys(A).forEach(function(k){var a=A[k],P2=a.pet;if(!P2)return;var g=a.g,ry=g.rotation.y,tx=g.position.x-Math.sin(ry)*.75+Math.cos(ry)*.35,tz=g.position.z-Math.cos(ry)*.75-Math.sin(ry)*.35;
      var dx=tx-P2.g.position.x,dz=tz-P2.g.position.z,d=Math.hypot(dx,dz),f=Math.min(1,dt2*(a.riding?7:4));P2.g.position.x+=dx*f;P2.g.position.z+=dz*f;
      if(d>.05)P2.g.rotation.y=Math.atan2(dx,dz);var mv=d>.08;P2.ph=(P2.ph||0)+dt2*(mv?12:3);
      petAnim(P2,dt2);if(P2.fly){P2.g.position.y=1.05+Math.sin(clock*2+P2.n)*.12;P2.wings.forEach(function(w,i){w.rotation.z=(i?-1:1)*Math.sin(P2.ph*1.4)*.7})}
      else{P2.g.position.y=mv?Math.abs(Math.sin(P2.ph))*.04:0;P2.legs.forEach(function(l,i){l.rotation.x=mv?Math.sin(P2.ph+(i%2)*Math.PI)*.6:0});P2.wings.forEach(function(w,i){w.rotation.z=(i?-1:1)*Math.max(0,Math.sin(P2.ph))*.3})}
      P2.g.visible=(g.visible||view==='fp')&&!(a.riding&&PV(a.vk))});Object.keys(A).forEach(function(k){var a=A[k];if(a.riding&&PV(a.vk)&&a.veh&&a.veh.userData.P)petAnim(a.veh.userData.P,dt2)})}
  function sync(list){var seen={};list.forEach(function(p){var a=A[p.id]||avatar(p.id);seen[p.id]=1;a.look=p.look;a.away=!!p.away;
      if(a.built!==p.look+(a.away?'a':''))build(a);setVeh(a,p.veh);if(!a.vk&&a.riding)ride(a,false);setPet(a,o.parse(p.look).p);
      var t=P(p.x,p.y);if(!a.placed){a.g.position.copy(t);a.placed=1;a.g.rotation.y=Math.atan2(pc.x-t.x,pc.z-t.z)}a.t.copy(t);
      var nmE=a.lb.querySelector('.nm');if(nmE.textContent!==p.name){nmE.textContent=p.name;a.lw=0}var tt=a.lb.querySelector('.tt');if(tt.textContent!==(p.title||'')){tt.textContent=p.title||'';a.lw=0}tt.hidden=!p.title;
      a.lb.classList.toggle('me',!!p.me);a.lb.classList.toggle('away',!!p.away);a.lb.classList.toggle('ck',!!a.ck);var ss=!!SSSP[o.parse(p.look).p]&&!p.away;if(a.lb.classList.contains('sss')!==ss){a.lb.classList.toggle('sss',ss);a.lw=0}a.me=!!p.me});
    Object.keys(A).forEach(function(id){if(!seen[id]){scene.remove(A[id].g);if(A[id].pet)scene.remove(A[id].pet.g);A[id].lb.remove();delete A[id]}});wake()}
  function go(id,x,y,jump){var a=A[id];if(!a)return 0;if(FSH[id])fishOff(id);if(a.sitB!=null){a.sitB=null;a.g.position.y=0}a.t.copy(P(x,y));if(jump){a.g.position.x=a.t.x;a.g.position.z=a.t.z}var d=a.t.distanceTo(a.g.position);wake();return Math.round(d/(speed*spdOf(a,VSP[a.vk||0]||1))*1000)}
  function say(id,t){var a=A[id];if(!a)return;var o2=a.lb.querySelector('.say');if(o2)o2.remove();var b=document.createElement('div');b.className='say';b.textContent=t;a.lb.insertBefore(b,a.lb.firstChild);setTimeout(function(){b.remove()},6500);wake()}
  function emo(id,e){var a=A[id];if(!a)return;var b=document.createElement('div');b.className='emo';b.textContent=e;a.lb.appendChild(b);setTimeout(function(){b.remove()},1700);a.jump=1;wake()}
  // 입력
  var view=o.view==='top'||o.view==='fp'?o.view:'near',nZoom=.46,fpZ=1.7,fYaw=0,fLast=-9,fLook=new THREE.Vector3();var ZK='db-zoom3';try{var zs=JSON.parse(localStorage.getItem(ZK)||'null');if(zs){if(zs.n>=.24&&zs.n<=1)nZoom=zs.n;if(zs.f>=1&&zs.f<=3.2)fpZ=zs.f}}catch(e){}
  var zsT=0;function zSave(){clearTimeout(zsT);zsT=setTimeout(function(){try{localStorage.setItem(ZK,JSON.stringify({n:+nZoom.toFixed(3),f:+fpZ.toFixed(3)}))}catch(e){}},400)}
  function zGet(){return view==='near'?nZoom:view==='fp'?fpZ:zoom}
  function zSet(v){if(view==='near')nZoom=Math.max(.24,Math.min(1,v));else if(view==='fp')fpZ=Math.max(1,Math.min(3.2,v));else zoom=Math.max(.55,Math.min(2.2,v));zSave();wake()}
  var ray=new THREE.Raycaster(),v2=new THREE.Vector2(),down=null,ptrs={},pinch=null,yaw=0,zoom=1,base=dir.clone(),baseN=new THREE.Vector3(.18,.92,1).normalize();window.__b3=base;fit();
  canvas.addEventListener('pointerdown',function(e){ptrs[e.pointerId]={x:e.clientX,y:e.clientY};var ks=Object.keys(ptrs);
    if(ks.length===2){var a=ptrs[ks[0]],b=ptrs[ks[1]];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),z:zGet()};down=null}else{down={x:e.clientX,y:e.clientY,yaw:yaw,mv:0}}});
  canvas.addEventListener('pointermove',function(e){var pv=ptrs[e.pointerId];if(!pv)return;var dx=e.clientX-pv.x,dy=e.clientY-pv.y;ptrs[e.pointerId]={x:e.clientX,y:e.clientY};var ks=Object.keys(ptrs);
    if(ks.length===2&&pinch){var a=ptrs[ks[0]],b=ptrs[ks[1]];var zz=pinch.z*pinch.d/Math.max(1,Math.hypot(a.x-b.x,a.y-b.y));zSet(zz);return}
    if(down){down.mv+=Math.abs(dx)+Math.abs(dy);if(down.mv>12){if(view==='fp'){fYaw+=dx*.007;fLast=clock}else yaw+=dx*.008;wake()}}});
  function upP(e){delete ptrs[e.pointerId];if(Object.keys(ptrs).length<2)pinch=null}
  canvas.addEventListener('pointercancel',function(e){upP(e);down=null});
  canvas.addEventListener('wheel',function(e){e.preventDefault();var f=e.deltaY>0?1.08:.93;zSet(zGet()*f)},{passive:false});
  canvas.addEventListener('pointerup',function(e){upP(e);if(!down||down.mv>12){down=null;return}down=null;var r=canvas.getBoundingClientRect();
    v2.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(v2,cam);
    var av=[];Object.keys(A).forEach(function(k){if(!A[k].me)av=av.concat(A[k].hitM)});var h=ray.intersectObjects(av,false);if(h.length){o.onPerson(h[0].object.userData.who);return}
    h=ray.intersectObjects(hit,false).filter(function(q){var u=q.object.userData;return u.lamp==null&&!u.lampX});if(!h.length)return;var ob=h[0].object;
    if(ob.userData.boat!=null){o.onBoat&&o.onBoat(ob.userData.boat);return}
    if(ob.userData.region){o.onRegion&&o.onRegion(ob.userData.region);return}
    if(ob.userData.camellia){o.onCamellia&&o.onCamellia();return}
    if(ob.userData.bench!=null){o.onBench&&o.onBench(ob.userData.bench);return}
    if(ob.userData.zone){o.onZone(ob.userData.zone);return}
    if(ob.userData.office!=null){o.onOffice&&o.onOffice(ob.userData.office);return}
    var q=toPct(h[0].point);if(Math.hypot(h[0].point.x-pc.x,h[0].point.z-pc.z)<1.7){var ang=Math.atan2(h[0].point.z-pc.z,h[0].point.x-pc.x);q=toPct({x:pc.x+Math.cos(ang)*1.9,z:pc.z+Math.sin(ang)*1.9})}
    mark.position.set(h[0].point.x,.09,h[0].point.z);markT=1;o.onGround(q.x,q.y)});
  lab.addEventListener('click',function(e){var n=e.target.closest('.nm');if(n)o.onPerson(n.getAttribute('data-who'))});
  // 그리기
  var FZM=1,raf=0,last=0,vis=true,awake=3,fr=0,ft0=0,slowChecked=false,tmp=new THREE.Vector3(),clock=0;
  function setView(v){view=v==='top'||v==='fp'?v:'near';cloudG.visible=v==='fp';if(view==='top')zoom=1;var fp=view==='fp';cam.fov=fp?70:30;cam.near=fp?.1:1;cam.far=fp?90:320*SF;cam.updateProjectionMatrix();scene.fog.near=fp?22:120*SF;scene.fog.far=fp?70:240*SF;regG.visible=!fp;for(var k in A)if(A[k].me){A[k].g.visible=true;if(fp)fYaw=A[k].g.rotation.y}wake()}
  function wake(){awake=Math.max(awake,1.5);if(!raf&&vis&&!document.hidden)raf=requestAnimationFrame(loop)}
  function loop(now){raf=0;if(!vis||document.hidden)return;var dt=Math.min(.05,(now-(last||now))/1000);
    if(last&&now-last<(AMB?55:30)){raf=requestAnimationFrame(loop);return}last=now;clock+=dt;
    var any=false,meA=null,meMoving=false;
    ckTick();Object.keys(A).forEach(function(k){var a=A[k],g=a.g;if(a.me)meA=a;tmp.copy(a.t).sub(g.position);tmp.y=0;var d=tmp.length();
      if(d>.05){any=true;if(a.me)meMoving=true;if(!a.riding&&a.vk)ride(a,true);var st=Math.min(d,speed*spdOf(a,a.riding?VSP[a.vk]:1)*dt);tmp.normalize();g.position.addScaledVector(tmp,st);var ry=Math.atan2(tmp.x,tmp.z),cur=g.rotation.y,df=((ry-cur+Math.PI*3)%(Math.PI*2))-Math.PI;g.rotation.y=cur+df*Math.min(1,dt*12);
        a.ph+=dt*11;if(a.riding&&a.vk===13){suitFly(a,dt,1);return}if(a.riding&&a.vk===14){slFly(a,dt);return}if(a.riding&&PV(a.vk)){var ud=a.veh.userData,ty=ud.lift*.52+(VFLY[a.vk]?Math.sin(clock*2)*.08:Math.abs(Math.sin(a.ph*.6))*.03);a.ph+=dt*4;g.position.y+=(ty-g.position.y)*Math.min(1,dt*(VFLY[a.vk]?2.5:8));a.legs[0].rotation.x=a.legs[1].rotation.x=-1.4;a.arms[0].rotation.x=a.arms[1].rotation.x=-.5;ud.P.legs.forEach(function(l,i){l.rotation.x=Math.sin(a.ph*.8+(i%2)*Math.PI)*.7});ud.P.wings.forEach(function(w,i){w.rotation.z=(i?-1:1)*Math.sin(a.ph*1.1)*.8});return}
        if(a.riding&&a.vk>=2){a.ph+=dt*4;g.position.y=Math.abs(Math.sin(a.ph*.5))*.012;return}var s=Math.sin(a.ph)*.7;a.legs[0].rotation.x=s;a.legs[1].rotation.x=-s;a.arms[0].rotation.x=-s*.8;a.arms[1].rotation.x=s*.8;g.position.y=Math.abs(Math.sin(a.ph))*.03}
      else{if(a.sitB!=null&&!a.riding){var bg=BENCH[a.sitB];g.position.set(bg.position.x,.15,bg.position.z);g.rotation.y=bg.rotation.y;a.legs[0].rotation.x=a.legs[1].rotation.x=-1.5;a.arms[0].rotation.x=a.arms[1].rotation.x=-.3;a.t.set(bg.position.x,0,bg.position.z);return}
        if(a.vk&&!a.riding)ride(a,true);if(a.riding&&a.vk===13){suitFly(a,dt,0);any=true;return}if(a.riding&&a.vk===14){slFly(a,dt);any=true;return}if(a.riding){if(PV(a.vk)){var ud2=a.veh.userData,ty2=ud2.lift*.52+(VFLY[a.vk]?Math.sin(clock*1.5)*.1:0);g.position.y+=(ty2-g.position.y)*Math.min(1,dt*3);a.legs[0].rotation.x=a.legs[1].rotation.x=-1.4;a.arms[0].rotation.x*=.8;a.arms[1].rotation.x*=.8;ud2.P.wings.forEach(function(w,i){w.rotation.z=(i?-1:1)*Math.sin(clock*3)*.5});ud2.P.legs.forEach(function(l){l.rotation.x*=.8});any=true}else{a.legs[0].rotation.x*=.8;a.legs[1].rotation.x*=.8;g.position.y=0}return}a.legs[0].rotation.x*=.8;a.legs[1].rotation.x*=.8;a.arms[0].rotation.x*=.8;a.arms[1].rotation.x*=.8;g.position.y=Math.sin(clock*2+a.ph)*.015}
      if(a.jump){a.jump+=dt*4;g.position.y+=Math.sin(Math.min(Math.PI,a.jump-1)*1)*.18;if(a.jump>1+Math.PI/1){a.jump=0}any=true}
      if(a.spark){a.spark.rotation.y+=dt*3;a.spark.position.y=2.45+Math.sin(clock*3)*.06}});
    var wtk=weatherTick(dt);AMB=wtk&&!any&&awake<=0;if(wtk)any=true;if(evTick(dt))any=true;if(fxTick(dt))any=true;if(camTick(dt))any=true;if(ringTick(dt))any=true;if(sunTick(dt))any=true;if(snowTick(dt))any=true;if(trailTick(dt))any=true;petFollow(dt);if(Object.keys(A).some(function(k){return A[k].pet}))any=true;
    spout.scale.setScalar(1+Math.sin(clock*4)*.08);if(streamM)streamM.emissiveIntensity=.18+Math.sin(clock*2.4)*.06;if(boatTick())wake();fishTick();if(fshTick(dt))any=true;petTick(dt);if(pondW){pondW.material.emissiveIntensity=.2+Math.sin(clock*1.7)*.05;var fp=(clock%7)/1.1;if(fp<1){fishJ.position.y=.2+Math.sin(fp*Math.PI)*.9;fishJ.rotation.z=(fp-.5)*2.4}else fishJ.position.y=-1}water.material.emissiveIntensity=.16+Math.sin(clock*2)*.04;FALL.offset.y=-(clock*.9%1);if(MKGL)MKGL.opacity=.62+Math.sin(clock*2.4)*.22;RIP.offset.set(Math.sin(clock*.3)*.05,clock*.02%1);
    if(markT>0){markT-=dt*1.6;mark.material.opacity=Math.max(0,markT)*.8;mark.scale.setScalar(1+(1-markT)*.8);any=true}
    var fzT=meA&&meA.fish&&view==='near'?.58:1;FZM+=(fzT-FZM)*Math.min(1,dt*2.2);if(Math.abs(fzT-FZM)>.01)any=true;var mF=meA&&FSH[meA.id];var tl=(view==='near'&&meA)?(mF&&mF.st!=='catch'&&mF.st!=='idle'&&mF.st!=='aim'?tmp.set(meA.g.position.x*.62+mF.bp.x*.38,0,meA.g.position.z*.62+mF.bp.z*.38):tmp.set(meA.g.position.x,0,meA.g.position.z)):(LBX?tmp.set(LBX.cx,0,LBX.cz+9):tmp.set(0,0,meA&&meA.g.position.z>H?6:0));look.lerp(tl,Math.min(1,dt*(view==='near'?3:2)));
    if(view==='fp'&&meA){var mp=meA.g.position;meA.g.visible=true;if(meMoving&&clock-fLast>1.2){var dfy=((meA.g.rotation.y-fYaw+Math.PI*3)%(Math.PI*2))-Math.PI;fYaw+=dfy*Math.min(1,dt*3);any=true}
      var bk=meA.riding&&PV(meA.vk)?4.6:meA.riding&&meA.vk>=2?3.6:2.7;var bf=bk/.81*fpZ;cam.position.set(mp.x-Math.sin(fYaw)*bf,1.35+mp.y+(bk-2.7)*.45+(fpZ-1)*1.25,mp.z-Math.cos(fYaw)*bf);fLook.set(mp.x+Math.sin(fYaw)*7,.9+mp.y*.7-(fpZ-1)*1.1,mp.z+Math.cos(fYaw)*7);cam.lookAt(fLook)}
    else{dir.copy(view==='near'?baseN:base).applyAxisAngle(UP,yaw);cam.position.copy(look).addScaledVector(dir,view==='near'?dist0*nZoom/SF*FZM:dist*zoom);cam.lookAt(look)}
    if(view==='fp'&&meA)shFit(meA.g.position.x+Math.sin(fYaw)*(10-(fpZ-1)*3),meA.g.position.z+Math.cos(fYaw)*(10-(fpZ-1)*3),17+(fpZ-1)*3);else if(view==='top')LBX?shFit(LBX.cx,LBX.cz+2,Math.max(LBX.hw,LBX.hh)+3):shFit(0,4,H+7);else{var cdd=cam.position.distanceTo(look);shFit(look.x,look.z,Math.min(H+4,Math.max(10,cdd*.45)));scene.fog.near=cdd*1.3;scene.fog.far=cdd*3.4}
    if(nightG.visible)nightG.position.copy(cam.position);
    if(LBX&&view==='top'){renderer.shadowMap.autoUpdate=false;shT-=dt;if(shT<=0){shT=.5;renderer.shadowMap.needsUpdate=true}}else renderer.shadowMap.autoUpdate=true;
    renderer.render(scene,cam);
    var rw=cw,rh=ch,LB=[];sgDraw(rw,rh);Object.keys(A).forEach(function(k){var a=A[k];tmp.copy(a.g.position);tmp.y+=1.45;tmp.project(cam);if(!a.lw){a.lw=Math.max(a.lb.querySelector('.nm').offsetWidth,a.lb.querySelector('.tt').offsetWidth)||60;a.lh=(a.lb.querySelector('.nm').offsetHeight+a.lb.querySelector('.tt').offsetHeight)||30}var hid=tmp.z>1||(view==='fp'&&a.me);a.lb.style.visibility=hid?'hidden':'';if(hid)return;LB.push({a:a,x:(tmp.x+1)/2*rw,y:(1-tmp.y)/2*rh,z:tmp.z})});
    LB.sort(function(p,q){return (q.a.me?1:0)-(p.a.me?1:0)||p.z-q.z});var placed=[];
    LB.forEach(function(L){var w=L.a.lw+6,h=L.a.lh,y=L.y;for(var t=0;t<4;t++){var hitb=placed.some(function(b){return Math.abs(b.x-L.x)<(b.w+w)/2&&y>b.y-b.h&&y-h<b.y});if(!hitb)break;y-=h*.55}
      placed.push({x:L.x,y:y,w:w,h:h});L.a.lb.style.transform='translate('+L.x.toFixed(1)+'px,'+y.toFixed(1)+'px) translate(-50%,-100%)';L.a.lb.style.zIndex=L.a.me?999:Math.round((1-L.z)*900)});
    if(!slowChecked){fr++;if(fr===20)ft0=now;if(fr===80){slowChecked=true;var avg=(now-ft0)/60;if(avg>110&&o.onSlow){o.onSlow();return}
        // 느린 폰: 2D로 넘기기 전에 먼저 가볍게(해상도·그림자·풀 다발 줄임) 하고 다시 재 봄
        if(avg>42&&!degraded){degraded=true;renderer.setPixelRatio(1);renderer.setSize(cw,ch,false);sm=512;sun.shadow.mapSize.set(512,512);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}shR=-1;if(TUFT)TUFT.visible=false;fr=0;slowChecked=false}}}
    awake-=dt;if(any)awake=Math.max(awake,.6);
    raf=requestAnimationFrame(loop);if(awake<=0&&!any){cancelAnimationFrame(raf);raf=0;slowIdle()}}
  var idleT=0;function slowIdle(){clearTimeout(idleT);idleT=setTimeout(function(){awake=.4;wake()},140)}
  var io=window.IntersectionObserver?new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)wake()}):null;if(io)io.observe(el);
  function onVis(){if(!document.hidden)wake()}document.addEventListener('visibilitychange',onVis);
  var ro=window.ResizeObserver?new ResizeObserver(function(){var w=el.clientWidth,h=el.clientHeight;if(!w||!h||(w===cw&&h===ch))return;cw=w;ch=h;renderer.setSize(cw,ch,false);fit();wake()}):null;if(ro)ro.observe(el);
  wake();
  [['cat',-7.5,5.5],['dog',6.5,7],['hen',-3,-15.5],['hen',-2.2,-16.2],['bun',-6,15],['cat2',9,-9],['dog',-15,1.5]].forEach(function(q){pet(q[0],q[1],q[2])});
  // 밤낮·날씨
  var ENV={night:0,rain:0,snow:0},skyC=document.createElement('canvas');skyC.width=4;skyC.height=256;var skyT=new THREE.CanvasTexture(skyC);skyT.colorSpace=THREE.SRGBColorSpace;
  function mixC(a,b,t){var A2=new THREE.Color(a),B2=new THREE.Color(b);return '#'+A2.lerp(B2,t).getHexString()}
  lightNight();
  function lamp(){}
  function lightNight(){if(typeof ENV==='undefined'||!ENV)return;var n=ENV.night,dk=n>.25,c=new THREE.Color();
    LAMPS.forEach(function(L,i){var lit=L.on&&dk;if(L.bm){L.bm.emissiveIntensity=L.on?(dk?2.2:.8):0;L.bm.color.set(L.on?'#FFF1C2':'#8C8F96');L.pl.intensity=lit?2.4*n:0;L.gl.material.opacity=lit?.6*n:0;L.gl.visible=lit}
      else if(L.x<LXC){lxBulb.setColorAt(L.x,c.set(L.on?(dk?'#FFF3C4':'#FFF1C2'):'#868A92'));lxPool.setColorAt(L.x,c.setScalar(lit?1:0))}
      hlC[i*3]=lit?1:0;hlC[i*3+1]=lit?.84:0;hlC[i*3+2]=lit?.55:0});
    if(lxBulb.instanceColor)lxBulb.instanceColor.needsUpdate=true;if(lxPool.instanceColor)lxPool.instanceColor.needsUpdate=true;hlG.attributes.color.needsUpdate=true;
    lxPool.material.opacity=dk?.55*n:0;lxPool.visible=dk;halo.material.opacity=dk?.85*n:0;halo.visible=dk;
    Object.keys(WINM).forEach(function(k){winNight(WINM[k])});
    ofBM.color.set(dk?mixC('#EDE6D3','#FFE7A6',n):'#EDE6D3');ofPM.opacity=dk?.5*n:0;ofHM.opacity=dk?.8*n:0;if(ofL){ofL.p.visible=ofL.h.visible=dk}}
  function envApply(){var n=ENV.night,w=ENV.rain||ENV.snow?1:0,x=skyC.getContext('2d'),g=x.createLinearGradient(0,0,0,256);
    var top=mixC(w?'#A9B7C6':'#78AEE6','#0E1A3A',n),mid=mixC(w?'#C9D2DC':'#B7D7F4','#23335E',n),hz=mixC(w?'#DCE1E8':'#E9EEF2','#3A3C68',n),bot=mixC(w?'#E2E6EC':'#FBE8D6','#4A3E6E',n);var dw=ENV.dawn||0;if(dw>0){mid=mixC(mid,'#F7A27A',dw*.45);hz=mixC(hz,'#FF9B5C',dw*.8);bot=mixC(bot,'#FFC27A',dw*.85)}
    g.addColorStop(0,top);g.addColorStop(.5,mid);g.addColorStop(.82,hz);g.addColorStop(1,bot);x.fillStyle=g;x.fillRect(0,0,4,256);skyT.needsUpdate=true;scene.background=skyT;
    scene.fog.color.set(mixC(w?'#D5DBE3':'#EFE8DF','#1E2748',n));cloudG.children.forEach(function(c){c.material.color.set(mixC(w?'#E4E8EE':'#FFFFFF','#2E3860',n));c.material.opacity=.85-n*.35});
    hemi.intensity=(1.4-n*.6)*(w?.85:1);hemi.color.set(mixC('#EAF2FF','#A9BEF0',n));hemi.groundColor.set(mixC('#B6A07C','#5E5A78',n));sun.intensity=(1.75-n*1.2)*(w?.5:1);sun.color.set(mixC('#FFE5C0','#B8CBFF',n));
    nightG.visible=n>.3&&!w;nightG.children.forEach(function(c){c.material.opacity=Math.min(1,(n-.3)/.4)*(c.isPoints?.85:1)});
    lightNight();
    rainP.visible=!!ENV.rain;snowP.visible=!!ENV.snow||SEASON==='w';snowG.setDrawRange(0,ENV.snow?SN:Math.min(SN,LITE?120:220));wake()}
  var RN=o.lite?350:700,rainG=new THREE.BufferGeometry(),rainA=new Float32Array(RN*6);for(var ri=0;ri<RN;ri++){var rx=(Math.random()-.5)*40,ry=Math.random()*16,rz=(Math.random()-.5)*40;rainA.set([rx,ry,rz,rx+.05,ry-.55,rz],ri*6)}
  rainG.setAttribute('position',new THREE.BufferAttribute(rainA,3));var rainP=new THREE.LineSegments(rainG,new THREE.LineBasicMaterial({color:'#B8D4F0',transparent:true,opacity:.55}));rainP.visible=false;rainP.frustumCulled=false;scene.add(rainP);
  var SN=o.lite?300:600,snowG=new THREE.BufferGeometry(),snowA=new Float32Array(SN*3);for(var si=0;si<SN;si++)snowA.set([(Math.random()-.5)*40,Math.random()*16,(Math.random()-.5)*40],si*3);
  snowG.setAttribute('position',new THREE.BufferAttribute(snowA,3));var sc2=document.createElement('canvas');sc2.width=sc2.height=32;var sx=sc2.getContext('2d'),sg=sx.createRadialGradient(16,16,0,16,16,16);sg.addColorStop(0,'rgba(255,255,255,1)');sg.addColorStop(1,'rgba(255,255,255,0)');sx.fillStyle=sg;sx.fillRect(0,0,32,32);
  var snowP=new THREE.Points(snowG,new THREE.PointsMaterial({size:.28,map:new THREE.CanvasTexture(sc2),transparent:true,depthWrite:false}));snowP.visible=false;snowP.frustumCulled=false;scene.add(snowP);
  function weatherTick(dt2){var cx=look.x,cz=look.z,i,p2;if(rainP.visible){p2=rainA;for(i=0;i<RN;i++){var b=i*6;p2[b+1]-=dt2*22;p2[b+4]-=dt2*22;if(p2[b+1]<0){var nx=cx+(Math.random()-.5)*40,nz=cz+(Math.random()-.5)*40,ny=14+Math.random()*3;p2[b]=nx;p2[b+1]=ny;p2[b+2]=nz;p2[b+3]=nx+.05;p2[b+4]=ny-.55;p2[b+5]=nz}}rainG.attributes.position.needsUpdate=true}
    if(snowP.visible){p2=snowA;for(i=0;i<SN;i++){var c=i*3;p2[c+1]-=dt2*1.6;p2[c]+=Math.sin(clock*.8+i)*dt2*.4;if(p2[c+1]<0){p2[c]=cx+(Math.random()-.5)*40;p2[c+1]=14+Math.random()*3;p2[c+2]=cz+(Math.random()-.5)*40}}snowG.attributes.position.needsUpdate=true}
    return rainP.visible||snowP.visible}
  function setEnv(e){ENV.night=Math.max(0,Math.min(1,+e.night||0));ENV.rain=!!e.rain;ENV.snow=!!e.snow;envApply()}
  // 청소도구 쓰기 효과
  var FX=[],fxG=new THREE.SphereGeometry(.11,6,4);
  // 동백 반지 자랑: 반지 낀 손을 머리 위로 치켜들고 반지가 커지며 반짝, 꽃잎·금빛 가루가 손에서 흩날림
  var RGP=null;function ringShow(a){a.rgT=2.4;a.rgK=0;snPop(a,'💍 동백 반지!','rgp');wake()}
  function ringTick(dt){var any=false;Object.keys(A).forEach(function(k){var a=A[k];if(!(a.rgT>0))return;any=true;a.rgT-=dt;var T=2.4-a.rgT,up=Math.min(1,T/.28)*(a.rgT<.3?Math.max(0,a.rgT/.3):1),arm=a.arms[1];
      var sd=arm.position.x<0?-1:1;arm.rotation.x=-.35*up;arm.rotation.z=sd*(2.6+Math.sin(T*9)*.1)*up;if(a.arms[0])a.arms[0].rotation.x=.25*up;
      if(a.itemG){var sc=1+.9*up+Math.sin(T*10)*.08*up;a.itemG.scale.setScalar(1.5*sc);a.itemG.rotation.y=T*3*up}
      a.rgK-=dt;if(a.rgK<=0&&a.rgT>.35){a.rgK=.07;var hp=new THREE.Vector3();(a.itemG||arm).getWorldPosition(hp);
        for(var n=0;n<3;n++){var pk=Math.random()<.6,m2=new THREE.Mesh(fxG,new THREE.MeshBasicMaterial({color:pk?(Math.random()<.5?'#E9507F':'#FF9DBB'):'#FFE07A',transparent:true,opacity:.9}));m2.scale.setScalar(pk?.55:.32);m2.position.copy(hp);var an=Math.random()*6.28,sp=.9+Math.random()*1.2;
          m2.userData={v:new THREE.Vector3(Math.cos(an)*sp,1.2+Math.random()*1.4,Math.sin(an)*sp),life:1+Math.random()*.5,g:-1.6,del:0};scene.add(m2);FX.push(m2)}}
      if(a.rgT<=0){a.rgT=0;arm.rotation.z=0;if(a.itemG){a.itemG.scale.setScalar(1.5);a.itemG.rotation.y=0}}});return any}
  function fx(id){var a=A[id];if(!a)return;if(o.parse(a.look).i===14){ringShow(a);return}var L=o.parse(a.look),it=L.i,g=a.g,ry=g.rotation.y,fwd=new THREE.Vector3(Math.sin(ry),0,Math.cos(ry)),base=g.position.clone().addScaledVector(fwd,.35);base.y+=.45;
    var kind=it===12?'jet':it===11?'vac':it===10||it===1||it===13?'mop':it===4?'spray':'dust',n=kind==='jet'?46:kind==='spray'?22:18,col=kind==='jet'||kind==='spray'?'#7CC8FF':kind==='mop'?'#BFEAFF':kind==='vac'?'#C9C2B8':'#C8B49A';
    for(var k=0;k<n;k++){var m2=new THREE.Mesh(fxG,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.9}));var v;
      if(kind==='jet'){m2.position.copy(base);v=fwd.clone().multiplyScalar(9+Math.random()*3);v.y=1.2+Math.random()*1.2;v.x+=(Math.random()-.5)*1.2;v.z+=(Math.random()-.5)*1.2;m2.userData.del=k*.02}
      else if(kind==='vac'){var an=Math.random()*6.28,rr=1.2+Math.random();m2.position.set(base.x+fwd.x*1.2+Math.cos(an)*rr*.5,.1+Math.random()*.3,base.z+fwd.z*1.2+Math.sin(an)*rr*.5);v=base.clone().sub(m2.position).multiplyScalar(2.2);m2.userData.del=k*.03}
      else if(kind==='spray'){m2.position.copy(base);v=fwd.clone().multiplyScalar(4+Math.random()*2);v.y=.5+Math.random();v.x+=(Math.random()-.5)*2;v.z+=(Math.random()-.5)*2;m2.userData.del=k*.015}
      else{m2.position.set(base.x+fwd.x*.6+(Math.random()-.5)*.8,.08,base.z+fwd.z*.6+(Math.random()-.5)*.8);v=new THREE.Vector3((Math.random()-.5)*1.6,1+Math.random()*1.4,(Math.random()-.5)*1.6);m2.userData.del=k*.02;if(kind==='mop')m2.scale.setScalar(.7)}
      m2.visible=false;m2.userData.v=v;m2.userData.life=kind==='jet'?1.1:kind==='vac'?.5:.9;m2.userData.g=kind==='jet'||kind==='spray'?-9:kind==='vac'?0:-2.5;scene.add(m2);FX.push(m2)}
    a.arms[1].rotation.x=-1.2;a.fxT=1.2;wake()}
  // 눈싸움(snow.js가 부름): snowAim 조준 표시(떨어질 자리 동그라미+포물선 점) · snow 던지기(떨어질 자리로, 걸린 시간 ms를 돌려줌) · snowHit 맞은 횟수 표시(n개 눈 덩어리, ko면 눈사람)
  var SNW={},SBALL=[],SAIM=null,snG=new THREE.SphereGeometry(.13,10,8),snM=new THREE.MeshStandardMaterial({color:'#FFFFFF',roughness:.95,emissive:'#E3EEFF',emissiveIntensity:.3}),
    snCoal=new THREE.MeshStandardMaterial({color:'#20242C',roughness:.8}),snCar=new THREE.MeshStandardMaterial({color:'#F07A2B',roughness:.7}),snStk=new THREE.MeshStandardMaterial({color:'#6B4A2E',roughness:.9}),
    snS=new THREE.SphereGeometry(1,16,12),snGC=new THREE.CircleGeometry(.45,18),snC=new THREE.ConeGeometry(.05,.26,8),snB=new THREE.CylinderGeometry(.018,.022,.5,5);
  function snPop(a,t,c){var b=document.createElement('div');b.className='snp'+(c?' '+c:'');b.textContent=t;a.lb.appendChild(b);setTimeout(function(){b.remove()},1150)}
  function snMan(){var g=new THREE.Group(),add=function(r,y){var m=new THREE.Mesh(snS,snM);m.scale.setScalar(r);m.position.y=y;m.castShadow=true;g.add(m)};add(.5,.45);add(.37,1.05);add(.27,1.52);
    [[-.09,1.58],[.09,1.58]].forEach(function(q){var e=new THREE.Mesh(snS,snCoal);e.scale.setScalar(.035);e.position.set(q[0],q[1],.24);g.add(e)});[1.18,1.02,.86].forEach(function(y){var b=new THREE.Mesh(snS,snCoal);b.scale.setScalar(.035);b.position.set(0,y,.36);g.add(b)});
    var n=new THREE.Mesh(snC,snCar);n.rotation.x=Math.PI/2;n.position.set(0,1.52,.36);g.add(n);[-1,1].forEach(function(s){var k=new THREE.Mesh(snB,snStk);k.position.set(s*.5,1.12,0);k.rotation.z=s*-1.05;g.add(k)});return g}
  function snClear(id){var w=SNW[id],a=A[id];if(!w)return;if(a)w.cl.forEach(function(m){a.g.remove(m)});if(w.man)scene.remove(w.man);if(a){var k=a.lb.querySelector('.snm');if(k)k.remove()}delete SNW[id];wake()}
  function snowHit(id,op){op=op||{};if(op.clear){snClear(id);return 1}var a=A[id];if(!a)return 0;var w=SNW[id]=SNW[id]||{n:0,cl:[]};w.at=clock;var n=Math.max(0,Math.min(5,op.n!=null?+op.n:w.n+1));
    if(w.man&&!op.ko)return 1;
    while(w.cl.length<Math.min(10,n*2)&&!op.ko){var m=new THREE.Mesh(snG,snM),an=Math.random()*6.28,hi=Math.random()<.45;m.scale.setScalar(1.5+Math.random()*.9);m.position.set(Math.cos(an)*(hi?.42:.55),hi?2.35+Math.random()*.3:.9+Math.random()*.9,Math.sin(an)*(hi?.42:.55));a.g.add(m);w.cl.push(m)}
    w.n=n;snPop(a,op.ko?'⛄':'❄️ '+n+'/5');
    if(op.ko&&!w.man){w.cl.forEach(function(m){a.g.remove(m)});w.cl=[];w.man=snMan();w.man.position.copy(a.g.position);w.man.scale.setScalar(.01);scene.add(w.man);w.mt=0;w.long=!!op.hold;var p=document.createElement('div');p.className='snm';p.textContent='⛄ 눈사람';a.lb.appendChild(p)}wake();return 1}
  function snowAim(id,op){var a=A[id];if(!op||!a){if(SAIM){scene.remove(SAIM.g);SAIM=null;wake()}return 0}
    if(!SAIM){var g=new THREE.Group(),ring=new THREE.Mesh(new THREE.RingGeometry(.82,1,40),new THREE.MeshBasicMaterial({color:'#5AB0FF',transparent:true,opacity:.85,side:THREE.DoubleSide,depthWrite:false})),fill=new THREE.Mesh(new THREE.CircleGeometry(.82,40),new THREE.MeshBasicMaterial({color:'#BFE0FF',transparent:true,opacity:.28,side:THREE.DoubleSide,depthWrite:false}));
      ring.rotation.x=fill.rotation.x=-Math.PI/2;ring.position.y=.04;fill.position.y=.035;var tg=new THREE.Group();tg.add(ring);tg.add(fill);g.add(tg);var dots=[];for(var k=0;k<12;k++){var d=new THREE.Mesh(snG,new THREE.MeshBasicMaterial({color:'#FFFFFF',transparent:true,opacity:.9,depthWrite:false}));d.scale.setScalar(.42);g.add(d);dots.push(d)}scene.add(g);SAIM={g:g,tg:tg,dots:dots,ring:ring}}
    var e=P(+op.x,+op.y),r=op.r||1;SAIM.tg.position.set(e.x,0,e.z);SAIM.tg.scale.setScalar(r);SAIM.ring.material.color.set(op.hot?'#FF6B6B':'#5AB0FF');
    var o0=a.g.position.clone();o0.y+=.78;var d0=Math.hypot(e.x-o0.x,e.z-o0.z),h=.35+d0*.07;SAIM.dots.forEach(function(d,k){var p=(k+1)/13;d.position.lerpVectors(o0,e,p);d.position.y=o0.y*(1-p)+.05*p+h*4*p*(1-p)});
    var dx=e.x-a.g.position.x,dz=e.z-a.g.position.z;if(Math.hypot(dx,dz)>.2)a.g.rotation.y=Math.atan2(dx,dz);wake();return 1}
  function snow(id,op){var a=A[id];op=op||{};if(!a)return 0;var g=a.g,dest;
    if(op.x!=null&&isFinite(op.x)){dest=P(+op.x,+op.y);dest.y=.05}else{var r0=g.rotation.y;dest=g.position.clone().add(new THREE.Vector3(Math.sin(r0)*6,0,Math.cos(r0)*6));dest.y=.05}
    var dx=dest.x-g.position.x,dz=dest.z-g.position.z;if(Math.hypot(dx,dz)>.2)g.rotation.y=Math.atan2(dx,dz);a.snT=.42;
    var m=new THREE.Mesh(snG,snM);m.visible=false;m.castShadow=true;scene.add(m);var d=Math.hypot(dx,dz),dur=Math.min(1.15,.34+d*.05);SBALL.push({m:m,a:id,e:dest,t:-.2,dur:dur,h:.35+d*.07});wake();return Math.round((dur+.2)*1000)}
  function snowTick(dt){var any=!!SAIM;Object.keys(A).forEach(function(k){var a=A[k];if(a.snT>0){a.snT-=dt;var q=1-Math.max(0,a.snT)/.42,arm=a.arms[1];arm.rotation.x=q<.48?1.3*(q/.48):1.3-3.6*Math.min(1,(q-.48)/.2);if(a.snT<=0)arm.rotation.x=0;any=true}});
    if(SAIM)SAIM.ring.material.opacity=.6+Math.sin(clock*6)*.25;
    for(var i=SBALL.length-1;i>=0;i--){var b=SBALL[i];b.t+=dt;any=true;if(b.t<0)continue;var src=A[b.a];if(!b.o){if(!src){scene.remove(b.m);SBALL.splice(i,1);continue}var g=src.g;b.o=g.position.clone();b.o.y+=.78;b.o.add(new THREE.Vector3(Math.sin(g.rotation.y)*.22,0,Math.cos(g.rotation.y)*.22));b.m.visible=true}
      var p=Math.min(1,b.t/b.dur);b.m.position.lerpVectors(b.o,b.e,p);b.m.position.y+=b.h*4*p*(1-p);b.m.rotation.x+=dt*9;
      if(p>=1){var c=b.m.position.clone();scene.remove(b.m);SBALL.splice(i,1);var gr=new THREE.Mesh(snGC,new THREE.MeshBasicMaterial({color:'#FFFFFF',transparent:true,opacity:.9,depthWrite:false}));gr.rotation.x=-Math.PI/2;gr.position.set(c.x,.03,c.z);gr.userData={v:new THREE.Vector3(),del:0,life:1.6,g:0,gr:.4};scene.add(gr);FX.push(gr);
        for(var k2=0;k2<(o.lite?8:14);k2++){var s=new THREE.Mesh(brO,new THREE.MeshBasicMaterial({color:k2%3?'#FFFFFF':'#CFE6FF',transparent:true,opacity:.95,depthWrite:false}));s.position.copy(c);s.scale.setScalar(.55+Math.random()*.5);s.userData={v:new THREE.Vector3((Math.random()-.5)*3.4,.6+Math.random()*2,(Math.random()-.5)*3.4),del:0,life:.35+Math.random()*.25,g:-6};scene.add(s);FX.push(s)}}}
    Object.keys(SNW).forEach(function(id){var w=SNW[id],a=A[id];if(!a){snClear(id);return}if(w.man){w.mt+=dt;any=true;w.man.position.set(a.g.position.x,0,a.g.position.z);w.man.rotation.y=a.g.rotation.y;var sc=w.mt<.35?.01+(w.mt/.35)*1.06:w.mt<.5?1.07-(w.mt-.35)/.15*.07:(!w.long&&w.mt>4.3)?Math.max(.01,1-(w.mt-4.3)/.35):1;w.man.scale.setScalar(sc);if(!w.long&&w.mt>4.65)snClear(id);if(w.long&&w.mt>12)snClear(id)}else if(clock-w.at>30)snClear(id)});return any}
  var BRK={24:'fire',25:'ice',20:'water',21:'fire',22:'gold',23:'spout'},brG=new THREE.SphereGeometry(.14,7,5),brO=new THREE.OctahedronGeometry(.1,0);
  var bmG=new THREE.CylinderGeometry(1,1,1,10,1,true);
  function beam(a){var g=a.g,ry=g.rotation.y,dir=new THREE.Vector3(Math.sin(ry),0,Math.cos(ry)),org=g.position.clone();org.y+=.58;org.addScaledVector(dir,.32);var len=10,mid=org.clone().addScaledVector(dir,len/2+.2),q=new THREE.Quaternion().setFromUnitVectors(UP,dir);
    [[.09,'#5FEFFF',.55],[.035,'#FFFFFF',.5]].forEach(function(b){var m2=new THREE.Mesh(bmG,new THREE.MeshBasicMaterial({color:b[1],transparent:true,opacity:.9,depthWrite:false,blending:THREE.AdditiveBlending}));m2.scale.set(b[0],len,b[0]);m2.position.copy(mid);m2.quaternion.copy(q);m2.userData={v:new THREE.Vector3(),del:.08,life:b[2],g:0};m2.visible=false;scene.add(m2);FX.push(m2)});
    var mz=new THREE.Mesh(brG,new THREE.MeshBasicMaterial({color:'#BFFBFF',transparent:true,opacity:.9,depthWrite:false,blending:THREE.AdditiveBlending}));mz.position.copy(org);mz.scale.setScalar(1.6);mz.userData={v:new THREE.Vector3(),del:0,life:.4,g:0,gr:1.5};scene.add(mz);FX.push(mz);
    var end=org.clone().addScaledVector(dir,len);for(var k=0;k<(o.lite?10:16);k++){var sp=new THREE.Mesh(brO,new THREE.MeshBasicMaterial({color:k%2?'#FFFFFF':'#7FF0FF',transparent:true,opacity:.9,depthWrite:false,blending:THREE.AdditiveBlending}));sp.position.copy(end);sp.userData={v:new THREE.Vector3((Math.random()-.5)*5,1+Math.random()*3,(Math.random()-.5)*5),del:.12,life:.5+Math.random()*.3,g:-6};sp.visible=false;scene.add(sp);FX.push(sp)}
    a.arms[1].rotation.x=-1.55;a.arms[0].rotation.x=-.4;a.bmT=.7;wake();return 1}
  function breath(id){var a=A[id];if(!a)return 0;if(o.parse(a.look).v===14)return goldTrail(a);if(o.parse(a.look).o===5)return beam(a);var n=o.parse(a.look).p,kind=BRK[n];if(!kind)return 0;var ud=a.veh&&a.veh.userData,P=a.riding&&ud&&ud.P&&ud.P.n===n?ud.P:a.pet;if(!P||!P.head)return 0;
    P.g.updateMatrixWorld(true);var org=P.head.getWorldPosition(new THREE.Vector3()),dir=P.g.getWorldDirection(new THREE.Vector3());dir.y=0;if(dir.lengthSq()<.01)dir.set(0,0,1);dir.normalize();
    var sc=Math.max(1,Math.min(2.4,P.g.getWorldScale(new THREE.Vector3()).x/.6)),cnt=o.lite?24:36,
      cols=kind==='fire'?['#FFE066','#FF9A3C','#FF5A1F','#FFB13C']:kind==='ice'?['#FFFFFF','#DFF7FF','#A8E4FF','#7FD3FF']:kind==='gold'?['#FFF6B0','#FFD84A','#FFFFFF','#F2C230']:['#BFEAFF','#7CC8FF','#FFFFFF','#58AEEE'],add=kind==='fire'||kind==='gold';
    for(var k=0;k<cnt;k++){var mt=new THREE.MeshBasicMaterial({color:cols[k%4],transparent:true,opacity:.9,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}),m2=new THREE.Mesh(brG,mt),v,r=Math.random();m2.position.copy(org);
      if(kind==='spout'){v=new THREE.Vector3((Math.random()-.5)*1.4,5.5+r*2.5,(Math.random()-.5)*1.4).multiplyScalar(sc*.8);m2.userData.g=-9;m2.userData.life=1.2}
      else if(kind==='ice'){v=dir.clone().multiplyScalar((5+r*2)*sc);v.y=(.3+Math.random()*.6)*sc;v.x+=(Math.random()-.5)*1.4*sc;v.z+=(Math.random()-.5)*1.4*sc;m2.userData.g=-2.2;m2.userData.life=.9+Math.random()*.3;m2.userData.gr=.9;if(k%3===0){m2.geometry=brO;m2.rotation.set(r*3,r*5,0)}}
      else if(kind==='water'){v=dir.clone().multiplyScalar((6.5+r*2.5)*sc);v.y=(1.2+Math.random()*1.2)*sc;v.x+=(Math.random()-.5)*1.3*sc;v.z+=(Math.random()-.5)*1.3*sc;m2.userData.g=-9;m2.userData.life=1.1}
      else{v=dir.clone().multiplyScalar((5.5+r*2.5)*sc);v.y=(.2+Math.random()*.7)*sc;v.x+=(Math.random()-.5)*1.6*sc;v.z+=(Math.random()-.5)*1.6*sc;m2.userData.g=1.4;m2.userData.life=.6+Math.random()*.25;m2.userData.gr=1.8}
      m2.scale.setScalar(sc*(kind==='fire'||kind==='gold'?.6:.75));m2.visible=false;m2.userData.v=v;m2.userData.del=k*.024;scene.add(m2);FX.push(m2)}
    if(kind==='gold'){var gM=new THREE.MeshBasicMaterial({color:'#FFFFFF',transparent:true,opacity:.9,depthWrite:false,blending:THREE.AdditiveBlending});for(var q=0;q<10;q++){var s2=new THREE.Mesh(brO,gM.clone());s2.position.copy(org).addScaledVector(dir,(1+q*.35)*sc);s2.position.y+=(Math.random()-.3)*sc;s2.userData={v:new THREE.Vector3(0,.6,0),del:.15+q*.05,life:.9,g:0,gr:-.8};s2.visible=false;scene.add(s2);FX.push(s2)}}
    wake();return 1}
  function fxTick(dt2){for(var i=FX.length-1;i>=0;i--){var m2=FX[i],u=m2.userData;if(u.del>0){u.del-=dt2;continue}m2.visible=true;u.life-=dt2;u.v.y+=u.g*dt2;m2.position.addScaledVector(u.v,dt2);if(u.gr)m2.scale.multiplyScalar(Math.max(.2,1+u.gr*dt2));if(m2.position.y<.05){m2.position.y=.05;u.v.multiplyScalar(.3)}
      m2.material.opacity=Math.max(0,Math.min(.9,u.life*1.2));if(u.life<=0){scene.remove(m2);m2.material.dispose();FX.splice(i,1)}}return FX.length>0}
  function sit(id,i){var a=A[id];if(!a||!BENCH[i])return 0;var bg=BENCH[i],f=new THREE.Vector3(0,0,.55).applyQuaternion(bg.quaternion);var tp=toPct({x:bg.position.x+f.x,z:bg.position.z+f.z}),ms=go(id,tp.x,tp.y);
    if(a.riding)ride(a,false);setTimeout(function(){if(A[id]&&A[id].t.distanceTo(new THREE.Vector3(bg.position.x+f.x,0,bg.position.z+f.z))<.2)A[id].sitB=i;wake()},ms+80);return {ms:ms,x:tp.x,y:tp.y}}
  var TR=null,TSc=null,TCam=null,TCache={};
  function thumb(kind,n,look){var key=kind+'|'+n+'|'+(look||'');if(TCache[key])return TCache[key];if(kind==='veh'&&n===13){var Lt=o.parse(look||'0');look=[Lt.c,Lt.h,Lt.i,'','',5,13].join(',');kind='av'}
    try{if(!TR){var cv=document.createElement('canvas');cv.width=cv.height=256;TR=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'low-power'});TR.setPixelRatio(1);TR.setSize(256,256,false);TR.setClearColor(0x000000,0);
        TSc=new THREE.Scene();TSc.add(new THREE.HemisphereLight('#FFFFFF','#C8B8D8',1.35));var d1=new THREE.DirectionalLight('#FFF3E2',1.7);d1.position.set(3,5,4);TSc.add(d1);var d2=new THREE.DirectionalLight('#CFE4FF',.6);d2.position.set(-4,2,-3);TSc.add(d2);TCam=new THREE.PerspectiveCamera(26,1,.05,80)}
      var obj;if(kind==='veh'){var L=o.parse(look||'0');obj=vehicle(n,cols[L.c],cols[(L.c+3)%8]);obj.visible=true;obj.position.set(0,0,0)}
      else if(kind==='off'){var od={};try{od=JSON.parse(look||'{}')}catch(e){}obj=new THREE.Group();buildOffice(obj,{id:'thumb',tier:n,col:od.c,board:od.b,name:od.n||''},1)}
      else if(kind==='pet'){var P=petMesh(n);scene.remove(P.g);obj=P.g;obj.position.set(0,0,0);obj.scale.setScalar(1);if(P.wings.length)P.wings.forEach(function(w,i){w.rotation.z=(i?-1:1)*.35})}
      else if(kind==='item'){var ai={id:'thumb',g:new THREE.Group(),look:look||'0'};build(ai);obj=ai.itemG;if(obj){obj.parent.remove(obj);obj.position.set(0,0,0);obj.rotation.set(0,0,0)}else{obj=ai.g}}
      else if(kind==='fish'){obj=fishMesh(look||'붕어')}
      else if(kind==='rod'){obj=rodMesh(n).g;obj.rotation.z=-.9}
      else{var a={id:'thumb',g:new THREE.Group(),look:look||'0'};build(a);obj=a.g;obj.children.forEach(function(ch){if(ch.geometry===gBlob)ch.visible=false})}
      var wrap=new THREE.Group();obj.rotation.y=kind==='fish'?-.25:kind==='rod'?-.6:kind==='item'?-.9:kind==='veh'?-.75:kind==='pet'?-.55:kind==='off'?-.45:-.35;wrap.add(obj);TSc.add(wrap);wrap.updateMatrixWorld(true);
      var box=new THREE.Box3().setFromObject(obj),cn=box.getCenter(new THREE.Vector3()),sz=box.getSize(new THREE.Vector3()),r=Math.max(sz.x,sz.y,sz.z*.9);
      wrap.position.set(-cn.x,-cn.y,-cn.z);var dd=r*2.75;TCam.position.set(0,r*.5,dd);TCam.lookAt(0,0,0);TR.render(TSc,TCam);var url=TR.domElement.toDataURL('image/png');TSc.remove(wrap);
      TCache[key]=url;return url}catch(e){return ''}}
  // 연말 현수막: 광장 북쪽 길 위에 늘 보이게 (o.banner={t1,t2})
  (function(){var bn=o.banner;if(!bn||!bn.t1)return;var cv=document.createElement('canvas');cv.width=1024;cv.height=232;var x=cv.getContext('2d');if(!x)return;
    var ff=(getComputedStyle(document.body).fontFamily||'sans-serif');var gr=x.createLinearGradient(0,0,0,232);gr.addColorStop(0,'#E0313F');gr.addColorStop(1,'#A8172A');x.fillStyle=gr;x.fillRect(0,0,1024,232);
    x.strokeStyle='#FFD66B';x.lineWidth=10;x.strokeRect(12,12,1000,208);x.fillStyle='#FFFFFF';x.textAlign='center';x.textBaseline='middle';x.font='900 74px '+ff;x.fillText(bn.t1,512,96,960);
    if(bn.t2){x.fillStyle='#FFE7A8';x.font='800 38px '+ff;x.fillText(bn.t2,512,172,940)}
    var tx=new THREE.CanvasTexture(cv);if(THREE.SRGBColorSpace)tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=ANISO;
    var g=new THREE.Group();g.position.set(0,0,-10.4);scene.add(g);var W2=11,H2=W2*232/1024;
    var cl=new THREE.Mesh(new THREE.PlaneGeometry(W2,H2),new THREE.MeshBasicMaterial({map:tx,side:THREE.DoubleSide}));cl.position.set(0,4.1,0);cl.rotation.x=-.3;g.add(cl);
    var pm=M('#E9EEF4'),gm=M('#F2C94C');[-1,1].forEach(function(sd){var px=sd*(W2/2+.12);g.add(mesh(new THREE.CylinderGeometry(.08,.1,5.2,8),pm,px,2.6,0));g.add(mesh(new THREE.SphereGeometry(.16,10,8),gm,px,5.26,0,0));g.add(mesh(new THREE.CylinderGeometry(.22,.26,.14,12),M('#3A3F47'),px,.07,0))});
    EXCL.push([-(W2/2+.12),-10.4,.9],[W2/2+.12,-10.4,.9])})();
  // 새해 첫 해: m = 해 뜨는 시각에서 몇 분 지났는지(음수면 전). -40~120분 사이에 북동쪽 바다 위로 해가 떠오르고 하늘이 붉어짐
  var SUN=null,SUNM=null,SUNP=null,SUNDX=.3/Math.hypot(.3,.95),SUNDZ=-.95/Math.hypot(.3,.95);function faceTo(id,ry){var a=A[id];if(!a)return 0;a.g.rotation.y=ry;if(a.me){fYaw=ry;fLast=-9}wake();return 1}
  function sunMk(){var c=document.createElement('canvas');c.width=c.height=256;var x=c.getContext('2d');if(!x)return null;var g=x.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'rgba(255,250,225,1)');g.addColorStop(.32,'rgba(255,214,120,1)');g.addColorStop(.42,'rgba(255,150,70,.85)');g.addColorStop(.6,'rgba(255,120,60,.32)');g.addColorStop(1,'rgba(255,110,60,0)');x.fillStyle=g;x.fillRect(0,0,256,256);
    var t=new THREE.CanvasTexture(c);if(THREE.SRGBColorSpace)t.colorSpace=THREE.SRGBColorSpace;var gr=new THREE.Group();
    var core=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,fog:false}));core.scale.set(46,46,1);gr.add(core);
    var halo=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,fog:false,opacity:.45,blending:THREE.AdditiveBlending}));halo.scale.set(120,120,1);gr.add(halo);
    gr.renderOrder=-1;gr.visible=false;scene.add(gr);return gr}
  function sunrise(m){SUNM=(m==null||!isFinite(m))?null:+m;if(SUNM!=null&&!SUN)SUN=sunMk();wake();return 1}
  function sunTick(){if(!SUN)return false;var on=SUNM!=null&&SUNM>-40&&SUNM<120;SUN.visible=on;var dw=0;
    if(on){var D=Math.min(230,cam.far*.82),a=Math.min(24,-3.4+SUNM*.16)*Math.PI/180,dx=SUNDX,dz=SUNDZ;SUN.position.set(cam.position.x+dx*D*Math.cos(a),cam.position.y+D*Math.sin(a),cam.position.z+dz*D*Math.cos(a));SUN.scale.setScalar(D/230*1.7);dw=SUNM<0?Math.max(0,1+SUNM/40):SUNM<45?1:Math.max(0,1-(SUNM-45)/75)}
    if(Math.abs((ENV.dawn||0)-dw)>.01){ENV.dawn=dw;envApply()}return on}
  return {sunrise:sunrise,sunYaw:Math.atan2(SUNDX,SUNDZ),face:faceTo,camZone:function(){return CAM?{x:CAM.bx,z0:CAM.zs,z1:CAM.ze,p0:CAM.zp,trees:CAM.jt}:null},camPick:camPick,snow:snow,snowHit:snowHit,snowAim:snowAim,fishing:fishing,board:board,hof:hof,market:market,gift:gift,hunt:hunt,camDir:function(){var v=new THREE.Vector3();cam.getWorldDirection(v);v.y=0;if(v.lengthSq()<1e-6)v.set(0,0,-1);v.normalize();return {fx:v.x,fz:v.z}},where:function(id){var a=A[id];return a?toPct(a.g.position):null},thumb:thumb,setEnv:setEnv,fx:fx,breath:breath,sit:sit,lamp:lamp,lampN:function(){return LAMPS.length},sync:sync,go:go,say:say,emo:emo,offices:offices,presence:presence,regions:regions,boats:boats,setView:setView,mode:'3d',destroy:function(){clearInterval(brdT);cancelAnimationFrame(raf);clearTimeout(idleT);if(io)io.disconnect();if(ro)ro.disconnect();document.removeEventListener('visibilitychange',onVis);
    scene.traverse(function(n){if(n.geometry)n.geometry.dispose();if(n.material){(Array.isArray(n.material)?n.material:[n.material]).forEach(function(m){if(m.map)m.map.dispose();m.dispose()})}});renderer.dispose();try{renderer.forceContextLoss()}catch(e){}canvas.remove();lab.remove();sgl.remove();fx1.remove()}};
};

/* 청소업 드림빌더 · 광장 미니게임 '쓰레기통 던지기'
   봉투를 위로 밀어 던져 쓰레기통에 넣어요. 바람·거리가 매번 바뀌고, 연속으로 넣으면 점수가 커져요.
   점수는 서버(toss_finish)가 던진 방향·세기로 다시 계산해서 정해요. 계산식은 toss_game.sql과 똑같아야 해요. */
(function(){
var G=9.8,Y0=1.0,CA=0.7316888688738209,SA=0.6816387600233341,RR=0.32,N=10,FLOOR=-0.7,CAMY=3.2,CAMZ=-2.0;
/* 서버와 같은 순서로 계산 (바꾸면 toss_game.sql도 같이) */
function land(p,a,L){var vz=p*CA,vy=p*SA,vx=vz*a,t=(vy+Math.sqrt(vy*vy+2*G*Y0))/G,
  x=vx*t+0.5*L[2]*t*t,z=vz*t+0.5*L[3]*t*t,dx=x-L[0],dz=z-L[1];return {vx:vx,vy:vy,vz:vz,t:t,x:x,z:z,d:Math.sqrt(dx*dx+dz*dz)}}
function pts(bz,sw,combo){var base=10+Math.round((bz-3)*4),mult=Math.min(1+(combo-1)*0.5,4);return Math.round(base*(sw?1.5:1)*mult)}
function r2(v){return Math.round(v*100)/100}
function localLayout(){var o=[];for(var i=0;i<N;i++)o.push([r2((Math.random()-.5)*Math.min(2.4,i*.35)),r2(3+i*.5+Math.random()*.6),r2((Math.random()-.5)*2*(.4+i*.25)),r2((Math.random()-.5)*1.2*(i/9))]);return o}
function kday(){return new Date(Date.now()+9*3600e3).toISOString().slice(0,10)}
function noFn(e){var m=(e&&(e.message||''))+' '+((e&&e.code)||'');return /PGRST202|Could not find the function|does not exist/.test(m)}

var CSS='.tg [hidden]{display:none!important}.tg{position:fixed;inset:0;z-index:39;overflow:hidden;background:#BFE0FF;-webkit-user-select:none;user-select:none;touch-action:none;font-family:inherit}'+
'.tg canvas{position:absolute;inset:0;width:100%;height:100%;display:block}'+
'.tgtop{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:8px;padding:calc(8px + env(safe-area-inset-top)) 10px 6px;color:#14243B;z-index:2}'+
'.tgtop b{font-size:16px;font-weight:800}.tgtop button{font-weight:800;font-size:14px;padding:7px 11px;border-radius:12px;background:rgba(255,255,255,.82);color:#14243B;box-shadow:0 1px 3px rgba(0,0,0,.12)}'+
'.tgtop .sp{flex:1}.tghud{position:absolute;left:10px;right:10px;top:calc(50px + env(safe-area-inset-top));display:flex;align-items:flex-start;gap:8px;z-index:2;pointer-events:none}'+
'.tgsc{background:rgba(20,36,59,.86);color:#fff;border-radius:14px;padding:6px 12px;min-width:78px}.tgsc small{display:block;font-size:11px;opacity:.75}.tgsc b{font-size:24px;line-height:1.1;font-variant-numeric:tabular-nums}'+
'.tgbags{display:flex;gap:3px;flex-wrap:wrap;max-width:170px;margin-left:auto;justify-content:flex-end;background:rgba(20,36,59,.86);border-radius:12px;padding:6px 8px}.tgbags i{width:12px;height:14px;border-radius:6px 6px 5px 5px;background:#fff;box-shadow:inset 0 -3px 0 rgba(0,0,0,.12)}.tgbags i.u{opacity:.25}'+
'.tgcb{position:absolute;left:50%;top:calc(104px + env(safe-area-inset-top));transform:translateX(-50%);background:#FF7A1A;color:#fff;font-weight:900;font-size:15px;padding:4px 12px;border-radius:999px;z-index:2;pointer-events:none;transition:transform .15s}.tgcb[hidden]{display:none}'+
'.tghint{position:absolute;left:0;right:0;bottom:calc(14px + env(safe-area-inset-bottom));text-align:center;color:#14243B;font-weight:800;font-size:14px;z-index:2;pointer-events:none;text-shadow:0 1px 0 rgba(255,255,255,.7)}'+
'.tgcard{position:absolute;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));max-width:460px;margin:0 auto;background:#fff;border-radius:20px;padding:16px;z-index:3;box-shadow:0 10px 30px rgba(0,0,0,.22);color:#14243B;max-height:calc(100% - 90px - env(safe-area-inset-top));overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y}'+
'.tgcard h2{margin:0 0 4px;font-size:20px}.tgcard p{margin:4px 0;font-size:14px;color:#475467;line-height:1.45}.tgcard .big{font-size:46px;font-weight:900;text-align:center;line-height:1.1;margin:4px 0 2px;color:#14243B}'+
'.tgbtn{display:block;width:100%;border-radius:14px;padding:13px;font-weight:800;font-size:16px;margin-top:8px;background:#EEF2F7;color:#14243B}.tgbtn.p{background:#1E7BE6;color:#fff}'+
'.tgrow{display:flex;gap:8px;margin-top:8px}.tgrow .tgbtn{margin-top:0}'+
'.tgrk{display:flex;gap:6px;margin:10px 0 4px}.tgrk div{flex:1;background:#F2F5F9;border-radius:12px;padding:8px 4px;text-align:center}.tgrk small{display:block;font-size:11px;color:#667085}.tgrk b{font-size:19px}'+
'.tgtabs{display:flex;gap:6px;margin:8px 0}.tgtabs button{flex:1;padding:8px;border-radius:10px;font-weight:800;background:#EEF2F7;color:#475467}.tgtabs button.on{background:#14243B;color:#fff}'+
'.tgl{list-style:none;margin:0;padding:0}.tgl li{display:flex;align-items:center;gap:8px;padding:8px 6px;border-bottom:1px solid #EEF2F7;font-size:15px}.tgl li.me{background:#E8F2FF;border-radius:10px}.tgl .n{width:30px;text-align:center;font-weight:900;color:#667085}.tgl .nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700}.tgl .nm small{display:block;font-weight:600;font-size:12px;color:#667085;overflow:hidden;text-overflow:ellipsis}.tgl .s{font-weight:900;font-variant-numeric:tabular-nums}'+
'.tgmy{position:sticky;bottom:-16px;background:#14243B;color:#fff;border-radius:12px;padding:9px 12px;margin-top:8px;display:flex;justify-content:space-between;font-weight:800}'+
'.tgtop3{margin:8px 0 2px;padding:8px 10px;background:#FFF7E0;border-radius:12px;font-size:14px;color:#7A5300}.tgtop3 b{color:#14243B}';

window.TossGame=function(o){
  var sb=o.sb,esc=o.esc,uid=o.uid;
  if(!document.getElementById('tgCss')){var st=document.createElement('style');st.id='tgCss';st.textContent=CSS;document.head.appendChild(st)}
  var root=document.createElement('div');root.className='tg';root.innerHTML=
    '<canvas id="tgCv"></canvas><div class="tgtop"><button id="tgX">‹ 광장</button><b>🗑️ 쓰레기통 던지기</b><span class="sp"></span><button id="tgSnd"></button><button id="tgRk">🏆 등수</button></div>'+
    '<div class="tghud" id="tgHud" hidden><div class="tgsc"><small>점수</small><b id="tgS">0</b></div><div class="tgbags" id="tgB"></div></div><div class="tgcb" id="tgCb" hidden></div><div class="tghint" id="tgH"></div><div id="tgCard"></div>';
  document.body.appendChild(root);
  var $=function(i){return root.querySelector('#'+i)},cv=$('tgCv'),ctx=cv.getContext('2d'),bg=document.createElement('canvas'),bgx=bg.getContext('2d');
  var S={st:'intro',i:0,score:0,combo:0,bestc:0,hits:0,lay:null,run:null,srv:null,throws:[],t0:0,bag:null,fx:[],raf:0,W:0,H:0,f:1,hy:0,drag:null,bin:1,binT:0,wob:0,board:{},tab:'day',lastT:0};
  var snd=localStorage.getItem('db-toss-snd')!=='0',AC=null;
  function sndBtn(){$('tgSnd').textContent=snd?'🔊':'🔇'}sndBtn();

  /* 소리 (짧게, 가볍게) */
  function ac(){if(!snd)return null;try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}}
  function tone(f,d,ty,v,f2){var a=ac();if(!a)return;var t=a.currentTime,os=a.createOscillator(),g=a.createGain();os.type=ty||'sine';os.frequency.setValueAtTime(f,t);if(f2)os.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v||.15,t);g.gain.exponentialRampToValueAtTime(.001,t+d);os.connect(g);g.connect(a.destination);os.start(t);os.stop(t+d+.02)}
  function noise(d,v,fq){var a=ac();if(!a)return;var n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),ch=b.getChannelData(0);for(var i=0;i<n;i++)ch[i]=(Math.random()*2-1)*(1-i/n);var s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();fl.type='bandpass';fl.frequency.value=fq||1200;g.gain.value=v||.2;s.buffer=b;s.connect(fl);fl.connect(g);g.connect(a.destination);s.start()}
  var SND={whoosh:function(){noise(.22,.18,900)},in:function(sw){tone(140,.18,'sine',.3,70);noise(.12,.15,2500);if(sw)setTimeout(function(){tone(880,.12,'triangle',.08);tone(1320,.18,'triangle',.06)},90)},
    rim:function(){tone(1250,.35,'triangle',.12);tone(1870,.25,'sine',.06)},miss:function(){tone(110,.12,'sine',.2,60)},end:function(){[523,659,784,1046].forEach(function(f,i){setTimeout(function(){tone(f,.2,'triangle',.08)},i*110)})}};
  function buzz(ms){try{if(navigator.vibrate)navigator.vibrate(ms)}catch(e){}}

  /* 화면 크기·원근 */
  function size(){var r=root.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);S.W=r.width;S.H=r.height;cv.width=Math.round(S.W*d);cv.height=Math.round(S.H*d);ctx.setTransform(d,0,0,d,0,0);
    bg.width=cv.width;bg.height=cv.height;bgx.setTransform(d,0,0,d,0,0);S.hy=S.H*.25;S.f=Math.min(S.W*2.4,(S.H*.82-S.hy)*(0-CAMZ)/(CAMY-Y0));paintBg();draw()}
  function P(x,y,z){var k=S.f/(z-CAMZ);return {x:S.W/2+x*k,y:S.hy+(CAMY-y)*k,k:k}}
  function paintBg(){var c=bgx,W=S.W,H=S.H,hy=S.hy,g=c.createLinearGradient(0,0,0,hy);g.addColorStop(0,'#8FC8FF');g.addColorStop(1,'#E6F3FF');c.fillStyle=g;c.fillRect(0,0,W,hy+1);
    /* 먼 건물들 */
    var bs=[[.02,.16,'#C7D4E6'],[.15,.1,'#B4C6DE'],[.24,.22,'#C7D4E6'],[.42,.13,'#A9BCD6'],[.55,.19,'#C2D0E3'],[.7,.12,'#B4C6DE'],[.8,.24,'#C7D4E6']];
    bs.forEach(function(b,i){var x=W*b[0],w=W*.16,h=H*b[1]*.6;c.fillStyle=b[2];c.fillRect(x,hy-h,w,h);c.fillStyle='rgba(255,255,255,.55)';for(var yy=hy-h+8;yy<hy-6;yy+=12)for(var xx=x+6;xx<x+w-6;xx+=12)c.fillRect(xx,yy,5,6)});
    var gg=c.createLinearGradient(0,hy,0,H);gg.addColorStop(0,'#D8DDE3');gg.addColorStop(1,'#B9C1CB');c.fillStyle=gg;c.fillRect(0,hy,W,H-hy);
    c.strokeStyle='rgba(20,36,59,.10)';c.lineWidth=1;
    for(var z=0;z<=16;z+=1){var p=P(0,FLOOR,z);c.beginPath();c.moveTo(0,p.y);c.lineTo(W,p.y);c.stroke()}
    for(var x=-12;x<=12;x+=1){var a=P(x,FLOOR,-0.4),b=P(x,FLOOR,40);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()}
    c.fillStyle='rgba(20,36,59,.45)';c.font='700 11px sans-serif';c.textAlign='left';[3,5,7,9].forEach(function(z){var p=P(0,FLOOR,z);c.fillText(z+'m',6,p.y-3)});
    /* 던지는 자리 선 */
    var l1=P(-.8,FLOOR,0),l2=P(.8,FLOOR,0);c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=3;c.beginPath();c.moveTo(l1.x,l1.y);c.lineTo(l2.x,l2.y);c.stroke()}

  /* 그리기 */
  function binAt(){return S.lay?S.lay[Math.min(S.i,N-1)]:[0,4,0,0]}
  function drawBin(L,sc){var bx=L[0],bz=L[1],top=P(bx,0,bz),bot=P(bx,FLOOR,bz),rx=RR*top.k*sc,ry=Math.max(3,(P(bx,0,bz-RR).y-P(bx,0,bz+RR).y)/2)*sc,rb=RR*.86*bot.k*sc,ryb=ry*.86*(bot.k/top.k);
    var tx=top.x,ty=top.y+(1-sc)*(bot.y-top.y);
    ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(bot.x,bot.y,rb*1.25,ryb*1.25,0,0,7);ctx.fill();
    var gr=ctx.createLinearGradient(tx-rx,0,tx+rx,0);gr.addColorStop(0,'#1D5BB8');gr.addColorStop(.45,'#3F8CF0');gr.addColorStop(1,'#1A4E9E');
    ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(tx-rx,ty);ctx.lineTo(bot.x-rb,bot.y);ctx.ellipse(bot.x,bot.y,rb,ryb,0,Math.PI,0,true);ctx.lineTo(tx+rx,ty);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.9)';var mid=P(bx,FLOOR*.45,bz);ctx.fillRect(mid.x-rx*.6,mid.y-2*sc,rx*1.2,Math.max(2,4*sc*top.k/60));
    ctx.fillStyle='#0E1F33';ctx.beginPath();ctx.ellipse(tx,ty,rx,ry,0,0,7);ctx.fill();
    ctx.strokeStyle='#7FB6FF';ctx.lineWidth=Math.max(2,rx*.12);ctx.beginPath();ctx.ellipse(tx,ty,rx,ry,0,0,7);ctx.stroke()}
  function drawBag(x,y,z,rot,a){var p=P(x,y,z),r=Math.max(4,.1*p.k);if(a!=null)ctx.globalAlpha=a;
    var sh=P(x,FLOOR,z),hh=Math.max(0,y-FLOOR);ctx.fillStyle='rgba(0,0,0,'+(.22/(1+hh*.8))+')';ctx.beginPath();ctx.ellipse(sh.x,sh.y,r*1.1,r*.35,0,0,7);ctx.fill();
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(rot||0);
    ctx.fillStyle='#F7F9FB';ctx.strokeStyle='#9AA7B6';ctx.lineWidth=Math.max(1,r*.08);
    ctx.beginPath();ctx.moveTo(-r*.25,-r*.85);ctx.lineTo(-r*.55,-r*1.35);ctx.lineTo(-r*.05,-r*.95);ctx.lineTo(r*.45,-r*1.4);ctx.lineTo(r*.25,-r*.85);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.ellipse(0,0,r,r*.92,0,0,7);ctx.fill();ctx.stroke();
    ctx.strokeStyle='rgba(120,135,155,.5)';ctx.beginPath();ctx.moveTo(-r*.5,-r*.3);ctx.quadraticCurveTo(-r*.1,r*.1,-r*.35,r*.6);ctx.moveTo(r*.3,-r*.5);ctx.quadraticCurveTo(r*.55,0,r*.2,r*.55);ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,.9)';ctx.beginPath();ctx.ellipse(-r*.35,-r*.35,r*.22,r*.14,-.6,0,7);ctx.fill();ctx.restore();ctx.globalAlpha=1}
  function drawWind(L,t){var wx=L[2],wz=L[3],cx=S.W/2,cy=S.hy-30;if(S.H<420)cy=S.hy-18;var m=Math.hypot(wx,wz);
    ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.roundRect?ctx.roundRect(cx-74,cy-17,148,34,17):ctx.rect(cx-74,cy-17,148,34);ctx.fill();
    ctx.fillStyle='#14243B';ctx.font='800 13px sans-serif';ctx.textAlign='left';ctx.fillText('바람',cx-64,cy+5);
    var len=Math.min(44,8+Math.abs(wx)*15),dir=wx<0?-1:1,ax=cx+16;
    if(Math.abs(wx)<.08){ctx.fillText('잔잔',ax-8,cy+5)}else{var wig=Math.sin(t/120)*1.5;ctx.strokeStyle=m>1.6?'#E0527A':'#1E7BE6';ctx.fillStyle=ctx.strokeStyle;ctx.lineWidth=4;ctx.lineCap='round';
      ctx.beginPath();ctx.moveTo(ax-dir*len/2,cy+wig*.3);ctx.lineTo(ax+dir*len/2,cy-wig*.3);ctx.stroke();ctx.beginPath();ctx.moveTo(ax+dir*(len/2+7),cy);ctx.lineTo(ax+dir*(len/2-3),cy-7);ctx.lineTo(ax+dir*(len/2-3),cy+7);ctx.closePath();ctx.fill()}
    if(Math.abs(wx)>=.08){ctx.fillStyle='#14243B';ctx.font='800 12px sans-serif';ctx.textAlign='right';ctx.fillText(Math.abs(wx).toFixed(1),cx+68,cy+5)}
    if(Math.abs(wz)>.15){ctx.font='700 11px sans-serif';ctx.textAlign='center';ctx.fillStyle='rgba(20,36,59,.75)';ctx.fillText(wz>0?'뒤에서 미는 바람':'앞에서 오는 바람',cx,cy+31)}
    var bp=P(L[0],0,L[1]);ctx.font='800 12px sans-serif';ctx.textAlign='center';ctx.fillStyle='rgba(20,36,59,.7)';ctx.fillText(L[1].toFixed(1)+'m',bp.x,P(L[0],FLOOR,L[1]).y+22)}
  function draw(t){t=t||performance.now();if(!S.W)return;ctx.drawImage(bg,0,0,S.W,S.H);
    var L=binAt(),b=S.bag,sc=S.bin;if(S.wob){var e=(t-S.wob)/450;if(e<1)sc*=1+Math.sin(e*Math.PI*3)*.08*(1-e);else S.wob=0}
    if(S.lay){var behind=b&&b.z>L[1]+.05&&!b.inn;if(behind)drawBag(b.x,b.y,b.z,b.rot,b.a);drawBin(L,sc);if(b&&!behind&&!b.inn)drawBag(b.x,b.y,b.z,b.rot,b.a);
      if(b&&b.inn&&b.a>0){var tp=P(L[0],0,L[1]),ry=Math.max(3,(P(L[0],0,L[1]-RR).y-P(L[0],0,L[1]+RR).y)/2);ctx.save();ctx.beginPath();ctx.ellipse(tp.x,tp.y,RR*tp.k*sc,ry*sc,0,0,7);ctx.rect(0,0,S.W,tp.y);ctx.clip();drawBag(b.x,b.y,b.z,b.rot,b.a);ctx.restore()}
      if(S.st==='play'||S.st==='fly')drawWind(L,t)}
    if(S.st==='play'&&!S.bag){var d=S.drag,hx=0,hy=0;if(d){var k=P(0,Y0,0).k;hx=Math.max(-.5,Math.min(.5,(d.x-d.x0)/k));hy=Math.max(-.3,Math.min(.5,(d.y0-d.y)/k))}drawBag(hx,Y0+hy,0,d?(d.x-d.x0)/200:Math.sin(t/400)*.08);
      if(!d){var bp=P(0,Y0,0),bob=(t/900)%1;bp.y-=.1*bp.k;ctx.globalAlpha=Math.max(0,1-bob);ctx.strokeStyle='#1E7BE6';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(bp.x,bp.y-30-bob*40);ctx.lineTo(bp.x-9,bp.y-21-bob*40);ctx.moveTo(bp.x,bp.y-30-bob*40);ctx.lineTo(bp.x+9,bp.y-21-bob*40);ctx.stroke();ctx.globalAlpha=1}}
    S.fx=S.fx.filter(function(f){return t-f.t<(f.life||900)});S.fx.forEach(function(f){var e=(t-f.t)/(f.life||900);
      if(f.k==='txt'){ctx.globalAlpha=Math.max(0,1-e*e);ctx.fillStyle=f.c;ctx.font='900 '+f.s+'px sans-serif';ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='rgba(255,255,255,.9)';ctx.strokeText(f.m,f.x,f.y-e*36);ctx.fillText(f.m,f.x,f.y-e*36)}
      else if(f.k==='pc'){f.ps.forEach(function(q){ctx.globalAlpha=Math.max(0,1-e);ctx.fillStyle=q.c;ctx.fillRect(f.x+q.vx*e*60,f.y+q.vy*e*60+e*e*40,4,4)})}ctx.globalAlpha=1})}

  /* 진행 */
  function hud(){$('tgS').textContent=S.score;var h='';for(var i=0;i<N;i++)h+='<i class="'+(i<S.i?'u':'')+'"></i>';$('tgB').innerHTML=h;
    var cb=$('tgCb');if(S.combo>=2){cb.hidden=false;cb.textContent='🔥 '+S.combo+'연속! 다음 ×'+Math.min(1+S.combo*0.5,4);cb.style.transform='translateX(-50%) scale(1.12)';setTimeout(function(){cb.style.transform='translateX(-50%)'},150)}else cb.hidden=true}
  function hint(t){$('tgH').textContent=t||''}
  function loop(t){S.raf=0;try{loop2(t)}catch(e){if(!S.errShown){S.errShown=1;o.toast('게임 화면 오류: '+((e&&e.message)||e))}if(S.alive)S.raf=requestAnimationFrame(loop)}}
  function loop2(t){var b=S.bag,go=false;
    if(b&&b.on){var e=(t-b.t0)/1000*b.sp;
      if(b.ph==='air'){var tt=Math.min(e,b.T);b.x=b.vx*tt+.5*b.wx*tt*tt;b.y=Y0+b.vy*tt-.5*G*tt*tt;b.z=b.vz*tt+.5*b.wz*tt*tt;b.rot=e*7;if(e>=b.T)resolve(t);go=true}
      else if(b.ph==='in'){var k=Math.min(1,(t-b.t1)/220);b.y=-k*.4;b.a=1-k;if(k<1)go=true;else b.on=false}
      else if(b.ph==='bounce'){var u=(t-b.t1)/1000;b.x=b.lx+b.ox*u;b.z=b.lz+b.oz*u;b.y=2.2*u-4.9*u*u*1.6;b.rot+=.2;if(b.y<=FLOOR+.12&&u>.1){b.y=FLOOR+.12;b.ph='rest'}go=true}
      else if(b.ph==='fall'){var u2=(t-b.t1)/1000,vy=b.vy-G*b.T;b.x=b.lx+b.lvx*u2;b.z=b.lz+b.lvz*u2;b.y=0+vy*u2-.5*G*u2*u2;b.rot+=.15;if(b.y<=FLOOR+.12){b.y=FLOOR+.12;b.ph='rest';SND.miss()}go=true}}
    if(S.fx.length||S.wob||S.drag)go=true;var live=S.st==='play'||S.st==='fly'||S.st==='wait';
    if(go||t-S.lastT>100){draw(t);S.lastT=t}
    if(go||live)S.raf=requestAnimationFrame(loop)}
  function kick(){if(!S.raf)S.raf=requestAnimationFrame(loop)}
  function fx(k,o2){o2.k=k;o2.t=performance.now();S.fx.push(o2);kick()}
  function resolve(t){var b=S.bag,L=S.lay[S.i],r=b.res,tp=P(L[0],0,L[1]);b.lx=b.x;b.lz=b.z;b.t1=t;
    if(r.d<=RR){var sw=r.d<=RR*.4;S.combo++;S.hits++;S.bestc=Math.max(S.bestc,S.combo);var p=pts(L[1],sw,S.combo);S.score+=p;b.ph='in';b.inn=1;S.wob=t;SND.in(sw);buzz(sw?[15,40,15]:20);
      fx('txt',{x:tp.x,y:tp.y-30,m:'+'+p,c:'#1E7BE6',s:30,life:1000});fx('txt',{x:tp.x,y:tp.y-62,m:sw?'깔끔! 정중앙':(S.combo>=3?S.combo+'연속!':'골인!'),c:sw?'#14A37F':'#14243B',s:18,life:1000});
      var ps=[];for(var i=0;i<14;i++){var a=Math.random()*Math.PI*2;ps.push({vx:Math.cos(a),vy:Math.sin(a)-.8,c:['#1E7BE6','#14A37F','#FFB020','#E0527A'][i%4]})}fx('pc',{x:tp.x,y:tp.y,ps:ps,life:700})}
    else if(r.d<=RR+.14){S.combo=0;var dx=r.x-L[0],dz=r.z-L[1],m=Math.hypot(dx,dz)||1;b.ph='bounce';b.ox=dx/m*1.3+b.vx*.1;b.oz=dz/m*1.3;SND.rim();buzz(10);fx('txt',{x:tp.x,y:tp.y-40,m:'땡! 아깝다',c:'#E0527A',s:20,life:1000})}
    else{S.combo=0;b.ph='fall';b.lvx=b.vx+b.wx*b.T;b.lvz=b.vz+b.wz*b.T;var lp=P(r.x,0,r.z);fx('txt',{x:Math.max(40,Math.min(S.W-40,lp.x)),y:Math.max(140,lp.y-20),m:r.z<L[1]?'짧아요':'멀어요'+'',c:'#667085',s:16,life:800});
      if(Math.abs(r.x-L[0])>Math.abs(r.z-L[1])&&Math.abs(r.x-L[0])>.5)S.fx[S.fx.length-1].m=(r.x<L[0]?'왼쪽으로 빗나감':'오른쪽으로 빗나감')}
    S.i++;hud();S.st='wait';
    setTimeout(function(){if(!S.alive)return;if(S.i>=N){finish();return}S.bag=null;S.bin=.2;var t0=performance.now();(function grow(){var k=Math.min(1,(performance.now()-t0)/260);S.bin=.2+.8*k*k*(3-2*k);kick();if(k<1)requestAnimationFrame(grow)})();S.st='play';hint('봉투를 위로 쓱 밀어서 던지세요');kick()},r.d<=RR?850:1100)}

  function throwBag(p,a){var L=S.lay[S.i],ms=Math.round(performance.now()-S.t0);p=Math.round(p*1000)/1000;a=Math.round(a*1000)/1000;
    if(S.throws.length&&ms-S.throws[S.throws.length-1][2]<420)ms=S.throws[S.throws.length-1][2]+420;
    S.throws.push([p,a,ms]);var r=land(p,a,L);
    S.bag={on:true,ph:'air',t0:performance.now(),sp:1.05,vx:r.vx,vy:r.vy,vz:r.vz,wx:L[2],wz:L[3],T:r.t,res:r,x:0,y:Y0,z:0,rot:0};S.st='fly';hint('');SND.whoosh();kick()}

  /* 손가락 */
  function pt(e){var r=root.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top,t:performance.now()}}
  cv.addEventListener('pointerdown',function(e){if(S.st!=='play')return;e.preventDefault();ac();var q=pt(e);S.drag={x0:q.x,y0:q.y,x:q.x,y:q.y,pts:[q]};try{cv.setPointerCapture(e.pointerId)}catch(_){}kick()});
  cv.addEventListener('pointermove',function(e){if(!S.drag)return;e.preventDefault();var q=pt(e),d=S.drag;d.x=q.x;d.y=q.y;d.pts.push(q);if(d.pts.length>40)d.pts.shift()});
  function up(e){var d=S.drag;if(!d)return;S.drag=null;if(S.st!=='play')return;var q=pt(e);d.pts.push(q);
    var last=d.pts[d.pts.length-1],i=d.pts.length-1;while(i>0&&last.t-d.pts[i-1].t<100)i--;var a0=d.pts[i];if(last.t-a0.t<16&&i>0)a0=d.pts[i-1];
    var dt=Math.max(16,last.t-a0.t),vyS=(a0.y-last.y)/dt,vxS=(last.x-a0.x)/dt,tot=d.y0-last.y;
    if(tot<25||vyS<=0.05){hint('위쪽으로 쓱 밀어야 날아가요');kick();return}
    var U=vyS/S.H*1000,p=Math.max(3,Math.min(16,3.6+U*1.2)),a=Math.max(-.6,Math.min(.6,(vxS/vyS)*.5));throwBag(p,a)}
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',function(){S.drag=null});

  /* 시작·끝 */
  function card(h){$('tgCard').innerHTML=h?'<div class="tgcard">'+h+'</div>':''}
  function start(){card('');S.i=0;S.score=0;S.combo=0;S.bestc=0;S.hits=0;S.throws=[];S.bag=null;S.fx=[];S.run=null;S.bin=1;
    var go=function(lay){S.lay=lay;S.t0=performance.now();S.st='play';$('tgHud').hidden=false;hud();hint('봉투를 위로 쓱 밀어서 던지세요');kick()};
    S.err='';S.busy=1;
    if(sb&&S.srv!==0){hint('준비 중…');var done=0,to=setTimeout(function(){if(done)return;done=1;S.busy=0;S.err='기록 서버가 늦게 답해요';go(localLayout());o.toast('기록 서버가 늦어서 연습 판으로 시작해요')},6000);
      Promise.resolve().then(function(){return sb.rpc('toss_start')}).then(function(r){if(r.error)throw r.error;var d=r.data;if(typeof d==='string')d=JSON.parse(d);if(!d||!d.id||!Array.isArray(d.layout)||d.layout.length<N)throw new Error('판 정보가 이상해요');if(done)return;done=1;clearTimeout(to);S.busy=0;S.srv=1;S.run=d.id;go(d.layout)})
      .catch(function(e){if(done)return;done=1;clearTimeout(to);S.busy=0;if(noFn(e)){S.srv=0;go(localLayout());return}
        S.err=(e&&e.message)||'기록 서버 오류';go(localLayout());o.toast('연습 판으로 시작해요 ('+S.err+')')})}else{S.busy=0;go(localLayout())}}
  function saveLocal(s){try{var k='db-toss-best',v=JSON.parse(localStorage.getItem(k)||'{}');if(v.d!==kday()){v.d=kday();v.day=0}v.day=Math.max(v.day||0,s);v.all=Math.max(v.all||0,s);localStorage.setItem(k,JSON.stringify(v));return v}catch(e){return {}}}
  function finish(){S.st='done';$('tgCb').hidden=true;hint('');SND.end();var s=S.score,lv=saveLocal(s);
    var base='<div class="big">'+s+'<span style="font-size:18px">점</span></div><p style="text-align:center">10개 중 <b>'+S.hits+'개</b> 골인 · 최고 '+S.bestc+'연속</p>';
    var btns='<div class="tgrow"><button class="tgbtn" data-tg="board">🏆 등수판</button><button class="tgbtn p" data-tg="again">한 판 더</button></div>';
    if(!(sb&&S.srv===1&&S.run)){card('<h2>끝!</h2>'+base+'<div class="tgrk"><div><small>오늘 내 최고</small><b>'+(lv.day||s)+'</b></div><div><small>내 최고</small><b>'+(lv.all||s)+'</b></div></div><p>'+(S.err?'이번 판은 등수판에 기록되지 않았어요. ('+esc(S.err)+')':sb?'등수판은 곧 열려요. 지금은 이 폰에만 기록이 남아요.':'입장하면 등수판에 이름이 올라가요.')+'</p>'+btns);return}
    card('<h2>끝!</h2>'+base+'<p style="text-align:center">기록 올리는 중…</p>');
    sb.rpc('toss_finish',{run_:S.run,throws_:S.throws}).then(function(r){if(r.error)throw r.error;var d=r.data||{};S.board={};
      var nb=!!d.new_best_today,top=d.day_rank===1,gap=(d.day_top||0)-(d.day_best||0),newTop=nb&&top;
      card('<h2>'+(newTop?'🥇 오늘 1등 기록!':nb?'🎉 오늘 내 최고 기록!':'끝!')+'</h2><p style="text-align:center;margin:0">이번 판</p><div class="big">'+d.score+'<span style="font-size:18px">점</span></div><p style="text-align:center">10개 중 <b>'+d.hits+'개</b> 골인 · 최고 '+d.combo+'연속</p>'+
        (nb?'':'<p style="text-align:center">오늘 내 최고는 <b>'+d.day_best+'점</b>이고, 등수는 그 점수로 매겨요.</p>')+
        '<div class="tgrk"><div><small>오늘</small><b>'+d.day_rank+'등</b></div><div><small>이번 주</small><b>'+d.week_rank+'등</b></div><div><small>전체</small><b>'+d.all_rank+'등</b></div></div>'+
        '<p style="text-align:center">'+(top?(newTop&&d.day_n>1?'광장에 1등 소식을 알렸어요. 누가 따라잡을까요?':'지금 오늘 1등이에요.'):'오늘 1등('+(d.day_top||0)+'점)까지 <b>'+gap+'점</b> 남았어요.')+'</p>'+btns);
      if(newTop&&o.announce)o.announce('🗑️ 쓰레기통 던지기 오늘 1등! '+d.score+'점')}).catch(function(e){
      card('<h2>끝!</h2>'+base+'<p style="text-align:center;color:#E0527A">기록하지 못했어요. '+esc((e&&e.message)||'')+'</p>'+btns)})}

  /* 등수판 */
  function nm(u){return u===uid?o.nick(u)+' (나)':o.nick(u)}
  function nmw(u){var w=o.who?o.who(u):{};return nm(u)+(w.biz?' · '+w.biz:'')}
  function getBoard(p){var c=S.board[p];if(c&&Date.now()-c.t<20000)return Promise.resolve(c.d);
    return sb.rpc('toss_board',{period_:p}).then(function(r){if(r.error)throw r.error;S.srv=1;S.board[p]={t:Date.now(),d:r.data||{}};return r.data||{}})}
  function board(p){S.tab=p||S.tab;var back=S.st==='done'?'<button class="tgbtn" data-tg="result">‹ 결과로</button>':'<button class="tgbtn" data-tg="intro">‹ 돌아가기</button>';
    var tabs='<div class="tgtabs">'+[['day','오늘'],['week','이번 주'],['all','전체']].map(function(x){return '<button data-tgt="'+x[0]+'" class="'+(x[0]===S.tab?'on':'')+'">'+x[1]+'</button>'}).join('')+'</div>';
    S.prev=S.prev||$('tgCard').innerHTML;
    if(!sb||S.srv===0){var lv=saveLocal(0);card('<h2>🏆 등수판</h2><p>'+(sb?'등수판은 곧 열려요(서버 준비 중). 지금은 이 폰 기록만 보여요.':'입장한 회원끼리 등수를 겨뤄요.')+'</p><div class="tgrk"><div><small>오늘 내 최고</small><b>'+(lv.day||0)+'</b></div><div><small>내 최고</small><b>'+(lv.all||0)+'</b></div></div>'+back);return}
    card('<h2>🏆 등수판</h2>'+tabs+'<p>불러오는 중…</p>'+back);
    getBoard(S.tab).then(function(d){var top=d.top||[],me=d.me;
      var li=top.map(function(x){var md=x.r===1?'🥇':x.r===2?'🥈':x.r===3?'🥉':x.r;var w=o.who?o.who(x.u):{},sub=[w.biz?'🏢 '+w.biz:'',w.reg?'📍'+w.reg:''].filter(Boolean).join(' · ');return '<li class="'+(x.u===uid?'me':'')+'"><span class="n">'+md+'</span><span class="nm">'+esc(nm(x.u))+(sub?'<small>'+esc(sub)+'</small>':'')+'</span><span class="s">'+x.s+'</span></li>'}).join('');
      card('<h2>🏆 등수판</h2>'+tabs+(top.length?'<ul class="tgl">'+li+'</ul>':'<p>아직 기록이 없어요. 첫 1등이 되어 보세요!</p>')+
        '<div class="tgmy"><span>내 등수</span><span>'+(me?me.r+'등 · '+me.s+'점':'아직 기록 없음')+' / '+(d.n||0)+'명</span></div>'+back)}).catch(function(e){
      if(noFn(e)){S.srv=0;board(S.tab);return}card('<h2>🏆 등수판</h2>'+tabs+'<p>불러오지 못했어요. 잠시 뒤 다시 해 주세요.</p>'+back)})}
  function intro(){S.st='intro';$('tgHud').hidden=true;$('tgCb').hidden=true;hint('');S.lay=S.lay||localLayout();S.i=0;S.bag=null;S.prev=null;draw();
    var rules='<p>봉투를 <b>위로 쓱 밀어서</b> 던져요. 빨리 밀수록 멀리, 옆으로 비스듬히 밀면 옆으로 가요.</p><p>봉투는 10개. 쓰레기통이 점점 멀어지고 <b>바람</b>이 바뀌어요. <b>연속으로 넣으면</b> 점수가 커지고, 정중앙은 1.5배!</p>';
    card('<h2>🗑️ 쓰레기통 던지기</h2>'+rules+'<div id="tgTop"></div><button class="tgbtn p" data-tg="start">시작하기</button><button class="tgbtn" data-tg="board">🏆 등수판 보기</button>');
    if(sb&&S.srv!==0)getBoard('day').then(function(d){var t=(d.top||[])[0],me=d.me,el=$('tgTop');if(!el)return;
      el.innerHTML='<div class="tgtop3">'+(t?'오늘 1등 <b>'+esc(nmw(t.u))+'</b> '+t.s+'점'+(me?' · 내 오늘 '+me.r+'등 '+me.s+'점':' · 나는 아직 기록 없음'):'오늘 아직 아무도 안 했어요. 첫 1등 자리가 비었어요!')+'</div>'}).catch(function(e){if(noFn(e))S.srv=0})}
  root.addEventListener('click',function(e){var b=e.target.closest('[data-tg],[data-tgt],#tgX,#tgSnd,#tgRk');if(!b)return;
    if(b.id==='tgX'){close();return}if(b.id==='tgSnd'){snd=!snd;localStorage.setItem('db-toss-snd',snd?'1':'0');sndBtn();if(snd)SND.miss();return}
    if(b.id==='tgRk'){if(S.st==='play'||S.st==='fly'||S.st==='wait'){o.toast('판이 끝나면 볼 수 있어요');return}if(S.st==='done'&&!S.prev)S.prev=$('tgCard').innerHTML;board();return}
    if(b.hasAttribute('data-tgt')){board(b.getAttribute('data-tgt'));return}
    var k=b.getAttribute('data-tg');if(k==='start'||k==='again'){if(S.busy)return;S.prev=null;start()}else if(k==='board'){S.prev=$('tgCard').innerHTML;board()}else if(k==='result'){card('');$('tgCard').innerHTML=S.prev||'';S.prev=null}else if(k==='intro')intro()});
  var ro=window.ResizeObserver?new ResizeObserver(function(){size()}):null;if(ro)ro.observe(root);else window.addEventListener('resize',size);
  function close(){S.alive=false;cancelAnimationFrame(S.raf);if(ro)ro.disconnect();else window.removeEventListener('resize',size);try{if(AC)AC.close()}catch(e){}root.remove();if(o.onClose)o.onClose()}
  S.alive=true;size();intro();
  return {close:close,_s:S,_land:land,_pts:pts,_throw:throwBag};
};
})();

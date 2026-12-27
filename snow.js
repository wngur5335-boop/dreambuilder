/* 청소업 드림빌더 · 광장 눈싸움 (snow.js)
   오른쪽 아래 '❄️ 눈 던지기'를 꾹 누른 채 끌어서 조준(위로 끌면 멀리, 옆으로 끌면 방향), 손을 떼면 던져요.
   파란 동그라미(떨어질 자리) 안에 있는 사람만 맞아요. 맞았는지는 맞은 사람 화면이 자기 위치로 판정해 서버(snow_got)에 알려요.
   30초 안에 5번 맞으면 눈사람 → 내 사무실 앞으로, 마지막 눈덩이를 던진 사람이 코인 100(모자라면 남은 전부)을 가져가요(서버 snowball.sql). */
(function(){
var X=null,BTN=null,TIP=null,CHIP=null,OV=null,AIM=null,CHK=0,HB=0,LAST=0,INIT=0,HEARD={},HITS=[],NOSQL=0,KO=0;
var HITR=1.0,D0=7,DMIN=1.5,DMAX=14,K=.045;
function $(i){return document.getElementById(i)}
function W(){return X.W()}
function me(){return X.meId()}
function S(){return W().S||67.5}
function mid(){return document.querySelector('.wmid')}
function esc(s){return X.esc(s)}
function pos(u){var R=W().R,p=null;try{p=R&&R.where&&R.where(u)}catch(e){}if(p)return p;if(u===me())return W().me;var m=X.online()[u];return m&&m.x!=null?{x:+m.x,y:+m.y}:null}
function dist(a,b){var s=S()/100;return Math.hypot((a.x-b.x)*s,(a.y-b.y)*s)}
function here(u){var m=X.online()[u];return !!(m&&m.w)}
function R(){return W().R}
function call(f,u,op){var r=R();if(r&&r[f])try{return r[f](u,op)}catch(e){}return 0}
function send(p){var ch=X.ch();if(!ch||!X.ready())return;try{ch.send({type:'broadcast',event:'sb',payload:p})}catch(e){}}
function noFn(e){var m=String(e&&(e.message||e.code)||'');return !!e&&(e.code==='PGRST202'||/Could not find the function|schema cache/i.test(m))}
function vib(p){try{if(navigator.vibrate)navigator.vibrate(p)}catch(e){}}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function seenKey(){return 'db-snseen-'+(X.uid()||'g')}

function css(){if($('snCss'))return;var s=document.createElement('style');s.id='snCss';s.textContent=
'.snp{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);font-size:15px;font-weight:900;color:#1E5AA8;white-space:nowrap;text-shadow:0 1px 0 #fff,0 0 6px #fff;pointer-events:none;animation:snUp 1.15s ease-out forwards;z-index:3}@keyframes snUp{0%{opacity:0;transform:translate(-50%,6px) scale(.5)}18%{opacity:1;transform:translate(-50%,-6px) scale(1.15)}100%{opacity:0;transform:translate(-50%,-40px) scale(.95)}}'+
'.snm{display:inline-block;margin-top:2px;padding:2px 9px;border-radius:999px;background:#fff;color:#1E5AA8;font-size:12px;font-weight:800;line-height:1.45;box-shadow:0 2px 8px rgba(30,90,168,.25);animation:snBob 1s ease-in-out infinite alternate}@keyframes snBob{from{transform:translateY(0)}to{transform:translateY(-3px)}}'+
'.snb2{position:absolute;z-index:6;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#DDEBFF 70%,#B9D3F2);box-shadow:0 2px 4px rgba(30,60,110,.3);pointer-events:none;transition:left .52s linear,top .52s cubic-bezier(.3,-.9,.7,.2)}'+
'.snb2.pop{transition:none;animation:snPop .38s ease-out forwards}@keyframes snPop{to{transform:scale(3.2);opacity:0}}.sna2{position:absolute;z-index:5;border-radius:50%;border:2.5px solid #5AB0FF;background:rgba(191,224,255,.3);transform:translate(-50%,-50%);pointer-events:none}.sna2.hot{border-color:#FF6B6B;background:rgba(255,107,107,.18)}'+
'.pp.snw .fig{filter:brightness(calc(1 + var(--sn,.2)*.7)) saturate(calc(1 - var(--sn,.2)*.75))}.pp.snm2 .fig{opacity:.18}.pp .snman{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);font-size:42px;line-height:1;pointer-events:none;animation:snIn .35s cubic-bezier(.2,1.5,.4,1)}@keyframes snIn{from{transform:translateX(-50%) scale(.2)}to{transform:translateX(-50%) scale(1)}}'+
'.snbt{position:absolute;right:16px;bottom:34px;z-index:30001;width:88px;height:88px;border-radius:50%;border:0;padding:0;font:inherit;color:#0F3D73;background:radial-gradient(circle at 35% 28%,#FFFFFF,#E4F1FF 52%,#9CC7F2);box-shadow:0 10px 24px rgba(30,90,168,.35),inset 0 -6px 0 rgba(30,90,168,.16),inset 0 2px 0 #fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;touch-action:none;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;animation:snBi .35s ease-out}'+
'@keyframes snBi{from{transform:scale(.6);opacity:0}to{transform:scale(1);opacity:1}}.snbt span{font-size:32px;line-height:1;pointer-events:none}.snbt em{font-style:normal;font-size:12px;font-weight:900;letter-spacing:-.3px;pointer-events:none}.snbt.on{transform:scale(1.08);box-shadow:0 0 0 6px rgba(90,176,255,.35),0 10px 24px rgba(30,90,168,.35)}.snbt.cool span{opacity:.45}'+
'.sntip{position:absolute;right:12px;bottom:132px;z-index:30001;padding:7px 11px;border-radius:12px;background:rgba(15,32,58,.82);color:#fff;font-size:12px;font-weight:700;line-height:1.4;text-align:center;pointer-events:none;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}.sntip b{color:#9FD3FF}.sntip.hot b{color:#FFB4B4}'+
'.snc{position:absolute;left:50%;top:12px;transform:translateX(-50%);z-index:30002;max-width:92%;padding:9px 16px;border-radius:999px;background:rgba(255,255,255,.96);color:#14243B;box-shadow:0 8px 24px rgba(20,36,59,.22);font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;animation:snCi .3s ease-out;pointer-events:none}.snc i{font-style:normal;color:#1E6FD9}'+
'@keyframes snCi{from{opacity:0;transform:translate(-50%,-10px)}to{opacity:1;transform:translate(-50%,0)}}'+
'.snov{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);z-index:30002;width:min(90%,340px);border-radius:24px;padding:16px 16px 14px;text-align:center;color:#111827;box-shadow:0 22px 60px rgba(0,0,0,.35);animation:snOp .45s cubic-bezier(.2,1.4,.4,1)}'+
'@keyframes snOp{from{opacity:0;transform:translate(-50%,30px) scale(.85)}to{opacity:1;transform:translate(-50%,0) scale(1)}}.snov.fade{animation:snOo .4s ease-in forwards}@keyframes snOo{to{opacity:0;transform:translate(-50%,16px) scale(.97)}}'+
'.snov .big{font-size:40px;line-height:1;display:block;margin:-38px auto 6px;width:64px;height:64px;padding-top:12px;box-sizing:border-box;border-radius:50%;background:#fff;box-shadow:0 6px 16px rgba(0,0,0,.18)}.snov h3{margin:0;font-size:20px;letter-spacing:-.4px}.snov p{margin:6px 0 0;font-size:13.5px;color:#4B5563;line-height:1.5}'+
'.snov .coin{display:inline-flex;align-items:center;gap:6px;margin-top:12px;padding:8px 14px;border-radius:999px;font-weight:900;font-size:17px;font-variant-numeric:tabular-nums}.snov.win{background:linear-gradient(#EEF7FF,#fff 60%)}.snov.win .coin{background:#FEF3C7;color:#92400E}.snov.lose{background:linear-gradient(#EEF2F7,#fff 60%)}.snov.lose .coin{background:#FEE2E2;color:#B91C1C}.snov .coin.zero{background:#F3F4F6;color:#4B5563;font-size:14px}'+
'.snov .bar2{height:5px;border-radius:4px;background:#E5E7EB;margin-top:14px;overflow:hidden}.snov .bar2 i{display:block;height:100%;width:0;background:#6B7280;animation:snFill var(--d,2.6s) linear forwards}@keyframes snFill{to{width:100%}}';
document.head.appendChild(s)}

/* 광장에 있어요 신호(40초마다) + 내가 눈사람이 된 기록 확인 */
function beat(){if(!X.ready()||!W().on||document.hidden)return Promise.resolve(null);
  return X.rpc('snow_here').then(function(r){if(r.error){if(noFn(r.error))NOSQL=1;return null}NOSQL=0;var d=r.data||{};if(d.coins!=null)X.setCoins(+d.coins);
    var L=d.lost,seen=+(localStorage.getItem(seenKey())||0);if(L&&+L.id>seen){localStorage.setItem(seenKey(),String(L.id));if(!KO)die(L,+L.ago||0)}return d},function(){return null})}

/* 버튼 */
function check(){if(!X)return;var m=mid();if(!W().on||!m||!R()||!R().snow){if(BTN){BTN.remove();BTN=null}aimEnd();return}
  if(!BTN||!m.contains(BTN)){if(BTN)BTN.remove();BTN=document.createElement('button');BTN.className='snbt';BTN.id='snB';BTN.setAttribute('aria-label','눈 던지기, 꾹 누르고 끌어서 조준');BTN.innerHTML='<span>❄️</span><em>눈 던지기</em>';
    BTN.addEventListener('pointerdown',down);BTN.addEventListener('pointermove',move);BTN.addEventListener('pointerup',up);BTN.addEventListener('pointercancel',function(){aimEnd()});BTN.addEventListener('contextmenu',function(e){e.preventDefault()});m.appendChild(BTN)}}

/* 조준: 카메라가 보는 쪽이 앞. 위로 끌면 멀리, 옆으로 끌면 방향 */
function frame(){var f=R()&&R().camDir?R().camDir():{fx:0,fz:-1};return {fx:f.fx,fz:f.fz,rx:-f.fz,rz:f.fx}}
function aimPt(){var mp=pos(me());if(!mp||!AIM)return null;var s=S()/100,fw=clamp(D0-AIM.dy*K,DMIN,DMAX),sd=AIM.dx*K,f=AIM.f;var wx=f.fx*fw+f.rx*sd,wz=f.fz*fw+f.rz*sd,l=Math.hypot(wx,wz);if(l>DMAX){wx*=DMAX/l;wz*=DMAX/l;l=DMAX}
  return {x:clamp(mp.x+wx/s,0,100),y:clamp(mp.y+wz/s,0,100),d:l}}
function inRing(p){var hit=null;Object.keys(X.online()).forEach(function(u){if(hit||u===me()||!here(u))return;var q=pos(u);if(q&&dist(q,p)<=HITR)hit=u});return hit}
function down(e){e.preventDefault();if(KO){X.toast('눈사람이 됐어요. 잠깐만요');return}try{BTN.setPointerCapture(e.pointerId)}catch(_){}AIM={sx:e.clientX,sy:e.clientY,dx:0,dy:0,t:Date.now(),f:frame()};BTN.classList.add('on');vib(8);show()}
function move(e){if(!AIM)return;AIM.dx=e.clientX-AIM.sx;AIM.dy=e.clientY-AIM.sy;show()}
function show(){var p=aimPt();if(!p)return;AIM.p=p;var who=inRing(p);call('snowAim',me(),{x:p.x,y:p.y,r:HITR,hot:!!who});
  var m=mid();if(!TIP&&m){TIP=document.createElement('div');TIP.className='sntip';m.appendChild(TIP)}if(TIP){TIP.className='sntip'+(who?' hot':'');TIP.innerHTML=(who?'<b>🎯 '+esc(X.wName(who))+'</b>':'<b>'+p.d.toFixed(1)+'m</b>')+'<br>끌어서 조준 · 손 떼면 던져요'}}
function up(){if(!AIM)return;var p=AIM.p||aimPt();aimEnd();if(p)fire(p)}
function aimEnd(){if(AIM)AIM=null;call('snowAim',me(),null);if(BTN)BTN.classList.remove('on');if(TIP){TIP.remove();TIP=null}}

/* 던지기: 내 화면은 바로 던지고, 서버에서 눈덩이 번호를 받아 다른 화면에 보내요 */
function fire(p){var now=Date.now();if(now-LAST<650){if(BTN){BTN.classList.add('cool');setTimeout(function(){BTN&&BTN.classList.remove('cool')},250)}return}LAST=now;
  var x=+p.x.toFixed(2),y=+p.y.toFixed(2);call('snow',me(),{x:x,y:y});
  if(!X.ready())return;
  var go=function(id){send({s:'sb',u:me(),x:x,y:y,id:id||null})};
  if(NOSQL){go(null);return}
  X.rpc('snow_throw').then(function(r){if(r.error){if(noFn(r.error)){NOSQL=1;go(null);return}var m=String(r.error.message||'');if(/광장에/.test(m))beat();X.toast(m.length<60?m:'지금은 던질 수 없어요');return}go(r.data)},function(){go(null)})}

/* 다른 화면에서 온 신호 */
function hear(p){if(!p||typeof p.u!=='string'||!W().on)return;var u=p.u,mi=me();
  if(p.s==='sb'){var now=Date.now();if(now-(HEARD[u]||0)<350)return;HEARD[u]=now;var x=+p.x,y=+p.y;if(!isFinite(x)||!isFinite(y))return;x=clamp(x,0,100);y=clamp(y,0,100);
    var ms=call('snow',u,{x:x,y:y})||700,id=p.id!=null&&isFinite(+p.id)?+p.id:null;
    if(u!==mi)setTimeout(function(){land(u,x,y,id)},ms);return}
  if(p.s==='sg'){var n=clamp(+p.n||0,0,5),ko=!!p.ko;if(u===mi)return;call('snowHit',u,{n:n,ko:ko,hold:ko&&!!p.srv});
    if(p.by===mi){if(ko){if(p.srv)win(u,+p.l||0,p.why);else chip('⛄ '+esc(X.wName(u))+'님을 눈사람으로 만들었어요')}else chip('🎯 맞혔어요! '+esc(X.wName(u))+'님 <i>'+n+'/5</i>')}
    else if(ko)X.log(X.wName(typeof p.by==='string'?p.by:'')+'님이 '+X.wName(u)+'님을 눈사람으로 만들었어요 ⛄');return}
  if(p.s==='home'&&u!==mi){var hx=+p.x,hy=+p.y;call('snowHit',u,{clear:true});var r=R();if(r&&r.go&&isFinite(hx)&&isFinite(hy))r.go(u,clamp(hx,0,100),clamp(hy,0,100),true)}}

/* 눈덩이가 떨어진 자리에 내가 있었나: 내 화면이 판정해서 서버에 알려요 */
function land(by,x,y,id){if(KO||!W().on)return;var mp=pos(me());if(!mp||dist(mp,{x:x,y:y})>HITR)return;vib(30);
  if(!X.ready())return;
  if(id==null||NOSQL){HITS=HITS.filter(function(t){return Date.now()-t<30000});HITS.push(Date.now());var n=Math.min(5,HITS.length),ko=n>=5;if(ko)HITS=[];call('snowHit',me(),{n:n,ko:ko});send({s:'sg',u:me(),by:by,n:n,ko:ko});chip(ko?'⛄ 눈사람이 됐어요! '+esc(X.wName(by))+'님 솜씨예요':'❄️ '+esc(X.wName(by))+'님에게 맞았어요 <i>'+n+'/5</i>');return}
  X.rpc('snow_got',{th:id}).then(function(r){if(r.error){if(noFn(r.error))NOSQL=1;return}var d=r.data||{};
    if(!d.ok){if(d.why==='shield')chip('🛡️ 보호 중이라 안 셌어요');else if(d.why==='cool')chip('이 대표님에게는 30분 동안 안 세요');return}
    var n=+d.n||0;send({s:'sg',u:me(),by:by,n:n,ko:!!d.ko,l:+d.loot||0,why:d.why||null,srv:1});
    if(d.ko){if(d.coins!=null)X.setCoins(+d.coins);beat()}
    else{call('snowHit',me(),{n:n});chip('❄️ '+esc(X.wName(by))+'님에게 맞았어요 <i>'+n+'/5</i> · 30초 안에 5번이면 눈사람')}},function(){})}

function chip(html){var m=mid();if(!m)return;if(CHIP)CHIP.remove();var c=document.createElement('div');c.className='snc';c.innerHTML=html;m.appendChild(c);CHIP=c;clearTimeout(chip.t);chip.t=setTimeout(function(){if(CHIP===c){c.remove();CHIP=null}},3200)}
function ov(cls,html,ms,after){var m=mid();if(!m)return;if(OV)OV.remove();var o=document.createElement('div');o.className='snov '+cls;o.innerHTML=html;o.style.setProperty('--d',(ms/1000)+'s');m.appendChild(o);OV=o;
  setTimeout(function(){if(OV!==o)return;o.classList.add('fade');setTimeout(function(){if(OV===o){o.remove();OV=null}if(after)after()},400)},ms)}
function win(u,loot,why){beat();var nm=esc(X.wName(u));X.emo('🏆');
  ov('win','<span class="big">🏆</span><h3>눈사람으로 만들었어요!</h3><p>'+nm+'님은 사무실로 돌아갔어요.</p>'+(loot>0?'<span class="coin">🪙 +'+loot+' 코인</span>':'<span class="coin zero">'+(why==='cap'?'오늘 코인 가져오기 10번을 다 썼어요':why==='empty'?'상대에게 남은 코인이 없었어요':'이번엔 코인을 못 가져왔어요')+'</span>')+'<p style="font-size:12px;margin-top:10px">같은 대표님은 30분 뒤에 다시 눈사람으로 만들 수 있어요</p>',3200)}

/* 내가 눈사람이 됐을 때: 잠깐 눈사람 → 내 사무실 앞으로 */
function die(L,ago){KO=1;aimEnd();if(CHIP){CHIP.remove();CHIP=null}X.fishStop();X.closeSheet();var by=L&&L.by,nm=esc(by?X.wName(by):'다른 대표님'),loot=+(L&&L.loot)||0,fresh=ago<25;
  if(fresh){call('snowHit',me(),{n:5,ko:true,hold:true});vib([60,60,120])}
  ov('lose','<span class="big">⛄</span><h3>'+(fresh?'눈사람이 됐어요…':'자리를 비운 사이 눈사람이 됐어요')+'</h3><p>'+nm+'님에게 5번 맞았어요.<br>잠시 뒤 내 사무실 앞으로 돌아가요.</p>'+(loot>0?'<span class="coin">🪙 −'+loot+' 코인</span>':'<span class="coin zero">남은 코인이 없어서 잃은 코인은 없어요</span>')+'<div class="bar2"><i></i></div>',fresh?2600:1200,goHome)}
function goHome(){var h=X.home()||{x:50,y:50};W().me.x=h.x;W().me.y=h.y;var r=R();if(r&&r.go)r.go(me(),h.x,h.y,true);call('snowHit',me(),{clear:true});X.track();send({s:'home',u:me(),x:h.x,y:h.y});KO=0;HITS=[];
  ov('lose','<span class="big">🏠</span><h3>사무실에서 녹았어요</h3><p>5분 동안은 맞아도 안 세요.<br>내가 먼저 던지면 보호가 풀려요.</p>',2600)}

function leave(){aimEnd();if(BTN){BTN.remove();BTN=null}if(CHIP){CHIP.remove();CHIP=null}if(OV){OV.remove();OV=null}}
function init(api){X=api;css();check();beat();if(INIT)return;INIT=1;CHK=setInterval(check,1500);HB=setInterval(beat,40000);document.addEventListener('visibilitychange',function(){if(!document.hidden)beat()})}
window.DBSnow={init:init,hear:hear,leave:leave,beat:beat,aim:function(dx,dy){AIM={sx:0,sy:0,dx:dx,dy:dy,t:Date.now(),f:frame()};show()},release:function(){up()}};
})();

/* 청소업 드림빌더 · 광장 한판 붙기 (brawl.js)
   대표님 캐릭터를 눌러 '👊 한판 붙기' → 오른쪽 아래 주먹 버튼으로 다가가서 때려요. 맞으면 바로 반격할 수 있어요.
   체력·데미지·쓰러짐·코인 이동은 서버(brawl_here·brawl_hit, brawl.sql)가 정해요. 화면은 보여 주기만 해요.
   쓰러지면 만화처럼 벌러덩 → 내 사무실 앞으로 돌아가요. 이긴 사람이 코인 100개(모자라면 남은 코인 전부)를 가져가요. */
(function(){
var X=null,F=null,HUD=null,BTN=null,OV=null,HB=0,NOSQL=0,KO=0,LAST=0,WAITT=0,INIT=0;
var REACH=1.75;
function $(i){return document.getElementById(i)}
function W(){return X.W()}
function me(){return X.meId()}
function S(){return W().S||67.5}
function mid(){return document.querySelector('.wmid')}
function esc(s){return X.esc(s)}
function pos(u){var R=W().R,p=null;try{p=R&&R.where&&R.where(u)}catch(e){}if(p)return p;if(u===me())return W().me;var m=X.online()[u];return m&&m.x!=null?{x:+m.x,y:+m.y}:null}
function dist(a,b){var s=S()/100;return Math.hypot((a.x-b.x)*s,(a.y-b.y)*s)}
function here(u){var m=X.online()[u];return !!(m&&m.w)}
function fx(u,st,op){var R=W().R;if(R&&R.brawl)try{R.brawl(u,st,op)}catch(e){}}
function send(p){var ch=X.ch();if(!ch||!X.ready())return;try{ch.send({type:'broadcast',event:'bw',payload:p})}catch(e){}}
function noFn(e){var m=String(e&&(e.message||e.code)||'');return !!e&&(e.code==='PGRST202'||/Could not find the function|schema cache/i.test(m))}
function errMsg(e){if(noFn(e))return X.isAdmin()?'수파베이스에서 brawl.sql을 Run하면 한판 붙기가 열려요':'한판 붙기는 서버 준비가 끝나면 열려요';var m=String(e&&e.message||'');return m&&m.length<80?m:'지금은 때릴 수 없어요'}
function vib(p){try{if(navigator.vibrate)navigator.vibrate(p)}catch(e){}}

function css(){if($('bwCss'))return;var s=document.createElement('style');s.id='bwCss';s.textContent=
'.bwp{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);font:900 18px/1 inherit;color:#fff;-webkit-text-stroke:1px rgba(120,20,20,.55);text-shadow:0 2px 0 #B3261E,0 4px 10px rgba(0,0,0,.35);white-space:nowrap;pointer-events:none;animation:bwUp 1.1s cubic-bezier(.2,.8,.3,1) forwards;z-index:3}'+
'.bwp.crit{font-size:24px;color:#FFE066;text-shadow:0 2px 0 #C2410C,0 4px 12px rgba(0,0,0,.4)}.bwp.crit::after{content:" 크리티컬!";font-size:12px;letter-spacing:-.3px}'+
'@keyframes bwUp{0%{opacity:0;transform:translate(-50%,8px) scale(.6)}15%{opacity:1;transform:translate(-50%,-6px) scale(1.15)}30%{transform:translate(-50%,-10px) scale(1)}100%{opacity:0;transform:translate(-50%,-44px) scale(.95)}}'+
'.bwhp{width:58px;height:7px;margin:3px auto 0;border-radius:6px;background:rgba(20,24,32,.55);box-shadow:0 0 0 1.5px rgba(255,255,255,.85);overflow:hidden}.bwhp i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#22C55E,#86EFAC);transition:width .25s ease-out}.bwhp.low i{background:linear-gradient(90deg,#EF4444,#FCA5A5)}'+
'.bwko{display:inline-block;margin-top:2px;padding:2px 8px;border-radius:999px;background:#1F2937;color:#FDE68A;font:900 12px/1.4 inherit;letter-spacing:.5px;animation:bwKo 1s ease-in-out infinite alternate}@keyframes bwKo{from{transform:rotate(-6deg) scale(1)}to{transform:rotate(6deg) scale(1.08)}}'+
'.pp .fig{transition:transform .25s}.pp.bwpu .fig{animation:bwPu .3s ease-out}.pp.bwhu .fig{animation:bwHu .42s ease-out}.pp.bwk .fig{transform:rotate(-90deg) translateX(-30%);filter:grayscale(.3)}.pp .bwp{bottom:90%}'+
'@keyframes bwPu{40%{transform:translateY(-3px) scale(1.12) rotate(-8deg)}}@keyframes bwHu{20%{transform:translateX(-4px) rotate(-10deg)}45%{transform:translateX(4px) rotate(8deg)}70%{transform:translateX(-2px) rotate(-4deg)}}'+
'.bwh{position:absolute;left:50%;top:10px;transform:translateX(-50%);z-index:30001;width:min(94%,420px);border-radius:20px;padding:10px 12px 9px;background:rgba(17,22,33,.8);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:#fff;box-shadow:0 10px 28px rgba(0,0,0,.28);animation:bwIn .3s ease-out;user-select:none;-webkit-user-select:none}'+
'@keyframes bwIn{from{opacity:0;transform:translate(-50%,-10px)}to{opacity:1;transform:translate(-50%,0)}}'+
'.bwrow{display:grid;grid-template-columns:1fr 34px 1fr;align-items:center;gap:6px}.bws b{display:flex;align-items:center;gap:4px;font-size:13px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.bws.op b{justify-content:flex-end}'+
'.bws small{display:block;font-size:11px;opacity:.75;margin-top:2px;font-variant-numeric:tabular-nums}.bws.op small{text-align:right}'+
'.bwbar{height:11px;border-radius:8px;background:rgba(255,255,255,.14);overflow:hidden;margin-top:4px;box-shadow:inset 0 1px 2px rgba(0,0,0,.35)}.bwbar i{display:block;height:100%;width:100%;border-radius:8px;background:linear-gradient(90deg,#22C55E,#4ADE80);transition:width .3s ease-out}'+
'.bws.op .bwbar{transform:scaleX(-1)}.bwbar.low i{background:linear-gradient(90deg,#EF4444,#F87171)}.bwbar.hit{animation:bwBar .3s}@keyframes bwBar{30%{box-shadow:0 0 0 2px #FDE68A}}'+
'.bwvs{text-align:center;font:900 italic 15px/1 inherit;color:#FDE68A;text-shadow:0 2px 0 #B45309}'+
'.bwm{margin:7px 0 0;font-size:12px;text-align:center;opacity:.9;min-height:16px}.bwm.warn{color:#FCA5A5;opacity:1;font-weight:700}'+
'.bwx{position:absolute;right:-6px;top:-8px;width:28px;height:28px;border-radius:50%;border:0;background:#fff;color:#111827;font-size:13px;font-weight:800;box-shadow:0 3px 10px rgba(0,0,0,.25)}'+
'.bwb{position:absolute;right:16px;bottom:34px;z-index:30001;width:96px;height:96px;border-radius:50%;border:0;padding:0;font:inherit;color:#fff;background:radial-gradient(circle at 35% 30%,#FF8A80,#E53935 55%,#B71C1C);box-shadow:0 10px 24px rgba(183,28,28,.45),inset 0 -6px 0 rgba(0,0,0,.18),inset 0 2px 0 rgba(255,255,255,.35);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;touch-action:manipulation;-webkit-tap-highlight-color:transparent;animation:bwIn2 .3s ease-out}'+
'@keyframes bwIn2{from{transform:scale(.6);opacity:0}to{transform:scale(1);opacity:1}}.bwb span{font-size:38px;line-height:1;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}.bwb em{font-style:normal;font-size:13px;font-weight:900;letter-spacing:-.2px}'+
'.bwb:active,.bwb.tap{transform:scale(.9);box-shadow:0 4px 12px rgba(183,28,28,.45),inset 0 -2px 0 rgba(0,0,0,.18)}.bwb[disabled]{filter:grayscale(.7);opacity:.7}'+
'.wmid.bwflash::after{content:"";position:absolute;inset:0;z-index:30000;pointer-events:none;background:radial-gradient(circle,rgba(239,68,68,0) 45%,rgba(239,68,68,.45));animation:bwFl .35s ease-out forwards}@keyframes bwFl{from{opacity:1}to{opacity:0}}'+
'.bwov{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);z-index:30002;width:min(90%,340px);border-radius:24px;padding:16px 16px 14px;text-align:center;background:#fff;color:#111827;box-shadow:0 22px 60px rgba(0,0,0,.35);animation:bwPop .45s cubic-bezier(.2,1.4,.4,1)}'+
'@keyframes bwPop{from{opacity:0;transform:translate(-50%,30px) scale(.85)}to{opacity:1;transform:translate(-50%,0) scale(1)}}'+
'.bwov .big{font-size:40px;line-height:1;display:block;margin:-38px auto 6px;width:64px;height:64px;padding-top:12px;border-radius:50%;background:#fff;box-shadow:0 6px 16px rgba(0,0,0,.18)}.bwov h3{margin:0;font-size:20px;letter-spacing:-.4px}.bwov p{margin:6px 0 0;font-size:13.5px;color:#4B5563;line-height:1.5}'+
'.bwov .coin{display:inline-flex;align-items:center;gap:6px;margin-top:12px;padding:8px 14px;border-radius:999px;font-weight:900;font-size:17px;font-variant-numeric:tabular-nums}.bwov.win .coin{background:#FEF3C7;color:#92400E}.bwov.lose .coin{background:#FEE2E2;color:#B91C1C}.bwov .coin.zero{background:#F3F4F6;color:#4B5563;font-size:14px}'+
'.bwov.win{background:linear-gradient(#FFFBEB,#fff 60%)}.bwov.lose{background:linear-gradient(#F3F4F6,#fff 60%)}.bwov .bar2{height:5px;border-radius:4px;background:#E5E7EB;margin-top:14px;overflow:hidden}.bwov .bar2 i{display:block;height:100%;width:0;background:#6B7280;animation:bwFill var(--d,2.6s) linear forwards}@keyframes bwFill{to{width:100%}}'+
'.bwov.fade{animation:bwOut .4s ease-in forwards}@keyframes bwOut{to{opacity:0;transform:translate(-50%,16px) scale(.97)}}'+
'.bwgo{display:block;width:100%;margin-top:8px;border:0;border-radius:14px;padding:13px;font:inherit;font-size:15px;font-weight:800;color:#fff;background:linear-gradient(135deg,#EF4444,#B91C1C);box-shadow:0 6px 16px rgba(185,28,28,.3)}.bwgo small{display:block;font-size:11.5px;font-weight:600;opacity:.85;margin-top:2px}.bwgo.off{background:#E5E7EB;color:#6B7280;box-shadow:none}';
document.head.appendChild(s)}

/* 광장에 있어요 신호(40초마다) + 내가 진 기록 확인 */
function seenKey(){return 'db-bwseen-'+(X.uid()||'g')}
function beat(force){if(!X.ready()||!W().on||document.hidden)return Promise.resolve(null);if(!force&&Date.now()-(beat.t||0)<8000)return Promise.resolve(null);beat.t=Date.now();
  return X.rpc('brawl_here').then(function(r){if(r.error){if(noFn(r.error))NOSQL=1;return null}NOSQL=0;var d=r.data||{};if(d.coins!=null)X.setCoins(+d.coins);
    if(F){F.my=d.hp!=null?+d.hp:F.my;draw()}
    var L=d.lost,seen=+(localStorage.getItem(seenKey())||0);
    if(L&&+L.id>seen){localStorage.setItem(seenKey(),String(L.id));if(!KO)die(L,+L.ago||0)}
    return d},function(){return null})}

/* 시작: 프로필 '👊 한판 붙기' */
function start(u){if(!X.ready()){X.toast('입장한 회원끼리만 붙을 수 있어요');return}if(!u||u===me())return;
  if(!here(u)){X.toast('광장에 들어와 있는 대표님하고만 붙을 수 있어요');return}
  if(KO){X.toast('쓰러져 있어요. 잠깐만요');return}
  if(NOSQL){X.toast(errMsg({code:'PGRST202'}));return}
  open(u,0);beat(true).then(function(){if(F&&F.t===u&&!F.moved)punch()})}
function open(u,by){var keep=F&&F.t===u;F={t:u,thp:keep?F.thp:100,my:F?F.my:100,busy:0,moved:0};X.fishStop();draw();msg(by?esc(X.wName(u))+'님이 때렸어요! 주먹으로 반격해요':'가까이 가서 주먹을 눌러요',by?'warn':'')}
function close(){F=null;clearTimeout(WAITT);if(HUD){HUD.remove();HUD=null}if(BTN){BTN.remove();BTN=null}}
function draw(){if(!F){close();return}var m=mid();if(!m)return;
  if(!HUD||!m.contains(HUD)){if(HUD)HUD.remove();HUD=document.createElement('div');HUD.className='bwh';HUD.id='bwH';
    HUD.innerHTML='<div class="bwrow"><div class="bws me"><b>🙂 나</b><div class="bwbar"><i></i></div><small></small></div><div class="bwvs">VS</div><div class="bws op"><b></b><div class="bwbar"><i></i></div><small></small></div></div><p class="bwm"></p><button class="bwx" aria-label="그만하기">✕</button>';
    HUD.querySelector('.bwx').onclick=function(){close()};m.appendChild(HUD)}
  if(!BTN||!m.contains(BTN)){if(BTN)BTN.remove();BTN=document.createElement('button');BTN.className='bwb';BTN.id='bwB';BTN.setAttribute('aria-label','때리기');BTN.innerHTML='<span>👊</span><em>때리기</em>';
    BTN.addEventListener('pointerdown',function(e){e.preventDefault();BTN.classList.add('tap');setTimeout(function(){BTN&&BTN.classList.remove('tap')},120);punch()});m.appendChild(BTN)}
  var bs=HUD.querySelectorAll('.bws');bar(bs[0],F.my);bar(bs[1],F.thp);bs[1].querySelector('b').textContent=X.wName(F.t)+' 🥊'}
function bar(el,hp){hp=Math.max(0,Math.min(100,Math.round(hp)));var b=el.querySelector('.bwbar');b.querySelector('i').style.width=hp+'%';b.classList.toggle('low',hp<=30);var sm=el.querySelector('small');if(sm.textContent!==hp+' / 100'){sm.textContent=hp+' / 100';b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit')}}
function msg(t,c){if(!HUD)return;var p=HUD.querySelector('.bwm');p.innerHTML=t||'';p.className='bwm'+(c?' '+c:'')}

/* 주먹 한 번 */
function punch(){if(!F||KO)return;var t=F.t,now=Date.now();if(F.busy||now-LAST<480)return;
  if(!here(t)){msg('상대 대표님이 광장을 나갔어요','warn');setTimeout(function(){if(F&&F.t===t&&!here(t))close()},1800);return}
  var tp=pos(t),mp=pos(me());if(!tp||!mp)return;var d=dist(tp,mp);
  if(d>REACH){if(now<F.wait)return;var s=S()/100,dx=(mp.x-tp.x)*s,dy=(mp.y-tp.y)*s,l=Math.hypot(dx,dy)||1,k=1.15/l;var gx=tp.x+(mp.x-tp.x)*k,gy=tp.y+(mp.y-tp.y)*k;
    W().me.x=gx;W().me.y=gy;var ms=W().R&&W().R.go?W().R.go(me(),gx,gy):0;X.track();F.moved=1;F.wait=now+Math.min(2600,ms||300);msg('다가가는 중…');clearTimeout(WAITT);WAITT=setTimeout(function(){if(F&&F.t===t){F.wait=0;punch()}},Math.min(2600,(ms||300)+60));return}
  LAST=now;F.busy=1;fx(me(),'punch',{t:t});
  X.rpc('brawl_hit',{t:t}).then(function(r){if(!F||F.t!==t)return;F.busy=0;if(r.error){if(noFn(r.error))NOSQL=1;msg(esc(errMsg(r.error)),'warn');return}
    var x=r.data||{},hp=+x.hp||0;fx(t,'hurt',{from:me(),dmg:+x.dmg,crit:!!x.crit,hp:hp});send({s:'hit',u:me(),t:t,d:+x.dmg,c:x.crit?1:0,hp:hp});F.thp=hp;draw();vib(x.crit?35:15);
    msg(x.crit?'💥 크리티컬! '+x.dmg:'👊 '+x.dmg+' 데미지');
    if(x.ko){fx(t,'ko');send({s:'ko',u:me(),t:t,l:+x.loot||0});if(x.coins!=null)X.setCoins(+x.coins);X.emo('🏆');win(t,+x.loot||0,x.why);setTimeout(function(){fx(t,'up')},9000)}},
    function(){if(F)F.busy=0;msg('연결이 잠깐 끊겼어요. 다시 눌러 주세요','warn')})}

function ov(cls,html,ms,after){var m=mid();if(!m)return;if(OV)OV.remove();var o=document.createElement('div');o.className='bwov '+cls;o.innerHTML=html;o.style.setProperty('--d',(ms/1000)+'s');m.appendChild(o);OV=o;
  setTimeout(function(){if(OV!==o)return;o.classList.add('fade');setTimeout(function(){if(OV===o){o.remove();OV=null}if(after)after()},400)},ms)}
function win(t,loot,why){var nm=esc(X.wName(t));close();
  var coin=loot>0?'<span class="coin">🪙 +'+loot+' 코인</span>':'<span class="coin zero">'+(why==='cap'?'오늘 코인 가져오기 10번을 다 썼어요':why==='empty'?'상대에게 남은 코인이 없었어요':'이번엔 코인을 못 가져왔어요')+'</span>';
  ov('win','<span class="big">🏆</span><h3>이겼어요!</h3><p>'+nm+'님을 쓰러뜨렸어요.<br>'+nm+'님은 사무실로 돌아갔어요.</p>'+coin+'<p style="font-size:12px;margin-top:10px">같은 대표님은 30분 뒤에 다시 붙을 수 있어요</p>',3200)}

/* 내가 쓰러졌을 때: 벌러덩 → 내 사무실 앞으로 */
function die(L,ago){KO=1;close();X.fishStop();X.closeSheet();var by=L&&L.by,nm=esc(by?X.wName(by):'다른 대표님'),loot=+(L&&L.loot)||0,fresh=ago<25;
  if(fresh){fx(me(),'ko');vib([90,60,140])}
  var coin=loot>0?'<span class="coin">🪙 −'+loot+' 코인</span>':'<span class="coin zero">남은 코인이 없어서 잃은 코인은 없어요</span>';
  var wait=fresh?2600:1200;
  ov('lose','<span class="big">😵</span><h3>'+(fresh?'쓰러졌어요…':'자리를 비운 사이 졌어요')+'</h3><p>'+nm+'님에게 졌어요.<br>잠시 뒤 내 사무실 앞으로 돌아가요.</p>'+coin+'<div class="bar2"><i></i></div>',wait,function(){goHome()})}
function goHome(){var h=X.home()||{x:50,y:50};W().me.x=h.x;W().me.y=h.y;var R=W().R;if(R&&R.go)R.go(me(),h.x,h.y,true);fx(me(),'up');X.track();send({s:'home',u:me(),x:h.x,y:h.y});KO=0;
  ov('lose','<span class="big">🏠</span><h3>사무실에서 다시 일어났어요</h3><p>5분 동안은 아무도 대표님을 못 때려요.<br>내가 먼저 때리면 보호가 풀려요.</p>',2600)}

/* 다른 사람 화면에서 온 신호 (보여 주기만 하고, 코인은 서버가 이미 옮겼어요) */
function hear(p){if(!p||typeof p.u!=='string'||!W().on)return;var u=p.u,t=typeof p.t==='string'?p.t:null,mid_=me();
  if(p.s==='hit'&&t){fx(u,'punch',{t:t});fx(t,'hurt',{from:u,dmg:Math.max(0,Math.min(99,+p.d||0)),crit:!!p.c,hp:Math.max(0,Math.min(100,+p.hp||0))});
    if(t===mid_&&!KO){if(!F||F.t!==u)open(u,1);F.my=Math.max(0,Math.min(100,+p.hp||0));draw();msg(esc(X.wName(u))+'님이 때렸어요! 반격해요','warn');var m=mid();if(m){m.classList.remove('bwflash');void m.offsetWidth;m.classList.add('bwflash')}vib(40)}
    else if(F&&F.t===t)F.thp=+p.hp||0,draw();return}
  if(p.s==='ko'&&t){if(t===mid_){beat(true);return}fx(t,'ko');X.emoU(u,'🏆');if(F&&F.t===t){close()}setTimeout(function(){fx(t,'up')},9000);
    X.log(X.wName(u)+'님이 '+X.wName(t)+'님을 쓰러뜨렸어요 👊');return}
  if(p.s==='home'&&u!==mid_){var R=W().R,x=+p.x,y=+p.y;fx(u,'up');if(R&&R.go&&isFinite(x)&&isFinite(y))R.go(u,Math.max(0,Math.min(100,x)),Math.max(0,Math.min(100,y)),true)}}

function leave(){close();if(OV){OV.remove();OV=null}}
function init(api){X=api;css();if(INIT)return;INIT=1;clearInterval(HB);HB=setInterval(function(){beat(true)},40000);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)beat(true)})}
window.DBBrawl={init:init,start:start,hear:hear,leave:leave,beat:function(){return beat(true)},noSql:function(){return !!NOSQL},busy:function(){return !!F||!!KO}};
})();

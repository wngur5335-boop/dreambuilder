/* 청소업 드림빌더 · 광장 눈싸움 (snow.js)
   오른쪽 아래 '❄️ 눈 던지기'를 누르면 가까이 있는 대표님에게 눈덩이를 던져요(없으면 앞으로).
   대표님 캐릭터를 눌러 '❄️ 눈덩이 던지기'를 고르면 그 대표님에게 던져요. 맞으면 눈 범벅, 12초 안에 5번 맞으면 잠깐 눈사람.
   코인·점수와 상관없는 놀이라 서버 없이 실시간 신호('sb')로만 주고받아요. */
(function(){
var X=null,BTN=null,CHIP=null,CHK=0,LAST=0,INIT=0,HEARD={},HITS=[],WAITT=0;
var RANGE=12,NEAR=9;
function $(i){return document.getElementById(i)}
function W(){return X.W()}
function me(){return X.meId()}
function S(){return W().S||67.5}
function mid(){return document.querySelector('.wmid')}
function esc(s){return X.esc(s)}
function pos(u){var R=W().R,p=null;try{p=R&&R.where&&R.where(u)}catch(e){}if(p)return p;if(u===me())return W().me;var m=X.online()[u];return m&&m.x!=null?{x:+m.x,y:+m.y}:null}
function dist(a,b){var s=S()/100;return Math.hypot((a.x-b.x)*s,(a.y-b.y)*s)}
function here(u){var m=X.online()[u];return !!(m&&m.w)}
function rnd(u,op){var R=W().R;if(R&&R.snow)try{R.snow(u,op)}catch(e){}}
function send(p){var ch=X.ch();if(!ch||!X.ready())return;try{ch.send({type:'broadcast',event:'sb',payload:p})}catch(e){}}
function day(){var d=new Date(Date.now()+9*3600e3);return d.toISOString().slice(0,10)}
function cKey(){return 'db-snow-'+(X.uid()||'g')+'-'+day()}
function cnt(){return +(localStorage.getItem(cKey())||0)}

function css(){if($('snCss'))return;var s=document.createElement('style');s.id='snCss';s.textContent=
'.snp{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);font-size:20px;pointer-events:none;animation:snUp 1.1s ease-out forwards;z-index:3}@keyframes snUp{0%{opacity:0;transform:translate(-50%,6px) scale(.5)}18%{opacity:1;transform:translate(-50%,-6px) scale(1.2)}100%{opacity:0;transform:translate(-50%,-40px) scale(.9)}}'+
'.snm{display:inline-block;margin-top:2px;padding:2px 9px;border-radius:999px;background:#fff;color:#1E5AA8;font-size:12px;font-weight:800;line-height:1.45;box-shadow:0 2px 8px rgba(30,90,168,.25);animation:snBob 1s ease-in-out infinite alternate}@keyframes snBob{from{transform:translateY(0)}to{transform:translateY(-3px)}}'+
'.snb2{position:absolute;z-index:6;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#DDEBFF 70%,#B9D3F2);box-shadow:0 2px 4px rgba(30,60,110,.3);pointer-events:none;transition:left .52s linear,top .52s cubic-bezier(.3,-.9,.7,.2)}'+
'.snb2.pop{transition:none;animation:snPop .38s ease-out forwards}@keyframes snPop{to{transform:scale(3.2);opacity:0}}'+
'.pp.snw .fig{filter:brightness(calc(1 + var(--sn,.2)*.7)) saturate(calc(1 - var(--sn,.2)*.75))}.pp.snm2 .fig{opacity:.18}.pp .snman{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);font-size:42px;line-height:1;pointer-events:none;animation:snIn .35s cubic-bezier(.2,1.5,.4,1)}@keyframes snIn{from{transform:translateX(-50%) scale(.2)}to{transform:translateX(-50%) scale(1)}}'+
'.snbt{position:absolute;right:16px;bottom:34px;z-index:30001;width:84px;height:84px;border-radius:50%;border:0;padding:0;font:inherit;color:#0F3D73;background:radial-gradient(circle at 35% 28%,#FFFFFF,#E4F1FF 52%,#9CC7F2);box-shadow:0 10px 24px rgba(30,90,168,.35),inset 0 -6px 0 rgba(30,90,168,.16),inset 0 2px 0 #fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;touch-action:manipulation;-webkit-tap-highlight-color:transparent;animation:snBi .35s ease-out}'+
'@keyframes snBi{from{transform:scale(.6);opacity:0}to{transform:scale(1);opacity:1}}.snbt span{font-size:32px;line-height:1}.snbt em{font-style:normal;font-size:12px;font-weight:900;letter-spacing:-.3px}.snbt.tap{transform:scale(.9)}.snbt.cool span{opacity:.45}'+
'.snbt b{position:absolute;top:-4px;right:-4px;min-width:22px;height:22px;padding:0 6px;border-radius:11px;background:#1E7BE6;color:#fff;font-size:11.5px;font-weight:900;line-height:22px;box-shadow:0 2px 6px rgba(0,0,0,.2);font-variant-numeric:tabular-nums}'+
'.snc{position:absolute;left:50%;top:12px;transform:translateX(-50%);z-index:30002;display:flex;align-items:center;gap:10px;max-width:92%;padding:9px 9px 9px 14px;border-radius:999px;background:rgba(255,255,255,.96);color:#14243B;box-shadow:0 8px 24px rgba(20,36,59,.22);font-size:13px;font-weight:700;white-space:nowrap;animation:snCi .3s ease-out}'+
'@keyframes snCi{from{opacity:0;transform:translate(-50%,-10px)}to{opacity:1;transform:translate(-50%,0)}}.snc span{overflow:hidden;text-overflow:ellipsis}.snc button{flex:none;border:0;border-radius:999px;padding:7px 12px;font:inherit;font-size:12.5px;font-weight:800;color:#fff;background:linear-gradient(135deg,#3B9BFF,#1E6FD9)}'+
'.sbgo{display:block;width:100%;margin-top:8px;border:0;border-radius:14px;padding:13px;font:inherit;font-size:15px;font-weight:800;color:#0F3D73;background:linear-gradient(135deg,#EAF4FF,#CFE4FB);box-shadow:inset 0 0 0 1.5px #B9D6F5}.sbgo small{display:block;font-size:11.5px;font-weight:600;color:#3D5F86;margin-top:2px}';
document.head.appendChild(s)}

/* 광장에 있는 동안 버튼 띄우기 */
function check(){if(!X)return;var m=mid();if(!W().on||!m||!W().R||!W().R.snow){if(BTN){BTN.remove();BTN=null}return}
  if(!BTN||!m.contains(BTN)){if(BTN)BTN.remove();BTN=document.createElement('button');BTN.className='snbt';BTN.id='snB';BTN.setAttribute('aria-label','눈 던지기');BTN.innerHTML='<span>❄️</span><em>눈 던지기</em><b hidden></b>';
    BTN.addEventListener('pointerdown',function(e){e.preventDefault();BTN.classList.add('tap');setTimeout(function(){BTN&&BTN.classList.remove('tap')},120);fire(null)});m.appendChild(BTN)}
  badge()}
function badge(){if(!BTN)return;var b=BTN.querySelector('b'),n=cnt();b.hidden=!n;b.textContent=n>99?'99+':n;BTN.title=n?'오늘 '+n+'번 맞혔어요':''}

/* 가장 가까운 대표님 고르기 (광장에 들어와 있는 사람만) */
function nearest(){var mp=pos(me());if(!mp)return null;var best=null,bd=RANGE;Object.keys(X.online()).forEach(function(u){if(u===me()||!here(u))return;var p=pos(u);if(!p)return;var d=dist(p,mp);if(d<bd){bd=d;best=u}});return best}

function fire(u){var now=Date.now();if(now-LAST<700){if(BTN){BTN.classList.add('cool');setTimeout(function(){BTN&&BTN.classList.remove('cool')},250)}return}
  var t=u||nearest();if(t&&!here(t)){X.toast('광장을 나간 대표님이에요');return}
  if(t){var tp=pos(t),mp=pos(me());if(tp&&mp&&dist(tp,mp)>RANGE){if(!u)t=null;else{approach(t,tp,mp);return}}}
  LAST=now;
  if(t){rnd(me(),{t:t});send({s:'sb',u:me(),t:t});localStorage.setItem(cKey(),String(cnt()+1));setTimeout(badge,700);return}
  var R=W().R,p=pos(me()),f=R&&R.camDir?R.camDir():null,s=S()/100,op={};if(p&&f)op={x:+Math.max(0,Math.min(100,p.x+f.fx*6/s)).toFixed(1),y:+Math.max(0,Math.min(100,p.y+f.fz*6/s)).toFixed(1)};
  rnd(me(),op);op.s='sb';op.u=me();send(op)}
function approach(t,tp,mp){var s=S()/100,dx=(mp.x-tp.x)*s,dy=(mp.y-tp.y)*s,l=Math.hypot(dx,dy)||1,k=NEAR/l;var gx=tp.x+(mp.x-tp.x)*k,gy=tp.y+(mp.y-tp.y)*k;
  W().me.x=gx;W().me.y=gy;var ms=W().R&&W().R.go?W().R.go(me(),gx,gy):0;X.track();X.toast('❄️ 눈덩이 거리까지 가는 중이에요');clearTimeout(WAITT);WAITT=setTimeout(function(){if(W().on&&here(t))fire(t)},Math.min(3000,(ms||300)+80))}

/* 다른 대표님 화면에서 온 눈덩이 */
function hear(p){if(!p||typeof p.u!=='string'||!W().on||p.s!=='sb')return;var u=p.u,now=Date.now();if(now-(HEARD[u]||0)<300)return;HEARD[u]=now;
  var t=typeof p.t==='string'?p.t:null;if(t)rnd(u,{t:t});else{var x=+p.x,y=+p.y;rnd(u,isFinite(x)&&isFinite(y)&&p.x!=null?{x:Math.max(0,Math.min(100,x)),y:Math.max(0,Math.min(100,y))}:{})}
  if(t===me())setTimeout(function(){gotHit(u)},620)}
function gotHit(u){HITS=HITS.filter(function(x){return Date.now()-x<12000});HITS.push(Date.now());var man=HITS.length>=5;if(man)HITS=[];
  try{if(navigator.vibrate)navigator.vibrate(man?[40,40,80]:25)}catch(e){}
  chip(man?'⛄ 눈사람이 됐어요! '+esc(X.wName(u))+'님 솜씨예요':'❄️ '+esc(X.wName(u))+'님이 눈덩이를 맞혔어요',u)}
function chip(html,u){var m=mid();if(!m)return;if(CHIP)CHIP.remove();var c=document.createElement('div');c.className='snc';c.innerHTML='<span>'+html+'</span><button>되갚기 ❄️</button>';
  c.querySelector('button').onclick=function(){c.remove();if(CHIP===c)CHIP=null;fire(u)};m.appendChild(c);CHIP=c;clearTimeout(chip.t);chip.t=setTimeout(function(){if(CHIP===c){c.remove();CHIP=null}},4200)}

function at(u){if(!u||u===me())return;if(!X.ready()){X.toast('입장한 회원끼리 눈싸움을 할 수 있어요');return}if(!here(u)){X.toast('광장에 들어와 있는 대표님에게만 던질 수 있어요');return}fire(u)}
function leave(){if(BTN){BTN.remove();BTN=null}if(CHIP){CHIP.remove();CHIP=null}clearTimeout(WAITT)}
function init(api){X=api;css();check();if(INIT)return;INIT=1;CHK=setInterval(check,1500)}
window.DBSnow={init:init,at:at,hear:hear,leave:leave,fire:function(){fire(null)}};
})();

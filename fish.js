/* 청소업 드림빌더 · 광장 낚시 (물가 어디서나: 낚시터 연못·개울가, 한반도 지도일 땐 호수공원·바닷가)
   물가에 서면 '🎣 낚시하기'가 떠요. 꾹 눌러 힘을 모아 던지고, 입질이 오면 챔질, 줄이 끊어지지 않게 감아 올려요.
   코인을 건 결과(꽝·작은·큰·대어·전설)는 지금처럼 서버(pond_cast·pond_pull)가 정해요. 낚싯대는 입질 속도와 감기 쉬움만 바꿔요. */
(function(){
var X=null,F=null,EL=null,BTN=null,T0=0,RAF=0,CHK=0;
var LAKE={1:[['붕어',15,32],['피라미',8,15],['금붕어',6,14],['미꾸라지',10,20],['빙어',8,14]],2:[['잉어',35,62],['송어',30,52],['블루길',15,26]],3:[['메기',45,75],['쏘가리',38,56],['향어',50,72],['가물치',50,82]],4:[['황금잉어',60,100],['철갑상어',90,160],['무지개송어',50,80]],5:[['용왕잉어',90,150]]};
var SEA={1:[['전어',15,25],['고등어',25,42],['망둥어',10,20],['쥐치',15,26]],2:[['우럭',25,45],['광어',35,65],['갈치',60,110]],3:[['참돔',40,72],['방어',60,95],['농어',50,85]],4:[['참다랑어',120,250],['돛새치',150,280]],5:[['황금 참다랑어',200,320],['상어',250,450]]};
var JUNK=['낡은 장화','빈 깡통','걸레 한 장','스펀지 하나'],FW={h8:'상어 모자',h9:'문어 모자',o8:'상어 옷',o9:'거북이 옷',s1:'상어 신발',s2:'꽃게 신발'},GR=['꽝','일반','희귀','영웅','전설','S급'],MUL=[0,1,1.5,2.5,7,10],GCOL={'일반':'#14A37F','희귀':'#1E7BE6','영웅':'#7A5AF0','전설':'#F08C2B','S급':'#C99A06'};
var RODS=[{id:'r0',n:'기본 낚싯대',p:0,bite:[3,7],win:1.05,zone:.3,spd:1,d:'모두에게 있는 대나무 낚싯대'},
  {id:'r1',n:'카본 낚싯대',p:250,bite:[2.5,6],win:1.25,zone:.36,spd:1.15,d:'입질이 조금 빨리 오고, 감기 쉬워요'},
  {id:'r2',n:'프로 릴낚싯대',p:600,bite:[2,5],win:1.45,zone:.42,spd:1.3,d:'챔질 시간이 넉넉하고, 줄이 잘 안 끊어져요'},
  {id:'r3',n:'황금 낚싯대',p:1200,bite:[1.6,4.2],win:1.7,zone:.48,spd:1.45,d:'금빛 찌와 줄, 큰 고기도 쉽게 올려요'},
  {id:'r4',n:'용왕의 낚싯대',p:3000,bite:[1.2,3.4],win:2,zone:.55,spd:1.65,d:'반짝이는 찌, 입질이 가장 빠르고 거의 안 놓쳐요'}];
var STK=[0,5,10,20,50];
function $(i){return document.getElementById(i)}
function esc(s){return X.esc(s)}
function haveRod(i){if(!i)return true;var id='r'+i;return X.owns(id)||(i===1&&X.owns('i7'))}
function rodK(){var k=+(localStorage.getItem('db-rod')||-1);if(k>=0&&haveRod(k))return k;for(var i=4;i>=0;i--)if(haveRod(i))return i;return 0}
function dexKey(){return 'db-fdex-'+(X.uid()||'guest')}
function dex(){try{return JSON.parse(localStorage.getItem(dexKey())||'{}')||{}}catch(e){return {}}}
function S(){return X.W().S||67.5}
function w2p(x,z){var s=S();return {x:(x/s+.5)*100,y:(z/s+.5)*100}}
function p2w(p){var s=S();return {x:(p.x/100-.5)*s,z:(p.y/100-.5)*s}}
// 물가 찾기: 호수공원 둘레 또는 한반도·제주 해안
function spot(){var W=X.W();if(!W.on||!W.R||W.R.mode!=='3d'||!W.R.fishing)return null;var me=(W.R.where&&W.R.where(X.meId()))||W.me;if(!me)return null;var w=p2w(me),P=X.POND(),L=X.LANDP(),J=X.JEJU();
  var PR=(X.PONDR&&X.PONDR())||[5,4.46],ST=X.STREAM&&X.STREAM();
  if(P){var dx=w.x-P[0],dz=w.z-P[1],e=Math.sqrt(Math.pow(dx/PR[0],2)+Math.pow(dz/PR[1],2));if(e<1.5){var l=Math.hypot(dx,dz)||1;return {k:'lake',x:w.x,z:w.z,fx:-dx/l,fz:-dz/l,cx:P[0],cz:P[1],e:e}}}
  // 예전 광장: 동쪽 개울가(서쪽 둑에서 개울 쪽으로 던짐)
  if(ST){var H=ST.H;if(w.z>-H&&w.z<H-5.5){var sx=H-2.2+Math.sin(w.z*.32)*.55,ds=sx-w.x;if(ds>.9&&ds<3.6)return {k:'lake',x:w.x,z:w.z,fx:1,fz:0,cx:sx,cz:w.z,e:1,max:ds+.35}}}
  if(J){var jd=Math.hypot(w.x-J[0],w.z-J[1]);if(jd<J[2]+.4&&jd>J[2]-2.3){return {k:'sea',x:w.x,z:w.z,fx:(w.x-J[0])/jd,fz:(w.z-J[1])/jd,d:J[2]-jd}}}
  if(L&&X.landIn(w.x,w.z)){var best=1e9,bx=0,bz=0;for(var i=0,j=L.length-1;i<L.length;j=i++){var a=L[i],b=L[j],vx=b[0]-a[0],vz=b[1]-a[1],t=Math.max(0,Math.min(1,((w.x-a[0])*vx+(w.z-a[1])*vz)/(vx*vx+vz*vz))),px=a[0]+t*vx,pz=a[1]+t*vz,d=Math.hypot(w.x-px,w.z-pz);if(d<best){best=d;bx=px;bz=pz}}
    if(best<2.3){var l2=best||1;return {k:'sea',x:w.x,z:w.z,fx:(bx-w.x)/l2,fz:(bz-w.z)/l2,d:best}}}
  return null}
function target(sp,pow){var d;if(sp.k==='lake'){var toC=Math.hypot(sp.cx-sp.x,sp.cz-sp.z);d=Math.max(.9,Math.min(toC+2.2,1+pow*(toC+1.6)));if(sp.max)d=Math.min(d,sp.max)}else d=(sp.d||0)+.9+pow*3.1;var x=sp.x+sp.fx*d,z=sp.z+sp.fz*d;return w2p(x,z)}
function bc(s,o){var ch=X.ch();if(!X.ready()||!ch)return;var p={u:X.meId(),s:s};if(o)for(var k in o)p[k]=o[k];try{ch.send({type:'broadcast',event:'fsh',payload:p})}catch(e){}}
function R3(s,o){var R=X.W().R;if(R&&R.fishing)R.fishing(X.meId(),s,o)}

var CSS='.fshb{position:absolute;left:50%;bottom:150px;transform:translateX(-50%);z-index:6;border:0;border-radius:999px;padding:11px 20px 11px 16px;font:inherit;font-size:15px;font-weight:800;color:#fff;background:linear-gradient(135deg,#1E9BD6,#1466B8);box-shadow:0 8px 22px rgba(20,102,184,.42),inset 0 1px 0 rgba(255,255,255,.35);display:flex;align-items:center;gap:7px;animation:fshin .35s ease-out}'+
'.fshb i{font-style:normal;font-size:19px}.fshb .sub{display:inline;font-size:11.5px;font-weight:700;opacity:.85}@keyframes fshin{from{opacity:0;transform:translate(-50%,10px)}}'+
'body.fishing .wjoy,body.fishing .fshb{display:none!important}'+
'.fsh{position:absolute;left:10px;right:10px;bottom:30px;z-index:7;border-radius:24px;padding:12px 12px 14px;background:rgba(20,30,44,.78);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:#fff;box-shadow:0 10px 30px rgba(0,0,0,.25);font-size:13px;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}'+
'.fsh .hd{display:flex;align-items:center;gap:5px;margin-bottom:9px;white-space:nowrap}.fsh .hd b{font-size:14.5px;flex:none}.fsh .pl{display:inline-flex;align-items:center;gap:3px;height:28px;padding:0 9px;flex:none;white-space:nowrap;border-radius:999px;background:rgba(255,255,255,.12);border:0;color:#fff;font:inherit;font-size:12px;font-weight:800}'+
'.fsh .pl.cn{background:rgba(255,236,170,.16);color:#FFE38A}.fsh .sp{flex:1;min-width:0}.fsh .pl.rd{flex:0 1 auto;min-width:0;max-width:96px;overflow:hidden;text-overflow:ellipsis;display:block;line-height:28px}.fsh .x{width:30px;height:30px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font-size:15px}'+
'.fsh .stk{display:flex;gap:5px;margin:0 0 10px}.fsh .stk button{flex:1;height:32px;border-radius:10px;border:0;background:rgba(255,255,255,.1);color:#DCE7F3;font:inherit;font-size:12.5px;font-weight:800}.fsh .stk button.on{background:#FFD24A;color:#3A2A00}'+
'.fsh .msg{min-height:20px;text-align:center;font-weight:800;font-size:14px;margin:2px 0 10px}.fsh .msg.hot{color:#FF8A7A}.fsh .msg.ok{color:#8CF0B4}.fsh .msg .sub{display:block;font-size:11.5px;font-weight:600;color:#B9C8D8;margin-top:2px}'+
'.fsh .big{position:relative;display:block;width:100%;height:58px;border-radius:18px;border:0;font:inherit;font-size:17px;font-weight:900;color:#fff;background:linear-gradient(135deg,#1E9BD6,#1466B8);box-shadow:0 6px 16px rgba(20,102,184,.4),inset 0 1px 0 rgba(255,255,255,.3);overflow:hidden;touch-action:none}'+
'.fsh .big .pw{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,rgba(255,255,255,.12),rgba(255,255,255,.38))}.fsh .big span{position:relative}'+
'.fsh .big.red{background:linear-gradient(135deg,#FF6A55,#E0302C);animation:fshp .45s ease-in-out infinite alternate}@keyframes fshp{to{transform:scale(1.03);box-shadow:0 0 0 6px rgba(255,90,80,.28)}}'+
'.fsh .big.gr{background:linear-gradient(135deg,#2FBF78,#14936A)}.fsh .big:disabled{opacity:.55}'+
'.fsh.boss{background:linear-gradient(160deg,rgba(70,16,14,.86),rgba(34,14,30,.86));box-shadow:0 0 0 2px #FFC21A,0 0 26px rgba(255,120,40,.55);animation:fshb 1s ease-in-out infinite alternate}@keyframes fshb{to{box-shadow:0 0 0 2px #FF6A2A,0 0 40px rgba(255,70,40,.75)}}'+
'.fsh .bt{text-align:center;font-weight:900;font-size:12px;letter-spacing:.5px;color:#3A2200;background:linear-gradient(90deg,#FFC21A,#FF8A2A);border-radius:999px;padding:4px 10px;margin:0 auto 8px;width:max-content}.fsh.boss .ten{height:22px}.fsh.boss .ten .z{background:rgba(255,190,40,.4);border-color:#FFC21A}.fsh.boss .big.gr{background:linear-gradient(135deg,#FF8A2A,#E0302C)}.fsh.boss .msg{color:#FFE08A}'+
'.fsh .res p b.gn{color:#8CF0B4}.fsh .res p b.ls{color:#FF9C8C}.fsh .tide{text-align:center;font-size:12px;font-weight:700;color:#B9C8D8;margin:-4px 0 8px}.fsh .tide b{color:#FFE38A}'+
'.fgd{position:fixed;inset:0;z-index:9999;display:flex;align-items:flex-end;justify-content:center;background:rgba(8,16,28,.55);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);animation:fgin .2s ease}@keyframes fgin{from{opacity:0}}'+
'.fgd .bx{width:100%;max-width:440px;background:#fff;border-radius:26px 26px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom));color:#16202E;box-shadow:0 -10px 30px rgba(0,0,0,.25)}'+
'.fgd .tp{display:flex;align-items:center;gap:8px;margin-bottom:10px}.fgd .tp b{font-size:16px;flex:1}.fgd .tp .n{font-size:12px;font-weight:800;color:#1466B8;background:#E6F1FC;border-radius:999px;padding:4px 9px}.fgd .tp .sk{border:0;background:none;color:#7A8796;font:inherit;font-size:13px;font-weight:700}'+
'.fgd .im{position:relative;border-radius:18px;overflow:hidden;background:#CFE6F5;aspect-ratio:360/562;max-height:46vh;margin:0 auto 12px;box-shadow:0 4px 14px rgba(20,60,100,.18)}.fgd .im img{display:block;width:100%;height:100%;object-fit:cover;object-position:bottom}'+
'.fgd h4{margin:0 0 4px;font-size:18px}.fgd p{margin:0 0 12px;font-size:14px;line-height:1.5;color:#4A5768}.fgd p em{font-style:normal;font-weight:800;color:#1466B8}'+
'.fgd .dt{display:flex;justify-content:center;gap:6px;margin:0 0 12px}.fgd .dt i{width:7px;height:7px;border-radius:4px;background:#D5DEE8}.fgd .dt i.on{width:20px;background:#1E9BD6}'+
'.fgd .bt{display:flex;gap:8px}.fgd .bt button{flex:1;height:50px;border-radius:15px;border:0;font:inherit;font-size:16px;font-weight:800}.fgd .bt .pv{flex:0 0 96px;background:#EEF2F6;color:#3A4756}.fgd .bt .nx{background:linear-gradient(135deg,#1E9BD6,#1466B8);color:#fff}'+
'.fsh .big.prs{transform:scale(.97);box-shadow:0 0 0 4px rgba(255,255,255,.7),0 0 26px 8px rgba(130,255,200,.75),inset 0 0 0 2px rgba(255,255,255,.5)!important;filter:brightness(1.12)}.fsh .big.prs span{text-shadow:0 0 10px rgba(255,255,255,.9)}'+
'.fsh .big .tch{position:absolute;width:70px;height:70px;margin:-35px 0 0 -35px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(255,255,255,.95) 0 18%,rgba(255,255,255,.45) 38%,rgba(255,255,255,0) 70%);animation:ftch .5s ease-in-out infinite alternate}'+
'.fsh .big .tch::after{content:"";position:absolute;inset:-6px;border:3px solid rgba(255,255,255,.9);border-radius:50%;animation:fring .8s ease-out infinite}@keyframes ftch{to{transform:scale(1.15)}}@keyframes fring{from{transform:scale(.45);opacity:1}to{transform:scale(1.7);opacity:0}}'+
'#wStage.fshk{animation:fshk .09s linear infinite}@keyframes fshk{0%{transform:translate(0,0)}25%{transform:translate(-3px,2px)}50%{transform:translate(3px,-2px)}75%{transform:translate(-2px,-3px)}100%{transform:translate(2px,3px)}}'+
'.fsh .ten{position:relative;height:18px;border-radius:9px;background:rgba(255,255,255,.12);margin:2px 0 6px;overflow:hidden}.fsh .ten .z{position:absolute;top:0;bottom:0;background:rgba(80,220,140,.38);border-left:2px solid #5BE39A;border-right:2px solid #5BE39A}'+
'.fsh .ten .n{position:absolute;top:-2px;bottom:-2px;width:6px;margin-left:-3px;border-radius:3px;background:#fff;box-shadow:0 0 8px rgba(255,255,255,.8)}.fsh .ten .n.hi{background:#FF6A55;box-shadow:0 0 10px #FF6A55}'+
'.fsh .rl{display:flex;justify-content:space-between;font-size:11.5px;font-weight:700;color:#B9C8D8;margin-bottom:8px}.fsh .pg{height:6px;border-radius:3px;background:rgba(255,255,255,.12);margin-bottom:10px;overflow:hidden}.fsh .pg i{display:block;height:100%;width:0;background:linear-gradient(90deg,#5BE39A,#FFD24A);border-radius:3px}'+
'.fsh .res{display:flex;gap:12px;align-items:center;margin-bottom:10px}.fsh .res .im{flex:none;width:86px;height:86px;border-radius:18px;background:radial-gradient(circle at 50% 40%,rgba(255,255,255,.22),rgba(255,255,255,.04));display:flex;align-items:center;justify-content:center;overflow:hidden}'+
'.fsh .res .im img{width:100%;height:100%;object-fit:contain}.fsh .res h3{margin:0;font-size:19px;font-weight:900}.fsh .res p{margin:3px 0 0;color:#DCE7F3;font-weight:700}'+
'.fsh .gt{display:inline-block;padding:2px 9px;border-radius:999px;font-size:11.5px;font-weight:900;color:#fff;margin-bottom:4px}.fsh .nw{display:inline-block;margin-left:5px;padding:2px 7px;border-radius:999px;background:#FFD24A;color:#3A2A00;font-size:11px;font-weight:900}'+
'.fsh .row2{display:flex;gap:8px}.fsh .row2 button{flex:1;height:46px;border-radius:14px;border:0;font:inherit;font-size:14px;font-weight:800;color:#fff;background:rgba(255,255,255,.14)}.fsh .row2 button.p{background:linear-gradient(135deg,#1E9BD6,#1466B8)}'+
'.fdx h2{margin:0 0 4px}.fdx .tabs{display:flex;gap:6px;margin:8px 0 10px}.fdx .tabs button{flex:1;height:36px;border-radius:12px;border:1.5px solid var(--bl,#DDE7F2);background:#fff;font:inherit;font-weight:800;color:#5A6B80}.fdx .tabs button.on{background:#14243B;color:#fff;border-color:#14243B}'+
'.fdx .gd{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.fdx .it{border-radius:14px;padding:6px 6px 8px;text-align:center;background:#F4F7FB;border:2px solid #E3EAF3}.fdx .it .pic{height:66px;display:flex;align-items:center;justify-content:center}.fdx .it img{width:76px;height:66px;object-fit:contain}'+
'.fdx .it b{display:block;font-size:12.5px;margin-top:2px}.fdx .it span{display:block;font-size:11px;color:#5A6B80;font-weight:700}.fdx .it.no .pic{font-size:30px;color:#B9C4D2}.fdx .it.no b{color:#9AA7B8}.fdx .bar{height:8px;border-radius:4px;background:#E8EEF5;overflow:hidden;margin:6px 0 2px}.fdx .bar i{display:block;height:100%;background:linear-gradient(90deg,#14A37F,#1E7BE6)}'+
'.frd .it{display:flex;gap:10px;align-items:center;padding:10px;border-radius:14px;border:2px solid #E3EAF3;margin-bottom:8px;background:#fff}.frd .it img{width:64px;height:64px;border-radius:12px;background:#EEF4FB}.frd .it div{flex:1}.frd .it b{display:block}.frd .it span{font-size:12px;color:#5A6B80}.frd .it.on{border-color:#1E7BE6;background:#F1F7FF}';

function css(){if($('fshCss'))return;var s=document.createElement('style');s.id='fshCss';s.textContent=CSS;document.head.appendChild(s)}
function mid(){return document.querySelector('.wmid')}
// 물가 근처면 '낚시하기' 버튼
function check(){var W=X.W();if(!W.on){hideBtn();return}if(F)return;var sp=spot();if(sp&&!X.busy()){if(!BTN||!document.body.contains(BTN)){var m=mid();if(!m)return;BTN=document.createElement('button');BTN.className='fshb';BTN.id='fshBtn';m.appendChild(BTN);BTN.addEventListener('click',function(){open()})}
    BTN.innerHTML='<i>🎣</i>낚시하기 <span class="sub">'+(sp.k==='lake'?'호수':'바다')+'</span>';BTN.hidden=false}else hideBtn()}
function hideBtn(){if(BTN)BTN.hidden=true}
var TIDE=0,TIDEDAY='';function tideLoad(){var d=new Date(Date.now()+9*3600e3).toISOString().slice(0,10);if(TIDEDAY===d||!X.ready())return;TIDEDAY=d;X.rpc('fish_luck').then(function(r){if(!r.error&&r.data!=null){TIDE=+r.data;if(!isFinite(TIDE))TIDE=0;if(F&&F.st==='ready')draw()}else TIDEDAY=''},function(){TIDEDAY=''})}
function open(){tideLoad();var sp=spot();if(!sp){X.toast('물가에 서면 낚시할 수 있어요');return}hideBtn();var W0=X.W(),wp=W0.R&&W0.R.where&&W0.R.where(X.meId());if(wp&&W0.me){W0.me.x=wp.x;W0.me.y=wp.y}document.body.classList.add('fishing');
  F={sp:sp,st:'ready',stake:+(localStorage.getItem('db-fstake')||0),rod:rodK(),pow:0};if(!X.ready())F.stake=0;if(STK.indexOf(F.stake)<0)F.stake=0;
  var m=mid();if(!m)return;if(EL)EL.remove();EL=document.createElement('div');EL.className='fsh';EL.id='fshP';m.appendChild(EL);
  var t=target(sp,.45);R3('aim',{x:t.x,y:t.y,rod:F.rod});bc('aim',{x:+t.x.toFixed(2),y:+t.y.toFixed(2),r:F.rod});draw();var seen=1;try{seen=localStorage.getItem('db-fguide')}catch(e){}if(!seen)setTimeout(guide,250)}
function close(){stopLoop();shake(0);muStop(false);landOff();if(F){R3('off');bc('off')}F=null;if(EL){EL.remove();EL=null}document.body.classList.remove('fishing');check()}
/* 처음 낚시하는 분께 단계별 안내 (다시 보기: 낚시 창 ❔) */
var GD=[['g1','1. 던지기','아래 <em>꾹 눌러서 던지기</em>를 누르고 있으면 힘 막대가 오르내려요. 원하는 만큼 찼을 때 손을 떼면 찌가 날아가요. 코인을 걸지 고를 수도 있어요.'],
 ['g2','2. 찌 지켜보기','물속 <em>물고기 그림자</em>가 찌로 다가와요. 찌가 톡톡 까딱이는 건 아직 건드리는 중이에요. 이때 당기면 놓쳐요.'],
 ['g3','3. 챔질','찌가 <em>쏙 잠기고</em> 빨간 <em>⚡ 챔질!</em> 버튼이 뜨면 바로 누르세요. 조금만 늦어도 물고기가 도망가요.'],
 ['g4','4. 감기','<em>꾹 눌러서 감기</em>를 누르면 줄이 팽팽해지고, 떼면 느슨해져요. 하얀 줄을 <em>초록 칸</em> 안에 두면 끌려와요. 너무 세면 끊어지고 느슨하면 빠져요. S급은 훨씬 세요.'],
 ['g5','5. 잡았다!','잡은 물고기는 도감에 모이고, 코인을 걸었다면 크기에 따라 돌려받아요. <em>다시 던지기</em>로 바로 이어서 할 수 있어요.']];
function guide(){if($('fgd'))return;var o=document.createElement('div');o.className='fgd';o.id='fgd';var i=0;document.body.appendChild(o);
  var end=function(){try{localStorage.setItem('db-fguide','1')}catch(e){}o.remove()};
  var dr=function(){var g=GD[i],last=i===GD.length-1;o.innerHTML='<div class="bx"><div class="tp"><span class="n">낚시 방법</span><b></b><button class="sk" data-g="x">건너뛰기</button></div>'+
    '<div class="im"><img src="img/fish/'+g[0]+'.jpg?v=1" alt=""></div><h4>'+g[1]+'</h4><p>'+g[2]+'</p><div class="dt">'+GD.map(function(_,j){return '<i'+(j===i?' class="on"':'')+'></i>'}).join('')+'</div>'+
    '<div class="bt">'+(i?'<button class="pv" data-g="p">이전</button>':'')+'<button class="nx" data-g="n">'+(last?'🎣 낚시 시작!':'다음')+'</button></div></div>'};
  GD.forEach(function(x){var im=new Image();im.src='img/fish/'+x[0]+'.jpg?v=1'});
  o.addEventListener('click',function(e){var b=e.target.closest('[data-g]');e.stopPropagation();if(!b){if(e.target===o)end();return}var a=b.getAttribute('data-g');if(a==='x')end();else if(a==='p'){i=Math.max(0,i-1);dr()}else{if(i>=GD.length-1)end();else{i++;dr()}}});dr()}
function hdr(){var R=RODS[F.rod],left=X.ready()?'<span class="pl cn">🪙 '+X.coins()+'</span>':'<span class="pl">미리보기</span>';
  return '<div class="hd"><b>'+(F.sp.k==='lake'?'🏞️ 호수':'🌊 바다')+'</b><span class="sp"></span>'+left+'<button class="pl rd" data-fs="rod">🎣 '+esc(R.n)+'</button><button class="pl" data-fs="guide" aria-label="낚시 방법">❔</button><button class="pl" data-fs="dex" aria-label="물고기 도감">📖</button><button class="x" data-fs="x" aria-label="낚시 그만하기">✕</button></div>'}
function draw(){if(!EL||!F)return;var h=hdr(),st=F.st;
  if(st==='ready'){h+=(X.ready()?'<div class="stk">'+STK.map(function(v){return '<button data-fstk="'+v+'" class="'+(v===F.stake?'on':'')+'">'+(v?v+'코인':'연습')+'</button>'}).join('')+'</div>'+(TIDE?'<div class="tide">🌊 오늘 물때 <b>×'+TIDE.toFixed(2)+'</b> · '+(TIDE>=1.08?'대박 날':TIDE>=0.95?'보통 날':'잔잔한 날, 작은 물고기는 손해')+'</div>':''):'')+
    '<div class="msg">'+(F.note||'꾹 누르고 있다가 손을 떼면 던져요')+'<div class="sub">'+(F.stake?'큰 물고기일수록 많이 돌려받고 S급이 가장 커요. 물때는 날마다 달라요. 입는 바다 옷과 상어 펫도 나와요':'연습은 코인 없이 해 봐요. 바다 옷·상어 펫은 코인을 걸어야 나와요')+'</div></div><button class="big" id="fsBig" data-fs="cast"><i class="pw" id="fsPw"></i><span>🎣 꾹 눌러서 던지기</span></button>'}
  else if(st==='wait')h+='<div class="msg">찌를 지켜보세요…<div class="sub">톡톡 건드리는 건 아직이에요. 찌가 쑥 들어가면 챔질!</div></div><button class="big" id="fsBig" data-fs="hook"><span>챔질</span></button>';
  else if(st==='bite')h+='<div class="msg hot">입질! 지금 챔질!</div><button class="big red" id="fsBig" data-fs="hook"><span>⚡ 챔질!</span></button>';
  else if(st==='reel'){var R=RODS[F.rod],lo=F.lo0!=null?F.lo0:.55-R.zone/2,hi=F.hi0!=null?F.hi0:.55+R.zone/2;h+=(F.boss?'<div class="bt">🔥 S급 대물 · 힘이 엄청나요</div>':'')+'<div class="msg" id="fsMsg">'+(F.rm||'초록 칸 안에 하얀 줄을 두고 감아요')+'</div>'+
    '<div class="ten"><i class="z" style="left:'+(lo*100/1.2).toFixed(1)+'%;width:'+((hi-lo)*100/1.2).toFixed(1)+'%"></i><i class="n" id="fsN"></i></div><div class="rl"><span>느슨하면 빠져요</span><span id="fsD"></span><span>세면 끊어져요</span></div><div class="pg"><i id="fsPg"></i></div>'+
    '<button class="big gr" id="fsBig" data-fs="reel"><span>꾹 눌러서 감기</span></button>'}
  else if(st==='busy')h+='<div class="msg">'+(F.note||'잠깐만요…')+'</div><button class="big" disabled><span>…</span></button>';
  else if(st==='res'&&F.res.item){var ri=F.res;h+='<div class="res"><div class="im"><img id="fsImg" alt=""></div><div><span class="gt" style="background:#1E9BD6">👕 착용 가능</span>'+(ri.dup?'':'<span class="nw">NEW</span>')+'<h3>'+esc(ri.n)+'</h3><p>'+(ri.dup?'이미 가진 옷이라 건 '+ri.stake+'코인을 돌려받았어요':'바다에서 건진 옷이에요. 꾸미기에서 입을 수 있어요')+'</p></div></div>'+
      '<div class="row2"><button data-fs="again">🎣 다시 던지기</button>'+(ri.dup?'<button class="p" data-fs="x">그만하기</button>':'<button class="p" data-fs="wear">👕 바로 입어 보기</button>')+'</div>'}
  else if(st==='res'){var r=F.res,gc=GCOL[r.gr]||'#5A6B80';h+='<div class="res"><div class="im"><img id="fsImg" alt=""></div><div>'+(r.junk?'<span class="gt" style="background:#5A6B80">꽝</span>':'<span class="gt" style="background:'+gc+'">'+r.gr+'</span>')+(r.nw?'<span class="nw">도감 NEW</span>':r.best?'<span class="nw">최고 기록</span>':'')+
    '<h3>'+esc(r.n)+(r.junk?'':' '+r.cm+'cm')+'</h3><p>'+(r.stake?(r.pay===r.stake?'<b>본전</b> (건 '+r.stake+'코인 그대로 돌려받았어요)':r.pay>r.stake?'<b class="gn">+'+(r.pay-r.stake)+'코인 벌었어요</b> (건 '+r.stake+' → '+r.pay+'코인, ×'+(Math.round(r.pay/r.stake*10)/10)+')':r.pay?'<b class="ls">−'+(r.stake-r.pay)+'코인</b> (건 '+r.stake+'코인 중 '+r.pay+'코인만 돌려받았어요)':'<b class="ls">−'+r.stake+'코인</b> 건 코인을 잃었어요'):'연습')+'</p></div></div>'+(r.pet?'<div class="msg ok">'+(r.dup?'🦈 이미 상어 펫이 있어서 코인만 받았어요':'🦈 탈 수 있는 SSS 펫 <b>상어</b>를 얻었어요!')+'</div>':'')+'<div class="row2"><button data-fs="x">그만하기</button>'+(r.pet?'<button class="p" data-ride="26">🦈 상어 타기</button>':'<button class="p" data-fs="again">🎣 다시 던지기</button>')+'</div>'}
  EL.innerHTML=h;if(st==='res'){var im=$('fsImg'),R0=X.W().R;if(im&&R0&&R0.thumb){var u=F.res.item?(X.wearLook?R0.thumb('av',0,X.wearLook(F.res.it)):''):R0.thumb('fish',0,F.res.n);if(u)im.src=u}}bindBig()}
function tfx(b,e,on,lb){var t=b.querySelector('.tch');if(on){if(!t){t=document.createElement('i');t.className='tch';b.appendChild(t)}var r=b.getBoundingClientRect();t.style.left=((e&&e.clientX!=null?e.clientX:r.left+r.width/2)-r.left)+'px';t.style.top=((e&&e.clientY!=null?e.clientY:r.top+r.height/2)-r.top)+'px';b.classList.add('prs');if(lb){var sp=b.querySelector('span');if(sp){if(sp.dataset.o==null)sp.dataset.o=sp.innerHTML;sp.innerHTML=lb}}}
  else{if(t)t.remove();b.classList.remove('prs');var sp2=b.querySelector('span');if(sp2&&sp2.dataset.o!=null){sp2.innerHTML=sp2.dataset.o;delete sp2.dataset.o}}}
function bindBig(){var b=$('fsBig');if(!b||b.disabled)return;var act=b.getAttribute('data-fs');
  b.addEventListener('pointermove',function(e){var t=b.querySelector('.tch');if(t){var r=b.getBoundingClientRect();t.style.left=(e.clientX-r.left)+'px';t.style.top=(e.clientY-r.top)+'px'}});
  if(act==='cast'){b.addEventListener('pointerdown',function(e){e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}F.charging=1;F.ct0=performance.now();tfx(b,e,1,'💪 힘 모으는 중…');loop()});
    var up=function(){tfx(b,null,0);if(!F||!F.charging)return;F.charging=0;cast()};b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up)}
  else if(act==='reel'){b.addEventListener('pointerdown',function(e){e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}F.hold=1;tfx(b,e,1,'🌀 감는 중…')});var u2=function(){tfx(b,null,0);if(F)F.hold=0};b.addEventListener('pointerup',u2);b.addEventListener('pointercancel',u2)}
  else if(act==='hook'){b.addEventListener('pointerdown',function(e){e.preventDefault();tfx(b,e,1);setTimeout(function(){tfx(b,null,0)},450);hook()})}}
function stopLoop(){cancelAnimationFrame(RAF);RAF=0;clearTimeout(F&&F.tm)}
function loop(){cancelAnimationFrame(RAF);var last=performance.now();
  (function step(now){if(!F){RAF=0;return}var dt=Math.min(.06,(now-last)/1000);last=now;
    if(F.charging){var t=(now-F.ct0)/1000,pw=Math.abs(((t*.75)%2)-1);pw=1-pw;F.pow=pw;var e=$('fsPw');if(e)e.style.width=(pw*100).toFixed(1)+'%';var tg=target(F.sp,pw);F.tg=tg;R3('aim',{x:tg.x,y:tg.y})}
    if(F.st==='reel')reelStep(dt);
    if(F.charging||F.st==='reel')RAF=requestAnimationFrame(step);else RAF=0})(last)}
function landOff(){if(F&&F.hk&&X.ready()){F.hk=0;X.rpc('pond_land',{ok:false}).then(function(){},function(){})}}
function fail(msg){stopLoop();shake(0);muStop(false);landOff();if(EL)EL.classList.remove('boss');R3('miss');bc('off');F.st='ready';F.note=msg+(F.cur?' (건 '+F.cur+'코인을 잃었어요)':'');F.cur=0;draw();setTimeout(function(){if(F&&F.st==='ready'){var t=target(F.sp,.45);R3('aim',{x:t.x,y:t.y,rod:F.rod})}},700)}
function cast(){if(!F||F.st!=='ready')return;F.note='';var tg=F.tg||target(F.sp,F.pow);F.tg=tg;var go=function(){F.st='wait';draw();R3('cast',{x:tg.x,y:tg.y,rod:F.rod});bc('cast',{x:+tg.x.toFixed(2),y:+tg.y.toFixed(2),r:F.rod});
    var R=RODS[F.rod],w=(R.bite[0]+Math.random()*(R.bite[1]-R.bite[0]))*1000+900,nib=Math.random()<.65?1+Math.floor(Math.random()*2):0;F.bt=Date.now()+w;
    for(var i=0;i<nib;i++)(function(at){setTimeout(function(){if(F&&F.st==='wait'){R3('nib');if(navigator.vibrate)try{navigator.vibrate(15)}catch(e){}}},at)})(900+(w-1400)*(i+1)/(nib+1));
    clearTimeout(F.tm);F.tm=setTimeout(function(){if(!F||F.st!=='wait')return;F.st='bite';F.bite0=Date.now();draw();R3('bite');bc('bite');if(navigator.vibrate)try{navigator.vibrate([60,40,60])}catch(e){}
      F.tm=setTimeout(function(){if(F&&F.st==='bite')fail('놓쳤어요. 찌가 들어가면 바로 챔질!')},R.win*1000)},w)};
  F.cur=0;localStorage.setItem('db-fstake',String(F.stake));
  if(X.ready()){F.st='busy';F.note='던지는 중…';draw();X.rpc('pond_cast',{stake:F.stake}).then(function(r){if(!F)return;if(r.error)throw r.error;X.setCoins(+r.data);F.cur=F.stake;go()}).catch(function(e){if(!F)return;F.st='ready';F.note=(e&&e.message)||'던지지 못했어요';draw()})}else go()}
var KD={0:{p:.35,z:1.1,g:1.3},1:{p:.55,z:1,g:1},2:{p:.75,z:1,g:.9},3:{p:.95,z:.9,g:1},4:{p:1.15,z:.82,g:.95},5:{p:1.55,z:.75,g:1.25},6:{p:.6,z:1,g:1}},OLD=0;
function noFn(e){var m=((e&&e.message)||'')+' '+((e&&e.code)||'');return /PGRST202|Could not find the function|does not exist/.test(m)}
function localK(){var r=Math.random()*100;return r<14?0:r<20?0:r<60?1:r<80?2:r<91?3:r<95?4:5}
function hook(){if(!F)return;if(F.st==='wait'){clearTimeout(F.tm);fail('너무 빨리 당겼어요');return}if(F.st!=='bite')return;clearTimeout(F.tm);F.hk=0;
  if(X.ready()&&!OLD){F.st='busy';F.note='걸었다! 무엇이 걸렸을까…';draw();X.rpc('pond_hook').then(function(r){if(!F)return;if(r.error)throw r.error;var d=r.data||{};F.hk=1;F.hd=d;reelGo(+d.k||0,!!d.pet)})
    .catch(function(e){if(!F)return;if(noFn(e)){OLD=1;reelGo(null)}else fail((e&&e.message)||'놓쳤어요')});return}
  if(X.ready())reelGo(null);else{var lk=localK();F.lk=lk;reelGo(lk,false)}}
function reelGo(k,pet){var R=RODS[F.rod],D=k==null?{p:.5+Math.random()*.7,z:1,g:1}:KD[k]||KD[1];F.k=k;F.boss=k===5;F.pk=k&&k!==6?pick(k,pet):null;
  F.st='reel';F.T=.4;F.P=0;F.hold=0;F.hi=0;F.lo=0;F.rt=0;F.rm=F.boss?'🔥 S급 대물이다! 끝까지 버텨요':'';F.burst=0;F.pull=D.p*(.88+Math.random()*.24);F.gain=D.g*(F.boss?Math.pow(R.spd,.35)/R.spd:1);var zw=(F.boss?.3+(R.zone-.3)*.5:R.zone)*D.z;F.lo0=.55-zw/2;F.hi0=.55+zw/2;
  draw();if(EL)EL.classList.toggle('boss',F.boss);R3('reel',{p:0,ten:.4,boss:F.boss&&F.pk?F.pk.n:null});bc('reel',F.boss&&F.pk?{b:F.pk.n}:null);
  if(F.boss){muStart();if(navigator.vibrate)try{navigator.vibrate([120,60,120,60,200])}catch(e){}}loop()}
/* S급 전투 음악: 160bpm 긴장감 루프 (자체 합성, 광장 음악은 잠시 멈춤) */
var MU={c:null,tm:0,st:0,nx:0,g:null,lp:null};
function muNote(t,f,d,ty,v,dst){var c=MU.c,o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(dst||MU.g);o.start(t);o.stop(t+d+.02)}
function muNoise(t,d,v,hp){var c=MU.c,n=c.sampleRate*d|0,b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(var i=0;i<n;i++)a[i]=Math.random()*2-1;var s=c.createBufferSource();s.buffer=b;var f=c.createBiquadFilter();f.type='highpass';f.frequency.value=hp;var g=c.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(f);f.connect(g);g.connect(MU.g);s.start(t)}
function muKick(t){var c=MU.c,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(40,t+.12);g.gain.setValueAtTime(.55,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(MU.g);o.start(t);o.stop(t+.18)}
var MU_B=[38,38,50,38,41,38,48,38, 36,36,48,36,41,36,45,43],MU_S=[74,0,77,0,74,0,81,79];
function mf(m){return 440*Math.pow(2,(m-69)/12)}
function muTick(){if(!MU.c)return;var c=MU.c,sp=60/160/2,ten=F&&F.st==='reel'?Math.min(1,F.T):.5,pr=F&&F.st==='reel'?Math.min(1,F.P):0;
  if(MU.lp)MU.lp.frequency.setTargetAtTime(500+ten*2600,c.currentTime,.08);
  while(MU.nx<c.currentTime+.12){var t=MU.nx,i=MU.st%16;muNote(t,mf(MU_B[i]),sp*.9,'sawtooth',.16,MU.lp);
    if(i%2===0)muKick(t);if(i%4===2)muNoise(t,.12,.22,1800);muNoise(t,.03,.06,7000);
    if(pr>.35&&i%2===1){var sn=MU_S[(MU.st>>1)%8];if(sn)muNote(t,mf(sn+(pr>.7?5:0)),sp*.7,'square',.045)}
    if(F&&F.burst>0&&i%2===0)muNote(t,mf(86),.07,'square',.05);
    MU.st++;MU.nx+=sp}}
function muStart(){if(!X.sndOn||!X.sndOn())return;try{var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;if(!MU.c){MU.c=new AC();MU.g=MU.c.createGain();MU.g.gain.value=.5;MU.g.connect(MU.c.destination);MU.lp=MU.c.createBiquadFilter();MU.lp.type='lowpass';MU.lp.Q.value=6;MU.lp.connect(MU.g)}
  if(MU.c.state!=='running')MU.c.resume();if(X.bgmPause)X.bgmPause();MU.g.gain.setValueAtTime(.5,MU.c.currentTime);MU.st=0;MU.nx=MU.c.currentTime+.05;clearInterval(MU.tm);MU.tm=setInterval(muTick,40);muTick()}catch(e){}}
function muStop(win){if(!MU.tm)return;clearInterval(MU.tm);MU.tm=0;var c=MU.c;try{var t=c.currentTime;if(win){[62,66,69,74].forEach(function(m,j){muNote(t+j*.11,mf(m+12),j===3?.7:.16,'square',.08)})}MU.g.gain.setTargetAtTime(.0001,t+(win?.9:.05),.12)}catch(e){}
  setTimeout(function(){if(MU.tm)return;try{c.suspend()}catch(e){}if(X.bgmResume)X.bgmResume()},win?1700:400)}
document.addEventListener('visibilitychange',function(){if(!MU.c||!MU.tm)return;try{if(document.hidden)MU.c.suspend();else MU.c.resume()}catch(e){}});
function shake(on){var st=document.getElementById('wStage');if(st)st.classList.toggle('fshk',!!on)}
function reelStep(dt){var R=RODS[F.rod],B=F.boss;F.rt+=dt;if(F.burst>0){F.burst-=dt;if(F.burst<=0)shake(0)}else if(Math.random()<dt*(.35+F.pull*.35)*(B?1.7:1)){F.burst=(B?.7:.5)+Math.random()*(B?1:.7);if(B)shake(1);
    F.rm=B?['🔥 S급이 날뛰어요! 손을 놓아요','⚠️ 엄청난 힘! 줄을 풀어 줘요','🌊 물 위로 튀어 올라요!'][Math.floor(Math.random()*3)]:['물고기가 도망쳐요! 살짝 놓아요','힘이 세요! 줄을 풀어 줘요','휙휙 당겨요!'][Math.floor(Math.random()*3)];var m=$('fsMsg');if(m)m.textContent=F.rm}
  var f=F.pull*(.55+.45*Math.sin(F.rt*(B?3.1:2.1)))+(F.burst>0?(B?.95:.9):0);
  if(F.hold)F.T+=dt*(.75+f*.45);else F.T-=dt*(1.15-f*.12);F.T+=f*dt*.18;F.T=Math.max(0,Math.min(1.2,F.T));
  var inZ=F.T>=F.lo0&&F.T<=F.hi0;if(inZ){F.P+=dt*.2*R.spd*(F.gain||1)/(.75+F.pull*.4);F.hi=0;F.lo=0;if(F.burst<=0&&F.rm){F.rm='';var m2=$('fsMsg');if(m2)m2.textContent=B?'좋아요! 조금만 더!':'좋아요, 그대로 감아요!'}}else{F.P=Math.max(0,F.P-dt*(B?.05:.035));if(F.T>F.hi0)F.hi+=dt;else F.lo+=dt}
  var n=$('fsN');if(n){n.style.left=(F.T/1.2*100).toFixed(1)+'%';n.className='n'+(F.T>F.hi0?' hi':'')}var pg=$('fsPg');if(pg)pg.style.width=(Math.min(1,F.P)*100).toFixed(1)+'%';var dd=$('fsD');if(dd)dd.textContent=Math.max(0,(1-F.P)*(B?14:6)).toFixed(1)+'m';
  R3('reel',{p:Math.min(1,F.P)*.92,ten:Math.min(1,F.T)});
  if(F.hi>(B?.75:.9)){fail(B?'줄이 끊어졌어요! S급은 세게 당길 때 꼭 손을 놓아요':'줄이 끊어졌어요! 세게 당길 땐 손을 놓아요');return}if(F.lo>(B?1.4:1.7)&&F.rt>1.2){fail('바늘이 빠졌어요. 느슨하면 도망가요');return}
  if(F.P>=1)land()}
function pick(k,pet){if(pet)return {n:'상어',cm:250+Math.floor(Math.random()*201)};var L=((F.sp.k==='lake'?LAKE:SEA)[k]||[]).filter(function(x){return x[0]!=='상어'}),f=L[Math.floor(Math.random()*L.length)],cm=f[1]+Math.floor(Math.random()*(f[2]-f[1]+1));return {n:f[0],cm:cm}}
function land(){stopLoop();shake(0);if(F.boss)muStop(true);F.st='busy';F.note=F.boss?'🔥 S급을 끌어올리는 중…':'끌어올리는 중…';draw();if(EL)EL.classList.remove('boss');
  var done=function(k,pay,stake,pet,dup,it){if(!F)return;if(k===6&&FW[it]){var ri={n:FW[it],it:it,k:6,gr:'착용',junk:false,cm:0,pay:pay,stake:stake,dup:!!dup,item:1};F.res=ri;F.st='res';F.cur=0;draw();R3('catch',{fish:'보물 상자',cm:30,gr:'희귀'});bc('catch',{f:'보물 상자',cm:30,g:'희귀'});
      X.emo('🎁');X.say('🎣 낚시로 '+ri.n+' 건졌어요!'+(ri.dup?'':' 👕 착용 가능'));if(!ri.dup&&X.reload)X.reload();return}
    k=Math.max(0,Math.min(5,k|0));var junk=!k,r=junk?{n:JUNK[Math.floor(Math.random()*JUNK.length)],cm:0}:(F.pk&&F.k===k?F.pk:pick(k,pet));r.k=k;r.pet=!!pet;r.dup=!!dup;r.gr=GR[k];r.junk=junk;r.pay=pay;r.stake=stake;
    if(!junk){var D=dex(),o=D[r.n]||{c:0,b:0};r.nw=!o.c;r.best=!r.nw&&r.cm>o.b;o.c++;o.b=Math.max(o.b,r.cm);D[r.n]=o;try{localStorage.setItem(dexKey(),JSON.stringify(D))}catch(e){}}
    F.res=r;F.st='res';F.cur=0;draw();R3('catch',{fish:r.n,cm:r.cm,gr:junk?'':r.gr});bc('catch',{f:r.n,cm:r.cm,g:junk?'':r.gr});
    X.emo(k>=3?'🎉':junk?'😅':'🐟');X.say(junk?'🎣 '+r.n+' 낚았어요 ㅋㅋ':(k===5?'👑 S급 ':'')+'🎣 '+r.n+' '+r.cm+'cm 잡았어요!'+(pay>stake&&stake?' +'+pay+'코인':'')+(r.pet&&!r.dup?' 🦈 상어 펫 GET':r.nw?' 📖NEW':''));if(r.pet&&X.reload)X.reload()};
  var fin=function(d){X.setCoins(X.coins()+(+d.pay||0));done(+d.k||0,+d.pay||0,+d.stake||0,!!d.pet,!!d.dup,String(d.it||''))};
  if(X.ready()&&F.hk){F.hk=0;X.rpc('pond_land',{ok:true}).then(function(r){if(r.error)throw r.error;fin(r.data||{})}).catch(function(e){if(!F)return;fail((e&&e.message)||'놓쳤어요')})}
  else if(X.ready())X.rpc('pond_pull').then(function(r){if(r.error)throw r.error;fin(r.data||{})}).catch(function(e){if(!F)return;fail((e&&e.message)||'놓쳤어요')});
  else{var lk=F.lk!=null?F.lk:localK();done(lk,0,0)}}
function again(){if(!F)return;R3('off');F.st='ready';F.note='';F.res=null;var sp=spot();if(sp)F.sp=sp;var t=target(F.sp,.45);R3('aim',{x:t.x,y:t.y,rod:F.rod});bc('aim',{x:+t.x.toFixed(2),y:+t.y.toFixed(2),r:F.rod});draw()}
function rodSheet(){var cur=F?F.rod:rodK();X.sheet('<div class="frd"><h2 style="margin:0 0 4px">🎣 내 낚싯대</h2><p class="wsub" style="margin:0 0 10px">좋은 낚싯대일수록 입질이 빨리 오고, 챔질 시간이 넉넉하고, 감기가 쉬워요. 상점에서 살 수 있어요.</p>'+
  RODS.map(function(R,i){var have=haveRod(i),gr=i?X.gradeOf(R.p):'일반';return '<div class="it'+(i===cur?' on':'')+'"><img alt="" data-th="rod|'+i+'|"><div><b>'+esc(R.n)+' <em class="tb" style="background:'+X.PETRC()[gr]+'">'+gr+'</em></b><span>'+esc(R.d)+'</span></div>'+
    (i===cur?'<em class="tb" style="background:#14A37F">쓰는 중</em>':have?'<button class="btn s" data-frod="'+i+'">쓰기</button>':'<button class="btn s" data-fgo="shop">'+R.p+'코인</button>')+'</div>'}).join('')+'</div>');X.thFill()}
function dexSheet(tab){tab=tab||'lake';var D=dex(),L=tab==='lake'?LAKE:SEA,all=[];[1,2,3,4,5].forEach(function(k){(L[k]||[]).forEach(function(f){all.push({n:f[0],k:k})})});
  var tot=0,got=0;[LAKE,SEA].forEach(function(T){[1,2,3,4,5].forEach(function(k){(T[k]||[]).forEach(function(f){tot++;if(D[f[0]])got++})})});
  X.sheet('<div class="fdx"><h2>📖 물고기 도감</h2><p class="wsub" style="margin:0">'+got+' / '+tot+'종 잡았어요 · 이 폰에 저장돼요</p><div class="bar"><i style="width:'+(got/tot*100).toFixed(1)+'%"></i></div>'+
    '<div class="tabs"><button data-fdx="lake" class="'+(tab==='lake'?'on':'')+'">🏞️ 호수</button><button data-fdx="sea" class="'+(tab==='sea'?'on':'')+'">🌊 바다</button></div><div class="gd">'+
    all.map(function(o){var d=D[o.n],gc=GCOL[GR[o.k]];return d?'<div class="it" style="border-color:'+gc+'"><div class="pic"><img alt="" data-th="fish|0|'+esc(o.n)+'"></div><b>'+esc(o.n)+'</b><span>최고 '+d.b+'cm · '+d.c+'마리</span><em class="tb" style="background:'+gc+'">'+GR[o.k]+'</em></div>':
      '<div class="it no"><div class="pic">?</div><b>???</b><span>&nbsp;</span><em class="tb" style="background:'+gc+';opacity:.55">'+GR[o.k]+'</em></div>'}).join('')+'</div></div>');X.thFill()}
function click(e){if(e.target.closest('.fsh [data-ride]')){setTimeout(close,0);return false}var t=e.target.closest('[data-fs],[data-fstk],[data-frod],[data-fdx],[data-fgo]');if(!t)return false;
  if(t.hasAttribute('data-fstk')){if(!F||F.st!=='ready')return true;F.stake=+t.getAttribute('data-fstk');if(F.stake>X.coins()){X.toast('코인이 부족해요');F.stake=0}draw();return true}
  if(t.hasAttribute('data-frod')){var k=+t.getAttribute('data-frod');localStorage.setItem('db-rod',String(k));if(F){F.rod=k;if(F.st==='ready'||F.st==='res'){var tg=target(F.sp,.45);R3('aim',{x:tg.x,y:tg.y,rod:k});bc('aim',{x:+tg.x.toFixed(2),y:+tg.y.toFixed(2),r:k})}draw()}X.closeSheet();X.toast('🎣 '+RODS[k].n+'로 바꿨어요');return true}
  if(t.hasAttribute('data-fdx')){dexSheet(t.getAttribute('data-fdx'));return true}
  if(t.hasAttribute('data-fgo')){X.closeSheet();X.openShop();return true}
  var a=t.getAttribute('data-fs');if(a==='x'){close();return true}if(a==='rod'){rodSheet();return true}if(a==='dex'){dexSheet();return true}if(a==='guide'){guide();return true}if(a==='again'){again();return true}if(a==='wear'){var wi=F&&F.res&&F.res.it;close();if(wi&&X.wear)setTimeout(function(){X.wear(wi)},150);return true}return false}
// 다른 회원 낚시 보여 주기
function hear(p){var W=X.W();if(!p||!p.u||p.u===X.meId()||!W.on||!W.R||!W.R.fishing)return;var s=p.s,o={};if(p.x!=null){o.x=+p.x;o.y=+p.y}if(p.r!=null)o.rod=Math.max(0,Math.min(4,+p.r|0));
  if(s==='reel'&&p.b)o.boss=String(p.b).slice(0,10);if(s==='catch'){o.fish=String(p.f||'붕어').slice(0,10);o.cm=+p.cm||0;o.gr=['일반','희귀','영웅','전설','S급'].indexOf(p.g)>-1?p.g:''}
  if(['aim','cast','bite','reel','catch','off'].indexOf(s)<0)return;W.R.fishing(p.u,s,o)}
window.DBFish={near:function(){return !!spot()},start:function(){if(!F)open()},init:function(api){X=api;css();clearInterval(CHK);CHK=setInterval(check,700);check()},stop:function(){if(F)close()},click:click,hear:hear,on:function(){return !!F},rods:RODS,dex:function(){dexSheet()},
  leave:function(){clearInterval(CHK);CHK=0;if(F){bc('off');F=null}stopLoop();if(EL){EL.remove();EL=null}BTN=null;document.body.classList.remove('fishing')}};
})();

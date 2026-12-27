/* ---------- 감귤마켓: 대표님끼리 직거래·구하기·무료 나눔 ----------
   #/market 목록 · #/market/new 올리기 · #/market/<글번호> 자세히 · #/market/edit/<글번호> 고치기 · #/market/me 내 거래 · #/market/score 감귤 점수 · #/market/guide 거래 가이드
   저장(SQL 바꿀 것 없음):
   - 매물: posts topic='market', body '[mk]{"t":"sell|buy|free","c":분류,"pr":가격,"dl":"meet|ship|both","pl":직거래 장소,"rg":지역,"ng":가격 제안}' + 줄바꿈 + 설명. site=지역.
     "t"를 맨 앞에 둬요(서버 칭호 확인이 '[mk]{"t":"free"'로 무료 나눔을 찾아요).
   - 댓글·표시: answers target 'p'+글번호. 보통 댓글은 그냥 글, 표시는 [mkst]on|res|done(상태, 글쓴이) [mkto]uid(나눔 받을 분, 글쓴이, '-'는 취소)
     [mkgot](받았어요, 받는 분) [mkfav](찜) [mkwant](받고 싶어요) [mkup](끌어올리기, 글쓴이)
   - 점수(index.html mkPts): 매물 1점 + 다른 대표님 매물에 댓글 0.5점(글마다 한 번) + 무료 나눔 완료 2점(받는 분이 '받았어요'를 눌러야)
   - 나눔 칭호(index.html MKT, 서버 market.sql): 1번 첫 나눔 · 3번 나눔 이웃 · 10번 나눔 천사 · 30번 감귤 나눔왕
   index.html 함수는 window.DBMX로 받아요(index 코드는 app() 안 지역 변수라 전역이 아니에요). */
(function(){
'use strict';
var X=window.DBMX;
function C(){return X.C}function esc(s){return X.esc(s)}function toast(t){return X.toast(t)}
var CAT=[['chem','세제·약품'],['mach','장비·기계'],['tool','청소 도구'],['sup','소모품'],['car','차량·운반'],['etc','기타']],CATN={};CAT.forEach(function(c){CATN[c[0]]=c[1]});
var TYN={sell:'팔아요',buy:'구해요',free:'무료 나눔'};
var MK={t:'all',c:'',q:'',all:false,sh:false,files:[],keep:[],ed:null,sent:{}};
var LS='db-mkreg';
function meId(){return X.meId()}
function won(n){n=Math.round(+n||0);return n.toLocaleString('ko-KR')+'원'}
function wonS(n){n=Math.round(+n||0);if(n>=10000&&n%1000===0){var m=n/10000;return (m%1===0?m:m.toFixed(1).replace(/\.0$/,''))+'만원'}return won(n)}
function rgName(id){return id&&id!=='all'?(X.regShort(id)||''):'전국'}
function rgNow(){var s=localStorage.getItem(LS);if(s==='all'||(s&&X.REGBY[s]))return s;var m=X.myRegion();return m&&m!=='etc'?m:'all'}
function info(p){return X.mkInfo(p)}
function ans(p){return X.mkA(p.id)}
function plain(a){return String(a.body||'').indexOf('[mk')!==0}
function cmts(p){return ans(p).filter(plain)}
function favs(p){return ans(p).filter(function(a){return a.body==='[mkfav]'})}
function wants(p){var u={};ans(p).forEach(function(a){if(a.body==='[mkwant]'&&a.uid!==p.uid)u[a.uid]=a});return Object.keys(u).map(function(k){return u[k]})}
function mine(p,b){return ans(p).filter(function(a){return a.uid===C().uid&&a.body===b})}
function upAt(p){var t=String(p.created_at||'');ans(p).forEach(function(a){if(a.uid===p.uid&&a.body==='[mkup]'&&String(a.created_at)>t)t=String(a.created_at)});return t}
function st(p){return X.mkSt(p)}
function stTag(p,o){var s=st(p);o=o||info(p);if(s.c==='done')return '<em class="mk-st done">'+(o.t==='free'?(s.closed?'나눔 마감':'나눔 완료'):o.t==='buy'?'구했어요':'거래 완료')+'</em>';
  if(s.c==='res')return '<em class="mk-st res">'+(o.t==='free'?'받을 분 정함':'예약 중')+'</em>';return ''}
function prTxt(o){return o.t==='free'?'무료 나눔':o.t==='buy'?(o.pr>0?wonS(o.pr)+' 까지':'가격 제안 받아요'):(o.pr>0?wonS(o.pr):'가격 제안')}
function dlTxt(o){return o.dl==='ship'?'택배':o.dl==='both'?'직거래 · 택배':'직거래'}
function list(){return (C().mk||[]).slice()}
function ago(t){return X.ago(t)}
function hit(p,o,w){if(!w)return true;var h=X.norm?X.norm(p.title+' '+o.desc+' '+(o.pl||'')+' '+(CATN[o.c]||'')):'';return h.indexOf(w)>-1}

/* ---------- 그림 ---------- */
var MID=0;
function mascot(w,mood){var i='mkg'+(++MID);return '<svg class="mk-masc" viewBox="0 0 120 124" width="'+w+'" height="'+Math.round(w*124/120)+'" aria-hidden="true"><defs><radialGradient id="'+i+'" cx="36%" cy="30%" r="78%"><stop offset="0" stop-color="#FFC877"/><stop offset=".5" stop-color="#FF9A2B"/><stop offset="1" stop-color="#EC6E0C"/></radialGradient></defs>'+
  '<ellipse cx="60" cy="114" rx="33" ry="6" fill="rgba(120,60,0,.16)"/>'+
  '<path d="M60 28c28 0 45 17 45 41s-19 40-45 40-45-16-45-40 17-41 45-41z" fill="url(#'+i+')"/>'+
  '<g fill="rgba(255,255,255,.28)"><circle cx="36" cy="52" r="2.2"/><circle cx="44" cy="44" r="1.6"/><circle cx="31" cy="64" r="1.6"/><circle cx="86" cy="50" r="1.8"/><circle cx="92" cy="62" r="1.4"/></g>'+
  '<path d="M58 30c-1-7 1-13 5-17" stroke="#6B4A2B" stroke-width="4.5" fill="none" stroke-linecap="round"/>'+
  '<path d="M62 22c8-11 23-13 32-7-6 10-20 14-32 7z" fill="#41A64F"/><path d="M65 20c8-4 16-5 25-4" stroke="#2E7D3A" stroke-width="2" fill="none" stroke-linecap="round"/>'+
  (mood==='wink'?'<path d="M40 66q6-6 12 0" stroke="#3A2412" stroke-width="4.5" fill="none" stroke-linecap="round"/>':'<ellipse cx="46" cy="66" rx="5" ry="6.6" fill="#3A2412"/><circle cx="47.8" cy="63.2" r="1.8" fill="#fff"/>')+
  '<ellipse cx="74" cy="66" rx="5" ry="6.6" fill="#3A2412"/><circle cx="75.8" cy="63.2" r="1.8" fill="#fff"/>'+
  '<ellipse cx="35" cy="78" rx="7" ry="4.5" fill="#FF6B6B" opacity=".42"/><ellipse cx="85" cy="78" rx="7" ry="4.5" fill="#FF6B6B" opacity=".42"/>'+
  '<path d="M50 79q10 11 20 0" stroke="#3A2412" stroke-width="4.5" fill="none" stroke-linecap="round"/></svg>'}
var ICO={chem:'<path d="M10 4h6v4l3 3v11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V11l3-3z"/><path d="M7 15h12"/>',
  mach:'<rect x="5" y="9" width="12" height="10" rx="3"/><path d="M17 12h3v4h-3M9 9V6h4v3M8 22h6"/>',
  tool:'<path d="M14 3l7 7-4 4-7-7zM10 7l-7 7 4 4 7-7"/>',sup:'<path d="M4 8l8-4 8 4v9l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v9"/>',
  car:'<path d="M3 15V8h11v7M14 10h4l3 3v2H3"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',etc:'<path d="M4 12l8-8h8v8l-8 8z"/><circle cx="16" cy="8" r="1.5"/>'};
function ico(c,s){return '<svg viewBox="0 0 24 24" width="'+(s||28)+'" height="'+(s||28)+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICO[c]||ICO.etc)+'</svg>'}
function ph(p,i){var k=(p.photos||[])[i||0];return k&&X.PH[k]?X.PH[k]:''}
function thumb(p,o,cls){var u=ph(p);return u?'<img class="'+(cls||'mk-th')+'" src="'+esc(u)+'" alt="" loading="lazy">':'<span class="'+(cls||'mk-th')+' none c-'+esc(o.c||'etc')+'">'+ico(o.c,30)+'</span>'}
function who(u){return '<span class="mk-who">'+(X.charSVG(u)||'')+'</span>'}

/* ---------- 모양 ---------- */
function css(){if(document.getElementById('mkCss'))return;var s=document.createElement('style');s.id='mkCss';s.textContent=[
 '.mk{--o:#F27A12;--od:#C8560A;--ol:#FFF3E6;--ol2:#FFE3C7;--g:#14A37F;--bl:#1E7BE6;color:var(--t)}',
 '.mk-hero{position:relative;overflow:hidden;border-radius:22px;margin:8px 0 12px;padding:18px 16px 46px;background:linear-gradient(150deg,#FFB04A 0%,#FF8A1E 48%,#F2700F 100%);color:#fff;box-shadow:0 10px 24px rgba(242,122,18,.25)}',
 '.mk-hero h2{margin:0;font-size:26px;font-weight:900;letter-spacing:-.5px;line-height:1.15}.mk-hero p{margin:4px 0 0;font-size:14px;font-weight:600;opacity:.95;max-width:62%}',
 '.mk-hero .mk-masc{position:absolute;right:6px;top:8px;filter:drop-shadow(0 6px 10px rgba(120,50,0,.25))}',
 '.mk-hero:after{content:"";position:absolute;left:0;right:0;bottom:0;height:30px;background:repeating-linear-gradient(90deg,#fff 0 26px,#FFE2C4 26px 52px);border-radius:0 0 22px 22px;clip-path:polygon(0 30%,100% 30%,100% 100%,0 100%)}',
 '.mk-hero .mk-pills{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px;position:relative;z-index:1}',
 '.mk-pill{display:inline-flex;align-items:center;gap:4px;border:0;border-radius:999px;padding:7px 12px;font:inherit;font-size:13.5px;font-weight:800;background:rgba(255,255,255,.95);color:var(--od);cursor:pointer}.mk-pill.dark{background:rgba(90,35,0,.28);color:#fff}',
 '.mk-seg{display:flex;background:#F4EEE8;border-radius:14px;padding:4px;gap:2px;margin:2px 0 10px}.mk-seg button{flex:1;border:0;background:transparent;border-radius:11px;padding:9px 0;font:inherit;font-size:14.5px;font-weight:800;color:#7A6656;cursor:pointer}',
 '.mk-seg button.on{background:#fff;color:var(--od);box-shadow:0 1px 4px rgba(80,40,0,.12)}',
 '.mk-sbox{display:flex;align-items:center;gap:8px;border:1.5px solid #F1E4D6;border-radius:14px;padding:0 12px;background:#fff}.mk-sbox input{flex:1;border:0;outline:0;font:inherit;font-size:16px;padding:11px 0;background:transparent;min-width:0}',
 '.mk-chips{display:flex;gap:6px;overflow-x:auto;padding:10px 0 4px;margin:0 -16px;padding-left:16px;padding-right:16px;scrollbar-width:none}.mk-chips::-webkit-scrollbar{display:none}',
 '.mk-chips button{flex:0 0 auto;border:1px solid #F0E2D4;background:#fff;border-radius:999px;padding:6px 12px;font:inherit;font-size:13.5px;font-weight:700;color:#6E5B4C;cursor:pointer}.mk-chips button.on{background:var(--o);border-color:var(--o);color:#fff}',
 '.mk-chips .sep{flex:0 0 1px;background:#EADCCD;margin:4px 2px}',
 '.mk-h3{display:flex;align-items:center;justify-content:space-between;margin:16px 2px 8px;font-size:16px;font-weight:900}.mk-h3 small{font-size:12.5px;font-weight:700;color:var(--t3)}',
 '.mk-top{display:flex;gap:10px;overflow-x:auto;margin:0 -16px;padding:0 16px 6px;scrollbar-width:none}.mk-top::-webkit-scrollbar{display:none}',
 '.mk-tc{flex:0 0 136px;width:136px;min-width:0;display:block;color:inherit;text-decoration:none;position:relative}.mk-tc .mk-th2{width:136px;height:136px;border-radius:16px;object-fit:cover;display:flex;align-items:center;justify-content:center;background:var(--ol)}',
 '.mk-tc b{display:block;font-size:14px;margin-top:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mk-tc i{font-style:normal;font-size:14px;font-weight:900}.mk-tc .rk{position:absolute;left:8px;top:8px;width:26px;height:26px;border-radius:50%;background:var(--o);color:#fff;font-size:13px;font-weight:900;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.2)}',
 '.mk-list{display:flex;flex-direction:column}',
 '.mk-card{display:flex;gap:12px;padding:12px 2px;border-bottom:1px solid #F3ECE5;color:inherit;text-decoration:none;align-items:flex-start}.mk-card:active{background:#FFFAF5}',
 '.mk-th{flex:0 0 92px;width:92px;height:92px;border-radius:14px;object-fit:cover;background:var(--ol)}.mk-th.none,.mk-th2.none,.mk-ph.none{display:flex;align-items:center;justify-content:center;color:#E4A56B}',
 '.c-chem{background:#E8F7EE!important;color:#3B9E4A!important}.c-mach{background:#FFF3DC!important;color:#C99700!important}.c-tool{background:#EEE9FB!important;color:#7A5AF0!important}.c-sup{background:#E7F2FD!important;color:#1E7BE6!important}.c-car{background:#FDEBEF!important;color:#D6577F!important}',
 '.mk-ci{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}.mk-ci b{font-size:15.5px;font-weight:700;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
 '.mk-ci small{font-size:12.5px;color:var(--t3)}.mk-ci .mk-pr{font-size:16.5px;font-weight:900;margin-top:2px}.mk-pr.t-free{color:var(--g)}.mk-pr.t-buy{color:var(--bl)}',
 '.mk-ci .mk-ft{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:3px}.mk-ci .cnt2{margin-left:auto;font-size:12.5px;color:var(--t3);white-space:nowrap}',
 '.mk-ty{font-style:normal;font-size:11.5px;font-weight:800;border-radius:6px;padding:1px 7px;background:var(--ol);color:var(--od)}.mk-ty.t-buy{background:#E7F2FD;color:#1E66C8}.mk-ty.t-free{background:#E3F6EF;color:#0E8466}',
 '.mk-dl{font-style:normal;font-size:11.5px;font-weight:700;color:#7A6656;border:1px solid #EFE3D7;border-radius:6px;padding:0 6px}',
 '.mk-st{font-style:normal;font-size:11.5px;font-weight:800;border-radius:6px;padding:1px 7px;color:#fff;background:#14A37F}.mk-st.done{background:#8E98A6}',
 '.mk-card.dim{opacity:.55}',
 '.mk-fab{position:fixed;right:16px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:7;display:inline-flex;align-items:center;gap:6px;background:var(--o);color:#fff;font-weight:900;font-size:16px;padding:13px 20px;border-radius:999px;box-shadow:0 8px 20px rgba(242,122,18,.42);text-decoration:none}',
 '.hastb .mk-fab{bottom:calc(78px + env(safe-area-inset-bottom))}@media(min-width:600px){.mk-fab{right:calc(50vw - 264px)}}',
 '.mk-empty{text-align:center;padding:26px 10px 18px;color:var(--t2)}.mk-empty b{display:block;color:var(--t);font-size:16px;margin:8px 0 2px}',
 '.mk-links{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:18px 0 6px}.mk-links a,.mk-links button{display:flex;flex-direction:column;align-items:center;gap:4px;border:1px solid #F1E4D6;border-radius:14px;padding:12px 4px;background:#FFFCF8;color:var(--t);font:inherit;font-size:13px;font-weight:800;text-decoration:none;cursor:pointer}.mk-links svg{color:var(--o)}',
 '.mk-gal{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;margin:8px -16px 0;scrollbar-width:none;position:relative}.mk-gal::-webkit-scrollbar{display:none}',
 '.mk-gal img,.mk-gal .mk-ph{flex:0 0 100%;width:100%;aspect-ratio:1/1;max-height:440px;object-fit:cover;scroll-snap-align:center;background:#F6F1EC}',
 '.mk-gn{position:relative;margin-top:-34px;margin-bottom:10px;text-align:right;pointer-events:none}.mk-gn span{display:inline-block;background:rgba(20,20,20,.55);color:#fff;font-size:12px;font-weight:700;border-radius:999px;padding:2px 9px}',
 '.mk-seller{display:flex;gap:10px;align-items:center;padding:12px 0;border-bottom:1px solid #F3ECE5;color:inherit;text-decoration:none}',
 '.mk-who{flex:0 0 46px;width:46px;height:46px;border-radius:50%;overflow:hidden;background:#FFF1E2;display:flex;align-items:flex-end;justify-content:center}.mk-who svg{width:46px;height:46px}',
 '.mk-seller .mk-nm{flex:1;min-width:0}.mk-seller .mk-nm b{display:block;font-size:15.5px}.mk-seller .mk-nm small{font-size:12.5px;color:var(--t3)}',
 '.mk-badge{display:inline-flex;align-items:center;gap:3px;font-size:11.5px;font-weight:800;color:#B2530A;background:#FFF0DF;border:1px solid #FFD8B0;border-radius:999px;padding:1px 8px;margin-left:4px;vertical-align:2px}',
 '.mk-score{text-align:right;flex:0 0 auto}.mk-score b{display:block;font-size:17px;color:var(--od);font-weight:900}.mk-score small{font-size:11px;color:var(--t3)}',
 '.mk-dt h1{font-size:21px;line-height:1.35;margin:14px 0 2px}.mk-dt .mk-meta{font-size:13px;color:var(--t3)}.mk-dt .bigpr{font-size:24px;font-weight:900;margin:8px 0 2px}',
 '.mk-box{border-radius:16px;background:#FFF8F1;border:1px solid #F7E6D4;padding:12px 14px;margin:12px 0;display:flex;flex-direction:column;gap:6px;font-size:14.5px}.mk-box div{display:flex;gap:8px}.mk-box span{flex:0 0 64px;color:#8A6A50;font-weight:700}',
 '.mk-box .ship{font-size:13px;color:#B2530A;font-weight:700}',
 '.mk-desc{white-space:pre-wrap;font-size:16px;line-height:1.65;margin:12px 0}',
 '.mk-act{display:flex;gap:8px;margin:12px 0}.mk-act>*{flex:1}',
 '.mk-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:1.5px solid #F0DFCC;background:#fff;border-radius:14px;padding:12px 10px;font:inherit;font-size:15px;font-weight:800;color:var(--t);cursor:pointer;text-decoration:none}',
 '.mk-btn.o{background:var(--o);border-color:var(--o);color:#fff}.mk-btn.g{background:var(--g);border-color:var(--g);color:#fff}.mk-btn.on{border-color:var(--o);color:var(--od);background:var(--ol)}.mk-btn:disabled{opacity:.5}',
 '.mk-own{border:1px dashed #EBC9A6;border-radius:16px;padding:12px;margin:12px 0;background:#FFFCF8}.mk-own h4{margin:0 0 8px;font-size:14px;color:#8A5A2E}',
 '.mk-own .mk-seg{margin:0 0 8px}.mk-own .mk-row{display:flex;gap:6px;flex-wrap:wrap}.mk-own .mk-row .mk-btn{flex:1;padding:10px 6px;font-size:14px;min-width:90px}',
 '.mk-pick{display:flex;flex-direction:column;gap:6px;margin-top:6px}.mk-pick button{display:flex;align-items:center;gap:8px;border:1px solid #F0E2D4;background:#fff;border-radius:12px;padding:8px 10px;font:inherit;text-align:left;cursor:pointer}.mk-pick button b{flex:1}.mk-pick button.on{border-color:var(--g);background:#ECFAF4}',
 '.mk-pick .mk-who{flex-basis:32px;width:32px;height:32px}.mk-pick .mk-who svg{width:32px;height:32px}',
 '.mk-got{border-radius:16px;background:#ECFAF4;border:1.5px solid #9EDFC6;padding:14px;margin:12px 0;text-align:center}.mk-got b{display:block;font-size:16px;margin-bottom:8px}',
 '.mk-cm{display:flex;gap:10px;padding:10px 0;border-bottom:1px solid #F5EFE9}.mk-cm .mk-who{flex-basis:34px;width:34px;height:34px}.mk-cm .mk-who svg{width:34px;height:34px}.mk-cm div{flex:1;min-width:0}.mk-cm b{font-size:14px}.mk-cm small{font-size:12px;color:var(--t3);margin-left:6px}.mk-cm p{margin:2px 0 0;font-size:15px;white-space:pre-wrap;word-break:break-word}',
 '.mk-cm .mk-x{border:0;background:none;color:#C0392B;font-size:12.5px;padding:0 0 0 6px;cursor:pointer}.mk-cm .own{font-style:normal;font-size:11px;font-weight:800;color:var(--od);background:var(--ol);border-radius:5px;padding:0 5px;margin-left:4px}',
 '.mk-cmf{display:flex;gap:8px;margin:10px 0 4px;align-items:flex-end}.mk-cmf textarea{flex:1;border:1.5px solid #F0E2D4;border-radius:14px;padding:11px 12px;font:inherit;font-size:16px;min-height:46px;max-height:140px;resize:none;outline:0}.mk-cmf button{flex:0 0 auto;border:0;background:var(--o);color:#fff;font:inherit;font-weight:900;border-radius:14px;padding:12px 16px;cursor:pointer}',
 '.mk-note{font-size:12.5px;color:var(--t3);margin:10px 2px;line-height:1.5}',
 '.mk-form .mk-seg{margin:4px 0 0}.mk-form .mk-hint{font-size:12.5px;color:var(--t3);margin:-4px 2px 0}.mk-form .prw{position:relative}.mk-form .prw input{padding-right:40px}.mk-form .prw span{position:absolute;right:14px;top:50%;transform:translateY(-50%);color:var(--t3);font-weight:700}',
 '.mk-cats{display:flex;flex-wrap:wrap;gap:6px}.mk-cats label{display:inline-flex;align-items:center;gap:4px;border:1.5px solid #F0E2D4;border-radius:999px;padding:7px 12px;font-size:14px;font-weight:700;cursor:pointer;background:#fff}.mk-cats input{display:none}.mk-cats label:has(input:checked){border-color:var(--o);background:var(--ol);color:var(--od)}',
 '.mk-dls{display:flex;gap:8px}.mk-dls label{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;border:1.5px solid #F0E2D4;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;background:#fff}.mk-dls input{width:18px;height:18px;accent-color:#F27A12}.mk-dls label:has(input:checked){border-color:var(--o);background:var(--ol)}',
 '.mk-shipn{border-radius:12px;background:#FFF4E6;color:#9A4A09;font-size:13.5px;font-weight:700;padding:9px 12px}',
 '.mk-phs{display:flex;gap:8px;flex-wrap:wrap}.mk-phs .p{position:relative;width:76px;height:76px}.mk-phs img{width:76px;height:76px;object-fit:cover;border-radius:12px}.mk-phs .p button{position:absolute;right:-6px;top:-6px;width:24px;height:24px;border-radius:50%;border:0;background:#333;color:#fff;font-size:13px;line-height:24px;padding:0;cursor:pointer}',
 '.mk-phs .add{width:76px;height:76px;border:1.5px dashed #E8C9A8;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:12px;color:#B07A4A;font-weight:700;cursor:pointer;background:#FFFCF8}.mk-phs .add input{display:none}',
 '.mk-rgs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}.mk-rgs button{border:1.5px solid var(--line);background:#fff;border-radius:12px;padding:11px 4px;font:inherit;font-size:14px;font-weight:700;cursor:pointer}.mk-rgs button.on{border-color:var(--o);background:var(--ol);color:var(--od)}.mk-rgs button small{display:block;font-size:11px;color:var(--t3);font-weight:600}',
 '.mk-ladder{display:flex;flex-direction:column;gap:8px;margin:8px 0}.mk-lr{display:flex;align-items:center;gap:10px;border:1px solid #F1E4D6;border-radius:14px;padding:10px 12px;background:#fff}.mk-lr.ok{background:#FFF5E9;border-color:#FFD3A6}',
 '.mk-lr .mk-n{flex:0 0 40px;height:40px;border-radius:12px;background:#F6EEE6;display:flex;align-items:center;justify-content:center;font-weight:900;color:#9C7B60;font-size:13px}.mk-lr.ok .mk-n{background:var(--o);color:#fff}',
 '.mk-lr div{flex:1}.mk-lr b{display:block;font-size:15px}.mk-lr small{font-size:12px;color:var(--t3)}.mk-bar{height:6px;border-radius:9px;background:#F3E8DD;overflow:hidden;margin-top:5px}.mk-bar i{display:block;height:100%;background:var(--o);border-radius:9px}',
 '.mk-rules{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.mk-rules div{border-radius:14px;background:#FFF8F1;border:1px solid #F7E6D4;text-align:center;padding:12px 4px}.mk-rules b{display:block;font-size:22px;color:var(--od);font-weight:900}.mk-rules small{font-size:12.5px;color:#7A6656;font-weight:700}',
 '.mk-rank{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #F5EFE9}.mk-rank .mk-r{flex:0 0 26px;font-weight:900;color:var(--od);text-align:center}.mk-rank .mk-who{flex-basis:36px;width:36px;height:36px}.mk-rank .mk-who svg{width:36px;height:36px}.mk-rank div{flex:1;min-width:0}.mk-rank small{display:block;font-size:12px;color:var(--t3)}.mk-rank em{font-style:normal;font-weight:900;color:var(--od)}',
 '.mk-gd ol{padding-left:20px;margin:8px 0}.mk-gd li{margin:6px 0;line-height:1.55}.mk-gd h3{font-size:16px;margin:18px 0 4px}',
 '.mk-tabs2{display:flex;gap:6px;margin:10px 0}.mk-tabs2 a{flex:1;text-align:center;border-radius:12px;padding:9px 0;font-weight:800;font-size:14px;background:#F6F1EC;color:#7A6656;text-decoration:none}.mk-tabs2 a.on{background:var(--o);color:#fff}'
 ].join('');document.head.appendChild(s)}

/* ---------- 목록 ---------- */
function vis(){var rg=MK.sh?'all':rgNow(),w=X.norm(MK.q||'');return list().filter(function(p){var o=info(p);
    if(MK.t!=='all'&&o.t!==MK.t)return false;if(MK.c&&o.c!==MK.c)return false;
    if(MK.sh){if(o.dl!=='ship'&&o.dl!=='both')return false}else if(rg!=='all'&&o.rg!==rg)return false;
    if(!MK.all&&st(p).c==='done')return false;return hit(p,o,w)}).sort(function(a,b){var da=st(a).c==='done',db=st(b).c==='done';if(da!==db)return da?1:-1;return upAt(b).localeCompare(upAt(a))})}
function card(p){var o=info(p),s=st(p),nc=cmts(p).length,nf=favs(p).length,nw=o.t==='free'?wants(p).length:0,up=upAt(p);
  return '<a class="mk-card'+(s.c==='done'?' dim':'')+'" href="#/market/'+p.id+'">'+thumb(p,o)+'<span class="mk-ci"><b>'+esc(p.title)+'</b>'+
    '<small>'+esc(rgName(o.rg))+' · '+esc(CATN[o.c]||'기타')+' · '+(up>String(p.created_at)?'끌올 ':'')+esc(ago(up))+'</small>'+
    '<span class="mk-pr t-'+o.t+'">'+esc(prTxt(o))+'</span>'+
    '<span class="mk-ft">'+stTag(p,o)+'<em class="mk-ty t-'+o.t+'">'+TYN[o.t]+'</em><em class="mk-dl">'+dlTxt(o)+'</em><span class="cnt2">'+(nw?'🙋 '+nw+' ':'')+(nc?'💬 '+nc+' ':'')+(nf?'♡ '+nf:'')+'</span></span></span></a>'}
function home(){var me=meId(),rg=rgNow(),L=vis(),T5=X.mkTop(),pts=X.mkPts(me),tl=X.mkTitle(me),all=list();
  var tab=function(k,l){return '<button data-mkt="'+k+'" class="'+(MK.t===k?'on':'')+'">'+l+'</button>'};
  var chip=function(k,l){return '<button data-mkc="'+k+'" class="'+(MK.c===k?'on':'')+'">'+l+'</button>'};
  var mineRg=X.myRegion(),autoTxt=MK.sh?'🚚 택배 가능 · 전국':(rg==='all'?'📍 전국':'📍 '+esc(rgName(rg))+(rg===mineRg?' · 내 지역':''));
  X.vForm.innerHTML='<div class="mk"><a class="back" href="#/">‹ 처음으로</a>'+
    '<div class="mk-hero">'+mascot(96)+'<h2>감귤마켓</h2><p>대표님끼리 직거래 · 구하기 · 무료 나눔</p>'+
      '<div class="mk-pills"><button class="mk-pill" data-mkrg>'+autoTxt+' ▾</button><a class="mk-pill dark" href="#/market/score">🍊 '+fmtP(pts)+'점'+(tl?' · '+esc(tl):'')+'</a></div></div>'+
    '<div class="mk-seg">'+tab('all','전체')+tab('sell','팔아요')+tab('buy','구해요')+tab('free','무료 나눔')+'</div>'+
    '<label class="mk-sbox">'+ico('etc',18).replace('<path d="M4 12l8-8h8v8l-8 8z"/><circle cx="16" cy="8" r="1.5"/>','<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>')+'<input id="mkQ" type="search" placeholder="찾는 물건 (예: 폴리셔, 파워픽스)" value="'+esc(MK.q)+'" autocomplete="off"></label>'+
    '<div class="mk-chips">'+chip('','전체 분류')+CAT.map(function(c){return chip(c[0],c[1])}).join('')+'<span class="sep"></span><button data-mksh class="'+(MK.sh?'on':'')+'">🚚 택배 가능만</button><button data-mkall class="'+(MK.all?'on':'')+'">거래 끝난 것도</button></div>'+
    (T5.length>=3&&MK.t==='all'&&!MK.c&&!MK.q?'<div class="mk-h3">🔥 인기 매물 TOP5<small>최근 30일 · 찜·댓글 많은 순</small></div><div class="mk-top">'+T5.map(function(x,i){var p=x.p,o=info(p);return '<a class="mk-tc" href="#/market/'+p.id+'"><span class="rk">'+(i+1)+'</span>'+thumb(p,o,'mk-th2')+'<b>'+esc(p.title)+'</b><i class="mk-pr t-'+o.t+'">'+esc(prTxt(o))+'</i></a>'}).join('')+'</div>':'')+
    '<div class="mk-h3">'+(MK.sh?'🚚 택배로 받을 수 있는 매물':(rg==='all'?'전국 매물':esc(rgName(rg))+' 매물'))+'<small>'+L.length+'개</small></div>'+
    '<div class="mk-list" id="mkList">'+listHTML(L,rg,all)+'</div>'+
    '<div class="mk-links"><a href="#/market/me">'+ico('sup',22)+'내 거래</a><a href="#/market/score">'+ico('etc',22)+'감귤 점수</a><a href="#/market/guide">'+ico('tool',22)+'거래 가이드</a></div>'+
    '<p class="mk-note">대표님끼리 하는 직거래예요. 택배로 보낼 때 택배비는 받는 분이 내요. 돈은 물건을 보고 나서 보내 주세요.</p>'+
    '<a class="mk-fab" href="#/market/new">＋ 글쓰기</a></div>'}
function listHTML(L,rg,all){if(L.length)return L.map(card).join('');
  var other=rg!=='all'&&!MK.sh?all.filter(function(p){return st(p).c!=='done'}).length:0;
  return '<div class="mk-empty">'+mascot(64,'wink')+'<b>'+(MK.q||MK.c||MK.t!=='all'?'맞는 매물이 없어요':'아직 '+(rg==='all'?'':esc(rgName(rg))+' ')+'매물이 없어요')+'</b>'+(other?'다른 지역 매물 '+other+'개가 있어요. <button class="mk-pill" style="margin-top:8px;border:1px solid #FFD3A6" data-mkrgp="all">전국 보기</button>':'안 쓰는 장비나 남은 세제를 첫 번째로 올려 주세요.')+'</div>'}
function fmtP(n){return (Math.round(n*10)/10).toLocaleString('ko-KR')}
function relist(){var el=document.getElementById('mkList');if(!el){home();return}var rg=rgNow(),L=vis();el.innerHTML=listHTML(L,rg,list());var h=el.previousElementSibling;if(h&&h.classList.contains('mk-h3')){var sm=h.querySelector('small');if(sm)sm.textContent=L.length+'개'}}
function rgSheet(){var cur=MK.sh?'':rgNow(),mr=X.myRegion(),cnt={};list().forEach(function(p){if(st(p).c==='done')return;var r=info(p).rg||'';cnt[r]=(cnt[r]||0)+1});
  X.sheet('<h2 style="margin:0 0 4px">📍 어느 지역 매물을 볼까요?</h2><p class="wsub">처음엔 대표님 지역으로 들어와요. 맞지 않으면 여기서 바꿔 주세요. 감귤마켓에서만 바뀌어요.</p>'+
    '<div class="mk-rgs">'+[['all','전국']].concat(X.REG.filter(function(r){return r[0]!=='etc'}).map(function(r){return [r[0],r[1].split('·')[0]]})).map(function(r){return '<button data-mkrgp="'+r[0]+'" class="'+(cur===r[0]?'on':'')+'">'+esc(r[1])+(r[0]===mr?' ⭐':'')+'<small>'+(r[0]==='all'?list().filter(function(p){return st(p).c!=='done'}).length:(cnt[r[0]]||0))+'개</small></button>'}).join('')+'</div>'+
    (mr&&mr!=='etc'?'':'<p class="mk-note">내 지역을 정하면 다음부터 우리 지역 매물이 먼저 떠요. 내 정보에서 정할 수 있어요.</p>'))}

/* ---------- 자세히 ---------- */
function detail(id){var p=list().filter(function(x){return x.id===id})[0];
  if(!p){X.vForm.innerHTML='<div class="mk"><a class="back" href="#/market">‹ 감귤마켓</a><div class="mk-empty">'+mascot(64,'wink')+'<b>지워졌거나 없는 매물이에요</b></div></div>';return}
  document.title=p.title+' · 감귤마켓';var o=info(p),s=st(p),me=meId(),own=p.uid===C().uid,adm=X.isAdmin(),cs=cmts(p),fv=favs(p),myF=mine(p,'[mkfav]').length,ws=wants(p),myW=mine(p,'[mkwant]').length,phs=(p.photos||[]).filter(function(k){return X.PH[k]});
  var sh=X.mkShares(p.uid),tl=X.mkTitle(p.uid),seller=X.nick(p.uid),done=s.c==='done';
  var gal=phs.length?'<div class="mk-gal" id="mkGal">'+phs.map(function(k){return '<img src="'+esc(X.PH[k])+'" alt="'+(o.t==='buy'?'찾는 물건 사진':'매물 사진')+'" loading="lazy">'}).join('')+'</div>'+(phs.length>1?'<div class="mk-gn"><span id="mkGn">1 / '+phs.length+'</span></div>':''):
    '<div class="mk-gal"><span class="mk-ph none c-'+esc(o.c||'etc')+'">'+ico(o.c,64)+'</span></div>';
  var h='<div class="mk mk-dt"><a class="back" href="#/market">‹ 감귤마켓</a>'+gal+
    '<a class="mk-seller" href="#/rep/'+encodeURIComponent(p.uid)+'">'+who(p.uid)+'<span class="mk-nm"><b>'+esc(seller)+(tl?'<span class="mk-badge">🍊 '+esc(tl)+'</span>':'')+'</b><small>'+esc(rgName(X.regionOf(p.uid)||o.rg))+(sh?' · 나눔 '+sh+'번':'')+'</small></span><span class="mk-score"><b>'+fmtP(X.mkPts(p.uid))+'</b><small>감귤 점수</small></span></a>'+
    '<h1>'+esc(p.title)+'</h1><div class="mk-meta">'+esc(CATN[o.c]||'기타')+' · '+esc(ago(p.created_at))+(upAt(p)>String(p.created_at)?' · 끌올 '+esc(ago(upAt(p))):'')+' · 찜 '+fv.length+'</div>'+
    '<div class="bigpr mk-pr t-'+o.t+'">'+esc(prTxt(o))+(o.t==='sell'&&o.ng&&o.pr>0?' <small style="font-size:13px;color:var(--t3);font-weight:700">가격 제안 받아요</small>':'')+'</div>'+
    '<div style="display:flex;gap:6px;flex-wrap:wrap">'+stTag(p,o)+'<em class="mk-ty t-'+o.t+'">'+TYN[o.t]+'</em><em class="mk-dl">'+dlTxt(o)+'</em></div>'+
    '<div class="mk-box"><div><span>지역</span><b>'+esc(rgName(o.rg))+'</b></div>'+(o.dl!=='ship'?'<div><span>직거래</span><b>'+(o.pl?esc(o.pl):'댓글로 정해요')+'</b></div>':'')+
      (o.dl!=='meet'?'<div><span>택배</span><b>가능</b></div><p class="ship" style="margin:0">🚚 택배로 받으면 택배비는 받는 분이 내요'+(o.t==='free'?' (착불이 편해요)':'')+'</p>':'')+'</div>'+
    (o.desc?'<div class="mk-desc">'+esc(o.desc)+'</div>':'');
  // 글쓴이: 상태·끌올·고치기·지우기 / 나눔이면 받을 분 고르기
  if(own){h+='<div class="mk-own"><h4>내 매물 관리</h4>';
    if(o.t==='free'){if(s.c==='done'&&!s.closed)h+='<p style="margin:0 0 8px;font-weight:700;color:#0E8466">✅ '+esc(X.nick(s.to))+' 대표님이 받았어요. 나눔 점수 2점이 들어갔어요.</p>';
      else{var cand={};ws.forEach(function(a){cand[a.uid]=1});cs.forEach(function(a){if(a.uid!==p.uid)cand[a.uid]=1});var cu=Object.keys(cand);
        h+='<p style="margin:0;font-size:14px;color:#7A5A3A">'+(s.to?'<b>'+esc(X.nick(s.to))+'</b> 대표님께 드리기로 했어요. 그 대표님이 <b>받았어요</b>를 누르면 나눔이 끝나고 2점이 들어와요.':'받고 싶다는 대표님 중에서 한 분을 골라 주세요.')+'</p>'+
          (cu.length?'<div class="mk-pick">'+cu.map(function(u){return '<button data-mkto="'+p.id+'|'+esc(u)+'" class="'+(s.to===u?'on':'')+'">'+who(u)+'<b>'+esc(X.nick(u))+'</b>'+(ws.some(function(a){return a.uid===u})?'<small>🙋 받고 싶어요</small>':'<small>💬 댓글</small>')+(s.to===u?' ✓':'')+'</button>'}).join('')+'</div>':'<p class="mk-note" style="margin:6px 0 0">아직 받고 싶다는 대표님이 없어요.</p>')+
          (s.to?'<div class="mk-row" style="margin-top:8px"><button class="mk-btn" data-mkto="'+p.id+'|-">받을 분 다시 고르기</button></div>':'');
        h+='<div class="mk-row" style="margin-top:8px"><button class="mk-btn" data-mkst="'+p.id+'|'+(s.closed?'on':'done')+'">'+(s.closed?'나눔 다시 열기':'나눔 마감 (점수 없음)')+'</button></div>'}}
    else{var S2=o.t==='buy'?[['on','구하는 중'],['done','구했어요']]:[['on','판매 중'],['res','예약 중'],['done','거래 완료']];
      h+='<div class="mk-seg">'+S2.map(function(q){return '<button data-mkst="'+p.id+'|'+q[0]+'" class="'+(s.c===q[0]?'on':'')+'">'+q[1]+'</button>'}).join('')+'</div>'}
    h+='<div class="mk-row">'+(done?'':'<button class="mk-btn" data-mkup="'+p.id+'">⬆ 끌어올리기</button>')+'<a class="mk-btn" href="#/market/edit/'+p.id+'">✏️ 고치기</a><button class="mk-btn" data-mkdel="'+p.id+'" style="color:#C0392B">지우기</button></div></div>'}
  else{if(o.t==='free'&&s.to===me&&!(s.c==='done'&&!s.closed))h+='<div class="mk-got"><b>🎁 '+esc(seller)+' 대표님이 나눔해 주시기로 했어요</b>물건을 받으면 꼭 눌러 주세요. 눌러야 나눔이 끝나요.<div style="margin-top:10px"><button class="mk-btn g" style="width:100%" data-mkgot="'+p.id+'">✅ 받았어요</button></div></div>';
    if(o.t==='free'&&s.c==='done'&&!s.closed&&s.to===me)h+='<div class="mk-got"><b>✅ 받았어요를 눌렀어요</b>나눠 주신 대표님께 고맙다는 댓글을 남겨 보세요.</div>';
    h+='<div class="mk-act"><button class="mk-btn'+(myF?' on':'')+'" data-mkfav="'+p.id+'">'+(myF?'♥ 찜했어요':'♡ 찜하기')+'</button>'+
      (o.t==='free'&&!done?'<button class="mk-btn'+(myW?' on':' o')+'" data-mkwant="'+p.id+'">'+(myW?'🙋 신청했어요 (취소)':'🙋 받고 싶어요')+'</button>':'<button class="mk-btn o" data-mkfocus>💬 '+(o.t==='buy'?'있어요, 연락할게요':'댓글로 문의')+'</button>')+'</div>';
    if(adm)h+='<div class="mk-row" style="text-align:right"><button class="mk-btn adm" data-mkdel="'+p.id+'" style="color:#C0392B;padding:8px 12px;font-size:13px">관리자: 지우기</button></div>'}
  // 댓글
  h+='<div class="mk-h3">💬 댓글 '+cs.length+(o.t==='free'&&ws.length?'<small>받고 싶어요 '+ws.length+'명</small>':'')+'</div>'+
    (cs.length?cs.map(function(a){var mineA=a.uid===C().uid;return '<div class="mk-cm">'+who(a.uid)+'<div><b>'+esc(X.nick(a.uid))+'</b>'+(a.uid===p.uid?'<em class="own">글쓴이</em>':'')+'<small>'+esc(ago(a.created_at))+'</small>'+(mineA||adm?'<button class="mk-x'+(mineA?'':' adm')+'" data-mkdelc="'+a.id+'">지우기</button>':'')+'<p>'+esc(a.body)+'</p></div></div>'}).join(''):'<p class="mk-note">'+(own?'궁금한 점이 오면 여기에 떠요.':'가격·거래 장소·상태를 댓글로 물어보세요.')+'</p>')+
    '<form class="mk-cmf" id="mkCmF" data-id="'+p.id+'"><textarea name="b" maxlength="500" rows="1" placeholder="'+(own?'답글 남기기':'댓글 남기기 (연락처는 꼭 필요할 때만)')+'"></textarea><button type="submit">보내기</button></form>'+
    '<p class="mk-note">'+(own?'':'다른 대표님 매물에 처음 댓글을 남기면 감귤 점수 0.5점이 쌓여요. ')+'돈은 물건을 직접 보거나 사진·송장을 확인한 뒤 보내 주세요. <a href="#/market/guide">거래 가이드</a></p></div>';
  X.vForm.innerHTML=h;var g=document.getElementById('mkGal'),gn=document.getElementById('mkGn');if(g&&gn)g.addEventListener('scroll',function(){var i=Math.round(g.scrollLeft/(g.clientWidth||1))+1;gn.textContent=i+' / '+phs.length},{passive:true})}

/* ---------- 올리기·고치기 ---------- */
function form(id){var p=id?list().filter(function(x){return x.id===id})[0]:null;
  if(id&&(!p||p.uid!==C().uid)){X.vForm.innerHTML='<div class="mk"><a class="back" href="#/market">‹ 감귤마켓</a><div class="mk-empty"><b>내가 올린 매물만 고칠 수 있어요</b></div></div>';return}
  var o=p?info(p):{t:MK.t!=='all'?MK.t:'sell',c:'',pr:0,dl:'meet',pl:'',rg:rgNow()==='all'?(X.myRegion()||''):rgNow(),desc:'',ng:false};MK.ed=p?p.id:null;MK.files=[];MK.keep=p?(p.photos||[]).slice():[];
  var rgs=X.REG.map(function(r){return '<option value="'+r[0]+'"'+(o.rg===r[0]?' selected':'')+'>'+esc(r[0]==='etc'?'지역 미정':r[1])+'</option>'}).join('');
  X.vForm.innerHTML='<div class="mk"><a class="back" href="'+(p?'#/market/'+p.id:'#/market')+'">‹ '+(p?'매물로':'감귤마켓')+'</a>'+
    '<h2 style="margin:8px 0 2px;display:flex;align-items:center;gap:8px">'+mascot(34)+(p?'매물 고치기':'감귤마켓에 올리기')+'</h2><p class="cnt">'+(p?'바뀐 내용만 고치면 돼요.':'올리면 감귤 점수 1점, 무료 나눔을 마치면 2점이 더 쌓여요.')+'</p>'+
    '<form class="form mk-form" id="mkF">'+
    '<label>어떤 글인가요</label><div class="mk-seg mk-tsel">'+['sell','buy','free'].map(function(k){return '<button type="button" data-mkft="'+k+'" class="'+(o.t===k?'on':'')+'">'+TYN[k]+'</button>'}).join('')+'</div><input type="hidden" name="t" value="'+o.t+'">'+
    '<label id="mkPhL">'+(o.t==='buy'?'찾는 물건 사진 (5장까지)':'사진 (5장까지)')+'</label><p class="mk-hint" id="mkPhH"'+(o.t==='buy'?'':' hidden')+'>쓰던 것·비슷한 제품 사진이나 캡처를 올리면 다른 대표님이 훨씬 빨리 알아봐요. 목록에도 이 사진이 보여요.</p><div class="mk-phs" id="mkPhs"></div>'+
    '<label>제목</label><input name="title" maxlength="60" required placeholder="예: 디월트 캔디형 청소기 배터리 2개 포함" value="'+esc(p?p.title:'')+'">'+
    '<label>분류</label><div class="mk-cats">'+CAT.map(function(c){return '<label><input type="radio" name="c" value="'+c[0]+'"'+(o.c===c[0]?' checked':'')+'>'+c[1]+'</label>'}).join('')+'</div>'+
    '<div id="mkPrW"><label id="mkPrL">'+(o.t==='buy'?'생각하는 가격 (비우면 가격 제안 받기)':'가격')+'</label><div class="prw"><input name="pr" inputmode="numeric" placeholder="'+(o.t==='buy'?'예: 50000':'예: 80000')+'" value="'+(o.pr>0?esc(String(o.pr)):'')+'"><span>원</span></div>'+
      '<label id="mkNgL" style="font-weight:600;display:flex;gap:6px;align-items:center;margin-top:6px"><input type="checkbox" name="ng" style="width:18px;height:18px;accent-color:#F27A12"'+(o.ng?' checked':'')+'> 가격 제안 받을게요</label></div>'+
    '<label>거래 방법</label><div class="mk-dls"><label><input type="checkbox" name="meet"'+(o.dl!=='ship'?' checked':'')+'>🤝 직거래</label><label><input type="checkbox" name="ship"'+(o.dl!=='meet'?' checked':'')+'>🚚 택배</label></div>'+
    '<div class="mk-shipn" id="mkShipN">택배로 보내면 택배비는 받는 분이 내요. 글에도 그렇게 표시돼요.</div>'+
    '<div id="mkPlW"><label>직거래 장소 (선택)</label><input name="pl" maxlength="40" placeholder="예: 김포 장기동 주민센터 앞, 평일 저녁" value="'+esc(o.pl||'')+'"></div>'+
    '<label>지역</label><select name="rg">'+rgs+'</select><p class="mk-hint">처음엔 대표님 지역이 골라져 있어요. 물건이 있는 곳이 다르면 바꿔 주세요.</p>'+
    '<label>자세한 설명</label><textarea name="desc" maxlength="1500" placeholder="'+(o.t==='free'?'예: 쓰다 남은 1L 3병이에요. 유통기한 넉넉해요. 김포에서 직접 가져가실 분.':'예: 1년 썼어요. 배터리 두 개, 충전기 같이 드려요. 흠집 조금 있어요.')+'">'+esc(o.desc||'')+'</textarea>'+
    '<p class="mk-hint">개인 휴대폰 번호는 꼭 필요할 때만 적어 주세요. 댓글로 이야기하면 돼요.</p>'+
    '<button class="mk-btn o" type="submit" style="padding:15px;font-size:16.5px">'+(p?'고친 내용 저장':'올리기')+'</button></form></div>';
  phDraw();ftSync()}
function ftSync(){var f=document.getElementById('mkF');if(!f)return;var t=f.elements.t.value,pw=document.getElementById('mkPrW'),pl=document.getElementById('mkPrL'),ng=document.getElementById('mkNgL'),sp=document.getElementById('mkShipN'),plw=document.getElementById('mkPlW');
  pw.hidden=t==='free';pl.textContent=t==='buy'?'생각하는 가격 (비우면 가격 제안 받기)':'가격';ng.style.display=t==='sell'?'flex':'none';var phl=document.getElementById('mkPhL'),phh=document.getElementById('mkPhH');if(phl)phl.textContent=t==='buy'?'찾는 물건 사진 (5장까지)':'사진 (5장까지)';if(phh)phh.hidden=t!=='buy';
  sp.hidden=!f.elements.ship.checked;plw.hidden=!f.elements.meet.checked;
  [].forEach.call(f.querySelectorAll('[data-mkft]'),function(b){b.classList.toggle('on',b.getAttribute('data-mkft')===t)})}
function phDraw(){var el=document.getElementById('mkPhs');if(!el)return;var n=MK.keep.length+MK.files.length;
  el.innerHTML=MK.keep.map(function(k,i){return '<span class="p"><img src="'+esc(X.PH[k]||'')+'" alt=""><button type="button" data-mkphk="'+i+'" aria-label="빼기">✕</button></span>'}).join('')+
    MK.files.map(function(f,i){return '<span class="p"><img src="'+esc(f.u)+'" alt=""><button type="button" data-mkphf="'+i+'" aria-label="빼기">✕</button></span>'}).join('')+
    (n<5?'<label class="add"><input type="file" accept="image/*" multiple data-mkphin><b style="font-size:22px;line-height:1">＋</b>'+n+' / 5</label>':'')}
function save(f){var E=f.elements,v=function(n){return (E[n]&&E[n].value||'').trim()},t=v('t'),ti=v('title'),c=(f.querySelector('input[name=c]:checked')||{}).value||'',pr=parseInt(v('pr').replace(/[^\d]/g,''),10)||0,meet=E.meet.checked,ship=E.ship.checked,rg=v('rg'),desc=v('desc');
  if(t!=='sell'&&t!=='buy'&&t!=='free')t='sell';if(ti.length<2){toast('제목을 적어 주세요');E.title.focus();return}if(!c){toast('분류를 골라 주세요');return}
  if(t==='sell'&&!pr&&!E.ng.checked){toast('가격을 적거나 "가격 제안 받을게요"를 골라 주세요');E.pr.focus();return}if(pr>100000000){toast('가격을 다시 확인해 주세요');return}
  if(!meet&&!ship){toast('직거래나 택배 중 하나는 골라 주세요');return}if(!X.REGBY[rg])rg='etc';
  var o={t:t,c:c,pr:t==='free'?0:pr,dl:meet&&ship?'both':ship?'ship':'meet',pl:meet?v('pl').slice(0,40):'',rg:rg};if(t==='sell'&&E.ng.checked)o.ng=1;
  var body=('[mk]'+JSON.stringify(o)+'\n'+desc).slice(0,2000),ed=MK.ed,btn=f.querySelector('button[type=submit]');if(btn)btn.disabled=true;
  X.askNick().then(function(ok){if(!ok)throw 0;return Promise.all(MK.files.map(function(it,i){return X.shrink(it.f).then(function(b){var path=C().uid+'/'+Date.now()+'-mk'+i+'.jpg';return C().sb.storage.from('photos').upload(path,b,{contentType:'image/jpeg',upsert:false}).then(function(r){if(r.error)throw r.error;X.PH[path]=it.u;return path})})}))})
  .then(function(paths){var photos=MK.keep.concat(paths).slice(0,5),row={title:ti.slice(0,60),body:body,photos:photos,site:rg,products:[]};
    if(ed){var old=list().filter(function(x){return x.id===ed})[0],gone=((old&&old.photos)||[]).filter(function(k){return photos.indexOf(k)<0});
      return C().sb.from('posts').update(row).eq('id',ed).eq('uid',C().uid).select('*').single().then(function(r){if(r.error)throw r.error;if(gone.length)C().sb.storage.from('photos').remove(gone).catch(function(){});var L=C().mk;for(var i=0;i<L.length;i++)if(L[i].id===ed)L[i]=r.data;return r.data})}
    row.kind='tip';row.topic='market';return C().sb.from('posts').insert(row).select('*').single().then(function(r){if(r.error)throw r.error;C().mk.push(r.data);return r.data})})
  .then(function(po){X.mkIdx();X.plaza();toast(ed?'고쳤어요':(o.t==='free'?'나눔을 올렸어요. 감귤 점수 1점!':'올렸어요. 감귤 점수 1점!'));MK.files=[];location.hash='#/market/'+po.id})
  .catch(function(e){if(e!==0)toast(ed?'고치지 못했어요. 다시 해 주세요.':'올리지 못했어요. 다시 해 주세요.')}).finally(function(){if(btn)btn.disabled=false})}

/* ---------- 표시 넣기·빼기 (answers) ---------- */
function put(p,body){if(MK.sent[body+p.id])return Promise.reject(0);MK.sent[body+p.id]=1;return X.askNick().then(function(ok){if(!ok)throw 0;return C().sb.from('answers').insert({target:'p'+p.id,body:body}).select('*').single()}).then(function(r){if(r.error)throw r.error;C().mkA.push(r.data);X.mkIdx();return r.data}).finally(function(){delete MK.sent[body+p.id]})}
function drop(rows){if(!rows.length)return Promise.resolve();var ids=rows.map(function(a){return a.id});return C().sb.from('answers').delete().in('id',ids).then(function(r){if(r.error)throw r.error;C().mkA=C().mkA.filter(function(a){return ids.indexOf(a.id)<0});X.mkIdx()})}
function byId(id){return list().filter(function(x){return x.id===+id})[0]}
function again(){var m=location.hash.match(/^#\/market\/(\d+)$/);if(m)detail(+m[1]);X.plaza()}
function fail(e){if(e!==0)toast('저장하지 못했어요. 다시 해 주세요.')}

/* ---------- 내 거래 · 점수 · 가이드 ---------- */
function meView(tab){var u=C().uid,L=list(),t=tab||'mine',sel=t==='fav'?L.filter(function(p){return favs(p).some(function(a){return a.uid===u})}):t==='got'?L.filter(function(p){return st(p).to===u&&info(p).t==='free'}):L.filter(function(p){return p.uid===u});
  sel.sort(function(a,b){return upAt(b).localeCompare(upAt(a))});
  X.vForm.innerHTML='<div class="mk"><a class="back" href="#/market">‹ 감귤마켓</a><h2 style="margin:8px 0 2px">내 거래</h2>'+
    '<div class="mk-tabs2"><a href="#/market/me" class="'+(t==='mine'?'on':'')+'">내 매물</a><a href="#/market/me/fav" class="'+(t==='fav'?'on':'')+'">찜한 것</a><a href="#/market/me/got" class="'+(t==='got'?'on':'')+'">받는 나눔</a></div>'+
    '<div class="mk-list">'+(sel.length?sel.map(card).join(''):'<div class="mk-empty">'+mascot(64,'wink')+'<b>'+(t==='fav'?'찜한 매물이 없어요':t==='got'?'받기로 한 나눔이 없어요':'아직 올린 매물이 없어요')+'</b>'+(t==='mine'?'<a class="mk-pill" style="margin-top:10px;border:1px solid #FFD3A6" href="#/market/new">＋ 첫 글 올리기</a>':'')+'</div>')+'</div></div>'}
function scoreView(){var u=C().uid,L=list(),own=L.filter(function(p){return p.uid===u}),sh=X.mkShares(u),pts=X.mkPts(u),cm={},ownT={},ex={};own.forEach(function(p){ownT['p'+p.id]=1});L.forEach(function(p){ex['p'+p.id]=1});C().mkA.forEach(function(a){if(a.uid===u&&ex[a.target]&&!ownT[a.target]&&plain(a))cm[a.target]=1});
  var ncm=Object.keys(cm).length,next=X.MKT.slice().reverse().filter(function(m){return sh<m[0]})[0];
  var by={};L.forEach(function(p){if(X.mkDoneP(p))by[p.uid]=(by[p.uid]||0)+1});var rk=Object.keys(by).map(function(k){return {u:k,n:by[k]}}).sort(function(a,b){return b.n-a.n}).slice(0,10);
  var pr={};L.forEach(function(p){pr[p.uid]=1});C().mkA.forEach(function(a){if(plain(a))pr[a.uid]=1});var top=Object.keys(pr).map(function(k){return {u:k,p:X.mkPts(k)}}).filter(function(x){return x.p>0}).sort(function(a,b){return b.p-a.p}).slice(0,10);
  X.vForm.innerHTML='<div class="mk"><a class="back" href="#/market">‹ 감귤마켓</a>'+
    '<div class="mk-hero" style="padding-bottom:40px">'+mascot(84)+'<h2>'+fmtP(pts)+'점</h2><p>내 감귤 점수'+(X.mkTitle(u)?' · 🍊 '+esc(X.mkTitle(u)):'')+'</p></div>'+
    '<div class="mk-rules"><div><b>1점</b><small>매물 올리기</small></div><div><b>0.5점</b><small>댓글 (글마다 1번)</small></div><div><b>2점</b><small>무료 나눔 완료</small></div></div>'+
    '<div class="mk-box"><div><span>매물</span><b>'+own.length+'개 · '+own.length+'점</b></div><div><span>댓글</span><b>'+ncm+'곳 · '+fmtP(ncm*.5)+'점</b></div><div><span>나눔</span><b>'+sh+'번 · '+(sh*2)+'점</b></div></div>'+
    '<p class="mk-note">감귤 점수는 내 사무실 점수에도 더해져요. 무료 나눔 점수는 받는 대표님이 <b>받았어요</b>를 눌러야 들어와요.</p>'+
    '<div class="mk-h3">🎖️ 나눔 칭호<small>'+(next?'다음 칭호까지 '+(next[0]-sh)+'번':'모든 칭호를 얻었어요')+'</small></div><div class="mk-ladder">'+
    X.MKT.slice().reverse().map(function(m){var ok=sh>=m[0];return '<div class="mk-lr'+(ok?' ok':'')+'"><span class="mk-n">'+m[0]+'번</span><div><b>'+esc(m[1])+(ok?' ✓':'')+'</b><small>'+(ok?'내 정보 · 꾸미기에서 칭호로 고를 수 있어요':'무료 나눔 '+m[0]+'번 마치기')+'</small><div class="mk-bar"><i style="width:'+Math.min(100,Math.round(sh/m[0]*100))+'%"></i></div></div></div>'}).join('')+'</div>'+
    (rk.length?'<div class="mk-h3">🧡 나눔 많이 한 대표님</div>'+rk.map(function(x,i){return '<div class="mk-rank"><span class="mk-r">'+(i+1)+'</span>'+who(x.u)+'<div><b>'+esc(X.nick(x.u))+'</b><small>'+esc(X.mkTitle(x.u)||'')+'</small></div><em>'+x.n+'번</em></div>'}).join(''):'')+
    (top.length?'<div class="mk-h3">🍊 감귤 점수 순위</div>'+top.map(function(x,i){return '<div class="mk-rank"><span class="mk-r">'+(i+1)+'</span>'+who(x.u)+'<div><b>'+esc(X.nick(x.u))+'</b><small>'+esc(rgName(X.regionOf(x.u)))+'</small></div><em>'+fmtP(x.p)+'점</em></div>'}).join(''):'')+'</div>'}
function guideHTML(){return '<div class="mk-gd"><h3>🤝 직거래</h3><ol><li>사람 많은 곳에서, 밝을 때 만나요. 주민센터·편의점 앞이 좋아요.</li><li>물건을 직접 켜 보고, 흠집·배터리 상태를 본 뒤 돈을 드려요.</li><li>약품·세제는 뚜껑이 잘 닫혔는지, 라벨이 붙어 있는지 봐요.</li></ol>'+
  '<h3>🚚 택배</h3><ol><li>택배비는 <b>받는 분</b>이 내요. 착불로 보내면 편해요.</li><li>보내는 분은 포장 사진과 송장 번호를 댓글로 남겨 주세요.</li><li>돈은 송장을 확인한 뒤 보내요. 처음 보는 결제 링크나 다른 앱으로 옮기자는 말은 조심해요.</li></ol>'+
  '<h3>🎁 무료 나눔</h3><ol><li>받고 싶은 분은 <b>🙋 받고 싶어요</b>를 눌러요.</li><li>나눔하는 분이 한 분을 골라요.</li><li>물건을 받은 분이 <b>✅ 받았어요</b>를 누르면 나눔이 끝나고, 나눔한 분께 2점과 나눔 횟수가 쌓여요.</li><li>나눔 횟수가 1·3·10·30번이 되면 칭호(첫 나눔·나눔 이웃·나눔 천사·감귤 나눔왕)를 얻어요.</li></ol>'+
  '<h3>⚠️ 이런 건 올리지 않아요</h3><ol><li>고객사에서 가져온 물건, 출처가 불분명한 물건</li><li>라벨 없이 덜어 담은 약품, 섞은 약품</li><li>개인 정보가 보이는 사진</li></ol></div>'}
function guideView(){X.vForm.innerHTML='<div class="mk"><a class="back" href="#/market">‹ 감귤마켓</a><h2 style="margin:8px 0 2px;display:flex;align-items:center;gap:8px">'+mascot(36)+'거래 가이드</h2><p class="cnt">대표님끼리 믿고 거래하려고 지키는 약속이에요.</p>'+guideHTML()+'</div>'}

/* ---------- 사진 서명 주소 ---------- */
function sign(){var need=[];list().forEach(function(p){(p.photos||[]).forEach(function(k){if(!X.PH[k])need.push(k)})});if(!need.length)return Promise.resolve();
  return C().sb.storage.from('photos').createSignedUrls(need,60*60*6).then(function(r){(r.data||[]).forEach(function(o){if(o.signedUrl)X.PH[o.path]=o.signedUrl})}).catch(function(){})}

/* ---------- 들어오는 곳 ---------- */
function go(path){css();path=String(path||'');var m;
  if(!C().ready){X.vForm.innerHTML='<div class="mk"><a class="back" href="#/">‹ 처음으로</a><div class="mk-hero">'+mascot(96)+'<h2>감귤마켓</h2><p>대표님끼리 직거래 · 구하기 · 무료 나눔</p></div><div class="empty"><b>입장한 회원만 쓸 수 있어요</b>입장 코드를 넣은 뒤 다시 열어 주세요.</div></div>';return}
  var want=location.hash,run=function(){if(location.hash!==want)return;
    if(path==='')home();else if(path==='new')form(0);else if(path==='me')meView('mine');else if(path==='me/fav')meView('fav');else if(path==='me/got')meView('got');else if(path==='score')scoreView();else if(path==='guide')guideView();
    else if((m=path.match(/^edit\/(\d+)$/)))form(+m[1]);else if((m=path.match(/^(\d+)$/)))detail(+m[1]);else location.replace('#/market')};
  var need=list().some(function(p){return (p.photos||[]).some(function(k){return !X.PH[k]})});if(need&&path!=='new'){sign().then(run)}else run();
  if(path!=='new'&&!/^edit/.test(path)&&!X.BZ.loaded)X.bzLoad()}

/* ---------- 누르기 ---------- */
if(!window.__mkEv){window.__mkEv=1;
document.addEventListener('click',function(e){var t=e.target.closest('[data-mkt],[data-mkc],[data-mkrg],[data-mkrgp],[data-mksh],[data-mkall],[data-mkfav],[data-mkwant],[data-mkto],[data-mkgot],[data-mkst],[data-mkup],[data-mkdel],[data-mkdelc],[data-mkfocus],[data-mkft],[data-mkphk],[data-mkphf]');if(!t||!t.closest('.mk,#sheet'))return;
  var a=function(k){return t.getAttribute(k)};
  if(t.hasAttribute('data-mkt')){MK.t=a('data-mkt');home();return}
  if(t.hasAttribute('data-mkc')){MK.c=a('data-mkc');var sx=document.querySelector('.mk-chips')?document.querySelector('.mk-chips').scrollLeft:0;home();var ch=document.querySelector('.mk-chips');if(ch)ch.scrollLeft=sx;return}
  if(t.hasAttribute('data-mkrg')){rgSheet();return}
  if(t.hasAttribute('data-mkrgp')){localStorage.setItem(LS,a('data-mkrgp'));MK.sh=false;X.closeSheet();home();return}
  if(t.hasAttribute('data-mksh')){MK.sh=!MK.sh;home();return}
  if(t.hasAttribute('data-mkall')){MK.all=!MK.all;home();return}
  if(t.hasAttribute('data-mkft')){e.preventDefault();var f=document.getElementById('mkF');if(f){f.elements.t.value=a('data-mkft');ftSync()}return}
  if(t.hasAttribute('data-mkphk')){e.preventDefault();MK.keep.splice(+a('data-mkphk'),1);phDraw();return}
  if(t.hasAttribute('data-mkphf')){e.preventDefault();MK.files.splice(+a('data-mkphf'),1);phDraw();return}
  if(t.hasAttribute('data-mkfocus')){var ta=document.querySelector('#mkCmF textarea');if(ta){ta.focus();ta.scrollIntoView({block:'center'})}return}
  var p;
  if(t.hasAttribute('data-mkfav')){p=byId(a('data-mkfav'));if(!p)return;var mf=mine(p,'[mkfav]');t.disabled=true;(mf.length?drop(mf):put(p,'[mkfav]')).then(function(){toast(mf.length?'찜을 뺐어요':'찜했어요. 내 거래에서 다시 볼 수 있어요');again()},fail);return}
  if(t.hasAttribute('data-mkwant')){p=byId(a('data-mkwant'));if(!p)return;var mw=mine(p,'[mkwant]');t.disabled=true;(mw.length?drop(mw):put(p,'[mkwant]')).then(function(){toast(mw.length?'신청을 취소했어요':'신청했어요. 나눔하는 대표님이 고르면 알려 드려요');again()},fail);return}
  if(t.hasAttribute('data-mkto')){var q=a('data-mkto').split('|');p=byId(q[0]);if(!p||p.uid!==C().uid)return;var to=q[1]||'-';if(to===p.uid)return;if(to!=='-'&&st(p).to===to)return;
    if(to!=='-'&&!confirm(X.nick(to)+' 대표님께 나눔할까요? 그 대표님이 받았어요를 누르면 나눔이 끝나요.'))return;t.disabled=true;put(p,'[mkto]'+to).then(function(){toast(to==='-'?'받을 분을 다시 고를 수 있어요':X.nick(to)+' 대표님께 드리기로 했어요');again()},fail);return}
  if(t.hasAttribute('data-mkgot')){p=byId(a('data-mkgot'));if(!p||st(p).to!==C().uid||mine(p,'[mkgot]').length)return;if(!confirm('물건을 받으셨나요? 누르면 나눔이 끝나요.'))return;t.disabled=true;put(p,'[mkgot]').then(function(){toast('받았어요! 나눔해 주신 대표님께 2점이 들어갔어요');again()},fail);return}
  if(t.hasAttribute('data-mkst')){var q2=a('data-mkst').split('|');p=byId(q2[0]);if(!p||p.uid!==C().uid)return;var cur=st(p);if(cur.c===q2[1]&&!cur.closed&&info(p).t!=='free')return;t.disabled=true;
    var old=ans(p).filter(function(x){return x.uid===C().uid&&String(x.body).indexOf('[mkst]')===0});put(p,'[mkst]'+q2[1]).then(function(){if(old.length)drop(old).catch(function(){});toast('바꿨어요');again()},fail);return}
  if(t.hasAttribute('data-mkup')){p=byId(a('data-mkup'));if(!p||p.uid!==C().uid)return;var last=new Date(upAt(p)).getTime(),left=last+864e5-Date.now();if(left>0){toast('끌어올리기는 하루에 한 번이에요. '+Math.ceil(left/36e5)+'시간 뒤에 다시 눌러 주세요');return}
    t.disabled=true;var oldU=ans(p).filter(function(x){return x.uid===C().uid&&x.body==='[mkup]'});put(p,'[mkup]').then(function(){if(oldU.length)drop(oldU).catch(function(){});toast('맨 위로 올렸어요');again()},fail);return}
  if(t.hasAttribute('data-mkdel')){p=byId(a('data-mkdel'));if(!p||!(p.uid===C().uid||X.isAdmin()))return;if(!confirm('이 매물을 지울까요? 되돌릴 수 없어요.'))return;t.disabled=true;
    C().sb.from('posts').delete().eq('id',p.id).then(function(r){if(r.error)throw r.error;if((p.photos||[]).length&&p.uid===C().uid)C().sb.storage.from('photos').remove(p.photos).catch(function(){});C().mk=C().mk.filter(function(x){return x.id!==p.id});
      var mineA=C().mkA.filter(function(x){return x.target==='p'+p.id&&x.uid===C().uid});if(mineA.length)drop(mineA).catch(function(){});X.mkIdx();X.plaza();toast('지웠어요');location.hash='#/market'}).catch(function(){t.disabled=false;toast('지우지 못했어요')});return}
  if(t.hasAttribute('data-mkdelc')){var id=+a('data-mkdelc'),row=C().mkA.filter(function(x){return x.id===id})[0];if(!row||!(row.uid===C().uid||X.isAdmin()))return;if(!confirm('댓글을 지울까요?'))return;drop([row]).then(function(){toast('지웠어요');again()},function(){toast('지우지 못했어요')});return}
});
document.addEventListener('submit',function(e){var f=e.target;if(f.id==='mkF'){e.preventDefault();save(f);return}
  if(f.id==='mkCmF'){e.preventDefault();var p=byId(f.getAttribute('data-id')),ta=f.elements.b,b=(ta.value||'').trim();if(!p)return;if(b.length<1){ta.focus();return}if(/^\[mk/.test(b))b=' '+b;var btn=f.querySelector('button');btn.disabled=true;
    put(p,b.slice(0,500)).then(function(){ta.value='';again();var cm=document.querySelectorAll('.mk-cm');if(cm.length)cm[cm.length-1].scrollIntoView({block:'center'})},fail).finally(function(){btn.disabled=false})}},true);
var qT=0;document.addEventListener('input',function(e){if(e.target.id==='mkQ'){clearTimeout(qT);var v=e.target.value;qT=setTimeout(function(){MK.q=v.trim();relist()},160);return}
  if(e.target.closest&&e.target.closest('#mkF')&&(e.target.name==='meet'||e.target.name==='ship'))ftSync();
  if(e.target.name==='pr'&&e.target.closest('#mkF')){var d=e.target.value.replace(/[^\d]/g,'');e.target.value=d?(+d).toLocaleString('ko-KR'):''}});
document.addEventListener('change',function(e){if(!e.target.hasAttribute||!e.target.hasAttribute('data-mkphin'))return;var room=5-MK.keep.length-MK.files.length,fs=[].slice.call(e.target.files||[]);if(fs.length>room)toast('사진은 5장까지예요. '+room+'장만 넣었어요');
  fs.slice(0,Math.max(0,room)).forEach(function(f){MK.files.push({f:f,u:URL.createObjectURL(f)})});phDraw()});
document.addEventListener('input',function(e){if(e.target.closest&&e.target.closest('#mkCmF')&&e.target.tagName==='TEXTAREA'){e.target.style.height='auto';e.target.style.height=Math.min(140,e.target.scrollHeight)+'px'}});
}
window.DBM={go:go,guideHTML:guideHTML,mascot:mascot};
})();

/* ---------- 제품 교육 자료 (A4 출력) ----------
   #/guides : 자료 목록, #/guide/<제품 이름> : 한 제품 자료
   - 기본 정보(제조사 설명)는 아래 OFF에 적어요. 제조사·판매사 공식 페이지, 라벨, 안전보건자료(MSDS·SDS)에서 확인한 것만 넣고 출처를 남겨요. 모르면 비워 둬요.
   - 관리자가 '저장'을 누르면 posts 표에 topic='guide' 글로 저장돼요(그때 들어간 후기 목록·현장 메모·고친 기본 정보). 다음부터는 저장본을 그대로 보여 주고,
     '다시 만들기'를 눌러야만 새 후기가 들어가요. 저장 전에는 지금 있는 후기로 자동으로 묶어서 보여 줘요.
   - 판매 중인 대표님: answers 표 target 'sl제품', body '[sell]{...}' (index.html cLoad에서 X.C.sells로 따로 빼요).
   index.html 전역(C, X.QS, X.PH, esc, nick, norm, pcImg, isAdmin, X.SZ, szLoad, szUrl, bzLink, toast, sheet, closeSheet, cLoad, X.vForm, $)을 써요. */
(function(){
'use strict';
var X=window.DBX;
function esc(s){return X.esc(s)}function nick(u){return X.nick(u)}function norm(s){return X.norm(s)}function pcImg(p){return X.pcImg(p)}function isAdmin(){return X.isAdmin()}
function szLoad(){return X.szLoad()}function szUrl(u){return X.szUrl(u)}function bzLink(u){return X.bzLink(u)}function toast(t){return X.toast(t)}function sheet(h){return X.sheet(h)}function closeSheet(){return X.closeSheet()}function cLoad(){return X.cLoad()}

/* 용도 이름과 찾을 말. 후기 글(쓴 현장·본문)에 이 말이 있으면 그 용도 후기로 셉니다. 한 줄 더하면 늘어나요. */
var USE=[
  ['요석',['요석','소변기','변기']],
  ['물때·석회',['물때','석회','스케일','물자국']],
  ['녹',['녹물','녹제거','녹슨','녹얼룩','녹 제거','녹을 제거','녹이 ']],
  ['기름때',['기름','유분','주방','후드']],
  ['곰팡이',['곰팡이','실리콘']],
  ['바닥·타일',['바닥','타일','줄눈','에폭시','데코타일']],
  ['유리·거울',['유리','거울','창문']],
  ['스텐',['스텐','스테인','엘리베이터']],
  ['카펫·소파',['카펫','소파','패브릭','의자']],
  ['먼지·흡입',['먼지','흡입','진공','청소기']]
];

/* 제조사 설명(공식 자료에서 확인한 것만). k: chem 약품·세제 / tool 장비·도구 */
var OFF={
  '파워픽스젤':{k:'chem',alias:['파워픽스','파워픽스 젤','powerfix','powerfixgel','powerfix-gel'],
    en:'Powerfix-Gel',maker:'키엘(KIEHL, 독일)',type:'변기·소변기용 산성 세정제 (젤)',
    ph:'강산성 · pH 약 0.5 (원액)',ing:'인산 등 무기·유기산, 비이온 계면활성제 5% 미만, 향료',size:'1L 병',
    main:['변기·소변기 안쪽 요석','잘 안 녹는 석회 찌꺼기','석회비누(비누 찌꺼기)'],
    how:['물에 타지 않고 원액 그대로 써요','변기 테두리 아래나 닦을 면에 뿌리고 변기솔로 문질러요','잠깐 두었다가 물을 내려 헹궈요','1㎡에 약 10ml 써요'],
    ng:['산에 약한 표면','손상된 크롬 도금 수전','황동','아노다이징 알루미늄','폴리아미드(나일론 계열 플라스틱)','산에 약한 천연석·인조석'],
    care:['처음 쓰는 곳은 안 보이는 데에 먼저 조금 발라 봐요','바른 채로 마르게 두지 않아요','주변 면과 물건은 가리거나 보호해요','산에 약한 면에 쓰면 되돌릴 수 없게 망가진다고 제조사가 적어 두었어요','피부와 눈에 심한 화상을 일으킬 수 있어요 (위험 표시 GHS05, H314)','장갑·보호복·보안경을 끼고 써요','눈에 들어가면 몇 분 동안 물로 조심해서 씻고 병원에 가요','물속 생물에 오래 해로워요 (H412)','일반 가정용이 아닌 전문가용 제품이에요'],
    src:[['Kiehl 공식 제품 페이지','https://kiehl-group.com/PM/Products/Product-range/Buildings/Sanitary-cleaning/Powerfix-Gel'],['Kiehl 제품 정보 PDF','https://www.kiehl-group.com/ix_pim_assets/doc/doc_Produktinformation/j4006_pi_Powerfix-Gel_en.pdf'],['Kiehl 안전보건자료(SDS) PDF','https://www.kiehl-group.com/ix_pim_assets/doc/doc_Sicherheitsdatenblatt/j4006_sd_Powerfix-Gel_en.pdf']],
    chk:'2026-12-22'}
};

/* 칸 이름: [키, 이름, 여러 줄인가] */
var FCHEM=[['maker','제조사',0],['type','제품 종류',0],['ph','액성 (산성·알칼리·중성)',0],['ing','주요 성분',0],['size','용량',0],['main','제조사가 말하는 용도',1],['how','사용법·희석',1],['ng','쓰면 안 되는 곳',1],['care','주의사항',1],['src','출처 (이름 | https 주소)',1]];
var FTOOL=[['maker','제조사',0],['model','모델명',0],['type','제품 종류',0],['spec','주요 사양 (전압·무게·용량 등)',1],['size','구성',0],['main','제조사가 말하는 용도',1],['how','쓰는 법',1],['care','주의사항',1],['src','출처 (이름 | https 주소)',1]];

var G={st:{}},ADM_NOTE='';
function E(s){return esc(s)}
function enc(n){return encodeURIComponent(n)}
function day(d){d=d?new Date(d):new Date();return d.getFullYear()+'.'+('0'+(d.getMonth()+1)).slice(-2)+'.'+('0'+d.getDate()).slice(-2)}
function lines(v){return Array.isArray(v)?v.filter(Boolean):String(v||'').split('\n').map(function(s){return s.trim()}).filter(Boolean)}
function srcOf(v){return lines(v).map(function(x){if(Array.isArray(x))return x;var m=String(x).split('|');return [m[0].trim(),(m[1]||'').trim()]}).filter(function(x){return x[0]})}
function okUrl(u){return bzLink(u)?u:''}

/* ---- 이름 맞추기 ---- */
function offKey(name){var n=norm(name);var ks=Object.keys(OFF);for(var i=0;i<ks.length;i++){var o=OFF[ks[i]];if(norm(ks[i])===n||(o.alias||[]).some(function(a){return norm(a)===n}))return ks[i]}return ''}
function same(a,b){var x=norm(a),y=norm(b);if(x===y)return true;var k=offKey(a);return !!k&&k===offKey(b)}
function guidePost(name){return (X.C.guides||[]).filter(function(p){return same(p.title,name)}).sort(function(a,b){return b.id-a.id})[0]||null}
function gData(p){if(!p)return null;try{var o=JSON.parse(p.body||'{}');return o&&typeof o==='object'?o:null}catch(e){return null}}

/* ---- 후기 모으기 ---- */
function isRv(x){return x.topic!=='defect'&&x.topic!=='rec'&&x.topic!=='poll'&&x.topic!=='soap'&&x.topic!=='guide'&&(x.products||[]).length&&(x.kind==='tip'||x.src==='chat')}
function rvsOf(name){return X.QS.filter(function(x){return isRv(x)&&x.products.some(function(p){return same(p,name)})})}
function rvText(x){if(x.src==='app')return String((x._a[0]&&x._a[0].text)||'');return [x.body||'',x.sum||''].filter(Boolean).join('\n')||(x._a[0]&&x._a[0].text)||''}
function rvCmts(x){return (x._a||[]).slice(x.src==='app'?1:0).filter(function(a){return a&&a.text})}
function rvLikes(x){return x.pid&&X.C.plikes?(X.C.plikes[x.pid]||[]).length:0}
function rvKind(L){var c={chem:0,tool:0};L.forEach(function(x){if(x.topic==='tool')c.tool++;else if(x.topic==='chem')c.chem++});return c.tool>c.chem?'tool':'chem'}
function usesIn(t){var raw=String(t||'').toLowerCase(),n=norm(t),r=[];USE.forEach(function(u){if(u[1].some(function(w){return /\s/.test(w)?raw.indexOf(w)>-1:n.indexOf(w)>-1}))r.push(u[0])});return r}

/* 한 제품 자료의 내용(모델) */
function model(name){
  var p=guidePost(name),sv=gData(p),ok=offKey(name),base=ok?OFF[ok]:null,all=rvsOf(name);
  var off=Object.assign({},base||{},(sv&&sv.off)||{});
  var title=(base&&ok)||(p&&p.title)||name;
  var k0=off.k||(sv&&sv.k)||rvKind(all),edu0=k0!=='tool'||!!(sv&&sv.edu)||!!(base&&base.edu);
  var L=all;if(edu0&&sv&&Array.isArray(sv.rv)){var keep={};sv.rv.forEach(function(i){keep[String(i)]=1});L=all.filter(function(x){return keep[String(x.id)]})}
  var k=k0;
  L=L.slice().sort(function(a,b){var ra=a.src==='app'?1:0,rb=b.src==='app'?1:0;return (rvLikes(b)-rvLikes(a))||((b.rating||0)-(a.rating||0))||(rb-ra)||String(b.at||b.date||'').localeCompare(String(a.at||a.date||''))});
  var rated=L.filter(function(x){return x.rating}),avg=rated.length?rated.reduce(function(s,x){return s+x.rating},0)/rated.length:0,rbn=L.filter(function(x){return x.rebuy!=null}),rb=rbn.filter(function(x){return x.rebuy}).length;
  /* 용도별 현장 후기 */
  var by={};L.forEach(function(x){var t=[x.site||'',x.q||'',rvText(x)].join(' ');usesIn(t).forEach(function(u){var o=by[u]=by[u]||{n:0,t:0,r:0};o.n++;if(x.rating){o.t+=x.rating;o.r++}})});
  var claims=[];lines(off.main).forEach(function(m){usesIn(m).forEach(function(u){if(claims.indexOf(u)<0)claims.push(u)})});
  var rows=claims.slice();Object.keys(by).sort(function(a,b){return by[b].n-by[a].n}).forEach(function(u){if(rows.indexOf(u)<0)rows.push(u)});
  var notes=(sv&&sv.nt)||{};
  var sites={};L.forEach(function(x){if(x.site)sites[x.site]=(sites[x.site]||0)+1});
  var newN=edu0&&sv&&Array.isArray(sv.rv)?all.length-L.length:0;
  var edu=edu0;
  return {name:title,ask:name,post:p,sv:sv,off:off,edu:edu,hasOff:!!(base||(sv&&sv.off&&Object.keys(sv.off).length)),k:k,rv:L,all:all,avg:avg,nRated:rated.length,rbPct:rbn.length?Math.round(rb/rbn.length*100):null,
    claims:claims,rows:rows,by:by,notes:notes,memo:(sv&&sv.memo)||'',sites:sites,newN:Math.max(0,newN),img:pcImg(title)||pcImg(name)||'',sells:sellsOf(title)};
}
function verdict(m,u){var o=m.by[u],c=m.claims.indexOf(u)>-1,av=o&&o.r?o.t/o.r:0;
  if(m.notes[u])return [m.notes[u],'n'];
  if(!o||!o.n)return c?['써 본 대표님 후기가 아직 없어요. 현장에서 확인되지 않은 용도예요.','x']:['',''];
  if(o.r&&av<3.5)return ['써 본 대표님 평가가 낮아요.','x'];
  if(o.n>=3&&(!o.r||av>=4))return [c?'현장에서도 많이 써요.':'제조사 설명엔 없지만 현장에서 많이 써요.','o'];
  return [c?'써 본 대표님이 아직 적어요.':'제조사 설명엔 없지만 써 본 대표님이 있어요.','m']}

/* ---- 판매 중인 대표님 ---- */
function sellsOf(name){var r=[];(X.C.sells||[]).forEach(function(a){var o=null;try{o=JSON.parse(String(a.body).slice(6))}catch(e){}if(!o||!same(o.n||'',name))return;
  var s=o.s&&X.SZ&&X.SZ.L?X.SZ.L.filter(function(x){return x.id===o.s&&x.status==='ok'})[0]:null,u=s?okUrl(s.url):okUrl(o.u||'');
  r.push({id:a.id,uid:a.uid,nick:nick(a.uid),shop:s?s.name:(o.sn||''),url:u,memo:o.m||''})});
  var seen={};return r.filter(function(x){var k=x.uid;if(seen[k])return false;seen[k]=1;return true})}
function isSeller(m,uid){return m.sells.some(function(s){return s.uid===uid})}
function badgeOn(){return !(X.C.settings&&X.C.settings.sell_badge==='0')}

/* ---- A4 자료 HTML ---- */
var CSS=
'.gdoc{--nv:#17386B;--nv2:#E9F0FB;--g:#5B6573;--l:#E3E8EE;background:#fff;color:#1B2430;font:13px/1.6 -apple-system,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif;max-width:794px;margin:0 auto;box-sizing:border-box;word-break:keep-all;overflow-wrap:anywhere}'+
'.gdoc *{box-sizing:border-box}.gdoc .gh{background:var(--nv);color:#fff;padding:16px 22px 14px}.gdoc .gh small{display:block;font-size:11px;opacity:.82;letter-spacing:.02em}.gdoc .gh h1{margin:3px 0 2px;font-size:26px;line-height:1.25;color:#fff}.gdoc .gh p{margin:0;font-size:12.5px;opacity:.92}'+
'.gdoc .gb{padding:14px 22px 6px}.gdoc .top{display:flex;gap:14px;align-items:stretch}.gdoc .top img,.gdoc .top .noimg{width:108px;height:108px;border-radius:10px;border:1px solid var(--l);object-fit:cover;flex:0 0 auto;background:#F4F6F9}'+
'.gdoc .noimg{display:flex;align-items:center;justify-content:center;color:#9AA3AE;font-size:11px;text-align:center}.gdoc .facts{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:6px}.gdoc .fc{border:1px solid var(--l);border-radius:8px;padding:6px 9px}.gdoc .fc em{display:block;font-style:normal;font-size:10.5px;color:var(--nv);font-weight:700}.gdoc .fc b{font-size:13.5px}'+
'.gdoc h2{display:flex;align-items:center;gap:8px;font-size:15.5px;margin:16px 0 7px;color:#1B2430;break-after:avoid}.gdoc h2 i{font-style:normal;background:var(--nv);color:#fff;width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:12px;flex:0 0 auto}.gdoc h2 span{margin-left:auto;font-size:11px;color:var(--g);font-weight:400}'+
'.gdoc .lb{font-size:11.5px;color:var(--nv);font-weight:800;margin:8px 0 3px}.gdoc .chips{display:flex;flex-wrap:wrap;gap:5px}.gdoc .chips span{background:var(--nv2);color:#1B2430;border-radius:999px;padding:2px 10px;font-size:12px}.gdoc .chips.ng span{background:#F2F3F5;color:#3A424D}.gdoc .chips.ng span:before{content:"✕ ";color:#8A929C}'+
'.gdoc ol,.gdoc ul{margin:0;padding-left:18px}.gdoc li{margin:1px 0}.gdoc .care{margin:6px 0 0;padding:0;list-style:none}.gdoc .care li{color:#6B7380;font-size:11.5px}.gdoc .care li:before{content:"· "}'+
'.gdoc .src{color:#8A929C;font-size:10.5px;margin:8px 0 0}.gdoc .src a{color:#8A929C}.gdoc .emp{color:#8A929C;font-size:12px;margin:2px 0}'+
'.gdoc table{width:100%;border-collapse:collapse;font-size:12.5px}.gdoc th{background:var(--nv2);color:var(--nv);font-size:11.5px;text-align:left;padding:5px 8px;border-bottom:1px solid var(--l)}.gdoc td{padding:6px 8px;border-bottom:1px solid var(--l);vertical-align:top}.gdoc td b{white-space:nowrap}.gdoc tr{break-inside:avoid}'+
'.gdoc .v-o{color:#14715F;font-weight:700}.gdoc .v-x{color:#B23A3A;font-weight:700}.gdoc .v-n{color:#1B2430;font-weight:700}.gdoc .v-m{color:#3A424D}'+
'.ktip{margin:8px 0 10px;border:1px solid #D5E3F3;background:#F4F8FD;border-radius:12px;padding:10px 12px;font-size:13px;color:#14243B}.ktip b{display:block;font-size:13.5px;color:#17386B}.ktip p{margin:3px 0 6px}.ktip table{width:100%;border-collapse:collapse}.ktip th{text-align:left;font-weight:600;color:#5A6575;padding:4px 8px 4px 0;white-space:nowrap;vertical-align:top;width:1%;border:0;background:none}.ktip td{padding:4px 0;font-weight:700;border:0}.ktip a{color:#0F5AC0;text-decoration:underline}.ktip mark{background:#DCE9FA;color:inherit;padding:0 2px;border-radius:3px}.ktip small{display:block;margin-top:6px;color:#5A6575;font-size:11.5px}'+
'.gdoc .memo{border-left:3px solid var(--nv);background:#F4F7FB;border-radius:0 8px 8px 0;padding:7px 11px;margin:8px 0 0;font-size:12.5px;white-space:pre-wrap}'+
'.gdoc .rv{border:1px solid var(--l);border-radius:10px;padding:8px 11px;margin:0 0 7px;break-inside:avoid}.gdoc .rv .rh{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center;font-size:11.5px;color:var(--g)}.gdoc .rv .rh b{color:#1B2430;font-size:12.5px}'+
'.gdoc .st{color:#F2A900;letter-spacing:-1px}.gdoc .st i{color:#D9DDE2;font-style:normal}.gdoc .tg{background:#F2F3F5;border-radius:6px;padding:0 6px;font-size:11px;color:#3A424D}.gdoc .tg.ok{background:#E6F5F0;color:#14715F}'+
'.gdoc .rv p{margin:4px 0 0;white-space:pre-wrap;font-size:12.5px}.gdoc .rv .cm{border-top:1px dashed var(--l);margin-top:6px;padding-top:4px;font-size:11.5px;color:#3A424D}.gdoc .rv .cm b{color:var(--nv)}'+
'.gdoc .pics{display:flex;gap:6px;margin-top:6px}.gdoc .pics img{width:86px;height:86px;object-fit:cover;border-radius:6px;border:1px solid var(--l)}'+
'.gdoc .sl{display:flex;gap:8px;align-items:baseline;border-bottom:1px solid var(--l);padding:5px 0;font-size:12.5px}.gdoc .sl a{color:var(--nv);word-break:break-all}.gdoc .sl small{color:var(--g)}'+
'.gdoc .lk{color:#B3261E;font-size:12.5px;font-weight:800;text-align:center;border:1.5px solid #B3261E;border-radius:6px;padding:5px 8px;margin:0 0 10px}.gdoc .gf .lkf{color:#B3261E;font-weight:800}.gdoc .gf{display:flex;justify-content:space-between;gap:10px;border-top:1px solid var(--l);margin:14px 22px 0;padding:8px 0 14px;font-size:10.5px;color:#8A929C}'+
'@media print{@page{size:A4;margin:12mm 11mm 15mm;@bottom-left{content:"청소업 드림빌더 회원 전용 · 외부 공유·유출 금지";font-family:"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif;font-size:7.5pt;color:#B3261E}@bottom-right{content:counter(page) " / " counter(pages);font-family:sans-serif;font-size:7.5pt;color:#8A929C}}'+
'html,body{background:#fff!important;margin:0!important;padding:0!important}body>*:not(#gdPrint){display:none!important}#gdPrint{display:block!important}'+
'#gdPrint .gdoc{max-width:none;margin:0;box-shadow:none;border-radius:0;font-size:9.6pt;line-height:1.55}#gdPrint .gdoc .care{columns:2;column-gap:18px}#gdPrint .gdoc .care li{break-inside:avoid}#gdPrint .gdoc h2{margin:12px 0 6px}#gdPrint .gdoc,#gdPrint .gdoc *{-webkit-print-color-adjust:exact;print-color-adjust:exact}#gdPrint .gdoc .gh{border-radius:6px}#gdPrint .gdoc .gb{padding:10px 2px 0}#gdPrint .gdoc .gf{margin:12px 2px 0;padding-bottom:0}'+
'#gdPrint .gdoc p,#gdPrint .gdoc li{orphans:3;widows:3}#gdPrint .gdoc .top,#gdPrint .gdoc .memo,#gdPrint .gdoc .lk,#gdPrint .gdoc .sl,#gdPrint .gdoc .chips{break-inside:avoid;page-break-inside:avoid}#gdPrint .gdoc h2,#gdPrint .gdoc .lb{break-after:avoid;page-break-after:avoid}#gdPrint .gdoc thead{display:table-header-group}#gdPrint .gdoc .rv,#gdPrint .gdoc tr{page-break-inside:avoid}}'+
'#gdPrint{display:none}.gdwrap{margin:10px -4px 0;padding:10px;background:#E9EDF2;border-radius:14px;overflow:hidden}.gdwrap .gdoc{box-shadow:0 2px 10px rgba(20,36,59,.12);border-radius:4px;overflow:hidden}'+
'.gdbar{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 0}.gdbar .btn{flex:1 1 auto;text-align:center}.gdadm{margin-top:12px}.gdadm p{margin:4px 2px}.gdsm{color:#8A929C;font-size:12.5px;margin:6px 2px 0}'+
'.gdl a{display:flex;gap:10px;align-items:center;background:#fff;border:1px solid #E3E8EE;border-radius:12px;padding:9px 11px;margin:0 0 7px;color:inherit;text-decoration:none}.gdl img,.gdl .ni{width:46px;height:46px;border-radius:8px;object-fit:cover;flex:0 0 auto;background:#F4F6F9;display:flex;align-items:center;justify-content:center}.gdl span{flex:1;min-width:0}.gdl b{display:block}.gdl small{color:#5B6573}.gdl em{font-style:normal;font-size:11px;border-radius:6px;padding:1px 6px;background:#E9F0FB;color:#17386B;white-space:nowrap}.gdl em.s{background:#E6F5F0;color:#14715F}'+
'.gear .gimg{width:100%;max-height:300px;object-fit:contain;background:#F4F6F9;border-radius:14px;display:block}.gear .gno{height:160px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:44px;color:#9AA3AE}.gear .gno small{font-size:13px}.gear .gsl{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;padding:6px 0;border-bottom:1px solid #E3E8EE}.gear .gsl .btn{margin-left:auto;padding:6px 12px}.gear .gsl small{width:100%;color:#5B6573}.gear .grv{display:flex;flex-direction:column;gap:2px;border:1px solid #E3E8EE;border-radius:12px;padding:9px 11px;margin:0 0 7px;color:inherit;text-decoration:none;background:#fff}.gear .grv em{font-style:normal;font-size:11px;background:#F2F3F5;border-radius:6px;padding:0 6px;color:#3A424D}.gear .grv small{color:#5B6573}.gear .st{color:#F2A900}.gear .st i{color:#D9DDE2;font-style:normal}'+
'.gcps{display:flex;gap:6px;overflow-x:auto;padding:2px 0 4px;-webkit-overflow-scrolling:touch}.gcps.sub{margin-top:2px}.gcp{flex:0 0 auto;border:1px solid #D5DCE5;background:#fff;border-radius:999px;padding:7px 13px;font:inherit;font-weight:700;font-size:14px;color:#1B2430}.gcp.s{font-weight:600;font-size:13px;padding:5px 11px}.gcp span{color:#8A929C;font-weight:600}.gcp.on{background:#17386B;border-color:#17386B;color:#fff}.gcp.on span{color:#C9D6EA}'+
'.gsec{display:flex;align-items:baseline;gap:8px;margin:18px 2px 4px;padding-top:12px;border-top:2px solid #17386B;font-size:18px}.gsec span{font-size:12.5px;color:#5B6573;font-weight:500}.gsub{margin:12px 2px 6px;font-size:15px;color:#17386B}.gsub span{color:#8A929C;font-weight:500;font-size:13px}'+
'.ggrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.gcd{position:relative;display:flex;flex-direction:column;background:#fff;border:1px solid #E3E8EE;border-radius:14px;padding:8px;color:inherit;text-decoration:none;box-shadow:0 1px 4px rgba(20,36,59,.05)}.gcd img,.gcd .gni{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:10px;background:#F4F6F9;display:flex;align-items:center;justify-content:center;font-size:34px}.gcd b{margin:7px 2px 1px;font-size:14.5px;line-height:1.3}.gcd small{margin:0 2px;color:#5B6573;font-size:12px}.gcd .ac{font-style:normal;background:#E9F0FB;color:#17386B;border-radius:6px;padding:0 6px;margin-right:5px;font-weight:700}.gcd .sv{position:absolute;top:12px;right:12px;font-style:normal;font-size:11px;background:#E6F5F0;color:#14715F;border-radius:6px;padding:1px 6px}'+
'.gdst{margin:6px 0 0;padding-left:20px;font-size:14.5px;line-height:1.7}.gdck{display:flex;gap:6px;align-items:center;justify-content:center;margin-top:10px;font-size:13px;color:#5B6573}'+
'.gdbr{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:10px 0 0}.gdbr>span{font-weight:800;font-size:14px;margin-right:2px}.gdbr small{width:100%;color:#5B6573;font-size:12px}'+
'.gdbk{display:flex;align-items:center;gap:8px;padding:8px 2px;border-bottom:1px solid #E3E8EE}.gdbk b{flex:1;min-width:0;font-size:14.5px}.gdbk small{color:#8A929C;font-size:11.5px}.gdbk .gcp{padding:6px 11px;font-size:13px}'+
'.gdf label{font-weight:800;font-size:13.5px;display:block;margin:9px 0 3px}.gdf input,.gdf textarea{width:100%;box-sizing:border-box}.gdf textarea{min-height:64px}';
function injectCss(){if(document.getElementById('gdCss'))return;var s=document.createElement('style');s.id='gdCss';s.textContent=CSS;document.head.appendChild(s)}
function st(n){n=Math.round(n||0);return '<span class="st">'+'★★★★★'.slice(0,n)+'<i>'+'★★★★★'.slice(n)+'</i></span>'}
function cut(s,n){s=String(s||'').trim();return s.length>n?s.slice(0,n).replace(/\s+\S*$/,'')+'…':s}
function ul(a,cls){a=lines(a);return a.length?'<ul class="'+(cls||'')+'">'+a.map(function(x){return '<li>'+E(x)+'</li>'}).join('')+'</ul>':''}
function chips(a,cls){a=lines(a);return a.length?'<div class="chips '+(cls||'')+'">'+a.map(function(x){return '<span>'+E(x)+'</span>'}).join('')+'</div>':''}

/* imgs: 사진 키 → 주소(파일로 받을 때는 그림 자체) */
function docHTML(m,imgs){imgs=imgs||{};var o=m.off,tool=m.k==='tool',n=0,sec=function(t,right){n++;return '<h2><i>'+n+'</i>'+t+(right?'<span>'+right+'</span>':'')+'</h2>'};
  var im=imgs.__prod||m.img;
  var facts=[];
  if(tool){if(o.model)facts.push(['모델명',o.model]);if(o.maker)facts.push(['제조사',o.maker])}else{if(o.ph)facts.push(['액성',o.ph]);if(o.size)facts.push(['용량',o.size])}
  facts.push(['현장 평점',m.nRated?m.avg.toFixed(1)+' / 5 · 후기 '+m.nRated+'개':(m.rv.length?'별점 없음 · 후기 '+m.rv.length+'개':'아직 후기 없음')]);
  facts.push(['다시 살 대표님',m.rbPct==null?'—':m.rbPct+'%']);
  if(facts.length%2)facts.push(['많이 쓴 현장',Object.keys(m.sites).sort(function(a,b){return m.sites[b]-m.sites[a]}).slice(0,3).join(' · ')||'—']);
  var h='<div class="gdoc"><div class="gh"><small>청소업 드림빌더 제품 교육자료 · '+(tool?'장비·도구':'약품·세제')+'</small><h1>'+E(m.name)+(o.en?' <span style="font-size:15px;font-weight:400;opacity:.8">'+E(o.en)+'</span>':'')+'</h1><p>'+E([o.maker&&!tool?o.maker:'',o.type||''].filter(Boolean).join(' · ')||'대표님들이 직접 써 본 후기를 모은 자료예요.')+'</p></div><div class="gb"><p class="lk">이 자료는 청소업 드림빌더 회원분들이 나눠 주신 귀중한 자료입니다. 외부 공유·유출을 금합니다.</p>'+
    '<div class="top">'+(im?'<img src="'+E(im)+'" alt="'+E(m.name)+'" referrerpolicy="no-referrer">':'<span class="noimg">제품 사진<br>없음</span>')+'<div class="facts">'+facts.map(function(f){return '<div class="fc"><em>'+E(f[0])+'</em><b>'+E(f[1])+'</b></div>'}).join('')+'</div></div>';
  /* 1. 기본 정보 */
  h+=sec('기본 정보','제조사 설명');
  var detail=['ing','spec','main','how','ng','care'].some(function(f){return lines(o[f]).length});
  if(m.hasOff&&detail){
    if(o.ing)h+='<div class="lb">주요 성분</div><div>'+E(o.ing)+'</div>';
    if(tool&&lines(o.spec).length)h+='<div class="lb">주요 사양</div>'+ul(o.spec);
    if(tool&&o.size)h+='<div class="lb">구성</div><div>'+E(o.size)+'</div>';
    if(lines(o.main).length)h+='<div class="lb">제조사가 말하는 용도</div>'+chips(o.main);
    if(lines(o.how).length)h+='<div class="lb">'+(tool?'쓰는 법':'사용법·희석')+'</div>'+ul(o.how);
    if(lines(o.ng).length)h+='<div class="lb">쓰면 안 되는 곳</div>'+chips(o.ng,'ng');
    if(lines(o.care).length)h+='<div class="lb">주의사항</div><ul class="care">'+lines(o.care).map(function(x){return '<li>'+E(x)+'</li>'}).join('')+'</ul>';
    var sr=srcOf(o.src);h+='<p class="src">출처: '+(sr.length?sr.map(function(s){return okUrl(s[1])?'<a href="'+E(s[1])+'" target="_blank" rel="noopener noreferrer">'+E(s[0])+'</a>':E(s[0])}).join(' · '):'적지 않음')+(o.chk?' ('+E(o.chk.replace(/-/g,'.'))+' 확인)':'')+' · 제조사가 밝힌 내용 그대로예요. 현장 경험은 아래 칸에 따로 있어요.</p>';
  }else h+='<p class="emp">제조사 공식 자료를 아직 정리하지 않았어요. 확인된 것만 넣을 거라 지금은 비워 두었어요.</p>';
  /* 2. 제조사 설명 vs 현장 */
  h+=sec('제조사 설명과 현장 후기','"된다"와 "쓴다"는 달라요');
  if(m.rows.length){h+='<table><thead><tr><th style="width:22%">용도</th><th style="width:18%">제조사</th><th style="width:22%">현장 후기</th><th>정리</th></tr></thead><tbody>'+m.rows.map(function(u){var b=m.by[u],v=verdict(m,u),c=m.claims.indexOf(u)>-1;
      return '<tr><td><b>'+E(u)+'</b></td><td>'+(c?'된다고 해요':'<span style="color:#8A929C">말 없음</span>')+'</td><td>'+(b&&b.n?b.n+'개'+(b.r?' · '+st(b.t/b.r)+' '+(b.t/b.r).toFixed(1):''):'<span style="color:#8A929C">0개</span>')+'</td><td class="v-'+(v[1]||'m')+'">'+E(v[0]||'—')+'</td></tr>'}).join('')+'</tbody></table>';
  }else h+='<p class="emp">용도를 나눌 만한 후기가 아직 없어요.</p>';
  if(m.memo)h+='<div class="memo"><b>현장 정리</b>\n'+E(m.memo)+'</div>';
  if(!tool&&ktipHit(m.name)&&brandInfo(m.name).b==='kiehl')h+=ktipBox(m.name);
  h+='<p class="src">현장 후기 수는 대표님들 후기 글에 그 용도 말이 나온 개수예요. 제조사가 된다고 해도 현장에서 쓰는 대표님이 없으면 그렇게 보여요.</p>';
  /* 3. 실제 후기 */
  var R=m.rv.slice(0,12);
  h+=sec('대표님들 실제 후기',m.rv.length?'후기 '+m.rv.length+'개'+(m.rv.length>R.length?' 중 '+R.length+'개':''):'');
  if(R.length)h+=R.map(function(x){var t=rvText(x),cm=rvCmts(x).slice(0,2),sel=badgeOn()&&x.uid&&isSeller(m,x.uid),ph=(x.photos||[]).filter(function(k){return imgs[k]||X.PH[k]}).slice(0,3);
      return '<div class="rv"><div class="rh"><b>'+E(x.asker||'대표님')+'</b>'+(x.rating?st(x.rating)+'<span>'+x.rating+'</span>':'')+(x.site?'<span class="tg">'+E(x.site)+'</span>':'')+(x.rebuy===true?'<span class="tg ok">또 살래요</span>':x.rebuy===false?'<span class="tg">재구매 안 함</span>':'')+(sel?'<span class="tg">판매자 후기</span>':'')+(x.src==='chat'?'<span>단톡방</span>':'')+'<span>'+E(String(x.date||'').replace(/-/g,'.'))+'</span>'+(rvLikes(x)?'<span>👍 '+rvLikes(x)+'</span>':'')+'</div>'+
        (x.src==='chat'&&x.q?'<p><b>'+E(cut(x.q,80))+'</b></p>':'')+(t?'<p>'+E(cut(t,360))+'</p>':'')+
        (ph.length?'<div class="pics">'+ph.map(function(k){return '<img src="'+E(imgs[k]||X.PH[k])+'" alt="현장 사진">'}).join('')+'</div>':'')+
        (cm.length?'<div class="cm">'+cm.map(function(a){return '<div><b>'+E(a.who||'대표님')+'</b> '+E(cut(a.text,140))+'</div>'}).join('')+'</div>':'')+'</div>'}).join('');
  else h+='<p class="emp">아직 후기가 없어요. 제품 후기 칸에 후기가 올라오면 여기에 모여요.</p>';
  /* 4. 판매 */
  if(m.sells.length){h+=sec('이 제품을 파는 회원 대표님','');h+=m.sells.map(function(s){return '<div class="sl"><b>'+E(s.nick)+'</b>'+(s.shop?'<span>'+E(s.shop)+'</span>':'')+(s.url?'<a href="'+E(s.url)+'" target="_blank" rel="noopener noreferrer">'+E(s.url.replace(/^https:\/\//,''))+'</a>':'')+(s.memo?'<small>'+E(s.memo)+'</small>':'')+'</div>'}).join('')}
  h+='</div><div class="gf"><span class="lkf">이 자료는 청소업 드림빌더 회원분들이 나눠 주신 귀중한 자료입니다. 외부 공유·유출을 금합니다.</span><span>'+(m.sv&&m.sv.at?day(m.sv.at)+' 저장':day()+' 기준')+'</span></div></div>';
  return h}

/* ---- 화면 ---- */
function back(){return '<a class="back" href="#/guides">‹ 📄 교육 자료</a>'}
function show(name){injectCss();
  if(!X.C.ready&&!X.QS.length){X.vForm.innerHTML=back()+'<div class="empty" style="margin-top:12px"><b>불러오는 중이에요…</b></div>';return}
  var m=model(name);G.m=m;if(!m.edu){gearShow(m);return}document.title=m.name+' 교육 자료 · 청소업 드림빌더';
  var adm=X.C.ready&&isAdmin(),saved=!!m.sv;
  var h=back()+'<h2 style="margin:8px 0 2px">📄 '+E(m.name)+' 교육 자료</h2><p class="cnt">A4 한 장(후기가 많으면 여러 장)으로 나와요. 직원 교육용으로 바로 인쇄하거나 PDF로 저장하세요.</p>'+
    '<div class="gdbar"><button class="btn p" id="gdPrintB">📄 PDF로 저장 · 인쇄</button><button class="btn s" id="gdFileB">⬇ 파일로 받기</button></div>'+
    (X.dlRuleTxt?'<p class="gdsm">'+X.dlRuleTxt()+' 같은 자료는 그날 PDF·파일 둘 다 받을 수 있어요.</p>':'')+
    '<p class="gdsm">'+(saved?day(m.sv.at)+'에 저장한 자료예요.'+(m.newN?' 그 뒤로 새 후기 '+m.newN+'개가 올라왔어요.':''):'아직 저장 전이라 지금 있는 후기로 묶어서 보여 드려요.')+'</p>';
  if(X.C.ready&&m.k!=='tool'){var bi=brandInfo(m.name);h+='<div class="gdbr"><span>브랜드</span><button class="gcp'+(bi.b==='kiehl'?' on':'')+'" data-gdbrand="kiehl">키엘</button><button class="gcp'+(bi.b==='etc'?' on':'')+'" data-gdbrand="etc">다른 회사</button><small>'+(bi.by==='admin'?'관리자가 정했어요':bi.by==='member'?'회원이 골랐어요'+(isAdmin()?' · 누르면 관리자 선택으로 바뀌어요':''):'이름으로 자동 분류했어요')+'</small></div>'}
  if(X.C.ready)h+='<div class="gdbar"><a class="btn s" href="#/tip" data-rvnew data-spnm="'+E(m.name)+'">⭐ 이 제품 후기 쓰기</a><button class="btn s" id="gdSell">🛒 이 제품 팔고 있어요</button></div>';
  if(adm)h+='<div class="me-box gdadm"><b>관리자</b><p class="cnt" style="margin:2px 0 6px">저장하면 그때 후기로 자료가 고정돼요. 새 후기를 넣으려면 다시 만들기를 눌러요.</p>'+
    '<div class="gdbar" style="margin-top:0"><button class="btn p" id="gdSave">'+(saved?'🔄 다시 만들기 (새 후기 넣기)':'💾 이대로 저장')+'</button><button class="btn s" id="gdEdit">✏️ 기본 정보·현장 메모 고치기</button></div>'+
    (m.k==='tool'?'<button class="btn s" style="width:100%;margin-top:8px" id="gdEdu0">🔧 장비 추천으로 돌려놓기 (쓰는 법이 따로 없는 장비)</button>':'')+'<p class="cnt" style="margin:8px 0 0">판매자 후기 표시: <b>'+(badgeOn()?'켬':'끔')+'</b> <button class="btn s" style="padding:4px 10px" id="gdBadge">'+(badgeOn()?'끄기':'켜기')+'</button><br><small>켜면 이 제품을 파는 대표님이 쓴 후기에 \'판매자 후기\'가 붙어요.</small></p></div>';
  h+='<div class="gdwrap">'+docHTML(m)+'</div>';
  X.vForm.innerHTML=h;
}
function tabs(on){return '<div class="seg"><a href="#/guides" class="'+(on==='g'?'on':'')+'">📄 교육 자료</a><a href="#/gears" class="'+(on==='e'?'on':'')+'">🔧 장비 추천</a><a href="#/reviews" class="'+(on==='r'?'on':'')+'">⭐ 최근 후기</a></div>'}
/* 제품 이름마다: 후기 수, 저장 여부, 종류(chem/tool), 교육 자료에 넣을지(edu) */
function allNames(){var names={},add=function(n,w,t){var k=offKey(n)||n;var key=norm(k);if(!key)return;var o=names[key]=names[key]||{n:k,rv:0,s:0,off:!!offKey(n),ch:0,tl:0,sk:'',se:null};if(w==='rv'){o.rv++;if(t==='tool')o.tl++;else if(t==='chem')o.ch++}if(w==='s'){o.s=1}};
  Object.keys(OFF).forEach(function(k){add(k)});
  (X.C.guides||[]).slice().sort(function(a,b){return a.id-b.id}).forEach(function(p){add(p.title,'s');var d=gData(p),k=offKey(p.title)||p.title,o=names[norm(k)];if(o&&d){o.sk=d.k||'';o.se=!!d.edu}});
  X.QS.forEach(function(x){if(isRv(x))x.products.forEach(function(p){add(p,'rv',x.topic)})});
  return Object.keys(names).map(function(k){var o=names[k],b=OFF[offKey(o.n)]||{},kind=b.k||o.sk||(o.tl>o.ch?'tool':'chem');o.k=kind;o.edu=kind!=='tool'||!!b.edu||!!o.se;return o})}
function gears(){injectCss();document.title='장비 추천 · 청소업 드림빌더';
  var L=allNames().filter(function(o){return !o.edu}),q=G.eq||'';
  if(q)L=L.filter(function(o){return norm(o.n).indexOf(norm(q))>-1});
  L.sort(function(a,b){return (b.rv-a.rv)||a.n.localeCompare(b.n)});
  keep('gdEQ','<a class="back" href="#/">‹ 처음으로</a>'+tabs('e')+'<h2 style="margin:8px 0 2px">🔧 장비 추천</h2><p class="cnt">써 보니 좋았던 장비를 사진·모델명·후기로 모았어요. 파는 회원 대표님이 있으면 가게로 바로 가요. 쓰는 법을 배워야 하는 장비는 교육 자료에 있어요.</p>'+
    (X.C.ready?'<a class="btn p" style="display:block;text-align:center" href="#/tip" data-rvnew data-gdtool="1">🔧 써 본 장비 후기 쓰기</a>':'')+
    '<input id="gdEQ" placeholder="장비 이름·모델명 찾기" value="'+E(q)+'" style="width:100%;box-sizing:border-box;margin:10px 0">'+
    '<div class="gdl">'+(L.length?L.slice(0,200).map(function(o){var im=pcImg(o.n),sn=sellsOf(o.n).length;return '<a href="#/guide/'+enc(o.n)+'">'+(im?'<img src="'+E(im)+'" alt="" loading="lazy" referrerpolicy="no-referrer">':'<span class="ni">🔧</span>')+'<span><b>'+E(o.n)+'</b><small>후기 '+o.rv+'개'+(sn?' · 파는 대표님 '+sn+'명':'')+'</small></span></a>'}).join(''):'<div class="empty"><b>아직 장비 후기가 없어요</b>제품 후기를 쓸 때 종류를 \'장비·도구\'로 고르면 여기 모여요.</div>')+'</div>')}
function gearShow(m){document.title=m.name+' · 장비 추천';var o=m.off,adm=X.C.ready&&isAdmin();
  var h='<a class="back" href="#/gears">‹ 🔧 장비 추천</a><div class="gear">'+(m.img?'<img class="gimg" src="'+E(m.img)+'" alt="'+E(m.name)+'" referrerpolicy="no-referrer">':'<div class="gimg gno">🔧<small>장비 사진 없음</small></div>')+
    '<h1 style="margin:10px 0 2px">'+E(m.name)+'</h1><p class="cnt" style="margin:0">'+E([o.model?'모델명 '+o.model:'',o.maker||'',o.type||''].filter(Boolean).join(' · ')||'대표님들이 써 본 장비예요')+'</p>'+
    '<p style="margin:8px 0 0">'+(m.nRated?st(m.avg)+' <b>'+m.avg.toFixed(1)+'</b> · 후기 '+m.rv.length+'개':'후기 '+m.rv.length+'개')+(m.rbPct!=null?' · 다시 살 대표님 '+m.rbPct+'%':'')+'</p>'+
    (lines(o.spec).length?'<div class="dfsec"><h3>주요 사양</h3>'+ul(o.spec)+'</div>':'')+
    '<div class="dfsec"><h3>🛒 파는 회원 대표님</h3>'+(m.sells.length?m.sells.map(function(s){return '<div class="gsl"><b>'+E(s.nick)+'</b>'+(s.shop?' · '+E(s.shop):'')+(s.url?'<a class="btn s" href="'+E(s.url)+'" target="_blank" rel="noopener noreferrer">가게로 가기 ›</a>':'')+(s.memo?'<small>'+E(s.memo)+'</small>':'')+'</div>'}).join(''):'<p class="cnt" style="margin:0">아직 없어요. 이 장비를 파시면 아래 버튼으로 가게를 붙여 주세요.</p>')+'</div>'+
    (X.C.ready?'<div class="gdbar"><a class="btn p" href="#/tip" data-rvnew data-spnm="'+E(m.name)+'" data-gdtool="1">⭐ 이 장비 후기 쓰기</a><button class="btn s" id="gdSell">🛒 이 장비 팔고 있어요</button></div>':'')+
    '<div class="dfsec"><h3>대표님 후기 '+m.rv.length+'개</h3>'+(m.rv.length?m.rv.map(function(x){var t=rvText(x),n=rvCmts(x).length,sel=badgeOn()&&x.uid&&isSeller(m,x.uid);return '<a class="grv" href="#/q/'+E(x.id)+'"><span><b>'+E(x.asker||'대표님')+'</b>'+(x.rating?' '+st(x.rating):'')+(x.site?' <em>'+E(x.site)+'</em>':'')+(sel?' <em>판매자 후기</em>':'')+'</span><span>'+E(cut(t,140))+'</span><small>💬 댓글 '+n+' · 눌러서 보기 ›</small></a>'}).join(''):'<p class="cnt" style="margin:0">아직 후기가 없어요.</p>')+'</div>'+
    (adm?'<div class="me-box gdadm"><b>관리자</b><p class="cnt" style="margin:2px 0 6px">돌돌이처럼 쓰는 법을 가르쳐야 하는 장비면 교육 자료로 옮기세요. 옮기면 A4 자료가 생겨요.</p><button class="btn s" style="width:100%" id="gdEdu1">📄 교육 자료로 옮기기</button><button class="btn s" style="width:100%;margin-top:8px" id="gdEdit">✏️ 모델명·사양 고치기</button></div>':'')+'</div>';
  X.vForm.innerHTML=h}
/* 키엘(KIEHL) 제품 이름: 키엘 공식 제품 목록(kiehl-group.com, 2026-12 확인)과 한글 표기. 이름에 이 말이 들어 있으면 키엘로 봐요.
   흔한 낱말이라 다른 회사 제품과 헷갈릴 수 있는 이름은 '='를 앞에 붙여, 이름이 똑같을 때만 키엘로 봐요. 한 줄 더하면 늘어나요. */
var KIEHL=['키엘','kiehl','파워픽스','powerfix','칼리넥스','calinex','아리스톤','ariston','산텍스','santex','사니칼','sanikal','파트로날','patronal','듀오싯','듀오시트','duocit',
 '리바시드','rivacid','아시도픽스','acidofix','파워젤111','powergel111','피노셋','pinoset','퍼시픽프레시','pacificfresh','옥시칼','oxycal','산푸리드','sanpurid','아시도데스','acidodes','아비니스폼','avenisfoam',
 '클라리다','clarida','타핏','tafit','글라스퀸','glasqueen','글라스킹','glasking','에코나','econa','토르반','torvan','베리프롭','veriprop','케라데트','케라뎃','keradet','옴니프레시','omnifresh',
 '프로플레스','profless','레지넥스','resinex','리바스','rivas','리바맷','rivamat','요덱스','iodex','피오라클린','fioraclean','도포맷','도포마트','dopomat','호드루파','hodrupa','고마솔','gommasol',
 '엑스트라핏','extrafit','리엑스','liex','베로클린','veroclean','코펙스','copex','폴리엑스','polyex','디펙스','dipex','베라토','verator','세라듀어','세라두어','ceradur','써모듀어','서모듀어','테르모두르','thermodur','thermospeed','thermohospital',
 '베로듀어','verodur','코르벳','corvett','레그노','legno','롤로맷','rollomat','테이블핏','tablefit','엘록사','eloxa','풀리테이블','pulitable','암비탈','ambital','프로큐어','procur','프로플로어','profloor','클라로넷','klaronet','프로펙트','profekt',
 '카프데타','carpdeta','카파솔','carpasol','카프엑스트락타','carpextracta','카프아크릴','carpacryl','루긴오프','ruginoff','임프란','impran','리토듀어','lithodur','파케토','parketto','파케틴','parkettin','파케타','parketta','컬러픽스','colorfix',
 '존포르테','xonforte','비녹스','vinox','그라셋','grasset','데시넷','desinet','디소만','disoman','데스고콰트','desgoquat','데스고민','desgomin','제트액티브','jetactive','커피사노','coffexano','프리고산','frigosan','퓨멕스','fumex','블루톡솔','blutoxol','오피박','opybac','라피데스','rapides','데시산','desisan','산에코','saneco','아크티브두프트','aktivduft','클린옥시','cleanoxy','스필블리츠','spülblitz','spulblitz',
 '=토네이도','=tornado','=프레스토','=presto','=트렌드','=trend','=오렌지프로','=orangepro','=제트','=jet','=사니칼에코'];
function kAuto(n){var x=norm(n);if(!x)return false;return KIEHL.some(function(w){return w.charAt(0)==='='?x===norm(w.slice(1)):x.indexOf(norm(w))>-1})}
/* 브랜드: 관리자가 고른 것 → 회원이 고른 것(최근) → 제조사 정보 → 이름 */
function brandInfo(n){var k=X.brKey(n),L=(X.C.brands||[]).filter(function(a){return a.target===k}).sort(function(a,b){return a.id-b.id}),adm=L.filter(function(a){var m=X.C.members[a.uid];return m&&m.is_admin}),pick=(adm.length?adm:L).slice(-1)[0];
  if(pick)return {b:String(pick.body).slice(7)==='kiehl'?'kiehl':'etc',by:adm.length?'admin':'member'};
  var b=OFF[offKey(n)]||{},sv=gData(guidePost(n))||{},mk=String([b.maker||'',(sv.off&&sv.off.maker)||''].join(' ')).toLowerCase();
  return {b:(/kiehl|키엘/.test(mk)||kAuto(n)||(b.alias||[]).some(kAuto))?'kiehl':'etc',by:'auto'}}
/* 교육 자료 목록 묶음: 세제·약품은 키엘 세제 / 기타 세제, 장비는 따로 */
/* 단톡방 대표님이 나눠 준 키엘 세제 현장 구분 (2027-01-02, 작성자 이름은 안 붙임, 희석 숫자는 원문에 없어 안 적음) */
var KTIP={lead:'키엘만 쓰신다면 오염 종류에 따라 희석비율을 조정해서 쓰면 된대요.',
  rows:[['묵은 먼지, 오일류',[['도포마트',['도포마트','도포맷','dopomat']]]],['동·식물성 오일 오염',[['그라셋',['그라셋','grasset']]]],['일반적인 세정',[['토르반',['토르반','torvan']],['토네이도',['토네이도','tornado']],['에코나',['에코나','econa']]]]],
  foot:'단톡방 대표님이 현장에서 이렇게 나눠 쓴다고 알려 주셨어요. 희석비율 숫자는 제품마다 제조사 사용법을 보세요.'};
function ktipHit(name){var k=norm(name);return KTIP.rows.some(function(r){return r[1].some(function(p){return p[1].some(function(a){return k.indexOf(norm(a))>-1})})})}
function ktipBox(cur,link){var k=norm(cur||'');
  return '<div class="ktip"><b>🧭 대표님 현장 구분 · 키엘 세제</b><p>'+E(KTIP.lead)+'</p><table>'+KTIP.rows.map(function(r){return '<tr><th>'+E(r[0])+'</th><td>'+r[1].map(function(p){var on=k&&p[1].some(function(a){return k.indexOf(norm(a))>-1}),nm=link?link(p):null;
      return (nm?'<a href="#/guide/'+encodeURIComponent(nm)+'">':'<span>')+(on?'<mark>'+E(p[0])+'</mark>':E(p[0]))+(nm?'</a>':'</span>')}).join(', ')+'</td></tr>'}).join('')+'</table><small>'+E(KTIP.foot)+'</small></div>'}
var GRP=[['🏷️','키엘 세제'],['🧴','기타 세제']];
function grpOf(o){return brandInfo(o.n).b==='kiehl'?0:1}
function acid(o){var b=OFF[offKey(o.n)],ph=b&&b.ph||'';return /강산성|산성/.test(ph)?(/강산성/.test(ph)?'강산성':'산성'):/강알칼리|알칼리/.test(ph)?(/강알칼리/.test(ph)?'강알칼리':'알칼리'):/중성/.test(ph)?'중성':''}
function gCard(o){var im=pcImg(o.n),a=acid(o);return '<a class="gcd" href="#/guide/'+enc(o.n)+'">'+(im?'<img src="'+E(im)+'" alt="" loading="lazy" referrerpolicy="no-referrer">':'<span class="gni">'+(o.k==='tool'?'🔧':'🧴')+'</span>')+
  '<b>'+E(o.n)+'</b><small>'+(a?'<em class="ac">'+E(a)+'</em>':'')+'후기 '+o.rv+'개</small>'+(o.s?'<i class="sv">저장됨</i>':'')+'</a>'}
function list(){injectCss();document.title='교육 자료 · 청소업 드림빌더';if(window.__gdF!=null){G.f=window.__gdF;window.__gdF=null}
  var all=allNames().filter(function(o){return o.edu}),q=G.q||'',f=G.f||'';
  all.forEach(function(o){o.g=o.k==='tool'?-1:grpOf(o)});
  var L=q?all.filter(function(o){return norm(o.n).indexOf(norm(q))>-1}):all;
  var sorter=function(a,b){return (b.s-a.s)||((b.off?1:0)-(a.off?1:0))||(b.rv-a.rv)||a.n.localeCompare(b.n)};
  var chem=L.filter(function(o){return o.g>=0}),tool=L.filter(function(o){return o.g<0});
  var chip=function(k,t,n){return '<button class="gcp'+(f===k?' on':'')+'" data-gdf="'+k+'">'+t+' <span>'+n+'</span></button>'};
  var used=GRP.map(function(g,i){return chem.filter(function(o){return o.g===i}).length});
  var h='<a class="back" href="#/">‹ 처음으로</a>'+tabs('g')+'<h2 style="margin:8px 0 2px">📄 제품 교육 자료</h2><p class="cnt">제조사 설명, 대표님들 실제 후기, "된다"와 "현장에서 쓴다"의 차이를 A4로 묶었어요.</p>'+
    '<input id="gdQ" placeholder="제품 이름 찾기" value="'+E(q)+'" style="width:100%;box-sizing:border-box;margin:6px 0 8px">'+
    '<div class="gcps">'+chip('','전체',L.length)+chip('c','🧴 세제·약품',chem.length)+chip('t','🔧 장비',tool.length)+'</div>'+
    (f!=='t'&&chem.length?'<div class="gcps sub">'+GRP.map(function(g,i){return used[i]?'<button class="gcp s'+(f==='g'+i?' on':'')+'" data-gdf="g'+i+'">'+g[0]+' '+E(g[1])+' <span>'+used[i]+'</span></button>':''}).join('')+'</div>':'');
  var showChem=f===''||f==='c'||/^g/.test(f),showTool=f===''||f==='t';
  if(isAdmin()&&showChem&&chem.length)h+='<button class="btn s adm" style="width:100%;margin-top:10px" id="gdBk">'+(G.bk?'✓ 브랜드 고치기 끝내기':'🏷️ 관리자: 키엘·기타 한꺼번에 고치기')+'</button>';
  if(G.bk&&isAdmin()&&showChem&&chem.length){h+='<h3 class="gsec">🏷️ 브랜드 고치기 <span>누르면 바로 바뀌어요</span></h3>'+chem.slice().sort(function(a,b){return a.g-b.g||a.n.localeCompare(b.n)}).map(function(o){var bi=brandInfo(o.n);return '<div class="gdbk"><b>'+E(o.n)+'<br><small>'+(bi.by==='admin'?'관리자가 정함':bi.by==='member'?'회원이 고름':'이름으로 자동')+' · 후기 '+o.rv+'</small></b><button class="gcp adm'+(bi.b==='kiehl'?' on':'')+'" data-gdbrand="kiehl" data-gdnm="'+E(o.n)+'">키엘</button><button class="gcp adm'+(bi.b==='etc'?' on':'')+'" data-gdbrand="etc" data-gdnm="'+E(o.n)+'">기타</button></div>'}).join('');showChem=false}
  if(showChem&&chem.length){h+='<h3 class="gsec">🧴 세제·약품 <span>'+chem.length+'개</span></h3>';
    GRP.forEach(function(g,i){if(/^g/.test(f)&&f!=='g'+i)return;var xs=chem.filter(function(o){return o.g===i}).sort(sorter);if(!xs.length)return;
      h+='<h4 class="gsub">'+g[0]+' '+E(g[1])+' <span>'+xs.length+'</span></h4>'+(i===0?ktipBox('',function(p){var o=xs.filter(function(o){return p[1].some(function(a){return norm(o.n).indexOf(norm(a))>-1})})[0];return o?o.n:null}):'')+'<div class="ggrid">'+xs.map(gCard).join('')+'</div>'})}
  if(showTool){h+='<h3 class="gsec">🔧 장비 <span>쓰는 법을 배우는 장비</span></h3>'+(tool.length?'<div class="ggrid">'+tool.sort(sorter).map(gCard).join('')+'</div>':'<p class="cnt" style="margin:2px 2px 0">아직 없어요. 돌돌이처럼 쓰는 법이 있는 장비는 장비 추천 화면에서 관리자가 교육 자료로 옮길 수 있어요. <a href="#/gears">🔧 장비 추천 보기 ›</a></p>')}
  if(!L.length)h+='<div class="empty"><b>찾는 제품이 없어요</b>제품 후기가 올라오면 여기 생겨요.</div>';
  keep('gdQ',h)}

/* ---- 인쇄·파일 ---- */
function prSkip(){try{return localStorage.getItem('db-gdpr-x')==='1'}catch(e){return false}}
function printNow(force){var m=G.m;if(!m)return;
  if(/KAKAOTALK/i.test(navigator.userAgent||'')){sheet('<h2 style="margin:0 0 6px">카톡 안에서는 PDF 저장이 안 돼요</h2><p class="wsub">크롬으로 열어서 한 번 더 눌러 주세요. 또는 \'파일로 받기\'를 눌러요.</p><button class="btn p" style="width:100%;margin-top:10px" id="gdExt">크롬으로 열기</button>');return}
  if(!force&&!prSkip()){var mob=/Android|iPhone|iPad/i.test(navigator.userAgent||'');
    sheet('<h2 style="margin:0 0 6px">📄 PDF로 저장하기</h2><p class="wsub">다음 화면이 인쇄 창이에요. A4에 맞춰 나와요.</p><ol class="gdst">'+
      (mob?'<li>위쪽 <b>프린터 고르는 칸</b>을 눌러 <b>PDF로 저장</b>을 골라요</li><li>파란 <b>PDF</b> 버튼(⬇)을 누르고 저장할 곳을 골라요</li><li>종이로 뽑으려면 그 칸에서 프린터를 골라요</li>'
          :'<li><b>대상</b>에서 <b>PDF로 저장</b>을 골라요</li><li><b>설정 더보기</b>에서 <b>머리글과 바닥글</b>은 끄고 <b>배경 그래픽</b>은 켜요</li><li><b>저장</b>을 눌러요. 종이로 뽑으려면 대상에서 프린터를 골라요</li>')+
      '</ol><button class="btn p" style="width:100%;margin-top:10px" id="gdPrGo">인쇄 창 열기</button><label class="gdck"><input type="checkbox" id="gdPrX"> 다음부터 이 안내 없이 바로 열기</label>');return}
  var d=document.getElementById('gdPrint');if(!d){d=document.createElement('div');d.id='gdPrint';document.body.appendChild(d)}d.innerHTML=docHTML(m);
  var imgs=[].slice.call(d.querySelectorAll('img')),wait=imgs.map(function(i){return i.complete?0:new Promise(function(ok){i.onload=i.onerror=ok;setTimeout(ok,2500)})});
  var t0=document.title,nt=('드림빌더_'+m.name+'_교육자료').replace(/[\\\/:*?"<>|\s·]+/g,'_'),back=function(){document.title=t0;window.removeEventListener('afterprint',back)};
  Promise.all(wait).then(function(){document.title=nt;window.addEventListener('afterprint',back);try{window.print()}catch(e){back();toast('이 화면에서는 인쇄가 안 돼요. 파일로 받기를 눌러 주세요')}setTimeout(back,60000)})}
function dataUrl(u){return fetch(u,{referrerPolicy:'no-referrer'}).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){return new Promise(function(ok){var f=new FileReader();f.onload=function(){ok(f.result)};f.onerror=function(){ok('')};f.readAsDataURL(b)})}).catch(function(){return ''})}
function fileNow(btn){var m=G.m;if(!m)return;if(btn){btn.disabled=true;btn.textContent='만드는 중…'}
  var keys=[];m.rv.slice(0,12).forEach(function(x){(x.photos||[]).slice(0,3).forEach(function(k){if(X.PH[k])keys.push(k)})});
  var jobs=keys.map(function(k){return dataUrl(X.PH[k]).then(function(d){return [k,d]})});if(m.img)jobs.push(dataUrl(m.img).then(function(d){return ['__prod',d]}));
  Promise.all(jobs).then(function(rs){var imgs={};rs.forEach(function(r){if(r[1])imgs[r[0]]=r[1]});var html=docHTML(m,imgs);
    if(m.img&&!imgs.__prod)html=html.replace(/<img src="[^"]*" alt="[^"]*" referrerpolicy="no-referrer">/,'<span class="noimg">제품 사진<br>없음</span>');
    var full='<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+E(m.name)+' 교육자료</title><style>body{margin:0;background:#E9EDF2;padding:12px}'+CSS.replace('#gdPrint{display:none}','')+'.pbar{max-width:794px;margin:0 auto 10px;text-align:center}.pbar p{font-size:12px;color:#5B6573;margin:6px 0 0}.pbar button{font:inherit;font-weight:700;padding:10px 18px;border-radius:10px;border:0;background:#17386B;color:#fff}@media print{.pbar{display:none}}</style></head><body><div class="pbar"><button onclick="print()">📄 PDF로 저장 · 인쇄</button><p>인쇄 창에서 대상(프린터)을 PDF로 저장으로 고르면 PDF가 돼요.</p></div><div id="gdPrint">'+html+'</div></body></html>';
    var d=new Date(),nm='드림빌더_'+m.name.replace(/[\\\/:*?"<>|\s·]+/g,'_')+'_교육자료_'+d.getFullYear()+('0'+(d.getMonth()+1)).slice(-2)+('0'+d.getDate()).slice(-2)+'.html';
    var blob=new Blob([full],{type:'text/html;charset=utf-8'}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=nm;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},60000);
    var f=null;try{f=new File([blob],nm,{type:'text/html'})}catch(er){}var cs=f&&navigator.canShare&&navigator.canShare({files:[f]});
    sheet('<h2 style="margin:0 0 6px">📄 내려받았어요</h2><p class="wsub"><b>'+E(nm)+'</b><br>휴대폰 \'다운로드\' 폴더에서 열면 위의 인쇄 버튼으로 A4 인쇄나 PDF 저장을 할 수 있어요. 사진도 파일 안에 들어 있어요.</p>'+(cs?'<button class="btn s" style="width:100%;margin-top:10px" id="gdShare">카톡 나에게 등 다른 곳으로 보내기</button>':''));
    var sb=document.getElementById('gdShare');if(sb)sb.onclick=function(){navigator.share({files:[f],title:nm}).catch(function(){})}})
  .finally(function(){if(btn){btn.disabled=false;btn.textContent='⬇ 파일로 받기'}})}

/* ---- 관리자: 저장·다시 만들기·고치기 ---- */
function saveNow(btn,extra){var m=G.m;if(!m||!isAdmin())return;var sv=m.sv||{};
  var o={v:1,k:m.k,at:new Date().toISOString(),rv:m.all.map(function(x){return String(x.id)}),nt:sv.nt||{},memo:sv.memo||'',off:sv.off||{},edu:!!sv.edu};if(extra)Object.assign(o,extra);
  var body=JSON.stringify(o);if(btn)btn.disabled=true;
  var q=m.post&&m.post.uid===X.C.uid?X.C.sb.from('posts').update({body:body,title:m.name.slice(0,40)}).eq('id',m.post.id).select('id').single():X.C.sb.from('posts').insert({kind:'tip',topic:'guide',title:m.name.slice(0,40),products:[m.name.slice(0,40)],body:body}).select('id').single();
  return q.then(function(r){if(r.error)throw r.error;return cLoad()}).then(function(){toast(extra&&extra.edu!=null&&Object.keys(extra).length===1?(extra.edu?'교육 자료로 옮겼어요':'장비 추천으로 옮겼어요'):m.sv?'새 후기를 넣어 다시 만들었어요':'저장했어요');show(m.ask)}).catch(function(){toast('저장하지 못했어요. 다시 해 주세요');if(btn)btn.disabled=false})}
function editSheet(){var m=G.m;if(!m)return;var F=m.k==='tool'?FTOOL:FCHEM,o=m.off;
  var val=function(k){var v=o[k];if(k==='src')return srcOf(v).map(function(s){return s[0]+(s[1]?' | '+s[1]:'')}).join('\n');return Array.isArray(v)?lines(v).join('\n'):String(v||'')};
  sheet('<h2 style="margin:0 0 4px">✏️ '+E(m.name)+' 자료 고치기</h2><p class="cnt">제조사 공식 자료나 라벨에서 확인한 것만 적어 주세요. 여러 줄 칸은 한 줄에 하나씩.</p><form class="gdf" id="gdF">'+
    '<label>종류</label><div class="bzchk"><label><input type="radio" name="k" value="chem"'+(m.k!=='tool'?' checked':'')+'> 약품·세제</label><label><input type="radio" name="k" value="tool"'+(m.k==='tool'?' checked':'')+'> 장비·도구</label></div>'+
    F.map(function(f){return '<label>'+E(f[1])+'</label>'+(f[2]?'<textarea name="f_'+f[0]+'">'+E(val(f[0]))+'</textarea>':'<input name="f_'+f[0]+'" value="'+E(val(f[0]))+'">')}).join('')+
    '<label>현장 정리 (자료에 그대로 실려요)</label><textarea name="memo" placeholder="예: 기름때에도 된다고 나오지만 현장에서는 알칼리 세제를 써요">'+E(m.memo)+'</textarea>'+
    (m.rows.length?'<label>용도별 한 줄 (비우면 후기로 자동)</label>'+m.rows.map(function(u){return '<input name="nt_'+E(u)+'" placeholder="'+E(u)+' · '+E(verdict({by:m.by,claims:m.claims,notes:{}},u)[0]||'')+'" value="'+E(m.notes[u]||'')+'" style="margin-top:4px">'}).join(''):'')+
    '<button class="btn p" type="submit" style="width:100%;margin-top:12px">저장</button></form>')}
document.addEventListener('submit',function(e){if(!e.target||e.target.id!=='gdF')return;e.preventDefault();var f=e.target,m=G.m;if(!m)return;
  var k=(f.querySelector('input[name=k]:checked')||{}).value||'chem',F=k==='tool'?FTOOL:FCHEM,base=OFF[offKey(m.name)]||{},off={k:k};
  F.forEach(function(x){var el=f.elements['f_'+x[0]];if(!el)return;var v=el.value.trim();var cur=x[0]==='src'?srcOf(v):x[2]?lines(v):v;var b=base[x[0]];
    if(JSON.stringify(cur)!==JSON.stringify(x[0]==='src'?srcOf(b):x[2]?lines(b):(b||'')))off[x[0]]=cur});
  if(Object.keys(off).length===1&&(base.k||'chem')===k)off={};
  var nt={};[].forEach.call(f.querySelectorAll('input[name^=nt_]'),function(i){var v=i.value.trim();if(v)nt[i.name.slice(3)]=v.slice(0,80)});
  var memo=f.elements.memo.value.trim().slice(0,600);
  var keepRv=m.sv&&Array.isArray(m.sv.rv)?m.sv.rv:m.all.map(function(x){return String(x.id)});
  closeSheet();saveNow(null,{k:k,off:off,nt:nt,memo:memo,rv:keepRv})});

/* 검색창에 입력하는 동안은 검색창을 그대로 두고 나머지만 다시 그려요(한글 조합 깨짐 막기, index.html paintKeep) */
function keep(id,h){if(X.paintKeep)X.paintKeep(X.vForm,id,h);else X.vForm.innerHTML=h}
/* ---- 판매 중이에요 ---- */
function inShop(u,su){var a=String(u||'').toLowerCase().replace(/^https?:\/\//,'').replace(/^www\./,'').replace(/[?#].*$/,''),b=String(su||'').toLowerCase().replace(/^https?:\/\//,'').replace(/^www\./,'').replace(/[?#].*$/,'').replace(/\/+$/,'');return !!b&&(a===b||a.indexOf(b+'/')===0)}
function sellSheet(){var m=G.m;if(!m||!X.C.ready)return;var mine=(X.C.sells||[]).filter(function(a){var o=null;try{o=JSON.parse(String(a.body).slice(6))}catch(e){}return a.uid===X.C.uid&&o&&same(o.n||'',m.name)})[0];
  /* 2026-12-30 대표님: 점수 조건 없이, 관리자가 승인한(공개된) 내 가게가 있어야 판매 표시. 주소는 그 가게 사이트 안 주소만 */
  var adm=X.isAdmin();
  var go=function(){var shops=(X.SZ.L||[]).filter(function(x){return x.uid===X.C.uid&&x.status==='ok'});
    if(!shops.length&&!adm){sheet('<h2 style="margin:0 0 4px">🛒 '+E(m.name)+' 팔고 있어요</h2><p class="cnt">판매하는 대표님으로 보이려면 <b>공개된 내 가게</b>가 있어야 해요. 가게는 회원 누구나 올릴 수 있고, 관리자 승인 뒤에 보여요.</p>'+
      '<a class="btn p" href="#/sites" data-close style="display:block;text-align:center;width:100%;margin-top:12px">🏡 회원 가게에 내 가게 올리기</a>'+(mine?'<button class="btn s" type="button" style="width:100%;margin-top:8px" data-gdunsell="'+mine.id+'">판매 표시 빼기</button>':''));return}
    sheet('<h2 style="margin:0 0 4px">🛒 '+E(m.name)+' 팔고 있어요</h2><p class="cnt">자료와 제품 화면에 판매하는 회원 대표님으로 보여요. 공개된 내 가게를 고르고, 원하면 그 가게 안의 상품 페이지 주소를 적어 주세요.</p><form class="gdf" id="gdSF">'+
      (shops.length?'<label>내 가게 (공개된 곳)</label><div class="bzchk">'+shops.map(function(s,i){return '<label><input type="radio" name="s" value="'+s.id+'"'+(i===0?' checked':'')+'> '+E(s.name)+'</label>'}).join('')+'</div>':'<p class="cnt" style="margin:6px 0 0">관리자라서 가게 없이 주소만 적을 수 있어요.</p>')+
      '<label>상품 페이지 주소 (선택, 내 가게 사이트 안 주소)</label><input name="u" placeholder="예: smartstore.naver.com/내가게/products/…" maxlength="200">'+
      '<label>한마디 (선택, 40자)</label><input name="mm" maxlength="40" placeholder="예: 회원님은 문의 주시면 할인해 드려요">'+
      '<button class="btn p" type="submit" style="width:100%;margin-top:12px">올리기</button>'+(mine?'<button class="btn s" type="button" style="width:100%;margin-top:8px" data-gdunsell="'+mine.id+'">판매 표시 빼기</button>':'')+'</form>')};
  (X.SZ.loaded?Promise.resolve():szLoad()).then(go)}
document.addEventListener('submit',function(e){if(!e.target||e.target.id!=='gdSF')return;e.preventDefault();var f=e.target,m=G.m;if(!m)return;
  var sEl=f.querySelector('input[name=s]:checked'),sid=sEl&&sEl.value?+sEl.value:0,raw=f.elements.u.value.trim(),u=raw?szUrl(raw):'';
  var shop=sid?(X.SZ.L||[]).filter(function(x){return x.id===sid&&x.status==='ok'})[0]:null;
  if(!X.isAdmin()&&!shop){toast('공개된 내 가게를 골라 주세요');return}
  if(!sid&&!bzLink(u)){toast('https 주소를 적어 주세요');return}
  if(shop&&u&&!inShop(u,shop.url)){toast('상품 주소는 내 가게 사이트 안의 주소만 적을 수 있어요');return}
  var body='[sell]'+JSON.stringify({n:m.name.slice(0,40),s:sid||null,u:sid?'':u,sn:shop?String(shop.name||'').slice(0,40):'',m:f.elements.mm.value.trim().slice(0,40)});
  var old=(X.C.sells||[]).filter(function(a){var o=null;try{o=JSON.parse(String(a.body).slice(6))}catch(er){}return a.uid===X.C.uid&&o&&same(o.n||'',m.name)});
  [].forEach.call(f.querySelectorAll('button'),function(b){b.disabled=true});
  var del=old.length?X.C.sb.from('answers').delete().in('id',old.map(function(a){return a.id})):Promise.resolve({});
  Promise.resolve(del).then(function(){return X.C.sb.from('answers').insert({target:'sl'+norm(m.name).slice(0,60),body:body})}).then(function(r){if(r.error)throw r.error;return cLoad()}).then(function(){closeSheet();toast('판매하는 대표님으로 올렸어요');show(m.ask)})
    .catch(function(er){var em=(er&&er.message)||'';toast(/승인|공개된/.test(em)?'공개된 내 가게가 있어야 해요':'올리지 못했어요. 다시 해 주세요');[].forEach.call(f.querySelectorAll('button'),function(b){b.disabled=false})})});

document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;var b;
  if((b=t.closest('[data-gdf]'))){var v=b.getAttribute('data-gdf');G.f=G.f===v&&v?'':v;list();return}
  if((b=t.closest('[data-gdbrand]'))){if(!X.C.ready)return;var v=b.getAttribute('data-gdbrand'),nm=b.getAttribute('data-gdnm')||(G.m&&G.m.name);if(!nm)return;b.disabled=true;
    X.brSave(nm,v).then(function(ok){if(!ok){toast('바꾸지 못했어요. 다시 해 주세요');b.disabled=false;return}return cLoad().then(function(){toast(v==='kiehl'?'키엘 세제로 옮겼어요':'기타 세제로 옮겼어요');if(G.bk)list();else if(G.m)show(G.m.ask)})});return}
  if(t.closest('#gdBk')){G.bk=!G.bk;list();return}
  if(t.closest('#gdPrintB')){if(X.dlAsk&&G.m)X.dlAsk('guide','guide:'+G.m.name,G.m.name+' 교육 자료',function(){printNow()});else printNow();return}
  if(t.closest('#gdPrGo')){var x=document.getElementById('gdPrX');if(x&&x.checked){try{localStorage.setItem('db-gdpr-x','1')}catch(er){}}closeSheet();setTimeout(function(){printNow(1)},250);return}
  if((b=t.closest('#gdFileB'))){if(X.dlAsk&&G.m){var fb=b;X.dlAsk('guide','guide:'+G.m.name,G.m.name+' 교육 자료',function(){fileNow(fb)})}else fileNow(b);return}
  if(t.closest('#gdExt')){location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(location.href);return}
  if((b=t.closest('#gdSave'))){if(G.m&&G.m.sv&&!confirm('지금 있는 후기로 자료를 다시 만들까요?'))return;saveNow(b);return}
  if(t.closest('#gdEdit')){editSheet();return}
  if((b=t.closest('#gdEdu1'))){saveNow(b,{edu:true});return}
  if((b=t.closest('#gdEdu0'))){saveNow(b,{edu:false});return}
  if(t.closest('[data-gdtool]')){setTimeout(function(){var r=document.querySelector('#rvF input[name=topic][value=tool]');if(r)r.checked=true},200)}
  if(t.closest('#gdSell')){sellSheet();return}
  if((b=t.closest('#gdBadge'))){if(!isAdmin())return;var v=badgeOn()?'0':'1';b.disabled=true;X.C.sb.rpc('set_setting',{k_:'sell_badge',v_:v}).then(function(r){if(r.error)throw r.error;X.C.settings=X.C.settings||{};X.C.settings.sell_badge=v;toast(v==='1'?'판매자 후기 표시를 켰어요':'판매자 후기 표시를 껐어요');if(G.m)show(G.m.ask)}).catch(function(){b.disabled=false;toast('바꾸지 못했어요')});return}
  if((b=t.closest('[data-gdunsell]'))){var id=+b.getAttribute('data-gdunsell');b.disabled=true;X.C.sb.from('answers').delete().eq('id',id).then(function(r){if(r.error)throw r.error;return cLoad()}).then(function(){closeSheet();toast('판매 표시를 뺐어요');if(G.m)show(G.m.ask)}).catch(function(){b.disabled=false;toast('빼지 못했어요')});return}});
document.addEventListener('input',function(e){if(e.target&&e.target.id==='gdEQ'){G.eq=e.target.value;clearTimeout(G.qt);G.qt=setTimeout(gears,200);return}if(e.target&&e.target.id==='gdQ'){G.q=e.target.value;clearTimeout(G.qt);G.qt=setTimeout(list,200)}});

window.DBG={show:show,list:list,gears:gears,model:model,docHTML:docHTML,sellsOf:sellsOf,OFF:OFF,offKey:offKey};
})();

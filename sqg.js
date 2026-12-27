/* 스퀴지 조합 추천 3일 이벤트 (2026-12-27 ~ 12-30 밤 12시)
   저장: answers 표 target 'sqg2612', body '[sqg]{"n":1,"ch":"채널","hd":"핸들","bl":"날","len":35,"cm":"한마디"}'
   한 사람당 조합 1·2 두 개. 다시 올리면 새 줄을 넣고 예전 줄은 지워요(지우기 실패해도 n마다 마지막 줄만 셈). 마감 뒤에 들어온 줄은 안 셈. */
(function(){
var X=null,ST={tab:'rank',edit:0};
var CH=['에또르 슈퍼채널','웅거 닌자','웅거 S플러스','에또르 프로+','무어맨 리퀴데이터','소르보','웨그테일(일체형)','풀렉스'];
var HD=['웅거 닌자','웅거 에르고텍','에또르 프로+','에또르 마스터 황동','무어맨','소르보','웨그테일(일체형)','웅거 S플러스'];
var BL=['에또르 미디움','웅거 파워날','소르보 고무날','에또르 소프트','웅거 소프트날','무어맨 고무날','웨그테일 고무날'];
var LEN=[25,30,35,40,45,50,55];
var F=[['ch','채널','날을 끼우는 금속 바',CH],['hd','핸들','손으로 잡는 손잡이',HD],['bl','날','유리에 닿는 고무날',BL]];
var AL=[[/웅가|unger/gi,'웅거'],[/에토레|에또레|에토르|에뚜르|ettore/gi,'에또르'],[/모어맨|무어만|모어만|moerman/gi,'무어맨'],[/왜그테일|와그테일|웩테일|웨그테일|wagtail/gi,'웨그테일'],[/sorbo/gi,'소르보'],[/pulex/gi,'풀렉스']];
function canon(s){s=String(s||'').replace(/\s+/g,' ').trim();AL.forEach(function(a){s=s.replace(a[0],a[1])});return s}
function key(s){return canon(s).toLowerCase().replace(/\(.*?\)/g,'').replace(/[\s·\-_\/.,+]+/g,'').replace(/(채널|손잡이|핸들|고무날|고무|날)$/,'')||canon(s)}
function e(s){return X.esc(s==null?'':String(s))}
function css(){if(document.getElementById('sqgCss'))return;var s=document.createElement('style');s.id='sqgCss';s.textContent=[
'.sqw{padding-bottom:36px}',
'.sqw .sqh{margin-top:8px;cursor:default}',
'.sqsec{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:26px 2px 10px}.sqsec h2{margin:0;font-size:19px;letter-spacing:-.4px}.sqsec small{color:var(--t2);font-size:13px}',
'.sqcd{background:#fff;border:1px solid var(--line);border-radius:20px;padding:16px;box-shadow:0 6px 18px rgba(20,36,59,.06)}',
'.sqcd+.sqcd{margin-top:12px}',
'.sqfh{display:flex;align-items:center;gap:8px}.sqfh b{font-size:13px;font-weight:800;background:var(--b);color:#fff;border-radius:999px;padding:4px 12px}.sqfh.two b{background:#14A37F}.sqfh small{color:var(--t2);font-size:13px}',
'.sqlb{display:flex;align-items:center;gap:8px;margin:16px 0 7px;font-size:15px;font-weight:800}.sqlb i{font-style:normal;width:24px;height:24px;border-radius:8px;display:grid;place-items:center;font-size:12px;font-weight:900;background:var(--bl);color:var(--bd)}.sqlb small{font-weight:500;color:var(--t3);font-size:12.5px}',
'.sqcd input{box-sizing:border-box;width:100%;border:1.5px solid var(--line);border-radius:13px;padding:12px 13px;font:inherit;font-size:16px;outline:0;background:#fff;color:var(--t)}.sqcd input:focus{border-color:var(--b);box-shadow:0 0 0 3px rgba(30,123,230,.12)}.sqcd input.bad{border-color:#D23B3B;background:#FFF6F5}',
'.sqchips{display:flex;gap:6px;overflow-x:auto;padding:8px 1px 2px;scrollbar-width:none;-webkit-overflow-scrolling:touch}.sqchips::-webkit-scrollbar{display:none}',
'.sqchips button{flex:0 0 auto;border:1px solid var(--line);background:#F6F9FD;color:var(--t);border-radius:999px;padding:7px 12px;font:inherit;font-size:13.5px;font-weight:600;white-space:nowrap}.sqchips button.on{background:var(--b);border-color:var(--b);color:#fff}.sqchips button.hot{border-color:#FFC37A;background:#FFF6EA;color:#8A4B00}',
'.sqpv{margin-top:14px;border-radius:14px;background:linear-gradient(135deg,#F1F7FF,#E6F0FD);padding:11px 13px;font-size:14px;color:var(--bd);font-weight:700;line-height:1.45}.sqpv small{display:block;font-size:12px;font-weight:600;color:var(--t2);margin-bottom:2px}.sqpv.no{background:#F5F7FA;color:var(--t3)}',
'.sqsub{width:100%;margin-top:16px;border:0;border-radius:15px;padding:16px;font:inherit;font-size:17px;font-weight:800;color:#fff;background:linear-gradient(135deg,#1E7BE6,#0F5AC0);box-shadow:0 8px 20px rgba(15,90,192,.28)}.sqsub:disabled{opacity:.6}',
'.sqnote{margin:10px 4px 0;color:var(--t2);font-size:13px;line-height:1.5}',
'.sqcb{display:flex;gap:10px;align-items:flex-start;padding:12px 0}.sqcb+.sqcb{border-top:1px dashed var(--line)}.sqcb>i{flex:0 0 auto;font-style:normal;width:26px;height:26px;border-radius:9px;display:grid;place-items:center;font-size:13px;font-weight:900;color:#fff;background:var(--b)}.sqcb>i.two{background:#14A37F}',
'.sqpt{flex:1;min-width:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.sqpt span{background:#F6F9FD;border-radius:11px;padding:7px 9px;min-width:0}.sqpt small{display:block;font-size:11.5px;color:var(--t3);font-weight:700}.sqpt b{display:block;font-size:13.5px;line-height:1.35;word-break:keep-all;overflow-wrap:anywhere}',
'.sqcm{grid-column:1/-1;font-size:13px;color:var(--t2);padding:2px 2px 0}',
'.sqdone{display:flex;align-items:center;gap:8px;margin-bottom:4px}.sqdone b{font-size:16px}.sqdone em{font-style:normal;font-size:12px;font-weight:800;color:#0E7A5E;background:#E3F6EF;border-radius:999px;padding:3px 9px}',
'.sqact{display:flex;gap:8px;margin-top:10px}.sqact button,.sqact a{flex:1;text-align:center;border:0;border-radius:12px;padding:12px;font:inherit;font-size:14.5px;font-weight:700;background:var(--bl);color:var(--bd)}.sqact .p{background:var(--b);color:#fff}',
'.sqtab{display:flex;gap:6px;margin:0 0 12px}.sqtab button{flex:1;border:0;border-radius:12px;padding:11px;font:inherit;font-size:14.5px;font-weight:800;background:#F1F4F8;color:var(--t2)}.sqtab button.on{background:#14243B;color:#fff}',
'.sqtop{position:relative;overflow:hidden;border-radius:20px;padding:16px;color:#fff;background:linear-gradient(135deg,#0B2E63,#17386B 55%,#1E5BB0);box-shadow:0 10px 24px rgba(14,37,71,.2)}.sqtop>small{display:block;font-size:12.5px;font-weight:700;color:#BFD3F2}.sqtop>b{display:block;font-size:19px;font-weight:900;margin:2px 0 10px;letter-spacing:-.4px}',
'.sqtop .sqpt span{background:rgba(255,255,255,.1)}.sqtop .sqpt small{color:#A9C2E8}.sqtop .sqpt b{color:#fff}.sqtop p{margin:10px 0 0;font-size:13px;color:#D6E2F5}',
'.sqrk{margin-top:12px}.sqrk h3{margin:0 0 8px;font-size:15px;display:flex;align-items:center;gap:6px}.sqrk h3 i{font-style:normal;font-size:11.5px;font-weight:800;color:var(--bd);background:var(--bl);border-radius:6px;padding:2px 7px}',
'.sqr{position:relative;display:flex;align-items:center;gap:9px;padding:9px 11px;border-radius:12px;background:#F6F9FD;overflow:hidden}.sqr+.sqr{margin-top:6px}.sqr>span.bar{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#D6E7FE,#EAF3FF);border-radius:12px}.sqr>*{position:relative}.sqr>em{font-style:normal;width:20px;text-align:center;font-weight:900;color:var(--t3);font-size:14px}.sqr.r1>em{color:#E08A00}.sqr.r1>span.bar{background:linear-gradient(90deg,#FFE3A8,#FFF3D6)}.sqr>b{flex:1;min-width:0;font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sqr>small{font-size:13px;font-weight:800;color:var(--bd)}',
'.sqlen{display:flex;flex-wrap:wrap;gap:6px}.sqlen span{background:#F6F9FD;border-radius:999px;padding:6px 11px;font-size:13.5px;font-weight:700}.sqlen span b{color:var(--b);margin-left:4px}',
'.sqmem{display:flex;align-items:center;gap:8px;margin-bottom:2px}.sqmem b{font-size:15px}.sqmem small{color:var(--t3);font-size:12.5px}.sqmem button{margin-left:auto;border:0;background:none;color:#D23B3B;font:inherit;font-size:12.5px}',
'.sqempty{text-align:center;padding:26px 14px;color:var(--t2);font-size:14px}.sqempty b{display:block;color:var(--t);font-size:16px;margin-bottom:4px}',
'.sqshare{display:block;width:100%;margin-top:14px;border:1px solid var(--line);background:#fff;border-radius:14px;padding:13px;font:inherit;font-size:15px;font-weight:700;color:var(--t)}'
].join('');document.head.appendChild(s)}

function data(){return X.sqData()}
function chipsFor(f,mine){var d=data(),c={},lab={};d.L.forEach(function(u){if(u.uid===X.C.uid)return;[1,2].forEach(function(n){var o=u.c[n];if(!o)return;var k=key(o[f]);c[k]=(c[k]||0)+1;lab[k]=lab[k]||canon(o[f])})});
  var hot=Object.keys(c).sort(function(a,b){return c[b]-c[a]}).slice(0,3).map(function(k){return lab[k]}),pre=F.filter(function(x){return x[0]===f})[0][3],seen={},out=[];
  hot.forEach(function(t){var k=key(t);if(!seen[k]){seen[k]=1;out.push([t,1])}});pre.forEach(function(t){var k=key(t);if(!seen[k]){seen[k]=1;out.push([t,0])}});return out}
function field(n,fd,o){var f=fd[0],v=o?o[f]:'',ch=chipsFor(f);
  return '<label class="sqlb" for="sq'+f+n+'"><i>'+({ch:'1',hd:'2',bl:'3'})[f]+'</i>'+fd[1]+' <small>'+fd[2]+'</small></label>'+
    '<input id="sq'+f+n+'" name="'+f+n+'" maxlength="40" autocomplete="off" placeholder="예: '+e(fd[3][n===2?1:0])+'" value="'+e(v)+'">'+
    '<div class="sqchips" data-sqfor="'+f+n+'">'+ch.map(function(c){return '<button type="button" class="'+(c[1]?'hot':'')+(v&&key(v)===key(c[0])?' on':'')+'" data-sqv="'+e(c[0])+'">'+(c[1]?'🔥 ':'')+e(c[0])+'</button>'}).join('')+'</div>'}
function comboForm(n,o){var len=o&&o.len||0;
  return '<div class="sqcd" data-sqn="'+n+'"><div class="sqfh'+(n===2?' two':'')+'"><b>조합 '+n+'</b><small>'+(n===1?'제일 자주 쓰는 조합':'다른 현장·폴대용 조합 (선택)')+'</small></div>'+
    F.map(function(fd){return field(n,fd,o)}).join('')+
    '<label class="sqlb"><i>+</i>길이 <small>선택</small></label><div class="sqchips" data-sqlen="'+n+'">'+LEN.map(function(l){return '<button type="button" data-len="'+l+'" class="'+(l===len?'on':'')+'">'+l+'cm</button>'}).join('')+'</div><input type="hidden" name="len'+n+'" value="'+(len||'')+'">'+
    '<label class="sqlb" for="sqcm'+n+'"><i>✎</i>한마디 <small>선택 · 왜 이 조합인지</small></label><input id="sqcm'+n+'" name="cm'+n+'" maxlength="60" autocomplete="off" placeholder="예: 잔수 안 남고 손목이 편해요" value="'+e(o&&o.cm||'')+'">'+
    '<div class="sqpv" id="sqpv'+n+'"></div></div>'}
function pvDraw(f,n){var E=f.elements,ch=(E['ch'+n].value||'').trim(),hd=(E['hd'+n].value||'').trim(),bl=(E['bl'+n].value||'').trim(),p=document.getElementById('sqpv'+n);if(!p)return;
  var any=ch||hd||bl;p.className='sqpv'+(any?'':' no');p.innerHTML=any?'<small>조합 '+n+' 미리보기</small>'+[ch||'채널 ?',hd||'핸들 ?',bl||'날 ?'].map(e).join(' + ')+(E['len'+n].value?' · '+e(E['len'+n].value)+'cm':''):'<small>조합 '+n+' 미리보기</small>'+(n===2?'두 번째 조합을 적으면 순위에 같이 들어가요':'채널 · 핸들 · 날을 골라 주세요')}
function part(o){return '<div class="sqpt"><span><small>채널</small><b>'+e(canon(o.ch))+'</b></span><span><small>핸들</small><b>'+e(canon(o.hd))+'</b></span><span><small>날</small><b>'+e(canon(o.bl))+'</b></span>'+((o.len||o.cm)?'<div class="sqcm">'+(o.len?'📏 '+o.len+'cm':'')+(o.len&&o.cm?' · ':'')+(o.cm?'“'+e(o.cm)+'”':'')+'</div>':'')+'</div>'}
function cbRow(n,o){return '<div class="sqcb"><i class="'+(n===2?'two':'')+'">'+n+'</i>'+part(o)+'</div>'}
function mineBox(me){return '<div class="sqcd"><div class="sqdone"><b>내가 올린 조합</b><em>✓ 참여 완료</em></div>'+[1,2].filter(function(n){return me.c[n]}).map(function(n){return cbRow(n,me.c[n])}).join('')+
  (X.on()?'<div class="sqact"><button data-sqedit>고치기</button>'+(me.c[2]?'':'<button class="p" data-sqedit>조합 2 더하기</button>')+'</div>':'')+'</div>'}
function rank(L,f){var c={},lab={},lc={};L.forEach(function(u){var seen={};[1,2].forEach(function(n){var o=u.c[n];if(!o)return;var k=f==='cb'?[key(o.ch),key(o.hd),key(o.bl)].join('|'):f==='len'?String(o.len||''):key(o[f]);if(!k||seen[k])return;seen[k]=1;c[k]=(c[k]||0)+1;
  var t=f==='cb'?o:f==='len'?o.len:canon(o[f]),tk=f==='cb'?[canon(o.ch),canon(o.hd),canon(o.bl)].join('|'):String(t);lc[k]=lc[k]||{};lc[k][tk]=(lc[k][tk]||0)+1;if(!lab[k]||lc[k][tk]>lc[k][lab[k].k])lab[k]={k:tk,t:t}})});
  return Object.keys(c).sort(function(a,b){return c[b]-c[a]||String(lab[a].k).localeCompare(String(lab[b].k))}).map(function(k){return {t:lab[k].t,c:c[k]}})}
function bars(title,tag,R,n){if(!R.length)return '';var mx=R[0].c;return '<div class="sqrk"><h3>'+title+' <i>'+tag+'</i></h3>'+R.slice(0,5).map(function(r,i){return '<div class="sqr'+(i===0?' r1':'')+'"><span class="bar" style="width:'+Math.max(8,Math.round(r.c*100/Math.max(n,1)))+'%"></span><em>'+(i+1)+'</em><b>'+e(r.t)+'</b><small>'+r.c+'명</small></div>'}).join('')+'</div>'}
function rankView(d){if(!d.n)return '<div class="sqcd sqempty"><b>아직 올라온 조합이 없어요</b>첫 번째로 대표님 조합을 알려 주세요.</div>';
  var cb=rank(d.L,'cb'),top=cb[0],same=top&&top.c>=2,ln=rank(d.L,'len').filter(function(r){return r.t});
  return (same?'<div class="sqtop"><small>지금 1위 조합 · '+top.c+'명이 같은 조합</small><b>🏆 대표님들이 제일 많이 쓰는 조합</b>'+part({ch:top.t.ch,hd:top.t.hd,bl:top.t.bl})+'</div>':
    '<div class="sqtop"><small>지금까지 '+d.n+'명 · 조합 '+d.k+'개</small><b>🏆 부위별로 제일 많이 나온 것</b>'+part({ch:(rank(d.L,'ch')[0]||{}).t||'-',hd:(rank(d.L,'hd')[0]||{}).t||'-',bl:(rank(d.L,'bl')[0]||{}).t||'-'})+'<p>똑같은 조합이 2명 이상 모이면 여기에 1위 조합으로 떠요.</p></div>')+
    '<div class="sqcd" style="margin-top:12px">'+bars('채널','TOP 5',rank(d.L,'ch'),d.n)+bars('핸들','TOP 5',rank(d.L,'hd'),d.n)+bars('날','TOP 5',rank(d.L,'bl'),d.n)+
    (ln.length?'<div class="sqrk"><h3>자주 쓰는 길이</h3><div class="sqlen">'+ln.slice(0,6).map(function(r){return '<span>'+r.t+'cm<b>'+r.c+'명</b></span>'}).join('')+'</div></div>':'')+
    '<p class="sqnote" style="margin:12px 0 0">한 대표님이 조합 2개에 같은 걸 적어도 1명으로 세요. 이름이 조금 달라도(에토레·에또르, 웅거 닌자 채널·웅거 닌자) 같은 걸로 묶어요.</p></div>'}
function allView(d){if(!d.n)return '<div class="sqcd sqempty"><b>아직 올라온 조합이 없어요</b>첫 번째로 대표님 조합을 알려 주세요.</div>';var adm=X.isAdmin();
  return d.L.slice().sort(function(a,b){return String(b.at).localeCompare(String(a.at))}).map(function(u){var nm=X.nick(u.uid);
    return '<div class="sqcd"><div class="sqmem">'+X.av(nm,'sm')+'<b>'+e(nm)+'</b><small>'+(u.at?e(X.ago(u.at)):'')+'</small>'+(adm&&u.uid!==X.C.uid?'<button class="adm" data-sqdel="'+e(u.uid)+'">지우기</button>':'')+'</div>'+[1,2].filter(function(n){return u.c[n]}).map(function(n){return cbRow(n,u.c[n])}).join('')+'</div>'}).join('')}
function render(){css();var C=X.C,vF=X.vForm,d=data(),me=d.me,on=X.on();
  var h='<div class="sqw"><a class="back" href="#/">‹ 처음으로</a>'+X.hero(1);
  if(!C.ready){vF.innerHTML=h+'<div class="sqcd sqempty" style="margin-top:14px"><b>입장한 회원만 참여할 수 있어요</b>입장 코드를 넣으면 조합을 적고 대표님들 순위를 볼 수 있어요.</div></div>';return}
  var showForm=on&&(!me||!me.c[1]||ST.edit);
  h+='<div class="sqsec"><h2>'+(showForm?(me?'내 조합 고치기':'내 조합 적기'):'내 조합')+'</h2><small>'+(on?'한 사람 2개까지':'마감됐어요')+'</small></div>';
  if(showForm)h+='<p class="sqnote" style="margin:-4px 2px 12px">아래 칸을 눌러 고르거나 직접 적어 주세요. 🔥 표시는 다른 대표님들이 많이 적은 거예요.</p><form id="sqFm" novalidate>'+comboForm(1,me&&me.c[1])+comboForm(2,me&&me.c[2])+'<button class="sqsub" type="submit">'+(me?'고친 조합 올리기':'내 조합 올리기')+'</button>'+(me?'<button type="button" class="sqshare" data-sqcancel>그대로 두기</button>':'')+
    '<p class="sqnote">🎁 조합을 올리면 광장에서 손에 드는 <b>웅거 닌자 스퀴지</b>를 바로 받아요. 조합 1은 꼭, 조합 2는 있으면 적어 주세요. 12월 30일(수) 밤 12시까지 언제든 고칠 수 있어요.</p></form>';
  else if(me&&me.c[1])h+=mineBox(me);
  else h+='<div class="sqcd sqempty"><b>이벤트가 끝났어요</b>대표님들이 올린 조합은 아래에서 볼 수 있어요.</div>';
  h+='<div class="sqsec" id="sqRes"><h2>대표님들 추천</h2><small>참여 '+d.n+'명 · 조합 '+d.k+'개</small></div>'+
    '<div class="sqtab"><button data-sqtab="rank" class="'+(ST.tab==='rank'?'on':'')+'">🏆 순위</button><button data-sqtab="all" class="'+(ST.tab==='all'?'on':'')+'">📋 전체 조합 '+d.n+'</button></div>'+
    (ST.tab==='rank'?rankView(d):allView(d))+
    '<button class="sqshare" data-sqshare>💬 단톡방에 이벤트 링크 공유하기</button></div>';
  vF.innerHTML=h;var f=document.getElementById('sqFm');if(f){pvDraw(f,1);pvDraw(f,2)}}
function save(f){var C=X.C,E=f.elements,rows=[],bad=0;if(!X.on()){X.toast('이벤트가 마감됐어요');return}
  [].forEach.call(f.querySelectorAll('input.bad'),function(i){i.classList.remove('bad')});
  [1,2].forEach(function(n){var g=function(k){return (E[k+n].value||'').replace(/\s+/g,' ').trim()},o={n:n,ch:g('ch').slice(0,40),hd:g('hd').slice(0,40),bl:g('bl').slice(0,40)},len=+E['len'+n].value||0,cm=g('cm').slice(0,60);
    if(!o.ch&&!o.hd&&!o.bl&&!cm){if(n===1){bad=bad||1;['ch','hd','bl'].forEach(function(k){E[k+n].classList.add('bad')})}return}
    ['ch','hd','bl'].forEach(function(k){if(!o[k]){E[k+n].classList.add('bad');bad=bad||n}});if(len)o.len=len;if(cm)o.cm=cm;rows.push(o)});
  if(bad){X.toast('조합 '+bad+'의 채널 · 핸들 · 날을 모두 적어 주세요');var b=f.querySelector('input.bad');if(b){b.scrollIntoView({block:'center',behavior:'smooth'});setTimeout(function(){b.focus()},300)}return}
  var me=data().me,old=me?me.ids.slice():[];X.busy(f,true);
  X.askNick().then(function(ok){if(!ok)return;
    return C.sb.from('answers').insert(rows.map(function(o){return {target:X.T,body:'[sqg]'+JSON.stringify(o)}})).then(function(r){if(r.error)throw r.error;return old.length?C.sb.from('answers').delete().in('id',old).then(function(){},function(){}):null})
    .then(function(){return X.cLoad()}).then(function(){ST.edit=0;ST.tab='rank';X.toast(old.length?'조합을 고쳤어요':'올렸어요! 대표님들 순위를 확인해 보세요');if(location.hash==='#/sqg'){render();var r=document.getElementById('sqRes');if(r)setTimeout(function(){r.scrollIntoView({behavior:'smooth'})},120)}X.after(!old.length)})})
  .catch(function(){X.toast('올리지 못했어요. 다시 해 주세요.')}).finally(function(){X.busy(f,false)})}
function del(uid){var u=data().L.filter(function(x){return x.uid===uid})[0];if(!u||!confirm(X.nick(uid)+' 대표님 조합을 지울까요?'))return;
  X.C.sb.from('answers').delete().in('id',u.ids).then(function(r){if(r.error)throw r.error;return X.cLoad()}).then(function(){X.toast('지웠어요');render();X.after()}).catch(function(){X.toast('지우지 못했어요')})}
var bound=0;function bind(){if(bound)return;bound=1;
  document.addEventListener('click',function(ev){if(location.hash!=='#/sqg')return;var b;
    if((b=ev.target.closest('[data-sqv]'))){var w=b.parentNode,nm=w.getAttribute('data-sqfor'),f=document.getElementById('sqFm');if(!f||!nm)return;var inp=f.elements[nm];inp.value=b.getAttribute('data-sqv');inp.classList.remove('bad');[].forEach.call(w.children,function(c){c.classList.toggle('on',c===b)});pvDraw(f,+nm.slice(-1));return}
    if((b=ev.target.closest('[data-len]'))){var w2=b.parentNode,n=w2.getAttribute('data-sqlen'),f2=document.getElementById('sqFm');if(!f2)return;var on=!b.classList.contains('on');[].forEach.call(w2.children,function(c){c.classList.remove('on')});if(on)b.classList.add('on');f2.elements['len'+n].value=on?b.getAttribute('data-len'):'';pvDraw(f2,+n);return}
    if((b=ev.target.closest('[data-sqtab]'))){ST.tab=b.getAttribute('data-sqtab');render();var r=document.getElementById('sqRes');if(r)r.scrollIntoView();return}
    if(ev.target.closest('[data-sqedit]')){ST.edit=1;render();window.scrollTo(0,0);return}
    if(ev.target.closest('[data-sqcancel]')){ST.edit=0;render();return}
    if((b=ev.target.closest('[data-sqdel]'))){del(b.getAttribute('data-sqdel'));return}
    if(ev.target.closest('[data-sqshare]')){X.share('스퀴지 조합 2개 알려 주세요 · 청소업 드림빌더',X.base+'#/sqg');return}});
  document.addEventListener('input',function(ev){var t=ev.target;if(location.hash!=='#/sqg'||!t.form||t.form.id!=='sqFm')return;var m=/^(ch|hd|bl|cm)([12])$/.exec(t.name||'');if(!m)return;t.classList.remove('bad');if(m[1]!=='cm'){var w=document.querySelector('[data-sqfor="'+t.name+'"]');if(w)[].forEach.call(w.children,function(c){c.classList.toggle('on',!!t.value.trim()&&key(t.value)===key(c.getAttribute('data-sqv')))})}pvDraw(t.form,+m[2])});
  document.addEventListener('submit',function(ev){if(ev.target.id!=='sqFm')return;ev.preventDefault();save(ev.target)})}
window.DBS={render:function(ctx){X=ctx;bind();render()},key:key,canon:canon};
})();

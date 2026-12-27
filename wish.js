/* 청소업 드림빌더 · 소원의 물가
   대표님들이 적은 소원이 종이배로 물 위를 떠다녀요. 배를 누르면 소원이 펼쳐지고, 응원할 수 있어요. */
window.WishPond=function(o){
  var esc=o.esc,toast=o.toast,sb=o.sb,LS='db-wish-local',W={list:[],remote:false,raf:0,boats:[],t0:0};
  var DEMO=[{id:'d1',body:'내년엔 정기 거래처 30곳 채우기',nick:'체험 대표님 A',cheers:7},{id:'d2',body:'직원 한 명 더 뽑아서 주말엔 쉬기',nick:'체험 대표님 B',cheers:3},{id:'d3',body:'다치지 않고 한 해 마무리',nick:null,cheers:12},{id:'d4',body:'병원 청소 계약 따내기',nick:'체험 대표님 C',cheers:1},{id:'d5',body:'가족이랑 여행 한 번 가기',nick:null,cheers:5}];
  var root=document.createElement('div');root.className='wp';root.innerHTML=
    '<div class="wpsky"><i class="wpm"></i></div><div class="wpwater"><i class="wv w1"></i><i class="wv w2"></i><i class="wv w3"></i></div><div class="wpboats" id="wpB"></div>'+
    '<div class="wptop"><button class="wpx" id="wpX">‹ 광장으로</button><b>⛵ 소원의 물가</b><span id="wpN"></span></div>'+
    '<p class="wphint" id="wpH">종이배를 누르면 소원이 펼쳐져요</p><button class="wpadd" id="wpAdd">✍️ 내 소원 띄우기</button>';
  document.body.appendChild(root);
  var $=function(i){return root.querySelector('#'+i)};
  function local(){try{return JSON.parse(localStorage.getItem(LS)||'[]')}catch(e){return []}}
  function load(){if(!sb)return Promise.resolve(fallback());return sb.rpc('wish_list').then(function(r){if(r.error)throw r.error;W.remote=true;W.list=r.data||[]}).catch(fallback)}
  function fallback(){W.remote=false;W.list=local().concat(DEMO.map(function(d){return Object.assign({demo:1,created_at:new Date().toISOString()},d)}))}
  function lvl(n){return n>=10?3:n>=3?2:1}
  function boatSVG(b){var l=lvl(b.cheers||0),c=l===3?'#FFD54A':'#FFFFFF',e=l===3?'#E0A100':'#C9D6E6';
    return '<svg viewBox="0 0 60 44" width="'+(l===3?78:l===2?66:58)+'"><path d="M4 26 L56 26 L46 38 L14 38 Z" fill="'+c+'" stroke="'+e+'" stroke-width="1.5"/><path d="M30 4 L30 26 L12 26 Z" fill="'+c+'" stroke="'+e+'" stroke-width="1.5"/><path d="M30 8 L30 26 L46 26 Z" fill="'+(l===3?'#FFE58A':'#F3F7FC')+'" stroke="'+e+'" stroke-width="1.5"/>'+
      (l>=2?'<circle cx="30" cy="3" r="'+(l===3?4:3)+'" fill="#FFB84D"/>':'')+'</svg>'}
  function lay(){var box=$('wpB'),wd=root.clientWidth||360,ht=root.clientHeight||640;box.innerHTML='';W.boats=[];
    var L=W.list.slice(0,40);L.forEach(function(b,i){var el=document.createElement('button');el.className='wpboat l'+lvl(b.cheers||0)+(b.mine?' mine':'');el.innerHTML=boatSVG(b)+'<span>'+esc(String(b.body).slice(0,10))+(String(b.body).length>10?'…':'')+'</span>';el.setAttribute('data-wid',b.id);box.appendChild(el);
      var lane=(i*0.618)%1;W.boats.push({el:el,y:ht*(.36+lane*.5),x:Math.random()*wd,v:(8+Math.random()*10)*(i%2?1:-1)*(lvl(b.cheers)===3?.6:1),ph:Math.random()*6})});
    $('wpN').textContent=W.list.length?'소원 '+W.list.length+'개':'';$('wpH').textContent=W.list.length?(W.remote?'종이배를 누르면 소원이 펼쳐져요':'서버 준비 전이라 체험 소원과 내 소원만 보여요'):'아직 떠 있는 배가 없어요. 첫 소원을 띄워 보세요'}
  function tick(t){var dt=Math.min(.05,(t-(W.t0||t))/1000);W.t0=t;var wd=root.clientWidth||360;
    W.boats.forEach(function(b){b.x+=b.v*dt;if(b.x>wd+40)b.x=-80;if(b.x<-90)b.x=wd+30;b.ph+=dt*1.6;b.el.style.transform='translate('+b.x.toFixed(1)+'px,'+(b.y+Math.sin(b.ph)*4).toFixed(1)+'px) rotate('+(Math.sin(b.ph*.8)*4).toFixed(1)+'deg)'});
    W.raf=requestAnimationFrame(tick)}
  function find(id){return W.list.filter(function(x){return String(x.id)===String(id)})[0]}
  function open(id){var b=find(id);if(!b)return;var d=new Date(b.created_at||Date.now());
    o.sheet('<div class="wpcard"><div class="wpcs">'+boatSVG(b)+'</div><p class="wpbody">'+esc(b.body)+'</p><p class="wsub" style="text-align:center">'+(b.nick?esc(b.nick)+' 대표님':'이름 없이 띄운 소원')+' · '+(d.getMonth()+1)+'월 '+d.getDate()+'일</p>'+
      '<button class="btn '+(b.cheered?'s':'p')+'" style="width:100%" id="wpCheer" data-w="'+esc(b.id)+'">'+(b.cheered?'🙌 응원했어요 ':'🙌 응원해요 ')+(b.cheers||0)+'</button>'+
      '<p class="wsub" style="text-align:center;margin-top:6px">응원이 3개 넘으면 배에 등불이 켜지고, 10개 넘으면 금빛 배가 돼요.</p>'+
      (b.mine||o.admin&&!b.demo?'<button class="btn s'+(b.mine?'':' adm')+'" style="width:100%;margin-top:6px" id="wpDel" data-w="'+esc(b.id)+'">'+(b.mine?'내 소원 거두기':'관리자: 이 소원 지우기')+'</button>':'')+'</div>')}
  function cheer(id){var b=find(id);if(!b)return;if(b.demo||!W.remote){b.cheered=!b.cheered;b.cheers=(b.cheers||0)+(b.cheered?1:-1);if(b.local)saveLocal();lay();open(id);return}
    sb.rpc('wish_cheer',{id_:+id}).then(function(r){if(r.error)throw r.error;b.cheered=!b.cheered;b.cheers=r.data;lay();open(id)}).catch(function(){toast('응원하지 못했어요')})}
  function saveLocal(){localStorage.setItem(LS,JSON.stringify(W.list.filter(function(x){return x.local})))}
  function add(){o.sheet('<h2 style="margin:0 0 6px">✍️ 내 소원 띄우기</h2><p class="wsub">한 줄 소원을 종이배에 적어 물에 띄워요. 회원 대표님들이 보고 응원할 수 있어요.</p><form class="form" id="wpF"><textarea name="t" maxlength="80" rows="2" required placeholder="예: 내년엔 정기 거래처 30곳 채우기"></textarea>'+
      '<label style="display:flex;gap:8px;align-items:center;font-weight:600"><input type="checkbox" name="anon"> 이름 없이 띄우기</label><button class="btn p" type="submit" style="margin-top:10px">⛵ 띄우기</button></form>')}
  function submit(f){var t=f.elements.t.value.trim(),an=f.elements.anon.checked;if(!t)return;
    var done=function(){o.closeSheet();toast('⛵ 소원을 띄웠어요');lay()};
    if(!W.remote){W.list.unshift({id:'l'+Date.now(),body:t.slice(0,80),nick:an?null:(o.myName||'나'),cheers:0,created_at:new Date().toISOString(),mine:true,local:1});saveLocal();done();return}
    sb.rpc('wish_add',{body_:t,anon_:an}).then(function(r){if(r.error)throw r.error;return load()}).then(done).catch(function(e){toast(/3개/.test((e&&e.message)||'')?'소원은 하루 3개까지 띄울 수 있어요':'띄우지 못했어요')})}
  function del(id){if(!confirm('이 소원을 물에서 거둘까요?'))return;var b=find(id);if(!b)return;
    if(!W.remote||b.local){W.list=W.list.filter(function(x){return x!==b});saveLocal();o.closeSheet();lay();return}
    sb.rpc('wish_del',{id_:+id}).then(function(r){if(r.error)throw r.error;return load()}).then(function(){o.closeSheet();toast('거뒀어요');lay()}).catch(function(){toast('거두지 못했어요')})}
  function onClick(e){var t=e.target;if(t.closest('#wpX')){close();return}if(t.closest('#wpAdd')){add();return}var b=t.closest('[data-wid]');if(b&&root.contains(b)){open(b.getAttribute('data-wid'));return}
    if(t.closest('#wpCheer')){cheer(t.closest('#wpCheer').getAttribute('data-w'));return}if(t.closest('#wpDel')){del(t.closest('#wpDel').getAttribute('data-w'));return}}
  function onSubmit(e){if(e.target&&e.target.id==='wpF'){e.preventDefault();submit(e.target)}}
  document.addEventListener('click',onClick);document.addEventListener('submit',onSubmit,true);
  function close(){cancelAnimationFrame(W.raf);document.removeEventListener('click',onClick);document.removeEventListener('submit',onSubmit,true);root.remove();if(o.onClose)o.onClose()}
  load().then(function(){lay();W.raf=requestAnimationFrame(tick)});
  return {close:close};
};

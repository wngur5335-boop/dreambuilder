/* 청소업 드림빌더 · 영맵 체험
   회원이 제안서를 넣은 곳을 본인만 기록해요. 근처 업체는 그때그때 지도 검색으로 찾아요(목록을 미리 받지 않음). */
window.YMap=function(o){
  var esc=o.esc,toast=o.toast,sb=o.sb,uid=o.uid,el=o.el,DAY=864e5,TRIAL=30;
  var S={pos:null,acc:0,last:null,places:[],mine:{},remote:false,local:false,start:null,tab:'list',open:{},watch:null,map:null,lay:null,meM:null,busy:0,err:'',q:0};
  var LS='db-ym-local',LT='db-ym-start';
  function key(b,n){return b+'|'+n}
  function dist(a,b){var R=6371e3,t=Math.PI/180,x=(b.lng-a.lng)*t*Math.cos((a.lat+b.lat)*t/2),y=(b.lat-a.lat)*t;return Math.sqrt(x*x+y*y)*R}
  function ago(t){var d=Math.floor((Date.now()-new Date(t).getTime())/DAY);return d<=0?'오늘':d+'일 전'}
  function md(t){var d=new Date(t);return (d.getMonth()+1)+'/'+d.getDate()}
  function stOf(r){if(!r||!r.done_at)return 'none';var d=(Date.now()-new Date(r.done_at).getTime())/DAY;var t=new Date(),dd=new Date(r.done_at);if(t.toDateString()===dd.toDateString())return 'today';return d<=182?'recent':'again'}
  var COL={none:'#1E7BE6',today:'#E53935',recent:'#14A37F',again:'#F08C2B'};
  function daysLeft(){if(o.admin)return 999;if(!S.start)return TRIAL;return Math.max(0,TRIAL-Math.floor((Date.now()-new Date(S.start).getTime())/DAY))}
  function locked(){return !o.admin&&S.start&&daysLeft()<=0}

  /* 저장: 서버 표가 있으면 서버(본인 것만), 없으면 이 폰에만 */
  function loadLocal(){S.local=true;try{(JSON.parse(localStorage.getItem(LS)||'[]')).forEach(function(r){S.mine[key(r.bkey,r.name)]=r})}catch(e){}S.start=localStorage.getItem(LT);if(!S.start){S.start=new Date().toISOString();localStorage.setItem(LT,S.start)}}
  function saveLocal(){try{localStorage.setItem(LS,JSON.stringify(Object.keys(S.mine).map(function(k){return S.mine[k]})))}catch(e){}}
  function init(){if(!sb)return Promise.resolve(loadLocal());
    return sb.from('ym_trial').select('started_at').eq('uid',uid).maybeSingle().then(function(r){if(r.error)throw r.error;
      if(r.data&&r.data.started_at)return r.data.started_at;return sb.from('ym_trial').insert({uid:uid}).then(function(r2){if(r2.error&&!/duplicate/i.test(r2.error.message||''))throw r2.error;return new Date().toISOString()})})
      .then(function(st){S.start=st;S.remote=true;return sb.from('ym_spots').select('*').eq('uid',uid).limit(3000)}).then(function(r){if(r.error)throw r.error;(r.data||[]).forEach(function(x){S.mine[key(x.bkey,x.name)]=x})})
      .catch(function(){S.remote=false;S.mine={};loadLocal()})}
  function put(row){var k=key(row.bkey,row.name),old=S.mine[k]||{};var r=Object.assign({},old,row);S.mine[k]=r;
    if(!S.remote){saveLocal();return Promise.resolve(r)}
    var body={bkey:r.bkey,bname:r.bname||null,lat:r.lat,lng:r.lng,name:r.name,room:r.room||null,done_at:r.done_at||null};
    var q=old.id?sb.from('ym_spots').update(body).eq('id',old.id).select().single():sb.from('ym_spots').insert(Object.assign({uid:uid},body)).select().single();
    return q.then(function(x){if(x.error)throw x.error;if(x.data)S.mine[k]=x.data;return S.mine[k]}).catch(function(e){S.mine[k]=old.name?old:undefined;if(!old.name)delete S.mine[k];toast(/3000/.test((e&&e.message)||'')?'기록은 3000곳까지예요':locked()?'체험 기간이 끝났어요':'저장하지 못했어요');throw e})}
  function del(k){var r=S.mine[k];if(!r)return Promise.resolve();delete S.mine[k];if(!S.remote){saveLocal();return Promise.resolve()}return sb.from('ym_spots').delete().eq('id',r.id).then(function(){})}

  /* 근처 업체 찾기: 카카오 키가 있으면 카카오, 없으면 오픈스트리트맵 */
  function search(p){if(S.busy)return;S.busy=1;S.err='';draw();
    var done=function(L){S.places=L;S.last=p;S.busy=0;draw()},fail=function(){S.busy=0;S.err='근처 업체를 불러오지 못했어요. 잠시 뒤 다시 찾아 주세요.';draw()};
    if(o.kakao&&window.kakao&&kakao.maps&&kakao.maps.services){var ps=new kakao.maps.services.Places(),codes=['HP8','PM9','AC5','BK9','PS3','SC4'],all=[],n=0;
      codes.forEach(function(c){ps.categorySearch(c,function(d,st){if(st===kakao.maps.services.Status.OK)d.forEach(function(x){all.push({name:x.place_name,lat:+x.y,lng:+x.x,bkey:(x.road_address_name||x.address_name||'').slice(0,120),bname:x.road_address_name||x.address_name,kind:(x.category_name||'').split(' > ').pop()})});if(++n===codes.length)done(dedupe(all))},{location:new kakao.maps.LatLng(p.lat,p.lng),radius:350,sort:kakao.maps.services.SortBy.DISTANCE})});return}
    var r=350,qq='[out:json][timeout:12];(nwr(around:'+r+','+p.lat+','+p.lng+')[name][~"^(amenity|office|healthcare|shop|craft)$"~"."];);out center 250;';
    fetch('https://overpass-api.de/api/interpreter',{method:'POST',body:'data='+encodeURIComponent(qq)}).then(function(x){if(!x.ok)throw 1;return x.json()}).then(function(d){
      var L=(d.elements||[]).map(function(e){var t=e.tags||{},la=e.lat||(e.center&&e.center.lat),lo=e.lon||(e.center&&e.center.lon);if(!la)return null;
        var am=t.amenity||'',sh=t.shop||'';if(/^(bench|parking|toilets|vending_machine|waste_basket|bicycle_parking|fuel|atm|telephone|recycling|post_box|shelter|drinking_water|fountain)$/.test(am))return null;
        var ad=t['addr:full']||((t['addr:street']||'')+(t['addr:housenumber']?' '+t['addr:housenumber']:'')).trim();
        var bk=ad||('위치 '+la.toFixed(4)+','+lo.toFixed(4));
        return {name:t.name,lat:la,lng:lo,bkey:bk.slice(0,120),bname:t['building:name']||ad||'',kind:t.healthcare||am||t.office||sh||t.craft||''}}).filter(Boolean);
      done(dedupe(L))}).catch(fail)}
  var KO={dentist:'치과',clinic:'의원',doctors:'의원',hospital:'병원',pharmacy:'약국',prep_school:'학원',language_school:'어학원',music_school:'음악학원',driving_school:'운전학원',school:'학교',kindergarten:'유치원',childcare:'어린이집',bank:'은행',accountant:'회계·세무',lawyer:'법률',estate_agent:'부동산',company:'회사',government:'관공서',insurance:'보험',cafe:'카페',restaurant:'음식점',fast_food:'음식점',hairdresser:'미용실',beauty:'뷰티',fitness_centre:'헬스장',gym:'헬스장',library:'도서관',place_of_worship:'종교시설',community_centre:'주민시설',post_office:'우체국',police:'경찰',townhall:'관공서',veterinary:'동물병원',physiotherapist:'물리치료',optician:'안경',convenience:'편의점',supermarket:'마트',it:'IT',architect:'건축',travel_agent:'여행사',educational_institution:'교육',ngo:'단체',association:'협회'};
  function dedupe(L){L.forEach(function(x){if(x.kind&&/^[a-z_]+$/.test(x.kind))x.kind=KO[x.kind]||''});var seen={};return L.filter(function(x){var k=key(x.bkey,x.name);if(seen[k])return false;seen[k]=1;return true})}

  /* 건물 단위로 묶기: 검색 결과 + 내 기록 */
  function buildings(){var B={},add=function(x,mine){var b=B[x.bkey]||(B[x.bkey]={bkey:x.bkey,bname:x.bname||'',lat:x.lat,lng:x.lng,rows:{}});if(!b.bname&&x.bname)b.bname=x.bname;var k=key(x.bkey,x.name);b.rows[k]=Object.assign({name:x.name,bkey:x.bkey,lat:x.lat,lng:x.lng,kind:x.kind||''},b.rows[k]||{},mine||{})};
    S.places.forEach(function(x){add(x,S.mine[key(x.bkey,x.name)])});
    Object.keys(S.mine).forEach(function(k){var r=S.mine[k];if(!r)return;var near=!S.pos||dist(S.pos,r)<600;if(near||S.tab==='map')add(r,r)});
    var L=Object.keys(B).map(function(k){var b=B[k];b.list=Object.keys(b.rows).map(function(r){return b.rows[r]}).sort(function(a,c){var x=(a.room||'~')+a.name,y=(c.room||'~')+c.name;return x.localeCompare(y,'ko',{numeric:true})});
      b.d=S.pos?dist(S.pos,b):0;b.done=b.list.filter(function(r){var s=stOf(r);return s==='today'||s==='recent'}).length;b.st=b.list.some(function(r){return stOf(r)==='today'})?'today':b.done===b.list.length&&b.done?'recent':b.list.some(function(r){return stOf(r)==='again'})?'again':'none';return b});
    return L.sort(function(a,c){return a.d-c.d})}

  /* 화면 */
  el.innerHTML='<div class="ym"><div class="ymh"><b>🗺️ 영맵 체험</b><span id="ymD"></span><button class="ymon" id="ymOn">위치 켜기</button></div><div class="ymnote" id="ymNote"></div>'+
    '<div class="seg ymt"><a href="#" data-ymt="list" class="on">넣기</a><a href="#" data-ymt="map">지도</a></div><div id="ymBody"></div><div id="ymMap" class="ymmap" hidden></div></div>';
  var $=function(i){return el.querySelector('#'+i)};
  function head(){var d=daysLeft();$('ymD').innerHTML=o.admin?'<em class="tb" style="background:#14243B">관리자</em>':locked()?'<em class="tb" style="background:#C0392B">체험 끝</em>':'<em class="tb" style="background:#14A37F">체험 '+d+'일 남음</em>';
    $('ymNote').innerHTML=(S.local?'서버 준비 전이라 기록이 이 폰에만 저장돼요. ':'')+(locked()?'30일 체험 기간이 끝났어요. 지금까지 기록은 볼 수 있어요.':'기록은 대표님 본인만 봐요.');$('ymOn').textContent=S.watch!=null?'위치 끄기':'위치 켜기';$('ymOn').classList.toggle('on',S.watch!=null)}
  function rowHTML(r){var s=stOf(r),k=key(r.bkey,r.name),dn=s==='today'||s==='recent';
    return '<div class="ymr'+(dn?' dn':'')+'"><button class="ymck'+(dn?' on':'')+'" data-ymck="'+esc(k)+'" aria-label="넣음 표시">'+(dn?'✓':'')+'</button>'+
      '<button class="ymrm" data-ymrm="'+esc(k)+'">'+(r.room?esc(r.room)+'호':'호수')+'</button><span class="ymnm">'+esc(r.name)+(r.kind?'<small>'+esc(r.kind)+'</small>':'')+'</span>'+
      '<span class="ymdt">'+(dn?md(r.done_at)+' 넣음':s==='again'?'지난번 '+md(r.done_at):'')+'</span></div>'}
  function draw(){head();if(S.tab==='map'){$('ymBody').innerHTML=legend();drawMap();return}$('ymMap').hidden=true;
    var B=buildings(),h='';
    if(!S.pos&&!B.length)h='<div class="empty"><b>건물 앞에서 \'위치 켜기\'를 눌러 주세요</b>걸어 다니면 근처 병원·학원·사무실이 건물별로 모여요. 넣은 곳은 체크해 두면 회색으로 남고, 6개월 뒤 다시 보여요.</div>';
    if(S.busy)h+='<p class="cnt">근처 업체 찾는 중…</p>';if(S.err)h+='<p class="cnt" style="color:#C0392B">'+esc(S.err)+'</p>';
    if(S.pos&&!S.busy&&!B.length)h+='<div class="empty"><b>근처에서 찾은 곳이 없어요</b>지도에 없는 곳은 아래 버튼으로 직접 등록해요.</div>';
    h+=B.slice(0,40).map(function(b){var op=S.open[b.bkey]!==false;return '<div class="ymb"><button class="ymbh" data-ymb="'+esc(b.bkey)+'"><i style="background:'+COL[b.st]+'"></i><span><b>'+esc(b.bname||b.list[0].name)+'</b><small>'+(S.pos?Math.round(b.d)+'m · ':'')+b.done+'/'+b.list.length+' 넣음</small></span><em>'+(op?'▾':'▸')+'</em></button>'+
      (op?b.list.map(rowHTML).join('')+'<button class="ymadd" data-ymadd="'+esc(b.bkey)+'">+ 이 건물에 업체 추가</button>':'')+'</div>'}).join('');
    h+='<button class="btn p" style="width:100%;margin-top:10px" id="ymNew">+ 지도에 없는 곳 직접 등록</button>'+(S.pos?'<button class="btn s" style="width:100%;margin-top:6px" id="ymRe">이 자리에서 다시 찾기</button>':'');
    $('ymBody').innerHTML=h}
  function legend(){return '<p class="ymlg"><i style="background:#1E7BE6"></i>안 넣음 <i style="background:#E53935"></i>오늘 <i style="background:#14A37F"></i>6개월 안 <i style="background:#F08C2B"></i>다시 넣을 때</p>'}
  function drawMap(){var m=$('ymMap');m.hidden=false;var go=function(){if(!S.map){S.map=L.map(m,{zoomControl:false,attributionControl:true}).setView(S.pos?[S.pos.lat,S.pos.lng]:[37.62,126.72],17);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(S.map);S.lay=L.layerGroup().addTo(S.map)}
      setTimeout(function(){S.map.invalidateSize()},60);S.lay.clearLayers();buildings().forEach(function(b){L.circleMarker([b.lat,b.lng],{radius:9,color:'#fff',weight:2,fillColor:COL[b.st],fillOpacity:.95}).bindPopup('<b>'+esc(b.bname||b.list[0].name)+'</b><br>'+b.done+'/'+b.list.length+' 넣음').addTo(S.lay)});
      if(S.pos){if(!S.meM)S.meM=L.circleMarker([S.pos.lat,S.pos.lng],{radius:7,color:'#fff',weight:3,fillColor:'#7A5AF0',fillOpacity:1}).addTo(S.map);else S.meM.setLatLng([S.pos.lat,S.pos.lng])}};
    if(window.L)go();else{var c=document.createElement('link');c.rel='stylesheet';c.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';document.head.appendChild(c);var s=document.createElement('script');s.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';s.onload=go;s.onerror=function(){m.innerHTML='<div class="empty"><b>지도를 불러오지 못했어요</b></div>'};document.head.appendChild(s)}}

  function onPos(p){S.pos={lat:p.coords.latitude,lng:p.coords.longitude};S.acc=p.coords.accuracy;if(!S.last||dist(S.last,S.pos)>120)search(S.pos);else draw();if(S.map&&S.meM)S.meM.setLatLng([S.pos.lat,S.pos.lng])}
  function gpsOn(){if(!navigator.geolocation){toast('이 폰에서는 위치를 쓸 수 없어요');return}if(S.watch!=null){navigator.geolocation.clearWatch(S.watch);S.watch=null;head();return}
    S.watch=navigator.geolocation.watchPosition(onPos,function(e){toast(e.code===1?'위치 권한을 허용해 주세요':'위치를 잡지 못했어요');if(S.watch!=null)navigator.geolocation.clearWatch(S.watch);S.watch=null;head()},{enableHighAccuracy:true,maximumAge:5000,timeout:20000});head()}
  function guard(){if(locked()){toast('30일 체험 기간이 끝났어요');return false}return true}
  function rowOf(k){var B=buildings();for(var i=0;i<B.length;i++)for(var j=0;j<B[i].list.length;j++)if(key(B[i].list[j].bkey,B[i].list[j].name)===k)return {r:B[i].list[j],b:B[i]};return null}
  el.addEventListener('click',function(e){var b=e.target.closest('button,a');if(!b||!el.contains(b))return;
    if(b.id==='ymOn'){gpsOn();return}
    if(b.hasAttribute('data-ymt')){e.preventDefault();S.tab=b.getAttribute('data-ymt');[].forEach.call(el.querySelectorAll('[data-ymt]'),function(a){a.classList.toggle('on',a===b)});draw();return}
    if(b.hasAttribute('data-ymb')){var bk=b.getAttribute('data-ymb');S.open[bk]=S.open[bk]===false;draw();return}
    if(b.hasAttribute('data-ymck')){if(!guard())return;var f=rowOf(b.getAttribute('data-ymck'));if(!f)return;var on=stOf(f.r)==='today'||stOf(f.r)==='recent';
      put({bkey:f.r.bkey,bname:f.b.bname,lat:f.r.lat,lng:f.r.lng,name:f.r.name,room:f.r.room||null,done_at:on?null:new Date().toISOString()}).then(draw,draw);draw();return}
    if(b.hasAttribute('data-ymrm')){if(!guard())return;var f2=rowOf(b.getAttribute('data-ymrm'));if(!f2)return;var v=prompt(f2.r.name+' 호수 (예: 302, 지하1층 · 비우면 지움)',f2.r.room||'');if(v===null)return;v=v.trim().replace(/호$/,'').slice(0,20);
      put({bkey:f2.r.bkey,bname:f2.b.bname,lat:f2.r.lat,lng:f2.r.lng,name:f2.r.name,room:v||null}).then(draw,draw);return}
    if(b.hasAttribute('data-ymadd')){if(!guard())return;var bk2=b.getAttribute('data-ymadd'),B2=buildings().filter(function(x){return x.bkey===bk2})[0];if(!B2)return;var nm=prompt('업체 이름 (간판에 적힌 그대로)','');if(!nm||!nm.trim())return;var rm=prompt('호수 (모르면 비워 두세요)','')||'';
      put({bkey:B2.bkey,bname:B2.bname,lat:B2.lat,lng:B2.lng,name:nm.trim().slice(0,60),room:rm.trim().replace(/호$/,'').slice(0,20)||null}).then(draw,draw);return}
    if(b.id==='ymNew'){if(!guard())return;if(!S.pos){toast('먼저 위치를 켜 주세요');gpsOn();return}var bn=prompt('건물 이름이나 주소 (예: 김포한강4로 125, 메디컬타워)','');if(!bn||!bn.trim())return;var nm2=prompt('업체 이름','');if(!nm2||!nm2.trim())return;var rm2=prompt('호수 (모르면 비워 두세요)','')||'';
      put({bkey:bn.trim().slice(0,120),bname:bn.trim().slice(0,80),lat:S.pos.lat,lng:S.pos.lng,name:nm2.trim().slice(0,60),room:rm2.trim().replace(/호$/,'').slice(0,20)||null}).then(draw,draw);return}
    if(b.id==='ymRe'){S.last=null;search(S.pos);return}});
  head();$('ymBody').innerHTML='<p class="cnt">불러오는 중…</p>';
  var kk=o.kakao?new Promise(function(ok){if(window.kakao&&kakao.maps){ok();return}var s=document.createElement('script');s.src='https://dapi.kakao.com/v2/maps/sdk.js?autoload=false&libraries=services&appkey='+encodeURIComponent(o.kakao);s.onload=function(){kakao.maps.load(ok)};s.onerror=function(){o.kakao='';ok()};document.head.appendChild(s)}):Promise.resolve();
  Promise.all([init(),kk]).then(draw);
  return {destroy:function(){if(S.watch!=null)navigator.geolocation.clearWatch(S.watch);S.watch=null;if(S.map){S.map.remove();S.map=null}}};
};

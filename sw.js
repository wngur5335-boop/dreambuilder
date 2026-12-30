/* 화면 파일은 저장해 두고, 노하우(data.js)와 첫 화면은 항상 새로 받아요(인터넷 없을 때만 저장본) */
var C='dreambuilder-v205';
var SHELL=['./','index.html','data.enc.js','hero.jpg','icon-192.png','manifest.webmanifest'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C&&k!=='db-share'}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var r=e.request;
  /* 카톡 등에서 '공유 → 드림빌더'로 보낸 사진·글을 받아 저장해 두고 #/share 화면으로 열어요 */
  if(r.method==='POST'&&/\/share-in\/?$/.test(new URL(r.url).pathname)){e.respondWith(r.formData().then(function(fd){return caches.delete('db-share').then(function(){return caches.open('db-share')}).then(function(c){
    var fs=fd.getAll('ph').filter(function(f){return f&&f.size}).slice(0,3),sc=self.registration.scope,meta={title:String(fd.get('title')||''),text:String(fd.get('text')||''),url:String(fd.get('url')||''),n:fs.length,at:Date.now()};
    return Promise.all(fs.map(function(f,i){return c.put(new URL('share-in/f'+i,sc).href,new Response(f,{headers:{'Content-Type':f.type||'image/jpeg'}}))})).then(function(){return c.put(new URL('share-in/meta',sc).href,new Response(JSON.stringify(meta),{headers:{'Content-Type':'application/json'}}))})})}).then(function(){return Response.redirect(new URL('./#/share',self.registration.scope).href,303)},function(){return Response.redirect(new URL('./#/share',self.registration.scope).href,303)}));return}if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  var u=new URL(r.url);var fresh=r.mode==='navigate'||/\/(index\.html|data\.enc\.js|config\.js|shop\.js)?$/.test(u.pathname)||u.pathname.endsWith('data.enc.js')||u.pathname.endsWith('config.js')||u.pathname.endsWith('shop.js')||u.pathname.endsWith('version.txt');
  if(fresh){e.respondWith(fetch(u.href,{cache:'no-cache',credentials:'same-origin'}).then(function(res){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)});return res}).catch(function(){return caches.match(r).then(function(m){return m||caches.match('index.html')})}));return}
  e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(res){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)});return res})}));
});

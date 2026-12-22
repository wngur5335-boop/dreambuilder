/* 화면 파일은 저장해 두고, 노하우(data.js)와 첫 화면은 항상 새로 받아요(인터넷 없을 때만 저장본) */
var C='dreambuilder-v106';
var SHELL=['./','index.html','data.enc.js','hero.jpg','icon-192.png','manifest.webmanifest'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  var u=new URL(r.url);var fresh=r.mode==='navigate'||/\/(index\.html|data\.enc\.js|config\.js|shop\.js)?$/.test(u.pathname)||u.pathname.endsWith('data.enc.js')||u.pathname.endsWith('config.js')||u.pathname.endsWith('shop.js')||u.pathname.endsWith('version.txt');
  if(fresh){e.respondWith(fetch(u.href,{cache:'no-cache',credentials:'same-origin'}).then(function(res){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)});return res}).catch(function(){return caches.match(r).then(function(m){return m||caches.match('index.html')})}));return}
  e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(res){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)});return res})}));
});

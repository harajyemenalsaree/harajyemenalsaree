var CACHE="haraj-yemen-v2";
self.addEventListener("install",function(e){self.skipWaiting();
e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(["/","/assets/icon-192.png","/assets/icon-512.png"])}).catch(function(){}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(keys){
return Promise.all(keys.map(function(k){return k===CACHE?null:caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
if(e.request.method!=="GET")return;
var url=new URL(e.request.url);
if(url.origin!==location.origin)return;
e.respondWith(caches.open(CACHE).then(function(cache){
return cache.match(e.request).then(function(hit){
var net=fetch(e.request).then(function(r){
if(r&&r.ok)cache.put(e.request,r.clone());return r}).catch(function(){return hit});
return hit||net})}))});

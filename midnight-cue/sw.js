'use strict';
const CACHE='fmim-midnight-cue-guest-v2';
const SHELL=['./','./index.html','./manifest.webmanifest','../newyear/fmim-logo.webp','./assets/fmim-theme-2027.webp','../newyear/greeting.html'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('fmim-midnight-cue-')&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;const url=new URL(req.url);
 if(url.origin!==self.location.origin||url.pathname.includes('/functions/v1/'))return;
 if(req.mode==='navigate'){event.respondWith((async()=>{try{const res=await fetch(req,{cache:'no-store'});const cache=await caches.open(CACHE);cache.put('./index.html',res.clone()).catch(()=>{});return res;}catch{return (await caches.match(req))||(await caches.match('./index.html'))||Response.error();}})());return;}
 event.respondWith((async()=>{const hit=await caches.match(req);if(hit)return hit;try{const res=await fetch(req);if(res.ok){const cache=await caches.open(CACHE);cache.put(req,res.clone()).catch(()=>{});}return res;}catch{return Response.error();}})());
});
'use strict';
const CACHE = 'fmim-midnight-cue-shell-v1';
const SHELL = [
  './', './index.html', './styles.css', './app.js', './core.mjs', './config.js',
  './manifest.webmanifest', '../newyear/fmim-logo.webp', './assets/fmim-theme-2027.webp',
  './assets/fmim-follow-qr.png'
];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('fmim-midnight-cue-')&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim();})()));
self.addEventListener('fetch', event => {
  const req=event.request; if(req.method!=='GET') return;
  const url=new URL(req.url); if(url.origin!==self.location.origin) return;
  if(url.pathname.includes('/functions/v1/')) return; // Never cache authoritative time.
  if(req.mode==='navigate'){
    event.respondWith((async()=>{try{const fresh=await fetch(req,{cache:'no-store'});const c=await caches.open(CACHE);c.put('./index.html',fresh.clone()).catch(()=>{});return fresh;}catch{return (await caches.match(req))||(await caches.match('./index.html'))||Response.error();}})());return;
  }
  event.respondWith((async()=>{const cached=await caches.match(req);if(cached)return cached;try{const res=await fetch(req);if(res.ok){const c=await caches.open(CACHE);c.put(req,res.clone()).catch(()=>{});}return res;}catch{return Response.error();}})());
});
const base = new URL('./', self.location.href);
const prefix = 'compagnon-omra-' + base.pathname;
const version = 'v32';
const cacheName = prefix + version;
const previousCache = prefix + 'v31';
const offlineFiles = [
  './', './content.js?v=31', './travel.js?v=17', './visits-access.js?v=11',
  './bons-plans.js?v=13', './reviews.js?v=17', './circuit.js?v=23', './vendor/adhan.js?v=3.0.0', './prayer-guide.js?v=23', './salat.js?v=24', './road-traces.js?v=17',
  './trip.js?v=17', './trip-ui.js?v=17', './offline.js?v=32', './place-duas.js?v=16', './weather.js?v=18', './story-routes.js?v=20',
  './alarm.js?v=32', './family.js?v=28', './stay.js?v=27', './vendor/qrcode.js?v=27', './hotel-streets.js?v=27', './today-hub.js?v=31', './bulletin.json',
  './vendor/leaflet.css', './vendor/leaflet.js', './vendor/fuse.basic.min.js?v=7.1.0',
  './manifest.webmanifest', './icon-192.png', './icon-512.png'
].map(path=>new URL(path,base).href);
const appAssets = new Set(offlineFiles);

async function cacheGuide() {
  const cache=await caches.open(cacheName);
  await cache.addAll(offlineFiles.map(file=>new Request(file,{cache:'reload'})));
}

self.addEventListener('install', event => {
  event.waitUntil(cacheGuide().then(()=>self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key=>key.startsWith(prefix)&&key!==cacheName&&key!==previousCache)
      .map(key=>caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener('message',event=>{
  const {action,version:requested}=event.data??{};
  const channel=event.ports[0];
  if (!channel||requested!==version||!['check-guide','prepare-guide'].includes(action)) return;
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName);
    let matches=await Promise.all(offlineFiles.map(file=>cache.match(file)));
    if (action==='prepare-guide') {
      const missing=offlineFiles.filter((_,index)=>!matches[index]);
      await Promise.allSettled(missing.map(file=>cache.add(new Request(file,{cache:'reload'}))));
      matches=await Promise.all(offlineFiles.map(file=>cache.match(file)));
    }
    channel.postMessage({version,cached:matches.filter(Boolean).length,total:offlineFiles.length});
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode === 'navigate' && [base.pathname, base.pathname + 'index.html'].includes(url.pathname)) {
    event.respondWith((async()=>{
      try {
        const response=await fetch(request,{cache:'no-cache'});
        if (response.ok) return response;
      } catch {}
      return await caches.match(base.href,{cacheName})??Response.error();
    })());
  } else if (appAssets.has(url.href)||url.pathname.startsWith(base.pathname)&&url.search&&/\.(js|css)$/.test(url.pathname)) {
    event.respondWith((async()=>await caches.match(request,{cacheName})??
      await caches.match(request,{cacheName:previousCache})??fetch(request))());
  }
});

self.addEventListener('push',event=>{
  event.waitUntil((async()=>{
    await self.registration.showNotification('Alerte familiale · تنبيه عائلي',{
      body:'Un proche demande de l’aide. Ouvrez sa position. أحد أفراد عائلتك يطلب المساعدة.',
      icon:new URL('icon-192.png',base).href,tag:'omra-family-alarm',renotify:true,
      requireInteraction:true,vibrate:[300,150,300,150,450],data:{kind:'omra-family-alarm'}
    });
    const tabs=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    for(const tab of tabs)if(tab.url.startsWith(base.href))tab.postMessage({type:'omra-alarm'});
  })());
});
self.addEventListener('notificationclick',event=>{
  if(event.notification.data?.kind!=='omra-family-alarm')return;
  event.notification.close();
  event.waitUntil((async()=>{
    const tabs=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const tab=tabs.find(c=>c.url.startsWith(base.href));
    if(tab){await tab.focus();tab.postMessage({type:'omra-alarm-open'});}
    else await self.clients.openWindow(new URL('#alerte',base).href);
  })());
});

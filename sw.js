const base = new URL('./', self.location.href);
const prefix = 'compagnon-omra-' + base.pathname;
const version = 'v63';
const cacheName = prefix + version;
const previousCache = prefix + 'v62';
const offlineFiles = [
  './', './nusuk-connect.js?v=2', './vendor/ocr/tesseract.min.js', './vendor/ocr/worker.min.js', './vendor/ocr/tesseract-core-lstm.wasm.js', './vendor/ocr/eng.traineddata.gz', './vendor/ocr/fra.traineddata.gz', './vendor/ocr/ara.traineddata.gz', './nusuk.js?v=2', './nusuk.css?v=2', './content.js?v=46', './rite-tracking.js?v=40', './travel.js?v=20', './visits-access.js?v=13', './visit-conditions.js?v=1',
  './bons-plans.js?v=15', './reviews.js?v=18', './circuit.js?v=25', './vendor/adhan.js?v=3.0.0', './prayer-guide.js?v=23', './salat.js?v=24', './road-traces.js?v=18',
  './trip.js?v=20', './trip-ui.js?v=17', './offline.js?v=63', './family-program.js?v=2', './place-duas.js?v=16', './weather.js?v=19', './story-routes.js?v=21', './sira-circuit.js?v=4', './sira-google-maps.kml',
  './alarm.js?v=36', './family.js?v=28', './stay.js?v=37', './vendor/qrcode.js?v=27', './hotel-streets.js?v=28', './haram-map.js?v=40', './today-hub.js?v=34', './haramain.js?v=61', './bulletin.json',
  './vendor/leaflet.css', './vendor/leaflet.js', './vendor/fuse.basic.min.js?v=7.1.0',
  './qibla.js?v=35', './dua-audio.js?v=34','./hisn-titles.js?v=1','./hisn-data-1.js?v=2','./hisn-data-2.js?v=2','./hisn-data-3.js?v=2','./hisn-data-4.js?v=2','./hisn-data-5.js?v=2','./hisn-data-6.js?v=2','./hisn-manifest.js?v=1','./hisn-library.js?v=2', './audio/talbiya.mp3', './audio/mosquee.mp3', './audio/safa-approche.mp3', './audio/safa-qibla.mp3', './audio/safa-marwa.mp3',
  './manifest.webmanifest', './icon-192.png', './icon-512.png'
].map(path=>new URL(path,base).href);
const appAssets = new Set(offlineFiles);

// The large OCR language packs, audio and OCR engine are optional for activation.
const optionalFiles=offlineFiles.filter(file=>/\/vendor\/ocr\/|\/audio\//.test(new URL(file).pathname));
const coreFiles=offlineFiles.filter(file=>!optionalFiles.includes(file));
async function cacheGuide() {
  const cache=await caches.open(cacheName);
  await cache.addAll(coreFiles.map(file=>new Request(file,{cache:'reload'})));
  // Reuse identical, versioned/static media from the previous release if available.
  await Promise.allSettled(optionalFiles.map(async file=>{
    if(await cache.match(file))return;
    const prior=await caches.match(file,{cacheName:previousCache});
    if(prior&&typeof cache.put==='function'){await cache.put(file,prior);return;}
    const options={cache:'reload'};
    if(typeof AbortSignal!=='undefined'&&AbortSignal.timeout)options.signal=AbortSignal.timeout(12000);
    await cache.add(new Request(file,options));
  }));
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
  if (!channel) return;
  if(action==='get-version'){channel.postMessage({version});return;}
  if(!['check-guide','prepare-guide'].includes(action))return;
  if(requested!==version){channel.postMessage({version});return;}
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

async function playCachedAudio(response,range) {
  if(!range)return response;
  const bytes=await response.arrayBuffer();
  const size=bytes.byteLength;
  const match=/^bytes=(\d*)-(\d*)$/.exec(range);
  const invalid=()=>new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
  if(!match||(!match[1]&&!match[2]))return invalid();
  const start=match[1]?Number(match[1]):Math.max(size-Number(match[2]),0);
  const end=match[1]&&match[2]?Math.min(Number(match[2]),size-1):size-1;
  if(start>end||start>=size)return invalid();
  return new Response(bytes.slice(start,end+1),{status:206,headers:{
    'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Length':String(end-start+1),
    'Content-Range':'bytes '+start+'-'+end+'/'+size
  }});
}

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode === 'navigate' && [base.pathname, base.pathname + 'index.html'].includes(url.pathname)) {
    event.respondWith((async()=>{
      try {
        const response=await fetch(request,{cache:'no-store'});
        if (response.ok) return response;
      } catch {}
      return await caches.match(base.href,{cacheName})??Response.error();
    })());
  } else if (url.pathname===base.pathname+'bulletin.json') {
    // The bulletin is time-sensitive. Do not let the app-shell cache mask a newer file.
    event.respondWith((async()=>{
      try{const response=await fetch(request,{cache:'no-store'});if(response.ok)return response;}catch{}
      return await caches.match(new URL('bulletin.json',base).href,{cacheName})??Response.error();
    })());
  } else if (appAssets.has(url.href)&&url.pathname.endsWith('.mp3')) {
    event.respondWith((async()=>{
      const saved=await caches.match(url.href,{cacheName})??await caches.match(url.href,{cacheName:previousCache});
      return saved?playCachedAudio(saved,request.headers.get('Range')):fetch(request);
    })());
  } else if (appAssets.has(url.href)||url.pathname.startsWith(base.pathname)&&url.search&&/\.(js|css)$/.test(url.pathname)) {
    event.respondWith((async()=>await caches.match(request,{cacheName})??
      await caches.match(request,{cacheName:previousCache})??fetch(request))());
  }
});

self.addEventListener('push',event=>{
  event.waitUntil((async()=>{
    let payload;
    try{payload=event.data?.json();}catch{return;}
    const official=payload?.kind==='omra-official';
    if(payload&&!official)return;
    const icon=new URL('icon-192.png',base).href;
    let message;
    if(official){
      const {id,title,expires}=payload;
      if(typeof id!=='string'||!/^[a-f0-9]{32}$/.test(id)||typeof title!=='string'||title.length>255||
        !Number.isFinite(Date.parse(expires))||Date.parse(expires)<=Date.now())return;
      const weather=payload.category==='weather';
      await self.registration.showNotification(weather?'Alerte météo NCM · تنبيه الأرصاد':'Avis officiel Alharamain · تنبيه الحرمين',{
        body:title,icon,tag:'omra-official-'+id,data:{kind:'omra-official',category:weather?'weather':'haramain'}
      });
      message={type:weather?'omra-weather':'omra-official',id,title,expires};
    }else{
      await self.registration.showNotification('Alerte familiale · تنبيه عائلي',{
        body:'Un proche demande de l’aide. Ouvrez sa position. أحد أفراد عائلتك يطلب المساعدة.',
        icon,tag:'omra-family-alarm',renotify:true,requireInteraction:true,
        vibrate:[300,150,300,150,450],data:{kind:'omra-family-alarm'}
      });
      message={type:'omra-alarm'};
    }
    const tabs=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    for(const tab of tabs)if(tab.url.startsWith(base.href))tab.postMessage(message);
  })());
});
self.addEventListener('notificationclick',event=>{
  const kind=event.notification.data?.kind;
  if(!['omra-family-alarm','omra-official'].includes(kind))return;
  const official=kind==='omra-official';
  const weather=official&&event.notification.data?.category==='weather';
  event.notification.close();
  event.waitUntil((async()=>{
    const tabs=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const tab=tabs.find(c=>c.url.startsWith(base.href));
    if(tab){await tab.focus();tab.postMessage({type:weather?'omra-weather-open':official?'omra-official-open':'omra-alarm-open'});}
    else await self.clients.openWindow(new URL(weather?'#bulletin':official?'#infos-haramain':'#alerte',base).href);
  })());
});

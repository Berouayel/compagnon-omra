const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const root=path.resolve(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const html=read('index.html');
const scripts=[...html.matchAll(/<script src="\.\/([^"?]+)[^"]*"><\/script>/g)]
  .map(([,file])=>file).filter(file=>file!=='vendor/leaflet.js');
const inline=html.match(/<script>([\s\S]*?)<\/script>/)[1];

test('les horaires saoudiens, la nuit suivante, Ramadan et les lieux de prière',()=>{
  const {run}=guide();
  // Makkah, Umm al-Qura reference timetable (Batoul Apps verification fixture).
  assert.equal(run("['fajr','sunrise','dhuhr','asr','maghrib','isha'].map(k=>salatClock.format(salatTimetable('mek','2016-01-05')[k])).join()"),'05:38,07:00,12:26,15:31,17:52,19:22');
  assert.equal(run("salatSchedule('med',new Date('2026-12-26T21:15:00Z')).day"),'2026-12-27');
  assert.ok(run("salatSchedule('jed',new Date('2026-12-26T20:00:00Z')).tomorrow"));
  assert.ok(run("salatSchedule('jed',new Date('2026-12-26T20:00:00Z')).at.getTime()===salatTimetable('jed','2026-12-27').fajr.getTime()"));
  assert.equal(run("['2025-02-28','2025-03-01','2025-03-30'].map(day=>{const t=salatTimetable('mek',day);return (t.isha-t.maghrib)/60000}).join()"),'90,120,90');
  assert.ok(run("salatSites.every(([id])=>!id||Object.hasOwn(travelPlaces,id))"));
  assert.ok(run("salatPlaceCard('badrMartyrs') && salatPlaceCard('haram').children.length===3"));
});

test('le calendrier couvre deux mois civils, bornes incluses, en changeant d’année',()=>{
  const {run,ids}=guide('#horaires');
  assert.equal(ids['duas-panel'].hidden,false);
  assert.equal(run("salatCalendarEnd('2026-12-04')"),'2027-02-04');
  assert.equal(run("salatCalendarDays('2026-12-04','2027-02-04').length"),63);
  assert.equal(run("salatCalendarEnd('2026-12-31')"),'2027-02-28');
  assert.equal(run("salatCalendarEnd('2027-12-31')"),'2028-02-29');
});

test('la carte retire les partages expirés, anciens et les coordonnées invalides',()=>{
  const {run}=guide();
  const now=Date.now();
  const spot={lat:24.469,lon:39.611,measured:new Date(now-2000),expires:new Date(now+60000)};
  const active=s=>run('todaySpotActive('+JSON.stringify(s)+','+now+')');
  assert.ok(active(spot));
  assert.equal(active({...spot,measured:new Date(now-300001)}),false);
  assert.equal(active({...spot,expires:new Date(now-1)}),false);
  assert.equal(active({...spot,lat:91}),false);
});

class Element {
  constructor(tag) {
    this.tag=tag;
    this.attrs={};
    this.children=[];
    this.dataset={};
    this.events={};
    this.style={setProperty(){}};
    this.value='';
    this.textContent='';
  }
  append(...children){this.children.push(...children);}
  replaceChildren(...children){this.children=children;}
  setAttribute(key,value){this.attrs[key]=value;}
  getAttribute(key){return this.attrs[key]??null;}
  removeAttribute(key){delete this.attrs[key];}
  addEventListener(name,fn){this.events[name]=fn;}
  click(){this.events.click?.({currentTarget:this,preventDefault(){}});}
  focus(){}
  scrollIntoView(){}
}

function guide(hash='') {
  const ids=Object.fromEntries([...html.matchAll(/ id="([^"]+)"/g)].map(([,id])=>[id,new Element()]));
  const document={
    documentElement:{},
    querySelector:selector=>/^#[\w-]+$/.test(selector) ? ids[selector.slice(1)]??null : new Element(),
    querySelectorAll:()=>[],
    createElement:tag=>new Element(tag),
    createElementNS:(_,tag)=>new Element(tag),
    getElementById:id=>ids[id],
    addEventListener(){}
  };
  const start='https://berouayel.github.io/compagnon-omra/'+hash;
  const location=new URL(start);
  const storage=new Map([['compagnon-omra-v1','{"stage":0,"tawaf":3,"sai":0,"done":false}']]);
  let clearCount=0,confirmations=0;
  const context=vm.createContext({
    document,window:{addEventListener(){},setInterval(){}},location,history:{pushState:(_state,_title,next)=>{location.hash=next;}},
    navigator:{onLine:false,geolocation:{watchPosition:()=>1,clearWatch:()=>clearCount++}},isSecureContext:true,
    localStorage:{getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)},
    confirm:()=>{confirmations++;return false;},URL,URLSearchParams
  });
  const run=code=>vm.runInContext(code,context);
  scripts.forEach(file=>vm.runInContext(read(file),context,{filename:file}));
  run(inline);
  return {ids,run,location,storage,document,cleared:()=>clearCount,confirmed:()=>confirmations};
}

test('les créneaux calmes et les 24 heures saoudiennes franchissent le changement de jour',()=>{
  const {ids,run}=guide('#infos-haramain/affluence');
  run("Date.now=()=>Date.parse('2026-12-31T19:30:00Z');haramain.render()");
  const cards=ids['haramain-quiet-times'].children;
  const timeline=ids['haramain-timeline'];
  assert.deepEqual(cards.map(card=>card.children[0].textContent),['La Mecque','Médine']);
  assert.ok(cards.every(card=>card.children[1].children.some(child=>child.tag==='time')));
  assert.equal(timeline.children.length,24);
  assert.equal(timeline.children[0].getAttribute('aria-current'),'time');
  assert.equal(timeline.children[0].children.find(child=>child.tag==='time').textContent,'22:00');
  assert.equal(timeline.children[2].children[0].textContent,'Demain');
  assert.equal(timeline.children[2].children.find(child=>child.tag==='time').dateTime,'2026-12-31T21:00:00.000Z');
  assert.equal(timeline.children[23].children.find(child=>child.tag==='time').dateTime,'2027-01-01T18:00:00.000Z');
  ids['haramain-timeline-zone'].value='madinah';
  run('haramain.render()');
  assert.ok(timeline.children.every(slot=>!slot.className.includes('crowd-unavailable')));
  assert.ok(timeline.children.some(slot=>slot.className.includes('crowd-high')));
  ids['haramain-timeline-zone'].value='salam';
  run('haramain.render()');
  assert.ok(timeline.children.every(slot=>slot.className.includes('crowd-unavailable')));
});

test('le catalogue, les liens directs, la recherche et les favoris bilingues',()=>{
  const {ids,run,document,location,storage}=guide('#lieu/hiraCave');
  assert.equal(ids['explore-panel'].hidden,false);
  assert.equal(ids['trip-entry-detail'].children[0].id,'selected-hiraCave');
  assert.equal(run('tripDirectory.length'),run('Object.keys(travelPlaces).length+goodAddresses.length'));
  assert.equal(run('searchTripDirectory("Fermnt")[0]?.id'),'fairmont');
  assert.equal(run('searchTripDirectory("غَار حِرَاء")[0]?.id'),'hiraCave');
  run('tripUI.entryActions("hiraCave").children[0].click()');
  assert.deepEqual(JSON.parse(storage.get('compagnon-omra-travel-v1')).favorites,['hiraCave']);
  ids['language-toggle'].click();
  assert.equal(document.documentElement.dir,'rtl');
  const name='وَأَرِنَا مَنَاسِكَنَا';
  assert.ok(html.includes('<h1 id="app-name" lang="ar" dir="rtl">'+name+'</h1>'));
  assert.ok(html.includes('<title lang="ar" dir="rtl">'+name+'</title>'));
  assert.equal(JSON.parse(read('manifest.webmanifest')).short_name,name);
  assert.equal(run('numeral(66)'),'66');
  assert.equal(location.hash,'#lieu/hiraCave');
});

test('Djeddah clôt le circuit et les trajets Google Maps sont compatibles sur mobile',()=>{
  const {ids,run,location}=guide();
  assert.equal(ids['today-panel'].hidden,false);
  assert.equal(run('globalJourney.at(-1).stops.at(-1)'),'jeddahAirport');
  assert.ok(run('tripDays.every(day=>day.stops.every(id=>tripDirectoryById.has(id)))'));
  assert.ok(run('Object.values(travelRoutes).every(route=>route.stops.length<=5)'));
  assert.equal(run('travelRoutes.medinaAirport.stops.at(-1)'),'millenniumTaiba');
  assert.equal(run('travelRoutes.medinaMosqueWalk.stops.join()'),'millenniumTaiba,nabawi');
  assert.equal(run('travelRoutes.medinaBadrMakkah.stops[0]'),'millenniumTaiba');
  assert.ok(run('searchTripDirectory("جراند ميلينيوم الحرم").some(e=>e.id==="millenniumTaiba")'));
  assert.ok(run('directionsFor(travelRoutes.medinaAirport).includes("Grand+Millennium+Al+Haram")'));
  assert.ok(run('Math.abs(roadTraces.medinaMakkah.points[0][0]-circuitPositions.millenniumTaiba[0])<0.001'));
  ids['show-global'].click();
  assert.equal(location.hash,'#circuit');
  assert.equal(ids['global-panel'].hidden,false);
  ids['circuit-offline-plan'].click();
  assert.equal(location.hash,'#aujourdhui');
});

test('chaque lieu de visite a des horaires, un repère d’affluence et des conditions d’accès bilingues',()=>{
  const {ids,run}=guide('#lieu/rawdah');
  assert.ok(run(`Object.keys(travelPlaces).every(id=>{
    const condition=visitConditions[id];
    const access=visitAccess[id];
    return condition&&accessLabels.ticket[access?.ticket]&&accessLabels.booking[access?.booking]&&
      ['hours','quiet','audience'].every(field=>condition[field]?.length===2&&condition[field].every(Boolean));
  })`));
  assert.ok(run('Object.keys(visitConditions).every(id=>Object.hasOwn(travelPlaces,id))'));
  assert.equal(run('visitAccess.rawdah.ticket'),'freePass');
  assert.equal(run('visitConditions.haram.quietKind'),'published');
  assert.equal(run('visitConditions.sira.quietKind'),undefined);
  assert.equal(run('visitAccess.teamlab.ticket'),'closed');
  const card=ids['trip-entry-detail'].children[0];
  const access=card.children.find(el=>el.className==='visit-access');
  assert.deepEqual(access.children.find(el=>el.className==='visit-facts').children.map(row=>row.children[0].textContent),
    ['Horaires','Affluence','Public']);
  assert.ok(access.children.find(el=>el.className==='row visit-booking-actions').children.some(el=>el.href==='https://www.nusuk.sa/rawdah/'));
  assert.ok(ids['haramain-mecque-facts'].children.some(el=>el.children.some(part=>part.textContent.includes('Al-Mizan'))));
});

test('les compteurs précédents sont conservés, la fin incomplète est confirmée, et le GPS est arrêté',()=>{
  const {ids,run,cleared,confirmed}=guide('#omra');
  assert.equal(run('state.tawaf'),3);
  ids['gps-toggle'].click();
  ids['show-today'].click();
  assert.equal(cleared(),1);
  ids['show-guide'].click();
  run('selectStage(stages.length-1)');
  assert.equal(ids['completion-status'].hidden,false);
  ids.next.click();
  assert.equal(confirmed(),1);
  assert.equal(run('state.done'),false);
  run('state.tawaf=7; state.sai=7; render()');
  ids.next.click();
  assert.equal(confirmed(),1);
  assert.equal(run('state.done'),true);
});

test('les récitations des lieux pointent vers des sources et distinguent les moments du sa’i',()=>{
  const {ids,run}=guide('#lieu/hiraCave');
  assert.ok(run('Object.keys(placeDuaIndex).every(id=>Object.hasOwn(travelPlaces,id))'));
  assert.ok(run('Object.values(placeDuaIndex).every(entry=>entry.items.every(key=>placeRecitations[key]||duas[key]))'));
  assert.equal(run('placeDuaIndex.safa.items.join()'),'verse,dhikr');
  assert.equal(run('placeDuaIndex.marwa.items.join()'),'dhikr');
  assert.equal(run('placeDuaCard("aquarium")'),null);
  const detail=ids['trip-entry-detail'].children[0].children;
  const panel=detail.find(el=>el.className==='visit-more').children.find(el=>el.className==='place-prayers');
  const card=panel.children.find(el=>el.className==='dua');
  assert.ok(card.children.some(el=>el.className==='arabic'&&el.textContent.startsWith('اقْرَأْ')));
  assert.ok(card.children.some(el=>el.href==='https://quran.com/96:1-5'));
  ids['language-toggle'].click();
  assert.equal(ids['place-prayer-picker'].value,'haram');
  assert.ok(run('!placeDuaCard("thawrCave").children.find(el=>el.className==="dua").children.some(el=>el.className==="pronunciation")'));
});

test('la météo utilise la date saoudienne et valide les données des trois villes',()=>{
  const {run}=guide();
  assert.equal(run('forecastDay(new Date("2026-12-03T22:15:00Z"))'),'2026-12-04');
  assert.equal(run('new URL(forecastUrl()).searchParams.get("latitude").split(",")[0]'),'24.4721169');
  assert.equal(run('new URL(forecastUrl()).searchParams.get("latitude").split(",").length'),3);
  assert.equal(run('forecastCities[2].name[0]'),'Djeddah');
  assert.equal(run('new URL(forecastUrl()).searchParams.get("forecast_days")'),'16');
  assert.equal(run('new URL(forecastUrl()).searchParams.get("current")'),'temperature_2m,weather_code');
  assert.equal(run(`(() => {
    const daily=Object.fromEntries([['time',['2026-12-04']],...forecastMetrics.map(metric=>[metric,[1]])]);
    const report={daily,utc_offset_seconds:10800,current:{time:'2026-12-04T01:30',temperature_2m:20.9,weather_code:0}};
    return new Date(weatherSnapshot([report,report,report],0).current[2].at).toISOString();
  })()`),'2026-12-03T22:30:00.000Z');
  assert.throws(()=>run('normalizeForecast([{daily:{}}])'),/Weather response is incomplete/);
  assert.equal(run('describeWeather(95)[0]'),'Orages');
});

test('le bulletin sépare les publications récentes des avis ayant une période effective',()=>{
  const {run}=guide();
  const now=Date.parse('2026-12-04T00:00:00Z');
  const check=(item,period)=>run('bulletinIncludes('+JSON.stringify(item)+','+JSON.stringify(period)+','+now+')');
  assert.equal(check({published:'2026-12-03T00:00:00Z'},'past'),true);
  assert.equal(check({published:'2026-12-02T23:59:59Z'},'past'),false);
  assert.equal(check({published:'2026-12-03T23:59:00Z'},'next'),false);
  assert.equal(check({start:'2026-12-03T10:00:00Z',end:'2026-12-04T09:00:00Z'},'next'),true);
  assert.equal(check({start:'2026-12-06T01:00:00Z',end:'2026-12-06T05:00:00Z'},'next'),false);
});

test('le service worker signale les fichiers manquants et complète le cache du guide',async()=>{
  const origin='https://berouayel.github.io';
  const site=origin+'/compagnon-omra/';
  const handler={};
  const cacheFiles=new Map();
  const offlineVersion=read('offline.js').match(/const version='(v\d+)'/)[1];
  assert.ok(html.includes('./offline.js?'+offlineVersion.replace('v','v=')));
  const cache={
    addAll:async requests=>{requests.forEach(request=>cacheFiles.set(request.url,'cached'));},
    add:async request=>cacheFiles.set(request.url,'downloaded'),
    match:async key=>cacheFiles.get(key)
  };
  vm.runInNewContext(read('sw.js'),{
    URL,Request,Response,fetch:async()=>{throw Error('offline');},
    caches:{open:async()=>cache,match:async key=>cache.match(key)},
    self:{location:new URL('sw.js',site),addEventListener:(type,fn)=>{handler[type]=fn;},skipWaiting(){}}
  });
  let promise;
  handler.install({waitUntil:work=>promise=work});
  await promise;
  for(const [,file] of html.matchAll(/<script src="(\.\/[^" ]+)"/g)) {
    assert.ok(cacheFiles.has(new URL(file,site).href),file);
  }
  const missing=new URL(html.match(/<script src="(\.\/trip\.js\?v=\d+)"/)[1],site).href;
  cacheFiles.delete(missing);
  async function message(action){
    let response;
    handler.message({data:{action,version:offlineVersion},ports:[{postMessage:data=>response=data}],waitUntil:work=>promise=work});
    await promise;
    return response;
  }
  const initial=await message('check-guide');
  assert.equal(initial.cached,initial.total-1);
  const repaired=await message('prepare-guide');
  assert.equal(repaired.cached,repaired.total);
  assert.equal(cacheFiles.get(missing),'downloaded');
  let response;
  handler.fetch({request:{method:'GET',mode:'navigate',url:site},respondWith:work=>response=work});
  assert.equal(await response,'cached');
  handler.fetch({request:{method:'GET',url:'https://tile.openstreetmap.org/8/1/1.png'},respondWith:()=>assert.fail('External tile cached')});
});

test('la mise à jour mobile ne dépend pas des gros fichiers et annonce sa version',async()=>{
  const site='https://berouayel.github.io/compagnon-omra/',handlers={},files=new Map();
  const cache={addAll:async requests=>requests.forEach(r=>files.set(r.url,'core')),
    add:async request=>{if(request.url.includes('/ocr/'))throw Error('stockage limité');files.set(request.url,'media');},
    match:async key=>files.get(key)};
  let activated=false,task;
  vm.runInNewContext(read('sw.js'),{URL,Request,Response,caches:{open:async()=>cache,match:async key=>cache.match(key)},
    self:{location:new URL('sw.js',site),addEventListener:(event,fn)=>handlers[event]=fn,skipWaiting(){activated=true;}}});
  handlers.install({waitUntil:work=>task=work});await task;
  assert.ok(activated);
  assert.equal(files.get(site),'core');
  let response;
  handlers.message({data:{action:'get-version'},ports:[{postMessage:value=>response=value}]});
  assert.equal(response.version,'v64');
  handlers.message({data:{action:'check-guide',version:'v58'},ports:[{postMessage:value=>response=value}]});
  assert.equal(response.version,'v64');
  const {ids,storage}=guide();
  assert.equal(ids['app-version'].textContent,'V64');
  assert.ok(ids['app-update'].textContent.includes('Actualiser'));
  assert.equal(JSON.parse(storage.get('compagnon-omra-v1')).tawaf,3);
});

test('une notification privée ouvre la bonne alerte, application fermée ou ouverte',async()=>{
  const handlers={},shown=[],opened=[],messages=[],site='https://example.org/compagnon-omra/';
  let tabs=[];
  const worker={location:new URL('sw.js',site),addEventListener:(type,fn)=>{handlers[type]=fn;},
    registration:{showNotification:async(title,options)=>shown.push({title,...options})},
    clients:{matchAll:async()=>tabs,openWindow:async url=>opened.push(url)}};
  vm.runInNewContext(read('sw.js'),{URL,self:worker,Set});
  let task;const waitUntil=p=>{task=p;};
  handlers.push({waitUntil});await task;assert.equal(shown.length,1);assert.ok(shown[0].vibrate.length);
  assert.ok(!JSON.stringify(shown).includes('latitude'));
  const click=()=>handlers.notificationclick({waitUntil,notification:{data:shown[0].data,close(){}}});
  click();await task;assert.deepEqual(opened,[site+'#alerte']);
  tabs=[{url:site+'#omra',focus:async()=>{},postMessage:m=>messages.push(m.type)}];
  handlers.push({waitUntil});await task;click();await task;
  assert.deepEqual(messages,['omra-alarm','omra-alarm-open']);
});

test('le GPS compte deux rotations continues dans le sens du Tawaf',()=>{
  const {createDetector,kaaba,blackStone}=require('../rite-tracking.js');
  const detector=createDetector();
  const scale=111195, eastScale=scale*Math.cos(kaaba[0]*Math.PI/180);
  const bearing=Math.atan2((blackStone[0]-kaaba[0])*scale,(blackStone[1]-kaaba[1])*eastScale);
  let count=0;
  for(let i=0;i<=65;i++){
    const angle=bearing-0.08+i*Math.PI/16;
    const coords={latitude:kaaba[0]+35*Math.sin(angle)/scale,longitude:kaaba[1]+35*Math.cos(angle)/eastScale,accuracy:5};
    if(detector.accept({coords,timestamp:i*4600},'tawaf',count)==='counted') detector.next('tawaf',++count);
  }
  assert.equal(count,2);
});

test('le suivi ignore le sens inverse, les bonds GPS, et une boucle interrompue',()=>{
  const {createDetector,kaaba,blackStone}=require('../rite-tracking.js');
  const scale=111195, eastScale=scale*Math.cos(kaaba[0]*Math.PI/180);
  const bearing=Math.atan2((blackStone[0]-kaaba[0])*scale,(blackStone[1]-kaaba[1])*eastScale);
  const scenarios=[
    {direction:-1},
    {direction:1,gap:65000},
    {direction:1,accuracy:26},
    {direction:1,teleport:true}
  ];
  for(const {direction,gap=0,accuracy=5,teleport=false} of scenarios){
    const detector=createDetector();
    let counted=0;
    for(let i=0;i<=33;i++){
      if(teleport&&i>9&&i<23) continue;
      const angle=bearing-0.08+direction*i*Math.PI/16;
      const coords={latitude:kaaba[0]+35*Math.sin(angle)/scale,longitude:kaaba[1]+35*Math.cos(angle)/eastScale,accuracy};
      if(detector.accept({coords,timestamp:i*4300+(i>=16?gap:0)},'tawaf',0)==='counted') counted++;
    }
    assert.equal(counted,0);
  }
});

test('le Sa’i compte chaque traversée avec ses deux extrémités et ses points intermédiaires',()=>{
  const {createDetector,safa,marwa}=require('../rite-tracking.js');
  const detector=createDetector();
  let time=0, count=0;
  function point(part) {
    time+=10000;
    const coords={latitude:safa[0]+(marwa[0]-safa[0])*part,longitude:safa[1]+(marwa[1]-safa[1])*part,accuracy:8};
    if(detector.accept({coords,timestamp:time},'sai',count)==='counted') detector.next('sai',++count);
  }
  // A partial walk starting halfway cannot seed the first leg.
  for(let i=10;i<=20;i++) point(i/20);
  point(1);
  assert.equal(count,0);
  detector.reset();
  for(let leg=0;leg<7;leg++){
    const reverse=leg%2===1;
    for(let i=0;i<=20;i++) point(reverse?1-i/20:i/20);
    point(reverse?0:1);
    assert.equal(count,leg+1);
  }
  point(1);
  assert.equal(count,7);
});

test('un saut entre Safa et Marwa et les oscillations à une extrémité ne comptent pas',()=>{
  const {createDetector,safa,marwa}=require('../rite-tracking.js');
  const detector=createDetector();
  for(let i=0;i<25;i++){
    const [latitude,longitude]=i<12||i%2===0?safa:marwa;
    const status=detector.accept({coords:{latitude,longitude,accuracy:4},timestamp:(i+1)*8000},'sai',0);
    assert.notEqual(status,'counted');
  }
});

test('un avis officiel ouvre les infos du Haram et ne déclenche pas le SOS familial',async()=>{
  const handlers={},shown=[],opened=[],messages=[],site='https://example.org/compagnon-omra/';
  let tabs=[];
  const worker={location:new URL('sw.js',site),addEventListener:(type,fn)=>{handlers[type]=fn;},
    registration:{showNotification:async(title,options)=>shown.push({title,...options})},
    clients:{matchAll:async()=>tabs,openWindow:async url=>opened.push(url)}};
  vm.runInNewContext(read('sw.js'),{URL,self:worker,Set});
  let result;const waitUntil=p=>{result=p;};
  const payload={kind:'omra-official',id:'1'.repeat(32),title:'Fermeture temporaire d’un accès au Haram',expires:new Date(Date.now()+3600000).toISOString()};
  handlers.push({data:{json:()=>({...payload,expires:'2020-01-01T00:00:00Z'})},waitUntil});await result;
  assert.equal(shown.length,0);
  tabs=[{url:site+'#omra',focus:async()=>{},postMessage:m=>messages.push(m.type)}];
  handlers.push({data:{json:()=>payload},waitUntil});await result;
  assert.equal(shown[0].data.kind,'omra-official');
  assert.equal(shown[0].body,payload.title);
  assert.equal(shown[0].vibrate,undefined);
  handlers.notificationclick({waitUntil,notification:{data:shown[0].data,close(){}}});await result;
  assert.deepEqual(messages,['omra-official','omra-official-open']);
  tabs=[];
  handlers.notificationclick({waitUntil,notification:{data:shown[0].data,close(){}}});await result;
  assert.deepEqual(opened,[site+'#infos-haramain']);
  handlers.push({data:{json:()=>({...payload,category:'weather'})},waitUntil});await result;
  assert.match(shown[1].title,/NCM/);
  handlers.notificationclick({waitUntil,notification:{data:shown[1].data,close(){}}});await result;
  assert.equal(opened[1],site+'#bulletin');
});

test('Nusuk Connect extrait les horaires bilingues sans choisir un type ambigu',()=>{
  const {parse,valid,services}=require('../nusuk-connect.js');
  assert.deepEqual(parse('29 Dec 2026\n06:00 PM\nAwaiting Confirmation'),{dates:['2026-12-29'],times:['18:00'],kind:'',status:'pending'});
  assert.deepEqual(parse('الروضة ٢٩ ديسمبر ٢٠٢٦ ٠٦:٠٠ م'),{dates:['2026-12-29'],times:['18:00'],kind:'raw',status:null});
  assert.equal(parse('29 décembre 2026 18h00').times[0],'18:00');
  assert.equal(parse('06/01/2027 10:30').dates.length,2);
  assert.equal(parse('29 Dec 2026 06:00 PM 05:00 PM').times.length,2);
  assert.equal(parse('31 Feb 2026 18:00').dates.length,0);
  assert.equal(valid('2026-12-29T18:00'),true);
  assert.equal(valid('2026-12-29T24:00'),false);
  assert.equal(valid('2027-01-08T18:00'),false);
  assert.equal(services.length,22);
  assert.ok(services.every(s=>/^[a-z/-]+$/.test(s[0])&&s[1]&&s[2]));
});


test('Sîra : dix circuits, catalogue bilingue, navigation et état hors ligne',()=>{
  const {run,ids,storage}=guide('#mes-parcours');
  assert.equal(ids['stories-view'].hidden,false);
  assert.equal(run('siraCircuits.length'),10);
  assert.equal(run('siraPlaces.length'),52);
  assert.equal(run('siraPlaces.filter(p=>p.coord).length'),46);
  assert.ok(run('siraPlaces.every(p=>p.title.length===2&&p.desc.length===2&&siraSources[p.source])'));
  assert.ok(run('siraCircuits.every(c=>c.ids.every(id=>siraById[id]))'));
  assert.ok(run('siraCircuits.every(c=>siraRouteLinks(c).every(u=>u.startsWith("https://www.google.com/maps/dir/?")))'));
  assert.ok(run('siraCircuits.find(c=>c.id==="transfert").ids.includes("abwa")'));
  assert.ok(run('siraById.thawr.coord&&siraById.hira.coord'));
  run('siraState.visited.hira=true;siraState.notes["hira-day"]="Visite en famille";siraSave()');
  assert.equal(JSON.parse(storage.get('rafik-sira-v1')).visited.hira,true);
  ids['language-toggle'].click();
  assert.ok(ids['sira-circuit'].children[0].textContent.includes('على خطى'));
});

test('Sîra Google Maps : 17 tronçons contigus, 46 repères, zéro arrêt perdu',()=>{
  const {siraPlaces,siraFullJourney,siraRouteEntries,siraSubsites}=require('../sira-circuit.js');
  const groups=siraFullJourney();
  const segments=groups.flatMap(g=>g.segments);
  assert.equal(segments.length,17);
  assert.deepEqual(segments.map(s=>s.number),Array.from({length:17},(_,i)=>i+1));
  const pins=new Set();
  for(const g of groups){
    const covered=g.segments.flatMap((s,i)=>i?s.stops.slice(1):s.stops);
    assert.deepEqual(covered.map(p=>p.id),siraRouteEntries(g.circuit).map(p=>p.id));
    for(const s of g.segments){
      assert.ok(s.stops.length>=2&&s.stops.length<=5);
      const route=new URL(s.url);assert.equal(route.hostname,'www.google.com');assert.equal(route.pathname,'/maps/dir/');
      assert.equal(route.searchParams.get('origin'),s.stops[0].coord.join(','));
      assert.equal(route.searchParams.get('destination'),s.stops.at(-1).coord.join(','));
      assert.deepEqual((route.searchParams.get('waypoints')||'').split('|').filter(Boolean),s.stops.slice(1,-1).map(p=>p.coord.join(',')));
      assert.equal(s.hops.length,s.stops.length-1);
      for(const h of s.hops){const q=new URL(h.url).searchParams;assert.equal(q.get('origin'),h.from.coord.join(','));assert.equal(q.get('destination'),h.to.coord.join(','));assert.equal(q.has('waypoints'),false);}
      s.stops.forEach(p=>pins.add(p.id));
    }
  }
  for(let i=1;i<segments.length;i++)assert.equal(segments[i-1].stops.at(-1).id,segments[i].stops[0].id);
  assert.equal(pins.size,48);
  for(const p of siraPlaces)assert.equal(pins.has(p.id),!!p.coord);
  const kml=read('sira-google-maps.kml');
  assert.equal((kml.match(/<Placemark id=/g)||[]).length,48);
  for(const id of pins)assert.ok(kml.includes(`<Placemark id="${id}">`));
  for(const id of Object.keys(siraSubsites))assert.ok(kml.includes(siraPlaces.find(p=>p.id===id).title[0].replaceAll('&','&amp;')));
  assert.ok(read('sw.js').includes("'./sira-google-maps.kml'"));
  const {ids}=guide('#mes-parcours');
  assert.ok(ids['sira-circuit'].children.some(e=>e.id==='sira-google-maps'));
});

test('Google My Maps : lien direct en lecture seule depuis la Sîra et le programme familial',()=>{
  const {siraMyMapsUrl}=require('../sira-circuit.js');
  const url=new URL(siraMyMapsUrl);assert.equal(url.hostname,'www.google.com');assert.ok(url.pathname.endsWith('/viewer'));assert.equal(url.searchParams.get('mid'),'1FE8gDs1Rr4hJDio2R556IqmhrL7Rg4s');
  const {ids}=guide('#mes-parcours');const link=ids['sira-circuit'].children.find(e=>e.id==='sira-mymaps-direct');assert.equal(link.href,siraMyMapsUrl);assert.equal(link.rel,'noopener noreferrer');
  assert.ok(read('index.html').includes(siraMyMapsUrl.replaceAll('&','&amp;')));
  assert.ok(read('sw.js').includes('./sira-circuit.js?v=4'));
});

test('Sîra : 56 distances et durées routées, totaux et cumul cohérents pour les dix circuits',()=>{
  const {siraCircuits,siraEstimate,siraRouteSegments,siraRouteEntries,siraMetricsSource}=require('../sira-circuit.js');
  assert.equal(siraMetricsSource.provider,'Mapbox Directions');
  assert.equal(siraCircuits.reduce((n,c)=>n+siraEstimate(c).legs.length,0),56);
  for(const c of siraCircuits){
    const m=siraEstimate(c);assert.ok(m,c.id);assert.equal(m.mode,c.mode);
    const entries=siraRouteEntries(c);assert.equal(m.legs.length,entries.length-1);
    for(const [i,l] of m.legs.entries()){
      assert.equal(l.from,entries[i].id);assert.equal(l.to,entries[i+1].id);
      assert.ok(Number.isInteger(l.meters)&&l.meters>0);assert.ok(Number.isInteger(l.seconds)&&l.seconds>0);
    }
    assert.equal(m.meters,m.legs.reduce((n,l)=>n+l.meters,0));assert.equal(m.seconds,m.legs.reduce((n,l)=>n+l.seconds,0));
    const segments=siraRouteSegments(c);assert.equal(segments.reduce((n,s)=>n+s.estimate.meters,0),m.meters);assert.equal(segments.reduce((n,s)=>n+s.estimate.seconds,0),m.seconds);
    assert.deepEqual(segments.flatMap(s=>s.hops.map(h=>h.estimate)),m.legs);
    if(c.id==='transfert')assert.equal(entries.at(-1).id,'base-mek');else assert.equal(entries.at(-1).id,entries[0].id);
  }
  const {run,ids}=guide('#mes-parcours');
  for(const c of siraCircuits){
    run(`siraState.circuit=${JSON.stringify(c.id)};renderSiraCircuit()`);
    const list=ids['sira-circuit'].children.find(e=>e.id==='sira-leg-list');const total=ids['sira-circuit'].children.find(e=>e.id==='sira-estimate-total');
    assert.equal(list.children.length,siraEstimate(c).legs.length);
    assert.ok(total.children[1].textContent.includes('km'));
    assert.ok(list.children.every(el=>el.children[1].href.startsWith('https://www.google.com/maps/dir/?')));
  }
  ids['language-toggle'].click();
  assert.ok(ids['sira-circuit'].children.find(e=>e.id==='sira-estimate-total').children[1].textContent.includes('كم'));
  assert.ok(read('sw.js').includes('./sira-circuit.js?v=4'));
});

test('sans Internet, le guide distingue le cache local des alertes non envoyées',async()=>{
  const {ids,confirmed}=guide('#alerte');
  assert.equal(ids['offline-network-warning'].hidden,false);
  assert.match(ids['offline-network-warning'].textContent,/Hors connexion/);
  await ids['alarm-send'].onclick();
  assert.match(ids['alarm-status'].textContent,/Alerte NON envoyée/);
  assert.equal(confirmed(),0);
});


test('restaurants indépendants : données bilingues, prix sourcés, liens et itinéraires',()=>{
  const {run}=guide();
  assert.equal(run('independentRestaurants.length'),11);
  assert.equal(run('independentRestaurants.filter(r=>r.city==="medina").length'),6);
  assert.ok(run('independentRestaurants.every(r=>tripDirectoryById.has(r.id)&&r.restaurant.menu.length>0&&r.restaurant.walkUrl.includes("travelmode=walking")&&r.restaurant.mapsUrl.startsWith("https://www.google.com/maps/search/")&&r.name.length===2)'));
  assert.ok(run('independentRestaurants.every(r=>r.restaurant.menu.every(m=>m.length===3)&&(r.restaurant.priceKind==="unknown" || !!r.restaurant.menuSource))'));
  assert.equal(run('independentRestaurants.find(r=>r.id==="mak-vaps-ajyad").restaurant.routeStatus'),'calculated');
  assert.equal(run('independentRestaurants.find(r=>r.id==="mak-vaps-ajyad").restaurant.meters'),1340);
  assert.ok(run('independentRestaurants.find(r=>r.id==="mak-vaps-ajyad").restaurant.branchUrl.includes("da7fiK7XwM2SUPi28")'));
  assert.equal(run('restaurantStreetLinks.medina.length+restaurantStreetLinks.makkah.length'),6);
  assert.ok(run('independentRestaurants.find(r=>r.id==="med-albaik-faisal").restaurant.menuSource.includes("bani-khidrah" )'));
  assert.ok(run('addressCard(independentRestaurants[0]).children.some(x=>x.className==="address-tip"&&x.children.length>=4)'));
});


test('filtre restaurants indépendants, rues et partage groupé',()=>{
 const {run,ids}=guide('#bons-plans');
 run('addressCity="medina";addressFilter="independent";addressNear=null;renderAddresses()');
 assert.equal(ids['address-grid'].children.length,6);
 assert.equal(ids['restaurant-street-links'].children.length,3);
 assert.equal(ids['restaurant-quick-actions'].children.length,1);
 run('addressCity="makkah";renderAddresses()');
 assert.equal(ids['address-grid'].children.length,5);
 assert.equal(ids['restaurant-street-links'].children.length,3);
});

test('Hisn al-Muslim : corpus complet, 249 fichiers audio, filtres arabes et français, rites en priorité',()=>{
  const {run,ids}=guide('#douas-audio');
  assert.equal(run('hisnEntries.length'),267);
  assert.equal(run('hisnTitles.length'),132);
  assert.equal(run('hisnAllTracks.length'),249);
  assert.equal(run("hisnSearch.filter(r=>r.tracks.length).length"),230);
  assert.ok(run("hisnFiltered(' voyage ').some(r=>r.entry[0]===207)"));
  assert.ok(run("hisnFiltered('السَّفَر').some(r=>r.entry[0]===207)"));
  assert.equal(run("hisnFiltered('', 'favorites', new Set([235]))[0].entry[0]"),235);
  assert.ok(run("hisnFiltered()[0].entry[4].includes('hajj-and-umrah')"));
  assert.equal(ids['hisn-list'].children.length,15);
  assert.match(ids['hisn-intro'].textContent,/249 pistes/);
  assert.ok(read('sw.js').includes('hisn-data-6.js?v=2'));
});

test('Hisn : tous les 262 textes et tous les contextes ont une traduction française, empreintes audio exhaustives',()=>{
  const {run}=guide('#bibliotheque-douas');
  assert.deepEqual(JSON.parse(run(`JSON.stringify((()=>{
    const ids=new Set(),missing=[],contextMissing=[];
    for(const e of hisnEntries)for(const [,ss] of e[5])hisnWalk(ss,s=>{
      if(s[0]==='r')for(const [ar,phon,en,fr,times,id] of s[1]){ids.add(id);if(!fr?.trim())missing.push(id);}
      if(['i','n'].includes(s[0])&&s[3]&&!s[2]?.trim())contextMissing.push(e[0]);
    });
    return [ids.size,missing,contextMissing,hisnAllTracks.filter(n=>!hisnAudioManifest[n]),Object.keys(hisnAudioManifest).length];
  })())`)),[262,[],[],[],249]);
});

test('Hisn : le Wi-Fi doit être confirmé, aucun transfert automatique sur 4G ou économiseur',()=>{
  const {run,ids}=guide('#bibliotheque-douas');
  assert.equal(run("hisnNetwork({onLine:true,connection:{type:'wifi'}})"),'wifi');
  assert.equal(run("hisnNetwork({onLine:true,connection:{type:'cellular',effectiveType:'4g'}})"),'mobile');
  assert.equal(run("hisnNetwork({onLine:true,connection:{effectiveType:'4g'}})"),'unknown');
  assert.equal(run("hisnNetwork({onLine:true,connection:{type:'wifi',saveData:true}})"),'saving');
  assert.equal(run("hisnNetwork({onLine:false,connection:{type:'wifi'}})"),'offline');
  assert.equal(run("hisnNetwork({onLine:true})"),'unknown');
  assert.match(ids['hisn-auto-wifi'].textContent,/activé/);
});

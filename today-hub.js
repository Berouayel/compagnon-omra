function initTodayHub(){
  const el=id=>document.getElementById(id);
  const t=(fr,ar)=>document.documentElement.lang==='ar'?ar:fr;
  const node=(tag,value)=>{const n=document.createElement(tag);if(value!=null)n.textContent=value;return n;};
  const link=(name,url)=>{const a=node('a',name);a.href=url;if(/^https:/.test(url)){a.target='_blank';a.rel='noopener noreferrer';}return a;};
  const stamp=value=>new Intl.DateTimeFormat(t('fr-FR','ar-SA-u-nu-latn'),{timeZone:'Asia/Riyadh',calendar:'gregory',numberingSystem:'latn',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(value));
  const ui={el,t,node,link,stamp};
  const nearby=initNearby(ui),family=initFamily({...ui,nearby}),bulletin=initBulletin(ui);
  function render(){
    for(const n of document.querySelectorAll('#today-hub [data-fr]'))n.textContent=t(n.dataset.fr,n.dataset.ar);
    family.render();nearby.render();bulletin.render();
  }
  render();return {render,open:family.open,setVisible:nearby.setVisible,refresh:(force=false)=>{family.refresh();return bulletin.refresh(force);}};
}
const todayFreshMs=5*60000;
function todaySpotActive(spot,now=Date.now()){
  const measured=Date.parse(spot.measured);
  return Number.isFinite(spot.lat)&&Math.abs(spot.lat)<=90&&Number.isFinite(spot.lon)&&Math.abs(spot.lon)<=180&&
    measured>=now-todayFreshMs&&measured<=now+1000&&Date.parse(spot.expires)>now;
}
function createTodayMap({el,t,node,link}){
  let map=null,framing='',points=[],previousAnchor=null;
  const markers=new Map();
  function fit(group){
    if(!map||!points.length)return;
    const items=group?points.filter(p=>p.kind!=='place'):points.filter(p=>p.kind==='place'||p.anchor);
    if(items.length)map.fitBounds(items.map(p=>p.point),{padding:[32,32],maxZoom:16,animate:false});
  }
  el('map-group').onclick=()=>fit(true);
  return function show(items,anchor,key,visible){
    points=items;el('map-group').hidden=!items.some(i=>i.kind==='person'||i.kind==='alarm');
    if(!visible||typeof L==='undefined'){framing='';return;}
    if(!map){
      map=L.map(el('family-map'),{scrollWheelZoom:false}).setView(anchor,15);
      const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'});
      if(typeof IntersectionObserver==='undefined')tiles.addTo(map);
      else{
        const observer=new IntersectionObserver(entries=>{
          if(entries.some(entry=>entry.isIntersecting)){
            observer.disconnect();
            tiles.addTo(map);
          }
        },{rootMargin:'140px'});
        observer.observe(el('family-map'));
      }
    }
    map.invalidateSize({pan:false});
    const active=new Set();
    for(const item of items){
      active.add(item.id);
      let marker=markers.get(item.id);
      if(!marker){
        const size=item.kind==='place'?14:22;
        const icon=L.divIcon({className:'today-pin map-'+item.kind,iconSize:[size,size],iconAnchor:[size/2,size/2]});
        marker=L.marker(item.point,{icon,title:item.name,alt:item.name,zIndexOffset:item.kind==='place'?0:500}).addTo(map);
        marker.bindTooltip(node('span',item.name),{permanent:item.kind!=='place',direction:'top',offset:[0,-10]});
        markers.set(item.id,marker);
      }else marker.setLatLng(item.point);
      const signature=[item.name,item.detail,item.url,t('fr','ar')].join('|');
      if(marker.todayContent!==signature){
        marker.todayContent=signature;
        const box=node('div');box.append(node('strong',item.name),node('p',item.detail));
        if(item.url)box.append(link(item.kind==='place'?t('Voir le lieu','عرض المكان'):t('Itinéraire','الاتجاهات'),item.url));
        marker.setTooltipContent(node('span',item.name));marker.getElement().title=item.name;marker.getElement().setAttribute('aria-label',item.name);
        if(marker.getPopup())marker.setPopupContent(box);else marker.bindPopup(box);
      }
    }
    for(const [id,marker] of markers)if(!active.has(id)){marker.remove();markers.delete(id);}
    const moved=previousAnchor&&L.latLng(previousAnchor).distanceTo(anchor)>150;
    if(framing!==key||(moved&&!map.getBounds().contains(anchor))){
      framing=key;previousAnchor=anchor.slice();
      map.setView(anchor,15,{animate:false});fit(false);
    }
  };
}
function initNearby({el,t,node,link,stamp}){
  let origin=null,external=[],message=null,serial=0,group=[],own=null,selected='',visible=false,userWantsGPS=false;
  let watch=null,epoch=0,recenter=0,sourceKey='',lastExternalOrigin=null,expanded=false,alerts=[];
  const showMap=createTodayMap({el,t,node,link});
  const current=()=>visible&&!document.hidden;
  function pauseGPS(){
    epoch++;
    if(watch!==null){navigator.geolocation.clearWatch(watch);watch=null;}
  }
  function watchGPS(){
    if(!current()||watch!==null)return;
    const gps=navigator.geolocation;
    if(!gps){message=['Localisation indisponible.','تحديد الموقع غير متاح.'];render();return;}
    const token=++epoch;
    watch=gps.watchPosition(pos=>{
      if(token!==epoch)return;
      const now=Date.now(), timestamp=[pos.timestamp,pos.timestamp/1000,pos.timestamp*1000].find(n=>n>1e12&&n<=now+1000);
      const sample={lat:pos.coords.latitude,lon:pos.coords.longitude,accuracy:pos.coords.accuracy,measured:new Date(timestamp??now).toISOString(),expires:new Date(now+todayFreshMs).toISOString()};
      if(!todaySpotActive(sample))return;
      own=sample;message=null;render();
    },err=>{
      if(token!==epoch)return;
      if(err.code===1){pauseGPS();userWantsGPS=false;own=null;}
      message=err.code===1?['Localisation refusée. Autorisez-la dans les réglages du navigateur pour afficher votre point.','رُفض إذن الموقع. اسمح به في إعدادات المتصفح لعرض موقعك.']:['En attente du signal GPS.','بانتظار إشارة الموقع.'];render();
    },{enableHighAccuracy:true,maximumAge:15000,timeout:20000});
  }
  async function resume(){
    if(!current()){pauseGPS();return;}
    if(userWantsGPS){watchGPS();return;}
    try{const permission=await navigator.permissions?.query({name:'geolocation'});if(current()&&permission?.state==='granted')watchGPS();}catch{}
  }
  function setVisible(flag){visible=flag;resume();if(flag)render();}
  document.addEventListener('visibilitychange',()=>{resume();if(current())render();});
  window.setInterval(()=>{if(current())render();},20000);
  const distance=(a,b)=>{
    const r=Math.PI/180;
    const h=Math.sin((b[0]-a[0])*r/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin((b[1]-a[1])*r/2)**2;
    return 12742*Math.asin(Math.min(1,Math.sqrt(h)));
  };
  function render(){
    const list=el('near-list');list.replaceChildren();
    el('near-info').textContent=message?t(...message):'';
    el('near-external').hidden=!origin;el('near-more').hidden=true;
    const live=group.filter(s=>todaySpotActive(s));
    const me=own&&todaySpotActive(own)?own:live.find(s=>s.self);
    const others=live.filter(s=>!s.self);
    const alertPoints=alerts.filter(a=>Number.isFinite(a.lat)&&Number.isFinite(a.lon)&&Date.parse(a.created)>Date.now()-3600000);
    const focus=alertPoints.find(a=>'alert:'+a.id===selected)||live.find(s=>s.member===selected)||me||others[0]||alertPoints[0];
    const key=focus?(alertPoints.includes(focus)?'alert:'+focus.id:focus===me||focus.self?'self':focus.member):'preview';
    origin=focus?[focus.lat,focus.lon]:circuitPositions.millenniumTaiba;
    if(sourceKey!==key||(lastExternalOrigin&&distance(origin,lastExternalOrigin)>.1)){
      external=[];serial++;lastExternalOrigin=null;
    }
    if(sourceKey!==key)expanded=false;
    sourceKey=key;
    el('near-external').hidden=!focus;
    const named=focus?(key==='self'?t('moi','موقعي'):focus.name):'';
    el('map-status').textContent=(focus?t('Autour de ','بالقرب من ')+named+' · '+stamp(focus.measured):t('Aperçu autour du Grand Millennium Al Haram à Médine. Utilisez votre position pour voir vos alentours.','معاينة حول فندق جراند ميلينيوم الحرم بالمدينة. استخدم موقعك لعرض الأماكن القريبة منك.'))+' · '+others.length+' '+t('autre(s) téléphone(s) actif(s) · signal de moins de 5 min','من الهواتف الأخرى النشطة · إشارة خلال آخر 5 دقائق');
    const radius=Number(el('near-radius').value)||2;
    const catalog=tripDirectory.map(e=>({name:bilingual(e.name),point:e.address?.position||circuitPositions[e.id],url:tripUI.entryHash(e.id)})).filter(e=>e.point);
    const known=new Set();const rows=[];
    for(const place of [...catalog,...external]){
      const km=distance(origin,place.point);if(km>radius)continue;
      const dedup=place.name.toLowerCase().trim()+'|'+place.point.map(n=>n.toFixed(3)).join(',');
      if(!known.has(dedup)){known.add(dedup);rows.push({...place,km});}
    }
    rows.sort((a,b)=>a.km-b.km);
    const formatDistance=km=>km<1?Math.round(km*1000)+' m':km.toFixed(1)+' km';
    const pins=rows.map(r=>({id:'place:'+r.url,kind:'place',name:r.name,point:r.point,url:r.url,detail:formatDistance(r.km)}));
    for(const spot of [...(me?[me]:[]),...others]){
      const self=spot===me,point=[spot.lat,spot.lon];
      pins.push({id:self?'self':'member:'+spot.member,kind:self?'me':'person',anchor:spot===focus,point,
        name:self?t('Moi','أنا'):spot.name,detail:stamp(spot.measured)+(Number.isFinite(spot.accuracy)&&spot.accuracy<1000000?' · ± '+Math.round(spot.accuracy)+' m':''),
        url:self?null:'https://www.google.com/maps/dir/?api=1&destination='+point.join(',')});
    }
    for(const a of alertPoints){
      pins.push({id:'alert:'+a.id,kind:'alarm',point:[a.lat,a.lon],anchor:a===focus,name:a.name+' · '+t('Je suis perdu','أنا تائه'),
        detail:stamp(a.measured)+' · ± '+Math.round(a.accuracy)+' m',url:'https://www.google.com/maps/dir/?api=1&travelmode=walking&destination='+a.lat+','+a.lon});
    }
    showMap(pins,origin,[key,radius,recenter].join('/'),current());
    el('near-count').textContent=rows.length+' '+t('lieux dans le rayon choisi · distances à vol d’oiseau','مكانًا ضمن النطاق المحدد · مسافات بخط مستقيم');
    for(const [i,item] of rows.entries()){
      const li=node('li');li.hidden=i>=8&&!expanded;
      li.append(link(item.name,item.url),' · '+(item.km<1?Math.round(item.km*1000)+' m':item.km.toFixed(1)+' km'));list.append(li);
    }
    el('near-more').hidden=expanded||rows.length<=8;
  }
  el('near-more').onclick=()=>{expanded=true;for(const li of el('near-list').children)li.hidden=false;el('near-more').hidden=true;};
  el('near-radius').onchange=()=>{expanded=false;serial++;external=[];message=null;render();};
  el('near-locate').onclick=()=>{
    selected='';recenter++;userWantsGPS=true;message=null;watchGPS();render();
  };
  el('near-external').onclick=async()=>{
    if(!origin)return;
    lastExternalOrigin=origin.slice();
    const ticket=++serial,meters=Number(el('near-radius').value)*1000,area='(around:'+meters+','+origin.map(n=>n.toFixed(4)).join(',')+')';
    message=['Recherche dans OpenStreetMap…','جارٍ البحث في OpenStreetMap…'];render();
    try{
      const query='[out:json][timeout:20];nwr'+area+'[~"^(amenity|shop|tourism|historic|leisure|public_transport)$"~"."]["name"];out center;';
      const r=await fetch('https://overpass-api.de/api/interpreter',{method:'POST',body:new URLSearchParams({data:query}),referrerPolicy:'no-referrer',signal:AbortSignal.timeout(30000)});
      if(!r.ok)throw Error();const data=await r.json();if(!Array.isArray(data.elements)||data.remark)throw Error();
      if(ticket!==serial)return;external=data.elements.map(x=>({name:x.tags[t('name:fr','name:ar')]||x.tags.name,point:[x.lat??x.center?.lat,x.lon??x.center?.lon],url:'https://www.openstreetmap.org/'+x.type+'/'+x.id})).filter(x=>x.point.every(Number.isFinite));
      message=['Guide et lieux cartographiés par OpenStreetMap.','الدليل والأماكن المدرجة في OpenStreetMap.'];
    }catch{if(ticket!==serial)return;message=['OpenStreetMap indisponible. Les lieux du guide restent affichés.','خريطة OpenStreetMap غير متاحة. أماكن الدليل تبقى ظاهرة.'];}
    render();
  };
  function around(member){
    selected=member;recenter++;message=null;render();el('near-title').scrollIntoView({block:'start'});
  }
  return {render,around,setVisible,lastPosition:()=>own&&Date.now()-Date.parse(own.measured)<60000?own:null,alerts:items=>{alerts=items;render();},family:members=>{group=members;render();}};

}
function bulletinIncludes(item,period,now){
  const published=Date.parse(item.published),start=Date.parse(item.start),end=Date.parse(item.end);
  if(period==='next')return Number.isFinite(start)&&Number.isFinite(end)&&start<=now+48*3600000&&end>now;
  return (published>=now-86400000&&published<=now)||(start<=now&&end>now-86400000);
}
function stayRouteNotice(ui,data,route){
  const {node,t,link,stamp}=ui,box=node('div');
  if(!route)return box;
  const labels={medinaMakkah:['Médine → La Mecque','المدينة ← مكة'],medinaBadrMakkah:['Médine → Badr → La Mecque','المدينة ← بدر ← مكة'],makkahJeddah:['La Mecque → Djeddah','مكة ← جدة']};
  if(!labels[route])return box;
  box.append(node('strong',t(...labels[route])));
  const now=Date.now(),fresh=Number.isFinite(Date.parse(data?.checked))&&now-Date.parse(data.checked)<3*3600000;
  const covered=data?.routeCoverage==='cap-v1'&&data.sources?.some(s=>s.id==='cap'&&s.ok);
  const rows=(data?.items||[]).filter(e=>e.city===route&&e.kind==='warning'&&bulletinIncludes(e,'next',now));
  const label=!fresh?t('Collecte ancienne ou indisponible. Vérifiez auprès du NCM.','الرصد قديم أو غير متاح. راجع المركز الوطني للأرصاد.'):!covered?t('Couverture géographique non vérifiée pour ce trajet.','لم يتم التحقق من تغطية التنبيهات لهذا المسار.'):rows.length?t('Alertes recoupant le tracé dans les 48 h.','تنبيهات تتقاطع مع المسار خلال 48 ساعة.'):t('Aucune alerte géolocalisée recueillie sur ce tracé pour les 48 h.','لم يرد تنبيه محدد الموقع على هذا المسار خلال 48 ساعة.');
  box.append(node('p',label));
  for(const row of rows)box.append(node('p',(Array.isArray(row.title)?bilingual(row.title):row.title)+' · '+stamp(row.start)+' – '+stamp(row.end)));
  box.append(link(t('Vérifier au NCM','التحقق لدى الأرصاد'),'https://www.ncm.gov.sa/ar/early-warning'));return box;
}
function initBulletin({el,t,node,link,stamp}){
  let data=null,last=0,busy=false,failed=false;
  const cache='omra-bulletin-v1';
  try{data=JSON.parse(localStorage.getItem(cache));}catch{}
  const kinds={weather:['Météo','الطقس'],warning:['Alerte officielle','تنبيه رسمي'],closure:['Fermeture ou restriction','إغلاق أو تقييد'],opening:['Ouverture ou reprise','افتتاح أو استئناف'],transport:['Transport','النقل'],safety:['Sécurité et santé','السلامة والصحة'],event:['Événement','فعالية'],news:['Actualité','أخبار']};
  function render(){
    const time=Date.parse(data?.checked),old=!Number.isFinite(time)||Date.now()-time>3*3600000;
    el('bulletin-info').textContent=(data?t('Dernière collecte · ','آخر جمع · ')+stamp(time)+' · '+t('heure saoudienne','بتوقيت السعودية'):t('Collecte en cours ou indisponible.','جمع البيانات جارٍ أو غير متاح.'))+
      ((failed||old)&&data?' · '+t('Données à revérifier','بيانات تحتاج إلى تحديث'):'');
    if(data?.sources?.some(s=>!s.ok))el('bulletin-info').textContent+=' · '+t('Certaines sources sont indisponibles','بعض المصادر غير متاحة');
    el('brief-route-info').replaceChildren(stayRouteNotice({node,t,link,stamp},data,el('brief-route').value));
    const sources=el('bulletin-sources');sources.replaceChildren();
    for(const s of data?.sources??[]){const li=node('li');li.append(link(s.name,s.url),' · ',s.ok?t('consulté','تم التحقق'):t('indisponible','غير متاح'));sources.append(li);}
    const cards=el('bulletin-cities');cards.replaceChildren();
    for(const city of ['medina','makkah','jeddah']){
      const article=node('article');article.className='city-brief';
      article.append(node('h4',bilingual(guideCities[city].name)));
      for(const period of ['past','next']){
        const sub=node('details');sub.open=period==='next';
        sub.append(node('summary',period==='past'?t('Dernières 24 h','آخر 24 ساعة'):t('Prochaines 48 h','الـ48 ساعة القادمة')));
        const rows=(data?.items??[]).filter(x=>x.city===city&&bulletinIncludes(x,period,Date.now()))
          .sort((a,b)=>(b.kind==='warning')-(a.kind==='warning')||(period==='next'?Date.parse(a.start)-Date.parse(b.start):Date.parse(b.published||b.start)-Date.parse(a.published||a.start)));
        if(!rows.length)sub.append(node('p',t('Aucune annonce datée recueillie pour cette période.','لم يُجمع إعلان مؤرخ لهذه الفترة.')));
        for(const item of rows){
          const row=node('div');row.className='brief-item';const title=Array.isArray(item.title)?bilingual(item.title):item.title;
          row.append(node('strong',bilingual(kinds[item.kind]||kinds.news)),' · ',node('span',title));
          const meta=node('small');const dates=item.start&&item.end?stamp(item.start)+' – '+stamp(item.end):stamp(item.published);
          meta.append(dates+' · ',link(item.source,item.url));row.append(meta);sub.append(row);
        }
        article.append(sub);
      }
      cards.append(article);
    }
  }
  async function refresh(force=false){
    if(busy||document.hidden||navigator.onLine===false||(!force&&Date.now()-last<600000))return;busy=true;last=Date.now();
    try{
      let candidate;
      for(const url of ['https://raw.githubusercontent.com/Berouayel/compagnon-omra/rafik-bulletin/bulletin.json?slot='+Math.floor(Date.now()/300000),'https://api.github.com/repos/berouayel/compagnon-omra/contents/bulletin.json?ref=rafik-bulletin','./bulletin.json']){
        try {const r=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(10000)});if(!r.ok)continue;let value=await r.json();if(value?.encoding==='base64'&&typeof value.content==='string'){value=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(value.content.replace(/\s/g,'')),c=>c.charCodeAt(0))));}if(Array.isArray(value.items)&&Number.isFinite(Date.parse(value.checked))){if(!candidate||Date.parse(value.checked)>Date.parse(candidate.checked))candidate=value;else if(Date.parse(value.checked)===Date.parse(candidate.checked)&&value.manualReview){candidate={...candidate,items:[...candidate.items,...value.items.filter(x=>x.feed==='manual-ncm'&&!candidate.items.some(y=>y.url===x.url&&y.city===x.city))]};}if(Date.now()-Date.parse(value.checked)<3*3600000)break;}}catch{}
      }
      if(!candidate)throw Error();
      if(!data||Date.parse(candidate.checked)>=Date.parse(data.checked)){data=candidate;try{localStorage.setItem(cache,JSON.stringify(data));}catch{}}
      failed=false;
    }catch{failed=true;}finally{busy=false;render();}
  }
  el('brief-route').onchange=render;
  el('bulletin-refresh').onclick=()=>refresh(true);window.addEventListener('online',()=>refresh(true));document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});window.setInterval(()=>refresh(),600000);refresh();
  return {render,refresh};
}


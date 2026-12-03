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
  render();return {render,refresh:()=>{family.refresh();bulletin.refresh();}};
}
function initNearby({el,t,node,link,stamp}){
  let origin=null,external=[],message=null,serial=0;
  const distance=(a,b)=>{
    const r=Math.PI/180;
    const h=Math.sin((b[0]-a[0])*r/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin((b[1]-a[1])*r/2)**2;
    return 12742*Math.asin(Math.min(1,Math.sqrt(h)));
  };
  function render(){
    const list=el('near-list');list.replaceChildren();
    el('near-info').textContent=message?t(...message):'';
    el('near-external').hidden=!origin;el('near-more').hidden=true;
    if(!origin)return;
    const radius=Number(el('near-radius').value)||2;
    const catalog=tripDirectory.map(e=>({name:bilingual(e.name),point:e.address?.position||circuitPositions[e.id],url:tripUI.entryHash(e.id)})).filter(e=>e.point);
    const known=new Set();const rows=[];
    for(const place of [...catalog,...external]){
      const km=distance(origin,place.point);if(km>radius)continue;
      const dedup=place.name.toLowerCase().trim()+'|'+place.point.map(n=>n.toFixed(3)).join(',');
      if(!known.has(dedup)){known.add(dedup);rows.push({...place,km});}
    }
    rows.sort((a,b)=>a.km-b.km);
    el('near-count').textContent=rows.length+' '+t('lieux dans le rayon choisi · distances à vol d’oiseau','مكانًا ضمن النطاق المحدد · مسافات بخط مستقيم');
    for(const [i,item] of rows.entries()){
      const li=node('li');li.hidden=i>=8;
      li.append(link(item.name,item.url),' · '+(item.km<1?Math.round(item.km*1000)+' m':item.km.toFixed(1)+' km'));list.append(li);
    }
    el('near-more').hidden=rows.length<=8;
  }
  el('near-more').onclick=()=>{for(const li of el('near-list').children)li.hidden=false;el('near-more').hidden=true;};
  el('near-radius').onchange=()=>{serial++;external=[];message=null;render();};
  el('near-locate').onclick=()=>{
    if(!navigator.geolocation){message=['Localisation indisponible.','تحديد الموقع غير متاح.'];render();return;}
    message=['Recherche de votre position…','جارٍ تحديد موقعك…'];render();
    navigator.geolocation.getCurrentPosition(pos=>{origin=[pos.coords.latitude,pos.coords.longitude];external=[];serial++;message=null;render();},
      ()=>{message=['Localisation indisponible. Vérifiez l’autorisation du téléphone.','تعذّر تحديد الموقع. تحقق من إذن الهاتف.'];render();},{enableHighAccuracy:true,timeout:20000,maximumAge:30000});
  };
  el('near-external').onclick=async()=>{
    if(!origin)return;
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
  function around(point,name,time){
    serial++;external=[];origin=point;
    message=['Autour de '+name+' · position du '+stamp(time),'بالقرب من '+name+' · موقع بتاريخ '+stamp(time)];
    render();el('near-title').scrollIntoView({block:'start'});
  }
  return {render,around};
}
function bulletinIncludes(item,period,now){
  const published=Date.parse(item.published),start=Date.parse(item.start),end=Date.parse(item.end);
  if(period==='next')return Number.isFinite(start)&&Number.isFinite(end)&&start<=now+48*3600000&&end>now;
  return (published>=now-86400000&&published<=now)||(start<=now&&end>now-86400000);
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
    if(busy||document.hidden||(!force&&Date.now()-last<600000))return;busy=true;last=Date.now();
    try{
      let candidate;
      for(const url of ['https://raw.githubusercontent.com/Berouayel/compagnon-omra/rafik-bulletin/bulletin.json','./bulletin.json']){
        try {const r=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(10000)});if(!r.ok)continue;const value=await r.json();if(Array.isArray(value.items)&&Number.isFinite(Date.parse(value.checked))){candidate=value;break;}}catch{}
      }
      if(!candidate)throw Error();
      if(!data||Date.parse(candidate.checked)>=Date.parse(data.checked)){data=candidate;try{localStorage.setItem(cache,JSON.stringify(data));}catch{}}
      failed=false;
    }catch{failed=true;}finally{busy=false;render();}
  }
  el('bulletin-refresh').onclick=()=>refresh(true);window.addEventListener('online',()=>refresh(true));window.setInterval(()=>refresh(),600000);refresh();
  return {render,refresh};
}

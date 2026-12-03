const familyApi='https://hvepavqknzwvkihjzklp.supabase.co/rest/v1/';
const familyKey='sb_publishable_-WN67T9KTYUeQAnfSRj_Hg_KGzXD0cn';
function initFamily(ui) {
  const {el,t,node,button,link,stamp}=ui;
  const key='omra-family-1';
  const valid=value=>/^[0-9a-f]{64}$/.test(value||'');
  const random=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('');
  let state={};
  try { state=JSON.parse(localStorage.getItem(key))||{}; } catch {}
  const invitation=location.hash.match(/^#famille\/([a-f0-9]{64})$/)?.[1];
  if(invitation) history.replaceState(null,'','#aujourdhui');
  let pending=invitation!==state.room?invitation:null;
  const save=()=>localStorage.setItem(key,JSON.stringify(state));
  let people=[],spots=[],plans=[],watch=null,lastSent=0,map,layer,boundsKey='',busy=false,seq=0;
  let refreshAgain=false;
  let statusPair=null,inFlight=Promise.resolve(),seen='';
  const day=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Riyadh'}).format(new Date());
  const active=()=>valid(state.room)&&valid(state.writer)&&Boolean(state.name);
  const notice=pair=>{statusPair=pair;el('family-message').textContent=pair?t(...pair):'';};
  const error=()=>notice(['Synchronisation indisponible. Réessayez avec une connexion.','تعذّرت المزامنة. حاول عند توفر الاتصال.']);
  async function api(table,method='GET',data,query='') {
    const res=await fetch(familyApi+table+query,{method,cache:'no-store',referrerPolicy:'no-referrer',
      headers:{apikey:familyKey,'x-omra-room':state.room,'x-omra-member':state.writer,
      ...(data?{'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'}:{})},
      ...(data?{body:JSON.stringify(data)}:{})});
    if(!res.ok) throw Error(String(res.status));
    return method==='GET'?res.json():null;
  }
  async function sync(){
    if(!active()||document.hidden)return;
    if(busy){refreshAgain=true;return;}
    busy=true; const room=state.room;
    try {
      if(state.stopPending) await clearRemote();
      const [p,s,a]=await Promise.all([api('omra_people','GET',null,'?select=name,member&order=joined_at'),
        api('omra_positions','GET',null,'?select=member,lat,lon,accuracy,measured,expires'),
        api('omra_plans','GET',null,'?select=member,body&day=eq.'+day())]);
      if(state.room!==room)return;
      people=p;spots=s;plans=a;seen=stamp(new Date());draw();
      if(statusPair?.[0].startsWith('Synchronisation indisponible'))notice(null);
    }catch{error();}finally{busy=false;if(refreshAgain){refreshAgain=false;sync();}}
  }
  async function clearRemote(){
    await api('omra_positions','DELETE',null,'?member=eq.'+state.member);
    state.stopPending=false;save();
  }
  function stop(){
    if(watch!==null)navigator.geolocation.clearWatch(watch);
    watch=null;seq++;state.until=0;state.stopPending=true;save();draw();
    inFlight=inFlight.catch(()=>{}).then(clearRemote).then(()=>sync()).catch(error);
  }
  function start(){
    if(!navigator.geolocation){notice(['Géolocalisation indisponible.','تحديد الموقع غير متاح.']);return;}
    if(watch!==null||!active())return;
    if(!(state.until>Date.now()))state.until=Date.now()+8*3600000;
    state.stopPending=false;save();const token=++seq;lastSent=0;
    watch=navigator.geolocation.watchPosition(pos=>{
      if(token!==seq)return;
      if(Date.now()>=state.until){stop();return;}
      if(Date.now()-lastSent<12000)return;
      lastSent=Date.now();
      const received=Date.now();
      const samples=[pos.timestamp,pos.timestamp/1000,pos.timestamp*1000];
      const measured=samples.find(n=>Number.isFinite(n)&&n>received-60000&&n<=received+1000)??received;
      const accuracy=Number.isFinite(pos.coords.accuracy)&&pos.coords.accuracy>=0?Math.min(1000000,pos.coords.accuracy):1000000;
      const data={lat:pos.coords.latitude,lon:pos.coords.longitude,accuracy,measured:new Date(measured).toISOString(),expires:new Date(state.until).toISOString()};
      inFlight=inFlight.catch(()=>{}).then(async()=>{if(token===seq){await api('omra_positions','POST',data);await sync();}}).catch(error);
    },e=>{if(e.code===1) stop();notice(e.code===1?['Autorisez la localisation dans les réglages de ce site.','اسمح بتحديد الموقع في إعدادات هذا الموقع.']:['En attente du signal GPS. Gardez l’application visible.','بانتظار إشارة الموقع. أبقِ التطبيق ظاهرًا.']);},{enableHighAccuracy:true,maximumAge:10000,timeout:25000});
    draw();
  }
  async function join(){
    const name=el('family-name').value.trim().slice(0,40);
    if(!name){el('family-name').focus();return;}
    const previous=state;
    if(active()&&pending&&pending!==state.room){
      if(!confirm(t('Quitter votre groupe pour rejoindre celui de cette invitation ?','هل تريد مغادرة مجموعتك والانضمام إلى مجموعة الدعوة؟')))return;
      try{await leave(false);}catch{error();return;}
    }
    state={room:pending||state.room||random(),writer:state.writer||random(),name};
    try{
      const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(state.writer));
      state.member=Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('');
      await api('omra_people','POST',{name});save();pending=null;notice(null);render();await sync();
    }catch{state=active()&&previous.room===state.room?previous:{};error();}
  }
  async function leave(ask=true){
    if(ask&&!confirm(t('Quitter le groupe et retirer vos données partagées ?','هل تريد مغادرة المجموعة وحذف بياناتك المشتركة؟')))return;
    if(watch!==null)navigator.geolocation.clearWatch(watch);
    watch=null;seq++;await inFlight.catch(()=>{});
    await api('omra_people','DELETE',null,'?member=eq.'+state.member);
    state={};save();people=[];spots=[];plans=[];seen='';notice(null);render();
  }
  const colors=['#185b81','#924018','#187047','#704094','#94671b','#1d6870','#913653'];
  function draw(){
    if(!active())return;
    el('family-sharing').textContent=watch!==null?t('Arrêter le partage','إيقاف المشاركة'):t('Partager ma position · 8 h','مشاركة موقعي · 8 ساعات');
    el('family-sync').textContent=seen?t('Groupe actualisé à ','آخر تحديث للمجموعة ')+seen:'';
    const list=el('family-people'),proposalList=el('family-proposals');list.replaceChildren();proposalList.replaceChildren();
    const current=spots.filter(s=>Date.parse(s.expires)>Date.now());
    if(current.length&&!map&&typeof L!=='undefined'){
      map=L.map(el('family-map'),{scrollWheelZoom:false});L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);layer=L.layerGroup().addTo(map);
    }
    el('family-map').hidden=!current.length;
    layer?.clearLayers();const points=[];
    people.forEach((p,i)=>{
      const spot=current.find(s=>s.member===p.member),row=node('li');
      const name=node('strong',p.name);name.style.color=colors[i%colors.length];row.append(name);
      if(spot){
        const point=[spot.lat,spot.lon];points.push(point);
        row.append(' · '+stamp(spot.measured)+' · ± '+(spot.accuracy===1000000?'?':Math.round(spot.accuracy))+' m · ',link(t('Rejoindre','الاتجاهات'),'https://www.google.com/maps/dir/?api=1&destination='+point.join(',')));
        const near=node('button',t('Lieux proches','الأماكن القريبة'));near.type='button';near.className='btn';near.onclick=()=>ui.nearby.around(point,p.name,spot.measured);row.append(' ',near);
        if(layer)L.circleMarker(point,{color:colors[i%colors.length],radius:9,fillOpacity:.85}).bindTooltip(node('span',p.name)).addTo(layer);
      }else row.append(' · '+t('Position non partagée','الموقع غير مشارك'));
      list.append(row);
      const plan=plans.find(x=>x.member===p.member);
      if(plan){const li=node('li');li.append(node('strong',p.name),' · ',plan.body);proposalList.append(li);}
    });
    if(points.length&&map){map.invalidateSize();const k=points.map(p=>p.map(n=>n.toFixed(3)).join(',')).join('|');if(k!==boundsKey){map.fitBounds(points,{maxZoom:16,padding:[20,20]});boundsKey=k;}}
    if(!plans.length)proposalList.append(node('li',t('Aucune proposition pour aujourd’hui.','لا توجد مقترحات لليوم.')));
  }
  function render(){
    const joined=active()&&!pending;
    el('family-join').hidden=joined;el('family-group').hidden=!joined;
    el('family-join-button').textContent=pending?t('Rejoindre la famille','الانضمام للعائلة'):t('Créer mon groupe familial','إنشاء مجموعة العائلة');
    notice(statusPair);if(joined)draw();
  }
  el('family-join-button').onclick=join;
  el('family-invite').onclick=async()=>{
    const url=location.origin+location.pathname+'#famille/'+state.room;
    try{if(navigator.share)await navigator.share({title:'Rafik el Omra',url});else await navigator.clipboard.writeText(url);
      notice([navigator.share?'Invitation partagée.':'Lien privé copié.',navigator.share?'تمت مشاركة الدعوة.':'تم نسخ الرابط الخاص.']);}
    catch(e){if(e.name!=='AbortError')window.prompt(t('Copier ce lien privé','انسخ الرابط الخاص'),url);}
  };
  el('family-sharing').onclick=()=>watch!==null?stop():start();
  el('family-exit').onclick=()=>leave().catch(error);
  el('family-submit').onclick=async()=>{
    const body=el('family-plan').value.trim();if(!body){el('family-plan').focus();return;}
    try{await api('omra_plans','POST',{body,day:day()});el('family-plan').value='';await sync();notice(['Programme partagé avec la famille.','تمت مشاركة البرنامج مع العائلة.']);}catch{error();}
  };
  const refresh=()=>{if(!active()||pending)return;if(watch!==null&&Date.now()>=state.until)stop();else if(state.until>Date.now()&&watch===null)start();sync();};
  window.setInterval(refresh,20000);window.addEventListener('online',refresh);document.addEventListener('visibilitychange',refresh);
  render();refresh();return {render,refresh};
}

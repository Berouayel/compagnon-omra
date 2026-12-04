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
  let people=[],spots=[],plans=[],watch=null,lastSent=0,busy=false,seq=0;
  let refreshAgain=false,joining=false,leaving=false,starting=false,lastFix=0,probing=false;
  const gpsOptions={enableHighAccuracy:true,maximumAge:0,timeout:25000};
  const enabled=()=>state.shareAlways===true||state.until>Date.now();
  const firstFix=()=>new Promise(resolve=>{
    if(!navigator.geolocation){resolve({unavailable:true});return;}
    navigator.geolocation.getCurrentPosition(pos=>resolve({pos}),err=>resolve({err}),gpsOptions);
  });
  let statusPair=null,inFlight=Promise.resolve(),repair=Promise.resolve(),seen='';
  const day=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Riyadh'}).format(new Date());
  const active=()=>valid(state.room)&&valid(state.writer)&&Boolean(state.name);
  const notice=pair=>{statusPair=pair;el('family-message').textContent=pair?t(...pair):'';};
  const error=()=>notice(['Synchronisation indisponible. Réessayez avec une connexion.','تعذّرت المزامنة. حاول عند توفر الاتصال.']);
  const alarm=initFamilyAlarm(ui,()=>active()&&!pending&&!leaving?state:null,api);
  const stay=initStay(ui,()=>active()&&!pending?state:null,api);
  async function api(table,method='GET',data,query='',prefer='resolution=merge-duplicates,return=minimal') {
    const res=await fetch(familyApi+table+query,{method,cache:'no-store',referrerPolicy:'no-referrer',
      headers:{apikey:familyKey,'x-omra-room':state.room,'x-omra-member':state.writer,
      ...(data?{'Content-Type':'application/json',Prefer:prefer}:{})},
      ...(data?{body:JSON.stringify(data)}:{})});
    if(!res.ok) throw Error(String(res.status));
    return method==='GET'?res.json():null;
  }
  async function sync(){
    if(!active()||leaving||document.hidden)return;
    if(busy){refreshAgain=true;return;}
    busy=true; const room=state.room;
    try {
      if(state.stopPending) await clearRemote();
      const [p,s,a]=await Promise.all([api('omra_people','GET',null,'?select=name,member&order=joined_at'),
        api('omra_positions','GET',null,'?select=member,lat,lon,accuracy,measured,expires'),
        api('omra_plans','GET',null,'?select=member,body&day=eq.'+day())]);
      if(state.room!==room||leaving)return;
      // A returning phone may have outlived the server's inactive-membership retention.
      if(!p.some(person=>person.member===state.member)){
        repair=api('omra_people','POST',{name:state.name});await repair;
        if(state.room!==room||leaving)return;
        p.push({member:state.member,name:state.name});
      }
      people=p;spots=s;plans=a;seen=stamp(new Date());draw();
      if(statusPair?.[0].startsWith('Synchronisation indisponible'))notice(null);
    }catch{error();}finally{busy=false;if(refreshAgain){refreshAgain=false;sync();}}
  }
  async function clearRemote(){
    await api('omra_positions','DELETE',null,'?member=eq.'+state.member);
    if(state.stopPending){state.stopPending=false;save();}
  }
  function stop(){
    if(watch!==null)navigator.geolocation.clearWatch(watch);
    watch=null;seq++;starting=false;probing=false;state.shareAlways=false;state.until=0;state.stopPending=true;spots=spots.filter(s=>s.member!==state.member);save();draw();
    inFlight=inFlight.catch(()=>{}).then(clearRemote).then(()=>sync()).catch(error);
  }
  function receivedFix(pos,token){
    if(token!==seq||!enabled()||document.hidden)return;
    const now=Date.now();
    const samples=[pos.timestamp,pos.timestamp/1000,pos.timestamp*1000];
    const measured=samples.find(n=>Number.isFinite(n)&&n>1e12&&n<=now+1000)??now;
    if(now-measured>60000||now-lastSent<12000)return;
    lastFix=now;lastSent=now;
    const accuracy=Number.isFinite(pos.coords.accuracy)&&pos.coords.accuracy>=0?Math.min(1000000,pos.coords.accuracy):1000000;
    const expires=state.shareAlways?now+900000:Math.min(state.until,now+900000);
    if(measured>=expires)return;
    const data={lat:pos.coords.latitude,lon:pos.coords.longitude,accuracy,measured:new Date(measured).toISOString(),expires:new Date(expires).toISOString()};
    inFlight=inFlight.catch(()=>{}).then(async()=>{
      if(token!==seq||!enabled())return;
      await api('omra_positions','POST',data);
      if(token===seq){notice(null);await sync();}
    }).catch(()=>{if(token===seq){lastSent=lastFix=0;error();}});
  }
  function gpsError(err,token){
    if(token!==seq)return;
    if(err.code===1){
      stop();notice(['Localisation refusée. Vous pouvez l’autoriser dans les réglages du site, puis réactiver le partage.','رُفض إذن الموقع. يمكنك السماح به في إعدادات الموقع ثم تفعيل المشاركة.']);
    }else notice(['En attente du signal GPS. Gardez l’application visible.','بانتظار إشارة الموقع. أبق التطبيق ظاهرا.']);
  }
  function start(initial){
    if(!active()||!enabled()||pending||starting||watch!==null)return;
    if(!navigator.geolocation){notice(['Géolocalisation indisponible.','تحديد الموقع غير متاح.']);return;}
    const token=++seq;lastSent=lastFix=0;starting=true;
    if(initial)initial.then(fix=>{
      if(token!==seq)return;
      if(fix.err?.code===1)gpsError(fix.err,token);
      else if(fix.pos)receivedFix(fix.pos,token);
    });
    starting=false;
    if(document.hidden)return;
    watch=navigator.geolocation.watchPosition(pos=>receivedFix(pos,token),err=>gpsError(err,token),gpsOptions);
    draw();
  }
  function enable(initial){
    state.shareAlways=true;state.until=0;state.stopPending=false;save();notice(null);draw();start(initial);
  }
  function renew(){
    if(probing||watch===null||Date.now()-lastFix<60000)return;
    const token=seq;probing=true;
    firstFix().then(result=>{
      if(token!==seq)return;
      probing=false;
      if(result.pos)receivedFix(result.pos,token);
      else if(result.err)gpsError(result.err,token);
    });
  }
  async function join(share){
    if(joining)return;
    const name=el('family-name').value.trim().slice(0,40);
    if(!name){el('family-name').focus();return;}
    const previous=state;
    if(active()&&pending&&pending!==state.room){
      if(!confirm(t('Quitter votre groupe pour rejoindre celui de cette invitation ?','هل تريد مغادرة مجموعتك والانضمام إلى مجموعة الدعوة؟')))return;
      try{await leave(false);}catch{error();return;}
    }
    joining=true;
    const initial=share?firstFix():null;
    state={room:pending||state.room||random(),writer:state.writer||random(),name};
    try{
      const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(state.writer));
      state.member=Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('');
      await api('omra_people','POST',{name});save();pending=null;notice(null);render();if(share)enable(initial);await sync();alarm.refresh();
    }catch{state=active()&&previous.room===state.room?previous:{};error();}finally{joining=false;}
  }
  async function leave(ask=true){
    if(ask&&!confirm(t('Quitter le groupe et retirer vos données partagées ?','هل تريد مغادرة المجموعة وحذف بياناتك المشتركة؟')))return;
    leaving=true;
    if(watch!==null)navigator.geolocation.clearWatch(watch);
    watch=null;seq++;starting=false;probing=false;
    try{await Promise.allSettled([inFlight,repair]);await api('omra_people','DELETE',null,'?member=eq.'+state.member);}
    finally{leaving=false;}
    state={};save();people=[];spots=[];plans=[];seen='';notice(null);render();
  }
  const colors=['#185b81','#924018','#187047','#704094','#94671b','#1d6870','#913653'];
  function draw(){
    if(!active())return;
    el('family-sharing').textContent=enabled()?t('Arrêter le partage','إيقاف المشاركة'):t('Activer le partage continu','تفعيل المشاركة المستمرة');
    el('family-extend').hidden=!(state.until>Date.now()&&!state.shareAlways);
    el('family-mode').textContent=state.shareAlways?t('Partage activé jusqu’à votre arrêt. Il reprend à la réouverture de l’application.','المشاركة مستمرة حتى توقفها، وتستأنف عند فتح التطبيق.'):enabled()?t('Partage temporaire en cours.','المشاركة المؤقتة مفعلة.'):t('Le partage familial est désactivé sur cet appareil.','المشاركة العائلية متوقفة على هذا الجهاز.');
    el('family-sync').textContent=seen?t('Groupe actualisé à ','آخر تحديث للمجموعة ')+seen:'';
    const list=el('family-people'),proposalList=el('family-proposals');list.replaceChildren();proposalList.replaceChildren();
    const current=spots.filter(s=>Date.parse(s.expires)>Date.now());
    ui.nearby.family(people.flatMap(p=>{
      const spot=current.find(s=>s.member===p.member);
      return spot&&!(p.member===state.member&&state.stopPending)?[{...spot,name:p.name,self:p.member===state.member}]:[];
    }));
    people.forEach((p,i)=>{
      const spot=current.find(s=>s.member===p.member),row=node('li');
      const name=node('strong',p.name);name.style.color=colors[i%colors.length];row.append(name);
      if(spot){
        const point=[spot.lat,spot.lon];
        row.append(' · '+(todaySpotActive(spot)?'':t('Dernière position connue · ','آخر موقع معروف · '))+stamp(spot.measured)+' · ± '+(spot.accuracy===1000000?'?':Math.round(spot.accuracy))+' m · ',link(t('Rejoindre','الاتجاهات'),'https://www.google.com/maps/dir/?api=1&destination='+point.join(',')));
        const near=node('button',t('Lieux proches','الأماكن القريبة'));near.type='button';near.className='btn';near.onclick=()=>ui.nearby.around(p.member);if(todaySpotActive(spot))row.append(' ',near);
      }else row.append(' · '+t('Position non partagée','الموقع غير مشارك'));
      list.append(row);
      const plan=plans.find(x=>x.member===p.member);
      if(plan){const li=node('li'),use=node('button',t('Organiser cette sortie','تنظيم هذا الخروج'));use.className='btn';use.type='button';use.onclick=()=>stay.propose(plan.body);li.append(node('strong',p.name),' · ',plan.body,' ',use);proposalList.append(li);}
    });
    stay.setMembers(people);
    if(!plans.length)proposalList.append(node('li',t('Aucune proposition pour aujourd’hui.','لا توجد مقترحات لليوم.')));
  }
  function render(){
    const joined=active()&&!pending;
    el('family-join').hidden=joined;el('family-group').hidden=!joined;
    el('family-join-button').textContent=pending?t('Rejoindre et partager ma position','الانضمام ومشاركة موقعي'):t('Créer le groupe et partager ma position','إنشاء المجموعة ومشاركة موقعي');
    alarm.draw();notice(statusPair);if(joined)draw();else {ui.nearby.family([]);stay.setMembers([]);}stay.render();
  }
  el('family-join-button').onclick=()=>join(true);
  el('family-join-only').onclick=()=>join(false);
  el('family-invite').onclick=async()=>{
    const url=location.origin+location.pathname+'#famille/'+state.room;
    try{if(navigator.share)await navigator.share({title:document.title,url});else await navigator.clipboard.writeText(url);
      notice([navigator.share?'Invitation partagée.':'Lien privé copié.',navigator.share?'تمت مشاركة الدعوة.':'تم نسخ الرابط الخاص.']);}
    catch(e){if(e.name!=='AbortError')window.prompt(t('Copier ce lien privé','انسخ الرابط الخاص'),url);}
  };
  el('family-sharing').onclick=()=>enabled()?stop():enable(firstFix());
  el('family-extend').onclick=()=>enable();
  el('family-exit').onclick=()=>leave().catch(error);
  el('family-submit').onclick=async()=>{
    const body=el('family-plan').value.trim();if(!body){el('family-plan').focus();return;}
    try{await api('omra_plans','POST',{body,day:day()});el('family-plan').value='';await sync();notice(['Programme partagé avec la famille.','تمت مشاركة البرنامج مع العائلة.']);}catch{error();}
  };
  const refresh=()=>{
    if(!active()||pending||document.hidden||joining||leaving)return;
    if(enabled()){
      if(watch===null)start();else renew();
    }else if(watch!==null||state.until>0)stop();
    alarm.refresh();sync();
  };
  window.addEventListener('storage',event=>{
    if(event.key!==key)return;
    let next;
    try{next=JSON.parse(event.newValue)||{};}catch{return;}
    const changedRoom=state.room!==next.room;
    if(changedRoom||state.shareAlways!==next.shareAlways||state.until!==next.until){
      if(watch!==null)navigator.geolocation.clearWatch(watch);
      watch=null;seq++;starting=false;probing=false;
      if(changedRoom){people=[];spots=[];plans=[];seen='';}
    }
    state=next;render();refresh();
  });
  window.addEventListener('pageshow',refresh);
  window.setInterval(refresh,20000);window.addEventListener('online',refresh);document.addEventListener('visibilitychange',()=>{if(!document.hidden)lastFix=0;refresh();});
  render();refresh();return {render,refresh,open:stay.open};
}


function initFamilyAlarm(ui,session,api){
  const {el,t,node,link,stamp}=ui;
  let identity='',rows=[],lastDraw='',busy=false,inFlight=false,pending=false,ctx=null;
  let message=null,activation=null,localRequest='',settingsBusy=false,networkUncertain=false;
  const heard=new Set(),muted=new Set(),timers=new Map();
  const get=(key)=>{try{return localStorage.getItem(key);}catch{return null;}};
  const put=(key,value)=>{try{if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value);}catch{}};
  const registered=()=>Boolean(identity&&get('omra-alarm-ready')===identity);
  const pref=()=>registered()&&pushSupported()&&Notification.permission==='granted';
  const pushSupported=()=>'Notification' in window&&'serviceWorker' in navigator&&'PushManager' in window;
  function notify(pair){message=pair;el('alarm-status').textContent=pair?t(...pair):'';}
  function setting(pair){activation=pair;el('alarm-setup-status').textContent=pair?t(...pair):'';}
  const request=async(op,data={},s=session())=>{
    if(!s)throw Error('group');
    const res=await fetch(familyApi.replace('/rest/v1/','/functions/v1/family-alarm'),{method:'POST',cache:'no-store',
      headers:{apikey:familyKey,'Content-Type':'application/json','x-omra-room':s.room,'x-omra-member':s.writer},
      referrerPolicy:'no-referrer',body:JSON.stringify({op,...data})});
    if(!res.ok)throw Error(String(res.status));return res.json();
  };
  function unlock(){
    try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
      if(!ctx)ctx=new Audio();if(ctx.state==='suspended')ctx.resume().catch(()=>{});
    }catch{}
  }
  function tone(){
    if(!ctx||ctx.state!=='running')return;
    try{for(const [i,hz] of [740,990,740].entries()){
      const osc=ctx.createOscillator(),gain=ctx.createGain(),start=ctx.currentTime+i*.23;
      osc.frequency.value=hz;gain.gain.setValueAtTime(.001,start);gain.gain.exponentialRampToValueAtTime(.16,start+.03);
      gain.gain.exponentialRampToValueAtTime(.001,start+.19);osc.connect(gain);gain.connect(ctx.destination);osc.start(start);osc.stop(start+.2);
    }}catch{}
  }
  function silence(id){if(timers.has(id))clearInterval(timers.get(id));timers.delete(id);}
  function ring(row){
    if(document.hidden||row.member===session()?.member||heard.has(row.id)||muted.has(row.id))return;
    heard.add(row.id);
    if(!pref()&&!get('omra-alarm-sound'))return;
    tone();navigator.vibrate?.([240,120,240]);
    let repeats=0;timers.set(row.id,setInterval(()=>{
      if(document.hidden||muted.has(row.id)||++repeats>3){silence(row.id);return;}tone();
    },2500));
  }
  function draw(){
    const s=session(),key=s?s.room+s.member:'';
    if(key!==identity){
      identity=key;rows=[];heard.clear();muted.clear();for(const id of timers.keys())silence(id);
      localRequest='';networkUncertain=false;notify(null);setting(null);lastDraw='';
    }
    el('alarm-send').disabled=busy;el('alarm-shortcut').disabled=busy;el('alarm-enable').hidden=!s;el('alarm-disable').hidden=!s||(!registered()&&!get('omra-alarm-sound'));
    el('alarm-enable').textContent=pref()?t('Vérifier la sonnerie','اختبار الرنين'):t('Activer les notifications et la sonnerie','تفعيل الإشعارات والرنين');
    el('alarm-join').hidden=Boolean(s);
    el('alarm-setup-status').textContent=activation?t(...activation):pref()?t('Notifications activées sur ce téléphone.','الإشعارات مفعّلة على هذا الهاتف.'):'';
    el('alarm-status').textContent=message?t(...message):'';
    const active=rows.filter(x=>Date.parse(x.created)>Date.now()-3600000);
    const signature=JSON.stringify([identity,active,[...muted],networkUncertain,document.documentElement.lang]);
    if(signature===lastDraw)return;lastDraw=signature;
    ui.nearby.alerts(active);
    const box=el('alarm-inbox'),wasHidden=box.hidden;box.replaceChildren();box.hidden=!active.length;
    const own=active.find(x=>x.member===s?.member);
    el('alarm-send').hidden=Boolean(own);
    const button=(label,fn)=>{const b=node('button',label);b.type='button';b.className='btn';b.onclick=fn;return b;};
    for(const row of active){
      const mine=row.member===s.member,card=node('article');
      card.append(node('h3',mine?t('Ma famille a été alertée dans le guide','نُشر تنبيهي في دليل العائلة'):row.name+' · '+t('Je suis perdu','أنا تائه')),
        node('p',stamp(row.created)+' · '+t('heure saoudienne','بتوقيت السعودية')));
      if(networkUncertain)card.append(node('p',t('Dernières informations reçues. Connexion à vérifier.','آخر معلومات مستلمة. تحقّق من الاتصال.')));
      if(Number.isFinite(row.lat)&&Number.isFinite(row.lon)){
        card.append(node('p',t('Position relevée à','تم تحديد الموقع في')+' '+stamp(row.measured)+' · ± '+Math.round(row.accuracy)+' m'),
          link(t('Voir la position sur la carte','عرض الموقع على الخريطة'),'https://www.google.com/maps/search/?api=1&query='+row.lat+','+row.lon),
          node('span',' · '),link(t('Rejoindre à pied','الاتجاهات مشيًا'),'https://www.google.com/maps/dir/?api=1&travelmode=walking&destination='+row.lat+','+row.lon));
      }else card.append(node('p',t('Position GPS en attente.','في انتظار موقع GPS.')));
      const actions=node('div');actions.className='row';
      if(Number.isFinite(row.lat)&&Number.isFinite(row.lon))actions.append(button(t('Voir sur la carte familiale','عرض على خريطة العائلة'),()=>{setPanel('today');ui.nearby.around('alert:'+row.id);}));
      if(mine){
        actions.append(button(t('Actualiser ma position','تحديث موقعي'),()=>locate(row.id,s)),button(t('Réessayer les notifications','إعادة محاولة إرسال الإشعارات'),()=>send(row.id)),
          button(t('On m’a retrouvé','تم العثور عليّ'),async()=>{
            try{await request('resolve',{id:row.id},s);if(session()!==s)return;localRequest='';rows=rows.filter(x=>x.id!==row.id);notify(['Alerte clôturée.','أُغلِق التنبيه.']);draw();refresh();}
            catch{if(session()===s)notify(['Clôture impossible. Vérifiez la connexion.','تعذّر إغلاق التنبيه. تحقّق من الاتصال.']);}
          }));
      }else if(!muted.has(row.id)){
        actions.append(button(t('Couper cette sonnerie','إسكات هذا التنبيه'),()=>{silence(row.id);muted.add(row.id);draw();}));
      }
      card.append(actions);box.append(card);ring(row);
    }
    if(wasHidden&&active.length&&location.hash==='#alerte')box.scrollIntoView({block:'start'});
    for(const id of timers.keys())if(!active.some(x=>x.id===id))silence(id);
  }
  async function refresh(){
    const s=session();draw();if(!s||document.hidden)return;
    if(inFlight){pending=true;return;}inFlight=true;
    try{
      const data=await api('omra_alerts','GET',null,'?select=id,member,name,created,lat,lon,accuracy,measured&order=created.desc');
      if(s===session()){rows=data;networkUncertain=false;draw();}
    }catch{if(s===session()){networkUncertain=true;draw();}}finally{inFlight=false;if(pending){pending=false;refresh();}}
  }
  function gps(){
    return new Promise(resolve=>{
      if(!navigator.geolocation){resolve(null);return;}
      let watch=null,done=false;
      const cached=()=>{
        const p=ui.nearby.lastPosition();
        return p?{timestamp:Date.parse(p.measured),coords:{latitude:p.lat,longitude:p.lon,accuracy:p.accuracy}}:null;
      };
      const finish=position=>{
        if(done)return;done=true;clearTimeout(timer);
        if(watch!==null)navigator.geolocation.clearWatch(watch);
        resolve(position);
      };
      const timer=setTimeout(()=>finish(cached()),16000);
      const options={enableHighAccuracy:true,maximumAge:15000,timeout:14000};
      const failed=err=>{if(err?.code===1){finish(null);return;}const last=cached();if(last)finish(last);};
      try{
        navigator.geolocation.getCurrentPosition(finish,failed,options);
        if(!done&&navigator.geolocation.watchPosition)watch=navigator.geolocation.watchPosition(finish,failed,options);
      }catch{finish(cached());}
    });
  }
  async function locate(id,s,fix=gps()){
    const p=await fix;if(session()!==s)return;
    if(!p){notify(['Alerte active. Position indisponible. Autorisez le GPS puis touchez « Actualiser ma position ».','التنبيه نشط. الموقع غير متاح. اسمح بتحديد الموقع ثم اضغط «تحديث موقعي».']);return;}
    const ts=[p.timestamp,p.timestamp/1000,p.timestamp*1000].find(n=>n>1e12&&n<=Date.now()+30000)??Date.now();
    if(Date.now()-ts>300000){notify(['Position trop ancienne. Actualisez votre position.','الموقع قديم. حدّث موقعك.']);return;}
    try{await request('fix',{id,lat:p.coords.latitude,lon:p.coords.longitude,accuracy:p.coords.accuracy,measured:new Date(ts).toISOString()},s);await refresh();}
    catch{if(session()===s)notify(['Position non transmise. Actualisez-la avec une connexion.','لم يُرسل الموقع. أعد المحاولة عند الاتصال.']);}
  }
  async function send(existing){
    if(navigator.onLine===false){
      notify(['Alerte NON envoyée : aucune connexion. Rétablissez Internet et réessayez, ou contactez un proche par un autre moyen.','لم يُرسل التنبيه: لا يوجد اتصال. أعد الاتصال وحاول مجددًا أو اطلب المساعدة بطريقة أخرى.']);
      el('alarm-status').scrollIntoView({block:'nearest'});
      return;
    }
    const s=session();if(!s){location.hash='groupe';return;}
    if(busy)return;
    if(!existing&&!confirm(t('Alerter votre famille et partager votre position actuelle ?','هل تريد تنبيه عائلتك ومشاركة موقعك الحالي؟')))return;
    busy=true;el('alarm-send').disabled=true;el('alarm-shortcut').disabled=true;
    const id=existing||localRequest||crypto.randomUUID();localRequest=id;
    const fix=gps();notify(['Envoi de l’alerte à la famille…','جارٍ إرسال التنبيه إلى العائلة…']);
    if(!existing)el('alarm-status').scrollIntoView({block:'nearest'});
    try{
      const result=await request('start',{id},s);if(s!==session())return;
      localRequest='';
      notify(result.enabled?[('Alerte publiée. Notifications acceptées par le service : '+result.accepted+' / '+result.enabled+'.'),('نُشر التنبيه. الإشعارات التي قبلتها الخدمة: '+result.accepted+' / '+result.enabled+'.')]:['Alerte publiée dans le guide. Aucun autre téléphone inscrit aux notifications.','نُشر التنبيه في الدليل. لم يسجّل أي هاتف آخر للإشعارات.']);
      refresh();await locate(result.id,s,fix);
    }catch(e){if(s===session())notify(e.message==='429'?['Patientez une minute avant une nouvelle alerte.','انتظر دقيقة قبل إرسال تنبيه جديد.']:['Envoi non confirmé. Vérifiez la connexion et réessayez.','لم يتأكد الإرسال. تحقّق من الاتصال وأعد المحاولة.']);}
    finally{busy=false;draw();}
  }
  el('alarm-send').onclick=()=>send();
  el('alarm-shortcut').onclick=()=>{
    if(el('alarm-send').hidden){
      location.hash='alerte';
      el('alarm-inbox').scrollIntoView({block:'start'});
    }else send();
  };
  el('alarm-enable').onclick=async()=>{
    const s=session();if(!s||settingsBusy)return;settingsBusy=true;unlock();tone();put('omra-alarm-sound','1');
    try{
      if(!pushSupported()){setting(['Sonnerie activée dans le guide ouvert. Sur iPhone, ajoutez le guide à l’écran d’accueil et ouvrez-le depuis son icône.','الرنين مفعّل عند فتح الدليل. على آيفون أضف الدليل إلى الشاشة الرئيسية وافتحه من أيقونته.']);return;}
      if(await Notification.requestPermission()!=='granted'){setting(['Notifications désactivées dans les réglages du téléphone. La sonnerie du guide ouvert reste disponible.','الإشعارات غير مفعّلة في الإعدادات. يبقى الرنين متاحًا عند فتح الدليل.']);return;}
      const reg=await navigator.serviceWorker.ready,{key}=await request('config',{},s);
      const bytes=Uint8Array.from(atob(key.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
      const subscription=await reg.pushManager.getSubscription()||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bytes});
      if(s!==session())return;
      await request('register',{endpoint:subscription.endpoint},s);
      if(s===session()){put('omra-alarm-ready',identity);setting(['Notifications et sonnerie activées.','تم تفعيل الإشعارات والرنين.']);}
    }catch{if(s===session())setting(['Notifications non confirmées. Vérifiez les autorisations puis réessayez.','لم يتأكد تفعيل الإشعارات. تحقّق من الأذونات وأعد المحاولة.']);}
    finally{settingsBusy=false;draw();}
  };
  el('alarm-disable').onclick=async()=>{
    const s=session();if(!s||settingsBusy)return;settingsBusy=true;
    try{if(registered())await request('disable',{},s);if(s!==session())return;
      put('omra-alarm-ready',null);put('omra-alarm-sound',null);for(const id of timers.keys())silence(id);
      setting(['Notifications et sonnerie désactivées.','تم إيقاف الإشعارات والرنين.']);
    }catch{setting(['Désactivation non confirmée. Réessayez avec une connexion.','لم يتأكد إيقاف الإشعارات. أعد المحاولة عند الاتصال.']);}
    finally{settingsBusy=false;draw();}
  };
  document.addEventListener('pointerdown',()=>{if(pref()||get('omra-alarm-sound'))unlock();});
  navigator.serviceWorker?.addEventListener('message',e=>{
    if(e.data?.type==='omra-alarm-open')location.hash='alerte';
    if(e.data?.type==='omra-alarm'||e.data?.type==='omra-alarm-open')refresh();
  });
  window.addEventListener('online',refresh);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
  return {draw,refresh};
}

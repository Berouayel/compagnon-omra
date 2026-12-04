function initQibla({el,t}){
  const locations={
    med:circuitPositions.millenniumTaiba,
    mek:circuitPositions.fairmont,
    jeddah:circuitPositions.shafii,
    casa:[33.5731,-7.5898]
  };
  const place=el('qibla-place'), compass=el('qibla-compass');
  let gps=null, gpsMessage=null, compassMessage=null, heading=null;
  let gpsRequest=0, compassRequest=0, active=false, timer;

  function render(){
    const [lat,lon]=place.value==='gps'&&gps?gps.point:(locations[place.value]||locations.med);
    const [kaabaLat,kaabaLon]=circuitPositions.haram;
    const distance=111000*Math.hypot(lat-kaabaLat,(lon-kaabaLon)*Math.cos(kaabaLat*Math.PI/180));
    const uncertain=distance<Math.max(25,place.value==='gps'?(gps?.accuracy||0)*2:0);
    const value=Math.round(adhan.Qibla(new adhan.Coordinates(lat,lon)))%360;
    el('qibla-arrow').hidden=uncertain;
    el('qibla-arrow').style.transform='rotate('+(value-(heading??0))+'deg)';
    el('qibla-north').style.transform='rotate('+(-(heading??0))+'deg)';
    el('qibla-bearing').textContent=uncertain
      ?t(['Direction incertaine à cet emplacement. Dans le Haram, orientez-vous vers la Kaaba ou suivez les rangs.',
          'الاتجاه غير مؤكد في هذا الموقع. في الحرم توجّه إلى الكعبة أو اتبع صفوف المصلين.'])
      :value+'° '+t(['depuis le nord vrai','من الشمال الجغرافي']);
    compass.textContent=active?t(['Arrêter la boussole','إيقاف البوصلة']):t(['Activer la boussole','تفعيل البوصلة']);
    compass.setAttribute('aria-pressed',String(active));
    el('qibla-status').textContent=[gpsMessage,compassMessage].filter(Boolean).map(t).join(' ');
    el('qibla-hint').textContent=heading===null
      ?t(['Schéma orienté au nord. Activez la boussole pour orienter la flèche avec le téléphone.',
          'المخطط موجّه نحو الشمال. فعّل البوصلة لتحريك السهم مع الهاتف.'])
      :t(['Gardez le téléphone à plat. La boussole est indicative.',
          'ضع الهاتف بشكل أفقي. اتجاه البوصلة تقريبي.']);
  }

  function orientation(event){
    const upright=![90,-90,180,270].includes(window.screen?.orientation?.angle??window.orientation);
    const flat=Math.abs(event.beta??0)<25&&Math.abs(event.gamma??0)<25;
    if(!upright||!flat){
      if(heading!==null){heading=null;render();}
      return;
    }
    const webkit=Number.isFinite(event.webkitCompassHeading)&&event.webkitCompassAccuracy!==-1;
    const absolute=event.absolute||event.type==='deviceorientationabsolute';
    const next=webkit?event.webkitCompassHeading:absolute&&Number.isFinite(event.alpha)?360-event.alpha:null;
    if(next===null)return;
    clearTimeout(timer);
    const rounded=Math.round(next)%360;
    if(heading===rounded)return;
    heading=rounded;
    compassMessage=null;
    render();
  }

  function stop(message=null){
    compassRequest++;
    if(!active&&!message)return;
    active=false;
    heading=null;
    clearTimeout(timer);
    window.removeEventListener('deviceorientationabsolute',orientation);
    window.removeEventListener('deviceorientation',orientation);
    compassMessage=message;
    render();
  }

  compass.addEventListener('click',async()=>{
    if(active){stop();return;}
    const failure=['Boussole indisponible. Utilisez l’angle par rapport au nord.',
      'البوصلة غير متاحة. استخدم الزاوية من الشمال.'];
    const device=window.DeviceOrientationEvent;
    if(!device){stop(failure);return;}
    const request=++compassRequest;
    try{
      if(device.requestPermission&&await device.requestPermission(true)!=='granted'){
        if(request===compassRequest)stop(failure);
        return;
      }
    }catch{if(request===compassRequest)stop(failure);return;}
    if(request!==compassRequest||!el('qibla').open||el('today-panel').hidden)return;
    active=true;
    compassMessage=['Tenez le téléphone à plat, en mode portrait.','ضع الهاتف مستويًا مع إبقاء الشاشة في الوضع الطولي.'];
    window.addEventListener('deviceorientationabsolute',orientation);
    window.addEventListener('deviceorientation',orientation);
    timer=setTimeout(()=>stop(failure),6500);
    render();
  });

  place.addEventListener('change',()=>{
    gpsRequest++;
    gpsMessage=null;
    el('qibla-gps').disabled=false;
    render();
  });
  el('qibla-gps').addEventListener('click',()=>{
    const button=el('qibla-gps');
    const request=++gpsRequest;
    const unavailable=()=>{
      if(request!==gpsRequest)return;
      button.disabled=false;
      gpsMessage=['Position indisponible. Utilisez le repère d’une ville.','الموقع غير متاح. اختر إحدى المدن.'];
      render();
    };
    if(!navigator.geolocation){unavailable();return;}
    button.disabled=true;
    gpsMessage=['Recherche de la position GPS…','جارٍ تحديد الموقع…'];
    render();
    navigator.geolocation.getCurrentPosition(({coords})=>{
      if(request!==gpsRequest)return;
      const {latitude,longitude,accuracy}=coords;
      if(![latitude,longitude,accuracy].every(Number.isFinite)){unavailable();return;}
      gps={point:[latitude,longitude],accuracy};
      el('qibla-gps-option').hidden=false;
      place.value='gps';
      gpsMessage=['Position GPS · précision ± '+Math.round(accuracy)+' m.',
        'الموقع الحالي · الدقة ± '+Math.round(accuracy)+' م.'];
      button.disabled=false;
      render();
    },unavailable,{enableHighAccuracy:true,maximumAge:10000,timeout:10000});
  });
  el('qibla').addEventListener('toggle',()=>{if(!el('qibla').open)stop();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  return {render,stop};
}

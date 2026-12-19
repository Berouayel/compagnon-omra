function initGoogleCrowd({el, t}) {
  const panel=el('google-crowd');
  const city=el('google-crowd-city');
  const button=el('google-crowd-load');
  const chart=el('google-crowd-chart');
  const status=el('google-crowd-status');
  const demo= ['localhost','127.0.0.1'].includes(location.hostname)
    &&new URLSearchParams(location.search).get('google-maps-demo')==='1';
  const demoInput=el('google-crowd-demo-key');
  el('google-crowd-demo').hidden=!demo;
  // A live deployment uses a browser key restricted to the Rafik origin and required APIs.
  el('google-crowd-controls').hidden=!demo&&!panel.dataset.browserKey;

  const mosques={
    makkah:{query:'Masjid al-Haram, Makkah, Saudi Arabia',center:[21.4225,39.8262]},
    madinah:{query:'Al-Masjid an-Nabawi, Madinah, Saudi Arabia',center:[24.4686,39.6112]}
  };
  const messages={
    key:['Saisissez la clé de démonstration Google Maps.','أدخل مفتاح خرائط Google التجريبي.'],
    loading:['Chargement de la courbe Google Maps…','جارٍ تحميل منحنى خرائط Google…'],
    noData:['Courbe indisponible pour cette mosquée.','المنحنى غير متاح لهذا المسجد.'],
    failed:['Chargement indisponible. La fiche Google Maps reste accessible ci-dessous.','تعذّر التحميل. يمكن فتح صفحة خرائط Google أدناه.']
  };
  const placeIds=new Map();
  let currentStatus=null;
  function render() {
    status.hidden=!currentStatus;
    status.textContent=currentStatus?t(messages[currentStatus]):'';
  }
  function show(message) {
    currentStatus=message;
    render();
  }

  async function placesLibrary(key) {
    if(!window.google?.maps?.importLibrary){
      const script=document.createElement('script');
      const url=new URL('https://maps.googleapis.com/maps/api/js');
      url.search=new URLSearchParams({key,v:'weekly',loading:'async',callback:'rafikGoogleMapsReady',
        language:t(['fr','ar']),region:'SA'});
      script.src=url.href;
      script.async=true;
      await new Promise((resolve,reject)=>{
        const timer=setTimeout(()=>finish(false),12000);
        function finish(ready){
          clearTimeout(timer);
          delete window.rafikGoogleMapsReady;
          if(ready)resolve();
          else {script.remove();reject(new Error('Google Maps SDK unavailable'));}
        }
        window.rafikGoogleMapsReady=()=>finish(true);
        script.onerror=()=>finish(false);
        document.head.append(script);
      });
    }
    return window.google.maps.importLibrary('places');
  }

  async function findPlace(Place, key){
    if(placeIds.has(key))return placeIds.get(key);
    const {query,center:[lat,lng]}=mosques[key];
    const restriction={north:lat+0.003,south:lat-0.003,east:lng+0.003,west:lng-0.003};
    const {places}=await Place.searchByText({textQuery:query,fields:['id'],includedType:'mosque',
      useStrictTypeFiltering:true,locationRestriction:restriction,maxResultCount:1});
    const id=places[0]?.id;
    if(id)placeIds.set(key,id);
    return id;
  }

  async function renderWidget(id){
    const widget=document.createElement('gmp-place-details');
    const request=document.createElement('gmp-place-details-place-request');
    const name=document.createElement('gmp-place-name');
    const curve=document.createElement('gmp-place-popular-times');
    request.place=id;
    widget.append(request,name,curve);
    return new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>finish(false),12000);
      function finish(ready){
        clearTimeout(timer);
        if(ready)resolve(curve.rendered===true);
        else reject(new Error('Google Maps widget unavailable'));
      }
      widget.addEventListener('gmp-load',()=>finish(true),{once:true});
      widget.addEventListener('gmp-error',()=>finish(false),{once:true});
      chart.replaceChildren(widget);
    });
  }

  city.addEventListener('change',()=>{chart.replaceChildren();show(null);});
  button.addEventListener('click',async()=>{
    const key=(demo?demoInput.value:panel.dataset.browserKey)?.trim();
    if(!key){show('key');return;}
    if(!navigator.onLine){show('failed');return;}
    city.disabled=button.disabled=true;
    chart.replaceChildren();
    show('loading');
    try{
      const {Place}=await placesLibrary(key);
      const id=await findPlace(Place,city.value);
      const rendered=id&&await renderWidget(id);
      if(!rendered)chart.replaceChildren();
      show(rendered?null:'noData');
    }catch{
      chart.replaceChildren();
      show('failed');
    }finally{
      city.disabled=button.disabled=false;
    }
  });
  return {render};
}

const circuitPositions = {
  airport:[24.55411,39.71452],
  millenniumTaiba:[24.4721169,39.613273],
  nabawi:[24.46865,39.61117],
  ghamama:[24.46581,39.60696],
  sira:[24.46584,39.60941],
  ijabah:[24.47196,39.61844],
  quba:[24.43927,39.61710],
  jumua:[24.44550,39.61533],
  qiblatayn:[24.48416,39.57881],
  trench:[24.47710,39.59511],
  baniHaram:[24.47315,39.59728],
  uhud:[24.50386,39.61173],
  miqat:[24.41374,39.54281],
  badrMosque:[23.77519,38.79351],
  badrMartyrs:[23.77198,38.78973],
  fairmont:[21.41805,39.82557],
  kingGate:[21.42114,39.82588],
  haram:[21.42254,39.82619],
  safa:[21.42183,39.82749],
  marwa:[21.42524,39.82726],
  hira:[21.45670,39.86830],
  quranMuseum:[21.45646,39.86959],
  hiraCave:travelPlaces.hiraCave.map.split(',').map(Number),
  thawr:[21.37253,39.85534],
  thawrCave:travelPlaces.thawrCave.map.split(',').map(Number),
  arafat:[21.35487,39.98413],
  muzdalifah:[21.38622,39.91247],
  mina:[21.41350,39.89300],
  bayah:[21.42472,39.86749],
  hudaybiyyah:[21.44208,39.62573],
  babMakkah:[21.48526,39.19270],
  shafii:[21.48670,39.18860],
  nassif:[21.48470,39.18750],
  teamlab:[21.49480,39.18325],
  islamicArts:[21.55619,39.18479],
  tayebat:[21.58063,39.17655],
  aquarium:[21.57229,39.10937],
  corniche:[21.59554,39.10554],
  rahma:[21.64871,39.10083],
  jeddahAirport:[21.670232,39.150579],
  baylasun:[22.40200,39.08100],
  rabigh:[22.79736,38.94978],
  yanbu:[24.07899,38.05997]
};

const circuitStages = [
  {name:['Médine · centre','المدينة · الوسط'],color:'#285a8c',traceCount:2},
  {name:['Quba et Uhud','قباء وأُحد'],color:'#a1343c',traceCount:2},
  {name:['Miqat et Badr','الميقات وبدر'],color:'#9a5313'},
  {name:['Fairmont et Haram','فيرمونت والحرم'],color:'#276049'},
  {name:['Hira','حراء'],color:'#71509e'},
  {name:['Thawr','ثور'],color:'#3b4b82'},
  {name:['Mina et Arafat','منى وعرفات'],color:'#8b3c69'},
  {name:['Djeddah · Al-Balad','جدة · البلد'],color:'#136b73',traceCount:3},
  {name:['Djeddah · Corniche et aéroport','جدة · الكورنيش والمطار'],color:'#346d5d',traceCount:2}
].map((stage,index)=>({...globalJourney[index],...stage}));
circuitStages.push({
  name:['Détours côtiers','محطات ساحلية إضافية'],color:'#69552a',
  stops:['baylasun','rabigh','yanbu'],
  routes:['jeddahYanbuMedina','jeddahRabighMedina']
});

const circuitOverview = {
  millenniumTaiba:['Médine · Grand Millennium Al Haram','المدينة · جراند ميلينيوم الحرم'],
  badrMartyrs:['Badr','بدر'],
  fairmont:['La Mecque','مكة'],
  babMakkah:['Djeddah','جدة'],
  jeddahAirport:['Aéroport JED','مطار جدة']
};

const circuitPriorities = new Set(['uhud','badrMartyrs','hiraCave','thawrCave']);

const travelSafety = {
  intro:[
    'Informations vérifiées jusqu’au 28 novembre 2026. Des incidents ont touché les abords de La Mecque, Djeddah et la région de Médine.',
    'آخر مراجعة للمعلومات في 28 نوفمبر 2026. سُجّلت حوادث في محيط مكة المكرمة وجدة ومنطقة المدينة المنورة.'
  ],
  events:[
    {date:['23 novembre 2020','23 نوفمبر 2020'],text:[
      'Une frappe a provoqué un incendie dans un dépôt de carburant à Djeddah, sans victime signalée.',
      'تسبّبت ضربة في حريق في مستودع للوقود بجدة دون تسجيل إصابات.'
    ],sources:[[['Ministère saoudien de l’Énergie','وزارة الطاقة السعودية'],'https://www.spa.gov.sa/2160811']]},
    {date:['Mars 2022','مارس 2022'],text:[
      'Une frappe a touché le dépôt d’Aramco à Djeddah et des drones ont également touché la raffinerie de Yanbu.',
      'أصابت ضربة مستودع أرامكو في جدة، وأصابت طائرات مسيّرة أيضًا مصفاة ينبع.'
    ],sources:[
      [['Reuters · Djeddah','رويترز · جدة'],'https://www.euronews.com/2022/03/26/yemen-security-saudi'],
      [['Reuters · Yanbu','رويترز · ينبع'],'https://www.yahoo.com/news/saudi-led-coalition-says-four-235220149.html']
    ]},
    {date:['15 octobre et 5 novembre 2026','15 أكتوبر و5 نوفمبر 2026'],text:[
      'La coalition a annoncé des interceptions de missiles dans la région de Médine ou en direction de celle-ci.',
      'أعلن التحالف اعتراض صواريخ في منطقة المدينة المنورة أو كانت متجهة نحوها.'
    ],sources:[
      [['Communiqué du 15 octobre','بيان 15 أكتوبر'],'https://www.spa.gov.sa/ar/N2702090'],
      [['Communiqué du 5 novembre','بيان 5 نوفمبر'],'https://spa.gov.sa/N2718824']
    ]},
    {date:['24 octobre 2026','24 أكتوبر 2026'],text:[
      'Des fragments de missiles interceptés sont tombés au wadi Al-Mughammis près de La Mecque. Des débris sont aussi tombés à Djeddah, à Taïf et à Masturah, dans le secteur de Rabigh.',
      'سقطت أجزاء من صواريخ جرى اعتراضها في وادي المغمّس قرب مكة، وسقطت شظايا أيضًا في جدة والطائف ومستورة بمحافظة رابغ.'
    ],sources:[[['Défense civile saoudienne','الدفاع المدني السعودي'],'https://www.spa.gov.sa/ar/N2709290']]},
    {date:['9 novembre 2026','9 نوفمبر 2026'],text:[
      'Une attaque attribuée aux Houthis a provoqué un incendie limité sur l’oléoduc Est–Ouest dans la région de Médine. Les autorités n’ont signalé aucune victime.',
      'تسبّب هجوم نُسب إلى الحوثيين في حريق محدود في خط أنابيب شرق–غرب بمنطقة المدينة المنورة. ولم تُبلِغ السلطات عن إصابات أو وفيات.'
    ],sources:[[['Lettre saoudienne au Conseil de sécurité','رسالة سعودية إلى مجلس الأمن'],'https://digitallibrary.un.org/record/4132750']]},
    {date:['25 novembre 2026','25 نوفمبر 2026'],text:[
      'La coalition a annoncé avoir intercepté un drone près du port islamique de Djeddah. Elle n’a signalé aucun blessé civil dû aux débris.',
      'أعلن التحالف اعتراض طائرة مسيّرة قرب ميناء جدة الإسلامي، وأفاد بأن سقوط الشظايا لم يُصب أي مدني.'
    ],sources:[[['Communiqué de la coalition','بيان التحالف'],'https://spa.gov.sa/fr/w2736477']]}
  ],
  advice:[
    'Les sources consultées ne font état d’aucun impact direct confirmé sur le Haram ou la mosquée du Prophète. Le 20 novembre, France Diplomatie recommandait d’éviter les abords des ports de la mer Rouge. Le 25 novembre, la Belgique déconseillait les voyages non essentiels vers l’Arabie saoudite. Consultez les avis actualisés et vérifiez vos vols avant le départ.',
    'لم تذكر المصادر التي راجعناها أي إصابة مباشرة مؤكّدة للمسجد الحرام أو المسجد النبوي. وفي 20 نوفمبر أوصت الخارجية الفرنسية بتجنّب محيط موانئ البحر الأحمر. وفي 25 نوفمبر نصحت بلجيكا بتجنّب السفر غير الضروري إلى السعودية. راجعوا أحدث الإرشادات وتحقّقوا من رحلاتكم قبل السفر.'
  ],
  sources:[
    [['Avis de France Diplomatie','إرشادات الخارجية الفرنسية'],'https://www.diplomatie.gouv.fr/fr/information-par-pays/arabie-saoudite/dernieres-minutes-et-alertes'],
    [['Avis des Affaires étrangères belges','إرشادات الخارجية البلجيكية'],'https://diplomatie.belgium.be/fr/pays/arabie-saoudite/voyager-en-arabie-saoudite-conseils-aux-voyageurs/derniere-mise-jour-en-arabie-saoudite']
  ]
};

function createCircuitMap({byId,bilingual,numeral,visitLink,directionsFor,openPlace,
  visitAccessCard,arrivalCard,placeDuaCard,reviewCard,visitReviews,visitOnSite,addressCard,nearbyAddressButton,openAddresses}) {
  const tabs=byId('circuit-map-tabs');
  const mapElement=byId('circuit-map');
  const status=byId('circuit-map-status');
  const stages=[...circuitStages,...Object.entries(guideCities).map(([id,city])=>({
    addressCity:id,name:city.map,color:city.color,addresses:goodAddresses.filter(address=>address.city===id)
  }))];
  const addressPins=new Map();
  const points=new Map();
  for (const stage of circuitStages) {
    for (const id of stage.stops) {
      if (!points.has(id)) points.set(id,{number:points.size+1,color:stage.color});
    }
  }
  // The hotel is the anchor for the Haram visit as well as the arrival point.
  points.get('fairmont').color=circuitStages[3].color;
  let selection=-1;
  let map;
  let paths;
  let markers;
  let tilesUnavailable=false;
  let mapUnavailable=false;
  let viaBadr=true;

  function renderSafety() {
    byId('travel-safety-intro').textContent=bilingual(travelSafety.intro);
    byId('travel-safety-events').replaceChildren(...travelSafety.events.map(event=>{
      const item=document.createElement('li');
      const date=document.createElement('time');
      date.textContent=bilingual(event.date);
      item.append(date,' · ',bilingual(event.text));
      for (const source of event.sources) item.append(' ',visitLink(...source));
      return item;
    }));
    byId('travel-safety-advice').textContent=bilingual(travelSafety.advice);
    byId('travel-safety-links').replaceChildren(...travelSafety.sources.map(source=>visitLink(...source)));
  }

  function renderActions() {
    const stage=stages[selection];
    const actions=byId('circuit-map-actions');
    if (stage?.addressCity) {
      const button=document.createElement('button');
      button.type='button';
      button.className='btn';
      button.textContent=bilingual(['Voir la liste des bonnes adresses','عرض قائمة العناوين']);
      button.addEventListener('click',()=>openAddresses(stage.addressCity));
      actions.replaceChildren(button);
      return;
    }
    const ids=stage?.routes??['medinaBadrMakkah','makkahJeddah','jeddahAirport'];
    const links=ids.map(id=>{
      const route=travelRoutes[id];
      return visitLink(route.title,directionsFor(route),true);
    });
    if (!stage||stage.routes.includes('medinaMakkah')) {
      const option=document.createElement('button');
      option.type='button';
      option.className='btn';
      function updateOption() {
        option.textContent=bilingual(viaBadr?['Afficher le trajet direct sur la carte','عرض المسار المباشر على الخريطة']:
          ['Afficher le trajet via Badr sur la carte','عرض المسار عبر بدر على الخريطة']);
      }
      option.addEventListener('click',()=>{
        viaBadr=!viaBadr;
        updateOption();
        if (map) drawRoutes();
      });
      updateOption();
      links.unshift(option);
    }
    actions.replaceChildren(...links);
  }

  function renderStatus() {
    status.hidden=!mapUnavailable&&!tilesUnavailable;
    status.textContent=bilingual(mapUnavailable?[
      'La carte interactive est indisponible. Les itinéraires Google Maps restent accessibles.',
      'الخريطة التفاعلية غير متاحة. لا تزال المسارات متاحة على خرائط Google.'
    ]:[
      'Le fond de carte est indisponible. Les repères, le tracé et les liens Google Maps restent accessibles.',
      'خلفية الخريطة غير متاحة. لا تزال العلامات وخط المسار وروابط خرائط Google متاحة.'
    ]);
  }

  function placePopup(id) {
    const site=travelPlaces[id];
    const popup=document.createElement('div');
    const title=document.createElement('strong');
    const read=document.createElement('button');
    popup.dir=document.documentElement.dir;
    popup.className='circuit-popup';
    title.textContent=bilingual(site.name);
    read.type='button';
    read.className='btn';
    read.textContent=bilingual(['Lire la fiche','قراءة بطاقة المعلم']);
    read.addEventListener('click',()=>{
      map.closePopup();
      openPlace(id);
    });
    popup.append(title);
    const placePrayer=placeDuaCard(id,true);
    if (placePrayer) popup.append(placePrayer);
    const salatNote=salatPlaceCard(id);
    if (salatNote) popup.append(salatNote);
    popup.append(visitAccessCard(id));
    const arrival=arrivalCard(id);
    if (arrival) popup.append(arrival);
    popup.append(reviewCard(id),visitReviews(id,true),visitOnSite(id),read);
    const nearby=nearbyAddressButton(id);
    if (nearby) popup.append(' ',nearby);
    return popup;
  }

  function drawMarkers() {
    if (!map) return;
    markers.clearLayers();
    addressPins.clear();
    const mapSize=map.getSize();
    const popupWidth=Math.max(160,Math.min(312,mapSize.x-56));
    const popupOptions={
      className:'circuit-place-popup',minWidth:Math.min(225,popupWidth),maxWidth:popupWidth,
      maxHeight:Math.max(116,mapSize.y-86),autoPanPadding:[10,16]
    };
    const stage=stages[selection];
    if (stage?.addressCity) {
      for (const address of stage.addresses) {
        const kind=guideKinds[address.kinds[0]];
        const badge=document.createElement('span');
        badge.textContent=kind.mark;
        badge.style.setProperty('--marker',kind.color);
        const name=bilingual(address.name);
        const marker=L.marker(address.position,{
          title:name,alt:name,icon:L.divIcon({
            className:'circuit-pin address-pin',html:badge,iconSize:[30,30],iconAnchor:[15,15],popupAnchor:[0,-15]
          })
        }).addTo(markers);
        marker.bindPopup(()=>addressCard(address,true),popupOptions);
        addressPins.set(address.id,marker);
      }
      return;
    }
    const overview=selection===-1&&map.getZoom()<12;
    const ids=overview?Object.keys(circuitOverview):selection===-1?
      [...points.keys()]:[...new Set([...stage.stops,...stage.routes.flatMap(id=>travelRoutes[id].stops)])];
    for (const id of ids) {
      const point=points.get(id);
      const name=bilingual(travelPlaces[id].name);
      const priority=circuitPriorities.has(id);
      const size=priority||overview?32:27;
      const badge=document.createElement('span');
      badge.textContent=numeral(point.number);
      badge.style.setProperty('--marker',point.color);
      const marker=L.marker(circuitPositions[id],{
        title:name,alt:name,zIndexOffset:priority?100:0,
        icon:L.divIcon({
          className:'circuit-pin'+(priority?' priority':''),
          html:badge,iconSize:[size,size],iconAnchor:[size/2,size/2],popupAnchor:[0,-size/2]
        })
      }).addTo(markers);
      marker.bindPopup(()=>placePopup(id),popupOptions);
      if (overview) marker.bindTooltip(bilingual(circuitOverview[id]),{permanent:true,direction:'bottom',offset:[0,size/2]});
    }
  }

  function drawRoutes() {
    const stage=stages[selection];
    paths.clearLayers();
    if (stage?.addressCity) {
      map.fitBounds(L.latLngBounds(stage.addresses.map(address=>address.position)),
        {padding:[31,31],maxZoom:17,animate:false});
      drawMarkers();
      return;
    }
    const ids=stage?stage.routes.slice(0,stage.traceCount??1):['medinaBadrMakkah','makkahJeddah','jeddahAirport'];
    const bounds=L.latLngBounds(stage?stage.stops.map(id=>circuitPositions[id]):Object.keys(circuitOverview).map(id=>circuitPositions[id]));
    for (const id of ids) {
      const variant=id==='medinaBadrMakkah'&&!viaBadr?'medinaMakkah':id;
      const stops=travelRoutes[variant].stops.map(stop=>circuitPositions[stop]);
      const trace=roadTraces[variant]?.points;
      L.polyline(trace??stops,{
        color:stage?.color??(id==='makkahJeddah'?'#136b73':'#9a5313'),
        weight:4,dashArray:trace?undefined:'6 7',opacity:0.92,interactive:false
      }).addTo(paths);
      for (const point of trace??stops) bounds.extend(point);
    }
    map.fitBounds(bounds,{padding:[31,31],maxZoom:17,animate:false});
    drawMarkers();
  }

  function selectStage(index) {
    selection=index;
    Array.from(tabs.children).forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index+1)));
    renderActions();
    if (map) drawRoutes();
  }

  function showAddresses(city,id) {
    selectStage(stages.findIndex(stage=>stage.addressCity===city));
    const address=goodAddresses.find(entry=>entry.id===id);
    if (map&&address) {
      map.setView(address.position,17,{animate:false});
      addressPins.get(id)?.openPopup();
    }
  }

  function translate() {
    const all={name:['Vue d’ensemble','نظرة عامة']};
    tabs.replaceChildren(...[all,...stages].map((stage,index)=>{
      const button=document.createElement('button');
      button.type='button';
      button.setAttribute('aria-pressed',String(index===selection+1));
      if (stage.color) {
        const dot=document.createElement('span');
        dot.className='circuit-swatch';
        dot.style.setProperty('--marker',stage.color);
        dot.setAttribute('aria-hidden','true');
        button.append(dot);
      }
      button.append(bilingual(stage.name));
      button.addEventListener('click',()=>selectStage(index-1));
      return button;
    }));
    renderActions();
    renderSafety();
    renderStatus();
    drawMarkers();
  }

  function show() {
    if (map) {
      map.invalidateSize({pan:false});
      return;
    }
    if (typeof L==='undefined') {
      mapElement.hidden=true;
      mapUnavailable=true;
      renderStatus();
      return;
    }
    map=L.map(mapElement,{zoomControl:false,scrollWheelZoom:false,minZoom:5,maxZoom:19});
    map.attributionControl.addAttribution('Tracés <a href="https://valhalla.openstreetmap.de/">Valhalla</a> · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>');
    L.control.zoom({zoomInTitle:'Zoom avant / تكبير',zoomOutTitle:'Zoom arrière / تصغير'}).addTo(map);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
      maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).on('tileerror',()=>{
      tilesUnavailable=true;
      renderStatus();
    }).on('tileload',()=>{
      if (!tilesUnavailable) return;
      tilesUnavailable=false;
      renderStatus();
    }).addTo(map);
    paths=L.layerGroup().addTo(map);
    markers=L.layerGroup().addTo(map);
    drawRoutes();
    map.on('zoomend',drawMarkers);
  }

  return {show,translate,showAddresses};
}

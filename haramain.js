function initHaramain({el, t, open, openBulletin= open, refreshBulletin=()=>{}}) {
  const api=familyApi.replace('/rest/v1/','/functions/v1/haramain-updates');
  const portal='https://alharamain.gov.sa/public/?';
  const faq=portal+'page=faq-fr';
  const services=portal+'module=services_directory_ar';
  const madinahMap='https://alharamain.gov.sa/public/files/41015050.pdf';
  const mobility='https://my.gov.sa/en/services/2696498';
  const nursery='https://my.gov.sa/en/services/2674865';
  const directory='https://linktr.ee/alharamen';
  const nationalMaps='https://my.gov.sa/en/services/2173642';
  const mapPoint=coordinates=>'https://www.google.com/maps/search/?api=1&query='+coordinates;
  const fieldGuide={
    mecque:[
      {title:['Depuis le Fairmont','من فندق فيرمونت'],
        text:['Rejoignez l’esplanade côté porte du Roi Abdelaziz. Suivez la porte ouverte indiquée par les agents. Retrouvez votre groupe à un repère convenu à l’extérieur.',
          'توجّهوا إلى الساحة من جهة باب الملك عبد العزيز. اتّبعوا الباب المفتوح الذي يدلّكم عليه الموظفون. اتفقوا على نقطة لقاء في الخارج.'],
        links:[['Fiche du Haram','بطاقة المسجد الحرام','#lieu/haram'],['Porte du Roi Abdelaziz','باب الملك عبد العزيز','#lieu/kingGate']]},
      {title:['Voiturettes et fauteuils','العربات والكراسي المتحركة'],
        text:['Voiturettes à Al-Mizan, 1er et 2e étages, près de la porte du Roi Abdelaziz, ainsi qu’au pont Ajyad (porte 3) et au pont Shubaykah. Fauteuils manuels signalés à Al-Arqam (16), à Ajyad et près de Shubaykah (64).',
          'العربات في الميزان بالطابقين الأول والثاني قرب باب الملك عبد العزيز، وعند جسري أجياد (الباب 3) والشبيكة. الكراسي اليدوية عند الأرقم (16) وأجياد وقرب الشبيكة (64).'],
        extra:['Tarifs affichés par la FAQ : tawaf 100 SAR, sa’i 100 SAR, les deux 200 SAR. Gratuité indiquée pour les personnes en situation de handicap. Consultez le prix et le point de retrait dans la confirmation Tanaqol.',
          'الأسعار في الأسئلة الشائعة: الطواف 100 ريال، السعي 100 ريال، والخدمتان 200 ريال. تُذكر المجانية لذوي الإعاقة. راجعوا السعر ونقطة الاستلام في تأكيد تنقّل.'],
        links:[['Réserver avec Tanaqol','الحجز عبر تنقّل',mobility],['FAQ officielle','الأسئلة الشائعة الرسمية',faq]]},
      {title:['Prière des femmes et accès adaptés','مصلّيات النساء والمداخل المهيّأة'],
        text:['Espaces femmes : portes 85, 86, 87 et 89. Rampes : 68, 74, 79, 84, 89, 90, 93 et 94. Les accès possibles dépendent de la signalétique et des flux du jour.',
          'مصليات النساء: الأبواب 85 و86 و87 و89. المنحدرات: 68 و74 و79 و84 و89 و90 و93 و94. الوصول الفعلي بحسب اللوحات وتنظيم الحشود.'],
        links:[['Rampes et parcours officiels','المنحدرات والمسارات الرسمية',portal+'page=haram-elderly-services-en']]},
      {title:['Bagages, Zamzam et fin de l’Omra','الأمتعة وزمزم والتحلّل'],
        text:['Consignes face à la porte 64 et près de la bibliothèque de La Mecque, côté est. Le guide de terrain signale des sacs à chaussures et une coupe de fin de rite gratuite pour femmes et hommes.',
          'حفظ الأمتعة مقابل الباب 64 وبجوار مكتبة مكة في الساحة الشرقية. يذكر دليل الخدمات أكياس الأحذية وقصّ الشعر مجانًا للتحلّل للنساء والرجال.'],
        links:[['Repère du point Zamzam','معلم نقطة تعبئة زمزم',mapPoint('21.42473,39.83006')],['Services de terrain','دليل الخدمات الميدانية',services]]},
      {title:['Centres de soins','مراكز الطوارئ'],
        text:['Centre 1 : porte 88, au 1er étage de l’extension du roi Fahd. Centre 3 : près de la porte Ismaïl. Centre 4 : au 1er étage près du pont Ajyad.',
          'المركز 1: الباب 88، الطابق الأول من توسعة الملك فهد. المركز 3: قرب باب إسماعيل. المركز 4: الطابق الأول قرب جسر أجياد.'],
        links:[['Centres officiels','مراكز الطوارئ الرسمية',portal+'page=haram-services-en']]},
      {title:['Rites et visites','المناسك والزيارات'],
        text:['Pour le tawaf, repérez la Kaaba et la ligne de départ à la Pierre noire. Le sa’i commence à Safa. La bibliothèque intérieure du Haram et l’atelier de la Kiswah ont chacun leur fiche.',
          'للطواف حدّدوا الكعبة وخط البداية عند الحجر الأسود. يبدأ السعي من الصفا. للمكتبة الداخلية ومجمع الكسوة بطاقتان منفصلتان.'],
        links:[['Repère de la Kaaba','معلم الكعبة',mapPoint('21.42249,39.82619')],['Safa · départ du sa’i','الصفا · بداية السعي','#lieu/safa'],['Bibliothèque','المكتبة','#lieu/haramLibrary'],['Atelier de la Kiswah','مجمع الكسوة','#lieu/kiswah']]}
    ],
    medine:[
      {title:['Depuis le Grand Millennium · côté nord','من جراند ميلينيوم الحرم · جهة الشمال'],
        text:['Espaces femmes : accès 23 à 31 B au nord, et 13 et 17 D à l’ouest. La FAQ cite aussi les portes 25, 29 et 41. Le bâtiment et les esplanades ont des numérotations distinctes.',
          'مصليات النساء: المداخل 23 إلى 31 ب شمالًا و13 و17 د غربًا. تذكر الأسئلة الشائعة كذلك الأبواب 25 و29 و41. ترقيم أبواب المبنى يختلف عن أبواب الساحات.'],
        links:[['Fiche de la mosquée','بطاقة المسجد النبوي','#lieu/nabawi'],['Plan officiel en PDF','الخريطة الرسمية PDF',madinahMap],['FAQ officielle','الأسئلة الشائعة الرسمية',faq]]},
      {title:['Rawdah et passage du salâm','الروضة ومسار السلام'],
        text:['Pour prier dans la Rawdah, réservez gratuitement dans Nusuk et suivez votre confirmation. Femmes et hommes ont des créneaux et parcours distincts. Pour le salâm, suivez le parcours fléché de Bab As-Salam.',
          'للصلاة في الروضة، احجزوا مجانًا عبر نسك واتّبعوا التعليمات في التصريح. للنساء والرجال أوقات ومسارات منفصلة. وللسلام اتّبعوا المسار المحدّد من باب السلام.'],
        links:[['Fiche Rawdah','بطاقة الروضة','#lieu/rawdah'],['Réserver dans Nusuk','الحجز عبر نسك','https://www.nusuk.sa/rawdah/'],['Consignes du salâm','إرشادات السلام',portal+'page=visit-etiquette-rawdah-en']]},
      {title:['Fauteuils, ascenseurs et soins','الكراسي والمصاعد والمراكز الصحية'],
        text:['Fauteuils gratuits au bureau des portes, porte 7. Ascenseurs vers le toit aux portes 9 et 33. Deux centres de santé 24 h/24 : Bab Jibril (porte d’esplanade 355) et As-Safiya (305).',
          'كراسٍ مجانية لدى إدارة الأبواب عند الباب 7. مصاعد للسطح عند البابين 9 و33. مركزان صحيان على مدار الساعة: باب جبريل (بوابة الساحة 355) والصافية (305).'],
        links:[['Accessibilité','خدمات الوصول',portal+'page=nabawi-disabled-services-en'],['Centres de santé','المراكز الصحية',portal+'page=nabawi-services-ar']]},
      {title:['Enfants, parking et patrimoine','الأطفال والمواقف والتراث'],
        text:['Garde d’enfants près des portes 27–28 au nord, face à la 37 au sud et face à la 34 à l’est. Accès parking côté Abou Bakr, Quba et Prince Abdelmohsen, et côté Omar Ibn Al-Khattab.',
          'ضيافة الأطفال قرب البابين 27 و28 شمالًا، وأمام 37 جنوبًا، وأمام 34 شرقًا. دخول المواقف من مداخل أبي بكر وقباء وطريق الأمير عبد المحسن وعمر بن الخطاب.'],
        links:[['Garde d’enfants','ضيافة الأطفال',nursery],['Bibliothèque','المكتبة','#lieu/nabawiLibrary'],['Exposition d’architecture','معرض العمارة','#lieu/nabawiArchitecture'],['FAQ officielle','الأسئلة الشائعة الرسمية',faq]]}
    ],
    aide:[
      {title:['Bracelet gratuit à La Mecque','سوار الأمان المجاني في مكة'],
        text:['Pour les enfants, les personnes âgées et les personnes en situation de handicap. Les agents peuvent joindre les proches grâce aux informations sur le bracelet. Retrait signalé aux portes du Roi Abdelaziz, du Roi Fahd et d’Ismaïl, et à deux points de l’esplanade est.',
          'للأطفال وكبار السن وذوي الإعاقة. تساعد بيانات السوار الموظفين على التواصل مع العائلة. من نقاط التوزيع أبواب الملك عبد العزيز والملك فهد وإسماعيل ونقطتان في الساحة الشرقية.'],
        links:[['Annonce officielle du bracelet','الإعلان الرسمي عن السوار','https://spa.gov.sa/fr/w2726833'],['Points de distribution · Arab News','نقاط التوزيع · عرب نيوز','https://www.arabnews.com/saudi-arabia/grand-mosque-extends-safety-wristband-scheme-for-visitors-3012040']]},
      {title:['Personne égarée ou objet perdu · La Mecque','تائه أو مفقودات · مكة'],
        text:['Deux bureaux distincts. Les liens indiquent des repères de surface. Un agent vous indique le niveau et l’accès au bureau.',
          'مكتبان منفصلان. تشير الروابط إلى معالم على السطح. اسألوا أحد الموظفين عن الطابق والمدخل.'],
        links:[['Personnes égarées','رعاية التائهين',mapPoint('21.41989,39.82484')],['Objets trouvés','المفقودات',mapPoint('21.42485,39.82902')],['Répertoire de l’Autorité','روابط الهيئة',directory],['SOS Famille','تنبيه العائلة','#alerte']]},
      {title:['Garde d’enfants et questions','ضيافة الأطفال والاستفسارات'],
        text:['À La Mecque, les centres aux portes 100 et 104 sont documentés pour le Ramadan. Confirmez la disponibilité pour les dates du séjour. Le service Rafid reçoit questions et signalements. Le 1966 est accessible 24 h/24.',
          'في مكة، ورد ذكر مركزي البابين 100 و104 لخدمة رمضان. تحقّقوا من توفر الخدمة خلال الإقامة. يتلقّى رافد الاستفسارات والبلاغات. الرقم 1966 متاح 24 ساعة.'],
        links:[['Vérifier la garde d’enfants','التحقّق من ضيافة الأطفال',nursery],['Contacter Rafid','التواصل عبر رافد',portal+'module=eservices_fr'],['Assistance Alharamain','مساعدة هيئة الحرمين',portal+'page=contact-us-en'],['Numéros d’urgence','أرقام الطوارئ','https://my.gov.sa/en/emergency-contact']]}
    ]
  };
  const mapLinks=[
    ['Cartes officielles et accès intérieurs','الخرائط الرسمية والمداخل الداخلية',portal+'page=interactive_maps_en'],
    ['Plan de la mosquée du Prophète (PDF)','خريطة المسجد النبوي (PDF)',madinahMap],
    ['Nusuk Maps · autre accès officiel','خرائط نسك · مصدر رسمي آخر',nationalMaps],
    ['Esplanades, arrêts de bus et repères','الساحات ومحطات الحافلات والمعالم',directory],
    ['Services de terrain','دليل الخدمات الميدانية',services],
    ['Données ouvertes et statistiques','البيانات المفتوحة والإحصاءات',portal+'page=open-data-en']
  ];
  const visitLinks=[
    ['Réserver la Rawdah dans Nusuk','حجز الصلاة في الروضة عبر نسك','https://www.nusuk.sa/'],
    ['La Rawdah et ses accès','الروضة الشريفة وتنظيم الزيارة',portal+'page=rawdah-en'],
    ['Guide officiel des rites et invocations','دليل المناسك والأدعية الرسمي','https://my.gov.sa/en/services/2674798'],
    ['Visite du complexe de fabrication de la Kiswah','زيارة مجمع كسوة الكعبة',portal+'module=service_ar&url_title=kiswah-complex'],
    ['Exposition sur l’architecture de la mosquée du Prophète','معرض عمارة المسجد النبوي',portal+'page=nabawi-exhibition-en'],
    ['Bibliothèque de La Mecque','مكتبة المسجد الحرام',portal+'page=haram-library-en'],
    ['Bibliothèque de Médine','مكتبة المسجد النبوي',portal+'page=nabawi-library-en'],
    ['La Kaaba et ses repères','معالم الكعبة المشرفة',portal+'page=kaaba-en'],
    ['Sermons traduits en français','خطب مترجمة إلى الفرنسية','https://services.prh.gov.sa/fr/khotab_makka.php?mode=makkah']
  ];
  const helpLinks=[
    ['Bureaux des personnes égarées et des objets trouvés','مكتب التائهين ومكتب المفقودات','#infos-haramain/aide'],
    ['Assistance Alharamain · 1966','العناية بضيوف الحرمين · 1966','tel:1966'],
    ['Urgences · 911','الطوارئ · 911','tel:911'],
    ['Secours médicaux · 997','الإسعاف · 997','tel:997'],
    ['Secours et services à La Mecque','مراكز الطوارئ والخدمات في الحرم',portal+'page=haram-services-en'],
    ['Signalement ou question · Rafid','بلاغ أو استفسار · رافد',portal+'module=eservices_fr']
  ];
  const sectors={
    makkah:['La Mecque · Tawaf et Sa’i','مكة · المطاف والمسعى',portal+'module=mataf_say_en',portal+'module=mataf_say_ar'],
    madinah:['Médine · espaces de prière','المدينة · المصليات والساحات',portal+'module=prayers_en',portal+'module=prayers_ar'],
    salam:['Médine · passage du salâm','المدينة · ممر السلام',portal+'module=salam_to_the_messenger_of_Allah_en',portal+'module=salam_to_the_messenger_of_Allah_ar']
  };
  const names={
    'Roof-Level Tawaf Area':['Tawaf · terrasse','سطح المطاف'],
    'First Floor Tawaf Area':['Tawaf · 1er étage','مطاف الدور الأول'],
    'Ground Floor Tawaf Area':['Tawaf · rez-de-chaussée','مطاف الدور الأرضي'],
    "Ka'bah-Level Tawaf Area":['Tawaf · autour de la Kaaba','صحن المطاف'],
    "Roof Floor Sa'i Area":['Sa’i · terrasse','سطح المسعى'],
    "Second Floor Sa'i Area":['Sa’i · 2e étage','المسعى الدور الثاني'],
    "First Floor Sa'i Area":['Sa’i · 1er étage','المسعى الدور الأول'],
    "Ground Floor Sa'i Area":['Sa’i · rez-de-chaussée','المسعى الدور الأرضي'],
    'As-Salam Gate':['Porte As-Salam','باب السلام'],
    'Southern Side':['Côté sud','الجهة الجنوبية']
  };
  const levels={
    low:['Faible','خفيف'],moderate:['Modérée','متوسط'],high:['Forte','مرتفع'],
    closed:['À éviter','يجب تجنّبه'],unavailable:['Indisponible','غير متاح']
  };
  const baseline='https://www.pep.gov.sa/index.php/en/news/1017';
  const minuteMs=60000;
  const hourMs=60*minuteMs;
  const dayMs=24*hourMs;
  const forecastRank={low:1,moderate:2,high:3};
  const quietCities={makkah:['La Mecque','مكة'],madinah:['Médine','المدينة']};
  function makkahReference(hour){
    if(hour>=22||hour<4||hour>=9&&hour<16)return 'low';
    if(hour>=17&&hour<21)return 'high';
    // Use a moderate estimate in the transitions left open by the published guide.
    return 'moderate';
  }
  const saudiClock=stamp=>{
    const local=new Date(new Date(stamp).getTime()+3*hourMs);
    return {day:local.toISOString().slice(0,10),hour:local.getUTCHours()};
  };
  function prayerWindows(key, firstHour){
    const city=key==='makkah'?'mek':'med';
    return [-1,0,1].flatMap(offset=>{
      const {day}=saudiClock(firstHour+offset*dayMs);
      const times=salatTimetable(city,day);
      const friday=new Date(day+'T00:00:00Z').getUTCDay()===5;
      return salatDaily.map(([prayer])=>{
        const at=times[prayer].getTime();
        const jumuah=friday&&prayer==='dhuhr';
        return {start:at-(jumuah?90:30)*minuteMs,end:at+(jumuah?75:45)*minuteMs};
      });
    });
  }
  function aroundPrayers(at, windows){
    let level='low';
    for(const {start,end} of windows){
      const overlap=Math.min(at+hourMs,end)-Math.max(at,start);
      if(overlap>=30*minuteMs)return 'high';
      if(at<end+30*minuteMs&&at+hourMs>start-30*minuteMs)level='moderate';
    }
    return level;
  }
  function forecastSlots(key, now){
    const firstHour=Math.floor(now/hourMs)*hourMs;
    const windows=key==='salam'?[]:prayerWindows(key,firstHour);
    return Array.from({length:24},(_,offset)=>{
      const at=firstHour+offset*hourMs;
      const {day,hour}=saudiClock(at);
      const history=data.forecast?.day===day?data.forecast[key]?.[hour]?.level:null;
      if(key!=='makkah'&&Object.hasOwn(forecastRank,history))return {at,level:history,historical:true};
      if(key==='salam')return {at,level:'unavailable'};
      const prayerLevel=aroundPrayers(at,windows);
      if(key==='madinah')return {at,level:prayerLevel};
      const reference=makkahReference(hour);
      return {at,level:forecastRank[reference]>=forecastRank[prayerLevel]?reference:prayerLevel};
    });
  }
  function nextQuietWindow(slots, now, busyNow){
    let start=null;
    for(const {at,level} of slots){
      if(level==='low'&&!(busyNow&&at<=now)){
        start??=Math.max(at,now);
        continue;
      }
      if(start!==null&&at-start>=hourMs)return {start,end:at};
      start=null;
    }
    const end=slots.at(-1).at+hourMs;
    return start!==null&&end-start>=hourMs?{start,end}:null;
  }
  const archived=[
    {date:'2026-10-15',fr:'Les systèmes audio des deux mosquées et leur rôle dans l’organisation des prières',ar:'الأنظمة الصوتية في الحرمين الشريفين',url:portal+'page=home_ar'},
    {date:'2026-09-29',fr:'La bibliothèque du Haram conserve près de 10 000 ouvrages rares',ar:'مكتبة الحرم المكي تحفظ قرابة 10 آلاف كتاب نادر',url:portal+'module=all_news_ar&paging=1'},
    {date:'2026-09-21',fr:'Les écrans d’orientation aident les visiteurs à circuler dans le Haram',ar:'الشاشات الإرشادية في المسجد الحرام',url:portal+'module=all_news_ar&paging=1'},
    {date:'2026-09-20',fr:'Les centres d’assistance aux visiteurs dans les deux mosquées',ar:'مراكز خدمة ضيوف الرحمن في الحرمين',url:portal+'page=home_ar'}
  ];
  const get=key=>{try{return localStorage.getItem('omra-haramain-'+key);}catch{return null;}};
  const set=(key,value)=>{try{localStorage.setItem('omra-haramain-'+key,value);}catch{}};
  const clear=key=>{try{localStorage.removeItem('omra-haramain-'+key);}catch{}};
  const node=(name,txt)=>{const x=document.createElement(name);if(txt)x.textContent=txt;return x;};
  const safe=url=>{
    try{const x=new URL(url);return x.protocol==='https:'&&['alharamain.gov.sa','www.alharamain.gov.sa','pep.gov.sa'].includes(x.hostname)&&!x.username&&!x.password?x.href:null;}
    catch{return null;}
  };
  const isRecent=stamp=>{
    const age=Date.now()-Date.parse(stamp);
    return Number.isFinite(age)&&age>=-120000&&age<90*60e3;
  };
  function recentSector(key){
    const snapshot=data.crowd?.[key];
    return data.sources?.[key]?.ok&&snapshot&&isRecent(snapshot.observed)&&Array.isArray(snapshot.rows)?snapshot:null;
  }
  const zoneLabel=label=>Object.hasOwn(names,label)?t(...names[label]):label;
  const time=stamp=>new Date(stamp).toLocaleString(t('fr-FR','ar-SA-u-ca-gregory-nu-latn'),
    {day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Riyadh'});
  const cached=()=>{try{return JSON.parse(get('feed'));}catch{return null;}};
  const defaultData={checked:null,news:[],sources:{},crowd:{},services:[],alerts:[]};
  let data=cached()??defaultData, incoming=null, inFlight=false, pushStatus=null, offline=false;
  const validId=id=>typeof id==='string'&&/^[a-f0-9]{32}$/.test(id);
  const supported=()=>typeof Notification!=='undefined'&&'serviceWorker' in navigator&&typeof PushManager!=='undefined';
  const b64=key=>Uint8Array.from(atob(key.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0));
  const owner=()=>{
    let key=get('owner');
    if(!key){key=Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('');set('owner',key);}
    return key;
  };
  function link(label,url) {
    const a=node('a',label);a.href=url;
    if(url.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer';}
    return a;
  }
  function list(id,rows) {
    el(id).replaceChildren(...rows.map(([fr,ar,url])=>{const li=node('li');li.append(link(t(fr,ar),url));return li;}));
  }
  let fieldLanguage;
  function renderFieldGuide(){
    const language=t('fr','ar');
    if(fieldLanguage===language)return;
    for(const [section,facts] of Object.entries(fieldGuide)){
      el('haramain-'+section+'-facts').replaceChildren(...facts.map(item=>{
        const row=node('li');
        row.append(node('strong',t(...item.title)),node('p',t(...item.text)));
        if(item.extra)row.append(node('p',t(...item.extra)));
        const sources=node('div');
        sources.className='row';
        sources.append(...item.links.map(([fr,ar,url])=>link(t(fr,ar),url)));
        row.append(sources);
        return row;
      }));
    }
    fieldLanguage=language;
  }
  function renderBanner() {
    const alerts=[...(data.alerts??[]),...(incoming?[incoming]:[])].filter(item=>validId(item.id)&&Date.parse(item.expires)>Date.now());
    const notice=alerts.filter(item=>item.id!==get('dismiss')).sort((a,b)=>Date.parse(b.expires)-Date.parse(a.expires))[0];
    const banner=el('haramain-banner');
    banner.hidden=!notice;
    if(!notice)return;
    const value=notice.title;
    el('haramain-banner-open').onclick=notice.category==='weather'?openBulletin:()=>open();
    if(el('haramain-banner-title').textContent!==value)el('haramain-banner-title').textContent=value;
    el('haramain-banner-dismiss').onclick=()=>{set('dismiss',notice.id);renderBanner();};
  }
  function badge(level) {
    const item=node('span',t(...levels[level]));
    item.className='crowd-badge crowd-'+level;
    return item;
  }
  function timeOfDay(stamp){
    const value=node('time',salatClock.format(stamp));
    value.dateTime=new Date(stamp).toISOString();
    return value;
  }
  function renderQuietTimes(plans, now){
    const today=saudiClock(now).day;
    const tomorrow=t('Demain','غدًا');
    el('haramain-quiet-times').replaceChildren(...Object.entries(quietCities).map(([city,label])=>{
      const card=node('div');
      card.className='haramain-quiet-card';
      const liveRows=recentSector(city)?.rows??[];
      const busyNow=liveRows.some(({level})=>['moderate','high','closed'].includes(level));
      const quiet=nextQuietWindow(plans[city],now,busyNow);
      const range=node('p');
      if(quiet){
        const firstDay=saudiClock(quiet.start).day;
        if(quiet.start===now)range.append(t('Maintenant','الآن'));
        else {
          if(firstDay!==today)range.append(tomorrow+' ');
          range.append(timeOfDay(quiet.start));
        }
        range.append(' – ');
        if(saudiClock(quiet.end).day!==firstDay)range.append(t('demain ','غدًا '));
        range.append(timeOfDay(quiet.end));
      }else range.textContent=t('Aucun créneau calme estimé sur 24 h.','لا توجد فترة هادئة متوقّعة خلال ٢٤ ساعة.');
      card.append(node('strong',t(...label)),range);
      return card;
    }));
  }
  function renderTimeline() {
    const select=el('haramain-timeline-zone');
    const key=Object.hasOwn(sectors,select.value)?select.value:'makkah';
    const now=Date.now();
    const today=saudiClock(now).day;
    const plans={makkah:forecastSlots('makkah',now),madinah:forecastSlots('madinah',now)};
    const slots=plans[key]??forecastSlots(key,now);
    const closed=(recentSector(key)?.rows??[]).filter(row=>row.level==='closed').map(row=>zoneLabel(row.label));
    const hasHistory=slots.some(slot=>slot.historical);
    const notes={
      makkah:t('Repères publiés pour le Haram et pics estimés autour des prières.','مؤشرات منشورة للحرم وتقديرات لأوقات الذروة حول الصلوات.'),
      madinah:hasHistory
        ?t('Tendances historiques complétées par les horaires de prière.','اتجاهات سابقة تُستكمل بأوقات الصلاة.')
        :t('Estimation indicative à partir des horaires de prière.','تقدير إرشادي انطلاقًا من أوقات الصلاة.'),
      salam:hasHistory
        ?t('Tendance issue de relevés du même jour de la semaine.','تقدير مبني على قياسات سابقة لليوم نفسه من الأسبوع.')
        :t('Historique insuffisant pour prévoir l’affluence au passage du salâm.','القياسات السابقة غير كافية لتقدير الازدحام عند ممر السلام.')
    };
    renderQuietTimes(plans,now);
    el('haramain-timeline-info').textContent=notes[key];
    el('haramain-timeline-source').hidden=key!=='makkah';
    el('haramain-timeline-source').href=baseline;
    const warning=el('haramain-timeline-warning');
    warning.hidden=!closed.length;
    warning.textContent=closed.length?t('Secteurs à éviter en ce moment · ','المناطق التي يجب تجنّبها الآن · ')+closed.join(' · '):'';
    el('haramain-timeline').replaceChildren(...slots.map(({at,level:forecast},index)=>{
      const level=index===0&&closed.length?'closed':forecast;
      const {day,hour}=saudiClock(at);
      const item=node('li');
      item.className='crowd-hour crowd-'+level;
      if(index===0)item.setAttribute('aria-current','time');
      if(index===0||hour===0){
        const dayLabel=node('small',day===today?t('Aujourd’hui','اليوم'):t('Demain','غدًا'));
        dayLabel.dir='auto';
        item.append(dayLabel);
      }
      const caption=level==='closed'?t('À éviter maintenant','يجب تجنّبه الآن'):t(...levels[level]);
      const description=node('small',caption);
      description.dir='auto';
      item.append(timeOfDay(at),description);
      if(level==='closed')item.title=closed.join(' · ');
      return item;
    }));
    el('haramain-legend').replaceChildren(...Object.keys(levels).map(badge));
  }
  function render() {
    const ar=t(false,true);
    renderFieldGuide();
    const msg=offline?t('Connexion indisponible. Dernières données enregistrées.','الاتصال غير متاح. تُعرض آخر البيانات المحفوظة.')
      : data.checked&&isRecent(data.checked)
        ? t('Dernière vérification · ','آخر تحقق · ')+time(data.checked)+t(' (heure saoudienne)',' (بتوقيت السعودية)')
        : t('Dernière vérification indisponible. Les liens officiels restent accessibles.','آخر تحقق غير متاح. الروابط الرسمية متوفرة.');
    el('haramain-refresh').textContent=msg;
    el('haramain-push').textContent=get('subscribed')?t('Désactiver les alertes importantes','إيقاف الإشعارات الرسمية')
      : t('Recevoir les alertes importantes','تلقي التنبيهات الرسمية');
    el('haramain-push').setAttribute('aria-pressed',String(Boolean(get('subscribed'))));
    el('haramain-push-status').textContent=pushStatus?t(...pushStatus):get('subscribed')?(supported()&&Notification.permission==='granted'?t('Alertes activées sur cet appareil.','التنبيهات مفعّلة على هذا الجهاز.'):t('Vérifiez les autorisations de notification du téléphone.','تحقّق من أذونات الإشعارات.')):'';
    el('haramain-push-help').textContent=t('Alertes Alharamain et météo NCM, même guide fermé. Internet et autorisation nécessaires sur chaque appareil.','تنبيهات الحرمين والأرصاد حتى عند إغلاق الدليل. يلزم الإنترنت وإذن الإشعارات على كل جهاز.');
    el('haramain-crowd-list').replaceChildren(...Object.entries(sectors).map(([key,[fr,aa,en,arUrl]])=>{
      const li=node('li');li.append(link(t(fr,aa),ar?arUrl:en));
      const snapshot=recentSector(key);
      if(!snapshot?.rows.some(row=>Object.hasOwn(levels,row.level)&&row.level!=='unavailable')){
        li.append(node('p',t('Niveau indisponible en temps réel.','حالة الازدحام اللحظي غير متاحة.')));
        return li;
      }
      const lines=node('ul');
      for(const row of snapshot.rows){
        if(!Object.hasOwn(levels,row.level))continue;
        const line=node('li',zoneLabel(row.label)+' · ');
        line.append(badge(row.level));lines.append(line);
      }
      li.append(node('small',t('Relevé · ','وقت الرصد · ')+time(snapshot.observed)),lines);
      return li;
    }));
    renderTimeline();
    const liveNews=(data.news??[]).filter(row=>safe(row.url)).slice(0,12);
    const rows=[...liveNews,...(!liveNews.some(item=>item.source!=='DARP')?archived:[])];
    el('haramain-news-list').replaceChildren(...rows.map(item=>{
      const li=node('li');const a=link(item.title??t(item.fr,item.ar),safe(item.url));a.dir='auto';
      const source=item.source==='DARP'?t('Programme saoudien DARP','برنامج خدمة ضيوف الرحمن')
        :item.title?'Alharamain':t('Alharamain · archive','الحرمين · الأرشيف');
      li.append(a,node('small',item.date+' · '+source));return li;
    }));
    el('haramain-no-news').hidden=rows.length>0;
    const notices=(data.alerts??[]).filter(item=>safe(item.url)&&validId(item.id)&&Date.parse(item.expires)>Date.now());
    el('haramain-notice-list').replaceChildren(...notices.map(item=>{const li=node('li');const a=link(item.title,safe(item.url));a.dir='auto';li.append(a,node('small',item.date));return li;}));
    el('haramain-no-notices').textContent=['home','news'].some(key=>data.sources?.[key]?.ok&&isRecent(data.sources[key].lastSuccess))
      ?t('Aucun nouvel avis détecté dans les pages vérifiées.','لم يُرصد إعلان تنبيه جديد في الصفحات المفحوصة.')
      :t('Le portail Alharamain ne répond pas à la vérification. La présence d’un avis est inconnue.','تعذّر التحقق من موقع الحرمين. حالة التنبيهات غير معروفة.');
    el('haramain-no-notices').hidden=notices.length>0;
    el('haramain-observed-services').hidden=!(data.services??[]).length;
    el('haramain-observed-services-list').replaceChildren(...(data.services??[]).map(name=>node('li',name)));
    list('haramain-map-links',mapLinks);
    list('haramain-visits-links',visitLinks);
    list('haramain-help-links',helpLinks);
    list('haramain-alarm-links',helpLinks.slice(0,4));
    renderBanner();
  }
  async function refresh() {
    if(inFlight)return;
    inFlight=true;
    try{
      const response=await fetch(api,{signal:AbortSignal.timeout(8500)});
      if(!response.ok)throw Error('fetch');
      const value=await response.json();
      if(!value||!value.sources||!Array.isArray(value.news)||!Array.isArray(value.alerts))throw Error('format');
      data=value;offline=false;set('feed',JSON.stringify(data));
    }catch{offline=true;}
    finally{inFlight=false;render();}
  }
  async function request(op,fields={}) {
    const response=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({op,...fields}),signal:AbortSignal.timeout(8500)});
    if(!response.ok)throw Error('service');
    return await response.json();
  }
  async function togglePush() {
    if(!supported()){
      pushStatus=['Sur iPhone, ajoutez l’application à l’écran d’accueil et ouvrez-la depuis son icône.','على آيفون، أضف التطبيق إلى الشاشة الرئيسية وافتحه من الأيقونة.'];
      render();return;
    }
    const button=el('haramain-push');
    button.disabled=true;
    try{
      const saved=get('subscribed');
      if(saved){
        await request('disable',{endpoint:saved,owner:owner()});clear('subscribed');
        pushStatus=['Notifications officielles désactivées.','أُوقفت الإشعارات الرسمية.'];
      }else{
        const permission=Notification.permission==='granted'?'granted':await Notification.requestPermission();
        if(permission!=='granted'){
          pushStatus=['Autorisez les notifications dans les réglages de votre téléphone.','اسمح بالإشعارات في إعدادات هاتفك.'];
          return;
        }
        const reg=await navigator.serviceWorker.getRegistration();
        if(!reg?.active)throw Error('not-ready');
        let subscription=await reg.pushManager.getSubscription();
        if(!subscription){const {key}=await request('config');subscription=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(key)});}
        const {endpoint,keys}=subscription.toJSON();
        const value=await request('subscribe',{endpoint,p256dh:keys.p256dh,auth:keys.auth,owner:owner(),lang:t('fr','ar')});
        if(!value.ready)throw Error('service');
        set('subscribed',endpoint);
        pushStatus=['Alertes activées sur ce téléphone, même guide fermé.','سيستقبل هذا الهاتف التنبيهات الرسمية.'];
      }
    }catch{
      pushStatus=['Activation indisponible pour le moment. Réessayez après le chargement du guide.','التفعيل غير متاح حالياً. حاول بعد تحميل الدليل.'];
    }finally{button.disabled=false;render();}
  }
  function start() {
    el('haramain-push').addEventListener('click',togglePush);
    el('haramain-timeline-zone').addEventListener('change',renderTimeline);
    
    el('haramain-alarm-open').addEventListener('click',open);
    navigator.serviceWorker?.addEventListener('message',event=>{
      if(event.data?.type==='omra-official-open'){open();refresh();}
      if(event.data?.type==='omra-weather-open'){openBulletin();refreshBulletin();}
      if(['omra-official','omra-weather'].includes(event.data?.type)){
        const {id,title,expires}=event.data;
        if(validId(id)&&typeof title==='string'&&title.length<=255&&Date.parse(expires)>Date.now()){
          incoming={id,title,expires,category:event.data.type==='omra-weather'?'weather':'haramain'};renderBanner();
        }
        if(event.data.type==='omra-weather')refreshBulletin();else refresh();
      }
    });
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
    window.addEventListener('online',refresh);
    window.setInterval(()=>{if(!document.hidden)refresh();},60000);
    refresh();
  }
  return {render,start};
}

function initHaramain({el, t, open}) {
  const api=familyApi.replace('/rest/v1/','/functions/v1/haramain-updates');
  const portal='https://alharamain.gov.sa/public/?';
  const mapLinks=[
    ['Cartes officielles et accès intérieurs','الخرائط الرسمية والمداخل الداخلية',portal+'page=interactive_maps_en'],
    ['Plan de la mosquée du Prophète (PDF)','خريطة المسجد النبوي (PDF)','https://alharamain.gov.sa/pdf/masjid-nabawi-map.pdf'],
    ['Départ du Tawaf, départ du Sa’i et points Zamzam','بداية الطواف والسعي ونقاط زمزم','https://linktr.ee/alharamen'],
    ['Horaires de prière et services sur place','مواقيت الصلاة والخدمات الميدانية',portal+'module=services_directory_en'],
    ['Haram · rampes et espaces adaptés','الحرم المكي · المنحدرات وأماكن الصلاة المهيأة',portal+'page=haram-elderly-services-fr'],
    ['Médine · fauteuils à la porte 7 et ascenseurs','المسجد النبوي · الكراسي عند الباب 7 والمصاعد',portal+'page=nabawi-disabled-services-en'],
    ['FAQ · portes des femmes et accueils des enfants','أسئلة شائعة · أبواب النساء ومراكز ضيافة الأطفال',portal+'page=faq-fr'],
    ['Voiturettes et fauteuils · Tanaqol','حجز العربات والكراسي · تنقّل','https://my.gov.sa/en/services/2696498'],
    ['Centres d’accueil des enfants','مراكز ضيافة الأطفال','https://my.gov.sa/ar/services/2674865']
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
    ['Bureaux des personnes égarées et des objets trouvés','مكتب التائهين ومكتب المفقودات','https://linktr.ee/alharamen'],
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
  const levels={low:['Faible','خفيف'],moderate:['Modérée','متوسط'],high:['Forte','مرتفع'],unavailable:['Indisponible','غير متاح']};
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
  const isRecent=stamp=>Number.isFinite(Date.parse(stamp))&&Date.now()-Date.parse(stamp)<90*60e3;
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
  function renderBanner() {
    const alerts=[...(data.alerts??[]),...(incoming?[incoming]:[])].filter(item=>validId(item.id)&&Date.parse(item.expires)>Date.now());
    const notice=alerts.filter(item=>item.id!==get('dismiss')).sort((a,b)=>Date.parse(b.expires)-Date.parse(a.expires))[0];
    const banner=el('haramain-banner');
    banner.hidden=!notice;
    if(!notice)return;
    const value=notice.title;
    if(el('haramain-banner-title').textContent!==value)el('haramain-banner-title').textContent=value;
    el('haramain-banner-dismiss').onclick=()=>{set('dismiss',notice.id);renderBanner();};
  }
  function render() {
    const ar=t(false,true);
    const msg=offline?t('Connexion indisponible. Dernières données enregistrées.','الاتصال غير متاح. تُعرض آخر البيانات المحفوظة.')
      : data.checked&&isRecent(data.checked)
        ? t('Dernière vérification · ','آخر تحقق · ')+time(data.checked)+t(' (heure saoudienne)',' (بتوقيت السعودية)')
        : t('Dernière vérification indisponible. Les liens officiels restent accessibles.','آخر تحقق غير متاح. الروابط الرسمية متوفرة.');
    el('haramain-refresh').textContent=msg;
    el('haramain-push').textContent=get('subscribed')?t('Désactiver les notifications officielles','إيقاف الإشعارات الرسمية')
      : t('Recevoir les alertes officielles','تلقي التنبيهات الرسمية');
    el('haramain-push').setAttribute('aria-pressed',String(Boolean(get('subscribed'))));
    el('haramain-push-status').textContent=pushStatus?t(...pushStatus):'';
    el('haramain-crowd-list').replaceChildren(...Object.entries(sectors).map(([key,[fr,aa,en,arUrl]])=>{
      const li=node('li');li.append(link(t(fr,aa),ar?arUrl:en));
      const snapshot=data.crowd?.[key],source=data.sources?.[key];
      const current=snapshot&&source?.ok&&isRecent(snapshot.observed)&&snapshot.rows.some(row=>row.level!=='unavailable');
      if(!current){li.append(node('p',t('Niveau indisponible ici. Consultez la page officielle.','حالة الازدحام غير متاحة هنا. راجع الصفحة الرسمية.')));return li;}
      const lines=node('ul');for(const row of snapshot.rows){
        if(!levels[row.level])continue;lines.append(node('li',(names[row.label]?t(...names[row.label]):row.label)+' · '+t(...levels[row.level])));
      }li.append(lines);return li;
    }));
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
        pushStatus=['Ce téléphone recevra les alertes officielles.','سيستقبل هذا الهاتف التنبيهات الرسمية.'];
      }
    }catch{
      pushStatus=['Activation indisponible pour le moment. Réessayez après le chargement du guide.','التفعيل غير متاح حالياً. حاول بعد تحميل الدليل.'];
    }finally{button.disabled=false;render();}
  }
  function start() {
    el('haramain-push').addEventListener('click',togglePush);
    el('haramain-banner-open').addEventListener('click',open);
    el('haramain-alarm-open').addEventListener('click',open);
    navigator.serviceWorker?.addEventListener('message',event=>{
      if(event.data?.type==='omra-official-open'){open();refresh();}
      if(event.data?.type==='omra-official'){
        const {id,title,expires}=event.data;
        if(validId(id)&&typeof title==='string'&&title.length<=255&&Date.parse(expires)>Date.now()){
          incoming={id,title,expires};renderBanner();
        }
        refresh();
      }
    });
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
    window.addEventListener('online',refresh);
    window.setInterval(()=>{if(!document.hidden)refresh();},60000);
    refresh();
  }
  return {render,start};
}

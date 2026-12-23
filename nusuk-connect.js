'use strict';
(function(root){
  const services=[
    ['service/umrah-permit','Permis Omra','تصريح العمرة','web'],
    ['service/rawdah-permit','Visite Rawdah','زيارة الروضة','web'],
    ['service/view-permits','Consulter les permis','عرض التصاريح','web'],
    ['service/umrah-family','Accompagnants','المرافقون','app'],
    ['service/nusuk-card','Carte numérique Nusuk','بطاقة نسك','app'],
    ['service/certificate','Certificats Omra et Rawdah','شهادات العمرة والروضة','app'],
    ['service/digital-mutawwif','Mutawwif numérique','المطوف الرقمي','app'],
    ['service/nusuk-maps','Cartes des lieux saints','خرائط المشاعر المقدسة','app'],
    ['service/prayer-crowd','Affluence au Nabawi','كثافة المصلين بالمسجد النبوي','app'],
    ['service/nusuk-ai','Assistant Nusuk IA','مساعد نسك الذكي','app'],
    ['service/qibla','Qibla','القبلة','app'],
    ['service/tours','Programmes de visite','برامج الاستكشاف','app'],
    ['discover','Lieux et monuments','المعالم والمواقع','public'],
    ['service/haramain-train','Train Haramain','قطار الحرمين','app'],
    ['service/hotels','Hôtels','الفنادق','app'],
    ['umrah','Parcours Omra et visa','رحلة العمرة والتأشيرة','public'],
    ['service/connectivity','Forfaits mobiles et internet','باقات الاتصال والإنترنت','app'],
    ['service/zamzam','Commande de Zamzam','شراء ماء زمزم','app'],
    ['service/nusuk-wallet','Portefeuille Nusuk','محفظة نسك','app'],
    ['services','Catalogue complet','دليل الخدمات الكامل','public'],
    ['statistics','Données ouvertes','البيانات المفتوحة','public'],
    ['platforms','Plateformes Nusuk','منصات نسك','public']
  ];
  const months=['janvier january jan يناير','février fevrier february feb فبراير','mars march mar مارس','avril april apr أبريل ابريل','mai may مايو','juin june jun يونيو','juillet july jul يوليو','août aout august aug أغسطس اغسطس','septembre september sept sep سبتمبر','octobre october oct أكتوبر اكتوبر','novembre november nov نوفمبر','décembre decembre december déc dec ديسمبر'];
  const normalize=s=>String(s||'').normalize('NFKC').replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)-(c.charCodeAt(0)>=0x6f0?0x6f0:0x660))).replace(/[\u200e\u200f\u061c]/g,'').toLowerCase();
  function parse(text){
    const s=normalize(text), dates=new Set(), times=new Set();
    const addDate=(y,m,d)=>{
      const date=new Date(Date.UTC(+y,+m-1,+d));
      if(date.getUTCFullYear()===+y&&date.getUTCMonth()===+m-1&&date.getUTCDate()===+d) dates.add(date.toISOString().slice(0,10));
    };
    for(const m of s.matchAll(/\b(20\d{2})[-/.](\d{1,2})[-/.](\d{1,2})\b/g))addDate(m[1],m[2],m[3]);
    for(const m of s.matchAll(/\b(\d{1,2})[-/.](\d{1,2})[-/.](20\d{2})\b/g)){
      addDate(m[3],m[2],m[1]);if(+m[1]<=12&&+m[2]<=12)addDate(m[3],m[1],m[2]);
    }
    for(const m of s.matchAll(/(\d{1,2})\s+([\p{L}.]+)\s+(20\d{2})/gu)){
      const month=months.findIndex(v=>v.split(' ').includes(m[2].replace(/\.$/,'')));if(month>=0)addDate(m[3],month+1,m[1]);
    }
    for(const m of s.matchAll(/(?:^|[^\d])(\d{1,2})\s*[:h٫]\s*(\d{2})(?:[ \t]*(am|pm|a\.m\.|p\.m\.|ص|م)(?![\p{L}]))?/gu)){
      let h=+m[1];const min=+m[2],ap=m[3];if(min>59||h>23||ap&&(h<1||h>12))continue;
      if(ap)h=h%12+(/^(p|م)/.test(ap)?12:0);
      times.add(String(h).padStart(2,'0')+':'+String(min).padStart(2,'0'));
    }
    const raw=/rawd[ah]|rawda|روضة|الروضه/.test(s),omra=/\b(?:omra|umrah|umra)\b|عمرة|العمره/.test(s);
    return {dates:[...dates],times:[...times],kind:raw&&!omra?'raw':omra&&!raw?'omra':'',status:/awaiting confirmation|en attente|بانتظار التأكيد|لم يتم التأكيد/.test(s)?'pending':null};
  }
  const places=[
    ['quba','Mosquée de Quba','مسجد قباء'],['uhud','Uhud et martyrs','أحد والشهداء'],
    ['qiblatayn','Mosquée Qiblatayn','مسجد القبلتين'],['trench','Sept Mosquées','المساجد السبعة'],
    ['nabawiArchitecture','Architecture du Nabawi','عمارة المسجد النبوي'],
    ['hiraCave','Hira et histoire de la Révélation','حراء وتاريخ الوحي'],
    ['thawrCave','Thawr et histoire de l’Hégire','ثور وتاريخ الهجرة'],
    ['haram','Haram et patrimoine','المسجد الحرام والتراث']
  ];
  const key='rafik.nusuk.excursions.v2',ms=v=>Date.parse(v+':00+03:00');
  const valid=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(v)&&v>='2026-12-26T00:00'&&v<='2027-01-07T23:59'&&Number.isFinite(ms(v))&&new Date(ms(v)+10800000).toISOString().slice(0,16)===v;
  const readTrips=()=>{try{const a=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(a)?a.filter(x=>x&&typeof x.id==='string'&&/^[a-f0-9-]{36}$/.test(x.id)&&typeof x.title==='string'&&x.title.length<=100&&valid(x.at)&&Number.isInteger(x.duration)&&x.duration>=15&&x.duration<=720):[];}catch{return []}};
  let busy=false;
  function mount(host,hooks){
    const ar=document.documentElement.lang==='ar',t=(f,a)=>ar?a:f,esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
    const url=p=>'https://www.nusuk.sa/'+(ar?'':'fr/')+p+'/';
    const link=(p,n)=>'<a href="'+url(p)+'" target="_blank" rel="noopener noreferrer">'+esc(n)+'</a>';
    const label=(id,f,a,html)=>'<label for="'+id+'">'+t(f,a)+'</label>'+html;
    const section=document.createElement('div');section.id='ns-connect';
    section.innerHTML='<details id="ns-import"><summary>'+t('Importer une capture de permis','استيراد لقطة تصريح')+'</summary>'+
      '<p class="ns-small">'+t('OCR local, sans transfert de l’image, du QR ou du texte. Vérifiez le voyageur sélectionné et le résultat. Les champs seuls sont conservés.','قراءة محلية دون إرسال الصورة أو الرمز أو النص. تحقق من المسافر والنتيجة. تُحفظ الحقول فقط.')+'</p>'+
      label('ns-image','Sélectionner une capture (15 Mo maximum)','اختر لقطة (15 ميغابايت كحد أقصى)','<input id="ns-image" type="file" accept="image/png,image/jpeg,image/webp">')+
      label('ns-text','Ou coller le texte extrait par le téléphone','أو ألصق النص المستخرج من الهاتف','<textarea id="ns-text" rows="3" maxlength="8000"></textarea>')+
      '<button type="button" id="ns-parse">'+t('Analyser le texte','تحليل النص')+'</button><p id="ns-scan-status" role="status"></p>'+
      '<div id="ns-candidate" hidden>'+label('ns-cand-kind','Type de rendez-vous','نوع الموعد','<select id="ns-cand-kind"><option value="">'+t('Sélectionner','اختر')+'</option><option value="raw">Rawdah · الروضة</option><option value="omra">Omra · العمرة</option></select>')+
      label('ns-cand-date','Date et heure saoudiennes à vérifier','راجع التاريخ والوقت بتوقيت السعودية','<input type="datetime-local" id="ns-cand-date" dir="ltr" min="2026-12-26T00:00" max="2027-01-07T23:59">')+
      '<p id="ns-cand-note"></p><button type="button" id="ns-apply">'+t('Valider dans Rafik','تحقق وأضف في رفيق')+'</button></div></details>'+
      '<details id="ns-catalog"><summary>'+t('Catalogue des services Nusuk','دليل خدمات نسك')+'</summary><p class="ns-small">'+t('Fiches officielles vérifiées le 23/12/2026. Connectez-vous dans Nusuk pour les démarches.','صفحات رسمية تم التحقق منها في 23/12/2026. سجّل دخولك في نسك لإجراء الخدمات.')+'</p>'+
      '<input id="ns-search" type="search" aria-label="'+t('Rechercher un service','البحث عن خدمة')+'" placeholder="'+t('Rechercher un service','البحث عن خدمة')+'"><div id="ns-catalog-list"></div></details>'+
      '<details id="ns-explore"><summary>'+t('Excursions et visites · programme','الجولات والزيارات · البرنامج')+'</summary>'+
      '<p>'+t('Les prestations sont à réserver dans Nusuk. Ces suggestions Rafik ne représentent ni une offre commerciale ni une disponibilité confirmée.','احجز الخدمات عبر نسك. هذه المقترحات ليست عروضًا تجارية أو مواعيد مؤكدة.')+'</p><div class="ns-links">'+link('service/tours',t('Offres de visites Nusuk','عروض جولات نسك'))+link('discover',t('Monuments officiels','المعالم الرسمية'))+'</div>'+
      label('ns-place','Suggestion Rafik','اقتراح رفيق','<select id="ns-place"><option value="">'+t('Autre visite','زيارة أخرى')+'</option>'+places.map((x,i)=>'<option value="'+i+'">'+esc(x[ar?2:1])+'</option>').join('')+'</select>')+
      label('ns-trip-title','Nom de la sortie','اسم الجولة','<input id="ns-trip-title" maxlength="100">')+
      label('ns-trip-at','Horaire saoudien','التوقيت السعودي','<input id="ns-trip-at" type="datetime-local" dir="ltr" min="2026-12-26T00:00" max="2027-01-07T23:59">')+
      label('ns-trip-duration','Durée en minutes','المدة بالدقائق','<input id="ns-trip-duration" type="number" min="15" max="720" step="15" value="90">')+
      '<button type="button" id="ns-trip-add">'+t('Ajouter au programme local','أضف للبرنامج المحلي')+'</button><p id="ns-trip-status" role="status"></p><div id="ns-trips"></div></details>';
    host.querySelector('.ns-form').prepend(section);
    const el=id=>section.querySelector('#'+id);
    function catalog(){
      const q=el('ns-search').value.toLowerCase();
      el('ns-catalog-list').innerHTML=services.filter(x=>x.slice(1,3).join(' ').toLowerCase().includes(q)).map(x=>'<div class="ns-service"><strong>'+esc(x[ar?2:1])+'</strong><small>'+({web:t('Web / app · connexion possible','الموقع / التطبيق · قد يلزم الدخول'),app:t('Dans l’application Nusuk','داخل تطبيق نسك'),public:t('Information publique','معلومات عامة')})[x[3]]+'</small>'+link(x[0],t('Fiche officielle','الصفحة الرسمية'))+'</div>').join('')||'<p>'+t('Aucun résultat','لا توجد نتائج')+'</p>';
    }
    function trips(){
      el('ns-trips').innerHTML=readTrips().map(x=>'<div class="ns-service"><strong>'+esc(x.title)+'</strong><small>'+esc(x.at.replace('T',' '))+' · '+x.duration+' min</small><button type="button" data-ns-delete="'+esc(x.id)+'">'+t('Retirer','حذف')+'</button></div>').join('');
    }
    function save(a){
      try{localStorage.setItem(key,JSON.stringify(a));el('ns-trip-status').textContent=t('Programme mis à jour','تم تحديث البرنامج');trips();hooks.refresh();}catch{el('ns-trip-status').textContent=t('Stockage indisponible','التخزين غير متاح');}
    }
    let candidate;
    function show(text){
      candidate=parse(text);el('ns-candidate').hidden=false;el('ns-cand-kind').value=candidate.kind;
      el('ns-cand-date').value=candidate.dates.length===1&&candidate.times.length===1?candidate.dates[0]+'T'+candidate.times[0]:'';
      el('ns-cand-note').textContent=(candidate.status==='pending'?t('Statut détecté : en attente de confirmation. ','بانتظار التأكيد. '):'')+t('Vérifiez type, date et heure. La confirmation officielle reste dans Nusuk.','راجع النوع والتاريخ والوقت. التأكيد الرسمي في نسك فقط.');
      el('ns-scan-status').textContent=candidate.dates.length===1&&candidate.times.length===1?t('Date et heure détectées','تم اكتشاف التاريخ والوقت'):t('Date ou heure ambiguë : complétez manuellement.','التاريخ أو الوقت غير واضح: أكمل يدويًا.');
      el('ns-text').value='';
    }
    el('ns-search').oninput=catalog;
    el('ns-place').onchange=()=>{const x=places[Number(el('ns-place').value)];if(el('ns-place').value!==''&&x)el('ns-trip-title').value=x[ar?2:1];};
    el('ns-parse').onclick=()=>show(el('ns-text').value);
    el('ns-image').onchange=async()=>{
      const input=el('ns-image'),file=input.files[0];if(!file||busy)return;
      if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>15000000){el('ns-scan-status').textContent=t('Image non compatible ou trop grande.','صورة غير مدعومة أو كبيرة جدًا.');return;}
      busy=true;input.disabled=true;el('ns-scan-status').textContent=t('Lecture locale en cours…','جارٍ القراءة محليًا…');let worker;
      try{
        const base=new URL('vendor/ocr/',document.baseURI).href;
        if(!root.Tesseract)await new Promise((resolve,reject)=>{
          const script=document.createElement('script');script.src=base+'tesseract.min.js';script.onload=resolve;script.onerror=reject;document.head.append(script);
        });
        worker=await root.Tesseract.createWorker(['eng','fra','ara'],1,{workerPath:base+'worker.min.js',corePath:base+'tesseract-core-lstm.wasm.js',langPath:base,workerBlobURL:false,cacheMethod:'none'});
        const {data}=await worker.recognize(file);if(section.isConnected)show(data.text);
      }catch{if(section.isConnected)el('ns-scan-status').textContent=t('Lecture indisponible. Collez le texte ou saisissez manuellement.','القراءة غير متاحة. ألصق النص أو أدخل يدويًا.');}
      finally{try{if(worker)await worker.terminate();}finally{busy=false;input.disabled=false;input.value='';}}
    };
    el('ns-apply').onclick=()=>{
      const k=el('ns-cand-kind').value,v=el('ns-cand-date').value;
      if(!['raw','omra'].includes(k)||!valid(v)){el('ns-scan-status').textContent=t('Choisissez un type et un horaire valide durant le séjour.','اختر النوع والموعد المناسب خلال الرحلة.');return;}
      hooks.apply(k,v,candidate?.status);
    };
    el('ns-trip-add').onclick=()=>{
      const title=el('ns-trip-title').value.trim(),at=el('ns-trip-at').value,duration=Number(el('ns-trip-duration').value),a=readTrips();
      if(!title||title.length>100||!valid(at)||!Number.isInteger(duration)||duration<15||duration>720){el('ns-trip-status').textContent=t('Renseignez le nom, la date et une durée de 15 à 720 minutes.','أدخل الاسم والتاريخ والمدة بين 15 و720 دقيقة.');return;}
      if(a.some(x=>x.title===title&&x.at===at)){el('ns-trip-status').textContent=t('Déjà ajouté','مضاف سابقًا');return;}
      save([...a,{id:crypto.randomUUID(),title,at,duration}]);
    };
    el('ns-trips').onclick=e=>{const id=e.target.closest('button')?.dataset.nsDelete;if(id)save(readTrips().filter(x=>x.id!==id));};
    catalog();trips();
  }
  const api={services,places,parse,valid,readTrips,mount};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.NusukConnect=api;
})(typeof window!=='undefined'?window:globalThis);

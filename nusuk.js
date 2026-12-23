'use strict';
window.initNusuk = function () {
  const el=id=>document.getElementById(id), root=el('nusuk'), body=el('ns-body');
  if(!root?.querySelector?.('summary')||!body)return;
  const arabic=()=>document.documentElement.lang==='ar';
  const t=(f,a)=>arabic()?a:f;
  const key='rafik.nusuk.2026.v1', hour=3600000;
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const stamp=v=>new Intl.DateTimeFormat(arabic()?'ar-SA':'fr-FR',{timeZone:'Asia/Riyadh',calendar:'gregory',numberingSystem:'latn',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(v);
  const ms=v=>Date.parse(v+':00+03:00');
  const valid=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(v)&&v>='2026-12-26T00:00'&&v<='2027-01-07T23:59'&&Number.isFinite(ms(v))&&new Date(ms(v)+3*hour).toISOString().slice(0,16)===v;
  let current=0,failed=false,watch=null,gps='',people;
  const empty=()=>({name:'',group:'',child:false,adult:'',raw:'',omra:'',confirmed:false,skip:false});
  function read(){
    let data=[];
    try{data=JSON.parse(localStorage.getItem(key)||'[]')||[];}catch{failed=true;}
    return Array.from({length:7},(_,i)=>{
      const p=data[i]||{}, d=empty();
      for(const k in d)if(typeof p[k]===typeof d[k])d[k]=p[k];
      for(const k of ['raw','omra'])if(!valid(d[k]))d[k]='';
      if(!d.raw)d.confirmed=false;
      if(!['m','f'].includes(d.group))d.group='';
      if(d.raw)d.skip=false;
      return d;
    });
  }
  people=read();
  const who=i=>people[i].name.trim()||t('Voyageur ','مسافر ')+(i+1);
  const label=k=>k==='raw'?t('Rawdah','الروضة'):t('Omra','العمرة');
  const url=path=>'https://www.nusuk.sa/'+t('fr/','')+path+'/';
  const link=(href,title)=>'<a href="'+href+'" target="_blank" rel="noopener noreferrer">'+title+'</a>';
  const options=(pairs,value)=>pairs.map(([k,v])=>'<option value="'+k+'" '+(k===value?'selected':'')+'>'+esc(v)+'</option>').join('');
  function save(){
    try{localStorage.setItem(key,JSON.stringify(people));failed=false;}catch{failed=true;}
    refresh();
  }
  function events(){
    const all=[];
    people.forEach((p,i)=>{
      for(const k of ['raw','omra'])if(p[k])all.push({p,i,k,at:ms(p[k]),day:p[k].slice(0,10)});
    });
    return all.sort((a,b)=>a.at-b.at);
  }
  function message({p,k,at},now){
    const h=(at-now)/hour;
    if(h<=0)return t('Heure passée · vérifier le suivi','انقضى الموعد · راجع الحالة');
    if(k==='omra')return t('Permis saisi · vérifier l’accès dans Nusuk','تم تسجيل التصريح · تحقّق من الدخول في نسك');
    if(!p.confirmed){
      if(h<=2)return t('Délai de confirmation écoulé · vérifier dans Nusuk','انتهت مهلة التأكيد · راجع نسك');
      if(h<=48)return (h<=6?t('Urgent · ','عاجل · '):'')+t('Confirmer dans Nusuk avant le ','أكّد في نسك قبل ')+stamp(at-2*hour);
      return t('Confirmer dès le ','بداية التأكيد ')+stamp(at-48*hour);
    }
    return h<=0.5?t('Rejoindre la file avec le QR Nusuk','توجّه إلى المسار برمز نسك'):t('Présence confirmée selon votre saisie','تم تأكيد الحضور حسب تسجيلك');
  }
  function itinerary(all){
    for(const card of document.querySelectorAll('.family-program-day')){
      const items=all.filter(e=>e.day===card.dataset.date);
      card.querySelector('.ns-program')?.remove();
      card.querySelector('summary .ns-count')?.remove();
      for(const li of card.querySelectorAll('.family-timeline li'))li.classList.remove('ns-overlap');
      const outings=window.NusukConnect.readTrips().filter(x=>x.at.slice(0,10)===card.dataset.date);
      if(!items.length&&!outings.length)continue;
      const box=document.createElement('div');box.className='ns-program';
      const title=document.createElement('strong');
      title.textContent=t('Nusuk · Vos horaires prioritaires','نسك · الأولوية لمواعيدكم');
      box.append(title);
      const badge=document.createElement('span');badge.className='ns-count';badge.textContent=' · '+t('Nusuk','نسك')+' '+(items.length+outings.length);
      card.querySelector('summary').append(badge);
      for(const e of items){
        const row=document.createElement('p');
        row.textContent=who(e.i)+' · '+label(e.k)+' · '+stamp(e.at)+(e.k==='raw'?t(' · Sur place dès ',' · الحضور ')+stamp(e.at-hour/2):'')+' · '+message(e,Date.now());
        box.append(row);
        const start=e.at-(e.k==='raw'?hour/2:0);
        for(const li of card.querySelectorAll('.family-timeline li')){
          const parts=li.querySelector('bdi')?.textContent.split('–');
          if(parts?.length!==2)continue;
          const [a,b]=parts.map(v=>ms(e.day+'T'+v));
          if(start<b&&e.at>=a&&!/Rawdah (pour|vers)|pour la Rawdah vers|Tawaf, sept/.test(li.textContent))li.classList.add('ns-overlap');
        }
      }
      for(const x of outings){
        const at=ms(x.at),end=at+x.duration*60000,row=document.createElement('p');
        const conflict=items.some(e=>at<e.at+hour/2&&end>e.at-hour/2);
        row.textContent=t('Excursion personnelle · ','جولة شخصية · ')+x.title+' · '+stamp(at)+' · '+x.duration+' min'+(conflict?t(' · Vérifier le conflit avec un permis',' · راجع التعارض مع التصريح'):'');
        if(conflict)row.className='ns-overlap';box.append(row);
        for(const li of card.querySelectorAll('.family-timeline li')){
          const parts=li.querySelector('bdi')?.textContent.split('–');
          if(parts?.length!==2)continue;
          const [a,b]=parts.map(v=>ms(x.at.slice(0,10)+'T'+v));
          if(at<b&&end>a)li.classList.add('ns-overlap');
        }
      }
      const note=document.createElement('p');
      note.textContent=t('Les propositions ci-dessous restent indicatives. En orange, les activités à réexaminer au moment de l’arrivée ou du rendez-vous.','البرنامج أدناه مقترح. راجع الأنشطة بالبرتقالي التي تتزامن مع الحضور أو الموعد.');
      box.append(note);
      card.querySelector('summary').after(box);
    }
  }
  function refresh(){
    const now=Date.now(),all=events(),p=people[current];
    const count=k=>people.filter(q=>q[k]).length;
    el('ns-summary').textContent=t('Rawdah confirmée ','تأكيد الروضة ')+(count('skip')===7?t('· non prévue','· غير مقررة'):count('confirmed')+'/'+(7-count('skip')))+'  ·  '+t('Permis Omra ','تصاريح العمرة ')+count('omra')+'/7';
    const next=all.find(e=>e.k==='raw'&&e.p.confirmed&&e.at>now&&e.at-now<=hour/2)||all.find(e=>e.k==='raw'&&!e.p.confirmed&&e.at>now&&e.at-now<=48*hour)||all.find(e=>e.at>now);
    el('ns-action').textContent=next?who(next.i)+' · '+label(next.k)+' · '+stamp(next.at)+' · '+message(next,now):
      all.length?t('Vérifier les démarches restantes','راجع الإجراءات المتبقية'):t('Commencer le suivi des 7 voyageurs','ابدأ متابعة المسافرين السبعة');
    el('ns-store').textContent=failed?t('Stockage indisponible · saisie temporaire uniquement','تعذّر الحفظ · البيانات مؤقتة فقط'):t('Suivi manuel sur cet appareil uniquement. Aucune synchronisation avec Nusuk ou les autres téléphones.','متابعة يدوية على هذا الجهاز فقط دون مزامنة مع نسك أو الهواتف الأخرى.');
    el('ns-grid').innerHTML=people.map((q,i)=>`<button type="button" data-person="${i}" aria-pressed="${i===current}"><b>${esc(who(i))}</b><span>${q.skip?'—':q.confirmed?'✓':q.raw?'◷':'○'} · ${q.omra?'✓':'○'}</span></button>`).join('');
    el('ns-alerts').replaceChildren();
    for(const e of all.filter(e=>e.i===current)){
      const line=document.createElement('p');
      line.textContent=label(e.k)+' · '+stamp(e.at)+' · '+message(e,now)+(e.k==='raw'?t(' · Rassemblement le ',' · التجمّع ')+stamp(e.at-hour/2):'');
      el('ns-alerts').append(line);
    }
    if(p.child&&!p.adult.trim())el('ns-alerts').append(t('Précisez qui accompagnera l’enfant en cas de refus.','حدّد مرافق الطفل إن تعذّر الدخول.'));
    if(p.raw&&!p.group)el('ns-alerts').append(t(' Vérifier le parcours hommes ou femmes.',' تحقّق من مسار الرجال أو النساء.'));
    el('ns-cal').disabled=!all.some(e=>e.i===current&&e.at>now)&&!window.NusukConnect.readTrips().some(x=>ms(x.at)>now);
    el('ns-confirm').disabled=!p.raw;
    itinerary(all);
  }
  function render(){
    const p=people[current],rawLink=url('rawdah'),omraLink=url('service/umrah-permit');
    const existing=new Set([...body.querySelectorAll('details[open]')].map(n=>n.id));
    const field=(k,title)=>`<label>${title}<input type="datetime-local" id="ns-${k}" data-field="${k}" min="2026-12-26T00:00" max="2027-01-07T23:59" value="${esc(p[k])}" dir="ltr"></label>`;
    body.innerHTML=`
      <div class="ns-links">${link('https://onelink.to/nusukportal1',t('Installer Nusuk','تحميل نسك'))}${link(rawLink,t('Réserver la Rawdah','حجز الروضة'))}${link(omraLink,t('Permis Omra','تصريح العمرة'))}</div>
      <p id="ns-store"></p>
      <details id="ns-help"><summary>${t('Comment réserver en 3 étapes','طريقة الحجز في ٣ خطوات')}</summary>
        <ol class="ns-steps"><li>${t('Ouvrez Nusuk et connectez-vous. Vérifiez les accompagnants éligibles, y compris les enfants.','سجّل الدخول إلى نسك وتحقّق من أهلية المرافقين بمن فيهم الأطفال.')}</li>
        <li>${t('Rawdah → Permis de prière → Hommes ou Femmes → Accompagnants → Date et heure → Réserver. Confirmez ensuite la présence entre 48 h et 2 h avant. Présentez-vous 30 min en avance avec chaque QR officiel.','الروضة ← تصريح الصلاة ← رجال أو نساء ← المرافقون ← التاريخ والوقت ← حجز. أكّد الحضور بين 48 وساعتين قبل الموعد واحضر قبل 30 دقيقة مع رمز كل زائر.')}</li>
        <li>${t('Pour la Omra, ouvrez les permis, choisissez le permis d’Omra puis le créneau et vérifiez chaque bénéficiaire. Reportez ensuite les horaires ici. Conservez les QR dans Nusuk.','للعمرة افتح التصاريح واختر تصريح العمرة والموعد وتحقّق من كل مستفيد. سجّل المواعيد هنا واحتفظ بالرموز في نسك.')}</li></ol>
        <p>${t('À Médine, si la liste est complète, essayez le Parcours immédiat près du Nabawi. Nouveaux créneaux toutes les 20 min selon disponibilité.','عند اكتمال الحجوزات جرّب المسار الفوري قرب المسجد النبوي. تتجدد المواعيد كل 20 دقيقة حسب التوفر.')}</p>
        ${link(url('service/rawdah-permit'),t('Guide officiel Nusuk','دليل نسك الرسمي'))} · <a href="tel:1966">${t('Aide en Arabie · 1966','الدعم داخل المملكة · 1966')}</a>
      </details>
      <h3>${t('Choisir un voyageur','اختر مسافرًا')}</h3>
      <div id="ns-grid"></div>
      <p class="ns-small">${t('Rawdah · Omra　 ○ à faire　 ◷ à confirmer　 ✓ saisi comme confirmé　 — non prévu','الروضة · العمرة　 ○ مطلوب　 ◷ ينتظر التأكيد　 ✓ مسجّل كمؤكد　 — غير مقرر')}</p>
      <div class="ns-form">
        <div class="ns-pair"><label>${t('Prénom ou alias','الاسم المختصر')}<input maxlength="24" data-field="name" value="${esc(p.name)}" placeholder="${t('Voyageur ','مسافر ')+(current+1)}" autocomplete="off"></label>
        <label>${t('Parcours Rawdah','مسار الروضة')}<select data-field="group">${options([['',t('À préciser','حدّد المسار')],['f',t('Femmes','نساء')],['m',t('Hommes','رجال')]],p.group)}</select></label></div>
        <label class="ns-check"><input type="checkbox" data-field="child" ${p.child?'checked':''}>${t('Enfant · accès à vérifier dans Nusuk','طفل · تحقّق من أهلية الدخول في نسك')}</label>
        <label id="ns-adult" ${p.child?'':'hidden'}>${t('Adulte de relais si accès refusé','المرافق البديل إذا تعذّر الدخول')}<input maxlength="24" data-field="adult" value="${esc(p.adult)}"></label>
        <p class="ns-hint">${t('Heure saoudienne (UTC+3). Saisissez uniquement les créneaux obtenus dans Nusuk. Effacez le champ en cas d’annulation.','بتوقيت السعودية. أدخل المواعيد المحجوزة في نسك فقط وامسح الموعد عند إلغائه.')}</p>
        ${field('raw',t('Rawdah · créneau réservé','الروضة · موعد محجوز'))}
        <label class="ns-check"><input type="checkbox" id="ns-confirm" data-field="confirmed" ${p.confirmed?'checked':''}>${t('Présence confirmée dans Nusuk (QR à vérifier)','أكّدت الحضور في نسك (تحقّق من الرمز)')}</label>
        <label class="ns-check"><input type="checkbox" id="ns-skip" data-field="skip" ${p.skip?'checked':''} ${p.raw?'disabled':''}>${t('Visite non prévue ou non éligible','الزيارة غير مقررة أو غير مؤهل')}</label>
        ${field('omra',t('Omra · horaire du permis délivré','العمرة · موعد التصريح الصادر'))}
        <div id="ns-alerts" role="status"></div>
        <button type="button" id="ns-cal">${t('Exporter mes rappels (.ics)','تصدير التذكيرات (.ics)')}</button>
        <p class="ns-small">${t('Importez le fichier dans votre agenda et vérifiez les alertes. Les excursions personnelles ont un rappel à 1 h. Pour la Rawdah, rappels à 48 h, 6 h et 2 h, puis 30 min avant. À 2 h, la confirmation est déjà close. Après modification, remplacez les anciens événements.','استورد الملف إلى التقويم وتحقّق من التنبيهات. تذكير الجولات قبل ساعة. تذكير قبل 48 و6 وساعتين ثم 30 دقيقة. عند بقاء ساعتين ينتهي التأكيد. استبدل المواعيد القديمة بعد التغيير.')}</p>
      </div>
      <p>${t('Propositions uniquement · 29 déc. à 06 h 30 (femmes) et 12 h 45 (hommes), repli le 30. Omra le 31 à 20 h 50.','مجرد اقتراحات · 29 ديسمبر 06:30 للنساء و12:45 للرجال والبديل يوم 30. العمرة يوم 31 الساعة 20:50.')}</p>
      <a href="#programme">${t('Voir les horaires et conflits dans le programme','عرض المواعيد والتعارضات في البرنامج')}</a>
      <p class="ns-small">${t('Rappel à l’écran près du Nabawi · rayon indicatif de 1 km. Position traitée ici, sans enregistrement. Le suivi s’arrête si la page passe en arrière-plan.','تذكير على الشاشة قرب المسجد النبوي في نطاق تقريبي لكيلومتر. الموقع لا يُحفظ ويتوقف التتبع في الخلفية.')}</p>
      <button type="button" id="ns-geo"></button><p id="ns-loc" role="status"></p>
      <details id="ns-services"><summary>${t('Services officiels utiles','خدمات رسمية مفيدة')}</summary>
        <div class="ns-links">${link('https://alharamain.gov.sa/public/?page=interactive_maps_'+t('en','ar'),t('Plans des deux mosquées','خرائط الحرمين'))}${link(url('service/haramain-train'),t('Train Haramain','قطار الحرمين'))}${link('https://www.kaia.sa/en/flights?tab=1',t('Départs de Djeddah · AT253','مغادرة جدة · AT253'))}${link('https://www.moh.gov.sa/en/healthawareness/pilgrims-health/pages/937.aspx',t('Santé · service 937','الصحة · خدمة 937'))}<a href="tel:937">${t('Appeler le 937','اتصل بـ 937')}</a></div>
      </details>`;
    const icons=[
      '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 7 0 0 1 16 0v2"/>',
      '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v5m10-5v5M3 10h18m-13 5 3 3 5-5"/>',
      '<path d="M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4zm6 4v6m4-6v6m3-6v6"/>'
    ];
    body.querySelectorAll('.ns-steps li').forEach((li,i)=>li.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">'+icons[i]+'</svg>'));
    window.NusukConnect.mount(body,{refresh,apply(k,v,status){
      const p=people[current];
      if(p[k]&&p[k]!==v&&!window.confirm(t('Remplacer le rendez-vous dans Rafik uniquement ?','استبدال الموعد في رفيق فقط؟')))return;
      if(k==='raw'&&(p.raw!==v||status==='pending')){p.confirmed=false;p.skip=false;}
      p[k]=v;save();render();el('ns-import').open=true;el('ns-scan-status').textContent=t('Rendez-vous ajouté localement.','تمت إضافة الموعد محليًا.');
    }});
    for(const id of existing)if(el(id))el(id).open=true;
    refresh();geoText();
  }
  // Calendar dates are converted from Saudi wall time to UTC, even in Morocco.
  function calendar(){
    const now=Date.now(), iso=n=>new Date(n).toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
    const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Rafik Omra//Nusuk//FR','CALSCALE:GREGORIAN'];
    for(const {i,k,at,p} of events()){
      if(i!==current||at<=now)continue;
      const raw=k==='raw',title='Nusuk - '+label(k)+' #'+(i+1);
      lines.push('BEGIN:VEVENT','UID:rafik-2026-'+i+'-'+k+'@berouayel.github.io','DTSTAMP:'+iso(now),'DTSTART:'+iso(at),'SUMMARY:'+title);
      const alerts=raw?[[2880,t('Confirmer dans Nusuk','أكّد في نسك')],[360,t('Vérifier la confirmation','راجع التأكيد')],[120,t('Vérifier le QR maintenant','تحقق من الرمز')],[30,t('Rassemblement','وقت الحضور')]]:[[360,t('Préparer le permis','جهّز التصريح')],[120,t('Vérifier le permis','راجع التصريح')]];
      for(const [n,desc] of alerts){
        if(at<=now+n*60000||raw&&p.confirmed&&n>120)continue;
        lines.push('BEGIN:VALARM','TRIGGER:-PT'+n+'M','ACTION:DISPLAY','DESCRIPTION:'+desc,'END:VALARM');
      }
      lines.push('END:VEVENT');
    }
    for(const x of window.NusukConnect.readTrips()){
      const at=ms(x.at);if(at<=now)continue;
      const safe=x.title.replace(/[\\;,]/g,c=>'\\'+c).replace(/[\r\n]/g,' ');
      lines.push('BEGIN:VEVENT','UID:rafik-tour-'+x.id+'@berouayel.github.io','DTSTAMP:'+iso(now),'DTSTART:'+iso(at),'DTEND:'+iso(at+x.duration*60000),'SUMMARY:'+safe);
      if(at>now+hour)lines.push('BEGIN:VALARM','TRIGGER:-PT60M','ACTION:DISPLAY','DESCRIPTION:'+t('Excursion personnelle','جولة شخصية'),'END:VALARM');
      lines.push('END:VEVENT');
    }
    lines.push('END:VCALENDAR','');
    const file=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'}));
    const a=document.createElement('a');a.href=file;a.download='Rafik-Nusuk-'+(current+1)+'.ics';
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(file),30000);
  }
  function geoText(){
    el('ns-geo').textContent=watch===null?t('Activer le rappel de proximité','تفعيل تذكير القرب'):t('Arrêter le suivi de proximité','إيقاف تذكير القرب');
    el('ns-loc').textContent=({
      near:t('Près du Nabawi · consultez le Parcours immédiat dans Nusuk. Seul Nusuk confirme la disponibilité.','قرب المسجد النبوي · راجع المسار الفوري في نسك للتحقق من المواعيد.'),
      far:t('Hors du rayon indicatif de 1 km.','خارج النطاق التقريبي لكيلومتر واحد.'),
      weak:t('Position trop imprécise.','الموقع غير دقيق.'),
      wait:t('Localisation en cours…','جار تحديد الموقع…'),
      error:t('Position indisponible. Vérifiez les autorisations ou ouvrez directement Nusuk.','تعذّر تحديد الموقع. تحقّق من الإذن أو افتح نسك مباشرة.')
    })[gps]||'';
    el('ns-near').hidden=gps!=='near';el('ns-near').textContent=gps==='near'?el('ns-loc').textContent:'';
  }
  function stop(){
    if(watch!==null)navigator.geolocation.clearWatch(watch);
    watch=null;gps='';geoText();
  }
  function proximity(){
    if(watch!==null)return stop();
    const fail=()=>{stop();gps='error';geoText();};
    if(!navigator.geolocation)return fail();
    gps='wait';
    try{
      watch=navigator.geolocation.watchPosition(({coords:c})=>{
        if(watch===null)return;
        const d=Math.hypot((c.latitude-24.46865)*111.2,(c.longitude-39.61117)*101.2);
        gps=c.accuracy>300?'weak':d<=1?'near':'far';geoText();
      },fail,{maximumAge:30000,timeout:20000});
      geoText();
    }catch{fail();}
  }
  root.querySelector('summary').insertAdjacentHTML('beforeend','<span id="ns-near" hidden></span>');
  body.addEventListener('click',event=>{
    const btn=event.target.closest('button');if(!btn)return;
    if(btn.dataset.person!==undefined){
      current=Number(btn.dataset.person);render();
      el('ns-grid').children[current].focus({preventScroll:true});
    }
    if(btn.id==='ns-cal')calendar();
    if(btn.id==='ns-geo')proximity();
  });
  body.addEventListener('input',event=>{
    const input=event.target,k=input.dataset.field,p=people[current];
    if(!k||!Object.hasOwn(p,k))return;
    if(!input.validity.valid){input.reportValidity();return;}
    const value=input.type==='checkbox'?input.checked:input.value;
    if((k==='raw'||k==='omra')&&value&&!valid(value))return;
    if(k==='raw'&&value!==p.raw){
      p.confirmed=false;el('ns-confirm').checked=false;
      if(value){p.skip=false;el('ns-skip').checked=false;}
      el('ns-skip').disabled=!!value;
    }
    if(k==='child')el('ns-adult').hidden=!value;
    p[k]=value;save();
  });
  body.addEventListener('focusout',event=>{
    const input=event.target,k=input.dataset.field;
    if((k==='raw'||k==='omra')&&!input.validity.valid)input.value=people[current][k];
  });
  window.addEventListener('storage',e=>{if(e.key===key||e.key===null){people=read();render();}});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else refresh();});
  window.addEventListener('pagehide',stop);
  setInterval(()=>{if(!document.hidden)refresh();},30000);
  return {render};
};

// Shared times are entered in Arabia Standard Time (UTC+3 throughout the year).
function stayCalendar(row){
  const iso=value=>new Date(value).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
  const escape=value=>String(value).replace(/\\/g,'\\\\').replace(/\r\n|\n|\r/g,'\\n').replace(/[,;]/g,'\\$&');
  const fold=line=>{
    let out='',size=0;
    for(const char of line){const bytes=new TextEncoder().encode(char).length;if(size+bytes>75){out+='\r\n ';size=1;}out+=char;size+=bytes;}
    return out;
  };
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Omra//Family//FR','BEGIN:VEVENT','UID:'+row.id+'@compagnon-omra',
    'DTSTAMP:'+iso(row.created||Date.now()),'DTSTART:'+iso(row.at_time),'SUMMARY:'+escape(row.label),'DESCRIPTION:'+escape(row.note||''),
    'LOCATION:'+escape(row.lat+', '+row.lon),'GEO:'+row.lat+';'+row.lon,'END:VEVENT','END:VCALENDAR',''].map(fold).join('\r\n');
}
const stayBags=[
  [['Départ au miqat','الذهاب إلى الميقات'],[['Tenue d’ihram','ملابس الإحرام'],['Ceinture et sandales','الحزام والنعل'],['Sac pour les vêtements','حقيبة للملابس'],['Eau et téléphone','الماء والهاتف']]],
  [['Visite à Médine ou Badr','زيارة المدينة أو بدر'],[['Chaussures de marche','حذاء للمشي'],['Eau et protection solaire','ماء ووقاية من الشمس'],['Batterie et câble','بطارية وكابل'],['Point de rencontre enregistré','حفظ نقطة اللقاء']]],
  [['Omra depuis le Fairmont','العمرة من فيرمونت'],[['Sac à chaussures','حقيبة للأحذية'],['Point de retour convenu','الاتفاق على نقطة العودة'],['Téléphone chargé','هاتف مشحون'],['Carte de chambre','بطاقة الغرفة']]],
  [['Route vers Djeddah','الطريق إلى جدة'],[['Documents personnels','الوثائق الشخصية'],['Bagages et chargeurs','الأمتعة والشواحن'],['Réservation ou terminal vérifié','مراجعة الحجز أو مبنى المطار']]]
];
// Selected checkpoints for the vector plans. The prayer hall gates and courtyard gates use different numbering.
const hotelPoints={
  fairmont:[
    [['Porte 1 · Roi Abdulaziz','باب 1 · الملك عبد العزيز'],[21.42104,39.82584],'#1c6a51'],
    [['Toilettes hommes 3 · sous-sol','دورات مياه الرجال 3 · تحت الأرض'],[21.41998,39.82627],'#684675'],
    [['Toilettes femmes 4 · sous-sol','دورات مياه النساء 4 · تحت الأرض'],[21.41994,39.82509],'#684675'],
    [['Ablutions hommes · sous-sol','وضوء الرجال · تحت الأرض'],[21.42049,39.82557],'#684675']
  ],
  millenniumTaiba:[
    [['Othman Ibn Affan · portes 24 à 26','عثمان بن عفان · الأبواب 24 إلى 26'],[24.46994,39.6123761],'#1c6a51'],
    [['Abou Dhar Al-Ghifari · portes 31 et 32','أبو ذر الغفاري · البابان 31 و32'],[24.4688724,39.6132054],'#1c6a51'],
    [['Bab As-Salam · porte 1','باب السلام · 1'],[24.46744,39.61066],'#1c6a51'],
    [['Bab Al-Hijra · porte 4','باب الهجرة · 4'],[24.46786,39.61056],'#1c6a51'],
    [['Toilettes et ablutions · bloc 211','دورات المياه والوضوء · 211'],[24.467261,39.608709],'#684675'],
    [['Toilettes et ablutions · bloc 201','دورات المياه والوضوء · 201'],[24.466889,39.612548],'#684675'],
    [['Point d’eau Zamzam · cour ouest','نقطة مياه زمزم · الساحة الغربية'],[24.466126,39.607918],'#155f8e']
  ]
};
function initStay(ui,session,api){
  const {el,t,node,link,stamp}=ui;
  const text=(tag,pair)=>node(tag,t(...pair));
  const read=k=>{try{return JSON.parse(localStorage.getItem(k));}catch{return null;}};
  const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch{}};
  const action=(pair,fn)=>{const b=text('button',pair);b.type='button';b.className='btn';b.onclick=fn;return b;};
  const places=()=>tripDirectory.map(e=>({id:e.id,name:bilingual(e.name),point:e.address?.position||circuitPositions[e.id]})).filter(e=>e.point);
  const mapURL=(lat,lon)=>'https://www.google.com/maps/search/?api=1&query='+lat+','+lon;
  const info=pair=>{el('outing-status').textContent=pair?t(...pair):'';};
  let view='',room='',rows=[],answers=[],names=[],self='',last=0,loading=false,again=false,writing=false,offline=false;
  let lastDraw=null;
  let selected=null,picker=null,pin=null,hotelMap=null,hotelLayer=null,hotelKey='',uiLang='';
  const savedBag=read('omra-bag-phase');
  let bag=Number.isInteger(savedBag)&&stayBags[savedBag]?savedBag:0;
  const marks=read('omra-bag-checks')||{};
  function updateBagProgress(){
    const counts=stayBags.map(([,items],phase)=>({
      total:items.length,
      done:items.filter((_,index)=>marks[phase+'-'+index]).length
    }));
    const done=counts.reduce((sum,item)=>sum+item.done,0);
    const total=counts.reduce((sum,item)=>sum+item.total,0);
    el('progress-checklist-count').textContent=done+' / '+total;
    const bar=el('progress-checklist-bar');
    bar.max=total;
    bar.value=done;
    const phase=counts[bag];
    el('bag-progress').textContent=t(
      phase.done+' / '+phase.total+' cochés pour cette étape',
      phase.done+' / '+phase.total+' من عناصر هذه المرحلة'
    );
  }
  function drawBag(){
    const select=el('bag-phase');select.replaceChildren();
    stayBags.forEach(([label],i)=>{const o=text('option',label);o.value=i;select.append(o);});
    select.value=String(bag);
    const list=el('bag-items');list.replaceChildren();
    stayBags[bag][1].forEach((label,i)=>{const line=node('label'),check=node('input');line.className='travel-check';check.type='checkbox';check.checked=Boolean(marks[bag+'-'+i]);
      check.onchange=()=>{marks[bag+'-'+i]=check.checked;save('omra-bag-checks',marks);updateBagProgress();};line.append(check,text('span',label));list.append(line);});
    updateBagProgress();
  }
  el('bag-phase').onchange=()=>{bag=Number(el('bag-phase').value);save('omra-bag-phase',bag);drawBag();};
  function hotel(){
    const id=el('hotel-choice').value||'millenniumTaiba', med=id==='millenniumTaiba', point=circuitPositions[id], target=med?'nabawi':'haram';
    const box=el('hotel-info'),driver=node('p',med?'فندق جراند ميلينيوم الحرم، المبنى 109، شارع أبي عبيدة بن الجراح، المدينة المنورة':'فندق فيرمونت برج ساعة مكة الملكي، مجمع أبراج الساعة (وقف الملك عبد العزيز)، مكة المكرمة');
    driver.lang='ar';driver.dir='rtl';driver.className='hotel-driver';
    const angle=Math.round(adhan.Qibla(new adhan.Coordinates(...point)))%360;
    box.replaceChildren(driver,node('p',bilingual(arrivalGuides[id].arrival)),node('p',bilingual(arrivalGuides[id].walk)),
      text('p',med?['28–31 décembre 2026 · 3 nuits · petit-déjeuner inclus.',
        '28–31 ديسمبر 2026 · 3 ليالٍ · الإفطار مشمول.']:
        ['31 décembre 2026–7 janvier 2027 · 7 nuits · petit-déjeuner inclus.',
          '31 ديسمبر 2026–7 يناير 2027 · 7 ليالٍ · الإفطار مشمول.']),
      link(t('Voir les vols et les transferts','عرض الرحلات والتنقلات'),'#reservations'),
      node('p',t('Qibla depuis l’hôtel','القبلة من الفندق')+' · '+angle+'° '+t('depuis le nord vrai','من الشمال الجغرافي')),
      link(t('Trajet vers l’hôtel','المسار إلى الفندق'),'https://www.google.com/maps/dir/?api=1&destination='+point.join(',')),
      node('span',' · '),link(bilingual(arrivalGuides[id].source[0]),arrivalGuides[id].source[1]),
      text('p',med?['Réception de l’hôtel · +966 14 826 0000 · Arrivée dès 16 h, départ à 12 h.',
        'استقبال الفندق · +966 14 826 0000 · تسجيل الوصول من 16:00 والمغادرة عند 12:00.']:
        ['Réception de l’hôtel · +966 12 571 7777.','استقبال الفندق · +966 12 571 7777.']),
      text('p',['Point de rendez-vous suggéré · réception de l’hôtel.','مكان اللقاء المقترح · استقبال الفندق.']),
      text('p',['Plan hors connexion. Les accès et services peuvent changer. Sur place, suivez la signalétique.',
        'خريطة دون اتصال. قد تتغير المداخل والخدمات. اتبع اللوحات الإرشادية في الموقع.']),
      link(t('Carte officielle des mosquées · ascenseurs et services','الخريطة الرسمية للحرمين · المصاعد والخدمات'),
        'https://alharamain.gov.sa/public/?page=interactive_maps_'+(document.documentElement.lang==='ar'?'ar':'en')));
    const attribution=text('small',['Repères indicatifs · ','معالم إرشادية · ']);
    attribution.append(link('UmrahMap',med?'https://maps.umrahcore.com/madinah/gates':'https://maps.umrahcore.com/facilities'));
    if(med)attribution.append(' · ',link('ZiyarahCheck','https://www.ziyarahcheck.com/cities/madinah'));
    box.append(attribution);
    if(typeof L==='undefined')return;
    if(!hotelMap){hotelMap=L.map(el('hotel-streets'),{scrollWheelZoom:false,minZoom:14,maxZoom:19}).setView(point,16);hotelLayer=L.layerGroup().addTo(hotelMap);}
    hotelMap.invalidateSize();
    const key=id+document.documentElement.lang;
    if(hotelKey===key)return;hotelKey=key;hotelLayer.clearLayers();
    for(const [kind,name,points] of hotelStreets[id]){
      const path=L.polyline(points,{color:/^(primary|secondary|tertiary|trunk)/.test(kind)?'#9c6727':'#75877c',weight:/^(footway|path|steps)/.test(kind)?2:4,opacity:.85}).addTo(hotelLayer);
      if(name)path.bindTooltip(node('span',name));
    }
    for(const key of [id,target,med?'ghamama':'kingGate']){
      const p=places().find(x=>x.id===key),name=p?.name||(key==='kingGate'?t('Porte King Abdulaziz','باب الملك عبد العزيز'):key);
      L.circleMarker(circuitPositions[key],{radius:key===id?9:6,color:key===id?'#154c74':'#695020',fillOpacity:1}).addTo(hotelLayer).bindTooltip(node('span',name),{permanent:key===id,direction:'top'});
    }
    const points=hotelPoints[id];
    function mapPoint(label,coordinates,color){
      const marker=L.circleMarker(coordinates,{radius:6,color,weight:2,fillOpacity:.82}).addTo(hotelLayer)
        .bindTooltip(text('span',label),{direction:'top'});
      return action(label,()=>{
        hotelMap.setView(coordinates,Math.max(17,hotelMap.getZoom()),{animate:false});
        marker.openTooltip();
      });
    }
    el('hotel-points').replaceChildren(...points.map(([label,coordinates,color])=>mapPoint(label,coordinates,color)));
    const bounds=L.latLngBounds([point,circuitPositions[target],...points.map(([,coordinates])=>coordinates)]);
    hotelMap.setMaxBounds(null);
    hotelMap.fitBounds(bounds,{padding:[26,26],maxZoom:17,animate:false});
    hotelMap.setMaxBounds(bounds.pad(.65));
  }
  el('hotel-choice').onchange=()=>{save('omra-stay-hotel',el('hotel-choice').value);if(hotelMap)hotelMap.setMaxBounds(null);hotel();};
  el('hotel-choice').value=read('omra-stay-hotel')==='fairmont'?'fairmont':'millenniumTaiba';
  function populatePlaces(){
    const select=el('outing-place'),before=select.value;select.replaceChildren();
    for(const place of places()){const opt=node('option',place.name);opt.value=place.id;select.append(opt);}
    select.value=before||el('hotel-choice').value||'millenniumTaiba';
  }
  const point=()=>selected||places().find(p=>p.id===el('outing-place').value)?.point;
  function drawPoint(){
    const p=point();el('outing-point').textContent=p?p.map(n=>Number(n).toFixed(5)).join(', '):'';
    if(pin&&p)pin.setLatLng(p);
  }
  el('outing-place').onchange=()=>{selected=null;drawPoint();if(picker&&point())picker.setView(point(),16);};
  el('outing-pick').onclick=()=>{
    const host=el('outing-picker');host.hidden=!host.hidden;if(host.hidden||typeof L==='undefined')return;
    const p=point()||circuitPositions.millenniumTaiba;
    if(!picker){picker=L.map(host).setView(p,16);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap contributors'}).addTo(picker);
      pin=L.circleMarker(p,{radius:8}).addTo(picker);picker.on('click',e=>{selected=[+e.latlng.lat.toFixed(6),+e.latlng.lng.toFixed(6)];drawPoint();});}
    picker.invalidateSize();picker.setView(p,16);drawPoint();
  };
  function open(kind){
    lastDraw=null;view=kind;const isOut=kind==='plan'||kind==='meet';
    el('hotel-panel').hidden=kind!=='hotel';el('outing-panel').hidden=!isOut;
    if(isOut){if(!el('outing-when').value)el('outing-when').value=new Date(Date.now()+3*3600000+1800000).toISOString().slice(0,16);
      renderOutings();drawPoint();refresh(true);}
    if(kind==='hotel')hotel();
    const section=el(kind==='hotel'?'hotel-panel':kind==='group'?'group-panel':'outing-panel');
    section.focus();section.scrollIntoView({block:'start'});
  }
  function qr(row,box){
    box.replaceChildren();const code=qrcode(0,'M');code.addData(mapURL(row.lat,row.lon));code.make();
    const c=node('canvas'),n=code.getModuleCount(),scale=4;c.width=c.height=(n+8)*scale;
    c.setAttribute('role','img');c.setAttribute('aria-label',t('QR du lieu','رمز موقع اللقاء'));
    const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='#111';
    for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(code.isDark(y,x))ctx.fillRect((x+4)*scale,(y+4)*scale,scale,scale);
    box.append(c);
  }
  function calendar(row){
    const a=node('a');a.href=URL.createObjectURL(new Blob([stayCalendar(row)],{type:'text/calendar;charset=utf-8'}));a.download='omra-'+row.kind+'.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  function renderOutings(){
    const now=Date.now();
    const next=rows.find(e=>e.kind==='plan'&&Date.parse(e.at_time)>=now);
    const preview=el('outing-preview');preview.hidden=!room||!next;
    preview.textContent=room&&next?next.label+' · '+stamp(next.at_time)+(offline?' · '+t('dernière copie','آخر نسخة'):''):'';
    if(view!=='meet'&&view!=='plan')return;
    const meet=view==='meet',list=el('outing-items');
    const digest=JSON.stringify([view,room,self,names,rows,answers,offline,document.documentElement.lang,Math.floor(Date.now()/240000),read('omra-bulletin-v1')?.checked]);
    if(digest===lastDraw)return;lastDraw=digest;list.replaceChildren();
    el('outing-title').textContent=meet?t('On se retrouve ici','نلتقي هنا'):t('Notre prochain départ','موعد خروجنا');
    el('outing-add').textContent=meet?t('Fixer un rendez-vous','تحديد موعد اللقاء'):t('Confirmer une sortie','تأكيد برنامج خروج');
    el('outing-form').hidden=!room;el('outing-join-note').hidden=Boolean(room);
    if(!room)return;
    const upcoming=rows.filter(e=>e.kind===view&&Date.parse(e.at_time)>Date.now()-4*3600000).sort((a,b)=>Date.parse(a.at_time)-Date.parse(b.at_time));
    if(!upcoming.length)list.append(node('p',meet?t('Aucun rendez-vous enregistré.','لا يوجد موعد لقاء محفوظ.'):t('Aucun départ confirmé.','لا يوجد خروج مؤكد.')));
    for(const row of upcoming){
      const card=node('article');card.className='outing-card';const votes=answers.filter(a=>a.outing===row.id);
      card.append(node('h4',row.label),node('p',stamp(row.at_time)+' · '+t('heure saoudienne','بتوقيت السعودية')),node('p',row.note));
      const city=Object.keys(salatCities).reduce((best,k)=>{
        const distance=key=>Math.hypot(salatCities[key].coords[0]-row.lat,(salatCities[key].coords[1]-row.lon)*Math.cos(row.lat*Math.PI/180));
        return distance(k)<distance(best)?k:best;
      });
      const prayer=salatSchedule(city,new Date(row.at_time));
      card.append(node('p',t('Prochaine prière à','الصلاة التالية في')+' '+bilingual(salatCities[city].label)+' · '+bilingual(prayer.next[1])+' '+salatClock.format(prayer.at)));
      const groupLine=node('p',votes.length+' / '+names.length+' '+(meet?t('arrivés','وصلوا'):t('participants confirmés','أكدوا المشاركة')));
      if(votes.length)groupLine.append(' · '+names.filter(n=>votes.some(v=>v.member===n.member)).map(n=>n.name).join(', '));
      const actions=node('div');actions.className='row';const voted=votes.some(a=>a.member===self);
      actions.append(action(voted?['Annuler ma confirmation','إلغاء تأكيدي']:meet?['Je suis arrivé','وصلت']:['Je participe','سأشارك'],()=>write(async()=>{
        if(voted)await api('omra_attendance','DELETE',null,'?outing=eq.'+row.id+'&member=eq.'+self);
        else await api('omra_attendance','POST',{outing:row.id},'','resolution=ignore-duplicates,return=minimal');
      })),link(t('Localisation','الموقع'),mapURL(row.lat,row.lon)),action(['Mon calendrier','تقويمي'],()=>calendar(row)));
      const panel=node('div');actions.append(action(['QR du lieu','رمز الموقع'],()=>qr(row,panel)));
      if(row.member===self)actions.append(action(['Retirer la sortie ou le rendez-vous','حذف الخروج أو اللقاء'],()=>{if(confirm(t('Retirer cet événement pour tout le groupe ?','حذف هذا الموعد للمجموعة؟')))write(()=>api('omra_outings','DELETE',null,'?id=eq.'+row.id+'&member=eq.'+self));}));
      if(row.route)card.append(stayRouteNotice(ui,read('omra-bulletin-v1'),row.route));
      card.append(groupLine,actions,panel);list.append(card);
    }
    if(offline)list.append(node('p',t('Dernière copie sur ce téléphone. Connexion nécessaire pour confirmer.','آخر نسخة على الهاتف. يلزم الاتصال للتأكيد.')));
  }
  async function refresh(force=false){
    if(!room||(!force&&((el('today-panel').hidden&&!['plan','meet'].includes(view))||Date.now()-last<45000)))return;
    if(loading){if(force)again=true;return;}
    loading=true;last=Date.now();const key=room;
    try{
      const [events,attendance]=await Promise.all([api('omra_outings','GET',null,'?select=id,kind,member,label,lat,lon,note,route,at_time,created&at_time=gte.'+new Date(Date.now()-4*3600000).toISOString()+'&order=at_time'),api('omra_attendance','GET',null,'?select=member,outing')]);
      if(key!==room)return;rows=events;answers=attendance;offline=false;save('omra-travel-cache',{room,rows,answers,names});renderOutings();
    }catch{if(key===room){offline=true;renderOutings();}}finally{loading=false;if(again){again=false;refresh(true);}}
  }
  async function write(work,done){
    if(writing||!room)return;writing=true;const key=room;
    try{await work();if(key===room){if(done)done();info(['Enregistré pour la famille.','تم الحفظ للعائلة.']);await refresh(true);}}
    catch{if(key===room)info(['Enregistrement impossible. Vérifiez la connexion puis réessayez.','تعذر الحفظ. تحقق من الاتصال وأعد المحاولة.']);}
    finally{writing=false;}
  }
  el('outing-save').onclick=()=>{
    const p=point(),label=el('outing-label').value.trim(),note=el('outing-note').value.trim(),when=el('outing-when').value;
    const at=new Date(when+':00+03:00');
    if(!p||!label||!Number.isFinite(at.getTime())||at.getTime()<Date.now()-60000){info(['Choisissez un lieu, un nom et une heure future.','اختر مكانا واسما وموعدا مستقبليا.']);return;}
    const record={kind:view,label,note,route:el('outing-route').value||null,lat:p[0],lon:p[1],at_time:at.toISOString()};
    write(()=>api('omra_outings','POST',record,'','return=minimal'),()=>{el('outing-label').value='';el('outing-note').value='';el('outing-form').open=false;});
  };
  function setMembers(people){
    const s=session();const key=s?.room||'';
    if(room!==key){
      const cache=read('omra-travel-cache');room=key;rows=[];answers=[];names=[];last=0;offline=false;
      if(key&&cache?.room===key){rows=cache.rows||[];answers=cache.answers||[];names=cache.names||[];offline=true;}
      else if(cache)save('omra-travel-cache',null);
      info(null);el('outing-label').value='';el('outing-note').value='';el('outing-form').open=false;
    }
    self=s?.member||'';if(people?.length)names=people;
    renderOutings();refresh();
  }
  function render(){
    const lang=document.documentElement.lang;
    if(lang!==uiLang){uiLang=lang;populatePlaces();drawBag();}
    renderOutings();if(view==='hotel')hotel();
  }
  function propose(body){location.hash='depart';open('plan');el('outing-form').open=true;el('outing-label').value=body.slice(0,110);el('outing-note').value=body.slice(0,500);}
  return {render,open,setMembers,propose};
}

const salatCities = {
  med: {label:['Médine','المدينة المنورة'],coords:[24.46865,39.61117]},
  mek: {label:['La Mecque','مكة المكرمة'],coords:[21.42254,39.82619]},
  jed: {label:['Djeddah','جدة'],coords:[21.48526,39.19270]}
};
const salatDaily = [
  ['fajr',['Fajr','الفجر'],2], ['dhuhr',['Dhuhr','الظهر'],4], ['asr',['ʿAsr','العصر'],4],
  ['maghrib',['Maghrib','المغرب'],3], ['isha',['ʿIshāʾ','العشاء'],4]
];
const salatClock = new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Riyadh',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const salatHijri = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{timeZone:'Asia/Riyadh',month:'numeric'});
function salatTimetable(city,day) {
  const [year,month,date]=day.split('-').map(Number);
  const params=adhan.CalculationMethod.UmmAlQura();
  if (salatHijri.formatToParts(new Date(day+'T12:00:00+03:00')).some(p=>p.type==='month'&&p.value==='9')) params.adjustments.isha=30;
  return new adhan.PrayerTimes(new adhan.Coordinates(...salatCities[city].coords),new Date(year,month-1,date),params);
}
function salatSchedule(city,now) {
  const day=forecastDay(now);
  const times=salatTimetable(city,day);
  const next=salatDaily.find(([key])=>times[key]>now);
  if(next) return {day,times,next,at:times[next[0]],tomorrow:false};
  const following=new Date(day+'T12:00:00+03:00');
  following.setUTCDate(following.getUTCDate()+1);
  return {day,times,next:salatDaily[0],at:salatTimetable(city,forecastDay(following)).fajr,tomorrow:true};
}
function salatNode(tag,label) {
  const node=document.createElement(tag);
  if(label) node.textContent=bilingual(label);
  return node;
}
function salatSource(ref) {
  const [book,num]=ref.split(':');
  const names={quran:['Coran','القرآن'],bukhari:['Al-Bukhārī','البخاري'],muslim:['Muslim','مسلم'],tirmidhi:['At-Tirmidhī','الترمذي'],abudawud:['Abū Dāwūd','أبو داود'],ahmad:['Aḥmad','أحمد']};
  const label=names[book].map(n=>n+' '+num.replace('/',':'));
  return visitLink(label,book==='quran'?'https://quran.com/'+num:'https://sunnah.com/'+ref);
}
function salatSiteDetails(entry) {
  const [, ,title,body,ref,map,...extra]=entry;
  const item=salatNode('details');
  const links=salatNode('div'); links.className='salat-links';
  links.append(salatSource(ref));
  for(const url of extra){
    if(url.startsWith('https://quran.com/')) links.append(salatSource('quran:'+url.slice('https://quran.com/'.length)));
    else links.append(visitLink(['Histoire du lieu','تاريخ الموقع'],url));
  }
  if(map) links.append(visitLink(['Google Maps','خرائط Google'],'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(map)));
  item.append(salatNode('summary',title),salatNode('p',body),links);
  return item;
}
function salatPlaceCard(id) {
  const matches=salatSites.filter(([site])=>site===(id==='badrMartyrs'?'badrMosque':id));
  if(!matches.length) return null;
  const box=salatNode('section');box.className='salat-group';
  box.append(salatNode('h4',['Prière du Prophète ﷺ sur ce lieu','صلاة النبي ﷺ في هذا الموضع']),...matches.map(salatSiteDetails));
  return box;
}
function renderSalatGuide(){
  const sites=byId('salat-sites');
  sites.replaceChildren(salatNode('h3',['Où le Prophète ﷺ a-t-il prié ?','أين صلى النبي ﷺ؟']),salatNode('p',['Choisissez un lieu pour lire le récit et situer la visite. Certains repères désignent une vallée ou un quartier. Les étapes du Hajj racontées ici sont indépendantes des rites de votre Omra.','اختر موضعا لقراءة الرواية وتحديد مكان الزيارة. تشير بعض العلامات إلى واد أو حي. والمشاعر المذكورة من أعمال الحج مستقلة عن مناسك عمرتكم.']));
  for(const [region,label] of [['med',salatCities.med.label],['road',['Sur la route · Badr','على الطريق · بدر']],['mek',salatCities.mek.label]]){
    const group=salatNode('div');group.className='salat-group';
    group.append(salatNode('h4',label),...salatSites.filter(site=>site[1]===region).map(salatSiteDetails));
    sites.append(group);
  }
  const guide=byId('salat-types');
  guide.replaceChildren(salatNode('h3',['Quelle prière accomplir et quand ?','أي صلاة تؤدى ومتى؟']));
  for(const [title,entries] of salatTopics){
    const group=salatNode('details');group.className='salat-topic';
    group.append(salatNode('summary',title));
    for(const [name,description,...refs] of entries){
      const links=salatNode('div');links.className='salat-links';links.append(...refs.map(salatSource));
      group.append(salatNode('h4',name),salatNode('p',description),links);
    }
    guide.append(group);
  }
}
function salatCalendarEnd(day){
  const start=new Date(day+'T12:00:00Z');
  const month=start.getUTCMonth()+2, year=start.getUTCFullYear();
  const last=new Date(Date.UTC(year,month+1,0)).getUTCDate();
  return new Date(Date.UTC(year,month,Math.min(start.getUTCDate(),last))).toISOString().slice(0,10);
}
function salatCalendarDays(start,end){
  const result=[];
  for(const date=new Date(start+'T12:00:00Z');date.toISOString().slice(0,10)<=end;date.setUTCDate(date.getUTCDate()+1)){
    result.push(date.toISOString().slice(0,10));
  }
  return result;
}
function createSalatCalendar(changeCity){
  let month='', stamp='';
  const root=byId('salat-calendar');
  return function update(city,today){
    const key=[city,today,lang].join('/');
    if(key===stamp)return;
    stamp=key;
    const end=salatCalendarEnd(today),days=salatCalendarDays(today,end);
    const months=[...new Set(days.map(day=>day.slice(0,7)))];
    if(!months.includes(month))month=months[0];
    const format=options=>new Intl.DateTimeFormat(lang==='ar'?'ar-SA':'fr-FR',{
      timeZone:'Asia/Riyadh',calendar:'gregory',numberingSystem:'latn',...options
    });
    const monthName=format({month:'long',year:'numeric'}), dateName=format({day:'numeric',month:'long',year:'numeric'}), shortDate=format({weekday:'short',day:'numeric'});
    const atNoon=day=>new Date(day+'T12:00:00+03:00');
    const title=salatNode('h3',['Calendrier des 2 prochains mois','تقويم الصلاة للشهرين المقبلين']);
    const range=salatNode('p');
    range.textContent=bilingual(salatCities[city].label)+' · '+dateName.formatRange(atNoon(today),atNoon(end))+' · '+bilingual(['heure saoudienne','بتوقيت السعودية']);
    const label=salatNode('label'),select=salatNode('select');
    const cityLabel=salatNode('label'),cityPicker=salatNode('select'),controls=salatNode('div');
    cityLabel.className='trip-field';cityLabel.append(salatNode('span',['Ville du calendrier','مدينة التقويم']),cityPicker);
    for(const [id,info] of Object.entries(salatCities)){
      const option=salatNode('option',info.label);option.value=id;cityPicker.append(option);
    }
    cityPicker.value=city;cityPicker.addEventListener('change',()=>{changeCity(cityPicker.value);root.querySelector('select')?.focus();});
    label.className='trip-field';label.append(salatNode('span',['Mois à consulter','اختر الشهر']),select);
    for(const m of months){
      const opt=salatNode('option');opt.value=m;opt.textContent=monthName.format(atNoon(m+'-01'));select.append(opt);
    }
    select.value=month;
    const scroller=salatNode('div');scroller.className='salat-calendar-scroll';scroller.tabIndex=0;
    scroller.setAttribute('role','region');scroller.setAttribute('aria-label',bilingual(['Tableau des horaires de prière','جدول مواقيت الصلاة']));
    const table=salatNode('table'),caption=salatNode('caption'),head=salatNode('thead'),row=salatNode('tr'),body=salatNode('tbody');
    const columns=[salatDaily[0],['sunrise',['Lever du soleil','الشروق']],...salatDaily.slice(1)];
    for(const text of [['Date','التاريخ'],...columns.map(c=>c[1])]){
      const header=salatNode('th',text);header.scope='col';row.append(header);
    }
    head.append(row);table.append(caption,head,body);scroller.append(table);
    function showMonth(){
      caption.textContent=bilingual(salatCities[city].label)+' · '+monthName.format(atNoon(month+'-01'));
      body.replaceChildren();
      for(const day of days.filter(value=>value.startsWith(month))){
        const line=salatNode('tr'),header=salatNode('th'),times=salatTimetable(city,day);
        header.scope='row';header.textContent=shortDate.format(atNoon(day));line.append(header);
        if(day===today){line.className='salat-upcoming';header.setAttribute('aria-current','date');}
        for(const [name] of columns){
          const cell=salatNode('td');cell.dir='ltr';cell.textContent=salatClock.format(times[name]);line.append(cell);
        }
        body.append(line);
      }
    }
    select.addEventListener('change',()=>{month=select.value;showMonth();});
    controls.className='salat-calendar-controls';controls.append(cityLabel,label);
    showMonth();root.replaceChildren(title,range,controls,scroller);
  };
}
function createSalatPanel(){
  let city='med';
  try{const saved=localStorage.getItem('omra-salat-city');if(Object.hasOwn(salatCities,saved)) city=saved;}catch{}
  let stamp='';
  const slots=[];
  const updateCalendar=createSalatCalendar(changeCity);
  function changeCity(value){
    city=value;
    try{localStorage.setItem('omra-salat-city',city);}catch{}
    refresh(true);
  }
  function refresh(force=false){
    const now=new Date(), data=salatSchedule(city,now);
    const version=[data.day,data.next[0],data.tomorrow,city,lang].join('/');
    if(!force && stamp===version)return;
    stamp=version;
    updateCalendar(city,data.day);
    const date=new Intl.DateTimeFormat(lang==='ar'?'ar-SA-u-ca-gregory-nu-latn':'fr-FR',{timeZone:'Asia/Riyadh',weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(now);
    for(const {picker,content} of slots){
      picker.value=city;
      const next=salatNode('strong');next.className='salat-next';
      next.textContent=bilingual(['Prochaine prière','الصلاة القادمة'])+' · '+bilingual(data.next[1])+' '+salatClock.format(data.at)+(data.tomorrow?' · '+bilingual(['demain','غدا']):'');
      const grid=salatNode('dl');grid.className='salat-grid';
      for(const [key,label,units] of salatDaily){
        const cell=salatNode('div'),time=salatNode('dd'),qty=salatNode('small');
        if(key===data.next[0]&&!data.tomorrow)cell.className='salat-upcoming';
        time.textContent=salatClock.format(data.times[key]);time.dir='ltr';
        qty.textContent=units+' '+bilingual(['rakʿat','ركعات']);
        const value=salatNode('dd');value.append(qty);
        cell.append(salatNode('dt',label),time,value);grid.append(cell);
      }
      const context=salatNode('p');context.textContent=date+' · '+bilingual(['heure saoudienne','بتوقيت السعودية'])+' · '+bilingual(['Lever du soleil','الشروق'])+' '+salatClock.format(data.times.sunrise);
      content.replaceChildren(context,next,grid);
    }
  }
  function render(){
    slots.length=0;
    for(const id of ['salat-today','salat-hours']){
      const root=byId(id), label=salatNode('label'),picker=salatNode('select'),content=salatNode('div');
      label.className='trip-field';label.append(salatNode('span',['Ville des horaires','مدينة المواقيت']),picker);
      for(const [key,info] of Object.entries(salatCities)){const opt=salatNode('option',info.label);opt.value=key;picker.append(opt);}
      picker.addEventListener('change',()=>changeCity(picker.value));
      slots.push({picker,content});
      root.replaceChildren(salatNode('h3',['Horaires des 5 prières','مواقيت الصلوات الخمس']),label,content,salatNode('p',['Début des temps de prière calculé selon Umm al-Qura. Pour l’iqāma et la prière du vendredi, suivez l’annonce de votre mosquée. Les rakʿat indiquées sont celles du résident.','المواقيت المحسوبة حسب تقويم أم القرى هي لدخول الوقت. تابع إعلان المسجد للإقامة والجمعة. وعدد الركعات المعروض للمقيم.']));
      if(id==='salat-today'){
        const calendarLink=salatNode('a',['Calendrier des 2 prochains mois','تقويم الصلاة للشهرين المقبلين']);
        calendarLink.href='#horaires';const action=salatNode('p');action.append(calendarLink);root.append(action);
        const link=salatNode('a',['Voir les prières et les lieux du Prophète ﷺ','عرض الصلوات والمواضع التي صلى فيها النبي ﷺ']);
        link.href='#douas';root.append(link);
      }
    }
    refresh(true);renderSalatGuide();
  }
  window.setInterval(()=>{if(!document.hidden)refresh();},30000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
  return {render};
}

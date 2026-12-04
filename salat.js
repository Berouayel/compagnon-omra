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
function createSalatPanel(){
  let city='med';
  try{const saved=localStorage.getItem('omra-salat-city');if(Object.hasOwn(salatCities,saved)) city=saved;}catch{}
  let stamp='';
  const slots=[];
  function refresh(force=false){
    const now=new Date(), data=salatSchedule(city,now);
    const version=[data.day,data.next[0],data.tomorrow,city,lang].join('/');
    if(!force && stamp===version)return;
    stamp=version;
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
      picker.addEventListener('change',()=>{city=picker.value;try{localStorage.setItem('omra-salat-city',city);}catch{}refresh(true);});
      slots.push({picker,content});
      root.replaceChildren(salatNode('h3',['Horaires des 5 prières','مواقيت الصلوات الخمس']),label,content,salatNode('p',['Début des temps de prière calculé selon Umm al-Qura. Pour l’iqāma et la prière du vendredi, suivez l’annonce de votre mosquée. Les rakʿat indiquées sont celles du résident.','المواقيت المحسوبة حسب تقويم أم القرى هي لدخول الوقت. تابع إعلان المسجد للإقامة والجمعة. وعدد الركعات المعروض للمقيم.']));
      if(id==='salat-today'){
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

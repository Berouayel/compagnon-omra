function createTripUI({byId,bilingual,numeral,visitLink,directionsFor,visitPlace,addressCard,openEntry,openGuide}) {
  const storageKey='compagnon-omra-travel-v1';
  const dateInput=byId('trip-start');
  const dayInput=byId('trip-day');
  const results=byId('trip-results');
  const favoriteToggle=byId('trip-favorites');
  const search=byId('trip-search');
  let saved={};
  try { saved=JSON.parse(localStorage.getItem(storageKey))??{}; } catch {}
  const favorites=new Set(Array.isArray(saved.favorites)?saved.favorites.filter(id=>tripDirectoryById.has(id)):[]);
  const visited=new Set(Array.isArray(saved.visited)?saved.visited.filter(key=>typeof key==='string'):[]);
  let favoritesOnly=false;
  let openedId=null;
  let localPlan=false;
  let selectedDay=Number.isInteger(saved.day)&&tripDays[saved.day]?saved.day:0;
  const initialDate=typeof saved.start==='string'&&tripDateFromInput(saved.start);
  if (initialDate) {
    dateInput.value=saved.start;
    if (!tripDays[saved.day]) selectedDay=dayForDate(initialDate);
  }

  function persist() {
    try {
      localStorage.setItem(storageKey,JSON.stringify({
        day:selectedDay,start:dateInput.value,favorites:[...favorites],visited:[...visited]
      }));
    } catch {}
  }

  function dayForDate(start) {
    const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Riyadh',day:'2-digit',month:'2-digit',year:'numeric'})
      .formatToParts(new Date());
    const fields=Object.fromEntries(parts.map(({type,value})=>[type,value]));
    const today=Date.UTC(Number(fields.year),Number(fields.month)-1,Number(fields.day));
    return Math.max(0,Math.min(tripDays.length-1,Math.floor((today-start.getTime())/86400000)));
  }

  function button(label,action,primary=false) {
    const element=document.createElement('button');
    element.type='button';
    element.className='btn'+(primary?' primary':'');
    element.textContent=bilingual(label);
    element.addEventListener('click',action);
    return element;
  }

  function entryLink(id,label=tripDirectoryById.get(id).name) {
    const link=document.createElement('a');
    link.href=entryHash(id);
    link.textContent=bilingual(label);
    link.addEventListener('click',event=>{
      if (event.ctrlKey||event.metaKey||event.shiftKey||event.altKey) return;
      event.preventDefault();
      openEntry(id);
    });
    return link;
  }

  function updateFavoriteButton(element,id,compact) {
    const active=favorites.has(id);
    const label=bilingual(active?['Retirer des favoris','إزالة من المفضلة']:['Ajouter aux favoris','إضافة إلى المفضلة']);
    element.setAttribute('aria-pressed',String(active));
    element.setAttribute('aria-label',label+' · '+bilingual(tripDirectoryById.get(id).name));
    element.title=label;
    element.textContent=compact?(active?'★':'☆'):label;
  }

  function favoriteButton(id,compact=false) {
    const element=button(['Ajouter aux favoris','إضافة إلى المفضلة'],()=>{
      if (favorites.has(id)) favorites.delete(id);
      else favorites.add(id);
      persist();
      for (const match of document.querySelectorAll('.favorite-toggle[data-place="'+id+'"]')) {
        updateFavoriteButton(match,id,match.dataset.compact==='true');
      }
      if (favoritesOnly) renderResults();
    });
    element.className+=' favorite-toggle';
    element.dataset.place=id;
    element.dataset.compact=String(compact);
    updateFavoriteButton(element,id,compact);
    return element;
  }

  function entryHash(id) {
    return (tripDirectoryById.get(id).address?'#adresse/':'#lieu/')+id;
  }

  function entryActions(id) {
    const direct=entryLink(id,['Lien vers la fiche','رابط البطاقة']);
    const actions=document.createElement('div');
    actions.className='row trip-entry-actions';
    actions.append(favoriteButton(id),direct);
    return actions;
  }

  function renderResults() {
    const entries=favoritesOnly?tripDirectory.filter(item=>favorites.has(item.id)):tripDirectory;
    const matches=searchTripDirectory(search.value??'',entries);
    const note=byId('trip-results-status');
    note.textContent=matches.length?numeral(matches.length)+' '+bilingual(['résultats','نتيجة']):
      bilingual(favoritesOnly&&!favorites.size?['Tes favoris apparaîtront ici.','ستظهر مفضلاتك هنا.']:
        ['Aucun résultat pour cette recherche.','لا نتائج لهذا البحث.']);
    favoriteToggle.setAttribute('aria-pressed',String(favoritesOnly));
    results.replaceChildren(...matches.map(entry=>{
      const li=document.createElement('li');
      li.append(entryLink(entry.id),favoriteButton(entry.id,true));
      return li;
    }));
  }

  function showEntry(id,focus=false) {
    const detail=byId('trip-entry-detail');
    const entry=tripDirectoryById.get(id);
    openedId=entry?.id??null;
    detail.hidden=!entry;
    if (!entry) {
      detail.replaceChildren();
      return;
    }
    const card=entry.address?addressCard(entry.address):visitPlace(id);
    // The full visit list can contain the same place. Give this view its own target.
    card.id='selected-'+id;
    card.tabIndex=-1;
    detail.replaceChildren(card);
    if (focus) {
      card.focus({preventScroll:true});
      card.scrollIntoView({block:'start'});
    }
  }

  function dateForDay(start,offset) {
    const date=new Date(start.getTime()+offset*86400000);
    const locale=document.documentElement.lang==='ar'?'ar-SA':'fr-FR';
    return new Intl.DateTimeFormat(locale,{calendar:'gregory',numberingSystem:'latn',weekday:'short',
      day:'numeric',month:'short',timeZone:'UTC'}).format(date);
  }

  function renderToday() {
    const start=tripDateFromInput(dateInput.value);
    dayInput.replaceChildren(...tripDays.map((entry,index)=>{
      const option=document.createElement('option');
      option.value=String(index);
      const label=start?dateForDay(start,index):bilingual(['Étape ','المرحلة '])+numeral(index+1);
      option.textContent=label+' · '+bilingual(entry.title);
      return option;
    }));
    dayInput.value=String(selectedDay);
    const day=tripDays[selectedDay];
    const next=day.stops.find(id=>!visited.has(selectedDay+':'+id));
    const nextBox=document.createElement('div');
    nextBox.className='trip-next';
    const h=document.createElement('h3');
    h.textContent=bilingual(day.title);
    const status=document.createElement('p');
    status.setAttribute('role','status');
    const budget=document.createElement('p');
    budget.className='trip-budget';
    budget.textContent=bilingual(day.budget);
    nextBox.append(h,budget,status);
    if (next) {
      status.append(bilingual(['Prochain arrêt · ','المحطة التالية · ']),entryLink(next));
      nextBox.append(button(['Marquer cet arrêt visité','تسجيل زيارة المحطة'],()=>{
        visited.add(selectedDay+':'+next);
        persist();
        renderToday();
        byId('today-title').focus({preventScroll:true});
      },true));
    } else {
      status.textContent=bilingual(['Tous les arrêts de cette étape sont cochés.','سُجّلت زيارة جميع محطات هذه المرحلة.']);
    }
    if (day.guide) nextBox.append(' ',button(['Ouvrir les compteurs et les rites','فتح العدادات والمناسك'],openGuide));
    const list=document.createElement('ol');
    list.className='trip-stop-list';
    for (const id of day.stops) {
      const li=document.createElement('li');
      const key=selectedDay+':'+id;
      li.append(entryLink(id));
      if (visited.has(key)) li.append(' ',button(['Annuler la visite','إلغاء تسجيل الزيارة'],()=>{
        visited.delete(key);
        persist();
        renderToday();
        byId('today-title').focus({preventScroll:true});
      }));
      list.append(li);
    }
    if (day.variant) {
      const variant=document.createElement('p');
      variant.textContent=bilingual(day.variant);
      nextBox.append(variant);
    }
    for (const routeId of day.routes) {
      const est=roadTraces[routeId];
      if (!est) continue;
      const estimate=document.createElement('p');
      estimate.className='trip-budget';
      const hours=numeral(Math.floor(est.minutes/60));
      const minutes=numeral(est.minutes%60);
      const distance=numeral(est.km)+bilingual([' km',' كم']);
      const duration=hours+bilingual([' h ',' س '])+minutes+bilingual([' min',' د']);
      estimate.append(bilingual(travelRoutes[routeId].title),' · ',distance,' · ',duration,' ',
        bilingual(['estimées, hors pauses et trafic.','تقدير دون التوقفات والازدحام.']),' ',
        visitLink(['Valhalla / OpenStreetMap','Valhalla / OpenStreetMap'],'https://valhalla.openstreetmap.de/'));
      nextBox.append(estimate);
    }
    const links=document.createElement('div');
    links.className='row';
    for (const id of day.routes) links.append(visitLink(travelRoutes[id].title,directionsFor(travelRoutes[id]),true));
    byId('today-detail').replaceChildren(nextBox,list,links);
  }

  function renderPlan() {
    const names=localPlan?['fairmont','kingGate','haram','safa','marwa']:
      ['millenniumTaiba','badrMartyrs','fairmont','babMakkah'];
    const positions=names.map(id=>circuitPositions[id]);
    const lat=positions.map(([v])=>v), lon=positions.map(([,v])=>v);
    const south=Math.min(...lat), west=Math.min(...lon);
    const height=Math.max(...lat)-south,width=Math.max(...lon)-west;
    const xy=positions.map(([a,o])=>[35+(o-west)/width*350,190-(a-south)/height*155]);
    const frame=document.createElementNS('http://www.w3.org/2000/svg','svg');
    frame.setAttribute('viewBox','0 0 420 225');
    frame.setAttribute('aria-hidden','true');
    function element(tag,attrs,text='') {
      const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
      for (const [name,value] of Object.entries(attrs)) node.setAttribute(name,String(value));
      node.textContent=text;
      frame.append(node);
    }
    element('polyline',{points:(localPlan?xy.slice(0,3):xy).map(pair=>pair.join(',')).join(' '),
      fill:'none',stroke:'#54816d','stroke-width':3,'stroke-dasharray':'4 4'});
    xy.forEach(([x,y],index)=>{
      element('circle',{cx:x,cy:y,r:12,fill:'#123b30',stroke:'#fffef9','stroke-width':2});
      element('text',{x,y:y+4,fill:'#fff','text-anchor':'middle','font-size':11,'font-weight':700},numeral(index+1));
    });
    const caption=document.createElement('p');
    caption.textContent=bilingual(localPlan?['Schéma des repères · nord en haut · échelle déformée. Le tracé piéton se confirme sur place.',
      'مخطط المعالم · الشمال في الأعلى · المقياس غير دقيق. أكّدوا مسار المشاة في الموقع.']:
      ['Schéma des étapes · nord en haut · échelle déformée. Les traits indiquent l’ordre du voyage.',
        'مخطط المحطات · الشمال في الأعلى · المقياس غير دقيق. توضح الخطوط ترتيب الرحلة.']);
    const list=document.createElement('ol');
    list.className='trip-mini-legend';
    for (const id of names) {
      const item=document.createElement('li');
      item.append(entryLink(id));
      list.append(item);
    }
    const tabs=[
      button(['Circuit du voyage','مسار الرحلة'],()=>{localPlan=false;renderPlan();byId('offline-plan-tabs').firstElementChild.focus();}),
      button(['Fairmont–Haram','فيرمونت–الحرم'],()=>{localPlan=true;renderPlan();byId('offline-plan-tabs').lastElementChild.focus();})
    ];
    tabs.forEach((tab,index)=>tab.setAttribute('aria-pressed',String(Boolean(index)===localPlan)));
    byId('offline-plan-tabs').replaceChildren(...tabs);
    byId('offline-plan').replaceChildren(frame,caption,list);
  }

  dateInput.addEventListener('change',()=>{
    const date=tripDateFromInput(dateInput.value);
    if (date) selectedDay=dayForDate(date);
    persist();
    renderToday();
  });
  dayInput.addEventListener('change',()=>{
    selectedDay=Number(dayInput.value);
    persist();
    renderToday();
  });
  search.addEventListener('input',renderResults);
  favoriteToggle.addEventListener('click',()=>{
    favoritesOnly=!favoritesOnly;
    renderResults();
  });
  return {entryActions,entryHash,showEntry,render(){
    renderToday();
    renderResults();
    renderPlan();
    showEntry(openedId);
  }};
}

const forecastCities = [
  {name:['Médine','المدينة المنورة'],position:circuitPositions.millenniumTaiba},
  {name:['La Mecque','مكة المكرمة'],position:circuitPositions.haram}
];
const forecastZone='Asia/Riyadh';
const forecastMetrics=['temperature_2m_min','temperature_2m_max','precipitation_probability_max','wind_speed_10m_max','weather_code'];

function forecastUrl() {
  const params=new URLSearchParams({
    latitude:forecastCities.map(city=>city.position[0]).join(','),
    longitude:forecastCities.map(city=>city.position[1]).join(','),
    daily:forecastMetrics.join(','), timezone:forecastZone, forecast_days:'16'
  });
  return 'https://api.open-meteo.com/v1/forecast?'+params;
}

function forecastDay(now) {
  const parts=new Intl.DateTimeFormat('en-GB',{timeZone:forecastZone,year:'numeric',month:'2-digit',day:'2-digit'})
    .formatToParts(now);
  const labels=Object.fromEntries(parts.map(part=>[part.type,part.value]));
  return [labels.year,labels.month,labels.day].join('-');
}

function normalizeForecast(payload) {
  if (!Array.isArray(payload)||payload.length!==forecastCities.length) throw new Error('Weather response is incomplete');
  return payload.map(({daily})=>{
    if (!Array.isArray(daily?.time)||!daily.time.length||daily.time.length>16||
        !daily.time.every(date=>typeof date==='string'&&tripDateFromInput(date))||
        !forecastMetrics.every(metric=>Array.isArray(daily[metric])&&daily[metric].length===daily.time.length)) {
      throw new Error('Invalid daily weather');
    }
    return daily.time.map((date,index)=>Object.fromEntries([
      ['date',date],...forecastMetrics.map(metric=>[metric,Number.isFinite(daily[metric][index])?daily[metric][index]:null])
    ]));
  });
}

function describeWeather(code) {
  if (code===0) return ['Dégagé','صحو'];
  if (code===1||code===2) return ['Quelques nuages','غائم جزئيًا'];
  if (code===3) return ['Couvert','غائم'];
  if (code===45||code===48) return ['Brouillard','ضباب'];
  if ([51,53,55,56,57].includes(code)) return ['Bruine','رذاذ'];
  if ([61,63,65,66,67].includes(code)) return ['Pluie','أمطار'];
  if ([71,73,75,77,85,86].includes(code)) return ['Neige','ثلوج'];
  if ([80,81,82].includes(code)) return ['Averses','زخات مطر'];
  if ([95,96,99].includes(code)) return ['Orages','عواصف رعدية'];
  return ['Conditions indisponibles','حالة الجو غير متاحة'];
}

function createWeatherPanel({byId,bilingual,numeral}) {
  const storageKey='compagnon-omra-weather-v1';
  const grid=byId('weather-grid');
  const refresh=byId('weather-refresh');
  let saved;
  let loading=false;
  let networkError=false;
  const expanded=[false,false];
  try {
    const cache=JSON.parse(localStorage.getItem(storageKey));
    if (Number.isFinite(cache?.time)) saved={time:cache.time,days:normalizeForecast(cache.payload)};
  } catch {}

  function localizedTime(now,options) {
    return new Intl.DateTimeFormat(document.documentElement.lang==='ar'?'ar-SA':'fr-FR',
      {timeZone:forecastZone,calendar:'gregory',numberingSystem:'latn',...options}).format(now);
  }

  function formatDay(date) {
    return localizedTime(tripDateFromInput(date),{weekday:'short',day:'numeric',month:'short'});
  }

  function dayRow(day,today) {
    const row=document.createElement('li');
    const date=document.createElement('time');
    const conditions=document.createElement('span');
    const range=document.createElement('bdi');
    const details=document.createElement('small');
    date.dateTime=day.date;
    date.textContent=day.date===today?bilingual(['Aujourd’hui','اليوم']):formatDay(day.date);
    conditions.textContent=bilingual(describeWeather(day.weather_code));
    range.dir='ltr';
    const degree=value=>value===null?'—':numeral(Math.round(value))+'°';
    range.textContent=degree(day.temperature_2m_min)+' / '+degree(day.temperature_2m_max);
    const rain=day.precipitation_probability_max===null?'—':numeral(Math.round(day.precipitation_probability_max))+' %';
    const wind=day.wind_speed_10m_max===null?'—':numeral(Math.round(day.wind_speed_10m_max))+bilingual([' km/h',' كم/س']);
    details.textContent=bilingual(['Risque de pluie ','احتمال المطر '])+rain+' · '+bilingual(['Vent max. ','أقصى رياح '])+wind;
    row.append(date,range,conditions,details);
    return row;
  }

  function dayList(days,today) {
    const list=document.createElement('ul');
    list.className='weather-days';
    list.replaceChildren(...days.map(day=>dayRow(day,today)));
    return list;
  }

  function render() {
    refresh.disabled=loading;
    const now=new Date();
    const today=forecastDay(now);
    const cityDays=saved?.days.map(days=>days.filter(day=>day.date>=today));
    const usable=cityDays?.every(days=>days.length);
    const status=byId('weather-status');
    const trip=byId('weather-trip-date');
    trip.textContent='';
    if (!usable) {
      status.textContent=bilingual(loading?['Chargement des prévisions…','جارٍ تحميل التوقعات…']:
        networkError?['Les prévisions ne sont pas disponibles pour le moment.','التوقعات غير متاحة حاليًا.']:['Prévisions en attente de chargement.','التوقعات في انتظار التحميل.']);
      grid.replaceChildren();
      return;
    }
    const last=cityDays.map(days=>days.at(-1).date).sort()[0];
    const start=byId('trip-start').value;
    if (start&&start>last) {
      trip.textContent=bilingual(['Votre date d’arrivée est au-delà des prévisions actuellement disponibles, qui vont jusqu’au ',
        'تاريخ وصولكم بعد آخر يوم تتوفر له التوقعات الحالية وهو '])+formatDay(last)+'.';
    } else if (start&&start>=today) {
      trip.textContent=bilingual(['Votre date d’arrivée à Médine, ','تاريخ وصولكم إلى المدينة، '])+formatDay(start)+
        bilingual([', est dans la période couverte.', '، ضمن فترة التوقعات المتاحة.']);
    }
    const label=loading?['Actualisation en cours · ','جارٍ التحديث · ']:
      networkError?['Dernières prévisions enregistrées · ','آخر توقعات محفوظة · ']:['Dernier chargement · ','آخر تحديث · '];
    status.textContent=bilingual(label)+localizedTime(new Date(saved.time),{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
    grid.replaceChildren(...forecastCities.map((city,index)=>{
      const card=document.createElement('article');
      card.className='weather-city';
      const title=document.createElement('h3');
      const hint=document.createElement('p');
      title.textContent=bilingual(city.name);
      hint.textContent=bilingual(['Températures min. / max. en °C','درجات الحرارة الصغرى / الكبرى بالدرجة المئوية']);
      card.append(title,hint,dayList(cityDays[index].slice(0,7),today));
      const extra=cityDays[index].slice(7);
      if (extra.length) {
        const details=document.createElement('details');
        const summary=document.createElement('summary');
        details.open=expanded[index]||Boolean(start&&extra.some(day=>day.date===start));
        summary.textContent=bilingual(['Prévisions au-delà de 7 jours','التوقعات بعد 7 أيام']);
        details.append(summary,dayList(extra,today));
        details.addEventListener('toggle',()=>{expanded[index]=details.open;});
        card.append(details);
      }
      return card;
    }));
  }

  async function load(force=false) {
    if (loading||!force&&saved&&!networkError&&Date.now()-saved.time<30*60*1000) {
      render();
      return;
    }
    loading=true;
    render();
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),9000);
    try {
      const response=await fetch(forecastUrl(),{signal:controller.signal});
      if (!response.ok) throw new Error('Weather unavailable');
      const payload=await response.json();
      saved={time:Date.now(),days:normalizeForecast(payload)};
      networkError=false;
      try {localStorage.setItem(storageKey,JSON.stringify({time:saved.time,payload}));} catch {}
    } catch {
      networkError=true;
    } finally {
      clearTimeout(timer);
      loading=false;
      render();
    }
  }

  refresh.addEventListener('click',()=>load(true));
  return {load,render};
}

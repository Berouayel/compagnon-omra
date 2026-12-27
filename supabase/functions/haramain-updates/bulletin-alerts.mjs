// Only official, recent, time-bounded NCM warnings; never headlines or model forecasts.
const labels={medina:['Médine','المدينة المنورة'],makkah:['La Mecque','مكة المكرمة'],jeddah:['Djeddah','جدة'],medinaMakkah:['Médine → La Mecque','المدينة ← مكة'],medinaBadrMakkah:['Médine → Badr → La Mecque','المدينة ← بدر ← مكة'],makkahJeddah:['La Mecque → Djeddah','مكة ← جدة']};
const hour=3600000;
const recent=(stamp,now)=>{const age=now-Date.parse(stamp);return Number.isFinite(age)&&age>=-120000&&age<2*hour;};
export async function bulletinNotices(data,now=Date.now()){
  if(!recent(data?.checked,now)||!Array.isArray(data?.items)||!Array.isArray(data?.sources))return [];
  const good=new Set(data.sources.filter(s=>s.ok===true&&['cap','warnings-web'].includes(s.id)).map(s=>s.id));
  const notices=new Map();
  for(const item of data.items){
    if(!item||item.kind!=='warning'||!Object.hasOwn(labels,item.city)||item.source!=='NCM'||!good.has(item.feed)||!recent(item.observed??data.checked,now))continue;
    try{
      const url=new URL(item.url);
      if(url.protocol!=='https:'||!['ncm.gov.sa','www.ncm.gov.sa'].includes(url.hostname)||url.username||url.password||url.port)continue;
      const start=Date.parse(item.start),end=Date.parse(item.end);
      if(!Number.isFinite(start)||!Number.isFinite(end)||end<=now||end<=start||start>now+24*hour)continue;
      const titles=Array.isArray(item.title)?item.title:[item.title,item.title];
      if(!titles.every(t=>typeof t==='string'&&t.trim()&&t.length<=1000)||titles.length!==2)continue;
      const normalized=titles.map(t=>t.trim().replace(/\s+/g,' '));
      const base=JSON.stringify([item.city,item.cap||url.href,normalized,start]);
      const id=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(base))),b=>b.toString(16).padStart(2,'0')).join('').slice(0,32);
      const [fr,ar]=labels[item.city];
      notices.set(id,{id,category:'weather',title:(fr+' · '+normalized[0]).slice(0,255),titleAr:(ar+' · '+normalized[1]).slice(0,255),url:url.href,date:new Date(start).toISOString(),expires:new Date(end).toISOString()});
    }catch{/* malformed bulletin entry */}
  }
  return [...notices.values()];
}
export async function collectBulletinNotices(){
  try{
    const response=await fetch('https://raw.githubusercontent.com/berouayel/compagnon-omra/rafik-bulletin/bulletin.json',{cache:'no-store',signal:AbortSignal.timeout(6000)});
    if(!response.ok)return {ok:false,notices:[]};
    const data=await response.json();
    const ok=recent(data?.checked,Date.now())&&data?.sources?.some(s=>s.ok&&['cap','warnings-web'].includes(s.id));
    return {ok:Boolean(ok),notices:ok?await bulletinNotices(data):[]};
  }catch{return {ok:false,notices:[]};}
}

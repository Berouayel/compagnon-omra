import { load } from "npm:cheerio@1.1.2";

const base = "https://alharamain.gov.sa/public/";
export const sources = {
  home: "?page=home_ar", news: "?module=all_news_ar&paging=1",
  makkah: "?module=mataf_say_en", madinah: "?module=prayers_en",
  salam: "?module=salam_to_the_messenger_of_Allah_en",
  services: "?module=eservices_fr",
  darpCrowd:"https://pep.gov.sa/news/1035", darpMaps:"https://pep.gov.sa/en/news/885",
  darpTawaf:"https://pep.gov.sa/en/news/937"
};
const clean = value => String(value ?? "").replace(/\s+/g," ").trim();
const hours = 3600000;
const digits = value => value.replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)%16));
function published(value) {
  const match=digits(value).match(/\b(20\d\d)[\/-](\d{1,2})[\/-](\d{1,2})\b/);
  if (!match) return null;
  return dateParts(match[1],match[2],match[3]);
}
function dateParts(y,m,d){
  const iso=y+"-"+String(m).padStart(2,"0")+"-"+String(d).padStart(2,"0");
  if (new Date(iso+"T00:00:00Z").toJSON()?.slice(0,10)!==iso) return null;
  return {date:iso,time:new Date(iso+"T00:00:00+03:00").getTime()};
}
function officialUrl(href) {
  try {
    if (!href || href.startsWith("#")) return null;
    const url=new URL(href,base);
    if (url.protocol!=="https:" || !["alharamain.gov.sa","www.alharamain.gov.sa"].includes(url.hostname) ||
        url.port || url.username || url.password || !url.pathname.startsWith("/public/")) return null;
    url.hash="";
    return url.href;
  } catch { return null; }
}

export function operational(title) {
  const text=title.normalize("NFKC").replace(/[\u064b-\u065f]/g,"").replace(/[أإآ]/g,"ا");
  const place=/الحرم|المسجد الحرام|الحرمين|المسجد النبوي|المطاف|المسعى|مكة|المدينة المنورة|الروضة|محبس|holy mosques?|grand mosque|prophet.s mosque|mataf|masa.a|rawdah/i;
  const action=/اغلاق\s+(?:ال|بعض\s+|عدد من\s+)?(?:موقت|مؤقت|بواب|ابواب|باب|مداخل?|مدخل|مسار|جزئي|كلي)|تعليق\s+(?:الدخول|الزيارة|الزيارات|الصلاة|استقبال الزوار)|منع الدخول|تحويل\s+(?:مسار|المسار|مسارات)|temporary closure|closed until|entry suspended|access restricted|weather warning|تحذير.*(?:امطار|رياح|سيول)|تنبيه.*(?:امطار غزيرة|سيول|رياح شديدة)|انذار[^،.]{0,20}(?:احمر|برتقالي)/i;
  const normal=/محاكاة|افتراضي|تمرين|تدريب|اعادة فتح|رفع التنبيه|رفع التحذير|نفي|لا صحة|لا يوجد|drill|reopens|exercise/i;
  return place.test(text) && action.test(text) && !normal.test(text);
}

export function parseNews(html, fallback, now) {
  const $=load(html), rows=new Map();
  $("h2,h3,h4,[role=alert] a").each((_,node)=>{
    const $node=$(node),title=clean($node.text());
    if (title.length<18 || title.length>330) return;
    let card=$node;
    for (let depth=0;depth<5;depth++,card=card.parent()) {
      if (!card.length || card.is("body,main,html") || card.find("h2,h3,h4").length>1) break;
      const date=published(clean(card.find("time[datetime]").first().attr("datetime") || card.text()));
      if (!date) continue;
      if (date.time>now+5*60e3) break;
      const href=$node.closest("a").attr("href") || $node.find("a[href]").first().attr("href") ||
        card.find("a[href]").first().attr("href");
      const direct=officialUrl(href);
      rows.set(date.date+"|"+title,{title,date:date.date,time:date.time,url:direct || fallback,direct:Boolean(direct)});
      break;
    }
  });
  return [...rows.values()].sort((a,b)=>b.time-a.time).slice(0,35);
}

const crowdLevels = {
  low:"low", available:"low",
  moderate:"moderate", "semi-occupied":"moderate", "partially occupied":"moderate",
  high:"high", "fully occupied":"high", full:"high",
  unavailable:"unavailable",
  closed:"closed", "do not enter":"closed", "access prohibited":"closed", "avoid this area":"closed",
  "مغلق":"closed", "الدخول ممنوع":"closed", "ممنوع الدخول":"closed", "تجنب هذه المنطقة":"closed"
};

export function parseCrowd(html,key) {
  const $=load(html), rows=[];
  const sectors=key==="makkah" ? /tawaf area|sa['’]i area/i
    : key==="salam" ? /as.salam gate|southern side/i : /courtyard|prayer (area|hall)|expansion/i;
  $("h3,h4,h5,h6").each((_,node)=>{
    const label=clean($(node).text());
    if (!sectors.test(label) || /level for conveying|occupancy status/i.test(label) || label.length>95) return;
    let block=$(node).parent();
    for(let depth=0;depth<4 && block.length && !block.is("body,main,html");depth++,block=block.parent()){
      if (block.find("h3,h4,h5,h6").length>1) break;
      const status=block.find("[data-status],[aria-label],[alt]").filter((_,el)=>!$(el).closest("[hidden],[aria-hidden=true],template").length);
      const explicit=[block.attr("data-status"),
        ...status.map((_,el)=>$(el).attr("data-status") || $(el).attr("aria-label")).get(),
        clean(block.text()).replace(label,"").trim()];
      const imageAlt=status.map((_,el)=>$(el).attr("alt")).get();
      // A closure requires text or an explicit status field. A color or icon alone cannot close an area.
      const category=value=>{
        const cleaned=clean(value).toLowerCase();
        return Object.hasOwn(crowdLevels,cleaned)?crowdLevels[cleaned]:null;
      };
      const stated=explicit.map(category).filter(Boolean);
      const found=[...new Set(stated.length?stated:imageAlt.map(category).filter(level=>level&&level!=="closed"))];
      if (found.length===1 && !rows.some(row=>row.label===label)){rows.push({label,level:found[0]});break;}
    }
  });
  return rows.slice(0,16);
}

function parseServices(html){
  const $=load(html), names=new Set();
  $("h3,h4").each((_,n)=>{
    const heading=clean($(n).text());
    const parent=clean($(n).parent().parent().text());
    if(heading.length>=5 && heading.length<95 && /démarrer le service|détails du service|start service/i.test(parent) &&
      /rafid|cart|garde|enfant|carte|tawaf|mutawwif|visite|itikaf|i.tikaf|iftar|zamzam|pèlerin|mobilité/i.test(heading))names.add(heading);
  });
  return [...names].slice(0,20);
}

function trustedRedirect(href, original){
  if(original.hostname!=="pep.gov.sa")return officialUrl(href);
  try{
    const url=new URL(href);
    if(url.protocol==="https:"&&url.hostname==="pep.gov.sa"&&!url.port&&!url.username&&!url.password&&
      /^\/(?:index\.php\/)?(?:(?:en|ar)\/)?news\/\d+$/.test(url.pathname))return url.href;
  }catch{}
  return null;
}
function parseDarp(html,url,now){
  const $=load(html);
  const title=clean($("main h4").first().text()||$("meta[property='og:title']").attr("content"));
  const text=digits(clean($("main .date,.date").first().text()));
  const monthNames=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];
  const arMonths=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  const match=text.match(/^(\d{1,2})\s+([^\s]+)\s+(20\d\d)$/u);
  const month=match?Math.max(monthNames.indexOf(match[2].toLowerCase().slice(0,3)),arMonths.indexOf(match[2]))+1:0;
  const date=published(text)||(month?dateParts(match[3],month,match[1]):null);
  if(!date||date.time>now+5*60e3||title.length<18||title.length>330)return [];
  return [{title,date:date.date,time:date.time,url,source:"DARP"}];
}
async function sourceHtml(uri) {
  let target=uri;
  for(let redirects=0; redirects<3; redirects++){
    const response=await fetch(target,{redirect:"manual",signal:AbortSignal.timeout(7200),
      headers:{Accept:"text/html", "User-Agent":"Rafik-el-Omra/1.0 (+https://berouayel.github.io/compagnon-omra/)"}});
    if(response.status>=300 && response.status<400){
      const location=response.headers.get("location");
      await response.body?.cancel();
      if(!location)throw Error("redirect");
      const next=trustedRedirect(new URL(location,target).href,new URL(uri));
      if(!next)throw Error("redirect");
      target=next;
      continue;
    }
    if(!response.ok || !response.headers.get("content-type")?.includes("html")){await response.body?.cancel();throw Error("source");}
    if(Number(response.headers.get("content-length"))>1500000){await response.body?.cancel();throw Error("size");}
    const html=await response.text();
    if(html.length>1500000)throw Error("size");
    return html;
  }
  throw Error("redirect");
}

const hash = async text => [...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text)))]
  .map(byte=>byte.toString(16).padStart(2,"0")).join("").slice(0,32);

const crowdScore = {low:1,moderate:2,high:3};

export function medinahHistory(previous, attempts, now) {
  const local=new Date(now+3*hours);
  const day=local.toISOString().slice(0,10);
  const hour=local.getUTCHours();
  const cutoff=new Date(local.getTime()-56*24*hours).toISOString().slice(0,10);
  const history={}, forecast={day};
  for(const key of ["madinah","salam"]){
    const samples=Object.fromEntries(Object.entries(previous?.[key]??{}).filter(([date,slots])=>
      /^20\d\d-\d\d-\d\d$/.test(date) && date>=cutoff && date<=day && typeof slots==="string" && /^[0-3]{24}$/.test(slots)));
    const rows=attempts.find(item=>item.key===key)?.rows??[];
    const scores=rows.map(row=>crowdScore[row.level]).filter(Boolean);
    if(scores.length && !rows.some(row=>row.level==="closed")){
      const slots=(samples[day]??"0".repeat(24)).split("");
      slots[hour]=String(Math.max(...scores));
      samples[day]=slots.join("");
    }
    history[key]=samples;
    const similar=Object.entries(samples).filter(([date])=>date<day&&
      new Date(date+"T00:00:00Z").getUTCDay()===local.getUTCDay());
    forecast[key]=Array.from({length:24},(_,slot)=>{
      const values=similar.map(([,slots])=>Number(slots[slot])).filter(Boolean);
      if(values.length<4)return null;
      const match=[3,2,1].find(score=>values.filter(value=>value===score).length>=values.length*0.75);
      return match?{level:["","low","moderate","high"][match],samples:values.length}:null;
    });
  }
  return {history,forecast};
}

export async function collect(previous, now=Date.now()) {
  const stamp=new Date(now).toISOString();
  const data={checked:stamp,sources:{...previous.sources},news:previous.news??[],crowd:{...previous.crowd},
    alerts:(previous.alerts??[]).filter(n=>Date.parse(n.expires)>now),services:previous.services??[]};
  const attempts=await Promise.all(Object.entries(sources).map(async ([key,path])=>{
    const url=new URL(path,base).href;
    try {
      const html=await sourceHtml(url);
      const rows=key==="home"||key==="news"?parseNews(html,url,now)
        :key==="services"?parseServices(html):key.startsWith("darp")?parseDarp(html,url,now):parseCrowd(html,key);
      return {key,url,rows,ok:rows.length>0};
    } catch { return {key,url,rows:[],ok:false}; }
  }));
  const newsAttempts=attempts.filter(({key})=>key==="home"||key==="news");
  const fresh=new Map();
  for(const a of newsAttempts)for(const row of a.rows){
    const id=row.date+"|"+row.title;
    if(!fresh.has(id)||row.direct)fresh.set(id,row);
  }
  const notices=[];
  if(fresh.size){
    const entries=[...fresh.values()].sort((a,b)=>b.time-a.time);
    data.news=entries.slice(0,18).map(({time,direct,...rest})=>rest);
    for(const entry of entries){
      if(now-entry.time>36*hours || !operational(entry.title))continue;
      const id=await hash(entry.date+"|"+entry.title.normalize("NFKC").replace(/[\u064b-\u065f]/g,""));
      const notice={id,title:entry.title,date:entry.date,url:entry.url,expires:new Date(entry.time+36*hours).toISOString()};
      if(!data.alerts.some(item=>item.id===id))data.alerts.push(notice);
      notices.push(notice);
    }
    data.alerts=data.alerts.slice(0,15);
  }
  const mirror=attempts.filter(row=>row.key.startsWith("darp")).flatMap(row=>row.rows);
  const mainNews=data.news.filter(row=>row.source!=="DARP");
  const oldMirror=data.news.filter(row=>row.source==="DARP"&&!mirror.some(fresh=>fresh.url===row.url));
  data.news=[...mainNews,...oldMirror,...mirror.map(({time,...row})=>row)]
    .sort((a,b)=>b.date.localeCompare(a.date)).slice(0,21);
  for(const {key,url,rows,ok} of attempts){
    data.sources[key]={url,ok,lastSuccess:ok?stamp:previous.sources?.[key]?.lastSuccess??null};
    if(key==="services"&&ok)data.services=rows;
    if(key in sources&&["makkah","madinah","salam"].includes(key)&&ok)data.crowd[key]={observed:stamp,rows};
  }
  return {data:{...data,...medinahHistory(previous.history,attempts,now)},notices};
}

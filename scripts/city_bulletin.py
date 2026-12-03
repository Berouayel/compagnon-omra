"""Build the public city bulletin. No family or device data enters this job."""
import concurrent.futures as futures
import datetime as dt
import email.utils
import hashlib
import json
import os
import re
import urllib.parse as up
import urllib.request as ur
import xml.etree.ElementTree as ET
from pathlib import Path

NOW = dt.datetime.now(dt.timezone.utc)
SA = dt.timezone(dt.timedelta(hours=3))
H = dt.timedelta(hours=1)
CITIES = {
    "medina": ("Madinah", "المدينة المنورة", 24.4686, 39.6112),
    "makkah": ("Makkah", "مكة المكرمة", 21.4225, 39.8262),
    "jeddah": ("Jeddah", "جدة", 21.4858, 39.1925),
}
ROOT = Path(__file__).resolve().parents[1]
SEED = json.loads((ROOT / "bulletin.json").read_text("utf-8"))
PREV = Path(os.environ.get("BULLETIN_PREVIOUS", ".previous-bulletin.json"))
OLD = json.loads(PREV.read_text("utf-8")) if PREV.exists() else {}
ALIASES = {"makkah":r"makkah|mecca|العاصمة المقدسة|مكة","medina":r"madinah|medina|المدينة المنورة|المسجد النبوي","jeddah":r"jeddah|jiddah|جدة"}
RULES = {
    "opening":r"reopen|inaugurat|opens?\b|افتتاح|إعادة فتح|استئناف|تدشين",
    "closure":r"clos(?:ure|ed|ing)|suspend|diversion|cancel|restrict|إغلاق|إغلاقات|إيقاف|تعليق|تحويلة|تحويلات|إلغاء",
    "safety":r"alert|emergency|security|health|civil defen|إخلاء|الصحة|الدفاع المدني|أمني|تحذير|حريق",
    "weather":r"rain|weather|storm|fog|flood|أمطار|الأرصاد|الطقس|سيول|ضباب",
    "transport":r"airport|train|traffic|rail|flight|road|مطار|قطار|طريق|مرور|رحلات",
    "event":r"event|festival|exhibit|museum|فعالي|معرض|مهرجان|متحف",
}
def get(url):
    url=up.quote(url,safe=":/?&=%+#@!{"User-Agent":"RafikElOmra/1.0 public travel bulletin","Accept":"*/*"})
    with ur.urlopen(request,timeout=15) as response:
        data=response.read(6_000_001)
        if len(data)>6_000_000: raise ValueError("oversize response")
        return data

def parse_time(value, end=False):
    if not value: return None
    try:
        date=dt.datetime.fromisoformat(value.replace("Z","+00:00"))
        if date.tzinfo is None: date=date.replace(tzinfo=SA)
        if end and len(value)==10: date+=24*H
        return date
    except ValueError:
        try:return email.utils.parsedate_to_datetime(value)
        except (ValueError,TypeError):return None

def useful(item):
    pub,start,end=(parse_time(item.get(k)) for k in ("published","start","end"))
    return bool((pub and NOW-24*H<=pub<=NOW) or (start and end and start<=NOW+48*H and end>NOW-24*H))

def news(city,lang,url):
    root=ET.fromstring(get(url))
    if root.find("channel") is None: raise ValueError("no channel")
    rows=[]
    for entry in root.findall(".//item"):
        title=entry.findtext("title","");source=entry.findtext("source","Google News")
        published=parse_time(entry.findtext("pubDate"))
        if not published or published>NOW or published<NOW-8*24*H:continue
        title=title.removesuffix(" - "+source)
        if not re.search(ALIASES[city],title,re.I):continue
        kind=next((k for k,p in RULES.items() if re.search(p,title,re.I)),"news")
        item=dict(city=city,kind=kind,title=title,source=source,url=entry.findtext("link"),published=published.isoformat())
        # Only explicitly prospective notices get an effective date. Publication
        # time alone never turns a headline into a future closure.
        prospective=re.search(r"سيتم|سيُ|اعتبارا من|اعتبارًا من|ابتداء|غد[اًًا]?\b|scheduled|will (?:close|open|reopen|start)|from tomorrow",title,re.I)
        if prospective:
            local=published.astimezone(SA).date()
            event=None
            if re.search(r"غد[ًااً]?\b|tomorrow",title,re.I):event=local+dt.timedelta(days=1)
            numeric=re.search(r"\b(20\d{2}-\d{2}-\d{2})\b",title)
            if numeric:
                try:event=dt.date.fromisoformat(numeric.group(1))
                except ValueError:pass
            if event:
                start=dt.datetime.combine(event,dt.time(),SA)
                item.update(start=start.isoformat(),end=(start+24*H).isoformat(),
                            title=[title+" (jour annoncé, horaire à vérifier)",title+" (اليوم المعلن، تحقق من التوقيت)"])
        if useful(item):rows.append(item)
    return rows

def inside(lat,lon,polygon):
    points=[tuple(map(float,p.split(","))) for p in polygon.split()]
    hit=False
    for (y1,x1),(y2,x2) in zip(points, points[1:]+points[:1]):
        if (y1>lat)!=(y2>lat) and lon<(x2-x1)*(lat-y1)/(y2-y1)+x1:hit=not hit
    return hit

def cap(url):
    root=ET.fromstring(get(url))
    for e in root.iter():e.tag=e.tag.split("}")[-1]
    if root.tag not in ("feed","rss","alert"):raise ValueError("not CAP or Atom/RSS")
    rows=[];cancel=set();entries=root.findall(".//entry")+root.findall(".//item")
    alerts=[root] if root.tag=="alert" else []
    for item in entries:
        embedded=item.find(".//alert")
        if embedded is not None:alerts.append(embedded);continue
        links=[e.get("href") or e.text for e in item.findall("link")]
        target=next((u for u in links if u and up.urlparse(u).hostname in ("ncm.gov.sa","www.ncm.gov.sa","api.ncm.gov.sa")),None)
        if target:
            doc=ET.fromstring(get(target))
            for e in doc.iter():e.tag=e.tag.split("}")[-1]
            if doc.tag=="alert":alerts.append(doc)
    if entries and not alerts:raise ValueError("CAP details unavailable")
    for alert in alerts:
        if alert.findtext("status")!="Actual":continue
        if alert.findtext("msgType") in ("Cancel","Update"):
            for ref in (alert.findtext("references") or "").split():
                parts=ref.split(",")
                if len(parts)>=2:cancel.add(parts[1])
        if alert.findtext("msgType")=="Cancel":continue
        for info in alert.findall("info")[:1]:
            start=info.findtext("onset") or info.findtext("effective") or alert.findtext("sent")
            end=info.findtext("expires")
            if not parse_time(start) or not parse_time(end):continue
            for city,(_,_,lat,lon) in CITIES.items():
                matched=False
                for area in info.findall("area"):
                    polygons=area.findall("polygon")
                    if polygons: matched=any(inside(lat,lon,p.text or "") for p in polygons)
                    else: matched=any(re.fullmatch(ALIASES[city],label.strip(),re.I) for label in re.split(r"[,،;|/]",area.findtext("areaDesc","")))
                    if matched:break
                if matched:
                    rows.append(dict(city=city,cap=alert.findtext("identifier"),kind="warning",start=start,end=end,published=alert.findtext("sent"),title=info.findtext("headline") or info.findtext("event"),source="NCM",url="https://www.ncm.gov.sa/ar"))
    return rows,cancel

def weather(city,url):
    hourly=json.loads(get(url))["hourly"]
    rows=[]
    for i in range(2):
        start=NOW+i*24*H;end=start+24*H
        use=[j for j,s in enumerate(hourly["time"]) if start.timestamp()<=s<end.timestamp()]
        if len(use)<22:continue
        temps=[hourly["temperature_2m"][j] for j in use];rain=max(hourly["precipitation_probability"][j] for j in use);wind=max(hourly["wind_gusts_10m"][j] for j in use)
        temp=f"{round(min(temps))}–{round(max(temps))} °C"
        title=[f"{temp}. Probabilité maximale de pluie {rain} %. Rafales prévues jusqu’à {round(wind)} km/h.",
               f"{temp}. أعلى احتمال للمطر {rain} %. هبّات متوقعة تصل إلى {round(wind)} كم/س."]
        rows.append(dict(city=city,kind="weather",title=title,start=start.isoformat(),end=end.isoformat(),source="Open-Meteo",url="https://open-meteo.com/"))
    return rows

def official_alerts(url):
    # Read the public warning detail, including city names and exact local times.
    import html
    page=get(url).decode("utf-8","replace")
    refs=set(re.findall(r"""(?:href=['"][^'"]*)?/ar/early-warning/(\d+)""",page))
    if not refs:raise ValueError("no readable warning detail links")
    pattern=r"(\d{2}/\d{2}/20\d{2})\s*[—–-]\s*\d{4}/\d{2}/\d{2}\s*[-–—]\s*(\d{2}:\d{2})"
    def detail(ref):
        uri=url+"/"+ref
        raw=get(uri).decode("utf-8","replace")
        rows=[]
        for heading in re.findall(r"<h[1-4]\b[^>]*>(.*?)</h[1-4]>",raw,re.I|re.S):
            text=html.unescape(re.sub("<[^>]+>"," ",heading))
            text=" ".join(re.sub(r"[\u200e\u200f\u2066-\u2069]","",text).split())
            parts=text.split("|")
            if len(parts)<4 or "بداية التنبيه" not in text or "إلغاء" in text:continue
            times=re.findall(pattern,text)
            if len(times)!=2:continue
            start,end=(dt.datetime.strptime(d+" "+h,"%d/%m/%Y %H:%M").replace(tzinfo=SA) for d,h in times)
            for city in CITIES:
                if re.search(ALIASES[city],parts[-1],re.I):
                    rows.append(dict(city=city,kind="warning",start=start.isoformat(),end=end.isoformat(),title=parts[0].strip()+" · "+parts[-1].strip(),source="NCM",url=uri))
        return rows
    rows=[]
    with futures.ThreadPoolExecutor(max_workers=4) as pool:
        for items in pool.map(detail,sorted(refs)):rows.extend(items)
    return rows

def events(city,url):
    from html.parser import HTMLParser
    class Calendar(HTMLParser):
        scripts=[]
        def handle_starttag(self,tag,attrs):
            if tag=="script":self.collect=dict(attrs).get("type")=="application/ld+json"
        def handle_data(self,data):
            if getattr(self,"collect",False):self.scripts.append(data)
        def handle_endtag(self,tag):
            if tag=="script":self.collect=False
    page=get(url).decode("utf-8","replace")
    parser=Calendar();parser.scripts=[];parser.feed(page)
    def walk(obj):
        if isinstance(obj,list):
            for sub in obj:yield from walk(sub)
        if isinstance(obj,dict):
            if "Event" in obj.get("@type",[]):yield obj
            for sub in obj.values():
                if isinstance(sub,(dict,list)):yield from walk(sub)
    rows=[];recognized=False
    for script in parser.scripts:
        try:doc=json.loads(script)
        except ValueError:continue
        for item in walk(doc):
            recognized=True
            if "Cancelled" in str(item.get("eventStatus","")):continue
            when=item.get("startDate");start=parse_time(when)
            if not start:continue
            end=parse_time(item.get("endDate"),end=True)
            if not end:
                end=dt.datetime.combine(start.astimezone(SA).date()+dt.timedelta(days=1),dt.time(),SA)
            dest=item.get("url") or url
            if not isinstance(dest,str) or not dest.startswith("https://"):dest=url
            row=dict(city=city,kind="event",source="Details.sa",url=dest,title=str(item.get("name","")),start=start.isoformat(),end=end.isoformat())
            if row["title"] and useful(row):rows.append(row)
    if not recognized:
        import html
        hrefs=list(dict.fromkeys(html.unescape(h) for h in re.findall(r"""href=["']([^"'<>]*?/archives/events/[^"'<>]+)["']""",page)))
        if not hrefs:raise ValueError("no dated event feed")
        def from_detail(href):
            uri=up.urljoin(url,href)
            if up.urlparse(uri).hostname!="details.sa":return None
            doc=get(uri).decode("utf-8","replace")
            name=re.search(r"<h1\b[^>]*>(.*?)</h1>",doc,re.I|re.S)
            cal=re.search(r"""href=["']([^"'<>]*calendar\.google\.com[^"'<>]*)["']""",doc)
            if not (name and cal):return None
            arg=up.parse_qs(up.urlparse(html.unescape(cal[1])).query)
            dates=arg.get("dates",[""])[0].split("/")
            if len(dates)!=2:return None
            def when(v):
                if v.endswith("Z"):return dt.datetime.strptime(v,"%Y%m%dT%H%M%SZ").replace(tzinfo=dt.timezone.utc)
                fmt="%Y%m%dT%H%M%S" if "T" in v else "%Y%m%d"
                return dt.datetime.strptime(v,fmt).replace(tzinfo=SA)
            try:start,end=map(when,dates)
            except ValueError:return None
            return dict(city=city,kind="event",source="Details.sa",url=uri,title=html.unescape(re.sub("<[^>]*>","",name[1])).strip(),start=start.isoformat(),end=end.isoformat())
        with futures.ThreadPoolExecutor(max_workers=3) as workers:
            for item in workers.map(from_detail,hrefs[:24]):
                if item:recognized=True
                if item and useful(item):rows.append(item)
        if not recognized:raise ValueError("unavailable event dates")
    return rows

def main():
    jobs=[]
    for city,(en,ar,lat,lon) in CITIES.items():
        calendar="https://details.sa/ar/city/"+{"makkah":"makkah","medina":"madinah","jeddah":"jeddah"}[city]
        jobs.append((city+"-events",en+" · Agenda",calendar,events,(city,calendar)))
        for lang,query in [("ar",ar),("en",en)]:
            terms='(إغلاق OR افتتاح OR تنبيه OR مطار OR الحرم OR تحذير OR فعالية OR حركة OR سيول)' if lang=="ar" else '(closure OR opening OR alert OR airport OR mosque OR transport OR event OR weather)'
            url="https://news.google.com/rss/search?"+up.urlencode(dict(q=query+" "+terms+" when:7d",hl=lang,gl="SA",ceid="SA:"+lang))
            jobs.append((city+"-"+lang, en+" · Actualités "+lang,url,news,(city,lang,url)))
        url="https://api.open-meteo.com/v1/forecast?"+up.urlencode(dict(latitude=lat,longitude=lon,hourly="temperature_2m,precipitation_probability,wind_gusts_10m",forecast_days=4,timeformat="unixtime"))
        jobs.append((city+"-weather",en+" · Open-Meteo",url,weather,(city,url)))
    url="https://ncm.gov.sa/en/cap-alerts"
    jobs.append(("cap","NCM · CAP",url,cap,(url,)))
    web="https://www.ncm.gov.sa/ar/early-warning"
    jobs.append(("warnings-web","NCM · Avis par ville",web,official_alerts,(web,)))
    results=[];sources=[];cancel=set()
    with futures.ThreadPoolExecutor(max_workers=10) as pool:
        tasks={pool.submit(fn,*args):(key,name,uri) for key,name,uri,fn,args in jobs}
        for task in futures.as_completed(tasks):
            key,name,uri=tasks[task]
            try:
                rows=task.result()
                if key=="cap":rows,cancel=rows
                results.extend(dict(item,feed=key) for item in rows)
                print(key,len(rows),'entries',flush=True)
                ok=True
            except Exception as exc:
                print(key,type(exc).__name__,flush=True);ok=False
            sources.append(dict(name=name,url=uri,ok=ok,id=key))
    good={s["id"] for s in sources if s["ok"]}
    for item in OLD.get("items",[]):
        if item.get("cap") in cancel:continue
        # Forecasts replaced on success. CAP alerts valid until cancellation or expiry.
        if item.get("feed","").endswith("-weather") and item.get("feed") in good:continue
        results.append(item)
    results.extend(SEED["items"])
    unique={}
    for item in results:
        if useful(item) and item.get("cap") not in cancel and str(item.get("url","")).startswith("https://"):
            key=(item["city"],item.get("cap") or item["url"],json.dumps(item["title"],ensure_ascii=False),item.get("start",""))
            unique.setdefault(key,item)
    data=dict(checked=NOW.isoformat(),sources=sorted(sources,key=lambda s:s["name"]),items=list(unique.values()))
    Path(os.environ.get("BULLETIN_OUT","bulletin-output.json")).write_text(json.dumps(data,ensure_ascii=False,separators=(",",":")),"utf-8")
if __name__=="__main__":main()
()*,-._~;")
    request=ur.Request(url,headers={"User-Agent":"RafikElOmra/1.0 public travel bulletin","Accept":"*/*"})
    with ur.urlopen(request,timeout=15) as response:
        data=response.read(6_000_001)
        if len(data)>6_000_000: raise ValueError("oversize response")
        return data

def parse_time(value, end=False):
    if not value: return None
    try:
        date=dt.datetime.fromisoformat(value.replace("Z","+00:00"))
        if date.tzinfo is None: date=date.replace(tzinfo=SA)
        if end and len(value)==10: date+=24*H
        return date
    except ValueError:
        try:return email.utils.parsedate_to_datetime(value)
        except (ValueError,TypeError):return None

def useful(item):
    pub,start,end=(parse_time(item.get(k)) for k in ("published","start","end"))
    return bool((pub and NOW-24*H<=pub<=NOW) or (start and end and start<=NOW+48*H and end>NOW-24*H))

def news(city,lang,url):
    root=ET.fromstring(get(url))
    if root.find("channel") is None: raise ValueError("no channel")
    rows=[]
    for entry in root.findall(".//item"):
        title=entry.findtext("title","");source=entry.findtext("source","Google News")
        published=parse_time(entry.findtext("pubDate"))
        if not published or published>NOW or published<NOW-8*24*H:continue
        title=title.removesuffix(" - "+source)
        if not re.search(ALIASES[city],title,re.I):continue
        kind=next((k for k,p in RULES.items() if re.search(p,title,re.I)),"news")
        item=dict(city=city,kind=kind,title=title,source=source,url=entry.findtext("link"),published=published.isoformat())
        # Only explicitly prospective notices get an effective date. Publication
        # time alone never turns a headline into a future closure.
        prospective=re.search(r"سيتم|سيُ|اعتبارا من|اعتبارًا من|ابتداء|غد[اًًا]?\b|scheduled|will (?:close|open|reopen|start)|from tomorrow",title,re.I)
        if prospective:
            local=published.astimezone(SA).date()
            event=None
            if re.search(r"غد[ًااً]?\b|tomorrow",title,re.I):event=local+dt.timedelta(days=1)
            numeric=re.search(r"\b(20\d{2}-\d{2}-\d{2})\b",title)
            if numeric:
                try:event=dt.date.fromisoformat(numeric.group(1))
                except ValueError:pass
            if event:
                start=dt.datetime.combine(event,dt.time(),SA)
                item.update(start=start.isoformat(),end=(start+24*H).isoformat(),
                            title=[title+" (jour annoncé, horaire à vérifier)",title+" (اليوم المعلن، تحقق من التوقيت)"])
        if useful(item):rows.append(item)
    return rows

def inside(lat,lon,polygon):
    points=[tuple(map(float,p.split(","))) for p in polygon.split()]
    hit=False
    for (y1,x1),(y2,x2) in zip(points, points[1:]+points[:1]):
        if (y1>lat)!=(y2>lat) and lon<(x2-x1)*(lat-y1)/(y2-y1)+x1:hit=not hit
    return hit

def cap(url):
    root=ET.fromstring(get(url))
    for e in root.iter():e.tag=e.tag.split("}")[-1]
    if root.tag not in ("feed","rss","alert"):raise ValueError("not CAP or Atom/RSS")
    rows=[];cancel=set();entries=root.findall(".//entry")+root.findall(".//item")
    alerts=[root] if root.tag=="alert" else []
    for item in entries:
        embedded=item.find(".//alert")
        if embedded is not None:alerts.append(embedded);continue
        links=[e.get("href") or e.text for e in item.findall("link")]
        target=next((u for u in links if u and up.urlparse(u).hostname in ("ncm.gov.sa","www.ncm.gov.sa","api.ncm.gov.sa")),None)
        if target:
            doc=ET.fromstring(get(target))
            for e in doc.iter():e.tag=e.tag.split("}")[-1]
            if doc.tag=="alert":alerts.append(doc)
    if entries and not alerts:raise ValueError("CAP details unavailable")
    for alert in alerts:
        if alert.findtext("status")!="Actual":continue
        if alert.findtext("msgType") in ("Cancel","Update"):
            for ref in (alert.findtext("references") or "").split():
                parts=ref.split(",")
                if len(parts)>=2:cancel.add(parts[1])
        if alert.findtext("msgType")=="Cancel":continue
        for info in alert.findall("info")[:1]:
            start=info.findtext("onset") or info.findtext("effective") or alert.findtext("sent")
            end=info.findtext("expires")
            if not parse_time(start) or not parse_time(end):continue
            for city,(_,_,lat,lon) in CITIES.items():
                matched=False
                for area in info.findall("area"):
                    polygons=area.findall("polygon")
                    if polygons: matched=any(inside(lat,lon,p.text or "") for p in polygons)
                    else: matched=any(re.fullmatch(ALIASES[city],label.strip(),re.I) for label in re.split(r"[,،;|/]",area.findtext("areaDesc","")))
                    if matched:break
                if matched:
                    rows.append(dict(city=city,cap=alert.findtext("identifier"),kind="warning",start=start,end=end,published=alert.findtext("sent"),title=info.findtext("headline") or info.findtext("event"),source="NCM",url="https://www.ncm.gov.sa/ar"))
    return rows,cancel

def weather(city,url):
    hourly=json.loads(get(url))["hourly"]
    rows=[]
    for i in range(2):
        start=NOW+i*24*H;end=start+24*H
        use=[j for j,s in enumerate(hourly["time"]) if start.timestamp()<=s<end.timestamp()]
        if len(use)<22:continue
        temps=[hourly["temperature_2m"][j] for j in use];rain=max(hourly["precipitation_probability"][j] for j in use);wind=max(hourly["wind_gusts_10m"][j] for j in use)
        temp=f"{round(min(temps))}–{round(max(temps))} °C"
        title=[f"{temp}. Probabilité maximale de pluie {rain} %. Rafales prévues jusqu’à {round(wind)} km/h.",
               f"{temp}. أعلى احتمال للمطر {rain} %. هبّات متوقعة تصل إلى {round(wind)} كم/س."]
        rows.append(dict(city=city,kind="weather",title=title,start=start.isoformat(),end=end.isoformat(),source="Open-Meteo",url="https://open-meteo.com/"))
    return rows

def official_alerts(url):
    # Read the public warning detail, including city names and exact local times.
    import html
    page=get(url).decode("utf-8","replace")
    refs=set(re.findall(r"""(?:href=['"][^'"]*)?/ar/early-warning/(\d+)""",page))
    if not refs:raise ValueError("no readable warning detail links")
    pattern=r"(\d{2}/\d{2}/20\d{2})\s*[—–-]\s*\d{4}/\d{2}/\d{2}\s*[-–—]\s*(\d{2}:\d{2})"
    def detail(ref):
        uri=url+"/"+ref
        raw=get(uri).decode("utf-8","replace")
        rows=[]
        for heading in re.findall(r"<h[1-4]\b[^>]*>(.*?)</h[1-4]>",raw,re.I|re.S):
            text=html.unescape(re.sub("<[^>]+>"," ",heading))
            text=" ".join(re.sub(r"[\u200e\u200f\u2066-\u2069]","",text).split())
            parts=text.split("|")
            if len(parts)<4 or "بداية التنبيه" not in text or "إلغاء" in text:continue
            times=re.findall(pattern,text)
            if len(times)!=2:continue
            start,end=(dt.datetime.strptime(d+" "+h,"%d/%m/%Y %H:%M").replace(tzinfo=SA) for d,h in times)
            for city in CITIES:
                if re.search(ALIASES[city],parts[-1],re.I):
                    rows.append(dict(city=city,kind="warning",start=start.isoformat(),end=end.isoformat(),title=parts[0].strip()+" · "+parts[-1].strip(),source="NCM",url=uri))
        return rows
    rows=[]
    with futures.ThreadPoolExecutor(max_workers=4) as pool:
        for items in pool.map(detail,sorted(refs)):rows.extend(items)
    return rows

def events(city,url):
    from html.parser import HTMLParser
    class Calendar(HTMLParser):
        scripts=[]
        def handle_starttag(self,tag,attrs):
            if tag=="script":self.collect=dict(attrs).get("type")=="application/ld+json"
        def handle_data(self,data):
            if getattr(self,"collect",False):self.scripts.append(data)
        def handle_endtag(self,tag):
            if tag=="script":self.collect=False
    page=get(url).decode("utf-8","replace")
    parser=Calendar();parser.scripts=[];parser.feed(page)
    def walk(obj):
        if isinstance(obj,list):
            for sub in obj:yield from walk(sub)
        if isinstance(obj,dict):
            if "Event" in obj.get("@type",[]):yield obj
            for sub in obj.values():
                if isinstance(sub,(dict,list)):yield from walk(sub)
    rows=[];recognized=False
    for script in parser.scripts:
        try:doc=json.loads(script)
        except ValueError:continue
        for item in walk(doc):
            recognized=True
            if "Cancelled" in str(item.get("eventStatus","")):continue
            when=item.get("startDate");start=parse_time(when)
            if not start:continue
            end=parse_time(item.get("endDate"),end=True)
            if not end:
                end=dt.datetime.combine(start.astimezone(SA).date()+dt.timedelta(days=1),dt.time(),SA)
            dest=item.get("url") or url
            if not isinstance(dest,str) or not dest.startswith("https://"):dest=url
            row=dict(city=city,kind="event",source="Details.sa",url=dest,title=str(item.get("name","")),start=start.isoformat(),end=end.isoformat())
            if row["title"] and useful(row):rows.append(row)
    if not recognized:
        import html
        hrefs=list(dict.fromkeys(html.unescape(h) for h in re.findall(r"""href=["']([^"'<>]*?/archives/events/[^"'<>]+)["']""",page)))
        if not hrefs:raise ValueError("no dated event feed")
        def from_detail(href):
            uri=up.urljoin(url,href)
            if up.urlparse(uri).hostname!="details.sa":return None
            doc=get(uri).decode("utf-8","replace")
            name=re.search(r"<h1\b[^>]*>(.*?)</h1>",doc,re.I|re.S)
            cal=re.search(r"""href=["']([^"'<>]*calendar\.google\.com[^"'<>]*)["']""",doc)
            if not (name and cal):return None
            arg=up.parse_qs(up.urlparse(html.unescape(cal[1])).query)
            dates=arg.get("dates",[""])[0].split("/")
            if len(dates)!=2:return None
            def when(v):
                if v.endswith("Z"):return dt.datetime.strptime(v,"%Y%m%dT%H%M%SZ").replace(tzinfo=dt.timezone.utc)
                fmt="%Y%m%dT%H%M%S" if "T" in v else "%Y%m%d"
                return dt.datetime.strptime(v,fmt).replace(tzinfo=SA)
            try:start,end=map(when,dates)
            except ValueError:return None
            return dict(city=city,kind="event",source="Details.sa",url=uri,title=html.unescape(re.sub("<[^>]*>","",name[1])).strip(),start=start.isoformat(),end=end.isoformat())
        with futures.ThreadPoolExecutor(max_workers=3) as workers:
            for item in workers.map(from_detail,hrefs[:24]):
                if item:recognized=True
                if item and useful(item):rows.append(item)
        if not recognized:raise ValueError("unavailable event dates")
    return rows

def main():
    jobs=[]
    for city,(en,ar,lat,lon) in CITIES.items():
        calendar="https://details.sa/ar/city/"+{"makkah":"makkah","medina":"madinah","jeddah":"jeddah"}[city]
        jobs.append((city+"-events",en+" · Agenda",calendar,events,(city,calendar)))
        for lang,query in [("ar",ar),("en",en)]:
            terms='(إغلاق OR افتتاح OR تنبيه OR مطار OR الحرم OR تحذير OR فعالية OR حركة OR سيول)' if lang=="ar" else '(closure OR opening OR alert OR airport OR mosque OR transport OR event OR weather)'
            url="https://news.google.com/rss/search?"+up.urlencode(dict(q=query+" "+terms+" when:7d",hl=lang,gl="SA",ceid="SA:"+lang))
            jobs.append((city+"-"+lang, en+" · Actualités "+lang,url,news,(city,lang,url)))
        url="https://api.open-meteo.com/v1/forecast?"+up.urlencode(dict(latitude=lat,longitude=lon,hourly="temperature_2m,precipitation_probability,wind_gusts_10m",forecast_days=4,timeformat="unixtime"))
        jobs.append((city+"-weather",en+" · Open-Meteo",url,weather,(city,url)))
    url="https://ncm.gov.sa/en/cap-alerts"
    jobs.append(("cap","NCM · CAP",url,cap,(url,)))
    web="https://www.ncm.gov.sa/ar/early-warning"
    jobs.append(("warnings-web","NCM · Avis par ville",web,official_alerts,(web,)))
    results=[];sources=[];cancel=set()
    with futures.ThreadPoolExecutor(max_workers=10) as pool:
        tasks={pool.submit(fn,*args):(key,name,uri) for key,name,uri,fn,args in jobs}
        for task in futures.as_completed(tasks):
            key,name,uri=tasks[task]
            try:
                rows=task.result()
                if key=="cap":rows,cancel=rows
                results.extend(dict(item,feed=key) for item in rows)
                print(key,len(rows),'entries',flush=True)
                ok=True
            except Exception as exc:
                print(key,type(exc).__name__,flush=True);ok=False
            sources.append(dict(name=name,url=uri,ok=ok,id=key))
    good={s["id"] for s in sources if s["ok"]}
    for item in OLD.get("items",[]):
        if item.get("cap") in cancel:continue
        # Forecasts replaced on success. CAP alerts valid until cancellation or expiry.
        if item.get("feed","").endswith("-weather") and item.get("feed") in good:continue
        results.append(item)
    results.extend(SEED["items"])
    unique={}
    for item in results:
        if useful(item) and item.get("cap") not in cancel and str(item.get("url","")).startswith("https://"):
            key=(item["city"],item.get("cap") or item["url"],json.dumps(item["title"],ensure_ascii=False),item.get("start",""))
            unique.setdefault(key,item)
    data=dict(checked=NOW.isoformat(),sources=sorted(sources,key=lambda s:s["name"]),items=list(unique.values()))
    Path(os.environ.get("BULLETIN_OUT","bulletin-output.json")).write_text(json.dumps(data,ensure_ascii=False,separators=(",",":")),"utf-8")
if __name__=="__main__":main()

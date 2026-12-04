import json, urllib.request, xml.etree.ElementTree as ET, time
maps={}
for key,bbox in {"millenniumTaiba":[39.6034,24.4628,39.6146,24.4710],"fairmont":[39.8208,21.4150,39.8310,21.4261]}.items():
    url="https://api.openstreetmap.org/api/0.6/map?bbox="+",".join(map(str,bbox))
    for tries in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url,headers={"User-Agent":"OmraFamilyOfflineMap/1.0 (github.com/Berouayel/compagnon-omra)"}),timeout=70) as r: root=ET.fromstring(r.read())
            break
        except Exception:
            if tries==2: raise
            time.sleep(3)
    nodes={n.get('id'):[round(float(n.get('lat')),5),round(float(n.get('lon')),5)] for n in root.findall('node')}
    ways=[]
    for w in root.findall('way'):
        tags={t.get('k'):t.get('v') for t in w.findall('tag')}
        if not tags.get('highway') or tags.get('highway') in ('construction','proposed'): continue
        pts=[nodes[n.get('ref')] for n in w.findall('nd') if n.get('ref') in nodes]
        if len(pts)>1: ways.append([tags['highway'],tags.get('name:ar') or tags.get('name',''),pts])
    if len(ways)<15: raise ValueError('incomplete streets')
    maps[key]=ways
    print(key,len(ways))
open('hotel-streets.js','w').write('// Street geometry © OpenStreetMap contributors, ODbL 1.0. https://www.openstreetmap.org/copyright\nconst hotelStreets='+json.dumps(maps,ensure_ascii=False,separators=(',',':'))+';\n')

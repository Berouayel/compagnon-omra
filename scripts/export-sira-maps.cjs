/* Generate a portable, public landmark-only map for Google My Maps.
 * Not a routed polyline: turn-by-turn directions remain Google Maps URLs.
 * Regenerate: node scripts/export-sira-maps.cjs
 */
const fs=require('node:fs');
const path=require('node:path');
const {siraPlaces,siraCircuits,siraBasePoints,siraSubsites,siraMapLink}=require('../sira-circuit.js');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;');
const places=Object.fromEntries(siraPlaces.map(p=>[p.id,p]));
const colors=['ff177953','ff1970a8','ff8a5e21','ff0f7640','ff9d5a1e','ff933c76','ff6d39ab','ff2248a9','ff556b2f','ff546071'];
const style=(id)=>`<Style id="${id}"><IconStyle><color>${id==='base'?'ff305145':colors[Number(id.slice(1))-1]}</color><scale>1.1</scale><Icon><href>https://maps.google.com/mapfiles/kml/paddle/wht-blank.png</href></Icon></IconStyle><LabelStyle><scale>0.8</scale></LabelStyle></Style>`;
const pin=(p,name,description,category,styleId)=>`<Placemark id="${esc(p.id)}"><name>${esc(name)}</name><description>${esc(description)}</description><styleUrl>#${styleId}</styleUrl><ExtendedData><Data name="Circuit"><value>${esc(category)}</value></Data><Data name="Google Maps"><value>${esc(siraMapLink(p))}</value></Data></ExtendedData><Point><coordinates>${p.coord[1]},${p.coord[0]},0</coordinates></Point></Placemark>`;
let number=0;
const folders=siraCircuits.map((c,i)=>{
  const category=`${i+1}. ${c.title[0]} / ${c.title[1]}`;
  const pins=c.ids.map(id=>places[id]).filter(p=>p.coord).map(p=>{
    const notes=Object.entries(siraSubsites).filter(([,parent])=>parent===p.id).map(([id])=>places[id]).map(sub=>`À repérer dans le secteur (pas de GPS distinct vérifié) / موقع في القطاع دون إحداثيات مستقلة مؤكدة : ${sub.title.join(' / ')}. ${sub.desc.join('\n')}`).join('\n');
    return pin(p,`${String(++number).padStart(2,'0')} · ${p.title.join(' / ')}`,`${p.desc.join('\n')}${notes?'\n\n'+notes:''}\n\nGoogle Maps: ${siraMapLink(p)}`,category,`c${i+1}`);
  });
  return `<Folder><name>${esc(category)}</name>${pins.join('\n')}</Folder>`;
});
const bases=Object.values(siraBasePoints).map(p=>pin(p,p.title.join(' / '),'Point de départ / retour du circuit, coordonnées de référence. / نقطة انطلاق وعودة للمسار.','Bases / نقاط الانطلاق','base'));
const kml=`<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>Rafik Omra – Sur les traces du Prophète ﷺ</name><description>46 sites géolocalisés, 2 bases, 6 fiches sans coordonnées distinctes décrites dans les secteurs correspondants. Carte de repères, pas une navigation routière. Les deux grottes sont indiquées au pied de leur montagne. Pour la navigation, ouvrir les 17 tronçons dans Rafik Omra. Les alternatives et accès restent à confirmer.</description>${style('base')}${siraCircuits.map((_,i)=>style('c'+(i+1))).join('')}<Folder><name>Bases / نقاط الانطلاق</name>${bases.join('\n')}</Folder>${folders.join('\n')}</Document></kml>\n`;
fs.writeFileSync(path.join(__dirname,'../sira-google-maps.kml'),kml);
console.log(`${number} sites et ${bases.length} bases exportés.`);

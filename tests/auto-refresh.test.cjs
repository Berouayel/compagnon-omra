const {test}=require('node:test');
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..')+path.sep;

test('les données et la version se rafraîchissent sans appui à la reprise et à la reconnexion',async()=>{
let now=Date.parse('2026-12-27T16:20:00Z'),wc=0,bc=0,updates=0,release='v63';
class Clock extends Date {constructor(...a){super(...(a.length?a:[now]))}static now(){return now}}
class El {constructor(){this.children=[];this.value='';this.events={}}append(...x){this.children.push(...x)}replaceChildren(...x){this.children=x}addEventListener(n,f){this.events[n]=f}setAttribute(){}}
const els=new Map(),el=id=>{if(!els.has(id))els.set(id,new El);return els.get(id)};
const wires={window:{},document:{},worker:{}},intervals=[];
const add=(target,n,f)=>(wires[target][n]??=[]).push(f);
const flush=()=>new Promise(r=>setImmediate(r));
const fire=async(target,n)=>{for(const f of wires[target][n]??[])f();await flush();await flush()};
const periodic=async(ms)=>{for(const [n,f] of intervals)if(n===ms)f();await flush();await flush()};
const doc={hidden:false,documentElement:{lang:'fr'},createElement:()=>new El,addEventListener:(n,f)=>add('document',n,f)};
const worker={controller:{postMessage(data,ports){const ans=data.action==='get-version'?{version:release}:{version:'v63',cached:40,total:40};queueMicrotask(()=>ports[0].postMessage(ans))}},register:async()=>({update:async()=>{updates++}}),addEventListener:(n,f)=>add('worker',n,f)};
const navigator={onLine:true,serviceWorker:worker};
class MockChannel {constructor(){this.port1={close(){}};this.port2={postMessage:data=>queueMicrotask(()=>this.port1.onmessage?.({data}))}}}
const data=new Map();
const date=()=>new Date(now+10800000).toISOString().slice(0,16);
const fetch=async url=>{if(String(url).includes('open-meteo')){wc++;const local=date(),daily={time:[local.slice(0,10)],temperature_2m_min:[18],temperature_2m_max:[30],precipitation_probability_max:[0],wind_speed_10m_max:[12],weather_code:[0]};return {ok:true,json:async()=>[20,24,28].map(t=>({daily,current:{time:local,temperature_2m:t+wc,weather_code:0},utc_offset_seconds:10800}))}}bc++;return{ok:true,json:async()=>({checked:new Date(now).toISOString(),items:[],sources:[]})}};
const ctx=vm.createContext({Date:Clock,document:doc,window:{addEventListener:(n,f)=>add('window',n,f),setInterval:(f,ms)=>intervals.push([ms,f])},navigator,localStorage:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)},URLSearchParams,URL,AbortController,AbortSignal,MessageChannel:MockChannel,Intl,setTimeout,clearTimeout,fetch,isSecureContext:true,location:{reload(){throw Error('Unexpected reload')}},circuitPositions:{millenniumTaiba:[24.47,39.61],haram:[21.42,39.82]},guideCities:{medina:{name:['Médine','']},makkah:{name:['La Mecque','']},jeddah:{name:['Djeddah','']}},tripDateFromInput:s=>new Date(s+'T12:00:00Z'),bilingual:a=>a[0],el});
for(const file of ['weather.js','today-hub.js','offline.js'])vm.runInContext(fs.readFileSync(root+file,'utf8'),ctx);
vm.runInContext("const wp=createWeatherPanel({byId:el,bilingual,numeral:String});const bp=initBulletin({el,t:(f,a)=>f,node:(tag,v)=>{const e=document.createElement(tag);e.textContent=v;return e},link:()=>document.createElement('a'),stamp:x=>new Date(x).toISOString()});const op=createOfflinePackage({byId:el,bilingual,numeral:String});wp.start();op.start();",ctx);
 await flush();await flush();assert.equal(wc,1);assert.equal(bc,1);assert.ok(updates>=1);
 const first=JSON.parse(data.get('compagnon-omra-weather-v1')).time;
 now+=16*60000;await periodic(15*60000);await periodic(10*60000);await periodic(5*60000);assert.equal(wc,2);assert.equal(bc,2);assert.ok(JSON.parse(data.get('compagnon-omra-weather-v1')).time>first);console.log('PASS: periodic weather, bulletin and version check');
 doc.hidden=true;now+=16*60000;await periodic(15*60000);await periodic(10*60000);assert.equal(wc,2);assert.equal(bc,2);
 doc.hidden=false;await fire('document','visibilitychange');assert.equal(wc,3);assert.equal(bc,3);console.log('PASS: foreground resume refreshes stale data');
 navigator.onLine=false;await fire('window','offline');now+=16*60000;await periodic(15*60000);await periodic(10*60000);assert.equal(wc,3);assert.equal(bc,3);assert.ok(el('weather-status').textContent.includes('enregistrées'));
 navigator.onLine=true;await fire('window','online');assert.equal(wc,4);assert.equal(bc,4);assert.ok(el('weather-status').textContent.includes('Dernier chargement'));console.log('PASS: offline cached data and automatic reconnect');
 release='v64';now+=6*60000;await periodic(5*60000);await flush();assert.ok(el('app-update').textContent.includes('Installer'));console.log('PASS: automatic new version detection without forced reload');
});

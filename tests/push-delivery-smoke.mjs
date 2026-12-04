import {readFileSync} from 'node:fs';
import {randomBytes,randomUUID,createHash} from 'node:crypto';
const conf=readFileSync('family.js','utf8'),api=conf.match(/familyApi='([^']+)'/)[1],key=conf.match(/familyKey='([^']+)'/)[1];
const token=()=>randomBytes(32).toString('hex'),room=token(),members=[token(),token()],c=randomUUID();
const hash=x=>createHash('sha256').update(x).digest('hex');
const headers=i=>({apikey:key,'Content-Type':'application/json','x-omra-room':room,'x-omra-member':members[i]});
async function call(url,i,data,method='POST'){
 const r=await fetch(url,{method,headers:headers(i),body:data?JSON.stringify(data):undefined,signal:AbortSignal.timeout(18000)});
 if(!r.ok)throw Error('Service returned '+r.status+' '+(await r.text()).slice(0,80));
 const s=await r.text();return s?JSON.parse(s):null;
}
const alarm=(i,data)=>call(api.replace('/rest/v1/','/functions/v1/family-alarm'),i,data);
let socket;
try{
 for(const i of [0,1])await call(api+'omra_people',i,{name:'Automated push check '+i});
 const {key:k}=await alarm(1,{op:'config'});
 socket=new WebSocket('wss://push.services.mozilla.com/');
 const waits=new Map(),queue=new Map();
 function next(type){
   if(queue.has(type)){const msg=queue.get(type);queue.delete(type);return Promise.resolve(msg);}
   return new Promise((yes,no)=>{const timer=setTimeout(()=>{waits.delete(type);no(Error('Timeout at '+type));},16000);
     waits.set(type,msg=>{clearTimeout(timer);yes(msg);});});
 }
 socket.onmessage=e=>{const msg=JSON.parse(e.data);const t=msg.messageType;
   if(waits.has(t)){waits.get(t)(msg);waits.delete(t);}else queue.set(t,msg);};
 await new Promise((yes,no)=>{const t=setTimeout(()=>no(Error('WebSocket open timeout')),18000);
 socket.onopen=()=>{clearTimeout(t);yes();};socket.onerror=()=>{clearTimeout(t);no(Error('WebSocket connection'));};});
 const send=m=>socket.send(JSON.stringify(m));
 send({messageType:'hello',use_webpush:true,channelIDs:[]});
 if((await next('hello')).status!==200)throw Error('Push hello');
 send({messageType:'register',channelID:c,key:k});
 const reg=await next('register');if(reg.status!==200||!reg.pushEndpoint)throw Error('Push register '+reg.status);
 const first=await alarm(0,{op:'start',id:randomUUID()});
 if(first.enabled!==0)throw Error('Unexpected test subscriber');
 await alarm(1,{op:'register',endpoint:reg.pushEndpoint});
 const result=await alarm(0,{op:'start',id:first.id});
 if(result.accepted!==1||result.enabled!==1)throw Error('Push acceptance '+JSON.stringify({accepted:result.accepted,enabled:result.enabled}));
 const msg=await next('notification');if(msg.channelID!==c)throw Error('Wrong channel');
 send({messageType:'ack',updates:[{channelID:c,version:msg.version,code:100}]});
 await alarm(0,{op:'resolve',id:result.id});await alarm(1,{op:'disable'});
 send({messageType:'unregister',channelID:c,code:200});
 console.log('End-to-end: family alert received by the subscribed Mozilla test device');
}finally{
 if(socket?.readyState===1)socket.close();
 await Promise.allSettled(members.map((m,i)=>call(api+'omra_people?member=eq.'+hash(m),i,null,'DELETE')));
}

const app='https://berouayel.github.io/compagnon-omra/';
let published=false;
for(let n=0;n<10&&!published;n++){
  const res=await fetch(app+'?release=v28-'+Date.now(),{signal:AbortSignal.timeout(7000)});
  const page=await res.text();
  if(res.ok&&page.includes('id="alarm-send"')&&page.includes('./alarm.js?v=28')){
    const [alarm,sw]=await Promise.all(['alarm.js?v=28','sw.js?v=28'].map(async path=>(await fetch(app+path)).text()));
    published=alarm.includes('initFamilyAlarm')&&sw.includes("addEventListener('push'")&&sw.includes("const version = 'v28'");
  }
  if(!published)await new Promise(r=>setTimeout(r,4500));
}
if(!published)throw Error('Release not visible at the published URL');
console.log('Production verified: live alert button, family alert client and push service worker');

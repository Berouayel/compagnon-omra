import webpush from "npm:web-push@3.6.7";
import { collect } from "./collector.ts";
import { collectBulletinNotices } from "./bulletin-alerts.mjs";

const app="https://berouayel.github.io/compagnon-omra/";
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET, POST, OPTIONS",
  "Access-Control-Allow-Headers":"content-type","Cache-Control":"no-store"};
const reply=(body:unknown,status=200,cache="no-store")=>new Response(JSON.stringify(body),{status,headers:{
  ...cors,"Content-Type":"application/json","Cache-Control":cache
}});
const secret=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")||JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")||"{}").default;
const root=Deno.env.get("SUPABASE_URL");
const utf8=new TextEncoder();
const digest=async(text:string)=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",utf8.encode(text))),
  byte=>byte.toString(16).padStart(2,"0")).join("");
const b64=(b:Uint8Array)=>btoa(String.fromCharCode(...b)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");
const decoded=(s:string)=>Uint8Array.from(atob(s.replaceAll("-","+").replaceAll("_","/")),x=>x.charCodeAt(0));
const publicKey=(j:JsonWebKey)=>b64(new Uint8Array([4,...decoded(j.x!),...decoded(j.y!)]));
const token=/^[0-9a-f]{64}$/;
function validEndpoint(raw:unknown) {
  if(typeof raw!=="string"||raw.length>2048)return false;
  try {
    const url=new URL(raw),host=url.hostname;
    return url.protocol==="https:"&&!url.port&&!url.username&&!url.password&&!url.hash&&url.pathname.length>1&&
      (host==="fcm.googleapis.com"||host==="web.push.apple.com"||host.endsWith(".push.apple.com")||
       host==="updates.push.services.mozilla.com"||host.endsWith(".push.services.mozilla.com")||host.endsWith(".notify.windows.com"));
  } catch{return false;}
}
async function rpc(op:string,args:Record<string,unknown>={}){
  const res=await fetch(root+"/rest/v1/rpc/omra_haramain",{
    method:"POST",headers:{apikey:secret,...(secret?.startsWith("eyJ")?{Authorization:"Bearer "+secret}:{}),"Content-Type":"application/json"},
    body:JSON.stringify({op,args}),signal:AbortSignal.timeout(6000)});
  if(!res.ok){await res.body?.cancel();throw Error("database");}
  return res.json();
}
async function getKey(){
  let jwk=await rpc("key");
  if(!jwk){
    const pair=await crypto.subtle.generateKey({name:"ECDSA",namedCurve:"P-256"},true,["sign","verify"]);
    jwk=await rpc("key",{jwk:await crypto.subtle.exportKey("jwk",pair.privateKey)});
  }
  return jwk;
}
async function sendDeliveries(){
  let sent=0, attempted=0;
  let jwk;
  for(let batch=0;batch<3;batch++){
    const rows=await rpc("claim");
    if(!rows.length)break;
    jwk??=await getKey();
    await Promise.all(rows.map(async ({id,endpoint,p256dh,auth,notice,lang})=>{
      if(!validEndpoint(endpoint))return;
      attempted++;
      try{
        const details=webpush.generateRequestDetails({endpoint,keys:{p256dh,auth}},
          JSON.stringify({kind:"omra-official",id,title:(lang==="ar"&&notice.titleAr?notice.titleAr:notice.title).slice(0,255),expires:notice.expires,category:notice.category==="weather"?"weather":"haramain"}),
          {vapidDetails:{subject:app,publicKey:publicKey(jwk),privateKey:jwk.d},TTL:Math.max(0,Math.min(3600,Math.floor((Date.parse(notice.expires)-Date.now())/1000))),urgency:"high",topic:id});
        const response=await fetch(details.endpoint,{method:"POST",headers:details.headers,body:details.body,redirect:"error",signal:AbortSignal.timeout(4800)});
        if(response.ok){await rpc("delivered",{id,endpoint});sent++;}
        else if(response.status===404||response.status===410)await rpc("gone",{endpoint});
        await response.body?.cancel();
      }catch{/* Retry transient failures through the delivery queue. */}
    }));
  }
  return {sent,attempted};
}
Deno.serve(async(req)=>{
  if(req.method==="OPTIONS")return new Response(null,{status:204,headers:cors});
  try {
    if(req.method==="GET"){
      const {history,...publicFeed}=await rpc("read");
      return reply(publicFeed,200,"public, max-age=40");
    }
    if(req.method!=="POST")return reply({},405);
    if(Number(req.headers.get("content-length"))>5000)return reply({},413);
    const raw=await req.text();
    if(raw.length>5000)return reply({},413);
    let data;
    try{data=JSON.parse(raw);}catch{return reply({},400);}
    if(!data||typeof data!=="object")return reply({},400);

    if(data.op==="run"){
      const credential=req.headers.get("Authorization")?.replace(/^Bearer /,"")??"";
      if(!token.test(credential)||!await rpc("lease",{token:await digest(credential)}))return reply({},403);
      const [{data:feed,notices},weather]=await Promise.all([collect(await rpc("read")),collectBulletinNotices()]);
      await rpc("store",{data:feed,notices:[...notices,...weather.notices]});
      const delivery=await sendDeliveries();
      return reply({checked:feed.checked,sources:Object.fromEntries(Object.entries(feed.sources).map(([k,v])=>[k,v.ok])),
        news:feed.news.length,alerts:feed.alerts.length,weatherSource:weather.ok,weatherAlerts:weather.notices.length,...delivery});
    }
    if(data.op==="config")return reply({key:publicKey(await getKey())});
    if(!["subscribe","disable"].includes(data.op)||!validEndpoint(data.endpoint)||typeof data.owner!=="string"||!token.test(data.owner))return reply({},400);
    const owner=await digest(data.owner);
    if(data.op==="disable"){await rpc("disable",{endpoint:data.endpoint,owner});return reply({ready:false});}
    if(!["ar","fr"].includes(data.lang)||typeof data.p256dh!=="string"||typeof data.auth!=="string"||
       !/^[\w-]{87}$/.test(data.p256dh)||!/^B/.test(data.p256dh)||!(/^[\w-]{22}$/.test(data.auth)))return reply({},400);
    const ready=await rpc("subscribe",{endpoint:data.endpoint,owner,p256dh:data.p256dh,auth:data.auth,lang:data.lang});
    return ready?reply({ready}):reply({},409);
  }catch{return reply({error:"indisponible"},503);}
});

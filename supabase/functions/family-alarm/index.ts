// Location and family names stay out of push payloads and lock-screen notifications.
const cors = {'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'POST, OPTIONS',
  'Access-Control-Allow-Headers':'content-type, apikey, x-omra-room, x-omra-member','Cache-Control':'no-store'};
const respond = (data:unknown,status=200)=>new Response(JSON.stringify(data),{status,headers:{...cors,'Content-Type':'application/json'}});
const encode = (bytes:Uint8Array)=>btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
const utf8 = new TextEncoder();
const digest = async (s:string)=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',utf8.encode(s))),x=>x.toString(16).padStart(2,'0')).join('');
const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
function providerEndpoint(value:string){
  try{
    const u=new URL(value),host=u.hostname;
    return value.length<2048 && u.protocol==='https:' && !u.port && !u.username && !u.password && !u.hash && u.pathname.length>1 &&
      (host==='fcm.googleapis.com'||host==='web.push.apple.com'||host.endsWith('.push.apple.com')||
      host==='updates.push.services.mozilla.com'||host.endsWith('.push.services.mozilla.com')||host.endsWith('.notify.windows.com'));
  }catch{return false;}
}
Deno.serve(async(req:Request)=>{
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
  if(req.method!=='POST')return respond({},405);
  const room=req.headers.get('x-omra-room')||'',writer=req.headers.get('x-omra-member')||'';
  if(![room,writer].every(x=>/^[0-9a-f]{64}$/.test(x)))return respond({},403);
  let data;
  try{data=await req.json();if(!data||typeof data!=='object')return respond({},400);}catch{return respond({},400);}
  const [r,m]=await Promise.all([digest(room),digest(writer)]);
  const secret=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')||JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS')||'{}').default;
  async function rpc(op:string,args:Record<string,unknown>={}){
    const response=await fetch(Deno.env.get('SUPABASE_URL')+'/rest/v1/rpc/omra_alarm_operation',{
      method:'POST',headers:{apikey:secret,...(secret?.startsWith('eyJ')?{Authorization:'Bearer '+secret}:{}),'Content-Type':'application/json'},
      body:JSON.stringify({r,m,op,args})});
    if(!response.ok){const detail=await response.json().catch(()=>({}));
      throw new Error(detail.code==='42501'?'forbidden':detail.message==='cooldown'?'cooldown':detail.message==='inactive'?'inactive':'service');}
    return response.json();
  }
  async function key(){
    let jwk=await rpc('key');
    if(!jwk){
      const pair=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign','verify']);
      jwk=await rpc('key',{jwk:await crypto.subtle.exportKey('jwk',pair.privateKey)});
    }
    return jwk;
  }
  const publicKey=(j:JsonWebKey)=>{
    const decode=(s:string)=>Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0));
    return encode(new Uint8Array([4,...decode(j.x!),...decode(j.y!)]));
  };
  try{
    if(data.op==='config')return respond({key:publicKey(await key())});
    if(data.op==='register'){
      if(typeof data.endpoint!=='string'||!providerEndpoint(data.endpoint))return respond({},400);
      await rpc('register',{endpoint:data.endpoint});return respond({ready:true});
    }
    if(data.op==='disable'){await rpc('disable');return respond({ready:false});}
    if(!uuid.test(data.id))return respond({},400);
    if(data.op==='resolve'){await rpc('resolve',{id:data.id});return respond({closed:true});}
    if(data.op==='fix'){
      if(![data.lat,data.lon,data.accuracy].every(Number.isFinite)||Math.abs(data.lat)>90||Math.abs(data.lon)>180||
        data.accuracy<0||data.accuracy>1000000||!Number.isFinite(Date.parse(data.measured)))return respond({},400);
      await rpc('fix',{id:data.id,lat:data.lat,lon:data.lon,accuracy:data.accuracy,measured:data.measured});return respond({ok:true});
    }
    if(data.op!=='start')return respond({},400);
    const id=await rpc('start',{id:data.id}),endpoints:string[]=await rpc('claim',{id});
    const accepted:string[]=[],gone:string[]=[];
    if(endpoints.length){
      const jwk=await key(),pub=publicKey(jwk),signer=await crypto.subtle.importKey('jwk',jwk,{name:'ECDSA',namedCurve:'P-256'},false,['sign']);
      await Promise.all(endpoints.map(async endpoint=>{
        if(!providerEndpoint(endpoint))return;
        try{
          const token=encode(utf8.encode(JSON.stringify({typ:'JWT',alg:'ES256'})))+'.'+
            encode(utf8.encode(JSON.stringify({aud:new URL(endpoint).origin,exp:Math.floor(Date.now()/1000)+10800,sub:'https://berouayel.github.io/compagnon-omra/'})));
          const sig=encode(new Uint8Array(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},signer,utf8.encode(token))));
          const res=await fetch(endpoint,{method:'POST',redirect:'error',signal:AbortSignal.timeout(5500),
            headers:{Authorization:'vapid t='+token+'.'+sig+', k='+pub,TTL:'180',Urgency:'high'},body:new Uint8Array(0)});
          if(res.ok)accepted.push(endpoint);else if([404,410].includes(res.status))gone.push(endpoint);
          await res.body?.cancel();
        }catch{/* The sender can retry delivery to outstanding subscriptions. */}
      }));
    }
    return respond({id,...await rpc('outcome',{id,accepted,gone})});
  }catch(err){
    const code=err instanceof Error?err.message:'service';
    return respond({error:code},code==='forbidden'?403:code==='cooldown'?429:code==='inactive'?409:503);
  }
});

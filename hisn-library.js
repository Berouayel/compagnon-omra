// OpenDua v0.0.5, Hisn al-Muslim; CC BY 4.0. Audio Muhammad Jumah, v0.0.3.
// Audio is downloaded on verified Wi-Fi or explicit user request to an independent versioned cache.
const hisnAudioBase='https://audio.opendua.org/hisn/v0.0.3/';
const hisnCacheName='rafik-hisn-audio-v0.0.3';
const hisnTags={
  'hajj-and-umrah':['Omra et Hajj','العمرة والحج'],
  travel:['Voyage et déplacements','السفر والتنقل'],
  'prayer-and-the-masjid':['Prière et mosquée','الصلاة والمسجد'],
  'morning-and-evening':['Matin et soir','الصباح والمساء'],
  'dhikr-and-praise':['Dhikr et louanges','الذكر والثناء'],
  'protection-and-refuge':['Protection','الحفظ والاستعاذة'],
  'forgiveness-and-repentance':['Pardon et repentir','الاستغفار والتوبة'],
  'distress-and-anxiety':['Difficultés et apaisement','الهم والكرب'],
  'illness-and-healing':['Santé et guérison','المرض والشفاء'],
  'home-and-family':['Famille et maison','الأسرة والمنزل'],
  'sleep-and-waking':['Sommeil et réveil','النوم والاستيقاظ'],
  'wudu-and-purification':['Ablutions et purification','الوضوء والطهارة'],
  'food-and-drink':['Repas et boissons','الطعام والشراب'],
  'provision-and-debt':['Subsistance et dettes','الرزق والدين'],
  'knowledge-and-guidance':['Savoir et guidance','العلم والهداية'],
  'gatherings-and-greetings':['Relations et salutations','المجالس والسلام'],
  'weather-and-nature':['Météo et nature','الطقس والطبيعة'],
  fasting:['Jeûne','الصيام'],
  'death-and-the-deceased':['Défunts et cimetières','الموتى والمقابر']
};
function hisnWalk(steps,fn){for(const s of steps){fn(s);if(s[0]==='p')hisnWalk(s[2],fn);}}
function hisnTrackNames(entry){
  const names=new Set();
  for(const [,steps] of entry[5])hisnWalk(steps,s=>{if(s[0]==='r')for(const n of s[2])if(/^OD-\d{3}(?:-\d+)?\.mp3$/.test(n))names.add(n);});
  return [...names];
}
const hisnAllTracks=[...new Set(hisnEntries.flatMap(hisnTrackNames))];
async function hisnIntegrity(name,bytes){
  const expected=hisnAudioManifest[name];
  if(!expected||bytes.byteLength!==expected[0])return false;
  const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
  return digest===expected[1];
}
// No network calls in this diagnostic. It checks bytes and then uses the device MP3 decoder.
async function hisnVerifyCache(cache,decoder,{names=hisnAllTracks,progress=()=>{},cancel=()=>false}={}){
  const result={total:names.length,checked:0,valid:0,decoded:0,missing:[],corrupt:[],decodeFailed:[],cancelled:false};
  for(const name of names){
    if(cancel()){result.cancelled=true;break;}
    try{
      const response=await cache.match(hisnAudioBase+name);
      if(!response)result.missing.push(name);
      else{
        const bytes=await response.arrayBuffer();
        if(!await hisnIntegrity(name,bytes))result.corrupt.push(name);
        else{
          result.valid++;
          if(decoder){
            try{const audio=await decoder.decodeAudioData(bytes);if(!audio||!Number.isFinite(audio.duration)||audio.duration<=0)throw Error('audio');result.decoded++;}
            catch{result.decodeFailed.push(name);}
          }
        }
      }
    }catch{result.corrupt.push(name);}
    result.checked++;progress(result);
  }
  return result;
}
function hisnNormalize(value){return String(value).normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g,'').replace(/[أإآٱ]/g,'ا').toLowerCase().trim();}
const hisnSearch=hisnEntries.map(e=>({entry:e,tracks:hisnTrackNames(e),index:hisnNormalize([e[0],hisnTitles[e[1]-1],...e[4].map(t=>hisnTags[t]||t),e[5]].flat(Infinity).join(' '))}));
function hisnFiltered(query='',tag='all',favorites=new Set()){
  const words=hisnNormalize(query).split(/\s+/).filter(Boolean);
  const result=hisnSearch.filter(r=>(tag==='all'||tag==='favorites'&&favorites.has(r.entry[0])||tag==='audio'&&r.tracks.length||r.entry[4].includes(tag))&&words.every(w=>r.index.includes(w)));
  if(tag==='all'&&!words.length)result.sort((a,b)=>priority(a.entry)-priority(b.entry)||a.entry[0]-b.entry[0]);
  return result;
  function priority(e){return e[4].includes('hajj-and-umrah')?0:e[4].includes('travel')?1:e[4].includes('morning-and-evening')?2:3;}
}
function hisnNetwork(nav=navigator){
  const c=nav.connection||nav.mozConnection||nav.webkitConnection;
  if(nav.onLine===false)return 'offline';
  if(c?.saveData===true)return 'saving';
  if(c?.type==='wifi')return 'wifi';
  if(c?.type==='cellular'||c?.type==='wimax'||c?.type==='bluetooth')return 'mobile';
  // effectiveType describes bandwidth, not the transport. Never infer Wi-Fi from 4g.
  return 'unknown';
}
function initHisnLibrary({el,t}){
  let page=0,tag='all',query='',busy=false,cancelled=false,downloaded=0,failed=0,message='',active=null,verifying=false,stopVerify=false,diagnostic=null;
  let autoEnabled=true,runMode='',networkPaused=false,ready=false;
  const inFlight=new Set();
  try{autoEnabled=localStorage.getItem('rafik-hisn-auto-wifi')!=='off';}catch{}
  function setAuto(enabled){autoEnabled=enabled;try{localStorage.setItem('rafik-hisn-auto-wifi',enabled?'on':'off');}catch{}}
  function stopDownload(network=false){
    cancelled=true;networkPaused=network;
    for(const controller of inFlight)controller.abort();
  }
  const blobs=new Set();
  let favorites=new Set();
  try{favorites=new Set(JSON.parse(localStorage.getItem('rafik-hisn-favorites')||'[]'));}catch{}
  const node=(name,text)=>{const n=document.createElement(name);if(text!==undefined)n.textContent=text;return n;};
  const btn=(text,fn)=>{const b=node('button',text);b.type='button';b.className='btn';b.addEventListener('click',fn);return b;};
  const para=(text,cls,lang)=>{const p=node('p',text);if(cls)p.className=cls;if(lang){p.lang=lang;p.dir=lang==='ar'?'rtl':'ltr';}return p;};
  const url=name=>hisnAudioBase+name;
  const hasCache=()=>typeof caches!=='undefined';
  function report(){
    el('hisn-download-status').textContent=hasCache()?downloaded+' / '+hisnAllTracks.length+' · '+(busy?t(['Téléchargement en cours. Gardez cet écran ouvert.','جارٍ التنزيل. أبقِ هذه الشاشة مفتوحة.']):downloaded===hisnAllTracks.length?t(['Toutes les pistes sont disponibles hors connexion.','جميع التسجيلات متوفرة دون إنترنت.']):message?t(message):t(['Téléchargez les audios en Wi-Fi avant le départ (environ 60 Mo).','نزّل التسجيلات عبر الواي فاي قبل السفر (نحو 60 ميغابايت).']))+(failed?' · '+failed+' '+t(['échecs à réessayer','ملفات تحتاج إعادة المحاولة']):''):t(['Stockage audio indisponible dans ce navigateur.','تخزين الصوت غير متاح في هذا المتصفح.']);
    const state=hisnNetwork();
    const help=state==='wifi'?['Wi-Fi détecté : téléchargement automatique des fichiers manquants.','تم اكتشاف الواي فاي: تنزيل الملفات الناقصة تلقائياً.']:state==='unknown'?['Ce navigateur ne permet pas de reconnaître le Wi-Fi. Connectez-vous au Wi-Fi puis lancez le téléchargement une fois.','لا يستطيع هذا المتصفح التعرف على الواي فاي. اتصل بالواي فاي ثم ابدأ التنزيل مرة واحدة.']:['En attente du Wi-Fi, sans économiseur de données.','في انتظار الواي فاي دون وضع توفير البيانات.'];
    el('hisn-auto-wifi').textContent=t(autoEnabled?['Auto Wi-Fi : activé','التنزيل التلقائي عبر الواي فاي: مفعّل']:['Auto Wi-Fi : en pause','التنزيل التلقائي عبر الواي فاي: متوقف']);
    el('hisn-auto-wifi').setAttribute('aria-pressed',String(autoEnabled));
    el('hisn-auto-help').textContent=t(help);
    el('hisn-home-status').textContent=downloaded+' / '+hisnAllTracks.length+' · '+t(downloaded===hisnAllTracks.length?['Audios hors connexion prêts','التسجيلات جاهزة دون إنترنت']:busy?['Audios : téléchargement en cours','التسجيلات: جارٍ التنزيل']:['Audios : voir le téléchargement','التسجيلات: عرض التنزيل']);
    el('hisn-download-all').disabled=busy||verifying||downloaded===hisnAllTracks.length||!hasCache();
    el('hisn-cancel-download').hidden=!busy;
    el('hisn-verify-audio').disabled=busy||verifying||!hasCache();
    el('hisn-stop-verify').hidden=!verifying;
    if(diagnostic){
      const d=diagnostic;
      const detail=d.checked+' / '+d.total+' · '+d.valid+' '+t(['fichiers intègres','ملف سليم'])+' · '+d.decoded+' '+t(['décodés','تم فك ترميزها']);
      const end=verifying?t(['Vérification locale en cours…','جارٍ التحقق المحلي…']):d.cancelled?t(['Vérification interrompue.','تم إيقاف التحقق.']):d.valid===d.total&&d.decoded===d.total?t(['Test hors connexion réussi : toutes les pistes sont lisibles sur cet appareil.','نجح الاختبار دون إنترنت: جميع التسجيلات قابلة للتشغيل على هذا الجهاز.']):t(['Test incomplet : vérifiez les fichiers manquants ou relancez le téléchargement.','اختبار غير مكتمل: تحقق من الملفات الناقصة أو أعد التنزيل.']);
      el('hisn-verify-status').textContent=end+' '+detail+' · '+d.missing.length+' '+t(['manquants','مفقود'])+' · '+d.corrupt.length+' '+t(['altérés','تالف'])+' · '+d.decodeFailed.length+' '+t(['erreurs de décodage','خطأ في فك الترميز'])+(d.decoderUnavailable?' · '+t(['Décodeur Web Audio indisponible.','فك الترميز الصوتي غير متاح.']):'');
    }
  }
  async function count(){
    if(!hasCache())return;
    try{const c=await caches.open(hisnCacheName),saved=new Set((await c.keys()).map(r=>r.url));downloaded=hisnAllTracks.filter(n=>saved.has(url(n))).length;}catch{}
    report();
  }
  function maybeAuto(){
    if(ready&&autoEnabled&&!busy&&!verifying&&hasCache()&&!document.hidden&&downloaded<hisnAllTracks.length&&hisnNetwork()==='wifi')void download('auto');
  }
  function networkChanged(){
    if(busy&&hisnNetwork()!=='wifi')stopDownload(true);
    report();maybeAuto();
  }
  async function download(mode){
    if(busy||verifying||!hasCache()||hisnNetwork()==='offline')return;
    if(mode==='auto'&&(!autoEnabled||hisnNetwork()!=='wifi'))return;
    if(mode==='manual'&&hisnNetwork()!=='wifi'&&!window.confirm(t(['Wi-Fi non confirmé. Vérifiez que vous êtes connecté au Wi-Fi avant de télécharger environ 60 Mo. Continuer ?','لم يتم تأكيد الواي فاي. تأكد من الاتصال بالواي فاي قبل تنزيل نحو 60 ميغابايت. هل تريد المتابعة؟'])))return;
    busy=true;runMode=mode;cancelled=false;networkPaused=false;failed=0;message='';report();
    try{
      const c=await caches.open(hisnCacheName);
      const saved=new Set((await c.keys()).map(r=>r.url));
      const pending=hisnAllTracks.filter(n=>!saved.has(url(n)));downloaded=hisnAllTracks.length-pending.length;
      let index=0;
      await Promise.all(Array.from({length:4},async()=>{
        while(!cancelled&&index<pending.length){
          if(hisnNetwork()==='offline'||(runMode==='auto'&&hisnNetwork()!=='wifi')){stopDownload(true);break;}
          const n=pending[index++],controller=new AbortController();
          inFlight.add(controller);
          const timer=setTimeout(()=>controller.abort(),25000);
          try{
            const response=await fetch(url(n),{mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal});
            if(!response.ok||!response.headers.get('content-type')?.includes('audio/'))throw Error('audio');
            if(!await hisnIntegrity(n,await response.clone().arrayBuffer()))throw Error('integrity');
            if(cancelled)break;
            await c.put(url(n),response);downloaded++;
          }catch{if(!cancelled)failed++;}
          finally{clearTimeout(timer);inFlight.delete(controller);}
          report();
        }
      }));
      if(cancelled)message=networkPaused?['Réseau changé : reprise au prochain Wi-Fi reconnu.','تغيرت الشبكة: سيستأنف التنزيل عند اكتشاف الواي فاي.']:['Pause. Réactivez Auto Wi-Fi ou relancez manuellement.','متوقف مؤقتاً. أعد تفعيل التنزيل التلقائي أو ابدأ يدوياً.'];
      else if(failed)message=['Téléchargement partiel : relancez pour les pistes restantes.','تنزيل جزئي: أعد المحاولة للملفات المتبقية.'];
    }catch{message=['Stockage indisponible ou saturé.','التخزين غير متاح أو ممتلئ.'];}
    finally{const resume=networkPaused;await count();busy=false;runMode='';report();if(resume)maybeAuto();}
  }
  async function verify(){
    if(busy||verifying||!hasCache())return;
    verifying=true;stopVerify=false;diagnostic={total:hisnAllTracks.length,checked:0,valid:0,decoded:0,missing:[],corrupt:[],decodeFailed:[]};report();
    let decoder;
    try{
      const AudioContext=window.AudioContext||window.webkitAudioContext;
      if(AudioContext)try{decoder=new AudioContext();}catch{}
      const c=await caches.open(hisnCacheName);
      diagnostic=await hisnVerifyCache(c,decoder,{progress:r=>{diagnostic=r;report();},cancel:()=>stopVerify});
      diagnostic.decoderUnavailable=!decoder;
      // Invalid cache copies can be fetched again; never remove valid files with a decoder issue.
      for(const name of diagnostic.corrupt)await c.delete(url(name));
    }catch{diagnostic.cancelled=true;}
    finally{if(decoder)try{await decoder.close();}catch{}verifying=false;await count();report();}
  }
  function audio(name){
    const box=node('div');box.className='dua-audio';
    const player=node('audio');player.controls=true;player.preload='none';player.crossOrigin='anonymous';
    const status=para('','');status.setAttribute('role','status');
    player.setAttribute('aria-label',t(['Récitation arabe','التلاوة العربية']));
    let blob=null,loaded=false;
    const play=btn(t(['Écouter la récitation','استمع للتلاوة']),async()=>{
      if(!loaded){
        try{
          const cached=hasCache()?await (await caches.open(hisnCacheName)).match(url(name)):null;
          if(cached){blob=URL.createObjectURL(await cached.blob());blobs.add(blob);player.src=blob;}
          else player.src=url(name);
          loaded=true;
        }catch{player.src=url(name);loaded=true;}
      }
      try{await player.play();}catch{status.textContent=t(['Audio indisponible : rechargez avec Internet ou téléchargez les pistes.','التسجيل غير متاح: اتصل بالإنترنت أو نزّل الملفات.']);}
    });
    player.addEventListener('play',()=>{if(playingDua&&playingDua!==player)playingDua.pause();playingDua=player;active={player,blob};status.textContent='';});
    player.addEventListener('error',()=>{status.textContent=t(['Piste indisponible. Vérifiez votre connexion ou le téléchargement.','التسجيل غير متاح. تحقق من الاتصال أو التنزيل.']);});
    const slow=btn(t(['Vitesse lente','سرعة بطيئة']),()=>{player.playbackRate=player.playbackRate===0.75?1:0.75;slow.setAttribute('aria-pressed',String(player.playbackRate===0.75));});
    const repeat=btn(t(['Répéter','تكرار']),()=>{player.loop=!player.loop;repeat.setAttribute('aria-pressed',String(player.loop));});
    slow.setAttribute('aria-pressed','false');repeat.setAttribute('aria-pressed','false');
    const controls=node('div');controls.className='row';controls.append(play,slow,repeat);
    box.append(controls,player,status);return box;
  }
  function renderSteps(parent,steps){
    for(const s of steps){
      if(s[0]==='r'){
        for(const [ar,phon,en,fr,times] of s[1]){
          if(ar)parent.append(para(ar,'arabic','ar'));
          if(phon)parent.append(para(phon,'pronunciation'));
          if(fr)parent.append(para(fr,'meaning','fr'));
          else if(en)parent.append(para(t(['Sens (source anglaise) : ','المعنى بالإنجليزية: '])+en,'meaning','en'));
          if(times)parent.append(para(t(['Répétitions indiquées : ','عدد التكرار: '])+times,'recitation-type'));
        }
        for(const name of s[2])if(/^OD-\d{3}(?:-\d+)?\.mp3$/.test(name))parent.append(audio(name));
        if(!s[2].length)parent.append(para(t(['Audio non disponible pour cette variante.','لا يتوفر تسجيل لهذه الصيغة.']),'source'));
      }else if(s[0]==='p'){
        parent.append(para(t(['Répéter ce passage ','كرر هذا المقطع '])+s[1]+t([' fois.',' مرات.']),'recitation-type'));renderSteps(parent,s[2]);
      }else{
        if(s[1])parent.append(para(s[1],'arabic','ar'));
        if(s[2])parent.append(para(t(['Contexte : ','السياق بالفرنسية: '])+s[2],'meaning','fr'));
      }
    }
  }
  function card(row){
    const [id,chapter,slug,type,tags,variants]=row.entry;
    const details=node('details');details.className='dua hisn-card';
    const title=node('summary',t(hisnTitles[chapter-1])+' · '+id+(row.tracks.length?' 🔊':''));
    details.append(title);
    const body=node('div');
    let ready=false;
    details.addEventListener('toggle',()=>{
      if(!details.open||ready)return;ready=true;
      const fav=btn(favorites.has(id)?t(['Retirer des favoris','إزالة من المفضلة']):t(['Ajouter aux favoris','أضف إلى المفضلة']),()=>{
        if(favorites.has(id))favorites.delete(id);else favorites.add(id);
        try{localStorage.setItem('rafik-hisn-favorites',JSON.stringify([...favorites]));}catch{}
        fav.textContent=favorites.has(id)?t(['Retirer des favoris','إزالة من المفضلة']):t(['Ajouter aux favoris','أضف إلى المفضلة']);
      });
      body.append(fav,para(t(['Hisn al-Muslim · entrée ','حصن المسلم · رقم '])+id,'source'));
      if(type!=='invocation')body.append(para(t(['Récit ou consigne de la collection, pas une invocation à réciter.','رواية أو إرشاد من الكتاب، وليس دعاء للتلاوة.']),'recitation-type'));
      for(let i=0;i<variants.length;i++){
        const [label,steps]=variants[i];
        if(variants.length>1)body.append(node('h4',t(['Variante ','الصيغة '])+(i+1)+(label?' · '+label:'')));
        renderSteps(body,steps);
      }
      details.append(body);
    });
    return details;
  }
  function render(){
    if(active){active.player.pause();active=null;}
    for(const blob of blobs)URL.revokeObjectURL(blob);blobs.clear();
    el('hisn-title').textContent=t(['Bibliothèque de douas · Hisn al-Muslim','مكتبة الأدعية · حصن المسلم']);
    el('hisn-intro').textContent=t(['267 fiches, dont 230 invocations avec audio · 249 pistes en arabe. Tous les textes et contextes sont traduits en français. Les textes et audios arabes sont conservés.','267 بطاقة، منها 230 دعاء مسجلا · 249 مقطعا بالعربية. جميع النصوص والسياقات مترجمة إلى الفرنسية.']);
    el('hisn-query').placeholder=t(['Rechercher : voyage, pardon, دعاء…','ابحث: سفر، مغفرة، دعاء…']);
    el('hisn-query-label').textContent=t(['Rechercher une invocation','البحث عن دعاء']);
    el('hisn-filter-label').textContent=t(['Thème','الموضوع']);
    const options=[['all',['Tous les thèmes','جميع المواضيع']],['audio',['Avec audio','مع الصوت']],['favorites',['Mes favoris','المفضلة']],...Object.entries(hisnTags)];
    el('hisn-filter').replaceChildren(...options.map(([k,v])=>{const o=node('option',t(v));o.value=k;return o;}));el('hisn-filter').value=tag;
    el('hisn-download-all').textContent=t(['Télécharger tous les audios (Wi-Fi)','تنزيل جميع التسجيلات (واي فاي)']);
    el('hisn-cancel-download').textContent=t(['Mettre en pause','إيقاف مؤقت']);
    el('hisn-verify-audio').textContent=t(['Vérifier les 249 audios sur cet appareil','تحقق من 249 تسجيلاً على هذا الجهاز']);
    el('hisn-stop-verify').textContent=t(['Arrêter le test','إيقاف الاختبار']);
    el('hisn-verify-help').textContent=t(['Le test lit exclusivement les fichiers téléchargés, vérifie leur empreinte et les décode sans connexion. Vous pouvez couper le Wi-Fi et les données mobiles avant de le lancer.','يختبر الملفات المحفوظة فقط ويتحقق من سلامتها ويفك ترميزها دون اتصال. يمكنك إيقاف الواي فاي والبيانات قبل البدء.']);
    el('hisn-credit').textContent=t(['Source : Hisn al-Muslim, OpenDua v0.0.5 (Ihsan Labs / Human Development Fund). Récitations Muhammad Jumah, CC BY 4.0. Sens français : adaptation Rafik Omra, non relue par un spécialiste.','المصدر: حصن المسلم، OpenDua v0.0.5 (Ihsan Labs / Human Development Fund). التلاوة: محمد جمعة، CC BY 4.0.']);
    const rows=hisnFiltered(query,tag,favorites),size=15,total=Math.max(1,Math.ceil(rows.length/size));page=Math.min(page,total-1);
    el('hisn-count').textContent=rows.length+' '+t(['résultats','نتيجة'])+' · '+(page+1)+'/'+total;
    el('hisn-list').replaceChildren(...rows.slice(page*size,(page+1)*size).map(card));
    el('hisn-prev').textContent=t(['Précédent','السابق']);el('hisn-next').textContent=t(['Suivant','التالي']);el('hisn-prev').disabled=page===0;el('hisn-next').disabled=page>=total-1;
    report();
  }
  el('hisn-query').addEventListener('input',()=>{query=el('hisn-query').value;page=0;render();});
  el('hisn-filter').addEventListener('change',()=>{tag=el('hisn-filter').value;page=0;render();});
  el('hisn-prev').addEventListener('click',()=>{page--;render();});
  el('hisn-next').addEventListener('click',()=>{page++;render();});
  el('hisn-download-all').addEventListener('click',()=>download('manual'));
  el('hisn-cancel-download').addEventListener('click',()=>{setAuto(false);stopDownload();report();});
  el('hisn-auto-wifi').addEventListener('click',()=>{setAuto(!autoEnabled);if(!autoEnabled&&busy&&runMode==='auto')stopDownload();report();maybeAuto();});
  const connection=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
  connection?.addEventListener?.('change',networkChanged);
  window.addEventListener('online',networkChanged);
  window.addEventListener('offline',networkChanged);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!busy&&!verifying){void count().then(maybeAuto);}});
  window.addEventListener('pageshow',()=>{if(!busy&&!verifying)void count().then(maybeAuto);});
  el('hisn-verify-audio').addEventListener('click',verify);
  el('hisn-stop-verify').addEventListener('click',()=>{stopVerify=true;});
  count().then(()=>{ready=true;report();maybeAuto();});
  return {render};
}

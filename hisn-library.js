// OpenDua v0.0.5, Hisn al-Muslim; CC BY 4.0. Audio Muhammad Jumah, v0.0.3.
// Audio is downloaded only on request to an independent versioned cache.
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
function hisnNormalize(value){return String(value).normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g,'').replace(/[أإآٱ]/g,'ا').toLowerCase().trim();}
const hisnSearch=hisnEntries.map(e=>({entry:e,tracks:hisnTrackNames(e),index:hisnNormalize([e[0],hisnTitles[e[1]-1],...e[4].map(t=>hisnTags[t]||t),e[5]].flat(Infinity).join(' '))}));
function hisnFiltered(query='',tag='all',favorites=new Set()){
  const words=hisnNormalize(query).split(/\s+/).filter(Boolean);
  const result=hisnSearch.filter(r=>(tag==='all'||tag==='favorites'&&favorites.has(r.entry[0])||tag==='audio'&&r.tracks.length||r.entry[4].includes(tag))&&words.every(w=>r.index.includes(w)));
  if(tag==='all'&&!words.length)result.sort((a,b)=>priority(a.entry)-priority(b.entry)||a.entry[0]-b.entry[0]);
  return result;
  function priority(e){return e[4].includes('hajj-and-umrah')?0:e[4].includes('travel')?1:e[4].includes('morning-and-evening')?2:3;}
}
function initHisnLibrary({el,t}){
  let page=0,tag='all',query='',busy=false,cancelled=false,downloaded=0,failed=0,message='',active=null;
  const blobs=new Set();
  let favorites=new Set();
  try{favorites=new Set(JSON.parse(localStorage.getItem('rafik-hisn-favorites')||'[]'));}catch{}
  const node=(name,text)=>{const n=document.createElement(name);if(text!==undefined)n.textContent=text;return n;};
  const btn=(text,fn)=>{const b=node('button',text);b.type='button';b.className='btn';b.addEventListener('click',fn);return b;};
  const para=(text,cls,lang)=>{const p=node('p',text);if(cls)p.className=cls;if(lang){p.lang=lang;p.dir=lang==='ar'?'rtl':'ltr';}return p;};
  const url=name=>hisnAudioBase+name;
  const hasCache=()=>typeof caches!=='undefined';
  function report(){
    el('hisn-download-status').textContent=hasCache()?downloaded+' / '+hisnAllTracks.length+' · '+(busy?t(['Téléchargement en cours. Gardez cet écran ouvert.','جارٍ التنزيل. أبقِ هذه الشاشة مفتوحة.']):message?t(message):downloaded===hisnAllTracks.length?t(['Toutes les pistes sont disponibles hors connexion.','جميع التسجيلات متوفرة دون إنترنت.']):t(['Téléchargez les audios en Wi-Fi avant le départ (environ 60 Mo).','نزّل التسجيلات عبر الواي فاي قبل السفر (نحو 60 ميغابايت).']))+(failed?' · '+failed+' '+t(['échecs à réessayer','ملفات تحتاج إعادة المحاولة']):''):t(['Stockage audio indisponible dans ce navigateur.','تخزين الصوت غير متاح في هذا المتصفح.']);
    el('hisn-download-all').disabled=busy||downloaded===hisnAllTracks.length||!hasCache();
    el('hisn-cancel-download').hidden=!busy;
  }
  async function count(){
    if(!hasCache())return;
    try{const c=await caches.open(hisnCacheName),saved=new Set((await c.keys()).map(r=>r.url));downloaded=hisnAllTracks.filter(n=>saved.has(url(n))).length;}catch{}
    report();
  }
  async function download(){
    if(busy||!hasCache())return;
    busy=true;cancelled=false;failed=0;message='';report();
    try{
      const c=await caches.open(hisnCacheName);
      const saved=new Set((await c.keys()).map(r=>r.url));
      const pending=hisnAllTracks.filter(n=>!saved.has(url(n)));downloaded=hisnAllTracks.length-pending.length;
      let index=0;
      await Promise.all(Array.from({length:4},async()=>{
        while(!cancelled&&index<pending.length){
          const n=pending[index++];
          try{
            const response=await fetch(url(n),{mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(25000)});
            if(!response.ok||!response.headers.get('content-type')?.includes('audio/'))throw Error('audio');
            await c.put(url(n),response);downloaded++;
          }catch{failed++;}
          report();
        }
      }));
      if(cancelled)message=['Pause. Reprenez quand vous voulez.','متوقف مؤقتا. يمكنك المتابعة لاحقا.'];
      else if(failed)message=['Téléchargement partiel : relancez pour les pistes restantes.','تنزيل جزئي: أعد المحاولة للملفات المتبقية.'];
    }catch{message=['Stockage indisponible ou saturé.','التخزين غير متاح أو ممتلئ.'];}
    finally{busy=false;await count();report();}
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
        if(s[2])parent.append(para(t(['Contexte (source anglaise) : ','السياق بالإنجليزية: '])+s[2],'meaning','en'));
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
    el('hisn-intro').textContent=t(['267 fiches, dont 230 invocations avec audio · 249 pistes en arabe. Le sens en français est disponible pour une sélection ; les autres traductions sont en anglais. Les textes et les audios existants sont conservés.','267 بطاقة، منها 230 دعاء مسجلا · 249 مقطعا بالعربية. المعنى بالفرنسية لمجموعة مختارة، وبالإنجليزية لباقي النصوص.']);
    el('hisn-query').placeholder=t(['Rechercher : voyage, pardon, دعاء…','ابحث: سفر، مغفرة، دعاء…']);
    el('hisn-query-label').textContent=t(['Rechercher une invocation','البحث عن دعاء']);
    el('hisn-filter-label').textContent=t(['Thème','الموضوع']);
    const options=[['all',['Tous les thèmes','جميع المواضيع']],['audio',['Avec audio','مع الصوت']],['favorites',['Mes favoris','المفضلة']],...Object.entries(hisnTags)];
    el('hisn-filter').replaceChildren(...options.map(([k,v])=>{const o=node('option',t(v));o.value=k;return o;}));el('hisn-filter').value=tag;
    el('hisn-download-all').textContent=t(['Télécharger tous les audios (Wi-Fi)','تنزيل جميع التسجيلات (واي فاي)']);
    el('hisn-cancel-download').textContent=t(['Mettre en pause','إيقاف مؤقت']);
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
  el('hisn-download-all').addEventListener('click',download);
  el('hisn-cancel-download').addEventListener('click',()=>{cancelled=true;});
  count();
  return {render};
}

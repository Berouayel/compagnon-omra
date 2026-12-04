const duaAudio={
  talbiya:[['talbiya',['Talbiya complète','التلبية كاملة']]],
  entrance:[['mosquee',['Invocation d’entrée avec préambule','دعاء دخول المسجد مع الاستعاذة والتسمية']]],
  dhikr:[
    ['safa-approche',['En approchant de Safa','عند الاقتراب من الصفا']],
    ['safa-qibla',['Face à la qibla','عند استقبال القبلة']],
    ['safa-marwa',['Dhikr de Safa et Marwa','ذكر الصفا والمروة']]
  ]
};
let playingDua;

function createDuaAudio(id,bilingual){
  const create=(tag,pair)=>{
    const element=document.createElement(tag);
    if(pair)element.textContent=bilingual(pair);
    return element;
  };
  const box=create('div');
  box.className='dua-audio';
  const tracks=duaAudio[id];
  const player=create('audio');
  player.controls=true;
  player.preload='none';
  const status=create('p');
  status.setAttribute('role','status');

  function setTrack(track){
    player.src='./audio/'+track[0]+'.mp3';
    player.setAttribute('aria-label',bilingual(track[1]));
    status.textContent='';
  }
  if(tracks.length>1){
    const label=create('label',['Passage à écouter ','المقطع للاستماع ']);
    const choice=create('select');
    for(const [name,title] of tracks){
      const option=create('option',title);
      option.value=name;
      choice.append(option);
    }
    choice.value=tracks[0][0];
    choice.addEventListener('change',()=>setTrack(tracks.find(([name])=>name===choice.value)));
    label.append(' ',choice);
    box.append(label);
  }else{
    box.append(create('strong',tracks[0][1]));
  }
  setTrack(tracks[0]);

  const controls=create('div');
  controls.className='row';
  const speed=create('button',['Vitesse lente','سرعة بطيئة']);
  speed.type='button';
  speed.className='btn';
  speed.setAttribute('aria-pressed','false');
  speed.addEventListener('click',()=>{
    const slow=player.playbackRate===1;
    player.playbackRate=slow ? 0.75 : 1;
    speed.setAttribute('aria-pressed',String(slow));
  });
  const repeat=create('button',['Répéter le passage','تكرار المقطع']);
  repeat.type='button';
  repeat.className='btn';
  repeat.setAttribute('aria-pressed','false');
  repeat.addEventListener('click',()=>{
    player.loop=!player.loop;
    repeat.setAttribute('aria-pressed',String(player.loop));
  });
  player.addEventListener('play',()=>{
    if(playingDua&&playingDua!==player)playingDua.pause();
    playingDua=player;
    status.textContent='';
  });
  player.addEventListener('error',()=>{
    status.textContent=bilingual([
      'Piste indisponible. Rechargez le guide avec Internet pour la préparer hors connexion.',
      'المقطع غير متاح. أعد تحميل الدليل مع الإنترنت لحفظه.'
    ]);
  });
  const credit=create('a',['Récitation par Muhammad Jumah pour OpenDua · CC BY 4.0',
    'تلاوة محمد جمعة لمشروع OpenDua · CC BY 4.0']);
  credit.className='source';
  credit.href='https://opendua.hdfund.org/licence/audio/';
  credit.target='_blank';
  credit.rel='noopener noreferrer';
  controls.append(speed,repeat);
  box.append(player,controls,status,credit);
  return box;
}

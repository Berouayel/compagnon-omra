const fairmontSource = 'https://www.fairmont.com/en/hotels/makkah/makkah-clock-royal-tower/location-contact.html';
const shrineMap = ['https://alharamain.gov.sa/public/?page=interactive_maps_en',
  'https://alharamain.gov.sa/public/?page=interactive_maps_ar'];
const hiraPathSource = 'https://hiradistrict.com/en/experience/path-to-the-cave-of-hira/';
const thawrSource = 'https://www.discovermakkah.sa/en/places-worth-visiting/stories-from-the-heart-of-mecca/mount-and-cave-thawr';
const airportJeddahSource = 'https://www.kaia.sa/en/FAQ';
const hiraHoursSource = 'https://hiradistrict.com/en/#opening-hours';

visitAccess.millenniumTaiba = accessEntry('no','check',
  'Pour l’enregistrement, ayez la confirmation de l’hôtel à portée de main. Demandez à la réception où déposer les bagages et stationner.',
  'جهّزوا تأكيد الحجز عند تسجيل الوصول. اسألوا الاستقبال عن نقطة إنزال الأمتعة ومكان الوقوف.');
visitAccess.millenniumTaiba.checked=['7 décembre 2026','7 ديسمبر 2026'];
tripadvisorByPlace.millenniumTaiba=['https://www.tripadvisor.com/Hotel_Review-g298551-d1160365-Reviews-Grand_Millennium_Al_Haram_Hotel-Medina_Al_Madinah_Province.html'];

visitAccess.jeddahAirport = accessEntry('no','check',
  'Vérifiez le terminal de votre vol et les consignes de restitution de la voiture. Le repère sur la carte situe l’aéroport.',
  'تحقّقوا من صالة رحلتكم وتعليمات إعادة السيارة. تشير العلامة على الخريطة إلى المطار عامةً.',
  [[['Aéroport · vérification du terminal','المطار · التحقق من الصالة'],airportJeddahSource]]);

const arrivalGuides = {
  airport:{
    arrival:['Après les bagages, retrouvez votre chauffeur dans le hall des arrivées.','بعد استلام الأمتعة التقوا بالسائق في صالة الوصول.'],
    walk:['Le transfert vous mène au Grand Millennium Al Haram.','يوصلكم هذا المسار إلى فندق جراند ميلينيوم الحرم.'],
    route:'medinaAirport'
  },
  millenniumTaiba:{
    arrival:['Depuis l’aéroport, indiquez au chauffeur Grand Millennium Al Haram, bâtiment 109, rue Abi Ubaydah bin Al-Jarrah.','من المطار اذكروا للسائق فندق جراند ميلينيوم الحرم، المبنى 109 في شارع أبي عبيدة بن الجراح.'],
    walk:['Utilisez la boucle du centre pour Al-Ghamamah et le musée de la Sîra. Pour aller directement à la mosquée du Prophète, ouvrez le trajet à pied.','استخدموا جولة الوسط لساحة الغمامة ومتحف السيرة. وللذهاب مباشرة إلى المسجد النبوي افتحوا مسار المشي.'],
    route:'medinaMosqueWalk',
    source:[['Site officiel de l’hôtel','الموقع الرسمي للفندق'],grandMillenniumSource]
  },
  nabawi:{
    arrival:['Depuis le Grand Millennium Al Haram, rejoignez l’esplanade à pied.','من فندق جراند ميلينيوم الحرم توجّهوا سيرًا إلى ساحات المسجد.'],
    walk:['Rejoignez l’esplanade. Pour la Rawda, suivez le point de rassemblement de votre créneau Nusuk.','توجّهوا إلى الساحة. وللروضة اتبعوا نقطة التجمع المبيّنة في موعد نسك.'],
    map:['Carte officielle de la mosquée du Prophète','الخريطة الرسمية للمسجد النبوي']
  },
  fairmont:{
    arrival:['En voiture, choisissez le Fairmont Clock Royal Tower et confirmez la dépose ou le stationnement avec l’hôtel.','بالسيارة اختاروا فندق فيرمونت برج الساعة وأكّدوا نقطة الإنزال أو الموقف مع الفندق.'],
    walk:['Demandez à la réception la sortie piétonne vers l’esplanade du Haram. Fixez à sept un point de rendez-vous, par exemple le hall au retour.','اسألوا الاستقبال عن مخرج المشاة نحو ساحات الحرم واتفقوا كمجموعة على نقطة لقاء مثل بهو الفندق عند العودة.'],
    query:'Makkah Clock Royal Tower A Fairmont Hotel',
    source:[['Accès au Fairmont','الوصول إلى فيرمونت'],fairmontSource]
  },
  haram:{
    arrival:['Le Fairmont sert de repère côté Tour de l’Horloge. Pour la marche, visez l’esplanade côté porte King Abdulaziz.','فيرمونت معلم جهة برج الساعة. سيروا نحو الساحة من جهة باب الملك عبد العزيز.'],
    walk:['Choisissez une porte effectivement ouverte avec les agents. Repérez le numéro de porte et le chemin du retour avant d’entrer.','اختاروا بابًا مفتوحًا بتوجيه الموظفين. احفظوا رقم الباب وطريق العودة قبل الدخول.'],
    query:'King Abdulaziz Gate, Masjid al-Haram, Makkah',
    map:['Plan officiel des portes du Haram','الخريطة الرسمية لأبواب المسجد الحرام']
  },
  hiraCave:{
    arrival:['Dépose au quartier culturel de Hira, au pied de Jabal al-Nour. Demandez au centre des visiteurs où stationner ce jour-là.','النزول في حي حراء الثقافي عند سفح جبل النور. اسألوا مركز الزوار عن موقف السيارات المتاح يومها.'],
    walk:['Le départ balisé est dans le quartier culturel. Depuis le centre des visiteurs, suivez le chemin vers la grotte. Certains peuvent attendre au quartier culturel.','تبدأ الطريق المعلَّمة داخل الحي الثقافي. من مركز الزوار اتبعوا المسار نحو الغار. ويمكن لبعض أفراد المجموعة الانتظار في الحي.'],
    query:'Hira Cultural District Visitor Center, Makkah',
    source:[['Départ du chemin · quartier de Hira','بداية الطريق · حي حراء'],hiraPathSource]
  },
  thawrCave:{
    arrival:['Le lien mène au secteur du mont. Faites confirmer le point de dépose et le départ auprès d’un guide local avant de monter.','يقود الرابط إلى محيط الجبل. أكّدوا نقطة النزول وبداية الطريق مع مرشد محلي قبل الصعود.'],
    walk:['Le repère de la grotte correspond au sommet. La montée peut se faire sur une sortie séparée et avec une partie seulement du groupe.','تشير علامة الغار إلى القمة. يمكن تخصيص جولة مستقلة للصعود مع جزء من المجموعة.'],
    query:'Jabal Thawr, Makkah',
    source:[['Mont et grotte de Thawr · destination officielle','جبل وغار ثور · الوجهة الرسمية'],thawrSource]
  },
  badrMartyrs:{
    arrival:['À Badr, commencez par la mosquée Al-Arish. Décidez sur place de la dépose au mémorial selon les accès et le stationnement.','ابدؤوا في بدر بمسجد العريش. اختاروا نقطة النزول عند موقع الشهداء وفق المداخل والمواقف المتاحة.'],
    walk:['Passez d’abord par le repère de la mosquée, puis ouvrez celui du cimetière des martyrs.','توجّهوا أولًا إلى علامة المسجد ثم افتحوا علامة مقبرة الشهداء.'],
    query:'Al Arish Mosque, Badr, Saudi Arabia'
  },
  babMakkah:{
    arrival:['Bab Makkah sert de point de rendez-vous. Choisissez un stationnement autorisé sur la périphérie d’Al-Balad.','اتخذوا باب مكة نقطة لقاء. اختاروا موقفًا مسموحًا به على أطراف حي البلد.'],
    walk:['Depuis la porte, continuez à pied vers les souks, la mosquée Al-Shafi’i et la maison Nassif.','من الباب تابعوا سيرًا إلى الأسواق ومسجد الشافعي وبيت نصيف.'],
    query:'Bab Makkah, Al Balad, Jeddah'
  },
  jeddahAirport:{
    arrival:['Confirmez le terminal avec le numéro de vol, puis choisissez la dépose Départs ou le comptoir de restitution indiqué par le loueur.','أكّدوا الصالة برقم الرحلة ثم اختاروا نقطة الإنزال عند المغادرة أو موقع إعادة السيارة الذي حدده المؤجّر.'],
    walk:['Gardez tout le groupe ensemble au terminal et prévoyez une marge pour les bagages et les formalités.','حافظوا على تجمع المجموعة في الصالة واتركوا وقتًا للأمتعة والإجراءات.'],
    source:[['Terminaux · site de l’aéroport','الصالات · موقع المطار'],airportJeddahSource]
  }
};

const hiraMuseumHours = [
  'Musées et expositions · sam.–mer. 7 h 30–23 h 30 · jeu. 7 h 30–1 h le lendemain · ven. 15 h 30–1 h le lendemain.',
  'المتاحف والمعارض · السبت–الأربعاء 07:30–23:30 · الخميس 07:30–01:00 من اليوم التالي · الجمعة 15:30–01:00 من اليوم التالي.'
];
const tripHours = {
  hira:[hiraMuseumHours,hiraHoursSource],
  quranMuseum:[hiraMuseumHours,hiraHoursSource],
  hiraCave:[['Le site annonce le chemin ouvert 24 h/24. Vérifiez l’accès à l’arrivée.',
    'يعلن الموقع أن الطريق مفتوحة 24 ساعة يوميًا. تحقّقوا من الدخول عند الوصول.'],hiraPathSource]
};

const verifiedBranches = {
  'med-baik':'24.4714556,39.6107283',
  'mak-baik-noor':'21.44959911,39.86465673',
  'jed-baik':'21.480937,39.182984'
};

const tripDays = [
  {title:['Arrivée à Médine · Grand Millennium Al Haram','الوصول إلى المدينة · فندق جراند ميلينيوم الحرم'],stops:['airport','millenniumTaiba','ghamama','sira','nabawi'],routes:['medinaAirport','medinaMosqueWalk','medinaCenter'],
    budget:['Gardez une plage libre à l’arrivée et adaptez le centre au créneau Rawda.','اتركوا وقتًا مرنًا بعد الوصول ونظّموا جولة الوسط حسب موعد الروضة.']},
  {title:['Quba et Uhud','قباء وأحد'],stops:['quba','jumua','qiblatayn','trench','baniHaram','uhud'],routes:['medinaQubaFriday','medinaUhud'],
    budget:['Une demi-journée de visites, avec une pause entre les secteurs ouest et Uhud.','خصّصوا نصف يوم للزيارات مع استراحة بين القطاع الغربي وأحد.']},
  {title:['Badr et route vers La Mecque','بدر والطريق إلى مكة'],stops:['millenniumTaiba','miqat','badrMosque','badrMartyrs','fairmont'],routes:['medinaBadrMakkah','medinaBadr','medinaMakkah'],
    budget:['Réservez une journée de transfert. Prévoyez environ 45 à 90 min à Badr selon le groupe.','خصّصوا يومًا للانتقال. اتركوا حوالي 45 إلى 90 دقيقة في بدر وفق وتيرة المجموعة.'],
    variant:['Option avec moins d’arrêts le jour de la Omra : visiter Badr en aller-retour depuis Médine, puis prendre le trajet direct via le miqat un autre jour.','لتقليل التوقفات يوم العمرة: زوروا بدر ذهابًا وإيابًا من المدينة، ثم سافروا مباشرة عبر الميقات في يوم آخر.']},
  {title:['La Omra depuis le Fairmont','العمرة من فيرمونت'],stops:['fairmont','haram','safa','marwa'],routes:['globalHaramWalk'],guide:true,
    budget:['Gardez une plage large pour les rites et choisissez ensemble un point de rendez-vous au retour.','اتركوا وقتًا كافيًا للمناسك واتفقوا على نقطة لقاء عند العودة.']},
  {title:['Hira','حراء'],stops:['hira','quranMuseum','hiraCave'],routes:['globalHira'],
    budget:['Réservez une demi-journée si certains montent. Prévoyez une pause au quartier culturel pour le reste du groupe.','خصّصوا نصف يوم إذا صعد بعضكم. رتّبوا استراحة في الحي الثقافي لبقية المجموعة.']},
  {title:['Thawr ou les sites du Hajj','ثور أو المشاعر المقدسة'],stops:['thawr','thawrCave','arafat','muzdalifah','mina','bayah'],routes:['globalThawr','globalHolySites'],
    budget:['Choisissez une sortie principale. Gardez une demi-journée libre si vous souhaitez faire les deux.','اختاروا جولة رئيسية. اتركوا نصف يوم إضافيًا إذا أردتم القيام بالجولتين.']},
  {title:['Djeddah · Al-Balad','جدة · البلد'],stops:['hudaybiyyah','babMakkah','shafii','nassif','islamicArts'],routes:['makkahJeddah','jeddahOld','jeddahArts'],
    budget:['Prévoyez 2 à 3 h à Al-Balad après le transfert, en incluant une pause avant de reprendre la voiture.','خصّصوا 2 إلى 3 ساعات في البلد بعد الانتقال، مع استراحة قبل العودة إلى السيارة.']},
  {title:['Corniche et départ de Djeddah','الكورنيش والمغادرة من جدة'],stops:['tayebat','aquarium','corniche','rahma','jeddahAirport'],routes:['jeddahCoast','jeddahAirport'],
    budget:['Si le vol le permet, prévoyez 1 à 2 h pour une halte avant le départ. Calculez le trajet vers le terminal avec les conditions du jour.','إذا سمح وقت الرحلة خصّصوا ساعة إلى ساعتين لمحطة قبل المغادرة. احسبوا وقت الطريق إلى الصالة حسب ظروف اليوم.']}
];

function normalizeTripSearch(value) {
  return value.normalize('NFKD').toLowerCase()
    .replace(/\p{M}/gu,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي')
    .replace(/ـ/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
}

const tripAliases = {
  hiraCave:'hira hira cave grotte premiere revelation jabal nour جبرائيل جبل النور نزول الوحي',
  thawrCave:'tour thor thaur grotte hegire hijra abou bakr أبو بكر الهجره',
  nabawi:'rawda rawdah medine مسجد الرسول الروضه',
  badrMartyrs:'bataille badr battle champ cimetiere شهداء غزوه معركه',
  uhud:'ohod bataille colline archers حمزه الرماه الشهداء',
  kingGate:'bab bab al malik porte numero 1 king abdul aziz',
  haram:'kaaba kaba tawaf مكة الحرم الكعبه',
  fairmont:'fermont clock tower hotel horloge الساعه',
  millenniumTaiba:'grand millenium al haram hotel medine dar al eiman al haram hébergement جراند ميلينيوم الحرم دار الإيمان الحرم أبي عبيدة بن الجراح',
  jeddahAirport:'jeddah airport aeroport djeddah jed terminal car rental retour',
  'jed-redsea':'red sea centre commercial mall مول البحر الأحمر',
  'med-dates':'ajwa dattes marché تمور عجوه',
  'med-baik':'albaik al baik poulet بروست'
};

const tripDirectory = [
  ...Object.entries(travelPlaces).map(([id,place])=>({
    id,name:place.name,keys:normalizeTripSearch(place.name.join(' ')+' '+place.map+' '+(tripAliases[id]??''))
  })),
  ...goodAddresses.map(address=>({
    id:address.id,name:address.name,address,keys:normalizeTripSearch(
      address.name.join(' ')+' '+address.map+' '+address.kinds.map(k=>guideKinds[k].name.join(' ')).join(' ')+' '+(tripAliases[address.id]??''))
  }))
];
const tripDirectoryById = new Map(tripDirectory.map(entry=>[entry.id,entry]));
const tripSearchIndex = typeof Fuse === 'function' ? new Fuse(tripDirectory,{
  keys:['keys'],threshold:.30,ignoreLocation:true,minMatchCharLength:2
}) : null;

function searchTripDirectory(query,entries=tripDirectory) {
  const term=normalizeTripSearch(query);
  if (!term) return entries;
  const tokens=term.split(' ');
  const direct=entries.filter(entry=>tokens.every(word=>entry.keys.includes(word)));
  if (!tripSearchIndex || term.length<2) return direct;
  const allowed=new Set(entries);
  const seen=new Set(direct);
  const approximate=tripSearchIndex.search(term).map(result=>result.item)
    .filter(entry=>allowed.has(entry)&&!seen.has(entry));
  return [...direct,...approximate];
}

function tripDateFromInput(date) {
  if (!/^\d{4}-\d\d-\d\d$/.test(date)) return null;
  const parsed=new Date(date+'T00:00:00Z');
  return !Number.isNaN(parsed.getTime())&&parsed.toISOString().startsWith(date+'T') ? parsed : null;
}

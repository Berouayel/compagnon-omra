const recitationTypes = {
  narrated:['Formule rapportée','صيغة مأثورة'],
  rite:['Pratique rapportée','عمل ثابت في السنة'],
  reflection:['Verset à méditer librement','آية للتدبر دون تخصيص'],
  prayer:['Invocation coranique libre','دعاء قرآني دون تخصيص']
};

function quranRecitation(ref,title,arabic,pronunciation,meaning,options={}) {
  const {extract=false,kind='reflection',sources=[]}=options;
  const label=extract?['Coran '+ref+' (extrait)','القرآن '+ref+' (مقتطف)']:['Coran '+ref,'القرآن '+ref];
  return {title,arabic,pronunciation,meaning,kind,sources:[[label,'https://quran.com/'+ref],...sources]};
}

const placeRecitations = {
  salawat:quranRecitation('33:56',['Prier pour le Prophète ﷺ','الصلاة على النبي ﷺ'],
    'إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا',
    'Inna llâha wa malâ’ikatahu yusallûna ‘alâ n-nabiyy. Yâ ayyuha lladhîna âmanû sallû ‘alayhi wa sallimû taslîmâ.',
    'Allah bénit le Prophète et Ses anges prient pour lui. Vous qui croyez, priez pour lui et adressez-lui vos salutations.'),
  example:quranRecitation('33:21',['L’exemple du Messager','الاقتداء بالرسول'],
    'لَقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ لِمَنْ كَانَ يَرْجُو اللَّهَ وَالْيَوْمَ الْآخِرَ وَذَكَرَ اللَّهَ كَثِيرًا',
    'Laqad kâna lakum fî rasûli llâhi uswatun hasanatun liman kâna yarjû llâha wal-yawma l-âkhira wa dhakara llâha kathîrâ.',
    'Vous avez, dans le Messager d’Allah, un bel exemple pour qui espère en Allah et au Jour dernier et se souvient beaucoup d’Allah.'),
  friday:quranRecitation('62:9',['L’appel à la prière du vendredi','النداء لصلاة الجمعة'],
    'يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا نُودِيَ لِلصَّلَاةِ مِنْ يَوْمِ الْجُمُعَةِ فَاسْعَوْا إِلَىٰ ذِكْرِ اللَّهِ وَذَرُوا الْبَيْعَ',
    'Yâ ayyuha lladhîna âmanû idhâ nûdiya lis-salâti min yawmi l-jumu‘ati fas‘aw ilâ dhikri llâhi wa dharû l-bay‘.',
    'Vous qui croyez, quand on appelle à la prière le vendredi, allez au rappel d’Allah et cessez vos ventes.',{extract:true}),
  remembrance:quranRecitation('87:14-15',['Se souvenir d’Allah et prier','ذكر الله والصلاة'],
    'قَدْ أَفْلَحَ مَنْ تَزَكَّىٰ\nوَذَكَرَ اسْمَ رَبِّهِ فَصَلَّىٰ',
    'Qad aflaha man tazakkâ. Wa dhakara sma rabbihi fa-sallâ.',
    'Réussit celui qui se purifie, se souvient du nom de son Seigneur et prie.'),
  closeness:quranRecitation('2:186',['Allah est proche de qui L’invoque','قرب الله من الداعي'],
    'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ',
    'Wa idhâ sa’alaka ‘ibâdî ‘annî fa-innî qarîb. Ujîbu da‘wata d-dâ‘i idhâ da‘ân.',
    'Si Mes serviteurs t’interrogent à Mon sujet, Je suis proche. Je réponds à l’appel de celui qui M’invoque.',{extract:true}),
  qibla:quranRecitation('2:144',['Se tourner vers le Haram','التوجه نحو المسجد الحرام'],
    'فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ',
    'Fa-walli wajhaka shatra l-masjidi l-harâm.',
    'Tourne donc ton visage vers la Mosquée sacrée.',{extract:true}),
  trench:quranRecitation('33:9',['Se souvenir du secours d’Allah','تذكّر نصر الله'],
    'يَا أَيُّهَا الَّذِينَ آمَنُوا اذْكُرُوا نِعْمَةَ اللَّهِ عَلَيْكُمْ إِذْ جَاءَتْكُمْ جُنُودٌ فَأَرْسَلْنَا عَلَيْهِمْ رِيحًا وَجُنُودًا لَمْ تَرَوْهَا وَكَانَ اللَّهُ بِمَا تَعْمَلُونَ بَصِيرًا',
    'Yâ ayyuha lladhîna âmanû udhkurû ni‘mata llâhi ‘alaykum idh jâ’atkum junûdun fa-arsalnâ ‘alayhim rîhan wa junûdan lam tarawhâ, wa kâna llâhu bimâ ta‘malûna basîrâ.',
    'Vous qui croyez, souvenez-vous du bienfait d’Allah quand des troupes sont venues contre vous. Nous avons envoyé contre elles un vent et des troupes que vous ne voyiez pas. Allah voit ce que vous faites.'),
  uhud:quranRecitation('3:121',['Au souvenir d’Uhud','في ذكرى أُحد'],
    'وَإِذْ غَدَوْتَ مِنْ أَهْلِكَ تُبَوِّئُ الْمُؤْمِنِينَ مَقَاعِدَ لِلْقِتَالِ وَاللَّهُ سَمِيعٌ عَلِيمٌ',
    'Wa idh ghadawta min ahlika tubawwi’u l-mu’minîna maqâ‘ida lil-qitâl. Wa-llâhu samî‘un ‘alîm.',
    'Rappelle-toi quand tu as quitté les tiens de bon matin pour assigner aux croyants leurs positions de combat. Allah entend tout et sait tout.'),
  badr:quranRecitation('3:123',['Le secours à Badr','النصر في بدر'],
    'وَلَقَدْ نَصَرَكُمُ اللَّهُ بِبَدْرٍ وَأَنْتُمْ أَذِلَّةٌ فَاتَّقُوا اللَّهَ لَعَلَّكُمْ تَشْكُرُونَ',
    'Wa laqad nasarakumu llâhu bi-Badrin wa antum adhillatun fa-ttaqû llâha la‘allakum tashkurûn.',
    'Allah vous a secourus à Badr alors que vous étiez faibles. Craignez Allah, afin de Lui être reconnaissants.'),
  graves:{
    title:['Salutation en visitant un cimetière','السلام عند زيارة المقابر'],
    kind:'narrated',
    arabic:'السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ لَلَاحِقُونَ، أَسْأَلُ اللَّهَ لَنَا وَلَكُمُ الْعَافِيَةَ',
    pronunciation:'As-salâmu ‘alaykum ahla d-diyâri mina l-mu’minîna wal-muslimîn. Wa innâ in shâ’a llâhu la-lâhiqûn. As’alu llâha lanâ wa lakumu l-‘âfiya.',
    meaning:'Que la paix soit sur vous, habitants de ces lieux parmi les croyants et les musulmans. Si Allah le veut, nous vous rejoindrons. Je demande à Allah de nous accorder, à vous et à nous, la préservation.',
    sources:[[['Sahih Muslim 975','صحيح مسلم 975'],'https://sunnah.com/muslim:975']]
  },
  revelation:quranRecitation('96:1-5',['Les premiers versets révélés','الآيات الأولى من الوحي'],
    'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ\nخَلَقَ الْإِنْسَانَ مِنْ عَلَقٍ\nاقْرَأْ وَرَبُّكَ الْأَكْرَمُ\nالَّذِي عَلَّمَ بِالْقَلَمِ\nعَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ',
    'Iqra’ bismi rabbika lladhî khalaq. Khalaqa l-insâna min ‘alaq. Iqra’ wa rabbuka l-akram. Alladhî ‘allama bil-qalam. ‘Allama l-insâna mâ lam ya‘lam.',
    'Lis au nom de ton Seigneur qui a créé, qui a créé l’être humain d’une adhérence. Lis, ton Seigneur est le Très Généreux, qui a enseigné par la plume, qui a enseigné à l’être humain ce qu’il ignorait.',
    {sources:[[['Récit de la révélation · Sahih al-Bukhari 3','بدء الوحي · صحيح البخاري 3'],'https://sunnah.com/bukhari:3']]}),
  knowledge:quranRecitation('20:114',['Demander plus de savoir','طلب الزيادة في العلم'],
    'رَبِّ زِدْنِي عِلْمًا','Rabbi zidnî ‘ilmâ.','Seigneur, augmente mon savoir.',{extract:true,kind:'prayer'}),
  migration:quranRecitation('9:40',['La confiance en Allah dans la grotte','الثقة بالله في الغار'],
    'إِذْ هُمَا فِي الْغَارِ إِذْ يَقُولُ لِصَاحِبِهِ لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا',
    'Idh humâ fî l-ghâri idh yaqûlu li-sâhibihî lâ tahzan inna llâha ma‘anâ.',
    'Ils étaient tous deux dans la grotte, quand il dit à son compagnon « Ne t’attriste pas, Allah est avec nous. »',{extract:true}),
  mina:quranRecitation('2:203',['Le rappel d’Allah pendant le Hajj','ذكر الله في أيام الحج'],
    'وَاذْكُرُوا اللَّهَ فِي أَيَّامٍ مَعْدُودَاتٍ',
    'Wa-dhkurû llâha fî ayyâmin ma‘dûdât.',
    'Souvenez-vous d’Allah durant des jours comptés.',{extract:true}),
  unity:quranRecitation('3:103',['Rester unis','الاعتصام والوحدة'],
    'وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا',
    'Wa‘tasimû bi-habli llâhi jamî‘an wa lâ tafarraqû.',
    'Attachez-vous tous ensemble à la corde d’Allah et ne vous divisez pas.',{extract:true}),
  wellbeing:quranRecitation('2:201',['Demander le bien ici-bas et dans l’au-delà','طلب الحسنة في الدنيا والآخرة'],
    'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    'Rabbanâ âtinâ fi d-dunyâ hasanatan wa fi l-âkhirati hasanatan wa qinâ ‘adhâba n-nâr.',
    'Seigneur, accorde-nous le bien ici-bas et le bien dans l’au-delà, et préserve-nous du châtiment du Feu.',{extract:true,kind:'prayer'}),
  arafat:quranRecitation('2:198',['D’Arafat au lieu du rappel','من عرفات إلى المشعر الحرام'],
    'فَإِذَا أَفَضْتُمْ مِنْ عَرَفَاتٍ فَاذْكُرُوا اللَّهَ عِنْدَ الْمَشْعَرِ الْحَرَامِ',
    'Fa-idhâ afadtum min ‘Arafâtin fa-dhkurû llâha ‘inda l-mash‘ari l-harâm.',
    'Lorsque vous quittez Arafat, souvenez-vous d’Allah auprès du Mach‘ar al-Haram.',{extract:true}),
  pledge:quranRecitation('48:18',['Le serment sous l’arbre','البيعة تحت الشجرة'],
    'لَقَدْ رَضِيَ اللَّهُ عَنِ الْمُؤْمِنِينَ إِذْ يُبَايِعُونَكَ تَحْتَ الشَّجَرَةِ',
    'Laqad radiya llâhu ‘ani l-mu’minîna idh yubâyi‘ûnaka tahta sh-shajara.',
    'Allah a agréé les croyants lorsqu’ils te prêtaient serment sous l’arbre.',{extract:true}),
  mercy:quranRecitation('7:23',['Demander pardon et miséricorde','طلب المغفرة والرحمة'],
    'رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
    'Rabbanâ zalamnâ anfusanâ wa in lam taghfir lanâ wa tarhamnâ la-nakûnanna mina l-khâsirîn.',
    'Seigneur, nous avons été injustes envers nous-mêmes. Si Tu ne nous pardonnes pas et ne nous fais pas miséricorde, nous serons parmi les perdants.',
    {extract:true,kind:'prayer'})
};

const mosqueEntrance = ['entrance'];
const hiraRecitation = {items:['revelation'],context:[
  'Le récit de la première révélation rattache ces versets à Hira. Vous pouvez les lire pendant la visite ou en vous remémorant le lieu.',
  'يربط حديث بدء الوحي هذه الآيات بحراء. يمكن قراءتها أثناء الزيارة أو عند تذكّر المكان.'
]};
const thawrRecitation = {items:['migration'],context:[
  'Ce passage évoque le refuge dans la grotte pendant l’Hégire. Vous pouvez le méditer depuis le pied du mont.',
  'يذكر هذا المقطع اللجوء إلى الغار أثناء الهجرة. ويمكن تدبره من سفح الجبل.'
]};

const placeDuaIndex = {
  nabawi:{items:['entrance','salawat'],context:[
    'Dites l’invocation d’entrée en arrivant à la mosquée. À la Rawda, vous pouvez aussi invoquer Allah avec vos propres mots.',
    'قل دعاء الدخول عند دخول المسجد. وفي الروضة يمكنك أيضًا أن تدعو الله بما شئت.'
  ]},
  sira:{items:['example']},
  quba:{items:mosqueEntrance,context:[
    'Le Prophète ﷺ se rendait à Quba et y priait deux rak‘ats. L’invocation ci-dessous s’applique à l’entrée de toute mosquée.',
    'كان النبي ﷺ يأتي قباء ويصلي فيه ركعتين. الدعاء الآتي يقال عند دخول أي مسجد.'
  ],sources:[[['Sahih al-Bukhari 1194','صحيح البخاري 1194'],'https://sunnah.com/bukhari:1194']]},
  jumua:{items:['entrance','friday']},
  ghamama:{items:['entrance','remembrance']},
  ijabah:{items:['entrance','closeness'],context:[
    'Un hadith rapporte que le Prophète ﷺ pria et invoqua Allah à la mosquée de Banû Mu‘âwiya, appelée Al-Ijabah.',
    'ورد في الحديث أن النبي ﷺ صلى ودعا الله في مسجد بني معاوية المعروف بمسجد الإجابة.'
  ],sources:[[['Sahih Muslim 2890a','صحيح مسلم 2890a'],'https://sunnah.com/muslim:2890a']]},
  qiblatayn:{items:['entrance','qibla']},
  trench:{items:['trench','entrance']},
  baniHaram:{items:mosqueEntrance},
  uhud:{items:['uhud','graves'],context:[
    'Le verset évoque Uhud. Réservez la salutation du cimetière à la visite du lieu où reposent les martyrs.',
    'تذكّر الآية بأحداث أُحد. ويقال سلام المقابر عند زيارة المكان الذي دُفن فيه الشهداء.'
  ]},
  miqat:{items:['talbiya','entrance'],context:[
    'La talbiya est liée à votre entrée en ihram pour la Omra.',
    'التلبية مرتبطة بالدخول في الإحرام للعمرة.'
  ],sources:[[['Talbiya · Sahih Muslim 1184a','التلبية · صحيح مسلم 1184a'],'https://sunnah.com/muslim:1184a']]},
  badrMosque:{items:['entrance','badr']},
  badrMartyrs:{items:['graves','badr']},
  haram:{items:['entrance','takbir','rabbana','prayer'],context:[
    'À l’entrée, récitez l’invocation de la mosquée. Devant la Kaaba, vous pouvez invoquer Allah avec vos propres mots. Les textes du tawaf indiquent chacun leur moment.',
    'عند الدخول قل دعاء دخول المسجد. وأمام الكعبة ادع الله بما شئت. يبيّن كل ذكر من أذكار الطواف موضعه.'
  ]},
  kingGate:{items:mosqueEntrance},
  safa:{items:['verse','dhikr']},
  marwa:{items:['dhikr'],context:[
    'Sur Marwa, le Prophète ﷺ a fait comme sur Safa pour le dhikr et les invocations. Le rappel du verset 2:158 se fait au premier départ à Safa.',
    'على المروة فعل النبي ﷺ كما فعل على الصفا في الذكر والدعاء. وقراءة أول الآية 2:158 تكون عند بدء السعي على الصفا.'
  ]},
  hira:hiraRecitation,
  hiraCave:hiraRecitation,
  quranMuseum:{items:['knowledge']},
  thawr:thawrRecitation,
  thawrCave:thawrRecitation,
  mina:{items:['mina'],context:[
    'Ce passage évoque les jours du Hajj. Vous pouvez le méditer lors d’une visite de Mina.',
    'يذكر هذا المقطع أيام الحج. ويمكن تدبره عند زيارة منى.'
  ]},
  bayah:{items:['entrance','unity']},
  arafat:{items:['wellbeing','arafat'],context:[
    'Arafat est une étape du Hajj. Pour une visite en dehors du Hajj, vous pouvez réciter cette invocation coranique librement.',
    'عرفات من مشاعر الحج. وعند الزيارة خارج الحج يمكن الدعاء بهذا الدعاء القرآني دون تخصيص.'
  ]},
  muzdalifah:{items:['arafat','entrance'],context:[
    'Le Mach‘ar al-Haram est le lieu de rappel évoqué ici dans le contexte du Hajj.',
    'المشعر الحرام هو الموضع المذكور هنا للذكر في سياق الحج.'
  ]},
  hudaybiyyah:{items:['entrance','pledge']},
  shafii:{items:mosqueEntrance},
  islamicArts:{items:['knowledge']},
  rahma:{items:['entrance','mercy']}
};

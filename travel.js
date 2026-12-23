// Keep the accommodation ID stable for saved places and existing shared links.
const grandMillenniumSource = 'https://www.millenniumhotels.com/en/madinah/grand-millennium-al-haram/';
const travelPlaces = {
  airport:{
    name:['Aéroport de Médine (MED)','مطار المدينة المنورة (MED)'],
    map:'Prince Mohammad Bin Abdulaziz International Airport, Madinah',
    story:['L’aéroport Prince Mohammed ben Abdelaziz est à l’est de Médine. Il sert de point de départ si vous arrivez en avion.','يقع مطار الأمير محمد بن عبد العزيز شرق المدينة المنورة. وهو نقطة البداية عند القدوم بالطائرة.'],
    visit:['Depuis l’aéroport, rejoignez le Grand Millennium Al Haram. La boucle à pied dans le centre commence à l’hôtel.','توجّهوا من المطار إلى فندق جراند ميلينيوم الحرم. تبدأ جولة المشي في وسط المدينة من الفندق.'],
    sources:[[['Aéroport de Médine','مطار المدينة المنورة'],'https://www.tibahairports.com/']]
  },
  millenniumTaiba:{
    name:['Grand Millennium Al Haram · Médine','فندق جراند ميلينيوم الحرم · المدينة المنورة'],
    map:'Grand Millennium Al Haram Hotel, Abi Ubaydah bin Al-Jarrah, Madinah',
    story:['L’hôtel se trouve au bâtiment 109, rue Abi Ubaydah bin Al-Jarrah, au nord de la mosquée du Prophète.','يقع الفندق في المبنى 109، شارع أبي عبيدة بن الجراح، شمال المسجد النبوي.'],
    visit:['L’hôtel indique une arrivée à partir de 16 h et un départ avant 12 h. Pour la Rawda, rejoignez le point de rassemblement indiqué dans Nusuk.','تسجيل الوصول من الساعة 16:00 وتسجيل المغادرة قبل الساعة 12:00. ولزيارة الروضة توجّهوا إلى نقطة التجمع المحددة في نسك.'],
    sources:[[['Site officiel du Grand Millennium Al Haram','الموقع الرسمي لفندق جراند ميلينيوم الحرم'],grandMillenniumSource]]
  },
  nabawi:{
    name:['Mosquée du Prophète et Rawda','المسجد النبوي والروضة الشريفة'],
    map:'Al Masjid an Nabawi, Madinah',
    story:['Le Prophète ﷺ et ses compagnons ont bâti la première mosquée à cet emplacement après l’Hégire. Le bâtiment actuel résulte de plusieurs agrandissements. La Rawda se trouve dans la partie historique, entre l’emplacement de sa demeure et son minbar.','بنى النبي ﷺ وأصحابه المسجد الأول في هذا الموضع بعد الهجرة. والمبنى الحالي ثمرة توسعات متتابعة. وتقع الروضة الشريفة في الجزء التاريخي بين موضع بيته ومنبره.'],
    visit:['Prévoyez un temps pour prier et découvrir les cours. Réservez les créneaux de la Rawda dans Nusuk, qui organise les visites des hommes et des femmes. Si vous venez en voiture, choisissez un stationnement autorisé à proximité et rejoignez les entrées à pied.','خصّصوا وقتًا للصلاة والتجوّل في الساحات. احجزوا موعد الروضة عبر نسك، الذي ينظّم الزيارات للرجال والنساء. عند القدوم بالسيارة اختاروا موقفًا مسموحًا قرب المسجد وأكملوا سيرًا على الأقدام.'],
    sources:[[['Histoire de la construction','تاريخ بناء المسجد النبوي'],'https://saudipedia.com/en/architecture-of-prophet%22s-mosque-exhibition'],[['Réservation de la Rawda sur Nusuk','حجز الروضة عبر نسك'],'https://www.nusuk.sa/fr/service/rawdah-permit/']]
  },
  rawdah:{
    name:['Rawdah · Mosquée du Prophète','الروضة الشريفة · المسجد النبوي'],
    map:'Al Rawdah Al Sharifah, Al Masjid an Nabawi, Madinah',
    story:['La Rawdah est l’espace de prière entre la demeure du Prophète ﷺ et son minbar. L’accès pour la prière est organisé sur créneau.','تقع الروضة الشريفة بين بيت النبي ﷺ ومنبره، ويُنظّم الدخول للصلاة فيها بمواعيد.'],
    visit:['Rejoignez le point de rassemblement indiqué dans Nusuk avec le permis prêt à être présenté.','توجّهوا إلى نقطة التجمع المحددة في نسك، وجهّزوا التصريح لعرضه.'],
    sources:[[['La Rawdah · Alharamain','الروضة الشريفة · هيئة الحرمين'],'https://alharamain.gov.sa/public/?page=rawdah-en']]
  },
  nabawiArchitecture:{
    name:['Architecture de la mosquée du Prophète','معرض عمارة المسجد النبوي'],
    map:"Prophet's Mosque Building Exhibition, Madinah",
    story:['Des maquettes et des films retracent l’évolution des portes, des dômes et des extensions de la mosquée du Prophète.','تُبرز النماذج والأفلام تطوّر أبواب المسجد النبوي وقبابه وتوسعاته.'],
    visit:['Cherchez l’exposition sur le côté sud de la mosquée. Les guichets se trouvent devant l’entrée.','يُقام المعرض جنوب المسجد النبوي. شباك التذاكر أمام المدخل.'],
    sources:[[['Exposition officielle','المعرض الرسمي'],'https://alharamain.gov.sa/public/?page=nabawi-exhibition-en']]
  },
  nabawiLibrary:{
    name:['Bibliothèque de la mosquée du Prophète','مكتبة المسجد النبوي'],
    map:"Prophet's Mosque Library, Al Masjid an Nabawi, Madinah",
    story:['La bibliothèque de la mosquée du Prophète conserve et met à disposition des ouvrages et documents de référence.','تحتفظ مكتبة المسجد النبوي بكتب ومراجع وتتيحها للمطالعة.'],
    visit:['Confirmez auprès d’un agent l’accès correspondant à votre espace de lecture.','أكّدوا لدى أحد الموظفين المدخل المناسب لقسم المطالعة.'],
    sources:[[['Bibliothèque · Alharamain','المكتبة · هيئة الحرمين'],'https://alharamain.gov.sa/public/?page=nabawi-library-en']]
  },
  sira:{
    name:['Musée international de la Sîra','المتحف الدولي للسيرة النبوية'],
    map:'International Exhibition and Museum of the Prophet Biography and Islamic Civilization, Madinah',
    story:['Ce musée consacré à la vie du Prophète ﷺ et à la civilisation islamique présente des récits, des cartes et des supports interactifs. Il aide à situer dans le temps l’Hégire et les épisodes que vous évoquerez à Quba, Badr et Uhud.','يعرض المتحف سيرة النبي ﷺ والحضارة الإسلامية من خلال السرد والخرائط والوسائط التفاعلية. وتساعد الزيارة على فهم تسلسل الهجرة والأحداث المرتبطة بقباء وبدر وأُحد.'],
    visit:['Associez-le à une visite du centre de Médine. Consultez le musée pour les créneaux et les langues disponibles avant votre départ.','يمكن جمعه مع زيارة وسط المدينة. راجعوا موقع المتحف قبل الخروج لمعرفة المواعيد واللغات المتاحة.'],
    sources:[[['Site du musée','موقع المتحف'],'https://med.ethaf.com/en']]
  },
  quba:{
    name:['Mosquée de Quba','مسجد قباء'],
    map:'Quba Mosque, Madinah',
    story:['Le Prophète ﷺ a fondé la mosquée de Quba en arrivant aux abords de Médine lors de l’Hégire. Saudipedia la présente comme la première mosquée construite en islam. Le bâtiment actuel a connu plusieurs reconstructions et agrandissements.','أسّس النبي ﷺ مسجد قباء عند وصوله إلى أطراف المدينة في الهجرة. وتذكر سعوديبيديا أنه أول مسجد بُني في الإسلام. وقد شهد المبنى الحالي إعادة بناء وتوسعات متعاقبة.'],
    visit:['Arrêtez-vous pour visiter la mosquée et prier si l’accès le permet. En famille, reliez cette halte à l’arrivée depuis La Mecque et aux premiers jours de la communauté à Médine.','توقفوا لزيارة المسجد والصلاة فيه إن تيسّر الدخول. ويمكن شرح صلته بالقدوم من مكة وبأيام المجتمع الإسلامي الأولى في المدينة.'],
    sources:[[['Histoire de Quba','تاريخ مسجد قباء'],'https://saudipedia.com/en/quba-mosque']]
  },
  jumua:{
    name:['Mosquée Al-Jumu‘ah','مسجد الجمعة'],
    map:'Al Jumua Mosque, Madinah',
    story:['Ce lieu rappelle la première prière du vendredi que le Prophète ﷺ a présidée à son arrivée dans la région de Médine, en quittant Quba pour rejoindre le centre. Les constructions successives ont conservé la mémoire de l’événement.','يذكّر هذا الموضع بأول صلاة جمعة أمّها النبي ﷺ عند وصوله إلى منطقة المدينة، في طريقه من قباء إلى داخلها. وحفظت المباني المتعاقبة ذكرى هذه الصلاة.'],
    visit:['Associez la mosquée à Quba, située à environ 900 mètres au sud. Le trajet entre les deux aide à raconter la dernière partie de l’Hégire.','زوروا المسجد مع مسجد قباء الواقع على بُعد نحو 900 متر جنوبًا. ويساعد المسار بينهما على رواية المرحلة الأخيرة من الهجرة.'],
    sources:[[['Première prière du vendredi à Médine','أول صلاة جمعة في المدينة'],'https://saudipedia.com/en/which-mosque-was-the-first-to-host-the-friday-prayer']]
  },
  ghamama:{
    name:['Mosquée Al-Ghamamah','مسجد الغمامة'],
    map:'Al Ghamamah Mosque, Madinah',
    story:['Ce site était un espace de prière en plein air où le Prophète ﷺ a notamment célébré des prières de l’Aïd. Une mosquée y a été construite plus tard à l’époque omeyyade.','كان هذا الموضع مصلّى في الهواء الطلق، ومن الصلوات التي أدّاها فيه النبي ﷺ صلاة العيد. وبُني المسجد في الموقع لاحقًا في العصر الأموي.'],
    visit:['Rejoignez Al-Ghamamah à pied depuis les abords de la mosquée du Prophète. Vous pouvez l’associer au musée de la Sîra lors de la visite du centre.','توجّهوا إلى المسجد سيرًا من ساحات المسجد النبوي، ويمكن جمعه مع متحف السيرة في جولة وسط المدينة.'],
    sources:[[['Al-Ghamamah sur Visit Saudi','مسجد الغمامة على روح السعودية'],'https://www.visitsaudi.com/en/madinah/attractions/masjid-alghamamah-in-madinah'],[['Histoire du lieu','تاريخ الموقع'],'https://spa.gov.sa/en/N2523260']]
  },
  ijabah:{
    name:['Mosquée Al-Ijabah','مسجد الإجابة'],
    map:'Al Ijabah Mosque, Madinah',
    story:['Également connue sous le nom de mosquée des Banu Mu‘awiyah, elle rappelle un lieu où le Prophète ﷺ a prié et invoqué Dieu pour sa communauté. Son nom évoque l’exaucement de l’invocation.','يُعرف أيضًا بمسجد بني معاوية، وهو موضع صلى فيه النبي ﷺ ودعا لأمته. ويشير اسم المسجد إلى إجابة الدعاء.'],
    visit:['Situez-la au nord de la mosquée du Prophète. Consultez les accès affichés et prévoyez un arrêt selon le temps dont vous disposez au centre.','يقع شمال المسجد النبوي. راجعوا تعليمات الدخول وحددوا مدة التوقف بحسب الوقت المتاح في وسط المدينة.'],
    sources:[[['Al-Ijabah sur Visit Madinah','مسجد الإجابة على Visit Madinah'],'https://visitmadinahsa.com/sa-en/destinations/Al-Ijabah-Mosque']]
  },
  qiblatayn:{
    name:['Mosquée des Deux Qiblas','مسجد القبلتين'],
    map:'Masjid Al Qiblatayn, Madinah',
    story:['Cette mosquée rappelle le changement de direction de la prière, de Jérusalem vers la Kaaba. Son nom, Al-Qiblatayn, signifie « les deux qiblas ». Elle donne un contexte concret à un épisode des débuts de Médine.','يذكّر المسجد بتحوّل قبلة الصلاة من بيت المقدس إلى الكعبة، ومن هنا جاء اسم «مسجد القبلتين». وتربط زيارته هذا الحدث بمكانه في تاريخ المدينة المبكر.'],
    visit:['Combinez l’arrêt avec le secteur des Sept Mosquées. Le récit du changement de qibla rend une courte visite particulièrement parlante pour les enfants.','يمكن جمع هذه المحطة مع منطقة المساجد السبعة، وشرح قصة تحويل القبلة للأطفال خلال الزيارة.'],
    sources:[[['Histoire d’Al-Qiblatayn','تاريخ مسجد القبلتين'],'https://saudipedia.com/en/al-qiblatayn-mosque']]
  },
  trench:{
    name:['Sept Mosquées et site du Fossé','المساجد السبعة وموقع الخندق'],
    map:'The Seven Mosques, Madinah',
    story:['Les petites mosquées du secteur du mont Sala‘ évoquent la bataille du Fossé, aussi appelée bataille des Coalisés. Plusieurs édifices commémoratifs se trouvent dans ce même quartier. Le nom collectif « Sept Mosquées » regroupe des édifices dont le décompte varie selon les descriptions.','تستحضر المساجد الصغيرة عند جبل سلع غزوة الخندق، المعروفة أيضًا بغزوة الأحزاب. وتضم المنطقة عدة معالم تذكارية، ويختلف عدّ المباني التي يشملها اسم «المساجد السبعة» بين المصادر.'],
    visit:['Repérez les édifices accessibles depuis les abords et replacez l’épisode dans l’histoire de la ville avec un guide. L’arrêt s’enchaîne naturellement après Al-Qiblatayn.','شاهدوا المعالم الظاهرة من المسارات المتاحة، واربطوا الغزوة بتاريخ المدينة مع مرشد إن تيسّر. ويمكن التوجه إليها بعد مسجد القبلتين.'],
    sources:[[['Sites historiques de Médine','المواقع التاريخية في المدينة'],'https://saudipedia.com/en/list-of-islamic-historical-sites-in-al-madinah-al-munawarah']]
  },
  baniHaram:{
    name:['Mosquée Bani Haram','مسجد بني حرام'],
    map:'Bani Haram Mosque, Madinah',
    story:['Au pied du mont Sala‘, ce lieu rappelle une prière du Prophète ﷺ pendant la bataille du Fossé. La mosquée historique conserve la mémoire de cet épisode.','يقع هذا الموضع عند سفح جبل سلع ويذكّر بصلاة النبي ﷺ أثناء غزوة الخندق. ويحفظ المسجد التاريخي ذكرى هذه الحادثة.'],
    visit:['Repérez-la dans le même secteur que les Sept Mosquées et adaptez l’arrêt aux accès du jour.','تعرّفوا إلى موقعه في منطقة المساجد السبعة وكيّفوا التوقف بحسب المسارات المتاحة.'],
    sources:[[['Histoire de la mosquée Bani Haram','تاريخ مسجد بني حرام'],'https://www.spa.gov.sa/N2529135']]
  },
  uhud:{
    name:['Mont Uhud et site des martyrs','جبل أُحد وموقع الشهداء'],
    map:'Sayyid al Shuhada, Mount Uhud, Madinah',
    story:['Au nord de Médine, le mont Uhud domine les lieux de la bataille de l’an 3 de l’Hégire. Hamza ibn Abd al-Muttalib, oncle du Prophète ﷺ, figure parmi les compagnons qui y sont morts. Cette visite permet de comprendre un épisode distinct de Badr, qui se situe au sud-ouest de Médine.','يشرف جبل أُحد شمال المدينة على موضع الغزوة في السنة الثالثة للهجرة. ومن شهدائها حمزة بن عبد المطلب، عمّ النبي ﷺ. وتوضح الزيارة أن أُحد حدث وموقع مختلفان عن بدر الواقعة جنوب غرب المدينة.'],
    visit:['Le repère vous conduit au secteur de Sayyid al-Shuhada. Il permet de voir le relief et les abords du cimetière. Suivez les accès indiqués sur place.','يقودكم الرابط إلى منطقة سيد الشهداء لرؤية الجبل ومحيط المقبرة. التزموا بالممرات المحددة في الموقع.'],
    sources:[[['Histoire du mont Uhud','تاريخ جبل أُحد'],'https://saudipedia.com/en/mount-uhud']]
  },
  miqat:{
    name:['Dhul Hulayfah (Abyar Ali)','ذو الحليفة (أبيار علي)'],
    map:'Masjid Dhul Hulayfah, Abyar Ali, Madinah',
    story:['Dhul Hulayfah est le miqat des voyageurs qui viennent de Médine avec l’intention d’accomplir le Hajj ou la Omra. La mosquée et les installations se trouvent aux abords de Médine.','ذو الحليفة هو ميقات القادمين من المدينة ممن يريدون الحج أو العمرة. ويقع المسجد ومرافقه عند أطراف المدينة.'],
    visit:['En partant en voiture pour votre Omra, prévoyez cette halte avant de poursuivre. Entrez en ihram avec l’intention et la talbiya au plus tard au miqat. Si vous choisissez ensuite le détour par Badr, vous poursuivez le trajet en ihram jusqu’à la fin de la Omra.','عند الانطلاق بالسيارة للعمرة، اجعلوا الميقات محطة قبل مواصلة الطريق. انووا العمرة وابدؤوا التلبية قبل تجاوز الميقات. وإذا اخترتم المرور ببدر بعد ذلك، تستمرون في الإحرام إلى إتمام العمرة.'],
    sources:[[['Guide saoudien de l’ihram','الدليل السعودي للإحرام'],'https://haj.gov.sa/-/media/Project/HAJJ/Awareness-Guides/Ihram-Guide/French/fr-ihram-guide.pdf']]
  },
  badrMosque:{
    name:['Mosquée Al-Arish, Badr','مسجد العريش في بدر'],
    map:'Al Arish Mosque, Badr, Saudi Arabia',
    story:['La mosquée Al-Arish est l’un des repères de la bataille de Badr, au sud-ouest de Médine. Son nom rappelle l’abri associé au Prophète ﷺ lors de l’événement. L’édifice est un point de départ pour situer les autres lieux de la bataille.','مسجد العريش من معالم غزوة بدر جنوب غرب المدينة. ويشير اسمه إلى العريش المرتبط بالنبي ﷺ أثناء الغزوة. وهو نقطة مناسبة لبدء التعرّف إلى معالمها الأخرى.'],
    visit:['Commencez par la mosquée, puis poursuivez vers le secteur des martyrs. Pour une visite historique, faites expliquer sur place le relief de la vallée et ce que commémore chaque repère.','ابدؤوا بالمسجد ثم توجّهوا إلى منطقة الشهداء. ويفيد شرح تضاريس الوادي ودلالة كل معلم أثناء الجولة التاريخية.'],
    sources:[[['Site de la bataille de Badr','موقع غزوة بدر'],'https://saudipedia.com/en/the-site-of-the-battle-of-badr']]
  },
  badrMartyrs:{
    name:['Badr, site des martyrs et champ de bataille','بدر، موقع الشهداء وميدان الغزوة'],
    map:'Badr Martyrs Cemetery, Badr, Saudi Arabia',
    story:['La bataille de Badr a eu lieu en l’an 2 de l’Hégire. Le site historique rassemble le secteur des martyrs, le champ de bataille et des repères de la vallée. La halte prolonge le récit des débuts de la communauté musulmane que vous aurez commencé à Médine.','وقعت غزوة بدر في السنة الثانية للهجرة. ويضم الموقع التاريخي منطقة الشهداء وميدان الغزوة ومعالم من الوادي. وتكمل زيارته ما تتعرّفون إليه في المدينة عن بدايات المجتمع الإسلامي.'],
    visit:['Utilisez le repère du cimetière pour rejoindre les abords. Un guide local peut situer les autres points visibles depuis les voies accessibles. Badr constitue un détour à prévoir comme une visite à part entière.','استخدموا موقع المقبرة للوصول إلى محيطها، ويمكن لمرشد محلي تحديد بقية المعالم من الطرق المتاحة. وخصّصوا لهذا التوقف وقتًا ضمن الرحلة لأنه يتطلب مسارًا إضافيًا.'],
    sources:[[['Site de la bataille de Badr','موقع غزوة بدر'],'https://saudipedia.com/en/the-site-of-the-battle-of-badr']]
  },
  fairmont:{
    name:['Makkah Clock Royal Tower, A Fairmont Hotel','فيرمونت برج ساعة مكة الملكي'],
    map:'Makkah Clock Royal Tower, A Fairmont Hotel, Makkah',
    story:['L’hôtel se trouve dans le complexe des tours de l’Horloge (King Abdul Aziz Endowment), au sud du Haram. C’est le repère de départ du parcours de la Omra et le point d’arrivée choisi pour les trajets en voiture vers La Mecque.','يقع الفندق في مجمع أبراج الساعة (وقف الملك عبد العزيز) جنوب المسجد الحرام. وهو نقطة انطلاق مسار العمرة في الدليل ووجهة الوصول في رحلات السيارة إلى مكة.'],
    visit:['Pour l’arrivée en voiture, utilisez les indications de l’hôtel et les dépose-minute autorisés. Une fois installé, demandez la sortie piétonne qui mène à l’esplanade.','عند الوصول بالسيارة اتّبعوا إرشادات الفندق ومواقع الإنزال المسموح بها. بعد الوصول اسألوا عن مخرج المشاة المؤدي إلى ساحات الحرم.'],
    sources:[[['Accès au Fairmont','الوصول إلى فندق فيرمونت'],'https://www.fairmont.com/en/hotels/makkah/makkah-clock-royal-tower/location-contact.html']],
    guide:true
  },
  haram:{
    name:['Al-Masjid al-Haram et la Kaaba','المسجد الحرام والكعبة'],
    map:'Al Masjid al Haram, Makkah',
    story:['Le Haram abrite la Kaaba, le Mataf où s’accomplit le tawaf et la galerie du sa’i entre Safa et Marwa. Il reste le lieu central de votre séjour à La Mecque, en particulier pour la Omra et les prières.','يضم المسجد الحرام الكعبة والمطاف الذي يُؤدّى فيه الطواف والمسعى بين الصفا والمروة. وهو المحطة الأساسية في مكة لأداء العمرة والصلاة.'],
    visit:['Depuis le Fairmont, rejoignez l’esplanade à pied. Fixez un lieu de rendez-vous avec votre groupe et suivez les entrées ouvertes. Le guide de l’application explique les rites et permet de compter les passages.','توجّهوا سيرًا من فيرمونت إلى الساحات. حدّدوا مكانًا للّقاء واتّبعوا الأبواب المفتوحة. يشرح قسم مسار العمرة خطوات المناسك ويتيح تسجيل الأشواط.'],
    sources:[[['Guide saoudien de la Omra','الدليل السعودي للعمرة'],'https://haj.gov.sa/-/media/Project/HAJJ/Awareness-Guides/UMRAH-VISIT-GUIDE/French/FR-umrah-visit-Guide.pdf']],
    guide:true
  },
  haramLibrary:{
    name:['Bibliothèque intérieure du Haram','مكتبة المسجد الحرام الداخلية'],
    map:'Grand Mosque Library, King Fahd Expansion, Masjid al-Haram, Makkah',
    story:['La bibliothèque de la Mosquée sacrée propose des ouvrages de consultation et des fonds patrimoniaux.','تتيح مكتبة المسجد الحرام كتبًا للمطالعة وتضمّ مجموعات تراثية.'],
    visit:['La FAQ indique le deuxième étage de l’extension du roi Fahd. Demandez l’accès et le créneau correspondant à votre visite.','تذكر الأسئلة الشائعة الطابق الثاني من توسعة الملك فهد. اسألوا عن المدخل والوقت المناسب للزيارة.'],
    sources:[[['Bibliothèque · Alharamain','المكتبة · هيئة الحرمين'],'https://alharamain.gov.sa/public/?page=haram-library-en']]
  },
  kiswah:{
    name:['Atelier de la Kiswah de la Kaaba','مجمع الملك عبد العزيز لكسوة الكعبة'],
    map:'King Abdulaziz Complex for Holy Kaaba Kiswah, Makkah',
    story:['Le complexe du roi Abdelaziz présente les étapes de fabrication et de broderie de l’étoffe de la Kaaba.','يعرض مجمع الملك عبد العزيز مراحل صناعة كسوة الكعبة وتطريزها.'],
    visit:['Attendez la validation du permis de visite avant de partir et gardez la liste des accompagnants enregistrés.','انتظروا تأكيد تصريح الزيارة قبل الانطلاق واحتفظوا بأسماء المرافقين المسجّلين.'],
    sources:[[['Visite du complexe · Alharamain','زيارة المجمع · هيئة الحرمين'],'https://alharamain.gov.sa/public/?module=service_ar&url_title=kiswah-complex']]
  },
  kingGate:{
    name:['Porte King Abdulaziz','باب الملك عبد العزيز'],
    map:'King Abdulaziz Gate, Masjid al-Haram, Makkah',
    story:['La porte King Abdulaziz est un repère côté tour de l’Horloge. Depuis le Fairmont, le parcours d’approche se fait à pied.','باب الملك عبد العزيز معلم جهة برج الساعة. ويكون التوجه من فندق فيرمونت إلى الحرم سيرًا على الأقدام.'],
    visit:['Suivez la sortie piétonne indiquée par l’hôtel, puis les portes ouvertes du Haram. Convenez d’un point de rendez-vous avec votre groupe.','اتّبعوا مخرج المشاة الذي يحدّده الفندق ثم أبواب الحرم المفتوحة. واتفقوا على مكان للقاء مع مجموعتكم.'],
    sources:[[['L’hôtel et le Haram','الفندق والمسجد الحرام'],'https://www.fairmont.com/en/hotels/makkah/makkah-clock-royal-tower/location-contact.html']]
  },
  safa:{
    name:['Safa, départ du sa’i','الصفا، بداية السعي'],
    map:'Al Safa, Masjid al-Haram, Makkah',
    story:['Safa est le point de départ du sa’i. Le premier trajet se termine à Marwa.','الصفا هو نقطة بدء السعي، وينتهي الشوط الأول عند المروة.'],
    visit:['À l’intérieur du Haram, suivez la signalétique vers Safa après le tawaf et les deux rak‘ats.','داخل الحرم اتبعوا اللوحات إلى الصفا بعد الطواف وصلاة الركعتين.'],
    sources:[[['Guide saoudien de la Omra','الدليل السعودي للعمرة'],'https://haj.gov.sa/-/media/Project/HAJJ/Awareness-Guides/UMRAH-VISIT-GUIDE/French/FR-umrah-visit-Guide.pdf']]
  },
  marwa:{
    name:['Marwa, fin du sa’i','المروة، نهاية السعي'],
    map:'Al Marwah, Masjid al-Haram, Makkah',
    story:['Le septième trajet du sa’i se termine à Marwa. La coupe ou le rasage des cheveux marque ensuite la sortie de l’ihram.','ينتهي الشوط السابع من السعي عند المروة، ثم يكون التحلل من الإحرام بالحلق أو التقصير.'],
    visit:['Retrouvez votre groupe au point convenu et suivez les sorties ouvertes pour revenir vers votre hôtel.','التقوا بمجموعتكم في الموقع المتفق عليه، واتبعوا المخارج المفتوحة للعودة إلى الفندق.'],
    sources:[[['Guide saoudien de la Omra','الدليل السعودي للعمرة'],'https://haj.gov.sa/-/media/Project/HAJJ/Awareness-Guides/UMRAH-VISIT-GUIDE/French/FR-umrah-visit-Guide.pdf']]
  },
  hira:{
    name:['Quartier culturel de Hira et exposition de la Révélation','حي حراء الثقافي ومعرض الوحي'],
    map:'Hira Cultural District, Makkah',
    story:['Le Jabal al-Nour abrite la grotte de Hira, associée à la première révélation reçue par le Prophète ﷺ. Au pied du mont, le quartier culturel présente cet épisode et le thème de la Révélation dans un parcours d’exposition.','يضم جبل النور غار حراء المرتبط بنزول الوحي الأول على النبي ﷺ. وعند السفح يقدّم حي حراء الثقافي قصة هذه اللحظة وموضوع الوحي عبر معرض مخصص.'],
    visit:['Le repère conduit à l’exposition au pied du mont. C’est le point de départ le plus pratique en famille pour voir le relief et visiter le musée. La photo montre le Jabal al-Nour et la grotte en hauteur.','يقودكم الرابط إلى المعرض عند السفح، وهو نقطة مناسبة للعائلة لرؤية الجبل وزيارة المعرض. وتُظهر الصورة جبل النور والغار أعلى الجبل.'],
    sources:[[['Exposition de la Révélation','معرض الوحي'],'https://ww.spa.gov.sa/en/N2635808']]
  },
  hiraCave:{
    name:['Grotte de Hira · Jabal al-Nour','غار حراء · جبل النور'],
    map:'21.45737, 39.85920',
    story:['Dans cette grotte du Jabal al-Nour, le Prophète ﷺ se retirait pour méditer. C’est là que l’ange Gabriel (Jibril) lui a transmis la première révélation, en lui demandant de lire.','كان النبي ﷺ يختلي للعبادة في هذا الغار بجبل النور. وفيه نزل عليه جبريل عليه السلام بأول الوحي وقال له: اقرأ.'],
    visit:['Le repère indique la grotte sur le mont. Rejoignez d’abord le quartier culturel en voiture. Pour la montée à pied, renseignez-vous sur l’accès balisé et suivez les consignes sur place. La pente est raide et demande de bonnes chaussures.','يشير الرابط إلى الغار أعلى الجبل. توجّهوا أولًا بالسيارة إلى الحي الثقافي. وللصعود سيرًا استفسروا عن المسار المحدد واتبعوا تعليمات الموقع. الطريق شديد الانحدار ويتطلب أحذية مناسبة.'],
    sources:[[['Histoire de la grotte sur Saudipedia','تاريخ غار حراء على سعوديبيديا'],'https://saudipedia.com/en/ghar-hira'],[['Récit de la première révélation (Al-Bukhari)','حديث بدء الوحي في صحيح البخاري'],'https://sunnah.com/bukhari:3'],[['Guide saoudien de La Mecque','الدليل السعودي لمكة المكرمة'],'https://haj.gov.sa/-/media/Project/HAJJ/Awareness-Guides/Makkah-Guide/French/FR-Makkah-Guide.pdf']]
  },
  quranMuseum:{
    name:['Musée du Saint Coran','متحف القرآن الكريم'],
    map:'Holy Quran Museum, Hira Cultural District, Makkah',
    story:['Le musée du quartier culturel de Hira présente le patrimoine écrit du Coran, notamment des manuscrits, et permet de prolonger la visite de l’exposition de la Révélation.','يعرض متحف حي حراء الثقافي التراث المكتوب للقرآن الكريم، بما فيه المخطوطات، ويكمل زيارة معرض الوحي.'],
    visit:['Faites les deux visites lors du même arrêt au pied du Jabal al-Nour. Consultez les horaires et la billetterie sur place ou avant de partir.','اجمعوا بين الزيارتين في محطة واحدة عند سفح جبل النور. تحققوا من مواعيد الزيارة والتذاكر في الموقع أو قبل الانطلاق.'],
    sources:[[['Présentation du musée par l’agence saoudienne de presse','تقديم المتحف لدى وكالة الأنباء السعودية'],'https://www.spa.gov.sa/en/N2275422']]
  },
  thawr:{
    name:['Jabal Thawr · secteur du mont','جبل ثور · محيط الجبل'],
    map:'Jabal Thawr, Makkah',
    story:['Au sud de La Mecque, le Jabal Thawr abrite le refuge du Prophète ﷺ et d’Abou Bakr lors de leur départ vers Médine pendant l’Hégire.','يقع جبل ثور جنوب مكة، ويضم الغار الذي لجأ إليه النبي ﷺ وأبو بكر في طريقهما إلى المدينة أثناء الهجرة.'],
    visit:['Utilisez ce repère pour rejoindre le secteur du mont. Faites confirmer localement l’accès et un lieu d’arrêt autorisé avant d’emprunter le chemin de la grotte.','استخدموا هذا الموقع للتوجه إلى محيط الجبل. استفسروا محليًا عن الطريق ومكان التوقف المسموح به قبل سلوك طريق الغار.'],
    sources:[[['Histoire de la grotte de Thawr','تاريخ غار ثور'],'https://saudipedia.com/en/ghar-thawr']]
  },
  thawrCave:{
    name:['Grotte de Thawr · refuge de l’Hégire','غار ثور · ملجأ الهجرة'],
    map:'21.37712, 39.84982',
    story:['Le Prophète ﷺ et Abou Bakr se sont réfugiés ici pendant l’Hégire. Le Coran évoque les deux hommes dans la grotte au verset 9:40. La toile d’araignée est rapportée dans certains récits de la Sîra. L’authenticité de ce détail fait débat.','لجأ النبي ﷺ وأبو بكر رضي الله عنه إلى هذا الغار أثناء الهجرة. ويذكر القرآن وجودهما فيه في الآية 40 من سورة التوبة. وتَرِد قصة نَسْج العنكبوت في بعض روايات السيرة، وقد اختلف العلماء في ثبوتها.'],
    visit:['Le repère indique la grotte en hauteur. Après l’arrivée dans le secteur du Jabal Thawr, vérifiez sur place si la montée à pied est accessible. La pente est raide. Vous pouvez aussi découvrir le récit depuis le pied du mont.','يشير الرابط إلى الغار أعلى الجبل. بعد الوصول إلى محيط جبل ثور، استفسروا عن إمكانية الصعود سيرًا. الطريق شديد الانحدار. ويمكن سرد قصة الغار عند السفح أيضًا.'],
    sources:[[['Coran · At-Tawba 9:40','القرآن الكريم · التوبة 40'],'https://quran.com/9/40'],[['Guide saoudien de La Mecque','الدليل السعودي لمكة المكرمة'],'https://haj.gov.sa/-/media/Project/HAJJ/Awareness-Guides/Makkah-Guide/French/FR-Makkah-Guide.pdf'],[['Récits et avis sur la toile d’araignée','الروايات والآراء في قصة نَسْج العنكبوت'],'https://archive-1446.islamqa.info/index.php/en/answers/27224/overnight-stay-of-the-prophet-peace-and-blessings-of-allaah-be-upon-him-and-abu-bakr-in-the-cave-of-thawr']]
  },
  mina:{
    name:['Mina, la vallée des pèlerins','منى، وادي الحجاج'],
    map:'Mina Tent City, Makkah',
    story:['Mina est l’un des trois lieux saints parcourus pendant le Hajj. Les campements de la vallée accueillent les pèlerins aux jours prévus pour ce rite. Le secteur des Jamarat, où s’effectue la lapidation rituelle pendant le Hajj, est associé à Mina.','منى أحد المشاعر الثلاثة التي يمر بها الحاج. وتستقبل مخيماتها الحجاج في أيام المناسك، وفيها منطقة الجمرات التي يُؤدّى فيها رمي الجمرات خلال الحج.'],
    visit:['Prévoyez un passage par les voies ouvertes. Un guide peut montrer les différentes zones depuis un endroit public et expliquer comment Mina s’inscrit dans la succession des lieux du Hajj.','خطّطوا للمرور عبر الطرق المفتوحة. ويمكن لمرشد شرح أقسام الوادي من مكان عام وموقع منى في تسلسل مناسك الحج.'],
    sources:[[['Les lieux du Hajj','المشاعر المقدسة'],'https://saudipedia.com/en/holy-sites']]
  },
  bayah:{
    name:['Mosquée Al-Bay‘ah · pactes d’Aqaba','مسجد البيعة · بيعتا العقبة'],
    map:'Al Bayah Mosque, Mina, Makkah',
    story:['Près de Jamrat al-Aqaba à Mina, cette mosquée commémore le pacte conclu par le Prophète ﷺ avec des habitants de Médine avant l’Hégire. L’édifice remonte à l’époque du calife abbasside Abou Ja‘far al-Mansour.','يقع المسجد قرب جمرة العقبة في منى، ويخلّد بيعة أهل المدينة للنبي ﷺ قبل الهجرة. ويرجع بناء المسجد إلى عهد الخليفة العباسي أبي جعفر المنصور.'],
    visit:['Associez ce repère à la visite de Mina si les voies du secteur sont ouvertes. Il permet de relier les pactes d’Aqaba au récit de l’Hégire découvert à Quba et à Thawr.','أضيفوا هذا الموقع إلى زيارة منى إن كانت الطرق المؤدية إليه مفتوحة. وهو يربط بين بيعتَي العقبة وقصة الهجرة التي تتعرّفون إليها في قباء وثور.'],
    sources:[[['Histoire de la mosquée Al-Bay‘ah','تاريخ مسجد البيعة'],'https://saudipedia.com/en/al-bay%22ah-mosque']]
  },
  arafat:{
    name:['Arafat et Jabal al-Rahma','عرفات وجبل الرحمة'],
    map:'Jabal Al Rahmah, Arafat, Makkah',
    story:['La plaine d’Arafat accueille le stationnement rituel du 9 de Dhul-Hijjah, une étape centrale du Hajj. Le mont de la Miséricorde, Jabal al-Rahma, sert de repère visuel au milieu de cette vaste zone.','تحتضن ساحة عرفات الوقوف في التاسع من ذي الحجة، وهو من أهم مراحل الحج. ويُعد جبل الرحمة معلمًا بارزًا في هذه المنطقة الواسعة.'],
    visit:['Si vous choisissez une seule halte pour comprendre les lieux du Hajj, commencez ici. Le repère vous mène au secteur du mont, d’où vous pouvez observer la plaine.','إذا اخترتم محطة واحدة للتعرّف إلى المشاعر، فابدؤوا هنا. يقودكم الرابط إلى منطقة الجبل التي تتيح مشاهدة ساحة عرفات.'],
    sources:[[['Les lieux du Hajj','المشاعر المقدسة'],'https://saudipedia.com/en/holy-sites']]
  },
  muzdalifah:{
    name:['Muzdalifah, entre Arafat et Mina','مزدلفة، بين عرفات ومنى'],
    map:'Al Mashar Al Haram Mosque, Muzdalifah, Makkah',
    story:['Pendant le Hajj, les pèlerins quittent Arafat pour Muzdalifah, puis poursuivent vers Mina. La mosquée Al-Mash‘ar al-Haram sert de repère pour comprendre cette étape du trajet.','ينتقل الحجاج من عرفات إلى مزدلفة ثم يواصلون إلى منى. ويشكّل مسجد المشعر الحرام معلمًا لفهم هذه المرحلة من مسار الحج.'],
    visit:['Incluez ce passage dans la boucle Mina–Arafat–Muzdalifah. Utilisez le repère de la mosquée pour situer la zone et adaptez votre arrêt aux accès du jour.','أدرجوا المرور بمزدلفة ضمن جولة منى وعرفات ومزدلفة. استخدموا موقع المسجد لتحديد المنطقة، وعدّلوا التوقف بحسب الطرق المتاحة.'],
    sources:[[['Les lieux du Hajj','المشاعر المقدسة'],'https://saudipedia.com/en/holy-sites']]
  },
  hudaybiyyah:{
    name:['Al-Hudaybiyyah, secteur d’Al-Shumaisi','الحديبية، منطقة الشميسي'],
    map:'Al Hudaybiyah Mosque, Ash Shumaisi, Makkah',
    story:['À l’ouest de La Mecque, le secteur d’Al-Hudaybiyyah rappelle le traité conclu avec les Quraysh en l’an 6 de l’Hégire. La mosquée historique sert de repère pour évoquer cet épisode entre Médine et La Mecque.','تذكّر منطقة الحديبية غرب مكة بالصلح الذي عُقد مع قريش في السنة السادسة للهجرة. ويُستخدم المسجد التاريخي معلمًا لشرح هذا الحدث في العلاقات بين المدينة ومكة.'],
    visit:['Prévoyez une halte sur un trajet entre La Mecque et Djeddah si le chemin est ouvert. Le repère correspond au secteur de la mosquée. Les abords permettent de raconter l’histoire du traité.','يمكن التوقف في الطريق بين مكة وجدة إذا كان الوصول متاحًا. يشير الرابط إلى منطقة المسجد، ويمكن شرح قصة الصلح في محيطه.'],
    sources:[[['Mosquée historique d’Al-Hudaybiyyah','مسجد الحديبية التاريخي'],'https://www.spa.gov.sa/w1153114']]
  },
  babMakkah:{
    name:['Bab Makkah, entrée d’Al-Balad','باب مكة، مدخل البلد'],
    map:'Bab Makkah, Al Balad, Jeddah',
    story:['Bab Makkah rappelle le passage des pèlerins à travers Djeddah avant leur départ vers les villes saintes. Le quartier historique d’Al-Balad, classé à l’UNESCO, s’est développé autour de commerces, de mosquées et de maisons du port de la mer Rouge.','يذكّر باب مكة بعبور الحجاج جدة قبل التوجه إلى المدن المقدسة. ونشأ حي البلد التاريخي المدرج لدى اليونسكو حول أسواق ومساجد وبيوت ميناء البحر الأحمر.'],
    visit:['Rejoignez le quartier en voiture, puis poursuivez les ruelles à pied jusqu’à la mosquée Al-Shafi‘i et à la maison Nassif. La photo illustre l’architecture d’Al-Balad.','توجّهوا إلى الحي بالسيارة ثم أكملوا سيرًا في الأزقة إلى مسجد الشافعي وبيت نصيف. وتوضّح الصورة طراز العمارة في البلد.'],
    sources:[[['Al-Balad à l’UNESCO','جدة التاريخية لدى اليونسكو'],'https://whc.unesco.org/en/list/1361'],[['Parcours historique du Hajj','مسار الحج التاريخي'],'https://www.spa.gov.sa/en/N2475725']]
  },
  shafii:{
    name:['Mosquée Al-Shafi‘i','مسجد الشافعي'],
    map:'Al Shafii Mosque, Al Balad, Jeddah',
    story:['Al-Shafi‘i figure parmi les anciennes mosquées du quartier historique. Sa situation au milieu des ruelles et des commerces montre comment les lieux de culte s’inséraient dans la vie du port.','مسجد الشافعي من المساجد القديمة في جدة التاريخية. ويبيّن موقعه بين الأزقة والأسواق كيف كانت المساجد جزءًا من الحياة اليومية في المدينة المينائية.'],
    visit:['Arrêtez-vous devant la mosquée en chemin vers la maison Nassif. Si la visite intérieure est possible, suivez les indications sur place et les horaires de prière.','توقفوا عند المسجد في طريقكم إلى بيت نصيف. وإذا كانت الزيارة الداخلية متاحة، فاتّبعوا إرشادات المكان وراعوا أوقات الصلاة.'],
    sources:[[['Circuit historique officiel à Djeddah','جولة جدة التاريخية'],'https://book.visitsaudi.com/product/8c482ad2-62e0-4b89-9855-61e19d12539c?locale=en']]
  },
  nassif:{
    name:['Maison Nassif et ruelles commerçantes','بيت نصيف والأزقة التجارية'],
    map:'Nassif House Museum, Al Balad, Jeddah',
    story:['La maison Nassif appartient au patrimoine bâti de la vieille ville. Elle permet de comprendre le rôle des grandes maisons de marchands, les façades traditionnelles et l’organisation des ruelles autour du commerce.','بيت نصيف من المباني التراثية في المدينة القديمة. وتساعد زيارته على فهم دور بيوت التجار الكبرى والواجهات التقليدية وكيف نظّمت الأسواق حركة الأزقة.'],
    visit:['Marchez entre la maison et les ruelles du souk Al-Alawi. Même depuis la rue, l’arrêt donne un aperçu des formes d’habitat qui font la valeur historique du quartier.','تجوّلوا بين البيت وأزقة سوق العلوي. وتكشف المشاهدة من الشارع جانبًا من طراز البناء الذي يميّز الحي التاريخي.'],
    sources:[[['Parcours historique du Hajj','مسار الحج التاريخي'],'https://www.spa.gov.sa/en/N2475725']]
  },
  teamlab:{
    name:['teamLab Borderless, Al-Balad','تيم لاب بوردرلس في البلد'],
    map:'teamLab Borderless Jeddah, Culture Square, Historic Jeddah',
    story:['Installée à Culture Square, cette exposition d’art numérique propose des projections et des installations immersives. Elle constitue un complément contemporain à une visite de l’architecture et des ruelles anciennes d’Al-Balad.','يقع معرض الفن الرقمي في ساحة الثقافة، ويقدّم عروضًا ضوئية وتجارب غامرة. وهو محطة معاصرة تكمل زيارة عمارة البلد وأزقته القديمة.'],
    visit:['Pendant la fermeture du musée, Culture Square reste un repère pour terminer la promenade dans Al-Balad. Reconsultez l’annonce officielle à l’approche de votre voyage.','خلال إغلاق المتحف، تبقى ساحة الثقافة معلمًا لاختتام جولة البلد. راجعوا الإعلان الرسمي عند اقتراب موعد السفر.'],
    sources:[[['Statut officiel de teamLab','الحالة الرسمية لتيم لاب'],'https://teamlab-jeddah.com/en']]
  },
  tayebat:{
    name:['Musée international Al-Tayebat','متحف مدينة الطيبات العالمية'],
    map:'Al Taybat International City Museum, Jeddah',
    story:['Le musée présente l’histoire de Djeddah et le patrimoine saoudien dans un ensemble inspiré de l’architecture du Hedjaz. Il aide à reconnaître des éléments architecturaux que l’on retrouve ensuite dans la vieille ville.','يعرض المتحف تاريخ جدة والتراث السعودي في مبانٍ مستوحاة من العمارة الحجازية. وتساعد زيارته على التعرّف إلى عناصر معمارية تظهر أيضًا في البلد التاريخية.'],
    visit:['Prévoyez une visite séparée d’Al-Balad et vérifiez les horaires avant de prendre la voiture. Si vous voyagez avec des enfants, choisissez quelques collections plutôt qu’un long parcours.','خصّصوا زيارة منفصلة عن البلد، وتحقّقوا من أوقات العمل قبل التحرك. ومع الأطفال، يمكن اختيار عدد محدود من القاعات.'],
    sources:[[['Guide officiel de Djeddah','الدليل الرسمي لجدة'],'https://www.visitsaudi.com/content/dam/documents/en-new-jeddah-guide.pdf']]
  },
  islamicArts:{
    name:['Maison des arts islamiques','دار الفنون الإسلامية'],
    map:'House of Islamic Arts, Jeddah Park, Jeddah',
    story:['Ce musée de Djeddah présente des objets d’art issus de plusieurs régions du monde islamique, dont des manuscrits, des céramiques et des textiles. Il permet de découvrir comment les formes et les techniques ont circulé entre ces régions.','يعرض هذا المتحف في جدة قطعًا فنية من مناطق متعددة في العالم الإسلامي، منها مخطوطات وخزف ومنسوجات. وتتيح الزيارة التعرّف إلى انتقال الأشكال والأساليب الفنية بين هذه المناطق.'],
    visit:['Le musée se trouve à Jeddah Park. Prévoyez cette halte sur une sortie en voiture et vérifiez les horaires auprès du musée.','يقع المتحف في جدة بارك. اجعلوه محطة في جولة بالسيارة، وتحققوا من ساعات الزيارة لدى المتحف.'],
    sources:[[['Musée sur Visit Saudi','المتحف على روح السعودية'],'https://www.visitsaudi.com/en/jeddah/attractions/house-of-islamic-art'],[['Collections sur Saudipedia','المجموعات على سعوديبيديا'],'https://saudipedia.com/en/house-of-islamic-arts-in-jeddah']]
  },
  corniche:{
    name:['Corniche et front de mer de Djeddah','كورنيش جدة والواجهة البحرية'],
    map:'Jeddah Waterfront, Jeddah',
    story:['Le front de mer de Djeddah permet de découvrir la ville tournée vers la mer Rouge. Les promenades aménagées de la corniche offrent une sortie différente, à la suite du quartier historique ou d’une visite de musée.','تُظهر الواجهة البحرية وجه جدة المطل على البحر الأحمر. وتتيح ممشيات الكورنيش نزهة مختلفة بعد زيارة الحي التاريخي أو أحد المتاحف.'],
    visit:['Pour une sortie en famille, rejoignez un arrêt de la corniche en voiture, puis marchez au bord de l’eau. La fin d’après-midi se prête bien à la promenade et à un arrêt à la mosquée Al-Rahma.','للخروج مع العائلة، توجّهوا إلى إحدى نقاط الكورنيش بالسيارة ثم تمشّوا على الساحل. ويمكن الجمع آخر النهار بين النزهة وزيارة مسجد الرحمة.'],
    sources:[[['Guide officiel de Djeddah','الدليل الرسمي لجدة'],'https://www.visitsaudi.com/content/dam/documents/en-new-jeddah-guide.pdf']]
  },
  rahma:{
    name:['Mosquée Al-Rahma, la mosquée flottante','مسجد الرحمة، المسجد العائم'],
    map:'Al Rahma Floating Mosque, Jeddah',
    story:['La mosquée Al-Rahma est construite au bord de la mer Rouge. Son implantation au-dessus de l’eau explique le surnom de « mosquée flottante », particulièrement évocateur à marée haute.','أُقيم مسجد الرحمة على ساحل البحر الأحمر. ويمنحه موقعه فوق الماء مظهرًا يوحي بأنه عائم، ويظهر ذلك أكثر عند ارتفاع المد.'],
    visit:['C’est une halte à associer à la corniche nord. Faites le tour des abords accessibles et, si les conditions le permettent, entrez pour prier.','يمكن جمع هذه المحطة مع جولة الكورنيش الشمالي. تجوّلوا في المحيط المتاح، وادخلوا للصلاة إن تيسّر ذلك.'],
    sources:[[['Présentation officielle','نبذة رسمية'],'https://my.gov.sa/en/content/tourism']]
  },
  aquarium:{
    name:['Fakieh Aquarium','فقيه أكواريوم'],
    map:'Fakieh Aquarium, Jeddah',
    story:['Sur la corniche nord, l’aquarium présente des espèces marines dont des requins. Son tunnel sous-marin permet de les observer depuis plusieurs angles. C’est une sortie adaptée aux enfants qui aiment la mer.','يعرض الأكواريوم على الكورنيش الشمالي كائنات بحرية بينها أسماك القرش. ويتيح النفق تحت الماء رؤيتها من زوايا متعددة، وهو نشاط مناسب للأطفال محبي البحر.'],
    visit:['Regroupez l’aquarium et la corniche dans la même sortie. Consultez les horaires et la billetterie avant de vous déplacer.','يمكن جمع الأكواريوم والكورنيش في جولة واحدة. تحقّقوا من المواعيد والتذاكر قبل الانطلاق.'],
    sources:[[['Présentation de l’aquarium','نبذة عن الأكواريوم'],'https://www.visitsaudi.com/en/jeddah/attractions/explore-fakieh-aquarium']]
  },
  baylasun:{
    name:['Bay La Sun, King Abdullah Economic City','البيلسان، مدينة الملك عبد الله الاقتصادية'],
    map:'Bay La Sun Marina, King Abdullah Economic City',
    story:['Au nord de Djeddah, cette marina se trouve dans la ville nouvelle de King Abdullah Economic City, sur la mer Rouge. Le quartier réunit un front de mer, des cafés et des espaces aménagés autour des bateaux.','يقع المرسى شمال جدة، في مدينة الملك عبد الله الاقتصادية على البحر الأحمر. ويضم حي البيلسان ممشى بحريًا ومقاهي ومساحات منظّمة حول المرسى.'],
    visit:['Choisissez cette halte pour une pause en route vers Rabigh ou Médine. Vérifiez les conditions d’accès au secteur avant de vous y engager.','اختاروا المحطة لاستراحة في الطريق إلى رابغ أو المدينة. تحقّقوا من شروط الدخول إلى المنطقة قبل التوجّه إليها.'],
    sources:[[['Bay La Sun, informations locales','معلومات حي البيلسان'],'https://www.kaec.net/en/live-2/']]
  },
  rabigh:{
    name:['Corniche de Rabigh','كورنيش رابغ'],
    map:'Rabigh Corniche, Rabigh, Saudi Arabia',
    story:['Rabigh se trouve sur la mer Rouge entre Djeddah et la région de Médine. Sa corniche offre un contact direct avec le littoral au cours d’un trajet qui comporte de longues portions routières.','تقع رابغ على البحر الأحمر بين جدة ومنطقة المدينة المنورة. وتتيح كورنيشها التوقف عند الساحل وسط رحلة تتخللها مسافات طويلة على الطريق.'],
    visit:['Utilisez la corniche comme halte courte pour marcher et reprendre la route. Si vous avez prévu Yanbu, gardez plus de temps pour son quartier historique.','استفيدوا من الكورنيش لاستراحة قصيرة قبل متابعة الطريق. وإذا كانت ينبع ضمن البرنامج فخصّصوا وقتًا أطول لحَيّها التاريخي.'],
    sources:[[['Présentation de Rabigh','نبذة عن محافظة رابغ'],'https://saudipedia.com/en/rabigh-governorate']]
  },
  yanbu:{
    name:['Yanbu Al-Balad, quartier historique','ينبع البلد، الحي التاريخي'],
    map:'Yanbu Historic Area, Yanbu Al Balad',
    story:['Yanbu est un port de la mer Rouge. Dans son ancien quartier, les ruelles et les bâtiments restaurés permettent d’évoquer les échanges maritimes et la vie de ce port, dans un cadre différent d’Al-Balad à Djeddah.','ينبع ميناء على البحر الأحمر. وفي حيها القديم تتيح الأزقة والمباني المرمّمة التعرّف إلى التجارة البحرية وحياة الميناء، في أجواء تختلف عن جدة التاريخية.'],
    visit:['Prévoyez une vraie halte avant de prendre la route vers Médine. L’étape par Yanbu allonge le trajet par rapport à l’itinéraire direct Djeddah–Médine.','خصّصوا وقتًا لزيارة الحي قبل متابعة الطريق إلى المدينة. المرور بينبع يطيل الرحلة مقارنة بالمسار المباشر بين جدة والمدينة.'],
    sources:[[['Quartier historique de Yanbu','المنطقة التاريخية في ينبع'],'https://www.visitsaudi.com/en/destinations/yanbu/attractions/yanbu-historic-area']]
  }
};

const travelRoutes = {
  medinaAirport:{
    title:['Aéroport de Médine → Grand Millennium Al Haram','مطار المدينة ← فندق جراند ميلينيوم الحرم'],
    intro:['Rejoignez le bâtiment 109, rue Abi Ubaydah bin Al-Jarrah. Confirmez la dépose avec la réception.','توجّهوا إلى المبنى 109 في شارع أبي عبيدة بن الجراح. أكّدوا نقطة الإنزال مع الاستقبال.'],
    mode:'driving',stops:['airport','millenniumTaiba']
  },
  medinaHistory:{
    title:['Médine historique en voiture','جولة معالم المدينة بالسيارة'],
    intro:['Un circuit entre le centre, Quba et les lieux associés au Fossé et à Uhud. Chaque arrêt éclaire un épisode de l’histoire de Médine.','جولة بين وسط المدينة وقباء ومعالم الخندق وأُحد. وتوضح كل محطة جانبًا من تاريخ المدينة.'],
    mode:'driving',stops:['millenniumTaiba','quba','qiblatayn','trench','uhud']
  },
  medinaMosqueWalk:{
    title:['Grand Millennium Al Haram → Mosquée du Prophète à pied','فندق جراند ميلينيوم الحرم ← المسجد النبوي سيرًا'],
    intro:['Rejoignez l’esplanade à pied depuis l’hôtel. Pour la Rawda, suivez le rendez-vous affiché dans Nusuk.','توجّهوا سيرًا من الفندق إلى الساحات. ولزيارة الروضة اتبعوا نقطة التجمع في نسك.'],
    mode:'walking',stops:['millenniumTaiba','nabawi']
  },
  medinaCenter:{
    title:['Boucle à pied depuis le Grand Millennium Al Haram','جولة مشي ذهابًا وإيابًا من جراند ميلينيوم الحرم'],
    intro:['Partez de l’hôtel vers Al-Ghamamah, le musée de la Sîra et la mosquée du Prophète, puis revenez à l’hôtel. Ajustez l’ordre au créneau Nusuk de la Rawda.','انطلقوا من الفندق إلى مسجد الغمامة ومتحف السيرة والمسجد النبوي ثم عودوا إلى الفندق. عدّلوا الترتيب حسب موعد الروضة في نسك.'],
    mode:'walking',stops:['millenniumTaiba','ghamama','sira','nabawi','millenniumTaiba']
  },
  medinaQubaFriday:{
    title:['Grand Millennium Al Haram → Quba → Al-Jumu‘ah','جراند ميلينيوم الحرم ← قباء ← مسجد الجمعة'],
    intro:['Retrouvez dans l’ordre deux haltes de l’arrivée du Prophète ﷺ à Médine, de Quba au lieu de la prière du vendredi.','زوروا بالترتيب محطتين من وصول النبي ﷺ إلى المدينة، من قباء إلى موضع صلاة الجمعة.'],
    mode:'driving',stops:['millenniumTaiba','quba','jumua']
  },
  medinaUhud:{
    title:['Al-Jumu‘ah → Deux Qiblas → Fossé → Uhud','مسجد الجمعة ← القبلتان ← الخندق ← أُحد'],
    intro:['Continuez par les Deux Qiblas et le secteur du Fossé. Le dernier arrêt vous mène aux abords des martyrs d’Uhud.','تابعوا إلى مسجد القبلتين ومنطقة الخندق، ثم اختتموا الجولة عند موقع شهداء أُحد.'],
    mode:'driving',stops:['jumua','qiblatayn','trench','baniHaram','uhud']
  },
  medinaBadr:{
    title:['Aller-retour Médine → Badr','المدينة ← بدر والعودة'],
    intro:['Une sortie depuis Médine pour découvrir Badr et revenir à votre point de départ. Ce circuit peut se faire pendant votre séjour à Médine, avant le départ pour la Omra.','جولة من المدينة للتعرّف إلى بدر والعودة إلى نقطة البداية. يمكن القيام بها أثناء الإقامة في المدينة وقبل التوجه للعمرة.'],
    mode:'driving',stops:['millenniumTaiba','badrMosque','badrMartyrs','millenniumTaiba']
  },
  makkahHistory:{
    title:['Hira et Thawr depuis le Fairmont','حراء وثور انطلاقًا من فيرمونت'],
    intro:['Deux haltes pour relier la première révélation et l’Hégire. La voiture vous mène aux secteurs des deux montagnes.','محطتان تربطان بين نزول الوحي الأول والهجرة. توصل السيارة إلى منطقتَي الجبلين.'],
    mode:'driving',stops:['fairmont','hira','thawr']
  },
  makkahHajj:{
    title:['Les lieux du Hajj en voiture','جولة المشاعر المقدسة بالسيارة'],
    intro:['Circuit du Fairmont vers Mina, Arafat puis Muzdalifah. Un guide peut expliquer les rites du Hajj à chaque arrêt.','جولة من فيرمونت إلى منى ثم عرفات ومزدلفة. يمكن لمرشد شرح مناسك الحج في كل محطة.'],
    mode:'driving',stops:['fairmont','mina','arafat','muzdalifah']
  },
  globalHira:{
    title:['Fairmont → quartier culturel de Hira en voiture','فيرمونت ← حي حراء الثقافي بالسيارة'],
    mode:'driving',stops:['fairmont','hira']
  },
  globalThawr:{
    title:['Fairmont → secteur du Jabal Thawr en voiture','فيرمونت ← محيط جبل ثور بالسيارة'],
    mode:'driving',stops:['fairmont','thawr']
  },
  globalHolySites:{
    title:['Fairmont → Arafat → Muzdalifah → Mina et Al-Bay‘ah','فيرمونت ← عرفات ← مزدلفة ← منى ومسجد البيعة'],
    mode:'driving',stops:['fairmont','arafat','muzdalifah','mina','bayah']
  },
  globalHolySitesThawr:{
    title:['Variante avec le Jabal Thawr','المسار مع جبل ثور'],
    intro:['Rejoignez le secteur du Jabal Thawr, puis continuez vers Arafat, Muzdalifah et Mina.','توجّهوا إلى محيط جبل ثور، ثم تابعوا نحو عرفات ومزدلفة ومنى.'],
    mode:'driving',stops:['fairmont','thawr','arafat','muzdalifah','mina']
  },
  globalHaramWalk:{
    title:['Fairmont → porte King Abdulaziz à pied','فيرمونت ← باب الملك عبد العزيز سيرًا'],
    mode:'walking',stops:['fairmont','kingGate']
  },
  jeddahOld:{
    title:['Al-Balad à pied depuis Bab Makkah','جولة البلد سيرًا من باب مكة'],
    intro:['Laissez la voiture près du quartier historique. Traversez les ruelles à pied jusqu’à Culture Square. Consultez la fiche teamLab pour vérifier sa réouverture.','اتركوا السيارة قرب جدة التاريخية. تجولوا في الأزقة سيرًا حتى ساحة الثقافة، وراجعوا بطاقة تيم لاب للتحقق من إعادة افتتاحه.'],
    mode:'walking',stops:['babMakkah','shafii','nassif','teamlab']
  },
  jeddahCoast:{
    title:['Musée et corniche en voiture','المتحف والكورنيش بالسيارة'],
    intro:['Reliez Al-Tayebat, l’aquarium, le front de mer et la mosquée flottante. Les étapes en bord de mer peuvent se faire séparément.','اربطوا بين متحف الطيبات والأكواريوم والواجهة البحرية ومسجد الرحمة. ويمكن زيارة محطات الساحل كلٌّ على حدة.'],
    mode:'driving',stops:['tayebat','aquarium','corniche','rahma']
  },
  jeddahArts:{
    title:['Al-Balad → Maison des arts islamiques','البلد ← دار الفنون الإسلامية'],
    intro:['Prolongez la visite du vieux Djeddah par les collections du musée à Jeddah Park.','أكملوا زيارة جدة التاريخية بجولة في مجموعات المتحف في جدة بارك.'],
    mode:'driving',stops:['babMakkah','islamicArts']
  },
  medinaMakkah:{
    title:['Médine → La Mecque par le miqat','المدينة ← مكة عبر الميقات'],
    intro:['Trajet routier vers La Mecque avec arrêt à Dhul Hulayfah. À choisir le jour de la Omra si vous souhaitez rejoindre directement le Fairmont après le miqat.','مسار بالسيارة إلى مكة مع التوقف في ذي الحليفة. اختاروه يوم العمرة إذا أردتم التوجه مباشرةً إلى فيرمونت بعد الميقات.'],
    mode:'driving',stops:['millenniumTaiba','miqat','fairmont']
  },
  medinaBadrMakkah:{
    title:['Médine → La Mecque via Badr','المدينة ← مكة مرورًا ببدر'],
    intro:['Détour historique vers Badr après Dhul Hulayfah, avec deux arrêts distincts. Si vous êtes en ihram pour la Omra, cet état se poursuit pendant la visite. Vous pouvez aussi visiter Badr sur un autre trajet et garder le départ en ihram plus direct.','مسار تاريخي يمر ببدر بعد ذي الحليفة ويشمل محطتين فيها. إذا أحرمتم للعمرة، يستمر الإحرام أثناء الزيارة. ويمكن زيارة بدر في رحلة أخرى واختيار المسار الأقرب عند التوجه للعمرة.'],
    mode:'driving',stops:['millenniumTaiba','miqat','badrMosque','badrMartyrs','fairmont']
  },
  jeddahMedina:{
    title:['Djeddah → Médine directement','جدة ← المدينة مباشرةً'],
    intro:['Trajet principal entre les deux villes. Les versions suivantes ajoutent une pause sur le littoral ou un détour culturel et historique.','المسار الأساسي بين المدينتين. وتضيف الخيارات التالية استراحة ساحلية أو جولة تاريخية وثقافية.'],
    mode:'driving',stops:['corniche','millenniumTaiba']
  },
  jeddahRabighMedina:{
    title:['Djeddah → Médine via Bay La Sun et Rabigh','جدة ← المدينة عبر البيلسان ورابغ'],
    intro:['Deux propositions de halte sur la côte de la mer Rouge. Vous pouvez ouvrir l’un des repères séparément pour ne garder qu’un arrêt.','محطتان مقترحتان على ساحل البحر الأحمر. يمكن فتح موقع إحداهما وحده إذا اخترتم التوقف مرة واحدة.'],
    mode:'driving',stops:['corniche','baylasun','rabigh','millenniumTaiba']
  },
  jeddahYanbuMedina:{
    title:['Djeddah → Médine via Yanbu','جدة ← المدينة مرورًا بينبع'],
    intro:['Variante côtière avec passage par Rabigh et visite du vieux Yanbu. Prévoyez ce détour si vous voulez prendre le temps de découvrir le port avant de rejoindre Médine.','مسار ساحلي يمر برابغ ثم ينبع البلد. اختاروا هذا المسار إذا أردتم تخصيص وقت للتعرّف إلى الميناء قبل التوجه للمدينة.'],
    mode:'driving',stops:['corniche','rabigh','yanbu','millenniumTaiba']
  },
  jeddahBadrMedina:{
    title:['Djeddah → Médine via Badr','جدة ← المدينة مرورًا ببدر'],
    intro:['Une autre occasion de visiter Badr sur la route de Médine. Les repères de la mosquée Al-Arish et du secteur des martyrs sont réunis dans le même trajet.','فرصة أخرى لزيارة بدر في الطريق إلى المدينة. يضم المسار مسجد العريش ومنطقة شهداء بدر في الجولة نفسها.'],
    mode:'driving',stops:['corniche','badrMosque','badrMartyrs','millenniumTaiba']
  },
  makkahJeddah:{
    title:['La Mecque → Djeddah via Al-Hudaybiyyah','مكة ← جدة عبر الحديبية'],
    intro:['Depuis le Fairmont, faites une halte à Al-Hudaybiyyah, puis rejoignez le vieux Djeddah par Bab Makkah.','انطلقوا من فيرمونت وتوقفوا في الحديبية، ثم توجّهوا إلى جدة التاريخية عند باب مكة.'],
    mode:'driving',stops:['fairmont','hudaybiyyah','babMakkah']
  }
};

const globalJourney = [
  {
    title:['Arrivée à Médine · le centre spirituel','الوصول إلى المدينة · وسط المدينة'],
    intro:['Depuis l’aéroport, rejoignez le Grand Millennium Al Haram. Al-Ghamamah, le musée de la Sîra et la mosquée du Prophète se visitent à pied depuis l’hôtel. Ajustez l’ordre au créneau Nusuk de la Rawda.','من المطار توجّهوا إلى فندق جراند ميلينيوم الحرم. زوروا الغمامة ومتحف السيرة والمسجد النبوي سيرًا من الفندق. عدّلوا الترتيب حسب موعد الروضة في نسك.'],
    stops:['airport','millenniumTaiba','ghamama','sira','nabawi','ijabah'],routes:['medinaAirport','medinaCenter','medinaMosqueWalk']
  },{
    title:['Médine historique · Quba, le Fossé et Uhud','معالم المدينة التاريخية · قباء والخندق وأُحد'],
    intro:['Commencez par Quba, fondée par le Prophète ﷺ, puis Al-Jumu‘ah. Regroupez les Deux Qiblas, les Sept Mosquées et Bani Haram dans la partie ouest. Terminez à Uhud, au nord, avec le site des martyrs.','ابدؤوا بقباء الذي أسّسه النبي ﷺ، ثم زُوروا مسجد الجمعة. اجمعوا مسجد القبلتين والمساجد السبعة ومسجد بني حرام غربًا، واختتموا عند أُحد شمالًا بزيارة منطقة الشهداء.'],
    stops:['quba','jumua','qiblatayn','trench','baniHaram','uhud'],routes:['medinaQubaFriday','medinaUhud']
  },{
    title:['Départ de Médine · le miqat, Badr et le Fairmont','مغادرة المدينة · الميقات وبدر وفندق فيرمونت'],
    intro:['Partez tôt et arrêtez-vous à Dhul Hulayfah pour entrer en ihram. À Badr, découvrez la mosquée Al-Arish puis le site de la bataille et des martyrs avant le Fairmont. Pour avoir plus de temps à Badr, faites l’aller-retour depuis Médine un autre jour, puis rejoignez le Fairmont directement après le miqat le jour de la Omra.','انطلقوا مبكرًا وتوقفوا في ذي الحليفة للإحرام. وفي بدر زوروا مسجد العريش ثم موقع الغزوة والشهداء قبل الوصول إلى فيرمونت. ولزيارة بدر بتأنٍّ، يمكن الذهاب إليها والعودة إلى المدينة في يوم آخر، ثم التوجه من الميقات مباشرة إلى فيرمونت يوم العمرة.'],
    stops:['millenniumTaiba','miqat','badrMosque','badrMartyrs','fairmont'],routes:['medinaBadrMakkah','medinaBadr','medinaMakkah']
  },{
    title:['Arrivée à La Mecque · la Omra','الوصول إلى مكة · العمرة'],
    intro:['Depuis le Fairmont, rejoignez à pied l’esplanade puis une porte ouverte du Haram. Faites le tawaf à la Kaaba, priez les deux rak‘ats, puis faites le sa’i de Safa à Marwa. Le parcours de la Omra vous accompagne pour les rites et les compteurs.','من فيرمونت توجّهوا سيرًا إلى ساحات الحرم ثم إلى أحد الأبواب المفتوحة. طوفوا حول الكعبة وصلّوا الركعتين ثم اسعوا من الصفا إلى المروة. يرافقكم مسار العمرة بالمناسك والعدّادات.'],
    stops:['kingGate','haram','safa','marwa'],routes:['globalHaramWalk'],guide:true
  },{
    title:['La Mecque · Hira et la première Révélation','مكة · حراء ونزول الوحي الأول'],
    intro:['Depuis le Fairmont, rejoignez le quartier culturel au pied du Jabal al-Nour. Découvrez l’exposition de la Révélation et le Musée du Saint Coran. Le repère de la grotte où est venu Jibril vous indique le lieu en hauteur, accessible à pied selon les conditions du jour.','انطلقوا من فيرمونت إلى حي حراء الثقافي عند سفح جبل النور. زوروا معرض الوحي ومتحف القرآن الكريم. ويحدد موقع الغار الذي نزل فيه جبريل عليه السلام مكانه أعلى الجبل، حيث يكون الوصول إليه سيرًا بحسب ظروف يوم الزيارة.'],
    stops:['hira','quranMuseum','hiraCave'],routes:['globalHira']
  },{
    title:['La Mecque · Thawr, le refuge de l’Hégire','مكة · ثور، ملجأ الهجرة'],
    intro:['Prenez une sortie pour le Jabal Thawr au sud de La Mecque. Retrouvez le lieu où le Prophète ﷺ et Abou Bakr ont trouvé refuge. Le trajet en voiture mène au secteur du mont. Ouvrez le repère de la grotte pour situer la montée à pied.','خصّصوا جولة لجبل ثور جنوب مكة للتعرّف إلى المكان الذي لجأ إليه النبي ﷺ وأبو بكر. يقود مسار السيارة إلى محيط الجبل. افتحوا موقع الغار لتحديد وجهة الصعود سيرًا.'],
    stops:['thawr','thawrCave'],routes:['globalThawr']
  },{
    title:['La Mecque · les lieux du Hajj et les pactes d’Aqaba','مكة · المشاعر المقدسة وبيعتا العقبة'],
    intro:['Reliez Arafat, Muzdalifah et Mina en voiture. À Mina, la mosquée Al-Bay‘ah rappelle le pacte d’Aqaba qui a précédé l’Hégire.','تنقّلوا بالسيارة بين عرفات ومزدلفة ومنى. وفي منى يذكّر مسجد البيعة ببيعة العقبة التي سبقت الهجرة.'],
    stops:['arafat','muzdalifah','mina','bayah'],routes:['globalHolySites']
  }
];

const travelSections = [
  {id:'medina',name:['Médine','المدينة المنورة'],
    intro:['Combinez le centre spirituel avec une boucle en voiture vers Quba, Al-Qiblatayn, les Sept Mosquées et Uhud.','اجمعوا بين معالم وسط المدينة وجولة بالسيارة إلى قباء والقبلتين والمساجد السبعة وأُحد.'],
    routes:['medinaHistory','medinaAirport','medinaCenter','medinaMosqueWalk','medinaQubaFriday','medinaUhud','medinaBadr'],places:['millenniumTaiba','nabawi','rawdah','sira','nabawiArchitecture','nabawiLibrary','ghamama','ijabah','quba','jumua','qiblatayn','trench','baniHaram','uhud','miqat','badrMosque','badrMartyrs']},
  {id:'makkah',name:['La Mecque','مكة المكرمة'],
    intro:['Pour les sorties après la Omra, choisissez la Révélation et l’Hégire, ou une boucle pour comprendre les lieux du Hajj.','بعد العمرة، اختاروا جولة للتعرّف إلى الوحي والهجرة أو جولة لفهم المشاعر المقدسة.'],
    routes:['makkahHistory','makkahHajj','globalHolySitesThawr'],places:['fairmont','haram','kingGate','safa','marwa','haramLibrary','kiswah','hira','quranMuseum','hiraCave','thawr','thawrCave','mina','bayah','arafat','muzdalifah','hudaybiyyah']},
  {id:'jeddah',name:['Djeddah','جدة'],
    intro:['Parcourez le vieux Djeddah à pied et utilisez la voiture pour relier le musée, la corniche, l’aquarium et la mosquée Al-Rahma.','تجوّلوا في جدة التاريخية سيرًا، واستخدموا السيارة للتنقل بين المتحف والكورنيش والأكواريوم ومسجد الرحمة.'],
    routes:['jeddahOld','jeddahCoast','jeddahArts'],places:['babMakkah','shafii','nassif','teamlab','tayebat','islamicArts','aquarium','corniche','rahma']},
  {id:'road',name:['Entre les villes','بين المدن'],
    intro:['Choisissez le trajet direct, le détour historique par Badr ou une variante par la mer Rouge. Google Maps calcule la route et le temps selon les conditions du jour.','اختاروا الطريق المباشر أو المسار التاريخي عبر بدر أو المسار الساحلي على البحر الأحمر. تحسب خرائط Google الطريق والمدة وفق ظروف يوم السفر.'],
    routes:['medinaMakkah','medinaBadrMakkah','jeddahMedina','jeddahRabighMedina','jeddahYanbuMedina','jeddahBadrMedina','makkahJeddah'],places:['baylasun','rabigh','yanbu','jeddahAirport']}
];

travelPlaces.jeddahAirport = {
  name:['Aéroport de Djeddah (JED)','مطار الملك عبد العزيز الدولي (JED)'],
  map:'King Abdulaziz International Airport, Jeddah',
  story:['L’aéroport international King Abdulaziz est au nord de Djeddah. Vérifiez le terminal avec votre numéro de vol avant de choisir votre point d’arrivée.','يقع مطار الملك عبد العزيز الدولي شمال جدة. تحقّقوا من الصالة برقم الرحلة قبل اختيار نقطة الوصول.'],
  visit:['Si vous rendez la voiture, ouvrez d’abord les instructions du loueur. Gardez une marge entre la restitution du véhicule et l’enregistrement du groupe.','إذا كنتم ستعيدون السيارة، فافتحوا تعليمات شركة التأجير أولًا. اتركوا وقتًا كافيًا بين تسليمها وتسجيل سفر المجموعة.'],
  sources:[[['Aéroport de Djeddah · informations officielles','مطار جدة · المعلومات الرسمية'],'https://www.kaia.sa/en/FAQ']]
};
travelRoutes.jeddahAirport = {
  title:['Corniche → aéroport de Djeddah','الكورنيش ← مطار جدة'],
  intro:['Le lien mène à l’aéroport. Choisissez ensuite la dépose Départs de votre terminal ou l’adresse de restitution du loueur.','يقود الرابط إلى المطار. ثم اختاروا نقطة الإنزال عند مغادرة صالتكم أو عنوان إعادة السيارة.'],
  mode:'driving',stops:['rahma','jeddahAirport']
};
globalJourney.push(
  {
    title:['La Mecque → Djeddah · Al-Balad','مكة إلى جدة · البلد'],
    intro:['Depuis le Fairmont, choisissez le détour d’Al-Hudaybiyyah selon votre heure de départ. À Djeddah, déposez la voiture et découvrez Bab Makkah, la mosquée Al-Shafi’i et la maison Nassif à pied.','انطلقوا من فيرمونت وأضيفوا الحديبية حسب وقت المغادرة. في جدة اتركوا السيارة وتجولوا سيرًا بين باب مكة ومسجد الشافعي وبيت نصيف.'],
    stops:['hudaybiyyah','babMakkah','shafii','nassif','teamlab','islamicArts'],routes:['makkahJeddah','jeddahOld','jeddahArts']
  },{
    title:['Djeddah · la corniche et le départ','جدة · الكورنيش والمغادرة'],
    intro:['Si l’horaire le permet, choisissez une ou deux haltes parmi le musée, l’aquarium, le front de mer et la mosquée Al-Rahma. Gardez une marge pour rejoindre votre terminal.','إذا سمح الوقت، اختاروا محطة أو محطتين من المتحف والأكواريوم والواجهة البحرية ومسجد الرحمة. اتركوا وقتًا كافيًا للوصول إلى الصالة.'],
    stops:['tayebat','aquarium','corniche','rahma','jeddahAirport'],routes:['jeddahCoast','jeddahAirport']
  }
);
const jeddahVisits = travelSections.find(section=>section.id==='jeddah');
jeddahVisits.routes.push('jeddahAirport');
jeddahVisits.places.push('jeddahAirport');

const travelPhotos = {
  nabawi:{
    file:'Outsideofmasjedolnabi3.JPG',
    url:'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Outsideofmasjedolnabi3.JPG/960px-Outsideofmasjedolnabi3.JPG',
    caption:['Vue extérieure de la mosquée du Prophète à Médine','منظر خارجي للمسجد النبوي في المدينة المنورة'],
    by:'Mardetanha',version:'3.0'
  },
  quba:{
    file:'Quba_Masjid.jpg',url:'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Quba_Masjid.jpg/960px-Quba_Masjid.jpg',
    caption:['Façade et minarets de la mosquée de Quba','واجهة مسجد قباء ومآذنه'],
    by:'MrSalmon2',version:'4.0'
  },
  qiblatayn:{
    file:'Masjid_al-Qiblatain.jpg',url:'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Masjid_al-Qiblatain.jpg/960px-Masjid_al-Qiblatain.jpg',
    caption:['Mosquée des Deux Qiblas à Médine','مسجد القبلتين في المدينة المنورة'],
    by:'Aiman titi',version:'3.0'
  },
  uhud:{
    file:'Mount_uhud.jpg',url:'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Mount_uhud.jpg/960px-Mount_uhud.jpg',
    caption:['Le relief du mont Uhud au nord de Médine','تضاريس جبل أُحد شمال المدينة'],
    by:'Adilakv',version:'4.0'
  },
  badrMartyrs:{
    file:'شهداء_بدر.jpg',
    url:'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/%D8%B4%D9%87%D8%AF%D8%A7%D8%A1_%D8%A8%D8%AF%D8%B1.jpg/960px-%D8%B4%D9%87%D8%AF%D8%A7%D8%A1_%D8%A8%D8%AF%D8%B1.jpg',
    caption:['Le site des martyrs de Badr','موقع شهداء بدر'],
    by:'Yasser Bakhsh',version:'4.0'
  },
  haram:{
    file:'Kaaba_in_2024.jpg',url:'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Kaaba_in_2024.jpg/500px-Kaaba_in_2024.jpg',
    caption:['La Kaaba à l’intérieur du Haram','الكعبة داخل المسجد الحرام'],
    by:'Bjelica',version:'4.0'
  },
  hira:{
    file:'Jabal_al-Nour_And_cave_Hira.jpg',url:'https://upload.wikimedia.org/wikipedia/commons/7/70/Jabal_al-Nour_And_cave_Hira.jpg',
    caption:['Jabal al-Nour, où se trouve la grotte de Hira','جبل النور حيث يقع غار حراء'],
    by:'Sadath i',version:'4.0'
  },
  hiraCave:{
    file:'Entrance_of_Hira_cave.jpg',url:'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Entrance_of_Hira_cave.jpg/960px-Entrance_of_Hira_cave.jpg',
    caption:['Entrée de la grotte de Hira','مدخل غار حراء'],
    by:'Mardetanha',version:'3.0'
  },
  arafat:{
    file:'Jabal-e-Rehmat_(Mount_of_Mercy)_Mount_Arafat.jpg',
    url:'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Jabal-e-Rehmat_%28Mount_of_Mercy%29_Mount_Arafat.jpg/960px-Jabal-e-Rehmat_%28Mount_of_Mercy%29_Mount_Arafat.jpg',
    caption:['Jabal al-Rahma et la plaine d’Arafat','جبل الرحمة وساحة عرفات'],
    by:'Fahad Faisal',version:'4.0'
  },
  babMakkah:{
    file:'Al-Balad.jpg',url:'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Al-Balad.jpg/500px-Al-Balad.jpg',
    caption:['Architecture traditionnelle du quartier d’Al-Balad','العمارة التقليدية في حي البلد'],
    by:'Ahmad AlHasanat',version:'4.0'
  },
  rahma:{
    file:'مسجد_الرحمة.jpg',
    url:'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/%D9%85%D8%B3%D8%AC%D8%AF_%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D8%A9.jpg/960px-%D9%85%D8%B3%D8%AC%D8%AF_%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D8%A9.jpg',
    caption:['La mosquée Al-Rahma au bord de la mer Rouge','مسجد الرحمة على ساحل البحر الأحمر'],
    by:'saudipics',version:'4.0'
  }
};

const arabicContent = {
  static: {
    'header .overline':'مكة المكرمة',
    'header h1':'رفيق العمرة',
    'header p':'من فندق فيرمونت إلى المسجد الحرام، ومن الكعبة إلى المروة.',
    '#install':'إضافة إلى الشاشة الرئيسية',
    '#show-guide':'مسار العمرة',
    '#show-duas':'الصلاة والأدعية',
    '#show-visits':'الزيارات',
    '#map-link':'صور الأقمار الصناعية في خرائط Google',
    '#gps-panel > p:last-child':'تُظهر النقطة موقعك في الخارج والمسافة بخط مستقيم. يبقى موقعك على جهازك.',
    '#ihram-reminder summary':'الاستعداد للإحرام في المدينة المنورة',
    '#ihram-reminder > p:nth-of-type(1)':'إذا كانت هذه عمرتك الأولى وقد جئت من المدينة، فانوِ العمرة وابدأ التلبية قبل تجاوز ميقات ذي الحليفة (أبيار علي). ستصل إلى فيرمونت وأنت محرم.',
    '#ihram-reminder > p:nth-of-type(2)':'يمكن التوقف عند الميقات عند السفر بالسيارة أو الحافلة. وإذا سافرت بالقطار، يمكنك الإحرام قبل انطلاقه حتى تكون محرمًا عند محاذاة الميقات.',
    '#ihram-reminder a':'ذو الحليفة على خرائط Google',
    '#walking-links a:first-child':'بدء المشي عبر خرائط Google',
    '#walking-links a:last-child':'المسار من فندق فيرمونت',
    '#count-minus':'التراجع عن آخر شوط',
    '#previous':'السابق',
    '#duas-panel .overline':'نصوص الأدعية ومواضعها',
    '#duas-panel h2':'الصلاة والأدعية',
    '#duas-panel > p':'يمكنك أن تدعو الله بما شئت أثناء الطواف والسعي.',
    '#visits-panel h2':'الزيارات في المدينة ومكة وجدة',
    '#visits-panel > p':'معالم دينية وتاريخية وزيارات عائلية على طول رحلتك.',
    'footer details:first-child summary':'الاستعداد لاستخدام الدليل والمصادر',
    'footer details:first-child p:nth-of-type(1)':'افتح الدليل مرة واحدة بالإنترنت قبل السفر. عند ظهور رسالة الجاهزية للعمل دون اتصال، تُتاح خطوات العمرة والعدّادات والأدعية والزيارات على جهازك. يعتمد التنقل على خرائط Google والخرائط المتاحة على هاتفك.',
    'footer details:first-child p:nth-of-type(2)':'استخدم قائمة المتصفح لإضافته إلى الشاشة الرئيسية. على آيفون، افتحه في سفاري واختر «مشاركة» ثم «إضافة إلى الشاشة الرئيسية».',
    'footer details:first-child a:first-child':'الدليل السعودي للعمرة',
    'footer details:first-child a:last-child':'دليل الإحرام',
    'footer .reset summary':'بدء مسار جديد',
    'footer .reset p':'يعيد هذا الإجراء العدّادين إلى الصفر على هذا الجهاز.',
    '#reset':'إعادة ضبط المسار'
  },
  aria: {
    '.panels':'أقسام التطبيق',
    '#guide-panel':'مسار العمرة',
    '#steps':'خطوات العمرة',
    '.work aside':'معالم المسار',
    '#gps-panel':'الموقع المباشر',
    '#counter':'عدّاد الأشواط',
    '#stage-duas':'أدعية هذه الخطوة',
    '#visits-cities':'مدن الزيارات'
  },
  stages: [
    {label:'فيرمونت',title:'الانطلاق من فيرمونت',lead:'توجّه من برج الساعة إلى ساحات المسجد الحرام.',
      instructions:['اسأل الاستقبال عن المخرج المخصص للمشاة والمؤدي إلى الساحات مباشرةً.','يقع باب الملك عبد العزيز جهة برج الساعة. إذا كان مغلقًا، فاتّبع إرشادات العاملين إلى الأبواب المفتوحة.'],
      note:'تساعدك خرائط Google على المشي خارج المسجد. وفي الساحات اتّبع اللوحات للوصول إلى أحد الأبواب المفتوحة.'},
    {label:'الدخول',title:'دخول المسجد الحرام',lead:'اتّفق مع مجموعتك على مكان للقاء قبل التوجه إلى المطاف.',
      instructions:['دوّن رقم الباب أو اختر معلمًا يسهل الرجوع إليه.','اتّبع اللوحات المؤدية إلى المطاف، وهو المكان المخصص للطواف حول الكعبة.'],
      note:'اتّبع اللوحات وإرشادات العاملين لمعرفة المسارات والأدوار المفتوحة داخل المسجد.'},
    {label:'الطواف',title:'الطواف حول الكعبة',lead:'ابدأ بمحاذاة الحجر الأسود واجعل الكعبة عن يسارك.',
      instructions:['طُف عكس اتجاه عقارب الساعة مع حركة الطائفين.','يكتمل كل شوط عند العودة إلى محاذاة الحجر الأسود.'],
      note:'سجّل كل شوط بعد إتمامه. لا يستطيع تحديد الموقع عدّ الأشواط داخل المسجد الحرام.'},
    {label:'الصلاة',title:'صلاة ركعتين',lead:'بعد الشوط السابع، اختر مكانًا تصلّي فيه دون إعاقة المرور.',
      instructions:['صلِّ خلف مقام إبراهيم إن تيسّر ذلك مع ترك الطريق مفتوحًا.','بعد الصلاة اتّبع اللوحات إلى الصفا لبدء السعي.'],
      note:'إذا كان المكان حول مقام إبراهيم مزدحمًا، فصلِّ في مكان مخصص للصلاة داخل الحرم.'},
    {label:'السعي',title:'السعي بين الصفا والمروة',lead:'ابدأ من الصفا واحسب كل ذهاب أو عودة شوطًا واحدًا.',
      instructions:['من الصفا إلى المروة الشوط الأول، والعودة من المروة إلى الصفا الشوط الثاني.','ينتهي الشوط السابع عند المروة.'],
      note:'سجّل الشوط عند الوصول. سيعرض لك العدّاد اتجاه الشوط التالي.'},
    {label:'الختام',title:'إتمام العمرة',lead:'بعد الشوط الأخير عند المروة، احلق أو قصّر الشعر للتحلل من الإحرام.',
      instructions:['للرجال الحلق أو التقصير، وللنساء التقصير.','التقِ بمجموعتك في المكان الذي اتفقتم عليه عند الوصول.'],
      note:'للعودة إلى الفندق، اتّبع المخارج المفتوحة من جهة الساحات.'}
  ],
  duas: {
    talbiya:{title:'التلبية بعد الدخول في الإحرام',context:'عند القدوم من المدينة، أحرم قبل تجاوز الميقات. وفي العمرة تنتهي التلبية عند بدء الطواف.',ref:'الدليل السعودي للإحرام'},
    entrance:{title:'دعاء دخول المسجد',ref:'صحيح مسلم، ٧١٣'},
    takbir:{title:'التكبير عند محاذاة الحجر الأسود',context:'كبّر عند محاذاة الحجر الأسود واستمر في السير مع الطائفين.',ref:'صحيح البخاري، ١٦١٣'},
    rabbana:{title:'بين الركن اليماني والحجر الأسود',ref:'البقرة، ٢٠١ · سنن أبي داود، ١٨٩٢'},
    prayer:{title:'ركعتا الطواف',context:'يمكنك أن تقرأ سورة الكافرون بعد الفاتحة في الركعة الأولى، وسورة الإخلاص بعد الفاتحة في الركعة الثانية.',ref:'صحيح مسلم، ١٢١٨'},
    verse:{title:'عند الوصول إلى الصفا أول مرة',context:'هذا مطلع الآية ١٥٨ من سورة البقرة، ويُقرأ عند الوصول إلى الصفا أول مرة.',ref:'صحيح مسلم، ١٢١٨'},
    dhikr:{title:'الذكر عند الصفا والمروة',context:'استقبل القبلة وكبّر، ثم قل هذا الذكر. يمكنك تكراره ثلاثًا والدعاء بين المرات.',ref:'صحيح مسلم، ١٢١٨'}
  },
  dynamic: {
    next:'الخطوة التالية',finish:'تسجيل إتمام العمرة',done:'تم المسار',
    turns:'أشواط الطواف المكتملة',legs:'أشواط السعي المكتملة',
    toMarwa:'من الصفا إلى المروة',toSafa:'من المروة إلى الصفا',
    tawafDone:'تمّ الطواف. انتقل إلى صلاة الركعتين.',saiDone:'تمّ السعي عند المروة. انتقل إلى الحلق أو التقصير.',
    plusTurn:'تسجيل شوط طواف',plusLeg:'تسجيل شوط سعي',
    overview:'المعالم المحيطة بالحرم · الشمال في الأعلى',schematic:'رسم توضيحي للمناسك',
    diagramTitle:'معالم فيرمونت وباب الملك عبد العزيز والكعبة والصفا والمروة',
    north:'ش',stone:'الحجر الأسود',arrived:'الوصول إلى المروة',
    gpsOn:'تفعيل تحديد الموقع',gpsOff:'إيقاف تحديد الموقع',gpsIdle:'تحديد الموقع متوقف.',
    gpsSearch:'جارٍ تحديد موقعك…',gpsSecure:'يتطلب تحديد الموقع متصفحًا متوافقًا وصفحة HTTPS.',
    gpsDenied:'لم يُسمح بتحديد الموقع. يمكنك استخدام خرائط Google أو متابعة المعالم.',
    gpsUnavailable:'الموقع غير متاح حاليًا. اتّبع اللوحات في الخارج.',
    offlineReady:'الدليل جاهز دون اتصال',offlineUnavailable:'وضع عدم الاتصال غير متاح',
    resetConfirm:'هل تريد تصفير العدّادين والعودة إلى خطوة فيرمونت؟'
  },
  landmarks: {hotel:'فيرمونت',gate:'باب الملك عبد العزيز',kaaba:'الكعبة',safa:'الصفا',marwa:'المروة'}
};

const visitCities = [
  {
    id:'medina',name:['Médine','المدينة المنورة'],
    intro:['Priez à la mosquée du Prophète, puis prévoyez une matinée pour Quba et Uhud. Un guide francophone ou arabophone peut raconter les événements sur place.','صلِّ في المسجد النبوي، وخصّص صباحًا لزيارة قباء وأُحد. ويمكن لمرشد يتحدث العربية أو الفرنسية شرح الأحداث في مواقعها.'],
    sites:[
      {
        title:['Mosquée du Prophète et Rawda','المسجد النبوي والروضة الشريفة'],
        body:['Prenez le temps de prier à Al-Masjid an-Nabawi. Réservez les créneaux de la Rawda dans Nusuk, qui propose des réservations pour les hommes et les femmes.','خصّص وقتًا للصلاة في المسجد النبوي. يمكن حجز موعد الصلاة في الروضة الشريفة عبر نسك، للرجال والنساء.'],
        maps:[[['Mosquée du Prophète','المسجد النبوي'],'Al Masjid an Nabawi, Madinah']],
        links:[[['Réserver sur Nusuk','الحجز عبر نسك'],'https://www.nusuk.sa/service-details/152']]
      },{
        title:['Mosquée de Quba et mont Uhud','مسجد قباء وجبل أُحد'],
        body:['À Quba, découvrez les débuts de la communauté musulmane à Médine. À Uhud, le site de la bataille permet de raconter l’histoire de Hamza et des martyrs.','في قباء تتعرّف إلى بدايات المجتمع الإسلامي في المدينة. وعند جبل أُحد يمكنك التعرّف إلى قصة الغزوة وحمزة رضي الله عنه وشهداء أُحد.'],
        maps:[[['Mosquée de Quba','مسجد قباء'],'Quba Mosque, Madinah'],[['Mont Uhud et les martyrs','جبل أُحد وموقع الشهداء'],'Sayyid al Shuhada, Mount Uhud, Madinah']],
        links:[[['Histoire de Quba','تاريخ مسجد قباء'],'https://saudipedia.com/en/quba-mosque'],[['Histoire d’Uhud','تاريخ جبل أُحد'],'https://saudipedia.com/en/mount-uhud']]
      },{
        title:['Musée international de la Sîra','المتحف الدولي للسيرة النبوية'],
        body:['Une visite interactive en famille pour remettre dans l’ordre la vie du Prophète ﷺ et les épisodes évoqués à Quba et Uhud.','زيارة تفاعلية مناسبة للعائلة للتعرّف إلى سيرة النبي ﷺ وربط أحداثها بما تشاهدونه في قباء وأُحد.'],
        maps:[[['Musée de la Sîra','متحف السيرة النبوية'],'International Exhibition and Museum of the Prophet Biography and Islamic Civilization, Madinah']],
        links:[[['Site du musée','موقع المتحف'],'https://med.ethaf.com/en']]
      }
    ]
  },{
    id:'makkah',name:['La Mecque','مكة المكرمة'],
    intro:['Le jour de l’arrivée peut être consacré à la Omra. Pendant le séjour, gardez du temps pour revenir prier au Haram à votre rythme.','يمكن تخصيص يوم الوصول لأداء العمرة، ثم العودة إلى المسجد الحرام للصلاة خلال الإقامة بحسب وقتكم.'],
    sites:[
      {
        title:['Al-Masjid al-Haram et la Kaaba','المسجد الحرام والكعبة'],
        body:['Depuis le Fairmont, rejoignez le Haram par une entrée ouverte. Le parcours de la Omra dans l’application vous accompagne jusqu’à Marwa.','توجّه من فندق فيرمونت إلى المسجد الحرام عبر أحد الأبواب المفتوحة. يرشدك قسم مسار العمرة في التطبيق حتى المروة.'],
        maps:[[['Le Haram','المسجد الحرام'],'Al Masjid al Haram, Makkah']],guide:true
      },{
        title:['Quartier culturel de Hira','حي حراء الثقافي'],
        body:['Au pied du Jabal al-Nour, l’exposition de la Révélation raconte la première révélation dans la grotte de Hira. La visite de l’exposition se prête bien à une sortie avec des enfants.','عند سفح جبل النور، يروي معرض الوحي قصة نزول الوحي الأول في غار حراء. وزيارة المعرض مناسبة للأطفال والعائلات.'],
        maps:[[['Quartier de Hira','حي حراء الثقافي'],'Hira Cultural District, Makkah']],
        links:[[['L’exposition de la Révélation','معرض الوحي'],'https://ww.spa.gov.sa/en/N2635808']]
      },{
        title:['Arafat, Muzdalifah et Mina','عرفات ومزدلفة ومنى'],
        body:['Une demi-journée de visite guidée permet de comprendre le rôle de ces trois lieux dans le Hajj. Si vous faites un seul arrêt, privilégiez Arafat.','تساعدكم جولة إرشادية لنصف يوم على فهم دور هذه المشاعر الثلاثة في مناسك الحج. وإذا اقتصرتم على محطة واحدة، فلتكن عرفات.'],
        maps:[[['Arafat','عرفات'],'Mount Arafat, Makkah'],[['Muzdalifah','مزدلفة'],'Muzdalifah, Makkah'],[['Mina','منى'],'Mina, Makkah']],
        links:[[['Les lieux du Hajj','المشاعر المقدسة'],'https://saudipedia.com/en/holy-sites']]
      }
    ]
  },{
    id:'jeddah',name:['Djeddah','جدة'],
    intro:['Visitez Al-Balad pour comprendre le rôle de Djeddah sur la route du pèlerinage. Gardez le bord de mer pour la fin d’après-midi.','تعرّف في البلد على دور جدة التاريخي في طريق الحج، وخصّص آخر النهار للتنزّه على ساحل البحر الأحمر.'],
    sites:[
      {
        title:['Al-Balad, le vieux Djeddah','البلد، جدة التاريخية'],
        body:['Dans ce quartier classé à l’UNESCO, commencez par Bab Makkah, puis passez par la mosquée Al-Shafi‘i et la maison Nassif. Les ruelles racontent l’histoire du port qui accueillait les pèlerins de la mer Rouge.','في هذا الحي المدرج على قائمة التراث العالمي، ابدأ من باب مكة ثم مرّ بمسجد الشافعي وبيت نصيف. وتحكي الأزقة تاريخ الميناء الذي استقبل الحجاج القادمين عبر البحر الأحمر.'],
        maps:[[['Bab Makkah','باب مكة'],'Bab Makkah, Al Balad, Jeddah'],[['Mosquée Al-Shafi‘i','مسجد الشافعي'],'Al Shafii Mosque, Al Balad, Jeddah'],[['Maison Nassif','بيت نصيف'],'Nassif House, Al Balad, Jeddah']],
        links:[[['Le quartier à l’UNESCO','جدة التاريخية لدى اليونسكو'],'https://whc.unesco.org/en/list/1361']]
      },{
        title:['Corniche et mosquée Al-Rahma','الكورنيش ومسجد الرحمة'],
        body:['Promenez-vous au bord de la mer Rouge et passez par la mosquée Al-Rahma, aussi appelée la mosquée flottante.','تنزّه على ساحل البحر الأحمر ومرّ بمسجد الرحمة، المعروف أيضًا بالمسجد العائم.'],
        maps:[[['Corniche de Djeddah','كورنيش جدة'],'Jeddah Waterfront, Jeddah'],[['Mosquée Al-Rahma','مسجد الرحمة'],'Al Rahma Floating Mosque, Jeddah']],
        links:[[['Tourisme à Djeddah','السياحة في جدة'],'https://my.gov.sa/en/content/tourism']]
      },{
        title:['Fakieh Aquarium en famille','فقيه أكواريوم للعائلة'],
        body:['Sur la corniche nord, l’aquarium et son tunnel sous-marin prolongent la balade pour les enfants qui aiment les animaux marins.','على الكورنيش الشمالي، يمكن للأطفال محبي الكائنات البحرية مشاهدة الأحياء المائية والمرور في النفق تحت الماء.'],
        maps:[[['Fakieh Aquarium','فقيه أكواريوم'],'Fakieh Aquarium, Jeddah']],
        links:[[['Présentation de l’aquarium','نبذة عن الأكواريوم'],'https://www.visitsaudi.com/en/jeddah/attractions/explore-fakieh-aquarium']]
      }
    ]
  }
];

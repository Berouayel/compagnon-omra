const accessLabels = {
  ticket:{
    no:['Sans billet','دون تذكرة'],
    freePass:['Billet gratuit','تذكرة مجانية'],
    paid:['Billet payant','تذكرة مدفوعة'],
    mixed:['Billet selon la visite','التذكرة بحسب الزيارة'],
    check:['Billet à confirmer','يُرجى التأكد من التذكرة'],
    closed:['Fermé temporairement','مغلق مؤقتًا']
  },
  booking:{
    no:['Sans réservation','دون حجز'],
    required:['Réservation requise','الحجز مطلوب'],
    recommended:['Réservation conseillée','يُنصح بالحجز'],
    rawdah:['Créneau Nusuk pour la Rawda','موعد نسك للروضة'],
    umrah:['Permis Nusuk pour la Omra','تصريح نسك للعمرة'],
    registration:['Inscription préalable','تسجيل مسبق'],
    check:['Réservation à vérifier','يُرجى التحقق من الحجز'],
    closed:['Attendre la réouverture','انتظار إعادة الافتتاح']
  }
};

const accessEntry = (ticket,booking,fr,ar,links=[])=>({ticket,booking,note:[fr,ar],links});
const umrahPermit = [['Permis Omra sur Nusuk','تصريح العمرة عبر نسك'],'https://www.nusuk.sa/fr/service/umrah-permit/'];
const rawdahPermit = [['Créneaux Rawda sur Nusuk','مواعيد الروضة عبر نسك'],'https://www.nusuk.sa/fr/service/rawdah-permit/'];
const mobilityHaram = [['Fauteuils et voiturettes du Haram','الكراسي المتحركة والعربات في الحرم'],'https://alharamain.gov.sa/public/?page=faq-fr'];

const visitAccess = {
  airport:accessEntry('no','no',
    'Le hall public des arrivées est accessible sans billet de visite. Gardez les documents du vol à portée de main. Si un véhicule vous attend, convenez du point de rencontre dans le terminal après les bagages.',
    'يمكن دخول صالة الوصول العامة دون تذكرة زيارة. أبقوا وثائق الرحلة في متناول اليد، وحددوا مع السائق نقطة اللقاء داخل المبنى بعد استلام الأمتعة.',
    [[['Planifier l’arrivée à MED','الاستعداد للوصول إلى مطار المدينة'],'https://www.tibahairports.com/']]),
  nabawi:accessEntry('no','rawdah',
    'Les prières ordinaires dans la mosquée sont sans billet de visite. Pour prier dans la Rawda, prenez un créneau Nusuk pour chaque visiteur éligible. Les parcours et créneaux hommes et femmes sont distincts. Suivez le point de rassemblement affiché dans le permis.',
    'الصلاة المعتادة في المسجد النبوي دون تذكرة زيارة. للصلاة في الروضة احجزوا موعدًا في نسك لكل زائر مؤهل. للرجال والنساء مواعيد ومسارات منفصلة. اتّبعوا نقطة التجمع المبيّنة في التصريح.',
    [rawdahPermit,[['Consignes de la Rawda','إرشادات زيارة الروضة'],'https://alharamain.gov.sa/public/?page=rawdah-en&site=en']]),
  rawdah:accessEntry('freePass','required',
    'Demandez un permis gratuit et nominatif dans Nusuk. Confirmez entre 48 h et 2 h avant la visite. Rejoignez le point de rassemblement 30 min en avance. Repères publiés le 20 octobre 2026 : hommes de 2 h à fajr et de 11 h 20 à icha (9 h le vendredi pour la seconde plage). Femmes après fajr jusqu’à 11 h (9 h le vendredi), puis après icha jusqu’à 2 h. Le créneau confirmé dans Nusuk fait foi.',
    'استخرجوا تصريحًا مجانيًا باسم الزائر عبر نسك. أكّدوا الحضور بين 48 وساعتين قبل الموعد واحضروا قبل 30 دقيقة. وفق إعلان 20 أكتوبر 2026: الرجال من 02:00 إلى الفجر ومن 11:20 إلى العشاء (09:00 يوم الجمعة للفترة الثانية). النساء بعد الفجر إلى 11:00 (09:00 يوم الجمعة)، وبعد العشاء إلى 02:00. الموعد المؤكد في نسك هو المعتمد.',
    [[['Réserver la Rawdah dans Nusuk','حجز الروضة في نسك'],'https://www.nusuk.sa/rawdah/'],rawdahPermit,
      [['Permis Rawdah · autre fiche Nusuk','تصريح الروضة · خدمة نسك'],'https://www.nusuk.sa/service/rawdah-permit/'],
      [['Plages annoncées par la SPA','الأوقات المنشورة لدى واس'],'https://spa.gov.sa/en/w2705557']]),
  sira:accessEntry('paid','required',
    'Réservez la visite guidée du musée dans la langue choisie. Le musée indique 40 SAR pour l’entrée standard et 70 SAR pour la formule complète. Les moins de 7 ans et les personnes en situation de handicap bénéficient de la gratuité affichée. Vérifiez les modalités et les places pour votre groupe.',
    'احجزوا جولة المتحف باللغة المطلوبة. يذكر المتحف 40 ريالًا للتذكرة العادية و70 ريالًا للتذكرة الشاملة. الدخول مجاني بحسب المعلن للأطفال دون 7 سنوات ولذوي الإعاقة. تحقّقوا من الشروط والأماكن المتاحة لمجموعتكم.',
    [[['Réserver le musée de Médine','حجز متحف المدينة'],'https://tickets.asc.sa/?branch_slug=med'],[['Tarifs et langues du musée','أسعار المتحف ولغات الزيارة'],'https://med.ethaf.com/en/faqs']]),
  nabawiArchitecture:accessEntry('paid','check',
    'L’Autorité indique la vente de billets aux guichets face à l’exposition, au sud de la mosquée. Demandez le tarif et la prochaine séance avant d’attendre sur place.',
    'تشير الهيئة إلى بيع التذاكر أمام المعرض جنوب المسجد. اسألوا عن السعر وأقرب جلسة قبل الانتظار.',
    [[['Horaires et guichets · Alharamain','المواعيد وشباك التذاكر · هيئة الحرمين'],'https://alharamain.gov.sa/public/?page=nabawi-exhibition-en']]),
  nabawiLibrary:accessEntry('check','check',
    'Pour les hommes, rejoignez l’étage par l’escalier mécanique de la porte 10. Les bibliothèques pour les femmes sont indiquées près de la porte 24 au nord-est et de la porte 16 au nord-ouest.',
    'يصعد الرجال من السلم المتحرك عند الباب 10. مكتبتا النساء قرب الباب 24 شمالًا شرقًا والباب 16 شمالًا غربًا.',
    [[['Bibliothèque · FAQ Alharamain','المكتبة · أسئلة هيئة الحرمين'],'https://alharamain.gov.sa/public/?page=faq-fr']]),
  quba:accessEntry('no','no',
    'La prière et les abords accessibles de la mosquée sont sans billet ni créneau. En voiture, repérez une dépose autorisée et le chemin depuis le stationnement.',
    'الصلاة وزيارة الأجزاء المتاحة حول المسجد دون تذكرة أو موعد. عند القدوم بالسيارة حدّدوا مكان نزول مسموحًا وطريق المشي من الموقف.',
    [[['Fiche officielle de Quba','بطاقة مسجد قباء الرسمية'],'https://visitmadinahsa.com/en/destinations/quba-mosque']]),
  jumua:accessEntry('no','no',
    'Le repère se voit depuis la rue. L’accès intérieur dépend de l’ouverture de la mosquée et des consignes locales. Groupez l’arrêt avec Quba.',
    'يمكن مشاهدة المعلم من الشارع. الدخول إلى المسجد مرتبط بفتحه والتعليمات المحلية. اجمعوا هذه المحطة مع قباء.'),
  ghamama:accessEntry('no','no',
    'L’extérieur se visite à pied, sans billet. Pour entrer, vérifiez l’ouverture et les consignes à la porte. Ajoutez cet arrêt entre le Haram de Médine et le musée de la Sîra.',
    'يمكن مشاهدة المسجد من الخارج سيرًا دون تذكرة. للدخول تحقّقوا من فتح الأبواب والتعليمات في الموقع. أضيفوه بين المسجد النبوي ومتحف السيرة.'),
  ijabah:accessEntry('no','no',
    'Pas de démarche de billetterie pour les abords publics. Pour prier à l’intérieur, adaptez votre passage à l’ouverture et aux consignes du jour.',
    'لا حاجة إلى تذكرة لزيارة محيط المسجد العام. للصلاة داخله، راعوا وقت فتحه وتعليمات يوم الزيارة.'),
  qiblatayn:accessEntry('no','no',
    'Mosquée de prière accessible sans billet de visite. L’autorité saoudienne a annoncé une ouverture 24 h/24 pour les fidèles. Vérifiez les accès sur place en cas de travaux ou de forte affluence.',
    'يمكن دخول المسجد للصلاة دون تذكرة. أعلنت السلطات فتحه على مدار 24 ساعة للمصلين. تحقّقوا من المسارات المتاحة عند وجود أعمال أو ازدحام.',
    [[['Annonce officielle sur l’ouverture','الإعلان الرسمي عن فتح المسجد'],'https://www.pep.gov.sa/en/news/793']]),
  trench:accessEntry('no','no',
    'Les abords publics des Sept Mosquées se parcourent sans billet. L’ouverture varie selon les petits édifices. Si vous réservez un guide, le service de visite peut être facturé à part.',
    'يمكن التجول في محيط المساجد السبعة دون تذكرة. تختلف إمكانية دخول المباني الصغيرة بحسب فتحها. قد تُفرض رسوم منفصلة عند حجز مرشد.',
    [[['Fiche des Sept Mosquées','بطاقة المساجد السبعة'],'https://visitmadinahsa.com/en/destinations/the-seven-mosques']]),
  baniHaram:accessEntry('no','no',
    'Prévoyez la vue extérieure depuis les zones publiques. Confirmez localement l’ouverture de l’édifice avant de prévoir une visite intérieure.',
    'خططوا لمشاهدة المسجد من الأماكن العامة. استفسروا محليًا عن فتحه قبل تخصيص وقت لزيارة الداخل.'),
  uhud:accessEntry('no','no',
    'Les abords publics du mont et du site des martyrs se visitent sans billet. Suivez la signalétique du cimetière et les accès balisés. Si vous montez sur le mont des Archers, le terrain est irrégulier et exposé.',
    'يمكن زيارة محيط الجبل وموقع الشهداء دون تذكرة. اتّبعوا لوحات المقبرة والمسارات المحددة. أرض جبل الرماة غير مستوية ومكشوفة لمن يختار الصعود.',
    [[['Site officiel de la bataille d’Uhud','بطاقة موقع غزوة أُحد'],'https://visitmadinahsa.com/en/destinations/the-battle-of-uhud-site']]),
  miqat:accessEntry('no','no',
    'Le miqat et ses installations se rejoignent sans billet de visite. Préparez l’ihram avant de franchir le miqat. Le permis de la Omra se gère séparément dans Nusuk.',
    'يمكن التوقف في الميقات واستخدام مرافقه دون تذكرة زيارة. استعدّوا للإحرام قبل تجاوز الميقات. يُستخرج تصريح العمرة بشكل مستقل عبر نسك.',
    [umrahPermit,[['Services du miqat','مرافق الميقات'],'https://pep.gov.sa/en/news/901']]),
  badrMosque:accessEntry('no','no',
    'Les abords de la mosquée Al-Arish se visitent librement. Pour entrer, vérifiez les heures de prière et l’ouverture. Une excursion organisée sur le parcours de Badr se réserve auprès de son organisateur.',
    'يمكن زيارة محيط مسجد العريش دون تذكرة. للدخول راعوا مواقيت الصلاة وفتح المسجد. تُحجز الجولات المنظمة في مسار بدر لدى الجهة المقدمة لها.',
    [[['Parcours culturel de Badr','مسار بدر الثقافي'],'https://visitmadinahsa.com/ar/experiences/badr-path']]),
  badrMartyrs:accessEntry('no','no',
    'Prévoyez la visite des abords publics et suivez les consignes du cimetière. L’accès intérieur et l’accompagnement dépendent des règles locales. En voiture, gardez le cimetière et le terrain historique comme repères séparés.',
    'خططوا لزيارة المحيط العام واتّبعوا تعليمات المقبرة. الدخول إلى الداخل والمرافقة خاضعان للقواعد المحلية. ميّزوا بين موقع المقبرة وميدان الغزوة في الملاحة.',
    [[['Parcours culturel de Badr','مسار بدر الثقافي'],'https://visitmadinahsa.com/ar/experiences/badr-path']]),
  fairmont:accessEntry('mixed','required',
    'Prévoyez votre confirmation d’hébergement. Arrivée en chambre à partir de 16 h et départ avant 12 h selon l’hôtel. Le parking clients est payant, à l’entrée L1. Demandez à la conciergerie le tarif et le meilleur accès en voiture.',
    'احتفظوا بتأكيد حجز الإقامة. تسجيل الدخول من الساعة 16:00 والمغادرة قبل 12:00 وفق الفندق. موقف النزلاء مدفوع عند مدخل L1. اسألوا الاستقبال عن التعرفة وأفضل مسار للسيارة.',
    [[['Infos du Fairmont et accès L1','معلومات فيرمونت ومدخل L1'],'https://www.fairmont.com/fr/hotels/makkah/makkah-clock-royal-tower/guest-services.html']]),
  haram:accessEntry('no','umrah',
    'Il n’y a pas de ticket touristique pour la prière ou la Omra. Demandez le permis de Omra et choisissez le créneau disponible dans Nusuk avant de vous présenter. Gardez le permis accessible et suivez les portes et niveaux indiqués par les agents.',
    'لا توجد تذكرة سياحية للصلاة أو العمرة. استخرجوا تصريح العمرة واختاروا موعدًا متاحًا عبر نسك قبل التوجه إلى الحرم. أبقوا التصريح جاهزًا واتّبعوا الأبواب والطوابق التي يحددها العاملون.',
    [umrahPermit,mobilityHaram]),
  kingGate:accessEntry('no','no',
    'Pas de billet ni de rendez-vous spécifique pour la porte. Pour la Omra, ayez le permis Nusuk. Si la porte est fermée ou réservée à un flux, suivez la signalétique vers l’entrée autorisée.',
    'لا توجد تذكرة أو موعد خاص بالباب. لأداء العمرة جهّزوا تصريح نسك. إذا كان الباب مغلقًا أو مخصصًا لمسار معين، اتّبعوا اللوحات نحو المدخل المسموح به.',
    [[['Principales portes du Haram','الأبواب الرئيسية للحرم'],'https://www.spa.gov.sa/en/N2384949']]),
  safa:accessEntry('no','no',
    'Aucun billet séparé pour le sa’i. Une voiturette électrique est un service optionnel payant. Demandez aux agents le niveau et le point de départ adaptés à votre groupe.',
    'لا توجد تذكرة منفصلة للسعي. العربة الكهربائية خدمة اختيارية مدفوعة. اسألوا العاملين عن الطابق ونقطة الانطلاق المناسبة لمجموعتكم.',
    [mobilityHaram]),
  marwa:accessEntry('no','no',
    'Aucun billet séparé pour le sa’i. Convenez d’un point de rencontre après Marwa. Le guide de terrain signale une coupe de fin de rite gratuite pour femmes et hommes. Demandez le point disponible aux agents.',
    'لا توجد تذكرة منفصلة للسعي. اتفقوا على نقطة لقاء بعد المروة. يذكر دليل الخدمات قصّ الشعر مجانًا للتحلل للنساء والرجال. اسألوا الموظفين عن النقطة المتاحة.',
    [[['Services de fin de rite · Alharamain','خدمات التحلل · هيئة الحرمين'],'https://alharamain.gov.sa/public/?module=services_directory_ar']]),
  haramLibrary:accessEntry('check','check',
    'Dans la Mosquée sacrée, la FAQ situe la bibliothèque au deuxième étage de l’extension du roi Fahd. Renseignez-vous sur le créneau de votre section en arrivant.',
    'تذكر الأسئلة الشائعة أن المكتبة داخل الحرم في الطابق الثاني من توسعة الملك فهد. اسألوا عند الوصول عن موعد القسم المعني.',
    [[['Bibliothèque · FAQ Alharamain','المكتبة · أسئلة هيئة الحرمين'],'https://alharamain.gov.sa/public/?page=faq-fr']]),
  kiswah:accessEntry('freePass','required',
    'Créez un compte visiteur sur le portail, choisissez le créneau et inscrivez les accompagnants. Le permis est gratuit. Le service officiel indique un contact au +966 12 573 2333.',
    'أنشئوا حساب زائر في البوابة، اختاروا الموعد وسجّلوا المرافقين. التصريح مجاني. رقم التواصل الرسمي ‎+966 12 573 2333.',
    [[['Demander le permis gratuit','طلب التصريح المجاني'],'https://alharamain.gov.sa/public/?module=service_ar&url_title=kiswah-complex']]),
  hira:accessEntry('mixed','recommended',
    'Accès libre aux espaces communs du quartier. L’Exposition de la Révélation affiche 30 SAR en individuel et 25 SAR en catégorie groupe. Vérifiez si votre groupe remplit les conditions et choisissez votre créneau avant d’y aller.',
    'الدخول إلى المساحات العامة في الحي متاح دون تذكرة. يعرض معرض الوحي 30 ريالًا للتذكرة الفردية و25 ريالًا لفئة المجموعات. تحقّقوا من شروط فئة المجموعات واختاروا الموعد قبل الذهاب.',
    [[['Billets de l’Exposition de la Révélation','تذاكر معرض الوحي'],'https://hihala.com/en/e/revelation-exhibition/']]),
  hiraCave:accessEntry('freePass','recommended',
    'La montée à pied est gratuite et Hi Hala propose un billet à 0 SAR. Prenez-le à l’avance et confirmez l’ouverture du sentier. La grotte et les deux expositions ont des accès distincts.',
    'الصعود سيرًا مجاني، وتوفر حيهلا تذكرة بقيمة 0 ريال. احجزوها مسبقًا وتحقّقوا من فتح المسار. للغار والمعرضَين مداخل منفصلة.',
    [[['Prendre le billet gratuit de Hira','حجز تذكرة الصعود المجانية لغار حراء'],'https://hihala.com/en/e/hira-cave/']]),
  quranMuseum:accessEntry('paid','recommended',
    'La billetterie affiche 30 SAR en individuel et 25 SAR en catégorie groupe. Le billet du musée est distinct de celui de l’Exposition de la Révélation. Vérifiez la catégorie et les horaires du jour, en particulier le vendredi.',
    'تعرض المنصة 30 ريالًا للتذكرة الفردية و25 ريالًا لفئة المجموعات. تذكرة المتحف منفصلة عن تذكرة معرض الوحي. تحقّقوا من الفئة وساعات الزيارة، وخصوصًا يوم الجمعة.',
    [[['Billets du Musée du Saint Coran','تذاكر متحف القرآن الكريم'],'https://hihala.com/en/e/quran-museum/']]),
  thawr:accessEntry('check','check',
    'Un quartier culturel au pied du mont a été présenté en novembre 2026. Les modalités d’entrée et les horaires des expositions restent à confirmer. Vérifiez les activités ouvertes avant de faire le déplacement.',
    'عُرض الحي الثقافي عند سفح الجبل في نوفمبر 2026. تحقّقوا من شروط الدخول ومواعيد المعارض، ومن الأنشطة المتاحة قبل الذهاب.',
    [[['Présentation officielle du quartier','التعريف الرسمي بالحي الثقافي'],'https://www.spa.gov.sa/en/N2734536']]),
  thawrCave:accessEntry('no','check',
    'Discover Makkah indique la grotte comme visite gratuite et présente séparément une expérience accompagnée. Vérifiez l’ouverture du sentier et renseignez-vous auprès du quartier culturel si vous préférez une visite organisée.',
    'يعرض موقع اكتشف مكة زيارة الغار على أنها مجانية ويعرض تجربة بمرافقة بشكل مستقل. تحقّقوا من فتح المسار واستفسروا لدى الحي الثقافي إذا أردتم جولة منظمة.',
    [[['Accès au mont et à la grotte','الوصول إلى الجبل والغار'],'https://www.discovermakkah.sa/en/places-worth-visiting/stories-from-the-heart-of-mecca/mount-and-cave-thawr'],[['Randonnée proposée par Discover Makkah','تجربة الصعود على موقع اكتشف مكة'],'https://www.discovermakkah.sa/en/activities/experiences-and-packages/trails/exploring-cave-of-thawr']]),
  mina:accessEntry('no','no',
    'Pour un passage dans les zones publiques hors Hajj, suivez les voies ouvertes. Les campements et les accès du Hajj obéissent à des règles distinctes. Aucun billet de visite générale n’est annoncé pour les voies publiques.',
    'للمرور في الأماكن العامة خارج الحج، التزموا بالطرق المفتوحة. للمخيمات ومداخل الحج ضوابط منفصلة. لم يُعلن عن تذكرة زيارة عامة للطرق المفتوحة.'),
  bayah:accessEntry('no','no',
    'Les abords autorisés se voient sans billet. L’ouverture intérieure et la dépose près des Jamarat sont à confirmer localement. Regardez la façade si les portes sont fermées.',
    'يمكن مشاهدة المحيط المسموح به دون تذكرة. تحقّقوا محليًا من فتح المسجد ومكان النزول قرب الجمرات. اكتفوا بمشاهدة الواجهة إذا كان الباب مغلقًا.'),
  arafat:accessEntry('no','no',
    'Hors Hajj, les portions publiques ouvertes se visitent sans billet. Suivez les restrictions de circulation du jour. La visite peut se faire au pied du mont sans monter.',
    'خارج الحج، يمكن زيارة الأجزاء العامة المفتوحة دون تذكرة. راعوا قيود المرور في يوم الزيارة. يمكن الاكتفاء بالتوقف عند سفح الجبل.'),
  muzdalifah:accessEntry('no','no',
    'Les abords accessibles d’Al-Mash‘ar al-Haram ne nécessitent pas de billet de visite. Vérifiez l’accès à la mosquée et utilisez un emplacement de dépose autorisé.',
    'لا تُطلب تذكرة لزيارة المحيط المتاح للمشعر الحرام. تحقّقوا من إمكانية دخول المسجد واستخدموا مكان نزول مسموحًا.',
    [[['Fiche de la mosquée','بطاقة مسجد المشعر الحرام'],'https://www.discovermakkah.sa/en/places-worth-visiting/landmarks/al-mash-ar-al-haram-mosque']]),
  hudaybiyyah:accessEntry('no','no',
    'Prévoyez une halte extérieure sans billet sur la route de Djeddah. Respectez les limites du site historique. L’accès intérieur dépend de l’ouverture et des consignes locales.',
    'خططوا لتوقف خارجي دون تذكرة على طريق جدة. راعوا حدود الموقع التاريخي. دخول المسجد مرتبط بفتحه والتعليمات المحلية.',
    [[['Fiche d’Al-Hudaybiyyah','بطاقة الحديبية'],'https://www.discovermakkah.sa/en/places-worth-visiting/stories-from-the-heart-of-mecca/al-hudaibiyah']]),
  babMakkah:accessEntry('no','no',
    'La porte et les ruelles publiques d’Al-Balad se parcourent sans billet ni réservation. Garez-vous en périphérie ou choisissez une dépose, puis continuez à pied. Les visites guidées et certains bâtiments ont leurs propres conditions.',
    'يمكن زيارة الباب وأزقة البلد العامة دون تذكرة أو حجز. صفّوا السيارة خارج الأزقة أو اختاروا نقطة نزول، ثم أكملوا سيرًا. للجولات المنظمة وبعض المباني شروطها الخاصة.',
    [[['Guide officiel d’Al-Balad','دليل جدة التاريخية الرسمي'],'https://jeddahalbalad.sa/visit_al_balad']]),
  shafii:accessEntry('no','no',
    'La façade et les rues autour de la mosquée sont accessibles sans billet. Pour l’intérieur, demandez sur place si la visite est possible et respectez les temps de prière.',
    'يمكن مشاهدة الواجهة والأزقة المحيطة دون تذكرة. استفسروا في الموقع عن إمكانية الدخول وراعوا أوقات الصلاة.',
    [[['Mosquées d’Al-Balad','مساجد جدة التاريخية'],'https://jeddahalbalad.sa/visit_al_balad']]),
  nassif:accessEntry('mixed','check',
    'La place et la façade se visitent librement. Confirmez l’ouverture et les conditions de l’intérieur auprès du quartier. Des personnes ont trouvé la maison fermée malgré une visite planifiée.',
    'يمكن زيارة الساحة ومشاهدة الواجهة دون تذكرة. أكّدوا فتح الداخل وشروطه لدى إدارة الحي. أفاد بعض الزوار أنهم وجدوا البيت مغلقًا رغم التخطيط لزيارته.',
    [[['Vérifier l’accès avec Al-Balad','التحقق من الوصول لدى إدارة البلد'],'https://jeddahalbalad.sa/visit_al_balad'],[['Avis de visiteurs','آراء زوار بيت نصيف'],'https://www.tripadvisor.com/Attraction_Review-g295419-d319500-Reviews-Nassif_House_Museum-Jeddah_Makkah_Province.html']]),
  teamlab:accessEntry('closed','closed',
    'teamLab annonce une fermeture depuis le 16 novembre 2026 jusqu’à nouvel ordre. Attendez l’annonce de réouverture avant de chercher un billet horodaté. Vous pouvez garder la promenade dans Al-Balad et choisir la Maison des arts islamiques ou l’aquarium.',
    'أعلن تيم لاب إغلاقه من 16 نوفمبر 2026 حتى إشعار آخر. انتظروا إعلان إعادة الافتتاح قبل البحث عن تذكرة بموعد. يمكن الإبقاء على جولة البلد واختيار دار الفنون الإسلامية أو الأكواريوم.',
    [[['Consulter l’annonce de teamLab','قراءة إعلان تيم لاب'],'https://teamlab-jeddah.com/en']]),
  tayebat:accessEntry('paid','check',
    'Le musée est payant. Confirmez le tarif, l’ouverture et les conditions pour votre groupe, surtout si vous visez une visite en milieu de journée. Les circuits avec transport vendent un forfait distinct.',
    'المتحف مدفوع. تحقّقوا من التعرفة والفتح وشروط المجموعات، خاصةً عند التخطيط لزيارة وسط النهار. تُباع الجولات التي تشمل النقل كباقات منفصلة.',
    [[['Fiche Visit Saudi','بطاقة المتحف على روح السعودية'],'https://www.visitsaudi.com/ar/do/culture/tayebat-museum']]),
  islamicArts:accessEntry('check','check',
    'Consultez la billetterie de la Maison des arts islamiques. Si aucun créneau ou tarif ne s’affiche, contactez le musée avant le déplacement. Le musée est au 4e étage de Jeddah Park.',
    'راجعوا صفحة تذاكر دار الفنون الإسلامية. إذا لم يظهر موعد أو سعر، فاتصلوا بالمتحف قبل الذهاب. يقع المتحف في الطابق 4 من جدة بارك.',
    [[['Billetterie du musée','تذاكر المتحف'],'https://www.iarts.sa/en/shop/category/tickets-1'],[['Contact et localisation','الاتصال والموقع'],'https://www.iarts.sa/en/contactus']]),
  corniche:accessEntry('no','no',
    'La promenade publique ne demande ni billet ni rendez-vous. Stationnement, attractions et clubs privés peuvent avoir leurs propres tarifs. Consultez les avis de voyage pour choisir un secteur éloigné des installations portuaires.',
    'الممشى العام لا يتطلب تذكرة أو موعدًا. قد تكون للمواقف والأنشطة والأندية الخاصة رسوم منفصلة. راجعوا إرشادات السفر عند اختيار مكان بعيد عن المنشآت المينائية.',
    [[['Guide de Djeddah','دليل جدة'],'https://www.visitsaudi.com/en/destinations/jeddah/stories/must-do-experiences-in-jeddah']]),
  rahma:accessEntry('no','no',
    'Le point de vue extérieur sur la mosquée flottante est sans billet. Pour accéder à la salle de prière, suivez les conditions d’ouverture et les indications à l’entrée.',
    'مشاهدة المسجد العائم من الخارج دون تذكرة. لدخول المصلى اتّبعوا أوقات الفتح والتعليمات عند المدخل.'),
  aquarium:accessEntry('paid','recommended',
    'L’aquarium vend des billets. Vérifiez si la formule inclut le spectacle des dauphins. S’il vous intéresse, choisissez son horaire et confirmez les places pour tous avant de partir.',
    'الأكواريوم يتطلب تذكرة. تحقّقوا هل تشمل الباقة عرض الدلافين. إذا أردتم حضوره، اختاروا موعده وأكّدوا الأماكن للجميع قبل الذهاب.',
    [[['Billetterie de l’aquarium','تذاكر فقيه أكواريوم'],'https://fakiehaquarium.com//en/campaign']]),
  baylasun:accessEntry('mixed','registration',
    'Pour entrer en voiture dans KAEC, inscrivez les visiteurs et le véhicule sur le portail de la ville. Gardez la confirmation et le permis d’accès. Marina, plages privées et activités peuvent demander leur propre billet.',
    'لدخول مدينة الملك عبد الله الاقتصادية بالسيارة، سجّلوا الزوار والمركبة على بوابة المدينة. احتفظوا بالتأكيد وتصريح الدخول. قد تتطلب المارينا والشواطئ الخاصة والأنشطة تذاكر منفصلة.',
    [[['Inscrire le groupe et la voiture','تسجيل الزوار والمركبة'],'https://www.kaec.net/en/visit-2/']]),
  rabigh:accessEntry('no','no',
    'La corniche publique est une halte sans billet ni créneau. Utilisez un parking public et vérifiez les accès du jour et les avis de sécurité avant le détour.',
    'الكورنيش العام محطة دون تذكرة أو موعد. استخدموا موقفًا عامًا وتحقّقوا من الطرق المتاحة وإرشادات السلامة قبل تغيير المسار.'),
  yanbu:accessEntry('mixed','no',
    'La balade dans les rues de Yanbu Al-Balad se fait sans billet. Les maisons, musées et animations ont des horaires et des conditions propres. Vérifiez une adresse précise avant de modifier l’itinéraire.',
    'يمكن التجول في أزقة ينبع البلد دون تذكرة. للبيوت والمتاحف والفعاليات مواعيد وشروط خاصة. تحقّقوا من المكان المحدد قبل تعديل المسار.')
};

const visitAdvice = [
  {
    title:['Médine · réserver la Rawda et la Sîra','المدينة · حجز الروضة ومتحف السيرة'],
    tips:[
      ['Connectez chaque membre éligible dans Nusuk dès que les dates sont fixées. Les créneaux changent. Vérifiez l’état de confirmation et la porte indiquée le jour même. Gardez un téléphone chargé avec de la connexion.','جهّزوا حساب نسك لكل فرد مؤهل عند تثبيت التواريخ. تتغير المواعيد، لذا راجعوا حالة التأكيد والباب المحدد في يوم الزيارة. أبقوا الهاتف مشحونًا ومتصلًا بالإنترنت.'],
      ['Si aucun créneau n’est affiché, revérifiez l’application. La voie instantanée est officielle quand elle est proposée dans Nusuk à proximité de la mosquée. Sa disponibilité varie.','إذا لم يظهر موعد، أعيدوا التحقق من التطبيق. المسار الفوري خدمة رسمية حين يظهر في نسك قرب المسجد، وتختلف إتاحته.'],
      ['Fixez un point de rencontre pour les groupes hommes et femmes. Réservez le musée dans la bonne langue à un autre horaire, avec du temps pour les files et les déplacements.','حدّدوا نقطة لقاء لمجموعتَي الرجال والنساء. احجزوا المتحف باللغة المطلوبة في وقت آخر مع فسحة للانتظار والتنقل.']
    ],
    sources:[
      [['Nusuk · règles de la Rawda','نسك · ضوابط الروضة'],'https://www.nusuk.sa/fr/service/rawdah-permit/'],
      [['Autorité des Deux Saintes Mosquées · voie instantanée','هيئة الحرمين · المسار الفوري'],'https://alharamain.gov.sa/public/?page=nusuk-en'],
      [['Retour de pèlerins · Reddit','تجربة معتمرين · ريديت'],'https://www.reddit.com/r/Umrah/comments/1xjsykr/5_things_i_wish_i_knew_before_my_first_umrah/']
    ]
  },{
    title:['Fairmont et Haram · prévoir les déplacements','فيرمونت والحرم · الاستعداد للتنقل'],
    tips:[
      ['Des clients du Fairmont décrivent plusieurs ascenseurs et un passage par le centre commercial. Demandez à l’arrivée le chemin piéton jusqu’à l’esplanade, puis gardez une photo du repère de retour. Prévoyez de la marge à l’approche des prières.','يذكر نزلاء فيرمونت أنهم استخدموا أكثر من مصعد ومرّوا بالمركز التجاري. اسألوا عند الوصول عن طريق المشاة إلى الساحات، وصوّروا معلم العودة. اتركوا وقتًا إضافيًا قرب الصلوات.'],
      ['Les créneaux réputés calmes changent. Consultez l’indicateur officiel d’affluence du tawaf et du sa’i et vérifiez votre permis Nusuk. Convenez d’un lieu de rendez-vous précis à l’extérieur avec le groupe.','تتغير أوقات قلة الازدحام. راجعوا مؤشر كثافة الطواف والسعي الرسمي وتصريح نسك. اتفقوا مع المجموعة على نقطة لقاء واضحة خارج المسجد.'],
      ['Les pèlerins recommandent un compteur et une pochette pour les chaussures. Si l’un de vous a besoin d’assistance, repérez les fauteuils ou les voiturettes officielles et le point où le reste du groupe pourra le retrouver.','ينصح بعض المعتمرين بعدّاد وحافظة للأحذية. إذا احتاج أحدكم إلى مساعدة، حدّدوا مواقع الكراسي المتحركة أو العربات الرسمية ونقطة الالتقاء ببقية المجموعة.']
    ],
    sources:[
      [['Affluence officielle du Haram','مؤشر كثافة الحرم الرسمي'],'https://alharamain.gov.sa/public/?module=mataf_say_en'],
      [['Retours sur le Fairmont · Tripadvisor','تجارب فيرمونت · تريب أدفايزر'],'https://www.tripadvisor.com/Hotel_Review-g293993-d1933375-Reviews-or80-Makkah_Clock_Royal_Tower_A_Fairmont_Hotel-Mecca_Makkah_Province.html'],
      [['Retour de pèlerins · Reddit','تجربة معتمرين · ريديت'],'https://www.reddit.com/r/Umrah/comments/1xjsykr/5_things_i_wish_i_knew_before_my_first_umrah/'],
      mobilityHaram
    ]
  },{
    title:['Uhud et Badr · terrain et étapes en voiture','أُحد وبدر · التضاريس والتنقل بالسيارة'],
    tips:[
      ['À Uhud, faites d’abord le tour des abords publics et repérez le mont des Archers. Les visiteurs qui veulent éviter les pentes peuvent rester en bas. Les consignes du cimetière s’appliquent sur place.','في أُحد ابدؤوا بجولة في المحيط العام وحددوا جبل الرماة. يمكن لمن يرغب في تفادي المنحدرات البقاء عند السفح. تُتّبع تعليمات المقبرة في الموقع.'],
      ['Badr est une sortie à part entière. Les témoignages et vidéos distinguent la mosquée, le cimetière et le terrain historique. Préchargez la carte, convenez des arrêts avec le chauffeur et demandez si l’explication historique et le retour sont inclus.','زيارة بدر جولة مستقلة. تميّز التجارب والفيديوهات بين المسجد والمقبرة وميدان الغزوة. حمّلوا الخريطة مسبقًا، واتفقوا مع السائق على المحطات، واسألوا إن كان الشرح والرجوع مشمولَين.'],
      ['Si vous voulez visiter sans gérer une longue journée en ihram, choisissez l’aller-retour à Badr depuis Médine un jour distinct. Pour la voiture, vérifiez le nombre de places et le volume de bagages.','إذا أردتم الزيارة دون إطالة يوم السفر بالإحرام، اختاروا الذهاب إلى بدر والعودة من المدينة في يوم مستقل. تحقّقوا من عدد المقاعد وسعة الأمتعة في السيارة.']
    ],
    sources:[
      [['Site d’Uhud · Visit Madinah','موقع أُحد · روح المدينة'],'https://visitmadinahsa.com/en/destinations/the-battle-of-uhud-site'],
      [['Trajet filmé vers Badr · YouTube','الطريق إلى بدر بالفيديو · يوتيوب'],'https://www.youtube.com/watch?v=UYjrX_95_m4'],
      [['Avis de visiteurs à Badr · Tripadvisor','آراء زوار بدر · تريب أدفايزر'],'https://www.tripadvisor.com/Attraction_Review-g298551-d319512-Reviews-Mosque_of_Badr-Medina_Al_Madinah_Province.html']
    ]
  },{
    title:['Hira et Thawr · décider qui monte','حراء وثور · تحديد من سيصعد'],
    tips:[
      ['À Hira, partez du quartier culturel par le sentier aménagé. Les témoignages décrivent des passages étroits près de la grotte et des marches glissantes sous la pluie. Prenez de l’eau et des chaussures adhérentes, et renoncez à la montée si le sol est mouillé ou si l’accès est fermé.','في حراء ابدؤوا من الحي الثقافي عبر المسار المهيأ. تصف التجارب ممرات ضيقة قرب الغار ودرجًا زلقًا عند المطر. خذوا ماءً وأحذية ثابتة، وأجّلوا الصعود إذا كان المسار مبتلًا أو مغلقًا.'],
      ['Fixez un point de rendez-vous au pied du mont. Le musée et l’Exposition de la Révélation constituent une visite à eux seuls si une partie du groupe préfère rester en bas.','حدّدوا نقطة لقاء عند السفح. يشكّل المتحف ومعرض الوحي زيارة متكاملة لمن يفضّل البقاء في الأسفل.'],
      ['À Thawr, les durées rapportées varient selon la condition physique, les pauses et le point de départ. Vérifiez l’accès avant de partir et gardez du temps pour le retour. Ne programmez pas les deux ascensions le même jour si le groupe souhaite avancer à son rythme.','في ثور تختلف مدة الصعود بحسب اللياقة والاستراحات ونقطة البداية. تحقّقوا من فتح المسار واتركوا وقتًا للعودة. افصلوا بين الصعودين إذا رغب أفراد المجموعة في السير بوتيرتهم.']
    ],
    sources:[
      [['Hi Hala · sentier de Hira','حيهلا · مسار حراء'],'https://hihala.com/en/e/hira-cave/'],
      [['Retour de randonnée à Hira · Reddit','تجربة صعود حراء · ريديت'],'https://www.reddit.com/r/Umrah/comments/1x8xwsr/jabal_noor_hike_experience_and_tips_for_novice/'],
      [['Avis de randonneurs à Thawr · Tripadvisor','آراء زوار جبل ثور · تريب أدفايزر'],'https://www.tripadvisor.com/Attraction_Review-g293993-d23815655-Reviews-Jabal_Thawr-Mecca_Makkah_Province.html']
    ]
  },{
    title:['Djeddah · organiser la vieille ville et les billets','جدة · تنظيم زيارة البلد والتذاكر'],
    tips:[
      ['Plusieurs voyageurs préfèrent Al-Balad en fin d’après-midi ou en soirée, quand les souks s’animent. Pour visiter un intérieur comme la maison Nassif, confirmez son ouverture séparément et gardez le circuit à pied si l’accès est fermé.','يفضّل عدة زوار زيارة البلد آخر العصر أو مساءً حين تنشط الأسواق. لزيارة داخل بيت نصيف مثلًا، تحقّقوا من فتحه مسبقًا واحتفظوا بجولة المشي إذا كان مغلقًا.'],
      ['Vérifiez les deux horaires de l’aquarium et du spectacle avant d’acheter. Pour la Maison des arts islamiques, repérez le 4e étage de Jeddah Park. teamLab reste une option à revoir après une annonce de réouverture.','تحقّقوا من موعد دخول الأكواريوم وموعد العرض قبل الشراء. توجد دار الفنون الإسلامية في الطابق 4 من جدة بارك. يمكن إعادة النظر في تيم لاب بعد إعلان فتحه.'],
      ['En voiture, séparez la vieille ville, les musées et le front de mer en blocs. Laissez une marge pour le stationnement et vérifiez l’avis de voyage avant de choisir une balade près du littoral.','عند استخدام السيارة، خصّصوا أوقاتًا منفصلة للبلد والمتاحف والواجهة البحرية. اتركوا وقتًا للمواقف وراجعوا إرشادات السفر قبل اختيار جولة قرب الساحل.']
    ],
    sources:[
      [['Avis locaux sur Al-Balad · Reddit','تجارب محلية في البلد · ريديت'],'https://www.reddit.com/r/Jeddah/comments/1wep26j/travelling_question/'],
      [['Avis sur Al-Balad · Tripadvisor','آراء زوار البلد · تريب أدفايزر'],'https://www.tripadvisor.com/Attraction_Review-g295419-d319501-Reviews-Al_Balad-Jeddah_Makkah_Province.html'],
      [['Billetterie et spectacle de l’aquarium','تذاكر الأكواريوم والعرض'],'https://fakiehaquarium.com//en/campaign'],
      [['Statut officiel de teamLab','الحالة الرسمية لتيم لاب'],'https://teamlab-jeddah.com/en']
    ]
  }
];

const safaMarwaReviews = 'https://www.tripadvisor.com/Attraction_Review-g293993-d4559047-Reviews-Safa_to_Marwa-Mecca_Makkah_Province.html';
const thawrReviews = 'https://www.tripadvisor.com/Attraction_Review-g293993-d23815655-Reviews-Jabal_Thawr-Mecca_Makkah_Province.html';

const tripadvisorByPlace = {
  nabawi:['https://www.tripadvisor.com/Attraction_Review-g298551-d319516-Reviews-Al_Masjid_an_Nabawi-Medina_Al_Madinah_Province.html',
    ['Tripadvisor · mosquée du Prophète','تريب أدفايزر · المسجد النبوي']],
  sira:['https://www.tripadvisor.com/Attraction_Review-g298551-d24143020-Reviews-The_International_Fair_And_Museum_Of_The_Prophet_s_Biography_And_Islamic_Civiliz.html'],
  quba:['https://www.tripadvisor.com/Attraction_Review-g298551-d2649200-Reviews-Masjid_Quba-Medina_Al_Madinah_Province.html'],
  ghamama:['https://www.tripadvisor.com/Attraction_Review-g298551-d11721733-Reviews-Masjid_Al_Ghamamah-Medina_Al_Madinah_Province.html'],
  qiblatayn:['https://www.tripadvisor.com/Attraction_Review-g298551-d2649199-Reviews-Masjid_Al_Qiblatayn-Medina_Al_Madinah_Province.html'],
  trench:['https://www.tripadvisor.com/Attraction_Review-g298551-d7148007-Reviews-The_Seven_Mosques-Medina_Al_Madinah_Province.html'],
  uhud:['https://www.tripadvisor.com/Attraction_Review-g298551-d319509-Reviews-Mount_Uhud-Medina_Al_Madinah_Province.html',
    ['Tripadvisor · mont Uhud','تريب أدفايزر · جبل أُحد']],
  badrMosque:['https://www.tripadvisor.com/Attraction_Review-g298551-d319512-Reviews-Mosque_of_Badr-Medina_Al_Madinah_Province.html'],
  fairmont:['https://www.tripadvisor.com/Hotel_Review-g293993-d1933375-Reviews-Makkah_Clock_Royal_Tower_A_Fairmont_Hotel-Mecca_Makkah_Province.html'],
  haram:['https://www.tripadvisor.com/Attraction_Review-g293993-d6881993-Reviews-Masjidil_Haram_Mekkah-Mecca_Makkah_Province.html'],
  safa:[safaMarwaReviews,['Tripadvisor · parcours Safa–Marwa','تريب أدفايزر · مسار الصفا والمروة']],
  marwa:[safaMarwaReviews,['Tripadvisor · parcours Safa–Marwa','تريب أدفايزر · مسار الصفا والمروة']],
  hira:['https://www.tripadvisor.com/Attraction_Review-g293993-d26721603-Reviews-Hira_Cultural_District-Mecca_Makkah_Province.html',
    ['Tripadvisor · quartier de Hira','تريب أدفايزر · حي حراء']],
  hiraCave:['https://www.tripadvisor.com/Attraction_Review-g293993-d319521-Reviews-Jabal_al_Nour-Mecca_Makkah_Province.html',
    ['Tripadvisor · Jabal al-Nour','تريب أدفايزر · جبل النور']],
  thawr:[thawrReviews,['Tripadvisor · mont Thawr','تريب أدفايزر · جبل ثور']],
  thawrCave:[thawrReviews,['Tripadvisor · randonnée à Thawr','تريب أدفايزر · صعود جبل ثور']],
  arafat:['https://www.tripadvisor.com/Attraction_Review-g293993-d4701157-Reviews-Jabal_e_Rehmat-Mecca_Makkah_Province.html',
    ['Tripadvisor · Jabal al-Rahma','تريب أدفايزر · جبل الرحمة']],
  babMakkah:['https://www.tripadvisor.com/Attraction_Review-g295419-d319501-Reviews-Al_Balad-Jeddah_Makkah_Province.html',
    ['Tripadvisor · quartier d’Al-Balad','تريب أدفايزر · حي البلد']],
  nassif:['https://www.tripadvisor.com/Attraction_Review-g295419-d319500-Reviews-Nassif_House_Museum-Jeddah_Makkah_Province.html'],
  teamlab:['https://www.tripadvisor.com/Attraction_Review-g295419-d33007657-Reviews-TeamLab_Borderless_Jeddah-Jeddah_Makkah_Province.html'],
  tayebat:['https://www.tripadvisor.com/Attraction_Review-g295419-d4090222-Reviews-Al_Tayebat_International_City-Jeddah_Makkah_Province.html'],
  corniche:['https://www.tripadvisor.com/Attraction_Review-g295419-d13535062-Reviews-Jeddah_Waterfront_Park-Jeddah_Makkah_Province.html'],
  rahma:['https://www.tripadvisor.com/Attraction_Review-g295419-d319513-Reviews-Al_Rahma_Mosque-Jeddah_Makkah_Province.html'],
  aquarium:['https://www.tripadvisor.com/Attraction_Review-g295419-d4020986-Reviews-Fakieh_Aquarium-Jeddah_Makkah_Province.html'],
  baylasun:['https://www.tripadvisor.com/Hotel_Review-g14951460-d5818966-Reviews-Bay_La_Sun_Hotel_Marina-King_Abdullah_Economic_City_Makkah_Province.html',
    ['Tripadvisor · hôtel et marina','تريب أدفايزر · الفندق والمارينا']],
  yanbu:['https://www.tripadvisor.com/Attraction_Review-g298554-d26025535-Reviews-Yanbu_Historic_Area-Yanbu_Al_Madinah_Province.html']
};

// Coordinates remain the navigation destination for the caves. The review links open the named listings.
const googleReviewQueries = {
  hiraCave:'Cave of Hira, Jabal Al Nour, Makkah',
  thawrCave:'Ghar Thawr, Jabal Thawr, Makkah'
};

const visitsOnSite = {
  nabawi:{
    note:['Pour la Rawda, vérifiez le statut du créneau et la porte dans votre permis le jour même. Gardez Nusuk ouvert sur un téléphone chargé et fixez un point de rencontre après les parcours séparés.',
      'للروضة، تحقّقوا من حالة الموعد والباب المحدد في التصريح في يوم الزيارة. أبقوا نسك مفتوحًا على هاتف مشحون وحدّدوا نقطة لقاء بعد المسارات المنفصلة.'],
    source:[['Retour de pèlerins · Reddit','تجربة معتمرين · ريديت'],'https://www.reddit.com/r/Umrah/comments/1xjsykr/5_things_i_wish_i_knew_before_my_first_umrah/']
  },
  sira:{
    note:['Choisissez la langue avant le paiement. Évitez de coller le départ de la visite guidée à votre rendez-vous de la Rawda, où l’attente peut varier.',
      'اختاروا اللغة قبل الدفع. اتركوا وقتًا بين موعد الروضة وبداية الجولة، لأن مدة الانتظار قد تختلف.'],
    source:[['Langues et départs du musée','لغات المتحف ومواعيد الجولات'],'https://med.ethaf.com/en/faqs']
  },
  fairmont:{
    note:['Des clients décrivent une correspondance entre ascenseurs et un passage par le centre commercial. Demandez à la réception quel ascenseur et quelle sortie piétonne prendre vers le Haram. Photographiez ce repère pour le retour.',
      'يذكر نزلاء أنهم بدّلوا المصعد ومرّوا بالمركز التجاري. اسألوا الاستقبال عن المصعد ومخرج المشاة المناسبين للحرم، وصوّروا معلمًا يسهل تحديده عند العودة.'],
    source:[['Retour de clients · Tripadvisor','تجربة نزلاء · تريب أدفايزر'],'https://www.tripadvisor.com/Hotel_Review-g293993-d1933375-Reviews-or80-Makkah_Clock_Royal_Tower_A_Fairmont_Hotel-Mecca_Makkah_Province.html']
  },
  haram:{
    note:['Avant de descendre du Fairmont, consultez l’affluence du tawaf et du sa’i. Convenez d’une porte de sortie ou d’un repère extérieur, surtout si le groupe se répartit entre plusieurs niveaux.',
      'قبل النزول من فيرمونت راجعوا كثافة الطواف والسعي. اتفقوا على باب خروج أو معلم خارج الحرم إذا توزّعت المجموعة على طوابق مختلفة.'],
    source:[['Indicateur officiel d’affluence','مؤشر الكثافة الرسمي'],'https://alharamain.gov.sa/public/?module=mataf_say_en']
  },
  hira:{
    note:['Pour un groupe partagé entre marcheurs et visiteurs du musée, fixez le rendez-vous au pied du Jabal al-Nour, dans le quartier culturel. Gardez des horaires distincts pour le sentier et les expositions.',
      'إذا انقسمت المجموعة بين الصعود وزيارة المتحف، حدّدوا اللقاء عند سفح جبل النور في الحي الثقافي. خصّصوا أوقاتًا منفصلة للمسار والمعارض.']
  },
  hiraCave:{
    note:['Des visiteurs signalent un passage étroit près de la grotte et des marches glissantes par temps de pluie. Emportez de l’eau, portez des chaussures adhérentes et gardez la visite du quartier culturel si le sentier est impraticable.',
      'يشير زوار إلى ضيق الممر قرب الغار وإلى انزلاق الدرج عند المطر. خذوا ماءً وارتدوا حذاءً ثابتًا، واكتفوا بزيارة الحي الثقافي إذا تعذّر الصعود.'],
    source:[['Retour sur le sentier · Reddit','تجربة صعود حراء · ريديت'],'https://www.reddit.com/r/Umrah/comments/1x8xwsr/jabal_noor_hike_experience_and_tips_for_novice/']
  },
  thawrCave:{
    note:['Les avis décrivent une montée soutenue. Prévoyez de l’eau, du temps pour redescendre et une option au pied du mont si certains préfèrent ne pas monter. Évitez de caler Hira le même jour.',
      'تصف الآراء صعودًا مجهدًا. خذوا ماءً واتركوا وقتًا للنزول، واتفقوا على بديل عند السفح لمن يفضّل عدم الصعود. من الأفضل تخصيص يوم آخر لحراء.']
  },
  uhud:{
    note:['Le repère mène au secteur des martyrs. Les personnes qui évitent les pentes peuvent voir le mont des Archers depuis le bas. Si vous montez, le sol est irrégulier et exposé au soleil.',
      'يؤدي المعلم إلى منطقة الشهداء. يمكن لمن يتفادى المنحدرات رؤية جبل الرماة من الأسفل. الأرض في الصعود غير مستوية ومكشوفة للشمس.'],
    source:[['Site de la bataille · Visit Madinah','موقع الغزوة · روح المدينة'],'https://visitmadinahsa.com/en/destinations/the-battle-of-uhud-site']
  },
  badrMartyrs:{
    note:['Enregistrez séparément la mosquée Al-Arish et le site des martyrs. Confirmez avec le chauffeur les arrêts réellement prévus et la durée sur place avant de quitter Médine.',
      'احفظوا موقع مسجد العريش وموقع الشهداء كلًا على حدة. أكّدوا مع السائق المحطات ومدة التوقف قبل مغادرة المدينة.'],
    source:[['Trajet filmé vers Badr · YouTube','الطريق إلى بدر بالفيديو · يوتيوب'],'https://www.youtube.com/watch?v=UYjrX_95_m4']
  },
  babMakkah:{
    note:['Des voyageurs trouvent les souks plus animés en fin d’après-midi. Déposez le groupe près de Bab Makkah puis poursuivez à pied vers la mosquée Al-Shafi‘i et la maison Nassif.',
      'يجد بعض الزوار الأسواق أكثر نشاطًا آخر العصر. اختاروا نقطة نزول قرب باب مكة، ثم تابعوا سيرًا نحو مسجد الشافعي وبيت نصيف.']
  },
  nassif:{
    note:['Des voyageurs ont trouvé la maison fermée à leur arrivée. Gardez un itinéraire à pied qui passe par la place et la façade si la visite intérieure n’est pas possible.',
      'وجد بعض الزوار البيت مغلقًا عند وصولهم. احتفظوا بمسار مشي يمر بالساحة والواجهة إذا تعذّرت زيارة الداخل.']
  },
  aquarium:{
    note:['Si le spectacle des dauphins vous intéresse, caler l’heure du spectacle d’abord vous évite d’attendre entre les deux visites. Vérifiez les deux accès avant de payer.',
      'إذا أردتم عرض الدلافين، حدّدوا موعده أولًا لتقليل الانتظار بين الزيارتين. تحقّقوا من تذكرتَي الدخول والعرض قبل الدفع.'],
    source:[['Horaires et billets de l’aquarium','مواعيد وتذاكر الأكواريوم'],'https://fakiehaquarium.com//en/campaign']
  }
};

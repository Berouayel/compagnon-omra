const travelPlaces = {
  airport:{
    name:['Aéroport de Médine (MED)','مطار المدينة المنورة (MED)'],
    map:'Prince Mohammad Bin Abdulaziz International Airport, Madinah',
    story:['L’aéroport Prince Mohammed ben Abdelaziz est à l’est de Médine. Il sert de point de départ si vous arrivez en avion.','يقع مطار الأمير محمد بن عبد العزيز شرق المدينة المنورة. وهو نقطة البداية عند القدوم بالطائرة.'],
    visit:['Depuis l’aéroport, rejoignez votre hôtel ou le centre. Le circuit du centre commence à la mosquée du Prophète.','توجّهوا من المطار إلى الفندق أو وسط المدينة. تبدأ جولة المركز من المسجد النبوي.'],
    sources:[[['Aéroport de Médine','مطار المدينة المنورة'],'https://www.tibahairports.com/']]
  },
  nabawi:{
    name:['Mosquée du Prophète et Rawda','المسجد النبوي والروضة الشريفة'],
    map:'Al Masjid an Nabawi, Madinah',
    story:['La mosquée construite à Médine après l’Hégire est devenue le cœur spirituel de la ville. La Rawda se trouve dans la partie historique de la mosquée, entre l’emplacement de la demeure du Prophète ﷺ et son minbar.','أصبح المسجد الذي بُني في المدينة بعد الهجرة قلبها الروحي. وتقع الروضة الشريفة في الجزء التاريخي من المسجد بين موضع بيت النبي ﷺ ومنبره.'],
    visit:['Prévoyez un temps pour prier et découvrir les cours. Réservez les créneaux de la Rawda dans Nusuk, qui organise les visites des hommes et des femmes. Si vous venez en voiture, choisissez un stationnement autorisé à proximité et rejoignez les entrées à pied.','خصّصوا وقتًا للصلاة والتجوّل في الساحات. احجزوا موعد الروضة عبر نسك، الذي ينظّم الزيارات للرجال والنساء. عند القدوم بالسيارة اختاروا موقفًا مسموحًا قرب المسجد وأكملوا سيرًا على الأقدام.'],
    sources:[[['Réservation de la Rawda sur Nusuk','حجز الروضة عبر نسك'],'https://www.nusuk.sa/service-details/152']]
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
    story:['Quba est associée à l’arrivée du Prophète ﷺ aux abords de Médine lors de l’Hégire. Saudipedia la présente comme la première mosquée construite en islam. Le bâtiment actuel a connu plusieurs reconstructions et agrandissements.','يرتبط قباء بوصول النبي ﷺ إلى أطراف المدينة عند الهجرة. وتذكر سعوديبيديا أنه أول مسجد بُني في الإسلام. وقد شهد المبنى الحالي إعادة بناء وتوسعات متعاقبة.'],
    visit:['Arrêtez-vous pour visiter la mosquée et prier si l’accès le permet. En famille, reliez cette halte à l’arrivée depuis La Mecque et aux premiers jours de la communauté à Médine.','توقفوا لزيارة المسجد والصلاة فيه إن تيسّر الدخول. ويمكن شرح صلته بالقدوم من مكة وبأيام المجتمع الإسلامي الأولى في المدينة.'],
    sources:[[['Histoire de Quba','تاريخ مسجد قباء'],'https://saudipedia.com/en/quba-mosque']]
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
    name:['Fairmont, Tour de l’Horloge','فيرمونت، برج الساعة'],
    map:'Makkah Clock Royal Tower, A Fairmont Hotel, Makkah',
    story:['L’hôtel se trouve dans le complexe de la Tour de l’Horloge, côté sud du Haram. C’est le repère de départ du parcours de la Omra et le point d’arrivée choisi pour les trajets en voiture vers La Mecque.','يقع الفندق في مجمع برج الساعة جنوب المسجد الحرام. وهو نقطة انطلاق مسار العمرة في الدليل ووجهة الوصول في رحلات السيارة إلى مكة.'],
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
    name:['Quartier culturel de Hira et Jabal al-Nour','حي حراء الثقافي وجبل النور'],
    map:'Hira Cultural District, Makkah',
    story:['Le Jabal al-Nour abrite la grotte de Hira, associée à la première révélation reçue par le Prophète ﷺ. Au pied du mont, le quartier culturel présente cet épisode et le thème de la Révélation dans un parcours d’exposition.','يضم جبل النور غار حراء المرتبط بنزول الوحي الأول على النبي ﷺ. وعند السفح يقدّم حي حراء الثقافي قصة هذه اللحظة وموضوع الوحي عبر معرض مخصص.'],
    visit:['Le repère conduit à l’exposition au pied du mont. C’est le point de départ le plus pratique en famille pour voir le relief et visiter le musée. La photo montre le Jabal al-Nour et la grotte en hauteur.','يقودكم الرابط إلى المعرض عند السفح، وهو نقطة مناسبة للعائلة لرؤية الجبل وزيارة المعرض. وتُظهر الصورة جبل النور والغار أعلى الجبل.'],
    sources:[[['Exposition de la Révélation','معرض الوحي'],'https://ww.spa.gov.sa/en/N2635808']]
  },
  thawr:{
    name:['Jabal Thawr et la grotte de Thawr','جبل ثور وغار ثور'],
    map:'Jabal Thawr, Makkah',
    story:['La grotte de Thawr est associée au départ de La Mecque vers Médine. Le Prophète ﷺ et Abou Bakr y ont trouvé refuge pendant l’Hégire. Hira évoque la Révélation, tandis que Thawr évoque l’Hégire.','يرتبط غار ثور بخروج النبي ﷺ من مكة إلى المدينة، إذ لجأ إليه مع أبي بكر رضي الله عنه أثناء الهجرة. يرتبط حراء بنزول الوحي، ويرتبط ثور بالهجرة.'],
    visit:['Pour une sortie en voiture, prévoyez un arrêt au pied du massif ou à un point de vue accessible. Le repère désigne la montagne. Un arrêt en bas permet aussi de raconter l’épisode aux enfants.','في جولة بالسيارة، اختاروا توقفًا عند السفح أو نقطة إطلالة متاحة. يشير الرابط إلى الجبل، ويمكن شرح قصة الغار للأطفال من أسفل.'],
    sources:[[['Histoire de la grotte de Thawr','تاريخ غار ثور'],'https://saudipedia.com/en/ghar-thawr']]
  },
  mina:{
    name:['Mina, la vallée des pèlerins','منى، وادي الحجاج'],
    map:'Mina Tent City, Makkah',
    story:['Mina est l’un des trois lieux saints parcourus pendant le Hajj. Les campements de la vallée accueillent les pèlerins aux jours prévus pour ce rite. Le secteur des Jamarat, où s’effectue la lapidation rituelle pendant le Hajj, est associé à Mina.','منى أحد المشاعر الثلاثة التي يمر بها الحاج. وتستقبل مخيماتها الحجاج في أيام المناسك، وفيها منطقة الجمرات التي يُؤدّى فيها رمي الجمرات خلال الحج.'],
    visit:['Prévoyez un passage par les voies ouvertes. Un guide peut montrer les différentes zones depuis un endroit public et expliquer comment Mina s’inscrit dans la succession des lieux du Hajj.','خطّطوا للمرور عبر الطرق المفتوحة. ويمكن لمرشد شرح أقسام الوادي من مكان عام وموقع منى في تسلسل مناسك الحج.'],
    sources:[[['Les lieux du Hajj','المشاعر المقدسة'],'https://saudipedia.com/en/holy-sites']]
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
    visit:['Si vous choisissez cette activité avec les enfants, consultez la billetterie et les consignes de visite de l’exploitant. Vous pouvez la placer avant ou après la promenade dans Al-Balad.','إذا اخترتم هذا النشاط مع الأطفال، راجعوا التذاكر وتعليمات الزيارة على موقع المعرض. يمكن ترتيب المحطة قبل التجوّل في البلد أو بعده.'],
    sources:[[['Billets et informations teamLab','تذاكر ومعلومات تيم لاب'],'https://www.teamlab.art/e/jeddah/']]
  },
  tayebat:{
    name:['Musée international Al-Tayebat','متحف مدينة الطيبات العالمية'],
    map:'Al Taybat International City Museum, Jeddah',
    story:['Le musée présente l’histoire de Djeddah et le patrimoine saoudien dans un ensemble inspiré de l’architecture du Hedjaz. Il aide à reconnaître des éléments architecturaux que l’on retrouve ensuite dans la vieille ville.','يعرض المتحف تاريخ جدة والتراث السعودي في مبانٍ مستوحاة من العمارة الحجازية. وتساعد زيارته على التعرّف إلى عناصر معمارية تظهر أيضًا في البلد التاريخية.'],
    visit:['Prévoyez une visite séparée d’Al-Balad et vérifiez les horaires avant de prendre la voiture. Si vous voyagez avec des enfants, choisissez quelques collections plutôt qu’un long parcours.','خصّصوا زيارة منفصلة عن البلد، وتحقّقوا من أوقات العمل قبل التحرك. ومع الأطفال، يمكن اختيار عدد محدود من القاعات.'],
    sources:[[['Guide officiel de Djeddah','الدليل الرسمي لجدة'],'https://www.visitsaudi.com/content/dam/documents/en-new-jeddah-guide.pdf']]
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
    title:['Aéroport de Médine → centre','مطار المدينة ← وسط المدينة'],
    mode:'driving',stops:['airport','nabawi']
  },
  medinaHistory:{
    title:['Médine historique en voiture','جولة معالم المدينة بالسيارة'],
    intro:['Un circuit entre le centre, Quba et les lieux associés au Fossé et à Uhud. Chaque arrêt éclaire un épisode de l’histoire de Médine.','جولة بين وسط المدينة وقباء ومعالم الخندق وأُحد. وتوضح كل محطة جانبًا من تاريخ المدينة.'],
    mode:'driving',stops:['nabawi','quba','qiblatayn','trench','uhud']
  },
  medinaCenter:{
    title:['Centre de Médine à pied','وسط المدينة سيرًا'],
    intro:['Après avoir stationné, associez la mosquée du Prophète au musée de la Sîra. Organisez l’heure de la Rawda selon votre créneau Nusuk.','بعد ركن السيارة، اجمعوا بين المسجد النبوي ومتحف السيرة. رتّبوا وقت الروضة وفق الموعد المحجوز في نسك.'],
    mode:'walking',stops:['nabawi','sira']
  },
  medinaBadr:{
    title:['Aller-retour Médine → Badr','المدينة ← بدر والعودة'],
    intro:['Une sortie depuis Médine pour découvrir Badr et revenir à votre point de départ. Ce circuit peut se faire pendant votre séjour à Médine, avant le départ pour la Omra.','جولة من المدينة للتعرّف إلى بدر والعودة إلى نقطة البداية. يمكن القيام بها أثناء الإقامة في المدينة وقبل التوجه للعمرة.'],
    mode:'driving',stops:['nabawi','badrMosque','badrMartyrs','nabawi']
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
    title:['Fairmont → exposition de la Révélation','فيرمونت ← معرض الوحي'],
    mode:'driving',stops:['fairmont','hira']
  },
  globalHolySites:{
    title:['Fairmont → Arafat → Muzdalifah → Mina','فيرمونت ← عرفات ← مزدلفة ← منى'],
    mode:'driving',stops:['fairmont','arafat','muzdalifah','mina']
  },
  globalHolySitesThawr:{
    title:['Variante avec le Jabal Thawr','المسار مع جبل ثور'],
    mode:'driving',stops:['fairmont','thawr','arafat','muzdalifah','mina']
  },
  globalHaramWalk:{
    title:['Fairmont → porte King Abdulaziz à pied','فيرمونت ← باب الملك عبد العزيز سيرًا'],
    mode:'walking',stops:['fairmont','kingGate']
  },
  jeddahOld:{
    title:['Al-Balad à pied depuis Bab Makkah','جولة البلد سيرًا من باب مكة'],
    intro:['Laissez la voiture près du quartier historique. Traversez les ruelles et les sites patrimoniaux à pied jusqu’à Culture Square.','اتركوا السيارة قرب جدة التاريخية. وتجولوا في الأزقة والمعالم سيرًا حتى ساحة الثقافة.'],
    mode:'walking',stops:['babMakkah','shafii','nassif','teamlab']
  },
  jeddahCoast:{
    title:['Musée et corniche en voiture','المتحف والكورنيش بالسيارة'],
    intro:['Reliez Al-Tayebat, l’aquarium, le front de mer et la mosquée flottante. Les étapes en bord de mer peuvent se faire séparément.','اربطوا بين متحف الطيبات والأكواريوم والواجهة البحرية ومسجد الرحمة. ويمكن زيارة محطات الساحل كلٌّ على حدة.'],
    mode:'driving',stops:['tayebat','aquarium','corniche','rahma']
  },
  medinaMakkah:{
    title:['Médine → La Mecque par le miqat','المدينة ← مكة عبر الميقات'],
    intro:['Trajet routier vers La Mecque avec arrêt à Dhul Hulayfah. À choisir le jour de la Omra si vous souhaitez rejoindre directement le Fairmont après le miqat.','مسار بالسيارة إلى مكة مع التوقف في ذي الحليفة. اختاروه يوم العمرة إذا أردتم التوجه مباشرةً إلى فيرمونت بعد الميقات.'],
    mode:'driving',stops:['nabawi','miqat','fairmont']
  },
  medinaBadrMakkah:{
    title:['Médine → La Mecque via Badr','المدينة ← مكة مرورًا ببدر'],
    intro:['Détour historique vers Badr après Dhul Hulayfah, avec deux arrêts distincts. Si vous êtes en ihram pour la Omra, cet état se poursuit pendant la visite. Vous pouvez aussi visiter Badr sur un autre trajet et garder le départ en ihram plus direct.','مسار تاريخي يمر ببدر بعد ذي الحليفة ويشمل محطتين فيها. إذا أحرمتم للعمرة، يستمر الإحرام أثناء الزيارة. ويمكن زيارة بدر في رحلة أخرى واختيار المسار الأقرب عند التوجه للعمرة.'],
    mode:'driving',stops:['nabawi','miqat','badrMosque','badrMartyrs','fairmont']
  },
  jeddahMedina:{
    title:['Djeddah → Médine directement','جدة ← المدينة مباشرةً'],
    intro:['Trajet principal entre les deux villes. Les versions suivantes ajoutent une pause sur le littoral ou un détour culturel et historique.','المسار الأساسي بين المدينتين. وتضيف الخيارات التالية استراحة ساحلية أو جولة تاريخية وثقافية.'],
    mode:'driving',stops:['corniche','nabawi']
  },
  jeddahRabighMedina:{
    title:['Djeddah → Médine via Bay La Sun et Rabigh','جدة ← المدينة عبر البيلسان ورابغ'],
    intro:['Deux propositions de halte sur la côte de la mer Rouge. Vous pouvez ouvrir l’un des repères séparément pour ne garder qu’un arrêt.','محطتان مقترحتان على ساحل البحر الأحمر. يمكن فتح موقع إحداهما وحده إذا اخترتم التوقف مرة واحدة.'],
    mode:'driving',stops:['corniche','baylasun','rabigh','nabawi']
  },
  jeddahYanbuMedina:{
    title:['Djeddah → Médine via Yanbu','جدة ← المدينة مرورًا بينبع'],
    intro:['Variante côtière avec passage par Rabigh et visite du vieux Yanbu. Prévoyez ce détour si vous voulez prendre le temps de découvrir le port avant de rejoindre Médine.','مسار ساحلي يمر برابغ ثم ينبع البلد. اختاروا هذا المسار إذا أردتم تخصيص وقت للتعرّف إلى الميناء قبل التوجه للمدينة.'],
    mode:'driving',stops:['corniche','rabigh','yanbu','nabawi']
  },
  jeddahBadrMedina:{
    title:['Djeddah → Médine via Badr','جدة ← المدينة مرورًا ببدر'],
    intro:['Une autre occasion de visiter Badr sur la route de Médine. Les repères de la mosquée Al-Arish et du secteur des martyrs sont réunis dans le même trajet.','فرصة أخرى لزيارة بدر في الطريق إلى المدينة. يضم المسار مسجد العريش ومنطقة شهداء بدر في الجولة نفسها.'],
    mode:'driving',stops:['corniche','badrMosque','badrMartyrs','nabawi']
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
    intro:['Si vous arrivez en avion, rejoignez d’abord votre hôtel ou le quartier de la mosquée du Prophète. Gardez le centre pour la première sortie à pied, avec la Rawda selon votre créneau Nusuk et le musée de la Sîra si le temps le permet.','عند القدوم بالطائرة، توجّهوا أولًا إلى الفندق أو منطقة المسجد النبوي. خصّصوا أول جولة سيرًا لوسط المدينة والروضة وفق موعد نسك، وأضيفوا متحف السيرة إذا سمح الوقت.'],
    stops:['airport','nabawi','sira'],routes:['medinaAirport','medinaCenter']
  },{
    title:['Médine historique · une matinée en voiture','معالم المدينة التاريخية · جولة صباحية بالسيارة'],
    intro:['Depuis le centre, commencez par Quba au sud. Regroupez ensuite les Deux Qiblas et les Sept Mosquées à l’ouest, puis terminez à Uhud, au nord. Vous laissez ainsi le centre et ses visites à pied pour un autre moment.','من وسط المدينة ابدؤوا بقباء جنوبًا، ثم اجمعوا مسجد القبلتين والمساجد السبعة غربًا، واختتموا عند أُحد شمالًا. يمكن تخصيص وقت آخر لزيارة الوسط سيرًا.'],
    stops:['quba','qiblatayn','trench','uhud'],routes:['medinaHistory']
  },{
    title:['Départ de Médine · le miqat, Badr et le Fairmont','مغادرة المدينة · الميقات وبدر وفندق فيرمونت'],
    intro:['Partez tôt. Arrêtez-vous à Dhul Hulayfah pour entrer en ihram, puis rendez-vous à la mosquée Al-Arish et au site des martyrs de Badr avant de rejoindre le Fairmont. Le détour prolonge le trajet en ihram. Si vous préférez arriver plus tôt pour votre Omra, prenez la route directe après le miqat.','انطلقوا مبكرًا. توقفوا في ذي الحليفة للإحرام، ثم زوروا مسجد العريش وموقع شهداء بدر قبل الوصول إلى فيرمونت. يطيل المرور ببدر وقت الرحلة في الإحرام. وللوصول مبكرًا لأداء العمرة يمكن اختيار الطريق المباشر بعد الميقات.'],
    stops:['miqat','badrMosque','badrMartyrs','fairmont'],routes:['medinaBadrMakkah','medinaMakkah']
  },{
    title:['Arrivée à La Mecque · la Omra','الوصول إلى مكة · العمرة'],
    intro:['Depuis le Fairmont, rejoignez à pied l’esplanade puis une porte ouverte du Haram. Faites le tawaf à la Kaaba, priez les deux rak‘ats, puis faites le sa’i de Safa à Marwa. Le parcours de la Omra vous accompagne pour les rites et les compteurs.','من فيرمونت توجّهوا سيرًا إلى ساحات الحرم ثم إلى أحد الأبواب المفتوحة. طوفوا حول الكعبة وصلّوا الركعتين ثم اسعوا من الصفا إلى المروة. يرافقكم مسار العمرة بالمناسك والعدّادات.'],
    stops:['kingGate','haram','safa','marwa'],routes:['globalHaramWalk'],guide:true
  },{
    title:['La Mecque · Hira et la première Révélation','مكة · حراء ونزول الوحي الأول'],
    intro:['Gardez une sortie séparée pour le quartier culturel de Hira. Le trajet vous conduit à l’exposition de la Révélation au pied du Jabal al-Nour, un arrêt adapté à la famille.','خصّصوا جولة مستقلة لحي حراء الثقافي. يقود المسار إلى معرض الوحي عند سفح جبل النور، وهي محطة مناسبة للعائلة.'],
    stops:['hira'],routes:['globalHira']
  },{
    title:['La Mecque · les lieux du Hajj et Thawr','مكة · المشاعر المقدسة وثور'],
    intro:['Prévoyez une demi-journée pour Arafat, Muzdalifah et Mina. Vous pouvez ajouter un arrêt au pied du Jabal Thawr avant Arafat, pour raconter l’Hégire, puis revenir vers La Mecque par les lieux du Hajj.','خصّصوا نصف يوم لعرفات ومزدلفة ومنى. ويمكن إضافة توقف عند سفح جبل ثور قبل عرفات لشرح قصة الهجرة، ثم العودة باتجاه مكة عبر المشاعر.'],
    stops:['thawr','arafat','muzdalifah','mina'],routes:['globalHolySites','globalHolySitesThawr']
  }
];

const travelSections = [
  {id:'medina',name:['Médine','المدينة المنورة'],
    intro:['Combinez le centre spirituel avec une boucle en voiture vers Quba, Al-Qiblatayn, les Sept Mosquées et Uhud.','اجمعوا بين معالم وسط المدينة وجولة بالسيارة إلى قباء والقبلتين والمساجد السبعة وأُحد.'],
    routes:['medinaHistory','medinaCenter','medinaBadr'],places:['nabawi','sira','quba','qiblatayn','trench','uhud','miqat','badrMosque','badrMartyrs']},
  {id:'makkah',name:['La Mecque','مكة المكرمة'],
    intro:['Pour les sorties après la Omra, choisissez la Révélation et l’Hégire, ou une boucle pour comprendre les lieux du Hajj.','بعد العمرة، اختاروا جولة للتعرّف إلى الوحي والهجرة أو جولة لفهم المشاعر المقدسة.'],
    routes:['makkahHistory','makkahHajj'],places:['fairmont','haram','hira','thawr','mina','arafat','muzdalifah','hudaybiyyah']},
  {id:'jeddah',name:['Djeddah','جدة'],
    intro:['Parcourez le vieux Djeddah à pied et utilisez la voiture pour relier le musée, la corniche, l’aquarium et la mosquée Al-Rahma.','تجوّلوا في جدة التاريخية سيرًا، واستخدموا السيارة للتنقل بين المتحف والكورنيش والأكواريوم ومسجد الرحمة.'],
    routes:['jeddahOld','jeddahCoast'],places:['babMakkah','shafii','nassif','teamlab','tayebat','aquarium','corniche','rahma']},
  {id:'road',name:['Entre les villes','بين المدن'],
    intro:['Choisissez le trajet direct, le détour historique par Badr ou une variante par la mer Rouge. Google Maps calcule la route et le temps selon les conditions du jour.','اختاروا الطريق المباشر أو المسار التاريخي عبر بدر أو المسار الساحلي على البحر الأحمر. تحسب خرائط Google الطريق والمدة وفق ظروف يوم السفر.'],
    routes:['medinaMakkah','medinaBadrMakkah','jeddahMedina','jeddahRabighMedina','jeddahYanbuMedina','jeddahBadrMedina','makkahJeddah']}
];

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

const guideCities = {
  medina:{
    name:['Médine','المدينة المنورة'],map:['Adresses · Médine','العناوين · المدينة'],color:'#285a8c',
    plan:['Après le centre de Médine, associez As-Safiyyah et le marché des dattes à pied. Gardez Maqsad Quba pour votre sortie à Quba.',
      'بعد زيارة وسط المدينة، اجمعوا بين الصافية وسوق التمور سيرًا. خصصوا زيارة مقصد قباء مع خروجكم إلى قباء.']
  },
  makkah:{
    name:['La Mecque','مكة المكرمة'],map:['Adresses · La Mecque','العناوين · مكة'],color:'#276049',
    plan:['Depuis le Fairmont, utilisez les Tours de l’Horloge pour les repas rapides et Jabal Omar pour comparer les cadeaux. Regroupez Al-Aziziyah et Makkah Mall lors d’une sortie en voiture.',
      'من فيرمونت، اختاروا أبراج الساعة للوجبات السريعة وجبل عمر لمقارنة أسعار الهدايا. اجمعوا بين العزيزية ومكة مول في مشوار واحد بالسيارة.']
  },
  jeddah:{
    name:['Djeddah','جدة'],map:['Adresses · Djeddah','العناوين · جدة'],color:'#136b73',
    plan:['Faites Al-Balad à pied en fin d’après-midi. Regroupez le souk Al-Shati et Red Sea Mall dans une sortie au nord de la ville. Consultez les avis de sécurité du circuit pour les accès près du port.',
      'زوروا البلد سيرًا في آخر العصر. اجمعوا بين سوق الشاطئ ورد سي مول ضمن جولة شمال جدة. راجعوا إرشادات السلامة في المسار لمعرفة وضع الطرق قرب الميناء.']
  }
};

const guideKinds = {
  food:{name:['À manger','مطاعم'],color:'#9a491d',mark:'🍴'},
  shop:{name:['Shopping','تسوّق'],color:'#6f3a85',mark:'🛍'},
  pause:{name:['Coins et pauses','أماكن للاستراحة'],color:'#197371',mark:'☕'}
};

const albaikBranches='https://www.albaik.com/branches';

const goodAddresses = [
  {id:'med-dates',city:'medina',kinds:['shop'],position:[24.46369,39.60829],
    name:['Marché central des dattes','سوق التمور المركزي'],map:'Central Dates Market, Madinah',
    find:['Ajwa, Safawi et autres variétés, en vrac ou en boîte.','عجوة وصفاوي وأنواع أخرى بالوزن أو في علب.'],
    tip:['Demandez le prix au kilo pour une même variété et un même calibre. Goûtez si le vendeur le propose. Pour les cadeaux, vérifiez l’origine indiquée, le poids net et l’emballage avant de payer.',
      'قارنوا سعر الكيلو للصنف والحجم نفسيهما. تذوقوا إذا أتاح البائع ذلك. للهدايا تحقّقوا من المنشأ المكتوب والوزن الصافي والتغليف قبل الدفع.'],
    source:'https://www.opensaudiarabia.com/ar/places/dates-market-madinah/'},
  {id:'med-quba',city:'medina',kinds:['pause','shop'],position:[24.43721,39.61639],
    name:['Maqsad Quba','مقصد قباء'],map:'Maqsad Quba, Madinah',
    find:['Une halte autour de Quba pour prolonger la visite à pied et chercher un café ou une boutique ouverte.','محطة قرب قباء لتمديد الجولة سيرًا والبحث عن مقهى أو متجر مفتوح.'],
    tip:['Une fois à Quba, faites les deux arrêts dans la même sortie. Prenez la mosquée comme repère de retour si le groupe se sépare.',
      'اجمعوا التوقفَين في الزيارة نفسها إلى قباء. اتخذوا المسجد معلمًا للعودة إذا تفرقت المجموعة.'],
    source:'https://visitmadinahsa.com/en/destinations/maqsad-quba'},
  {id:'med-romansiah',city:'medina',kinds:['food'],position:[24.47002,39.64165],
    name:['Al Romansiah · Al Iskan','الرومانسية · الإسكان'],map:'Al Romansiah, King Abdul Aziz Road, Al Iskan, Madinah',
    find:['Riz saoudien, kabsa et plats de poulet ou d’agneau à partager.','أرز سعودي وكبسة وأطباق دجاج أو لحم تُشارك.'],
    tip:['Demandez combien de personnes sert le plat familial avant de commander, avec les épices ou sauces à part si des enfants en mangent.',
      'اسألوا كم شخصًا يكفي طبق العائلة قبل الطلب، واطلبوا التوابل أو الصلصات جانبًا إذا كان الأطفال سيشاركون.'],
    source:'https://medina.city/places/restaurants/al-romansiah-madinah',
    reviews:'https://www.tripadvisor.com/Restaurant_Review-g298551-d19205110-Reviews-Al_Romansiah-Medina_Al_Madinah_Province.html'},
  {id:'med-taiba',city:'medina',kinds:['shop'],position:[24.47120,39.61006],
    name:['Taiba Commercial Center','مركز طيبة التجاري'],map:'Taiba Commercial Center, Madinah',
    find:['Boutiques du centre, près de la mosquée du Prophète. Pratique pour des cadeaux faciles à transporter.','متاجر قريبة من المسجد النبوي، مناسبة للهدايا الخفيفة.'],
    tip:['Comparez deux boutiques avant de prendre des tapis, chapelets ou vêtements. Essayez les abayas et vérifiez la politique d’échange.',
      'قارنوا متجرَين قبل شراء السجادات أو المسابح أو الملابس. جرّبوا العبايات واسألوا عن سياسة الاستبدال.'],
    source:'https://saudi-arabia.worldplaces.me/review/213434602-taiba-commercial-center-madinah-munawarah-saudi-arabia.html'},
  {id:'med-baik',city:'medina',kinds:['food'],position:[24.471456,39.610728],
    name:['Albaik · Taiba','البيك · طيبة'],map:'ALBAIK Madinah Taiba, Taiba Commercial Center, Madinah',
    find:['Poulet frit et sandwichs pour un repas à emporter dans le centre de Médine.','دجاج مقلي وشطائر لوجبة سفري في وسط المدينة.'],
    tip:['Vérifiez que vous avez sélectionné la succursale Taiba. À l’heure de pointe, une personne peut retirer la commande pendant que le reste du groupe attend à un point convenu.',
      'تأكّدوا من اختيار فرع طيبة. وقت الازدحام يمكن لشخص استلام الطلب بينما ينتظر الباقون عند نقطة لقاء متفق عليها.'],
    source:albaikBranches},
  {id:'med-safiyyah',city:'medina',kinds:['pause'],position:[24.46376,39.61099],
    name:['As-Safiyyah · jardin et musée','الصافية · الحديقة والمتحف'],map:'As Safiyyah Museum and Park, Madinah',
    find:['Une halte culturelle au sud du Haram de Médine, pratique avec le marché des dattes.','محطة ثقافية جنوب المسجد النبوي، ويمكن جمعها مع سوق التمور.'],
    tip:['Repérez d’abord les espaces ouverts. Vérifiez horaires et billetterie si vous voulez ajouter les salles d’exposition.',
      'تحقّقوا أولًا من المساحات المفتوحة. راجعوا مواعيد وتذاكر قاعات المعارض إذا أردتم زيارتها.'],
    source:'https://visitmadinahsa.com/en/destinations/as-safiyyah-museum-park'},
  {id:'med-noor',city:'medina',kinds:['shop','food'],position:[24.49605,39.59532],
    name:['Al Noor Mall','النور مول'],map:'Al Noor Mall, Madinah',
    find:['Centre commercial couvert pour les vêtements, les achats pratiques et une pause repas.','مركز مغطى للملابس والمشتريات العملية والتوقف لتناول وجبة.'],
    tip:['Gardez cette option si vous voulez faire plusieurs achats en un arrêt. Vérifiez l’annuaire du centre avant de vous déplacer pour une enseigne précise.',
      'اختاروه إذا أردتم إنهاء عدة مشتريات في محطة واحدة. راجعوا دليل المتاجر قبل التوجه إلى علامة بعينها.'],
    source:'https://visitmadinahsa.com/en/destinations/al-noor-mall'},
  {id:'med-rashid',city:'medina',kinds:['shop','food'],position:[24.48760,39.64910],
    name:['Al Rashid Mega Mall','الراشد ميغا مول'],map:'Al Rashid Mega Mall, Madinah',
    find:['Un autre centre commercial pour comparer les enseignes et faire une pause à l’est de Médine.','مركز تجاري آخر شرق المدينة لمقارنة المتاجر والتوقف للاستراحة.'],
    tip:['Choisissez ce centre ou Al Noor selon les boutiques recherchées. Groupez-les avec un repas si vous voulez éviter les trajets supplémentaires.',
      'اختاروا هذا المركز أو النور بحسب المتاجر المطلوبة. اجمعوا التسوق مع وجبة لتقليل التنقلات.'],
    source:'https://visitmadinahsa.com/ar/destinations/al-rashid-mega-mall'},
  {id:'mak-clock',city:'makkah',kinds:['shop','food'],position:[21.41889,39.82639],
    name:['Tours de l’Horloge · boutiques et restauration','أبراج الساعة · متاجر ومطاعم'],map:'Clock Towers Shopping Center, Makkah',
    find:['Aire de restauration et boutiques dans le complexe du Fairmont, à quelques pas du Haram.','ساحة مطاعم ومتاجر في مجمع فيرمونت قرب المسجد الحرام.'],
    tip:['Repérez l’étage de restauration et la sortie vers l’esplanade dès votre arrivée. Fixez un point de rencontre à l’intérieur pour les repas en groupe.',
      'حدّدوا طابق المطاعم والمخرج إلى الساحات عند الوصول. اتفقوا على نقطة تجمع داخلية لتناول الطعام مع المجموعة.'],
    source:'https://theclocktowers.com/shopping-center/'},
  {id:'mak-dira',city:'makkah',kinds:['food'],position:[21.41804,39.82530],
    name:['Al Dira · Fairmont','الديرة · فيرمونت'],map:'Al Dira Restaurant, Makkah Clock Royal Tower Fairmont, Makkah',
    find:['Buffet de l’hôtel avec des plats d’inspiration saoudienne et levantine, dont l’ouzi selon le service.','بوفيه الفندق بأطباق سعودية وشامية، منها الأوزي بحسب الخدمة.'],
    tip:['Pour une grande table, vérifiez le prix du buffet, le tarif des enfants et le créneau auprès de l’hôtel avant de descendre.',
      'لطاولة كبيرة، استفسروا لدى الفندق عن سعر البوفيه وتعرفة الأطفال والموعد المتاح قبل النزول.'],
    source:'https://www.fairmont.com/en/hotels/makkah/makkah-clock-royal-tower/dining/al-dira.restaurant.html',
    reviews:'https://www.tripadvisor.com/Restaurant_Review-g293993-d17811230-Reviews-AL_DIRA-Mecca_Makkah_Province.html'},
  {id:'mak-khalil',city:'makkah',kinds:['shop','food'],position:[21.41968,39.82232],
    name:['Souk Al Khalil · Jabal Omar','سوق الخليل · جبل عمر'],map:'Souk Al-Khalil 1, Jabal Omar, Makkah',
    find:['Souvenirs, vêtements et options de restauration près du Haram, côté Jabal Omar.','هدايا وملابس وخيارات طعام قرب الحرم من جهة جبل عمر.'],
    tip:['Comparez les prix avec les Tours de l’Horloge. Pour un parfum, relevez la contenance et le prix avant de revenir acheter.',
      'قارنوا الأسعار مع أبراج الساعة. للعطور سجّلوا حجم العبوة والسعر قبل العودة للشراء.'],
    source:'https://jabalomardestination.com/en/souk-al-khalil-1/'},
  {id:'mak-azizia',city:'makkah',kinds:['shop'],position:[21.40518,39.87166],
    name:['Marché d’Al-Aziziyah','سوق العزيزية'],map:'Azizia Commercial Market, Al Masjid Al Haram Road, Makkah',
    find:['Quartier commerçant à explorer pour les vêtements, les cadeaux et les achats du quotidien.','منطقة تجارية للملابس والهدايا ومستلزمات الحياة اليومية.'],
    tip:['Prévoyez un point de dépose et comparez le prix total pour le même article. Vérifiez les coutures, la taille et les conditions d’échange avant de payer.',
      'خططوا للخروج بالسيارة إلى نقطة نزول واضحة وقارنوا السعر الإجمالي للمنتج نفسه. افحصوا الخياطة والمقاس وإمكانية الاستبدال قبل الدفع.'],
    source:'https://www.discovermakkah.sa/en/activities/shopping-in-mecca/list-of-popular-commercial-markets/azizia-market'},
  {id:'mak-mall',city:'makkah',kinds:['shop','food','pause'],position:[21.39108,39.88461],
    name:['Makkah Mall','مكة مول'],map:'Makkah Mall, King Abdullah Road, Makkah',
    find:['Une sortie couverte en voiture, avec boutiques, restauration et services pour les familles.','خروج إلى مركز مغطى بالسيارة، فيه متاجر ومطاعم وخدمات للعائلات.'],
    tip:['Privilégiez cette option si vous êtes déjà côté Al-Aziziyah. Choisissez la boutique et notez le numéro du parking pour le retour.',
      'اختاروه إذا كنتم بالفعل في جهة العزيزية. حدّدوا المتجر وسجّلوا رقم منطقة المواقف للعودة.'],
    source:'https://opentravelguide.com/saudi-arabia/makkah/makkah/shopping/makkah-mall/'},
  {id:'mak-diyafa',city:'makkah',kinds:['shop','food'],position:[21.44156,39.80042],
    name:['Al Diyafa Mall','الضيافة مول'],map:'Al Diyafa Mall, Makkah',
    find:['Centre commercial à l’écart immédiat du Haram pour les achats en une seule sortie.','مركز تجاري خارج المحيط المباشر للحرم لإنهاء المشتريات في مشوار واحد.'],
    tip:['Confirmez les enseignes et l’ouverture avant de prendre la voiture pour un article précis.',
      'تأكّدوا من المتاجر وساعات الفتح قبل التوجه بالسيارة لشراء منتج بعينه.'],
    source:'https://mapcarta.com/29790096'},
  {id:'mak-romansiah',city:'makkah',kinds:['food'],position:[21.40093,39.88062],
    name:['Al Romansiah · Al Mursalat','الرومانسية · المرسلات'],map:'Al Romansiah, Al Mursalat, Makkah',
    find:['Cuisine saoudienne et plats de riz à partager, côté est de La Mecque.','مأكولات سعودية وأطباق أرز للمشاركة شرق مكة.'],
    tip:['Associez le repas à une sortie vers Al-Aziziyah ou Makkah Mall. Demandez la portion familiale et vérifiez le prix du poulet ou de l’agneau.',
      'اجمعوا الوجبة مع الخروج إلى العزيزية أو مكة مول. اسألوا عن حجم الطبق العائلي وسعر الدجاج أو اللحم.'],
    source:'https://aroundus.com/p/172043984-al-romansiah'},
  {id:'mak-baik-noor',city:'makkah',kinds:['food'],position:[21.449599,39.864657],
    name:['Albaik · Jabal al-Nour','البيك · جبل النور'],map:'ALBAIK Jabal Noor, Makkah',
    find:['Une option simple à emporter dans le secteur de Jabal al-Nour.','خيار وجبة سفري بسيط في منطقة جبل النور.'],
    tip:['Prévoyez cette halte après Hira si elle convient au groupe. Avant la montée, achetez de l’eau dans le quartier culturel et confirmez le rendez-vous au pied du mont.',
      'اجعلوها محطة بعد زيارة حراء إن ناسبت المجموعة. قبل الصعود اشتروا الماء في الحي الثقافي وأكّدوا نقطة اللقاء عند السفح.'],
    source:albaikBranches},
  {id:'jed-alawi',city:'jeddah',kinds:['shop','pause'],position:[21.48390,39.18750],
    name:['Souk Al-Alawi · Al-Balad','سوق العلوي · البلد'],map:'Souq Al Alawi, Al Balad, Jeddah',
    find:['Ruelles marchandes du vieux Djeddah, avec épices, tissus et cadeaux selon les échoppes.','أزقة تجارية في جدة التاريخية فيها توابل وأقمشة وهدايا بحسب الدكاكين.'],
    tip:['Marchez depuis Bab Makkah. Pour épices et encens, comparez le même poids ou volume et demandez l’origine et la composition. La fin d’après-midi permet souvent de combiner boutiques et promenade.',
      'ابدؤوا سيرًا من باب مكة. قارنوا الوزن أو الحجم نفسه للتوابل والبخور واسألوا عن المنشأ والمكونات. غالبًا ما يجمع آخر العصر بين التسوق والجولة.'],
    source:'https://www.visitsaudi.com/en/jeddah/stories/the-multicultural-souqs-of-jeddah',
    reviews:'https://www.tripadvisor.com/Attraction_Review-g295419-d319501-Reviews-Al_Balad-Jeddah_Makkah_Province.html',reviewArea:true},
  {id:'jed-basali',city:'jeddah',kinds:['food'],position:[21.48380,39.19270],
    name:['Al Basali · poisson à Al-Balad','البصلي للأسماك · البلد'],map:'Al Basali Seafood Restaurant, Souq Bab Makkah, Jeddah',
    find:['Une adresse de poisson dans le quartier historique, repérée par Gault&Millau.','مطعم أسماك في الحي التاريخي مدرج في دليل غولت وميّو.'],
    tip:['Si le poisson est vendu au poids, demandez le prix au kilo et le total après pesée. Confirmez la cuisson et le prix du riz ou des accompagnements.',
      'إذا كان السمك يُباع بالوزن، اسألوا عن سعر الكيلو والإجمالي بعد الوزن. حدّدوا طريقة الطهي وسعر الأرز أو الإضافات.'],
    source:'https://sa.gaultmillau.com/en/restaurants/al-basali-seafood',
    reviews:'https://www.tripadvisor.com/Restaurant_Review-g295419-d21503480-Reviews-Al_Basali_Restaurant-Jeddah_Makkah_Province.html'},
  {id:'jed-baik',city:'jeddah',kinds:['food'],position:[21.480937,39.182984],
    name:['Albaik · Al-Balad','البيك · البلد'],map:'ALBAIK Al Balad, Jeddah',
    find:['La succursale d’Al-Balad pour du poulet frit, des sandwichs et une commande à emporter.','فرع البلد للدجاج المقلي والشطائر والطلبات السفري.'],
    tip:['Choisissez la succursale d’Al-Balad dans l’application de la chaîne et gardez les options épicées séparées pour les enfants.',
      'اختاروا فرع البلد في تطبيق السلسلة، وافصلوا الطلبات الحارة عن طلبات الأطفال.'],
    source:albaikBranches},
  {id:'jed-twina',city:'jeddah',kinds:['food'],position:[21.51400,39.13000],
    name:['Twina · Corniche Al Hamra','توينا · كورنيش الحمراء'],map:'Twina Seafood Corniche Al Hamra, 2903 Al Kurnaysh Branch Road, Jeddah',
    placeId:'ChIJkcApePTPwxURWdgK3AbmtPk',
    find:['Poissons, crevettes et plats à partager dans la succursale Al Hamra.','سمك وروبيان وأطباق للمشاركة في فرع الحمراء.'],
    tip:['Vérifiez le menu de la succursale et demandez une grande table. Si vous choisissez du poisson au poids, faites confirmer le total et les accompagnements.',
      'راجعوا قائمة فرع الحمراء واطلبوا طاولة كبيرة. إذا اخترتم السمك بالوزن، أكّدوا السعر الإجمالي والإضافات.'],
    source:'https://twina.sa/branches/corniche-al-hamra',
    booking:'https://twina.sa/reservations'},
  {id:'jed-shati',city:'jeddah',kinds:['shop'],position:[21.58625,39.12970],
    name:['Souk Al-Shati · Al Zahra','سوق الشاطئ · الزهراء'],map:'Al Shate Market, Ahmad Al Attas Street, Jeddah',
    find:['Marché de quartier pour chercher tissus, vêtements, accessoires et articles de maison.','سوق حيّ للبحث عن أقمشة وملابس وإكسسوارات ومستلزمات منزلية.'],
    tip:['Confirmez si le tissu se vend au mètre ou à la pièce. Pour une retouche, demandez le délai, le coût et les conditions de retour.',
      'تحقّقوا هل سعر القماش بالمتر أم للقطعة. عند طلب تعديل الملابس اسألوا عن المدة والتكلفة وشروط الاسترجاع.'],
    source:'https://saudi-arabia.worldplaces.me/review/121661830.html'},
  {id:'jed-redsea',city:'jeddah',kinds:['shop','food','pause'],position:[21.62778,39.11111],
    name:['Red Sea Mall','رد سي مول'],map:'Red Sea Mall, King Abdulaziz Road, Jeddah',
    find:['Enseignes de mode, parfums, vêtements pour enfants et nombreux restaurants.','متاجر أزياء وعطور وملابس أطفال ومطاعم متنوعة.'],
    tip:['Cherchez les enseignes et leur étage dans l’annuaire avant de partir. Comparez le prix final des parfums avec le prix de la même contenance au Maroc.',
      'ابحثوا عن المتاجر وطوابقها في الدليل قبل الذهاب. قارنوا السعر النهائي للعطر بسعر العبوة ذات الحجم نفسه في المغرب.'],
    source:'https://www.redseamall.com/shops',
    reviews:'https://www.tripadvisor.com/Attraction_Review-g295419-d2195533-Reviews-Red_Sea_Mall-Jeddah_Makkah_Province.html'},
  {id:'jed-arabia',city:'jeddah',kinds:['shop','food'],position:[21.63250,39.15722],
    name:['Mall of Arabia · An Nuzhah','مول العرب · النزهة'],map:'Mall of Arabia, Medina Road, An Nuzhah, Jeddah',
    find:['Centre commercial sur Medina Road, pour les vêtements, les derniers achats et la restauration.','مركز تجاري على طريق المدينة للملابس وآخر المشتريات والمطاعم.'],
    tip:['Si vous l’ajoutez le jour du retour, gardez votre temps de transfert et d’enregistrement comme priorité. Gardez une photo de l’entrée et du niveau de stationnement.',
      'إذا زرتموه يوم العودة، أعطوا الأولوية لوقت التنقل إلى المطار وإجراءات السفر. صوّروا المدخل وطابق موقف السيارة.'],
    source:'https://centers.cenomi.com/sa-en/malls/mall-of-arabia/'},
  {id:'jed-seafront',city:'jeddah',kinds:['pause'],position:[21.59554,39.10554],
    name:['Promenade du front de mer de Djeddah','ممشى واجهة جدة البحرية'],map:'Jeddah Waterfront Park, Jeddah',
    find:['Une promenade publique au bord de la mer, au nord du port.','ممشى عام على البحر شمال الميناء.'],
    tip:['Choisissez une portion et un point de retour plutôt que de parcourir toute la corniche. Consultez l’avis officiel avant votre sortie et suivez les consignes locales.',
      'اختاروا جزءًا من الممشى ونقطة عودة واضحة. راجعوا الإرشادات الرسمية قبل الخروج واتّبعوا التعليمات المحلية.'],
    source:'https://www.visitsaudi.com/en/destinations/jeddah/stories/must-do-experiences-in-jeddah',
    reviews:'https://www.tripadvisor.com/Attraction_Review-g295419-d13535062-Reviews-Jeddah_Waterfront_Park-Jeddah_Makkah_Province.html'}
];


// Restaurants indépendants : parcours calculés le 25 décembre 2026. Prix et source par fiche.
const independentRestaurants = [
  {
    "id": "med-karak-badaah",
    "city": "medina",
    "kinds": [
      "food"
    ],
    "name": [
      "Karak Express · Bada’ah",
      "كرك إكسبرس · بضاعة"
    ],
    "map": "Karak Express, Abi Ubaidah Bin Al Jarrah, Bada'ah, Madinah, Saudi Arabia",
    "position": [
      24.47159326,
      39.61040115
    ],
    "placeId": "ChIJ0S3HJRG_vRURzbFKd0nzQ7o",
    "find": [
      "Shawarma, broast, burgers, biryani, pizzas.",
      "شاورما وبروست وبرغر وبرياني وبيتزا."
    ],
    "tip": [
      "15–35 SAR/personne (estim.).",
      "١٥–٣٥ ريال للشخص (تقديري)."
    ],
    "source": "https://karakexpress.com/locations/madinah/badaah",
    "restaurant": {
      "checked": "2026-12-27",
      "meters": 339,
      "minutes": 4,
      "routeProvider": "Mapbox walking",
      "routeStatus": "calculated",
      "hotel": "Grand Millennium Al Haram Hotel, Abi Ubaidah Bin Al Jarrah, Madinah, Saudi Arabia",
      "menu": [
        [
          "4 pièces de poulet + frites",
          "٤ قطع دجاج مع بطاطس",
          "30"
        ],
        [
          "Burger poulet (menu)",
          "وجبة برغر دجاج",
          "24"
        ],
        [
          "Shawarma sarookh (menu)",
          "وجبة شاورما صاروخ",
          "25"
        ],
        [
          "Pizza fajita moyenne",
          "بيتزا فاهيتا وسط",
          "53"
        ],
        [
          "Biryani poulet (petit)",
          "برياني دجاج صغير",
          "24"
        ],
        [
          "Biryani poulet (grand)",
          "برياني دجاج كبير",
          "35"
        ],
        [
          "8 pièces de poulet, frites, 4 pains et 4 boissons",
          "٨ قطع دجاج وبطاطس و٤ خبز و٤ مشروبات",
          "79"
        ],
        [
          "Formule familiale poulet + pizza",
          "وجبة عائلية دجاج وبيتزا",
          "139"
        ],
        [
          "2 grandes pizzas",
          "٢ بيتزا كبيرة",
          "119"
        ]
      ],
      "menuSource": "https://hungerstation.com/sa-en/restaurants/regions/al-madinah-al-munawwarah/badaah/karak-express-192490",
      "priceKind": "delivery",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Karak%20Express%2C%20Abi%20Ubaidah%20Bin%20Al%20Jarrah%2C%20Bada'ah%2C%20Madinah%2C%20Saudi%20Arabia&query_place_id=ChIJ0S3HJRG_vRURzbFKd0nzQ7o",
      "walkUrl": "https://www.google.com/maps/dir/?api=1&origin=Grand%20Millennium%20Al%20Haram%20Hotel%2C%20Abi%20Ubaidah%20Bin%20Al%20Jarrah%2C%20Madinah%2C%20Saudi%20Arabia&destination=Karak%20Express%2C%20Abi%20Ubaidah%20Bin%20Al%20Jarrah%2C%20Bada'ah%2C%20Madinah%2C%20Saudi%20Arabia&travelmode=walking&destination_place_id=ChIJ0S3HJRG_vRURzbFKd0nzQ7o"
    }
  },
  {
    "id": "med-furni",
    "city": "medina",
    "kinds": [
      "food"
    ],
    "name": [
      "Furni by Chai Karak",
      "فرني باي شاي كرك"
    ],
    "map": "Furni by Chai Karak, Abu Ubaidah ibn Al Jarrah, Bada'ah, Madinah, Saudi Arabia",
    "position": [
      24.47294477,
      39.60890525
    ],
    "find": [
      "Paratha burgers, snacks, thé karak et glace.",
      "برغر براتا وشاي كرك وآيس كريم."
    ],
    "tip": [
      "Thé dès 15 SAR, paratha burger 44 SAR.",
      "شاي من ١٥ ريال، برغر براتا ٤٤ ريال."
    ],
    "source": "https://furni.cafe/our-branches/",
    "restaurant": {
      "checked": "2026-12-25",
      "meters": 782,
      "minutes": 10,
      "routeProvider": "Mapbox walking",
      "routeStatus": "calculated",
      "hotel": "Grand Millennium Al Haram Hotel, Abi Ubaidah Bin Al Jarrah, Madinah, Saudi Arabia",
      "menu": [
        [
          "Karak chaud",
          "كرك ساخن",
          "15"
        ],
        [
          "Karak glacé",
          "كرك بارد",
          "19"
        ],
        [
          "Paratha burger",
          "برغر براتا",
          "44"
        ],
        [
          "Frites",
          "بطاطس مقلية",
          "19"
        ],
        [
          "Samosa chaat",
          "سمبوسة تشات",
          "29"
        ]
      ],
      "menuSource": "https://furni.cafe/wp-content/uploads/2026/09/FURNI_MENU2_updated.pdf",
      "priceKind": "official",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Furni%20by%20Chai%20Karak%2C%20Abu%20Ubaidah%20ibn%20Al%20Jarrah%2C%20Bada'ah%2C%20Madinah%2C%20Saudi%20Arabia",
      "walkUrl": "https://www.google.com/maps/dir/?api=1&origin=Grand%20Millennium%20Al%20Haram%20Hotel%2C%20Abi%20Ubaidah%20Bin%20Al%20Jarrah%2C%20Madinah%2C%20Saudi%20Arabia&destination=Furni%20by%20Chai%20Karak%2C%20Abu%20Ubaidah%20ibn%20Al%20Jarrah%2C%20Bada'ah%2C%20Madinah%2C%20Saudi%20Arabia&travelmode=walking"
    }
  },
  {
    "id": "med-tabakh",
    "city": "medina",
    "kinds": [
      "food"
    ],
    "name": [
      "Matam Tabakh Tasty Islamabad",
      "مطعم طباخ إسلام آباد"
    ],
    "map": "Matam Tabakh Tasty Islamabad Pakistani Restaurant, ODST Building, Bada'ah, Madinah, Saudi Arabia",
    "position": [
      24.47457317,
      39.60851561
    ],
    "placeId": "ChIJfSWVk3a_vRURerw4MEzmcjA",
    "find": [
      "Cuisine pakistanaise : lentilles, roti tandoori, currys, riz.",
      "عدس وخبز تندوري وكاري وأرز."
    ],
    "tip": [
      "15–35 SAR/personne (estim.).",
      "١٥–٣٥ ريال للشخص (تقديري)."
    ],
    "source": "https://www.google.com/maps/search/?api=1&query=Matam%20Tabakh%20Tasty%20Islamabad%20Pakistani%20Restaurant%2C%20ODST%20Building%2C%20Bada'ah%2C%20Madinah%2C%20Saudi%20Arabia&query_place_id=ChIJfSWVk3a_vRURerw4MEzmcjA",
    "restaurant": {
      "checked": "2026-12-27",
      "meters": 1000,
      "minutes": 12,
      "routeProvider": "Mapbox walking",
      "routeStatus": "calculated",
      "hotel": "Grand Millennium Al Haram Hotel, Abi Ubaidah Bin Al Jarrah, Madinah, Saudi Arabia",
      "menu": [
        [
          "Daal de lentilles",
          "دال عدس",
          null
        ],
        [
          "Roti tandoori",
          "خبز تندوري",
          null
        ],
        [
          "Curry et riz",
          "كاري وأرز",
          null
        ],
        [
          "Poulet karahi",
          "كراهي دجاج",
          null
        ],
        [
          "Biryani",
          "برياني",
          null
        ],
        [
          "Brochettes",
          "كباب",
          null
        ]
      ],
      "menuSource": null,
      "priceKind": "unknown",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Matam%20Tabakh%20Tasty%20Islamabad%20Pakistani%20Restaurant%2C%20ODST%20Building%2C%20Bada'ah%2C%20Madinah%2C%20Saudi%20Arabia&query_place_id=ChIJfSWVk3a_vRURerw4MEzmcjA",
      "walkUrl": "https://www.google.com/maps/dir/?api=1&origin=Grand%20Millennium%20Al%20Haram%20Hotel%2C%20Abi%20Ubaidah%20Bin%20Al%20Jarrah%2C%20Madinah%2C%20Saudi%20Arabia&destination=Matam%20Tabakh%20Tasty%20Islamabad%20Pakistani%20Restaurant%2C%20ODST%20Building%2C%20Bada'ah%2C%20Madinah%2C%20Saudi%20Arabia&travelmode=walking&destination_place_id=ChIJfSWVk3a_vRURerw4MEzmcjA",
      "phone": "+966553130674",
      "hours": [
        "4 h 30–3 h (annuaire, à confirmer)",
        "٤:٣٠–٣:٠٠ (دليل، يرجى التأكيد)"
      ]
    }
  },
  {
    "id": "med-seaspice",
    "city": "medina",
    "kinds": [
      "food"
    ],
    "name": [
      "Sea Spice · Taiba Center",
      "سي سبايس · مركز طيبة"
    ],
    "map": "Sea Spice Restaurant, Taiba Shopping Center, King Fahd Road, Madinah, Saudi Arabia",
    "position": [
      24.47116709,
      39.61065406
    ],
    "placeId": "ChIJNQqGq3O_vRURWEaSGKQ1Uv8",
    "find": [
      "Restaurant indépendant : crevettes, poisson, riz, curry, butter chicken.",
      "مطعم مستقل: روبيان وسمك وأرز وكاري ودجاج بالزبدة."
    ],
    "tip": [
      "35–65 SAR/personne (estim.). 1er étage, boutique 111.",
      "٣٥–٦٥ ريال للشخص (تقديري). الطابق الأول، محل ١١١."
    ],
    "source": "https://madinahways.com/food-and-cafes/sea-spice-restaurant-kq1uv8",
    "restaurant": {
      "checked": "2026-12-27",
      "meters": 381,
      "minutes": 4,
      "routeProvider": "Mapbox walking",
      "routeStatus": "calculated",
      "hotel": "Grand Millennium Al Haram Hotel, Abi Ubaidah Bin Al Jarrah, Madinah, Saudi Arabia",
      "menu": [
        [
          "Butter chicken",
          "دجاج بالزبدة",
          null
        ],
        [
          "Curry de crevettes",
          "كاري الروبيان",
          null
        ],
        [
          "Riz sauté",
          "أرز مقلي",
          null
        ],
        [
          "Soupe Tom Yum",
          "شوربة توم يام",
          null
        ],
        [
          "Riz sauté fruits de mer",
          "أرز مقلي بالمأكولات البحرية",
          null
        ],
        [
          "Saumon grillé",
          "سلمون مشوي",
          null
        ]
      ],
      "menuSource": "https://sea-spice-restaurant.res-discover.com/",
      "priceKind": "unknown",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Sea%20Spice%20Restaurant%2C%20Taiba%20Shopping%20Center%2C%20King%20Fahd%20Road%2C%20Madinah%2C%20Saudi%20Arabia&query_place_id=ChIJNQqGq3O_vRURWEaSGKQ1Uv8",
      "walkUrl": "https://www.google.com/maps/dir/?api=1&origin=Grand%20Millennium%20Al%20Haram%20Hotel%2C%20Abi%20Ubaidah%20Bin%20Al%20Jarrah%2C%20Madinah%2C%20Saudi%20Arabia&destination=Sea%20Spice%20Restaurant%2C%20Taiba%20Shopping%20Center%2C%20King%20Fahd%20Road%2C%20Madinah%2C%20Saudi%20Arabia&travelmode=walking&destination_place_id=ChIJNQqGq3O_vRURWEaSGKQ1Uv8",
      "phone": "+966560484888",
      "hours": [
        "11 h 30–23 h 30 (annuaire, à confirmer)",
        "١١:٣٠–٢٣:٣٠ (دليل، يرجى التأكيد)"
      ]
    }
  },
  {
    "id": "med-albaik-faisal",
    "city": "medina",
    "kinds": [
      "food"
    ],
    "name": [
      "ALBAIK · King Faisal Road",
      "البيك · طريق الملك فيصل"
    ],
    "map": "ALBAIK, King Faisal Road, Bani Khidrah, Madinah, Saudi Arabia",
    "position": [
      24.46406972,
      39.61606207
    ],
    "find": [
      "Poulet croustillant, nuggets, sandwichs et poisson.",
      "دجاج مقرمش وناجتس وشطائر وسمك."
    ],
    "tip": [
      "15–30 SAR/personne (estim.).",
      "١٥–٣٠ ريال للشخص (تقديري)."
    ],
    "source": "https://www.albaik.com/branches",
    "restaurant": {
      "checked": "2026-12-27",
      "meters": 1311,
      "minutes": 16,
      "routeProvider": "Mapbox walking",
      "routeStatus": "calculated",
      "hotel": "Grand Millennium Al Haram Hotel, Abi Ubaidah Bin Al Jarrah, Madinah, Saudi Arabia",
      "menu": [
        [
          "4 pièces de poulet",
          "٤ قطع دجاج",
          "22"
        ],
        [
          "7 nuggets",
          "٧ قطع ناجتس",
          "20"
        ],
        [
          "10 nuggets",
          "١٠ قطع ناجتس",
          "22"
        ],
        [
          "5 morceaux de blanc de poulet",
          "٥ قطع صدر دجاج",
          "16.5"
        ],
        [
          "Menu poisson",
          "وجبة سمك",
          "30.5"
        ],
        [
          "10 grosses crevettes",
          "١٠ قطع روبيان جامبو",
          "38.5"
        ]
      ],
      "menuSource": "https://hungerstation.com/sa-en/restaurants/regions/al-madinah-al-munawwarah/bani-khidrah/al-baik-6782",
      "priceKind": "delivery",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=ALBAIK%2C%20King%20Faisal%20Road%2C%20Bani%20Khidrah%2C%20Madinah%2C%20Saudi%20Arabia",
      "walkUrl": "https://www.google.com/maps/dir/?api=1&origin=Grand%20Millennium%20Al%20Haram%20Hotel%2C%20Abi%20Ubaidah%20Bin%20Al%20Jarrah%2C%20Madinah%2C%20Saudi%20Arabia&destination=ALBAIK%2C%20King%20Faisal%20Road%2C%20Bani%20Khidrah%2C%20Madinah%2C%20Saudi%20Arabia&travelmode=walking"
    }
  },
  {
    "id": "med-harraq",
    "city": "medina",
    "kinds": [
      "food"
    ],
    "name": [
      "Harraq Shawarma Abu Sayah",
      "شاورما الحراق أبو صياح"
    ],
    "map": "Harraq Shawarma Abu Sayah, 8456 Al Imam Abu Hanifah, Al Rayah, Madinah, Saudi Arabia",
    "position": [
      24.4864492,
      39.6001933
    ],
    "placeId": "ChIJW73_H_C-vRURmFcwUbfcp10",
    "find": [
      "Shawarma libanais au poulet, pain samoli ; à emporter.",
      "شاورما دجاج لبنانية بخبز الصامولي؛ سفري."
    ],
    "tip": [
      "Prix rapporté : 6 SAR le sandwich. Attente possible.",
      "سعر مذكور: ٦ ريالات للشطيرة. قد يوجد انتظار."
    ],
    "source": "https://gomedine.com/en/adresses/harraq-shawarma-abu-sayah/",
    "restaurant": {
      "checked": "2026-12-25",
      "meters": 2815,
      "minutes": 33,
      "routeProvider": "Mapbox walking",
      "routeStatus": "calculated",
      "hotel": "Grand Millennium Al Haram Hotel, Abi Ubaidah Bin Al Jarrah, Madinah, Saudi Arabia",
      "menu": [
        [
          "Shawarma libanais",
          "شاورما لبنانية",
          "6"
        ]
      ],
      "menuSource": "https://gomedine.com/en/adresses/harraq-shawarma-abu-sayah/",
      "priceKind": "reported",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Harraq%20Shawarma%20Abu%20Sayah%2C%208456%20Al%20Imam%20Abu%20Hanifah%2C%20Al%20Rayah%2C%20Madinah%2C%20Saudi%20Arabia&query_place_id=ChIJW73_H_C-vRURmFcwUbfcp10",
      "walkUrl": "https://www.google.com/maps/dir/?api=1&origin=Grand%20Millennium%20Al%20Haram%20Hotel%2C%20Abi%20Ubaidah%20Bin%20Al%20Jarrah%2C%20Madinah%2C%20Saudi%20Arabia&destination=Harraq%20Shawarma%20Abu%20Sayah%2C%208456%20Al%20Imam%20Abu%20Hanifah%2C%20Al%20Rayah%2C%20Madinah%2C%20Saudi%20Arabia&travelmode=walking&destination_place_id=ChIJW73_H_C-vRURmFcwUbfcp10"
    }
  },
  {
    "id": "mak-romansiah-jabal",
    "city": "makkah",
    "kinds": [
      "food"
    ],
    "name": [
      "Al Romansiah · Jabal Omar",
      "الرومانسية · جبل عمر"
    ],
    "map": "Al Romansiah Jabal Omar, 6910 Ibrahim Al Khalil, Ash Shubaikah, Makkah, Saudi Arabia",
    "position": [
      21.41936549,
      39.8223986
    ],
    "find": [
      "Mandi, kabsa, poulet grillé, agneau ; plats à partager.",
      "مندي وكبسة ودجاج مشوي ولحم؛ أطباق للمشاركة."
    ],
    "tip": [
      "30–70 SAR/personne (estim.). Restaurant indépendant en centre commercial.",
      "٣٠–٧٠ ريال للشخص (تقديري). مطعم مستقل في المجمع التجاري."
    ],
    "source": "https://alromansiah.com/manifest.json/branches",
    "restaurant": {
      "checked": "2026-12-25",
      "meters": 1033,
      "minutes": 13,
      "routeProvider": "Mapbox walking",
      "routeStatus": "calculated",
      "hotel": "Makkah Clock Royal Tower, A Fairmont Hotel, Makkah, Saudi Arabia",
      "menu": [
        [
          "Mandi poulet (prix observés à La Mecque)",
          "مندي دجاج (أسعار فروع مكة)",
          "24–32"
        ],
        [
          "Mandi agneau",
          "مندي لحم",
          null
        ],
        [
          "Madhbi poulet",
          "مظبي دجاج",
          null
        ]
      ],
      "menuSource": "https://drivethruindex.com/brands/al-romansiah-sa/makkah?lang=en",
      "priceKind": "otherBranch",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Al%20Romansiah%20Jabal%20Omar%2C%206910%20Ibrahim%20Al%20Khalil%2C%20Ash%20Shubaikah%2C%20Makkah%2C%20Saudi%20Arabia",
      "walkUrl": "https://www.google.com/maps/dir/?api=1&origin=Makkah%20Clock%20Royal%20Tower%2C%20A%20Fairmont%20Hotel%2C%20Makkah%2C%20Saudi%20Arabia&destination=Al%20Romansiah%20Jabal%20Omar%2C%206910%20Ibrahim%20Al%20Khalil%2C%20Ash%20Shubaikah%2C%20Makkah%2C%20Saudi%20Arabia&travelmode=walking"
    }
  },
  {
    "id": "mak-lahori",
    "city": "makkah",
    "kinds": [
      "food"
    ],
    "name": [
      "Shaheer Lahori Restaurant",
      "مطعم شهير لاهوري"
    ],
    "map": "Shaheer Lahori Restaurant, 3267 Ibrahim Al Khalil, Jarham, Makkah, Saudi Arabia",
    "position": [
      21.41076214,
      39.82042633
    ],
    "placeId": "ChIJJdhLUF4FwhURqK48VvD6JfU",
    "find": [
      "Cuisine pakistanaise : biryani, karahi, tikka, nihari.",
      "برياني وكراهي وتكا ونهاري."
    ],
    "tip": [
      "10–25 SAR/personne (estim.). Confort simple ; avis mitigés sur la propreté.",
      "١٠–٢٥ ريال للشخص (تقديري). مكان بسيط وتقييمات متفاوتة للنظافة."
    ],
    "source": "https://halalhq.io/sa/makkah/jarham-district/restaurants/shaheer-lahori-restaurant",
    "restaurant": {
      "checked": "2026-12-25",
      "meters": 1195,
      "minutes": 14,
      "routeProvider": "Mapbox walking",
      "routeStatus": "calculated",
      "hotel": "Makkah Clock Royal Tower, A Fairmont Hotel, Makkah, Saudi Arabia",
      "menu": [
        [
          "Biryani poulet",
          "برياني دجاج",
          null
        ],
        [
          "Karahi agneau",
          "كراهي لحم",
          null
        ],
        [
          "Tikka",
          "تكا",
          null
        ]
      ],
      "menuSource": null,
      "priceKind": "unknown",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Shaheer%20Lahori%20Restaurant%2C%203267%20Ibrahim%20Al%20Khalil%2C%20Jarham%2C%20Makkah%2C%20Saudi%20Arabia&query_place_id=ChIJJdhLUF4FwhURqK48VvD6JfU",
      "walkUrl": "https://www.google.com/maps/dir/?api=1&origin=Makkah%20Clock%20Royal%20Tower%2C%20A%20Fairmont%20Hotel%2C%20Makkah%2C%20Saudi%20Arabia&destination=Shaheer%20Lahori%20Restaurant%2C%203267%20Ibrahim%20Al%20Khalil%2C%20Jarham%2C%20Makkah%2C%20Saudi%20Arabia&travelmode=walking&destination_place_id=ChIJJdhLUF4FwhURqK48VvD6JfU"
    }
  },
  {
    "id": "mak-turkish-broast",
    "city": "makkah",
    "kinds": [
      "food"
    ],
    "name": [
      "Turkish Broast Cafeteria",
      "كافتيريا بروست تركي"
    ],
    "map": "Turkish Broast Cafeteria, CRCM+XH6, Al Saad, Ajyad, Makkah, Saudi Arabia",
    "position": [
      21.4224125,
      39.833890625
    ],
    "find": [
      "Poulet broast et snacks turcs et orientaux.",
      "بروست دجاج ووجبات تركية وشرقية سريعة."
    ],
    "tip": [
      "10–25 SAR/personne (estim.).",
      "١٠–٢٥ ريال للشخص (تقديري)."
    ],
    "source": "https://halalhq.io/sa/makkah/ajyad/restaurants/turkish-broast-cafeteria",
    "restaurant": {
      "checked": "2026-12-25",
      "meters": 2120,
      "minutes": 27,
      "routeProvider": "Mapbox walking",
      "routeStatus": "calculated",
      "hotel": "Makkah Clock Royal Tower, A Fairmont Hotel, Makkah, Saudi Arabia",
      "menu": [
        [
          "Poulet broast",
          "بروست دجاج",
          null
        ]
      ],
      "menuSource": null,
      "priceKind": "unknown",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Turkish%20Broast%20Cafeteria%2C%20CRCM%2BXH6%2C%20Al%20Saad%2C%20Ajyad%2C%20Makkah%2C%20Saudi%20Arabia",
      "walkUrl": "https://www.google.com/maps/dir/?api=1&origin=Makkah%20Clock%20Royal%20Tower%2C%20A%20Fairmont%20Hotel%2C%20Makkah%2C%20Saudi%20Arabia&destination=Turkish%20Broast%20Cafeteria%2C%20CRCM%2BXH6%2C%20Al%20Saad%2C%20Ajyad%2C%20Makkah%2C%20Saudi%20Arabia&travelmode=walking"
    }
  },
  {
    "id": "mak-alasema-ajyad",
    "city": "makkah",
    "kinds": [
      "food"
    ],
    "name": [
      "Alasema Ice Cream · Ajyad",
      "آيس كريم العاصمة · أجياد"
    ],
    "map": "Alasema Ice Cream, Ajyad Street, Makkah, Saudi Arabia",
    "position": [
      21.41893,
      39.82734
    ],
    "placeId": "ChIJJWxVILgEwhURA9MZ-OPXMVM",
    "find": [
      "Glaces mangue, vanille, mélanges de fruits.",
      "آيس كريم مانجو وفانيلا وفواكه مشكلة."
    ],
    "tip": [
      "10–15 SAR (estim. d’après avis, non vérifiée pour cette branche).",
      "١٠–١٥ ريال (تقدير من التقييمات غير مؤكد لهذا الفرع)."
    ],
    "source": "https://mapcarta.com/N4870697894",
    "restaurant": {
      "checked": "2026-12-25",
      "meters": 883,
      "minutes": 11,
      "routeProvider": "Mapbox walking",
      "routeStatus": "calculated",
      "hotel": "Makkah Clock Royal Tower, A Fairmont Hotel, Makkah, Saudi Arabia",
      "menu": [
        [
          "Glace mangue ou vanille",
          "آيس كريم مانجو أو فانيلا",
          null
        ]
      ],
      "menuSource": null,
      "priceKind": "unknown",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Alasema%20Ice%20Cream%2C%20Ajyad%20Street%2C%20Makkah%2C%20Saudi%20Arabia&query_place_id=ChIJJWxVILgEwhURA9MZ-OPXMVM",
      "walkUrl": "https://www.google.com/maps/dir/?api=1&origin=Makkah%20Clock%20Royal%20Tower%2C%20A%20Fairmont%20Hotel%2C%20Makkah%2C%20Saudi%20Arabia&destination=Alasema%20Ice%20Cream%2C%20Ajyad%20Street%2C%20Makkah%2C%20Saudi%20Arabia&travelmode=walking&destination_place_id=ChIJJWxVILgEwhURA9MZ-OPXMVM"
    }
  },
  {
    "id": "mak-vaps-ajyad",
    "city": "makkah",
    "kinds": [
      "food"
    ],
    "name": [
      "Shawarma Vaps · Ajyad",
      "شاورما فابس · أجياد"
    ],
    "map": "Shawarma Vaps, Ajyad, Makkah, Saudi Arabia",
    "position": [
      21.4207849,
      39.8321493
    ],
    "placeId": "ChIJL5YuWiwFwhURZlp9SluXL5s",
    "find": [
      "Shawarma, burgers, poulet frit et wraps.",
      "شاورما وبرغر ودجاج مقلي ولفائف."
    ],
    "tip": [
      "Succursale Haram confirmée par le site officiel. Snack surtout à emporter ; tarifs à confirmer sur place.",
      "فرع الحرم مؤكد عبر الموقع الرسمي. غالبًا وجبات سفري؛ تحقّقوا من الأسعار في الموقع."
    ],
    "source": "https://www.shawarmavaps.com/",
    "restaurant": {
      "checked": "2026-12-27",
      "meters": 1340,
      "minutes": 17,
      "routeProvider": "Mapbox walking",
      "routeStatus": "calculated",
      "hotel": "Makkah Clock Royal Tower, A Fairmont Hotel, Makkah, Saudi Arabia",
      "menu": [
        [
          "Shawarma moyen",
          "شاورما وسط",
          "7"
        ],
        [
          "Menu shawarma moyen",
          "وجبة شاورما وسط",
          "13"
        ],
        [
          "Shawarma grand",
          "شاورما كبير",
          "10"
        ],
        [
          "Menu grand",
          "وجبة كبيرة",
          "16"
        ],
        [
          "Deluxe Arabic",
          "عربي ديلوكس",
          "16–28"
        ],
        [
          "Deluxe Family",
          "ديلوكس عائلي",
          "26"
        ]
      ],
      "menuSource": "https://www.shawarmavaps.com/menu.html",
      "priceKind": "official",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Shawarma+Vaps+Haram+Makkah&query_place_id=ChIJL5YuWiwFwhURZlp9SluXL5s",
      "walkUrl": "https://www.google.com/maps/dir/?api=1&origin=Makkah%20Clock%20Royal%20Tower%2C%20A%20Fairmont%20Hotel%2C%20Makkah%2C%20Saudi%20Arabia&destination=21.4207849%2C39.8321493&travelmode=walking&destination_place_id=ChIJL5YuWiwFwhURZlp9SluXL5s",
      "routeChecked": "2026-12-27",
      "branchUrl": "https://maps.app.goo.gl/da7fiK7XwM2SUPi28"
    }
  }
];
goodAddresses.push(...independentRestaurants);

const buyingTips = [
  ['Dattes','التمور','Comparez en SAR/kg et notez l’origine et le poids net. Prenez une petite boîte à goûter avant d’acheter des cadeaux en quantité.',
    'قارنوا السعر بالريال لكل كيلو وسجّلوا المنشأ والوزن الصافي. اشتروا علبة صغيرة للتذوق قبل شراء الهدايا بكميات.'],
  ['Parfums et oud','العطور والعود','Comparez sur la même contenance. Faites préciser s’il s’agit d’une huile, d’un parfum ou d’un encens. Gardez le ticket et vérifiez les limites de bagage pour les liquides.',
    'قارنوا الحجم نفسه وحدّدوا هل المنتج زيت عطري أم عطر أم بخور. احتفظوا بالإيصال وتحققوا من حدود السوائل في الأمتعة.'],
  ['Abayas, tissus et tapis','العبايات والأقمشة والسجادات','Vérifiez les finitions, les mesures et le prix d’une éventuelle retouche. Demandez si un échange est possible et gardez le reçu.',
    'افحصوا التشطيب والقياسات وسعر أي تعديل. اسألوا عن الاستبدال واحتفظوا بالإيصال.'],
  ['Épices et café saoudien','التوابل والقهوة السعودية','Demandez le prix pour 100 g si les sachets sont de tailles différentes. Pour le café, faites préciser la mouture et si le mélange contient déjà de la cardamome.',
    'اسألوا عن سعر 100 غرام إذا اختلف حجم الأكياس. للقهوة، حدّدوا درجة الطحن واسألوا هل الخلطة تحتوي أصلًا على الهيل.'],
  ['Repas en groupe','وجبات المجموعة','Demandez le prix total avec boissons et accompagnements, puis combien de personnes sert le plat. Pour le poisson au poids, faites confirmer le total après pesée.',
    'اسألوا عن الإجمالي مع المشروبات والإضافات وعدد الأشخاص الذين يكفيهم الطبق. للسمك بالوزن أكّدوا الإجمالي بعد الوزن.']
];

const addressesNearPlace = {
  nabawi:['med-baik','med-taiba','med-safiyyah','med-dates'],
  sira:['med-safiyyah','med-dates'],
  quba:['med-quba'],
  fairmont:['mak-clock','mak-dira','mak-khalil'],
  haram:['mak-clock','mak-dira','mak-khalil'],
  kingGate:['mak-clock','mak-dira'],
  hira:['mak-baik-noor'],
  babMakkah:['jed-basali','jed-alawi','jed-baik'],
  nassif:['jed-alawi','jed-basali'],
  corniche:['jed-seafront','jed-shati','jed-redsea'],
  rahma:['jed-redsea','jed-shati']
};

// Présents aussi dans les adresses à proximité des lieux principaux.
addressesNearPlace.nabawi.push(...independentRestaurants.filter(x=>x.city==='medina').map(x=>x.id));
for (const place of ['fairmont','haram','kingGate']) addressesNearPlace[place].push(...independentRestaurants.filter(x=>x.city==='makkah').map(x=>x.id));

// Repères commerciaux : liens de recherche, pas des points GPS exacts.
const restaurantStreetLinks = {
  "medina": [
    [
      "Rue Abu Ubaidah Ibn Al Jarrah",
      "شارع أبي عبيدة بن الجراح",
      "Abu Ubaidah Ibn Al Jarrah Madinah"
    ],
    [
      "Quartier Bada’ah",
      "حي بضاعة",
      "Badaah Madinah"
    ],
    [
      "Taiba Commercial Center",
      "مركز طيبة التجاري",
      "Taiba Commercial Center Madinah"
    ]
  ],
  "makkah": [
    [
      "Rue Ibrahim Al Khalil",
      "شارع إبراهيم الخليل",
      "Ibrahim Al Khalil Street Makkah"
    ],
    [
      "Rue Ajyad",
      "شارع أجياد",
      "Ajyad Street Makkah"
    ],
    [
      "Souk Al Khalil – Jabal Omar",
      "سوق الخليل – جبل عمر",
      "Souk Al Khalil Jabal Omar Makkah"
    ]
  ]
};

'use strict';

const familyProgram = {
  days: [
    ["2026-12-26", "Préparation à Casablanca", "الاستعداد في الدار البيضاء", [

    ], []],
    ["2026-12-27", "Départ vers Mohammed V", "التوجه إلى مطار محمد الخامس", [

    ], []],
    ["2026-12-28", "Arrivée à Médine et Nabawi", "الوصول إلى المدينة والمسجد النبوي", [
      ["17:30","Mosquée du Prophète","المسجد النبوي","Accès libre. Maghrib vers 17:42.","دخول حر. المغرب نحو 17:42.","#lieu/nabawi"]
    ], [["karakMed","baikMed"],["sea","karakMed"]]],
    ["2026-12-29", "Quba, Rawdah et As-Safiyyah", "قباء والروضة والصفية", [
      ["06:30","Rawdah, créneau proposé pour les femmes","الروضة، موعد مقترح للنساء","Permis gratuit dans Nusuk. Repli le 30 au matin. Vérifier l’accès enfant. Confirmer entre 48 h et 2 h avant. Si 06 h 30 est retenu, se présenter à 06 h.","تصريح مجاني عبر نسك. الموعد البديل صباح 30 ديسمبر. تحقّقوا من تصريح الطفلة وأكّدوا الحضور بين 48 وساعتين قبل الموعد. لموعد 06:30 احضروا الساعة 06:00.","https://www.nusuk.sa/en/rawdah/"],
      ["08:45","Mosquée de Quba","مسجد قباء","Accès libre et gratuit. Dépose courte près de la mosquée.","الدخول مجاني دون موعد. النزول قرب المسجد.","#lieu/quba"],
      ["09:35","Avenue de Quba","جادة قباء","Promenade gratuite, avec halte assise.","جولة مجانية مع استراحة للجلوس."],
      ["12:45","Rawdah, créneau proposé pour les hommes","الروضة، موعد مقترح للرجال","Permis gratuit dans Nusuk. Repli le 30 après Dhuhr. Confirmer entre 48 h et 2 h avant. Pour 12 h 45, se présenter à 12 h 15. Privilégier un créneau compatible avec Dhuhr.","تصريح مجاني عبر نسك. الموعد البديل يوم 30 بعد الظهر. أكّدوا الحضور قبل الموعد بما بين ساعتين و48 ساعة. لموعد 12:45 احضروا الساعة 12:15. اختاروا موعدًا يناسب صلاة الظهر.","https://www.nusuk.sa/en/rawdah/"],
      ["16:00","As-Safiyyah, musée de la Création et jardin","متحف قصة الخلق وحديقة الصفية","Billet horodaté conseillé. 25 SAR par visiteur, 175 SAR pour sept. Visite guidée de 35–45 min. Mardi 07:30–23:30.","يُفضّل حجز موعد. 25 ريالاً للفرد و175 للسبعة. الجولة 35–45 دقيقة. الثلاثاء 07:30–23:30.","https://assafiyyah.com/museum/"]
    ], [["son","zaitMed"],["sea","baikMed"]]],
    ["2026-12-30", "Uhud, Qiblatayn et marché des dattes", "أحد والقبلتان وسوق التمور", [
      ["08:25","Uhud, place des Martyrs","أحد وساحة الشهداء","Abords en accès libre. Vue depuis le bas.","دخول حر إلى المحيط. المشاهدة من أسفل الجبل.","#lieu/uhud"],
      ["09:25","Mosquée de Qiblatayn","مسجد القبلتين","Accès gratuit, mosquée ouverte 24 h/24 selon l’annonce officielle.","دخول مجاني، المسجد مفتوح على مدار الساعة وفق الإعلان الرسمي.","#lieu/qiblatayn"],
      ["10:25","Les Sept Mosquées","المساجد السبعة","Abords gratuits. Ouverture des petites mosquées à vérifier sur place.","دخول مجاني إلى المحيط. تحقّقوا من فتح المساجد الصغيرة في الموقع.","#lieu/trench"],
      ["15:55","Marché central des dattes","سوق التمور المركزي","Accès gratuit, achats à part. Horaires affichés 06:00–23:00.","الدخول مجاني والمشتريات منفصلة. المواعيد المعلنة 06:00–23:00.","https://linktr.ee/mcdmarket"],
      ["18:00","Al Noor Mall et Sala City","النور مول وصالة سيتي","Centre gratuit. Jeux au comptoir, tarif à confirmer. Mercredi 10:00–23:00.","دخول المركز مجاني. الألعاب بتذاكر من الشباك، والسعر حسب اللعبة. الأربعاء 10:00–23:00.","https://centers.cenomi.com/sa-en/malls/al-noor-mall/play/sala-city/"]
    ], [["zaitMed","karakMed"],["baikNoor","sea"]]],
    ["2026-12-31", "Transfert, miqat et Omra", "الانتقال والميقات والعمرة", [
      ["08:40","Miqat Dhul Hulayfah, Abyar Ali","ميقات ذي الحليفة، أبيار علي","Accès gratuit. Halte prévue sur la route, à confirmer avec le chauffeur.","الدخول مجاني. نسّقوا التوقف في الطريق مع السائق.","#lieu/miqat"],
      ["20:50","Omra, tawaf et sa’i","العمرة والطواف والسعي","Heure proposée. Permis gratuit et créneau à obtenir dans Nusuk. Adapter la durée des rites au groupe.","موعد مقترح. تصريح مجاني وحجز موعد عبر نسك. تُضبط مدة المناسك حسب المجموعة.","https://www.nusuk.sa/en/service/umrah-permit/"]
    ], [["karakMed","baikMiqat"],["mama","baikClock"]]],
    ["2027-01-01", "Jumu’ah et repères près du Fairmont", "الجمعة ومعالم قرب فيرمونت", [
      ["10:45","Départ vers le Haram pour la Jumu’ah","الانطلاق إلى الحرم لصلاة الجمعة","Accès gratuit selon les agents. L’horaire de la mosquée prime.","الدخول مجاني وفق توجيهات المنظمين. يُعتمد توقيت المسجد.","#lieu/haram"],
      ["15:50","Galeries Abraj Al Bait","أسواق أبراج البيت","Accès libre. Repérage et shopping.","دخول حر للتجول والتسوق."]
    ], [["mama","baikClock"],["rom","mama"]]],
    ["2027-01-02", "Quartier culturel de Hira", "حي حراء الثقافي", [
      ["08:45","Exposition de la Révélation","معرض الوحي","Billet conseillé. Tarif revendeur 21,73 SAR par visiteur, total à vérifier. Samedi 07:30–23:30.","يفضّل حجز التذكرة. السعر لدى بائع التذاكر 21.73 ريالاً للفرد قبل التحقق من الإجمالي. السبت 07:30–23:30.","https://hiradistrict.com/en/experiences/"],
      ["10:00","Musée du Coran, option","متحف القرآن الكريم، اختياري","Billet distinct. Tarif revendeur 21,73 SAR. Visites au pied du mont.","تذكرة منفصلة بسعر 21.73 ريالاً لدى بائع التذاكر. الزيارة عند أسفل الجبل.","https://hiradistrict.com/en/experiences/"]
    ], [["karakHira","shawHira"],["zaitMek","mama"]]],
    ["2027-01-03", "Musée de l’Horloge et galeries", "متحف برج الساعة والأسواق", [
      ["09:00","Tour de l’Horloge, musée et terrasse","برج الساعة، المتحف والشرفة","Billet conseillé au premier créneau. Ouverture 09:00–23:00. Musée et terrasse 1 300 SAR pour sept. Terrasse seule 1 000 SAR.","يُفضّل حجز أول موعد. 09:00–23:00. المتحف والشرفة 1300 ريال للسبعة، والشرفة وحدها 1000 ريال.","https://ctm.sa/booking"],
      ["15:52","Galeries Abraj Al Bait","أسواق أبراج البيت","Accès libre. Achats en supplément.","دخول حر. المشتريات منفصلة."]
    ], [["mama","sbarro"],["rom","baikClock"]]],
    ["2027-01-04", "Sites du Hajj et Makkah Mall", "المشاعر المقدسة ومكة مول", [
      ["08:40","Arafat, pied du mont de la Miséricorde","عرفات، أسفل جبل الرحمة","Extérieur, pas de billet identifié. Un seul véhicule pour les trois sites, à confirmer.","زيارة خارجية دون تذكرة معروفة. تأكيد مركبة واحدة للمواقع الثلاثة.","#lieu/arafat"],
      ["09:35","Muzdalifah","مزدلفة","Passage commenté et arrêt si autorisé, pas de billet identifié.","مرور مع شرح وتوقف إن سُمح به. لا توجد تذكرة معروفة.","#lieu/muzdalifah"],
      ["10:10","Mina et secteur des Jamarat","منى ومنطقة الجمرات","Passage par les voies ouvertes. Pas de billet identifié.","المرور عبر الطرق المفتوحة. لا توجد تذكرة معروفة.","#lieu/mina"],
      ["16:15","Billy Beez, Makkah Mall","بيلي بيز، مكة مول","Billet au guichet ou en ligne. Offre repérée 77 SAR pour l’enfant et 17 SAR pour un adulte. Lundi 09:00–23:30.","تذكرة من الشباك أو عبر الإنترنت. العرض 77 ريالاً للطفل و17 للمرافق البالغ. الاثنين 09:00–23:30.","https://centers.cenomi.com/sa-en/malls/makkah-mall/play/billy-beez/"],
      ["18:05","Boutiques de Makkah Mall","متاجر مكة مول","Accès libre après Maghrib.","دخول حر بعد المغرب.","https://centers.cenomi.com/sa-en/malls/makkah-mall/"]
    ], [["mama","baikClock"],["kuduMall","mama"]]],
    ["2027-01-05", "Haram et achats de fin de séjour", "الحرم وتسوق نهاية الإقامة", [
      ["05:28","Haram, Fajr et douas","الحرم، الفجر والدعاء","Accès de prière selon les agents.","دخول الصلاة وفق توجيهات المنظمين.","#lieu/haram"],
      ["10:05","Derniers achats près du Fairmont","المشتريات الأخيرة قرب فيرمونت","Passage court dans les galeries.","جولة قصيرة في الأسواق."]
    ], [["baikClock","mama"],["rom","zaitMek"]]],
    ["2027-01-06", "Excursion proposée à Djeddah", "رحلة مقترحة إلى جدة", [
      ["09:10","Al-Balad, souk Al-Alawi et maison Nassif","البلد وسوق العلوي وبيت نصيف","Quartier gratuit. Maison Nassif vue de l’extérieur. L’ouverture et le tarif de l’intérieur restent à vérifier.","الحي مجاني. مشاهدة بيت نصيف من الخارج. يُراجع فتح البيت وسعر الدخول.","#lieu/nassif"],
      ["14:20","Aquarium Fakieh","فقيه أكواريوم","Billet conseillé, mercredi 10:00–23:00. Tarif repéré 70 SAR adulte, 60 SAR enfant selon l’âge. 480–490 SAR pour sept.","يُفضّل شراء التذاكر مسبقاً. الأربعاء 10:00–23:00. 70 ريالاً للبالغ و60 للطفل وفق العمر، والإجمالي 480–490 ريالاً.","https://www.cobone.com/en/deals/activities-jeddah/1-fakieh-aquarium-entry-ticket/210276"],
      ["16:15","Corniche, ROSHN Waterfront","الكورنيش، واجهة روشن","Promenade gratuite, sans rendez-vous. Fixer le point de reprise du véhicule.","جولة مجانية دون موعد. اتفقوا على مكان العودة إلى المركبة.","#lieu/corniche"]
    ], [["balad","falafel"],["mama","baikCorn"]]],
    ["2027-01-07", "Retour par le terminal 1 de Djeddah", "العودة من المبنى الأول بمطار جدة", [

    ], [["baikJED","herfy"]]]
  ],
  restaurants: {
    karakMed: ["Karak Express · Taiba Center","20–35","https://karakexpress.com/locations/madinah/taiba-center"],
    baikMed: ["Al Baik · Taiba","15–25","https://www.albaik.com/branches"],
    sea: ["Sea Spice · Taiba Center, 4,6/5","30–50","https://restaurantguru.com/Sea-Spice-Restaurant-Medina"],
    son: ["Sonargaon · As-Safiyyah, 4,7/5","25–40","https://www.google.com/maps/search/?api=1&query=Sonargaon%20Restaurant%20As%20Safiyyah%20Madinah"],
    zaitMed: ["Zaitoon · Taiba Center","30–50","https://zaitoonksa.com/contact/"],
    baikNoor: ["Al Baik Express · Al Noor Mall","15–30","https://centers.cenomi.com/sa-ar/malls/al-noor-mall/dine/al-baik-express/"],
    baikMiqat: ["Al Baik · Dhul Hulayfah","15–25","https://www.google.com/maps/search/?api=1&query=Al%20Baik%20Dhul%20Hulayfah%20Madinah"],
    mama: ["Mama Ghazzel · Clock Tower P3","15–40","https://www.mama-ghazzel.com/menu3"],
    baikClock: ["Al Baik · Clock Tower, 4,4/5","15–25","https://www.albaik.com/branches"],
    rom: ["Al Romansiah · Jabal Omar, 4,4/5","30–50","https://www.google.com/maps/search/?api=1&query=Al%20Romansiah%20Jabal%20Omar%20Makkah"],
    karakHira: ["Karak Express · Hira","20–35","https://karakexpress.com/locations/makkah/hira-cultural"],
    shawHira: ["Shawarma City · Hira","15–30","https://hiradistrict.com/en/attached-category/restaurants/"],
    zaitMek: ["Zaitoon · Jabal Omar, 4,9/5","30–50","https://www.zaitoon.cloud/"],
    sbarro: ["Sbarro · Clock Towers","25–45","https://restaurantguru.com/Sbarro-Mecca"],
    kuduMall: ["Kudu · Makkah Mall, 4,1/5","25–40","https://centers.cenomi.com/sa-en/malls/makkah-mall/dine/kudu-restaurant/"],
    balad: ["Al Balad Eats · rue Al Maqali, 4,9/5","25–45","https://www.google.com/maps/search/?api=1&query=Al%20Balad%20Eats%20Jeddah&query_place_id=ChIJFxpj4sjPwxUR-OF--gIfw4A"],
    falafel: ["Falafel Al Baher · Al-Balad","15–30","https://hungerstation.com/sa-en/restaurants/regions/jeddah/al-balad/restaurants-and-falafel-al-baher-78793"],
    baikCorn: ["Al Baik · Ash Shati, 4,3/5","15–30","https://www.google.com/maps/search/?api=1&query=Al%20Baik%20Ash%20Shati%20Jeddah"],
    baikJED: ["Al Baik · JED T1","20–35","https://www.kaia.sa/en/Shop-and-Dine/ALBAIK"],
    herfy: ["Herfy · JED T1","25–45","https://www.kaia.sa/en/Shop-and-Dine/HERFY"]
  },
  timelines: [
    [
      ["10:00–10:30","Vérifier ensemble les passeports, visas et billets des sept. Chaque adulte conserve une copie hors ligne."],
      ["10:30–11:00","Préparer l’ihram dans le bagage cabine et installer Nusuk et Rafik sur les téléphones utiles."],
      ["11:00–11:20","Montrer à l’enfant du groupe le message « Je suis séparée de ma famille » et mettre dans sa poche une carte avec deux contacts et les noms des hôtels."],
      ["17:00–17:30","Faire le point sur le van, les repas, les QR codes Nusuk et l’assistance aéroport si nécessaire."]
    ],
    [
      ["16:00–16:30","Peser les bagages, charger les téléphones et préparer un sac de cabine à portée de main."],
      ["18:30–19:15","Dîner léger à la maison."],
      ["19:15–20:20","Repos. L’enfant du groupe garde une petite activité calme pour l’attente."],
      ["20:20–21:30","Trajet vers l’aéroport Mohammed V, terminal 1. Objectif 21:30 au terminal."],
      ["21:30–22:30","Retrouver les sept, déposer les bagages et demander l’assistance convenue si besoin."],
      ["22:30–23:25","Contrôles et repérage de la porte. Pause assise, eau et toilettes."],
      ["23:25–01:35","Rester près de la porte et suivre l’heure d’embarquement annoncée par RAM. À 00:35 le 28, heure limite d’enregistrement inscrite sur le billet."]
    ],
    [
      ["01:35–10:30","Départ Casablanca T1 à 01:35 et arrivée à Médine à 10:30. Heures locales respectives. Prévoir Fajr en vol à l’heure applicable sur le trajet."],
      ["10:30–11:45","Formalités, valises et rendez-vous pour le transfert confirmé vers le Grand Millennium."],
      ["11:45–12:20","Transfert confirmé vers le Grand Millennium. Dépôt des valises si possible."],
      ["12:23–12:45","Dhuhr à l’hôtel ou à proximité selon l’heure d’arrivée."],
      ["12:45–13:35","Déjeuner léger près du Grand Millennium."],
      ["13:35–15:20","Repos assis au lobby ou en chambre si une arrivée anticipée est possible."],
      ["15:23–15:45","Asr près de l’hôtel."],
      ["16:00–16:45","Clés, chambres, bagages et pause."],
      ["16:45–17:30","Balade de repérage, jus et deux dattes à goûter. L’enfant du groupe choisit un repère visible."],
      ["17:30–18:20","Découverte de la mosquée du Prophète, Maghrib à 17:42 et premières douas."],
      ["18:20–18:40","Activité assise à l’hôtel, cartes ou dessin. Repos si le vol a laissé peu d’énergie."],
      ["18:40–19:05","Pause et retour vers le Nabawi selon le choix du groupe."],
      ["19:05–19:35","Isha au Nabawi, selon l’énergie après le vol."],
      ["19:45–20:45","Dîner à votre charge. Prendre un repas près du Grand Millennium ou commander si le groupe est fatigué."],
      ["20:45–21:00","Préparer les affaires du lendemain. Coucher tôt."]
    ],
    [
      ["05:30–06:00","Fajr selon l’horaire local. Pour la Rawdah, vérifier la compatibilité avec le rassemblement."],
      ["06:00–07:20","Rassemblement à 06:00 pour la Rawdah vers 06:30 pour les femmes si le permis correspond. Les autres peuvent prendre un temps calme."],
      ["07:20–08:20","Petit-déjeuner à l’hôtel."],
      ["08:20–08:45","Van jusqu’à Quba."],
      ["08:45–09:35","Mosquée de Quba, prière si les conditions s’y prêtent et récit de l’Hégire."],
      ["09:35–10:50","Avenue de Quba, pause café et jeu photo de l’enfant du groupe. Marche fractionnable et rendez-vous avec le van."],
      ["10:50–11:15","Retour vers le Nabawi."],
      ["11:15–12:00","Lecture des repères historiques du quartier, à partir de la carte. Assis si besoin, repérer les accès et les grands ensembles du Nabawi."],
      ["12:10–12:45","Dhuhr au Nabawi. Conflit si rassemblement à 12:15 pour la Rawdah, décaler la visite si possible."],
      ["12:45–13:30","Rawdah pour les hommes si le permis correspond. Rassemblement 30 min avant. Sinon, prière, lecture ou salâm via l’accès autorisé au Nabawi."],
      ["13:30–14:15","Déjeuner simple."],
      ["14:15–15:15","Sieste à l’hôtel."],
      ["15:18–15:40","Asr à proximité."],
      ["15:40–16:00","Déplacement vers As-Safiyyah."],
      ["16:00–17:15","As-Safiyyah. Viser une visite guidée de 35–45 min, puis photos et jardin. Prendre un créneau compatible avec Maghrib."],
      ["17:15–17:35","Retour ou courte marche vers la mosquée."],
      ["17:35–18:00","Maghrib et douas."],
      ["18:00–19:00","Goûter et temps en famille. Jardin si le groupe y est encore, café proche du Nabawi sinon."],
      ["19:05–19:35","Isha."],
      ["19:45–20:45","Dîner à votre charge. Choisir un restaurant à proximité ou prendre à emporter."],
      ["20:45–21:10","Petit jeu des souvenirs de la journée pour ceux qui ont encore de l’énergie."]
    ],
    [
      ["05:30–06:15","Fajr et douas au Nabawi."],
      ["07:15–08:00","Petit-déjeuner."],
      ["08:00–08:25","Rendez-vous chauffeur, embarquement et trajet."],
      ["08:25–09:10","Uhud, vue depuis le bas et récit historique. Prévoir un point assis."],
      ["09:10–09:25","Trajet vers Qiblatayn."],
      ["09:25–10:05","Mosquée Qiblatayn, visite et prière selon les conditions."],
      ["10:05–10:25","Trajet vers les Sept Mosquées."],
      ["10:25–11:20","Court arrêt historique aux Sept Mosquées si accessible. Sinon, passage commenté depuis le van."],
      ["11:20–11:45","Retour à l’hôtel."],
      ["11:45–12:05","Petite pause jeux de cartes ou dessins près du lobby."],
      ["12:10–12:50","Dhuhr au Nabawi. Conflit si rassemblement à 12:15 pour la Rawdah, décaler la visite si possible."],
      ["12:50–13:35","Déjeuner."],
      ["13:35–15:15","Sieste ou repos."],
      ["15:18–15:45","Asr près de l’hôtel."],
      ["15:55–17:05","Marché des dattes. Comparer ajwa et sukkari, prix au kilo et emballage. Pas de réservation."],
      ["17:05–17:35","Trajet et installation avant Maghrib."],
      ["17:35–18:00","Maghrib au Nabawi ou au lieu de prière disponible selon le trajet."],
      ["18:00–19:05","Al Noor Mall, glace et jeux à Sala City selon le créneau. Retour anticipé possible pour les grands-parents."],
      ["19:05–19:30","Isha dans l’espace de prière accessible ou près de l’hôtel."],
      ["19:30–20:00","Retour à l’hôtel si vous êtes au centre."],
      ["20:00–21:00","Dîner à votre charge. Choisir un restaurant à proximité ou prendre à emporter."],
      ["21:00–21:30","Faire les valises. Laisser l’ihram et les QR codes accessibles."]
    ],
    [
      ["05:30–06:15","Fajr et préparation spirituelle simple."],
      ["06:45–07:30","Petit-déjeuner à l’hôtel."],
      ["07:30–08:10","Vêtements d’ihram, chambres, check-out, chargement des bagages."],
      ["08:10–08:40","Van vers Dhul Hulayfah."],
      ["08:40–09:10","Halte au miqat. Préparation, intention et talbiya pour ceux qui accomplissent l’Omra. Répartir les binômes."],
      ["09:10–12:20","Route vers La Mecque. Prévoir une pause et confirmer l’heure d’arrivée au Fairmont."],
      ["12:25–12:50","Dhuhr pendant l’arrêt de route prévu avec le chauffeur."],
      ["12:50–15:15","Repas simple sur la route, fin du transfert et dépôt des bagages au Fairmont. Heure d’arrivée indicative."],
      ["15:20–15:50","Asr à La Mecque ou durant le trajet selon la progression."],
      ["15:50–17:35","Clés, installation et repos. Se renseigner sur les chariots, ascenseurs et accès si nécessaire."],
      ["17:40–18:10","Maghrib à proximité, selon le temps d’accès."],
      ["18:10–19:10","Repos avant l’Omra, eau et collation. Vérifier le point de retour et les autorisations."],
      ["19:12–19:45","Isha à proximité ou au Haram selon le créneau et l’accès."],
      ["19:45–20:30","Dîner à votre charge près du Fairmont, selon le créneau Nusuk. Prévoir un repas à emporter si l’horaire est serré."],
      ["20:30–20:50","Regroupement, eau, QR codes et accès autorisé au Haram."],
      ["20:50–21:55","Tawaf, sept tours au rythme du groupe. Se donner un repère en cas de séparation."],
      ["21:55–22:15","Pause, Zamzam et transition vers le sa’i. Prière selon la place et les consignes."],
      ["22:15–23:25","Sa’i, sept trajets de Safa à Marwa. Pause si besoin et aide à la mobilité selon disponibilité."],
      ["23:25–23:50","Coupe ou rasage selon le cas pour terminer l’Omra."],
      ["23:50–00:20","Retour au Fairmont. Les heures des rites sont des repères. Prévoir de dépasser minuit si nécessaire."]
    ],
    [
      ["05:30–06:00","Fajr près des chambres ou au Haram pour ceux qui le souhaitent."],
      ["06:00–08:00","Repos supplémentaire."],
      ["08:00–09:00","Petit-déjeuner au Fairmont."],
      ["09:05–10:00","Jeu de cartes, carnet ou photos avec l’enfant du groupe au calme près de l’hôtel."],
      ["10:00–10:45","Ablutions, chaussures et regroupement."],
      ["10:45–11:45","Départ anticipé pour le Haram. Attente et placement selon les agents et l’affluence."],
      ["11:45–13:15","Récitation, khutba et Jumu’ah pour ceux qui y assistent. Suivre l’heure et le circuit locaux."],
      ["13:15–14:15","Sortie sans précipitation et déjeuner."],
      ["14:15–15:20","Sieste."],
      ["15:22–15:50","Asr."],
      ["15:50–17:10","Abraj Al Bait. Repérer les boutiques utiles et comparer les prix des cadeaux."],
      ["17:10–17:40","Retour et marge pour les ascenseurs."],
      ["17:40–18:10","Maghrib."],
      ["18:10–19:05","Goûter familial et tri des photos de la première Omra."],
      ["19:10–19:40","Isha."],
      ["19:45–20:45","Dîner à votre charge. Choisir un restaurant près du Fairmont ou prendre à emporter."],
      ["20:45–21:15","Jeu de table ou album photo en famille."]
    ],
    [
      ["05:28–06:08","Fajr et courte lecture au Haram ou près de l’hôtel."],
      ["07:10–08:00","Petit-déjeuner."],
      ["08:10–08:45","Van jusqu’au quartier Hira."],
      ["08:45–11:20","Exposition de la Révélation, puis musée du Coran ou parcours court selon billet et disponibilité. Prévoir une pause assise."],
      ["11:20–11:45","Café et photos au pied du mont."],
      ["11:45–12:15","Trajet vers le Fairmont ou rejoindre la salle de prière du site selon le trafic."],
      ["12:18–12:45","Dhuhr sur place ou près de l’hôtel."],
      ["12:45–13:35","Déjeuner simple."],
      ["13:35–15:20","Sieste."],
      ["15:22–15:50","Asr."],
      ["15:50–17:35","Jeu d’observation dans les galeries de la tour, glace et activité calme assise."],
      ["17:42–18:10","Maghrib."],
      ["18:10–18:35","Atelier photo calme au Fairmont pour reprendre le temps du matin si l’exposition a duré plus longtemps."],
      ["18:35–19:12","Temps libre et pause."],
      ["19:12–19:40","Isha."],
      ["19:50–20:50","Dîner à votre charge. Choisir un restaurant à proximité ou prendre à emporter."],
      ["20:50–21:20","Jeu de table ou album photo, pour les volontaires."]
    ],
    [
      ["05:28–06:10","Fajr et recueillement au Haram pour les volontaires."],
      ["07:15–08:10","Petit-déjeuner."],
      ["08:35–09:00","Ascenseurs, entrée du musée et contrôle des sept billets."],
      ["09:00–11:15","Musée de l’Horloge au premier créneau proposé, puis architecture du complexe et terrasse si le billet la couvre."],
      ["11:15–11:55","Défi photo et boisson. Chacun explique un élément qu’il a retenu."],
      ["12:15–12:50","Dhuhr au Haram ou à proximité."],
      ["12:50–13:35","Déjeuner."],
      ["13:35–15:20","Sieste."],
      ["15:22–15:52","Asr."],
      ["15:52–17:15","Passage shopping ciblé dans Abraj Al Bait. Un proche compare deux boutiques pendant que les grands-parents se reposent."],
      ["17:40–18:10","Maghrib."],
      ["18:10–19:10","Jeux calmes, petite dégustation et partage du carnet de l’enfant du groupe."],
      ["19:12–19:42","Isha."],
      ["19:50–20:50","Dîner à votre charge. Choisir un restaurant à proximité ou prendre à emporter."],
      ["20:50–21:20","Jeu de cartes ou sélection de photos pour la famille."]
    ],
    [
      ["05:30–06:05","Fajr."],
      ["07:10–08:00","Petit-déjeuner."],
      ["08:10–08:40","Van vers Arafat."],
      ["08:40–10:57","Circuit Arafat, Muzdalifah, Mina et récit du Hajj. Cette enveloppe comprend la visite commentée entre les sites. Pas d’ascension."],
      ["10:57–11:15","Retour et pause assise."],
      ["11:15–12:10","Défi « tracer le parcours du Hajj », carnet et petits jeux à l’hôtel."],
      ["12:15–12:50","Dhuhr près de l’hôtel."],
      ["12:50–13:35","Déjeuner."],
      ["13:35–15:20","Repos."],
      ["15:23–15:48","Asr avant le départ."],
      ["15:48–16:15","Van vers Makkah Mall."],
      ["16:15–17:35","Billy Beez pour l’enfant du groupe si l’accès lui convient. Café pour les grands-parents, jeux ou pause pour les autres."],
      ["17:40–18:05","Maghrib dans la salle de prière disponible au centre."],
      ["18:05–19:10","Shopping au centre. Limiter les achats encombrants avant le vol."],
      ["19:12–19:42","Isha au centre ou près de l’hôtel selon le retour."],
      ["19:42–20:15","Retour au Fairmont."],
      ["20:15–21:10","Dîner à votre charge. Choisir un restaurant à proximité ou prendre à emporter."]
    ],
    [
      ["05:28–06:28","Fajr, douas et lecture au Haram."],
      ["07:15–08:10","Petit-déjeuner."],
      ["08:15–08:35","Repérer les étals de souvenirs en bas du complexe ou préparer la liste par type d’artisanat."],
      ["08:35–10:05","Matinée conviviale dans les galeries. Chacun prend deux photos ou propose un jeu assis."],
      ["10:05–11:30","Achats ciblés, souvenirs et préparation des emballages."],
      ["11:30–12:10","Retour à l’hôtel et repos."],
      ["12:15–12:50","Dhuhr."],
      ["12:50–13:35","Déjeuner."],
      ["13:35–15:20","Sieste."],
      ["15:24–15:51","Asr."],
      ["15:51–17:20","Goûter, cartes et carnet collectif à l’hôtel. L’enfant du groupe fait choisir une photo à chacun."],
      ["17:20–17:43","Marge d’accès à la mosquée."],
      ["17:43–18:18","Maghrib et dernières douas du séjour à faire ensemble si possible."],
      ["18:18–18:58","Derniers achats dans la galerie de l’hôtel au besoin, ou choix des cadeaux et vérification des prix."],
      ["18:58–19:12","Pause et préparation du sac pour Djeddah."],
      ["19:13–19:43","Isha."],
      ["19:50–20:50","Dîner à votre charge. Choisir un restaurant près du Fairmont ou prendre à emporter."],
      ["20:50–21:16","Jeu du carnet avant le coucher."]
    ],
    [
      ["05:30–06:00","Fajr à La Mecque."],
      ["06:20–07:05","Petit-déjeuner au Fairmont."],
      ["07:10–09:10","Van vers le quartier historique de Djeddah."],
      ["09:10–12:00","Al-Balad. Commencer par les rues et façades, puis voir le souk et une maison-musée selon ouverture. Boucle courte et pause assise."],
      ["12:00–12:20","Pause assise, eau et accès au lieu de prière."],
      ["12:23–12:50","Dhuhr à Djeddah."],
      ["12:50–13:40","Déjeuner près d’Al-Balad."],
      ["13:40–14:20","Van vers l’aquarium. Vérifier les billets et les délais."],
      ["14:20–15:25","Aquarium Fakieh, parcours des bassins. Le spectacle éventuel est une option séparée."],
      ["15:28–15:55","Asr dans un lieu accessible à proximité."],
      ["15:55–16:15","Court trajet jusqu’au point choisi sur la Corniche."],
      ["16:15–17:45","Front de mer, glace, photos et coucher de soleil. Le groupe reste près du point de reprise du van."],
      ["17:48–18:10","Maghrib à Djeddah."],
      ["18:10–20:20","Retour au Fairmont. Prévoir Isha à un arrêt ou après l’arrivée selon la route et les consignes de prière."],
      ["20:20–21:15","Dîner à votre charge. Selon le trafic, manger à Djeddah avant de repartir ou prendre à emporter près du Fairmont au retour."],
      ["21:15–21:45","Fermer les valises, régler les extras et vérifier l’heure et le point de prise en charge du transfert confirmé du 7 janvier."]
    ],
    [
      ["05:30–06:10","Fajr près du Fairmont. Dernier passage au Haram seulement si vous pouvez revenir à l’heure."],
      ["06:15–07:00","Petit-déjeuner."],
      ["07:00–07:40","Chambres, check-out, documents et dernier comptage des valises."],
      ["07:40–08:00","Montée dans le van et vérification des sept passagers."],
      ["08:00–11:15","Route vers le terminal 1 de Djeddah. Marge pour accès à la zone hôtelière et trafic."],
      ["11:15–12:20","Bagages, enregistrement et contrôles. Assistance selon la demande faite à RAM."],
      ["12:25–12:50","Dhuhr au terminal selon le lieu et l’heure disponibles."],
      ["12:50–13:50","Déjeuner léger, toilettes, eau, puis porte de départ."],
      ["13:50–15:00","Rester à la porte et suivre l’annonce d’embarquement."],
      ["15:00–19:10","Vol AT253. Départ en heure saoudienne, arrivée en heure marocaine. Prévoir les prières restantes aux heures applicables au trajet."],
      ["19:10–20:30","Formalités, récupération des bagages et sortie à Casablanca T2."]
    ]
  ]
};

function renderFamilyProgram(host) {
  const make=(tag,label)=>{
    const node=document.createElement(tag);
    if (Array.isArray(label)) {
      [node.dataset.fr,node.dataset.ar]=label;
      node.textContent=label[0];
    } else if (label) node.textContent=label;
    return node;
  };
  const time=(value)=>{
    const item=make('bdi',value);
    item.dir='ltr';
    return item;
  };
  const link=(label,href)=>{
    const a=make('a',label);
    a.href=href;
    if (href.startsWith('https://')) {
      a.target='_blank';
      a.rel='noopener noreferrer';
    }
    return a;
  };
  const formatDate=new Intl.DateTimeFormat('fr-FR',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'});
  const formatArabicDate=new Intl.DateTimeFormat('ar-SA',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC',calendar:'gregory',numberingSystem:'latn'});
  const cards=familyProgram.days.map(([date,title,arabic,visits,meals],index)=>{
    const day=make('details');
    day.className='family-program-day';
    day.dataset.date=date;
    const when=new Date(date+'T12:00:00Z');
    const summary=make('summary');
    summary.append(make('strong',[formatDate.format(when)+' · '+title,formatArabicDate.format(when)+' · '+arabic]));
    day.append(summary);
    if (visits.length) {
      const list=make('ul');
      list.className='family-visit-list';
      for (const [hour,place,placeAr,note,noteAr,href] of visits) {
        const item=make('li');
        item.append(time(hour),' · ',href?link([place,placeAr],href):make('strong',[place,placeAr]),make('p',[note,noteAr]));
        list.append(item);
      }
      day.append(list);
    }
    if (meals.length) {
      const box=make('div');
      box.className='family-meals';
      meals.forEach((choices,mealIndex)=>{
        const list=make('ul');
        for (const id of choices) {
          const [name,price,href]=familyProgram.restaurants[id];
          const item=make('li');
          const a=link(name,href);
          a.dir='ltr';
          item.append(a,' · ',time(price+' SAR'));
          list.append(item);
        }
        const label=mealIndex===0?['Déjeuner','الغداء']:['Dîner','العشاء'];
        box.append(make('h4',label),list);
      });
      day.append(box);
    }
    const detail=make('details');
    detail.append(make('summary',['Horaires détaillés · français','الجدول المفصّل · بالفرنسية']));
    const timeline=make('ol');
    timeline.lang='fr';
    timeline.dir='ltr';
    timeline.className='family-timeline';
    for (const [hour,description] of familyProgram.timelines[index]) {
      const item=make('li');
      item.append(time(hour),' ',description);
      timeline.append(item);
    }
    detail.append(timeline);
    day.append(detail);
    return day;
  });
  const localDate=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Riyadh'}).format(new Date());
  const current=cards.find(card=>card.dataset.date===localDate);
  if (current) current.open=true;
  host.replaceChildren(...cards);
}

// Notes relevées sur les fiches publiques le 29 novembre 2026.
const reviewPlatforms = {
  "g": "Google Maps",
  "t": "Tripadvisor",
  "a": "Airial",
  "d": "Via Mindtrip"
};
const reviewsByPlace = {
  "millenniumTaiba": {
    ratings: [
      ["g",4.6,"https://www.google.com/travel/hotels/entity/CgoIpuH69Zy7uvkiEAE",6416],
      ["t",3.9,"https://www.tripadvisor.com/Hotel_Review-g298551-d1804805-Reviews-Millennium_Taiba_Hotel-Medina_Al_Madinah_Province.html",533]
    ],
    checked: ["3 décembre 2026","3 ديسمبر 2026"],
    summary: ["Les avis apprécient surtout la proximité de la mosquée du Prophète. Le temps de marche dépend de la porte utilisée.","تُشيد التقييمات خصوصًا بقرب الفندق من المسجد النبوي. وتختلف مدة المشي حسب الباب المستخدم."]
  },
  "airport": {
    ratings: [
      ["g",4.5,"https://www.top-rated.online/cities/Medina/place/p/15057905/Prince%2BMohammad%2BBin%2BAbdulaziz%2BInternational%2BAirport",-18500]
    ],
    summary: ["Propreté du terminal et signalétique appréciées. L’attente varie selon l’heure d’arrivée.","يشيد المسافرون بنظافة المطار ووضوح اللافتات. وتختلف مدة الانتظار حسب وقت الوصول."]
  },
  "nabawi": {
    ratings: [
      ["g",4.9,"https://www.google.com/maps/search/Masjid%2BNabawi",410908],
      ["t",5,"https://www.tripadvisor.com/Attraction_Review-g298551-d319516-Reviews-Al_Masjid_an_Nabawi-Medina_Al_Madinah_Province.html",2406]
    ],
    scope: ["Mosquée du Prophète","المسجد النبوي"],
    summary: ["Recueillement, cours ombragées et organisation des prières. L’affluence revient aussi dans les commentaires.","الخشوع والساحات المظللة وتنظيم الصلاة. ويتكرر أيضا ذكر الازدحام."]
  },
  "sira": {
    ratings: [
      ["g",4.6,"https://wanderlog.com/place/details/3811198/the-international-fair-and-museum-of-the-prophets-biography-and-islamic-civilization",6068],
      ["t",3.1,"https://www.tripadvisor.com/Attraction_Review-g298551-d24143020-Reviews-The_International_Fair_And_Museum_Of_The_Prophet_s_Biography_And_Islamic_Civiliz.html",29]
    ],
    summary: ["Les supports interactifs et le contenu sur la Sîra plaisent. Les retours sont partagés sur l’attente, la langue de la visite et le rapport entre le prix et la durée.","تحظى الوسائط التفاعلية ومحتوى السيرة بالإعجاب. وتتباين الآراء حول الانتظار ولغة الجولة وملاءمة السعر لمدة الزيارة."]
  },
  "quba": {
    ratings: [
      ["g",4.9,"https://wanderlog.com/place/details/23308/mesquita-de-quba",198411],
      ["t",4.8,"https://www.tripadvisor.com/Attraction_Review-g298551-d2649200-Reviews-Masjid_Quba-Medina_Al_Madinah_Province.html",972]
    ],
    summary: ["Les visiteurs évoquent le calme de la prière, la propreté et l’histoire de la mosquée.","يذكر الزوار هدوء الصلاة ونظافة المسجد وتاريخه."]
  },
  "jumua": {
    ratings: [
      ["g",4.8,"https://wanderlog.com/place/details/3768113/masjid-al-jumuah",2242]
    ],
    summary: ["Les visiteurs parlent de la première prière du vendredi et du calme de cette petite mosquée.","يتحدث الزوار عن أول صلاة جمعة وهدوء هذا المسجد الصغير."]
  },
  "ghamama": {
    ratings: [
      ["g",4.9,"https://wanderlog.com/place/details/315755/mosque-of-al-ghamama",7205],
      ["t",4.9,"https://www.tripadvisor.com/Attraction_Review-g298551-d11721733-Reviews-Masjid_Al_Ghamamah-Medina_Al_Madinah_Province.html",56]
    ],
    summary: ["Les dômes, la pierre ancienne et la proximité de la mosquée du Prophète reviennent dans les témoignages.","يتكرر ذكر القباب والحجارة القديمة والقرب من المسجد النبوي."]
  },
  "ijabah": {
    ratings: [
      ["a",4.7,"https://airial.travel/attractions/saudi-arabia/madinah/masjid-al-ijabah-medina-Wk0RNJVN",588]
    ],
    summary: ["Les avis évoquent le récit des invocations et une visite brève. L’accès intérieur varie selon les témoignages.","تتناول الآراء قصة الدعوات وقصر الزيارة. وتختلف الشهادات حول إمكانية الدخول."]
  },
  "qiblatayn": {
    ratings: [
      ["g",4.9,"https://wanderlog.com/place/details/315753/masjid-al-qiblatayn",21929],
      ["t",4.8,"https://www.tripadvisor.com/Attraction_Review-g298551-d2649199-Reviews-Masjid_Al_Qiblatayn-Medina_Al_Madinah_Province.html",483]
    ],
    summary: ["Les visiteurs évoquent l’histoire du changement de qibla et l’architecture de la mosquée.","يذكر الزوار قصة تحويل القبلة وعمارة المسجد."]
  },
  "trench": {
    ratings: [
      ["g",4.8,"https://www.top-rated.online/cities/Medina/place/p/1566555/The%2BSeven%2BMosques",-13200],
      ["t",4.5,"https://www.tripadvisor.com/Attraction_Review-g298551-d7148007-Reviews-The_Seven_Mosques-Medina_Al_Madinah_Province.html",93]
    ],
    summary: ["Les témoignages évoquent le récit du Fossé, les petites mosquées et la montée vers certains bâtiments.","تتناول الشهادات قصة الخندق والمساجد الصغيرة والصعود إلى بعضها."]
  },
  "baniHaram": {
    ratings: [
      ["g",4.7,"https://www.top-rated.online/cities/Medina/place/p/9278438/Masjid%2BBani%2BHaram",326]
    ],
    summary: ["Les avis retiennent surtout la portée historique du lieu et son atmosphère paisible.","تركز الآراء على الأهمية التاريخية للمكان وأجوائه الهادئة."]
  },
  "uhud": {
    ratings: [
      ["g",4.8,"https://wanderlog.com/fr/place/details/23312/mont-uhud",6833],
      ["t",4.7,"https://www.tripadvisor.com/Attraction_Review-g298551-d319509-Reviews-Mount_Uhud-Medina_Al_Madinah_Province.html",578]
    ],
    scope: ["Mont Uhud et ses abords","جبل أحد ومحيطه"],
    summary: ["Les visiteurs parlent de la colline des archers, du cimetière des martyrs et des explications des guides sur la bataille.","يتحدث الزوار عن جبل الرماة ومقبرة الشهداء وشرح المرشدين لأحداث المعركة."]
  },
  "miqat": {
    ratings: [
      ["g",4.8,"https://www.top-rated.online/cities/Medina/place/p/1566566/Dhul%2BHulaifah%2BMiqat%2BMosque",-67900]
    ],
    summary: ["Les pèlerins évoquent les ablutions, les sanitaires et la facilité de se préparer à l’ihram en groupe.","يذكر المعتمرون مرافق الوضوء ودورات المياه وسهولة الاستعداد للإحرام ضمن المجموعات."]
  },
  "badrMosque": {
    ratings: [
      ["g",4.9,"https://wanderlog.com/place/details/315761/masjid-al-areesh",7737],
      ["t",4.7,"https://www.tripadvisor.com/Attraction_Review-g298551-d319512-Reviews-Mosque_of_Badr-Medina_Al_Madinah_Province.html",43]
    ],
    summary: ["Les avis évoquent la bataille de Badr, la petite mosquée et l’intérêt des explications historiques sur place.","تتناول الآراء غزوة بدر والمسجد الصغير وفائدة الشرح التاريخي في الموقع."]
  },
  "badrMartyrs": {
    scope: ["Retours sur le secteur de Badr","انطباعات عن منطقة بدر"],
    summarySource: "https://www.tripadvisor.com/Attraction_Review-g298551-d319512-Reviews-Mosque_of_Badr-Medina_Al_Madinah_Province.html",
    summary: ["Des témoignages sur la visite de Badr évoquent un arrêt devant l’enceinte du cimetière des martyrs.","تذكر شهادات زيارة بدر التوقف أمام سور مقبرة الشهداء."]
  },
  "fairmont": {
    ratings: [
      ["g",4.7,"https://www.google.com/travel/hotels/mekara-hotels/entity/ChoI6uDF37LjuYSDARoNL2cvMTFiYzdwd3FrZhAB",123018],
      ["t",4.3,"https://www.tripadvisor.com/Hotel_Review-g293993-d1933375-Reviews-Makkah_Clock_Royal_Tower_A_Fairmont_Hotel-Mecca_Makkah_Province.html",5806]
    ],
    summary: ["La proximité du Haram, la vue de certaines chambres et le buffet sont appréciés. L’attente aux ascenseurs et à l’accueil revient aussi.","يشيد الزوار بالقرب من الحرم والإطلالة من بعض الغرف والبوفيه. ويتكرر أيضا ذكر الانتظار عند المصاعد والاستقبال."]
  },
  "haram": {
    ratings: [
      ["g",4.9,"https://www.google.com/maps/search/Masjid%20al-Haram%2C%20Makkah",522350],
      ["t",4.9,"https://www.tripadvisor.com/Attraction_Review-g293993-d6881993-Reviews-Masjidil_Haram_Mekkah-Mecca_Makkah_Province.html",1373]
    ],
    summary: ["Émotion devant la Kaaba, propreté et organisation des accès. Les avis mentionnent aussi l’affluence aux heures de prière.","التأثر برؤية الكعبة والنظافة وتنظيم المداخل. وتذكر الآراء أيضا الازدحام في أوقات الصلاة."]
  },
  "kingGate": {
    status: ["Note propre à la porte à confirmer.","لم يتأكد تقييم خاص بهذا الباب."]
  },
  "safa": {
    ratings: [
      ["g",5,"https://www.top-rated.online/cities/Makkah%2BAl%2BMukarramah/place/p/1427435/Safaa%2Band%2BMarwah%2B%28Saee%29",114],
      ["t",4.9,"https://www.tripadvisor.com/Attraction_Review-g293993-d4559047-Reviews-Safa_to_Marwa-Mecca_Makkah_Province.html",992]
    ],
    scope: ["Parcours commun Safa–Marwa","مسار السعي بين الصفا والمروة"],
    summary: ["Les pèlerins décrivent la longueur du sa’i, l’espace climatisé et les aménagements pour les déplacements assistés.","يصف المعتمرون طول مسار السعي وتكييفه وتسهيلات التنقل لمن يحتاج إلى المساعدة."]
  },
  "hira": {
    ratings: [
      ["g",4.7,"https://wanderlog.com/place/details/9238142/hira-cultural-district",10785],
      ["t",4.7,"https://wanderlog.com/place/details/9238142/hira-cultural-district",20]
    ],
    scope: ["Quartier culturel","الحي الثقافي"],
    summary: ["Les visiteurs commentent la mise en scène de la Révélation, les projections, les commerces et l’attente à l’exposition.","يعلق الزوار على عرض قصة الوحي والعروض المصورة والمتاجر والانتظار لدخول المعرض."]
  },
  "hiraCave": {
    ratings: [
      ["g",4.8,"https://wanderlog.com/place/details/11032207/hira-cave",7481]
    ],
    summary: ["Le panorama et le sens spirituel du lieu reviennent souvent, ainsi que l’effort de la montée et l’étroitesse des derniers passages.","يتكرر ذكر الإطلالة والأهمية الروحية للمكان ومشقة الصعود وضيق الممرات الأخيرة."]
  },
  "quranMuseum": {
    ratings: [
      ["g",4.9,"https://wanderlog.com/place/details/1790464",5603]
    ],
    summary: ["Les avis apprécient les manuscrits, l’évolution de l’écriture et les supports interactifs.","تشيد الآراء بالمخطوطات وعرض تطور الكتابة والوسائط التفاعلية."]
  },
  "thawr": {
    ratings: [
      ["g",4.8,"https://wanderlog.com/place/details/2039570/thowr-mountain",5425]
    ],
    summary: ["Les avis évoquent le récit de l’Hégire, la vue et une montée longue sur un terrain rocheux.","تتناول الآراء قصة الهجرة والإطلالة وطول الصعود على أرض صخرية."]
  },
  "thawrCave": {
    ratings: [
      ["g",4.8,"https://wanderlog.com/place/details/1790462/ghaar-e-thawr",7067]
    ],
    summary: ["Les visiteurs évoquent le refuge de l’Hégire, la difficulté du sentier et l’accès étroit à la grotte.","يذكر الزوار ملجأ الهجرة وصعوبة المسار وضيق مدخل الغار."]
  },
  "mina": {
    status: ["Les avis se consultent par camp ou par site dans Google Maps.","يمكن الاطلاع على الآراء لكل مخيم أو موقع عبر خرائط Google."]
  },
  "bayah": {
    ratings: [
      ["g",4.8,"https://wanderlog.com/place/details/3764113/albaya-mosque",1515]
    ],
    summary: ["Les visiteurs parlent de l’édifice en pierre, des pactes d’Aqaba et d’un arrêt généralement court.","يتحدث الزوار عن المبنى الحجري وبيعتي العقبة وقصر مدة الزيارة عادة."]
  },
  "arafat": {
    ratings: [
      ["g",4.9,"https://wanderlog.com/place/details/5032448/jabal-al-rahmah",3412],
      ["t",4.6,"https://ar.tripadvisor.com/Attraction_Review-g293993-d4701157-Reviews-Jabal_e_Rehmat-Mecca_Makkah_Province.html",55]
    ],
    scope: ["Jabal al-Rahma","جبل الرحمة"],
    summary: ["Le rôle du mont pendant le hadj et la vue sur la plaine reviennent dans les avis, ainsi que la chaleur et l’affluence.","يتكرر ذكر مكانة الجبل في الحج وإطلالته على السهل، إضافة إلى الحر والازدحام."]
  },
  "muzdalifah": {
    ratings: [
      ["g",4.8,"https://wanderlog.com/place/details/4562840/al-mashar-al-haram-mosque",1659]
    ],
    scope: ["Mosquée Al-Mash’ar al-Haram","مسجد المشعر الحرام"],
    summary: ["Les avis évoquent le rôle du lieu pendant le hadj et les grands espaces autour de la mosquée.","تتناول الآراء أهمية المكان في الحج والمساحات الواسعة حول المسجد."]
  },
  "hudaybiyyah": {
    ratings: [
      ["a",4.6,"https://airial.travel/attractions/saudi-arabia/makkah/masjid-al-hudaibiyah-shumaisi-0bzUleYF",-4053]
    ],
    scope: ["Mosquée Al-Hudaybiyyah","مسجد الحديبية"],
    summary: ["Les retours évoquent le traité d’Al-Hudaybiyyah, la mosquée et les vestiges proches.","تتناول الآراء صلح الحديبية والمسجد والآثار القريبة."]
  },
  "babMakkah": {
    ratings: [
      ["t",4.2,"https://www.tripadvisor.com/Attraction_Review-g295419-d20403687-Reviews-Bab_Makkah-Jeddah_Makkah_Province.html",6]
    ],
    summary: ["Les quelques témoignages décrivent la porte historique et le passage vers les marchés d’Al-Balad.","تصف الشهادات القليلة الباب التاريخي والممر إلى أسواق البلد."]
  },
  "shafii": {
    ratings: [
      ["g",4.8,"https://wanderlog.com/place/details/4669896",539]
    ],
    summary: ["Les visiteurs évoquent l’architecture traditionnelle, la cour et le calme au milieu des souks.","يذكر الزوار العمارة التقليدية والساحة والهدوء وسط الأسواق."]
  },
  "nassif": {
    ratings: [
      ["g",4.4,"https://wanderlog.com/place/details/17964/nassif-house-museum",6174],
      ["t",4.3,"https://www.tripadvisor.com/Attraction_Review-g295419-d319500-Reviews-Nassif_House_Museum-Jeddah_Makkah_Province.html",187]
    ],
    scope: ["Maison Nassif","بيت نصيف"],
    summary: ["Les avis remarquent les détails de la façade et le caractère du quartier. Plusieurs visiteurs mentionnent avoir vu la maison de l’extérieur.","تلفت تفاصيل الواجهة وطابع الحي نظر الزوار. ويذكر عدد منهم مشاهدة المنزل من الخارج."]
  },
  "teamlab": {
    ratings: [
      ["g",4.7,"https://wanderlog.com/place/details/11115602/teamlab-borderless-jeddah",5315],
      ["t",5,"https://www.tripadvisor.com/Attraction_Review-g295419-d33007657-Reviews-TeamLab_Borderless_Jeddah-Jeddah_Makkah_Province.html",9]
    ],
    scope: ["Avis de visites antérieures","آراء من زيارات سابقة"],
    summary: ["Les avis de visite mettent en avant les installations lumineuses, les salles interactives et l’expérience en famille.","تشيد آراء الزوار بالتركيبات الضوئية والقاعات التفاعلية والتجربة العائلية."]
  },
  "tayebat": {
    ratings: [
      ["t",4.5,"https://www.tripadvisor.com/Attraction_Review-g295419-d4090222-Reviews-Al_Tayebat_International_City-Jeddah_Makkah_Province.html",82]
    ],
    summary: ["Les témoignages évoquent l’architecture, la variété des collections et l’intérêt d’un guide pour les comprendre.","تتناول الشهادات العمارة وتنوع المجموعات وفائدة وجود مرشد لفهمها."]
  },
  "islamicArts": {
    ratings: [
      ["g",4.7,"https://dotryvisit.com/jeddah/p/place-le30",644]
    ],
    summary: ["La diversité des objets, la calligraphie et la présentation des collections ressortent des avis.","يبرز في الآراء تنوع القطع وفن الخط وطريقة عرض المجموعات."]
  },
  "corniche": {
    ratings: [
      ["g",4.7,"https://wanderlog.com/place/details/7964139/jeddah-waterfront-park",5455],
      ["t",4.7,"https://www.tripadvisor.com/Attraction_Review-g295419-d13535062-Reviews-Jeddah_Waterfront_Park-Jeddah_Makkah_Province.html",24]
    ],
    scope: ["Jeddah Waterfront Park","حديقة الواجهة البحرية بجدة"],
    summary: ["Les familles apprécient la promenade, les espaces ouverts et la vue sur la mer. Les sorties au coucher du soleil reviennent souvent.","تحب العائلات الممشى والمساحات المفتوحة وإطلالة البحر. ويتكرر ذكر النزهات وقت الغروب."]
  },
  "rahma": {
    ratings: [
      ["g",4.8,"https://wanderlog.com/place/details/3895240/al-rahma-mosque",454],
      ["t",4.2,"https://www.tripadvisor.com/Attraction_Review-g295419-d319513-Reviews-Al_Rahma_Mosque-Jeddah_Makkah_Province.html",446]
    ],
    summary: ["Les visiteurs soulignent l’architecture au bord de l’eau, le coucher du soleil et l’ambiance autour des prières.","يشيد الزوار بالعمارة المطلة على الماء والغروب والأجواء وقت الصلاة."]
  },
  "aquarium": {
    ratings: [
      ["g",4.2,"https://dotryvisit.com/jeddah/p/fakieh-aquarium-owoh",37905],
      ["t",4,"https://www.tripadvisor.com/Attraction_Review-g295419-d4020986-Reviews-Fakieh_Aquarium-Jeddah_Makkah_Province.html",548]
    ],
    summary: ["Les familles parlent des bassins, du tunnel et du spectacle. Les avis sont partagés sur le tarif des billets et des activités.","تذكر العائلات الأحواض والنفق والعرض. وتتباين الآراء حول أسعار التذاكر والأنشطة."]
  },
  "baylasun": {
    status: ["Note propre à la promenade de la marina à confirmer.","لم يتأكد تقييم خاص بممشى المرسى."],
    related: ["t",4.2,"https://ar.tripadvisor.com/Hotel_Review-g14951460-d5818966-Reviews-Bay_La_Sun_Hotel_Marina-King_Abdullah_Economic_City_Makkah_Province.html",333],
    relatedScope: ["Fiche de l’hôtel et de la marina Bay La Sun","صفحة فندق ومرسى باي لا صن"]
  },
  "rabigh": {
    ratings: [
      ["d",4.1,"https://mindtrip.ai/attraction/rabigh-makkah/kwrnysh-rbgh/at-JJ4FInsR",-1400]
    ],
    summary: ["Les retours évoquent la promenade au bord de la mer et la détente en famille.","تذكر الآراء المشي على شاطئ البحر والاسترخاء مع العائلة."]
  },
  "yanbu": {
    ratings: [
      ["t",4.3,"https://www.tripadvisor.com/Attraction_Review-g298554-d26025535-Reviews-Yanbu_Historic_Area-Yanbu_Al_Madinah_Province.html",7]
    ],
    summary: ["Les quelques avis évoquent les ruelles historiques, la promenade et une animation plus marquée le soir.","تذكر الآراء القليلة الأزقة التاريخية والتنزه وحيوية المكان في المساء."]
  },
  "med-dates": {
    ratings: [
      ["g",4.3,"https://wanderlog.com/place/details/10250202/madina-dates-market",965]
    ],
    summary: ["Les avis parlent du choix de dattes, notamment les ajwa, des dégustations et de l’intérêt de comparer les prix entre vendeurs.","تتناول الآراء تنوع التمور، ولا سيما العجوة، والتذوق وفائدة مقارنة الأسعار بين الباعة."]
  },
  "med-quba": {
    status: ["Note propre à Maqsad Quba à confirmer.","لم يتأكد تقييم خاص بمقصد قباء."]
  },
  "med-romansiah": {
    ratings: [
      ["g",4.2,"https://wanderlog.com/place/details/2813319/al-romansiah",23922],
      ["t",3.9,"https://www.tripadvisor.com/Restaurant_Review-g298551-d19205110-Reviews-Al_Romansiah-Medina_Al_Madinah_Province.html",10]
    ],
    summary: ["Les visiteurs commentent surtout le riz, l’agneau et la taille des portions. L’attente et le service font l’objet d’avis partagés.","يعلق الزوار خاصة على الأرز ولحم الضأن وحجم الحصص. وتتباين الآراء حول الانتظار والخدمة."]
  },
  "med-taiba": {
    ratings: [
      ["t",3.8,"https://www.tripadvisor.com/Attraction_Review-g298551-d10597144-Reviews-Taiba_Commercial_Center-Medina_Al_Madinah_Province.html",44]
    ],
    summary: ["Les témoignages apprécient la proximité du Haram de Médine, le choix de vêtements et de souvenirs. Les avis divergent sur les prix.","تشيد الشهادات بالقرب من المسجد النبوي وتنوع الملابس والهدايا. وتتباين الآراء حول الأسعار."]
  },
  "med-baik": {
    status: ["Note propre à la succursale du centre Taiba à confirmer.","لم يتأكد تقييم خاص بفرع مركز طيبة."]
  },
  "med-safiyyah": {
    ratings: [
      ["g",4.6,"https://wanderlog.com/place/details/8480215/as-safiyyah-museum--park",6337],
      ["t",3.8,"https://www.tripadvisor.com/Attraction_Review-g298551-d27951853-Reviews-Al_Safiya_Museum_and_Orchard-Medina_Al_Madinah_Province.html",8]
    ],
    summary: ["Les visiteurs évoquent le jardin, le film et les expositions. Les avis commentent aussi la durée de visite et le prix du musée.","يذكر الزوار الحديقة والفيلم والمعارض. وتتناول الآراء أيضا مدة الزيارة وسعر المتحف."]
  },
  "med-noor": {
    ratings: [
      ["g",4.3,"https://wanderlog.com/place/details/315757/%25D8%25A7%25D9%2584%25D9%2586%25D9%2588%25D8%25B1-%25D9%2585%25D9%2588%25D9%2584",29138],
      ["t",4.2,"https://wanderlog.com/place/details/315757/%25D8%25A7%25D9%2584%25D9%2586%25D9%2588%25D8%25B1-%25D9%2585%25D9%2588%25D9%2584",137]
    ],
    summary: ["Le choix des enseignes et des restaurants, les espaces intérieurs et la sortie en famille reviennent dans les avis.","يتكرر ذكر تنوع المتاجر والمطاعم والمساحات الداخلية والنزهات العائلية."]
  },
  "med-rashid": {
    ratings: [
      ["g",4.3,"https://ziyarago.com/en/places/mall/large-shopping-mall/al-rashid-mega-mall-madinah",31137],
      ["t",4.2,"https://www.tripadvisor.com/Attraction_Review-g298551-d4536773-Reviews-Al_Rashid_Mega_Mall-Medina_Al_Madinah_Province.html",111]
    ],
    summary: ["Les avis parlent des boutiques, des repas en famille et des distractions pour enfants. L’affluence est parfois signalée.","تتناول الآراء المتاجر والوجبات العائلية وترفيه الأطفال. ويذكر بعض الزوار الازدحام."]
  },
  "mak-clock": {
    ratings: [
      ["g",4.5,"https://wanderlog.com/place/details/4435597",6357]
    ],
    summary: ["Les avis évoquent la praticité près du Haram, les étages de restauration et les souvenirs. Certains signalent une affluence importante.","تذكر الآراء سهولة الوصول من الحرم وطوابق المطاعم والهدايا. ويشير بعض الزوار إلى الازدحام."]
  },
  "mak-dira": {
    ratings: [
      ["g",4.5,"https://novovibe.com/en/saudi-arabia/mecca/lunch-and-dinner/al-dira",95]
    ],
    summary: ["Les commentaires évoquent la cuisine saoudienne, l’accueil et l’ambiance de la salle Al Dira.","تذكر التعليقات المطبخ السعودي وحسن الاستقبال وأجواء قاعة الديرة."]
  },
  "mak-khalil": {
    ratings: [
      ["g",4.4,"https://www.top-rated.online/cities/Makkah%2BAl%2BMukarramah/place/p/4786652/Souk%2BAl-Khalil%2B1%2B-%2BJabal%2BOmar",885]
    ],
    summary: ["Les visiteurs apprécient la proximité du Haram et la combinaison de boutiques, souvenirs et restauration.","يشيد الزوار بالقرب من الحرم واجتماع المتاجر والهدايا والمطاعم."]
  },
  "mak-azizia": {
    ratings: [
      ["g",4,"https://wanderlog.com/place/details/4401114/azizia-commercial-market",5543]
    ],
    summary: ["Les témoignages mettent en avant les vêtements, les accessoires et les prix abordables. L’affluence revient dans certains avis.","تبرز الشهادات الملابس والإكسسوارات والأسعار المناسبة. ويذكر بعض الزوار الازدحام."]
  },
  "mak-mall": {
    ratings: [
      ["g",4.3,"https://wanderlog.com/place/details/8101806",21113],
      ["t",4.2,"https://www.tripadvisor.com/Attraction_Review-g293993-d3664949-Reviews-Makkah_Mall-Mecca_Makkah_Province.html",133]
    ],
    summary: ["Les avis apprécient la diversité des magasins, les restaurants et les activités pour enfants. Le stationnement varie aux heures chargées.","تشيد الآراء بتنوع المتاجر والمطاعم وأنشطة الأطفال. وتختلف سهولة إيجاد موقف في أوقات الذروة."]
  },
  "mak-diyafa": {
    ratings: [
      ["g",4.1,"https://wanderlog.com/place/details/4435590/souk-al-diyafa",14082]
    ],
    summary: ["Les visiteurs évoquent les boutiques de vêtements, les articles du quotidien et la restauration sur place.","يتحدث الزوار عن متاجر الملابس والمستلزمات اليومية والمطاعم في المركز."]
  },
  "mak-romansiah": {
    ratings: [
      ["g",4.3,"https://www.top-rated.online/cities/Makkah%2BAl%2BMukarramah/place/p/10167863/Al%2BRomansiah%2B-%2B%25D8%25A7%25D9%2584%25D8%25B1%25D9%2588%25D9%2585%25D8%25A7%25D9%2586%25D8%25B3%25D9%258A%25D8%25A9",-14800]
    ],
    summary: ["Les avis évoquent la cuisine saoudienne, le riz avec viande et les portions adaptées au partage. Les expériences de service varient.","تذكر الآراء المطبخ السعودي والأرز مع اللحم والحصص المناسبة للمشاركة. وتتفاوت تجارب الخدمة."]
  },
  "mak-baik-noor": {
    status: ["Note propre à la succursale de Jabal al-Nour à confirmer.","لم يتأكد تقييم خاص بفرع جبل النور."]
  },
  "jed-alawi": {
    ratings: [
      ["t",5,"https://www.tripadvisor.com/Attraction_Review-g295419-d20403694-Reviews-Souq_Al_Alawi-Jeddah_Makkah_Province.html",1]
    ],
    summary: ["Le seul avis relevé décrit une promenade dans le souk historique. Les retours sur les rues voisines figurent dans les avis d’Al-Balad.","يصف التقييم الوحيد الذي أمكن رصده جولة في السوق التاريخي. وترد الآراء حول الشوارع المجاورة في تقييمات حي البلد."]
  },
  "jed-basali": {
    ratings: [
      ["g",4.6,"https://wanderlog.com/place/details/3474749/albasali-seafood-restaurant",10908],
      ["t",4.6,"https://www.tripadvisor.com/Restaurant_Review-g295419-d21503480-Reviews-Al_Basali_Restaurant-Jeddah_Makkah_Province.html",23]
    ],
    summary: ["Le poisson, les crevettes et le cadre simple de ce restaurant historique ressortent des avis. L’attente varie selon la fréquentation.","يبرز في الآراء السمك والروبيان وأجواء المطعم التاريخي البسيطة. ويختلف الانتظار حسب الازدحام."]
  },
  "jed-baik": {
    ratings: [
      ["t",4,"https://www.tripadvisor.co.uk/Restaurant_Review-g295419-d20380436-Reviews-AlBaik-Jeddah_Makkah_Province.html",1]
    ],
    summary: ["Un seul avis Tripadvisor. Cet échantillon est trop petit pour dégager une tendance.","يتوفر تقييم واحد على Tripadvisor. وهذه عينة صغيرة جدا لاستخلاص اتجاه عام."]
  },
  "jed-twina": {
    ratings: [
      ["g",4.2,"https://wanderlog.com/place/details/1171029/twina-seafood-corniche-alhamra",5386]
    ],
    summary: ["Les visiteurs commentent le choix des poissons, la cuisson, la vue sur la corniche et la différence de prix suivant ce qu’ils commandent.","يعلق الزوار على اختيار الأسماك وطريقة الطهي والإطلالة على الكورنيش وتفاوت السعر بحسب الطلب."]
  },
  "jed-shati": {
    ratings: [
      ["g",4.1,"https://wanderlog.com/place/details/7909036/shatie-market",23252]
    ],
    summary: ["Les commentaires citent surtout les vêtements, le textile, les articles pour la maison et les prix. Le marché peut être animé.","تذكر التعليقات خاصة الملابس والأقمشة ولوازم المنزل والأسعار. وقد يكون السوق مزدحما."]
  },
  "jed-redsea": {
    ratings: [
      ["g",4.5,"https://dalilmalls.com/en/mall/red-sea-mall/",74034],
      ["t",4.3,"https://www.tripadvisor.com/Attraction_Review-g295419-d2195533-Reviews-Red_Sea_Mall-Jeddah_Makkah_Province.html",963]
    ],
    summary: ["Les retours parlent du choix des marques, des restaurants et des loisirs pour enfants. L’affluence est parfois signalée.","تتناول الآراء تنوع العلامات التجارية والمطاعم وترفيه الأطفال. ويشير بعضها إلى الازدحام."]
  },
  "jed-arabia": {
    ratings: [
      ["g",4.4,"https://wanderlog.com/place/details/17966",59044],
      ["t",4.2,"https://www.tripadvisor.com/Attraction_Review-g295419-d2195347-Reviews-Mall_of_Arabia-Jeddah_Makkah_Province.html",248]
    ],
    summary: ["Le choix des enseignes, les repas et les loisirs en famille ressortent. Les avis évoquent aussi la taille du centre.","يبرز تنوع المتاجر وتناول الطعام والأنشطة العائلية. وتشير الآراء أيضا إلى كبر المركز."]
  }
};

const sharedReviewPlaces = {
  marwa: 'safa',
  'jed-seafront': 'corniche'
};

function getPlaceReviews(id) {
  return reviewsByPlace[sharedReviewPlaces[id] ?? id];
}

function averageReviewRating(ratings) {
  // Les notes publiées sont sur 5 et ont au plus une décimale.
  const totalInTenths = ratings.reduce((total, [, score]) => total + Math.round(score * 10), 0);
  return Math.round(totalInTenths / ratings.length) / 10;
}

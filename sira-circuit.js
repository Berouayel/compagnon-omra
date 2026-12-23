'use strict';
// Rafik Omra — Sîra, source-backed catalogue and complementary itineraries.
const siraPlaces = [
  {
    "id": "nabawi",
    "title": [
      "Mosquée du Prophète",
      "المسجد النبوي"
    ],
    "coord": [
      24.46736886,
      39.61114828
    ],
    "desc": [
      "La mosquée fondée par le Prophète ﷺ après son arrivée à Médine.",
      "المسجد الذي أسسه النبي ﷺ بعد وصوله إلى المدينة."
    ],
    "source": "med",
    "status": "principal"
  },
  {
    "id": "rawda",
    "title": [
      "Rawda et chambre prophétique",
      "الروضة والحجرة النبوية"
    ],
    "coord": null,
    "desc": [
      "Dans l’enceinte du Nabawi : la Rawda est entre la demeure et le minbar. La chambre abrite les sépultures du Prophète ﷺ, d’Abou Bakr et d’Omar. Permis Rawda selon Nusuk.",
      "داخل المسجد النبوي: الروضة بين الحجرة والمنبر، وفي الحجرة قبور النبي ﷺ وأبي بكر وعمر. تصريح الروضة حسب نسك."
    ],
    "source": "med",
    "status": "interne"
  },
  {
    "id": "baqi",
    "title": [
      "Al-Baqi",
      "البقيع"
    ],
    "coord": [
      24.46716889,
      39.61351813
    ],
    "desc": [
      "Cimetière historique de la famille du Prophète ﷺ et de nombreux compagnons. Respecter les règles d’accès.",
      "مقبرة تاريخية لأهل بيت النبي ﷺ ولعدد من الصحابة. التزموا بضوابط الدخول."
    ],
    "source": "baqi",
    "status": "acces"
  },
  {
    "id": "omar",
    "title": [
      "Mosquée Omar ibn Al-Khattab",
      "مسجد عمر بن الخطاب"
    ],
    "coord": [
      24.4643056,
      39.6066667
    ],
    "desc": [
      "Mosquée historique proche d’Al-Ghamama.",
      "مسجد تاريخي قرب الغمامة."
    ],
    "source": "med",
    "status": "acces"
  },
  {
    "id": "ghamama",
    "title": [
      "Al-Ghamama",
      "مسجد الغمامة"
    ],
    "coord": [
      24.4658333,
      39.6069444
    ],
    "desc": [
      "Lieu associé aux prières de l’Aïd et de demande de pluie.",
      "موضع مرتبط بصلاة العيد والاستسقاء."
    ],
    "source": "med",
    "status": "acces"
  },
  {
    "id": "abubakr",
    "title": [
      "Mosquée Abou Bakr",
      "مسجد أبي بكر الصديق"
    ],
    "coord": [
      24.4661389,
      39.6063611
    ],
    "desc": [
      "Mosquée historique au sud-ouest du Nabawi.",
      "مسجد تاريخي جنوب غرب المسجد النبوي."
    ],
    "source": "med",
    "status": "acces"
  },
  {
    "id": "ali",
    "title": [
      "Mosquée Ali ibn Abi Talib",
      "مسجد علي بن أبي طالب"
    ],
    "coord": [
      24.4669722,
      39.6063333
    ],
    "desc": [
      "Lieu historique de prière selon les récits locaux.",
      "موضع صلاة تاريخي حسب الروايات المحلية."
    ],
    "source": "med",
    "status": "acces"
  },
  {
    "id": "ijabahmed",
    "title": [
      "Al-Ijabah à Médine",
      "مسجد الإجابة بالمدينة"
    ],
    "coord": [
      24.47194444,
      39.61833333
    ],
    "desc": [
      "Mosquée associée aux invocations du Prophète ﷺ.",
      "مسجد مرتبط بدعاء النبي ﷺ."
    ],
    "source": "med",
    "status": "acces"
  },
  {
    "id": "uhud",
    "title": [
      "Uhud et cimetière des martyrs",
      "أحد ومقبرة الشهداء"
    ],
    "coord": [
      24.50346813,
      39.61184378
    ],
    "desc": [
      "Montagne et lieu de mémoire d’Uhud, où repose notamment Hamza. Observer depuis le bas.",
      "جبل وموضع ذكرى أحد، وفيه مقبرة حمزة رضي الله عنه. المشاهدة من الأسفل."
    ],
    "source": "uhud",
    "status": "exterieur"
  },
  {
    "id": "archers",
    "title": [
      "Colline des archers",
      "جبل الرماة"
    ],
    "coord": null,
    "desc": [
      "Repère historique voisin du cimetière d’Uhud ; privilégier la vue depuis le bas.",
      "معلم تاريخي بجوار مقبرة أحد؛ يفضل المشاهدة من الأسفل."
    ],
    "source": "uhud",
    "status": "exterieur"
  },
  {
    "id": "rumah",
    "title": [
      "Puits de Rumah",
      "بئر رومة"
    ],
    "coord": [
      24.4928611,
      39.5772222
    ],
    "desc": [
      "Puits acquis par Othmane ibn Affan et consacré à l’usage de la communauté.",
      "بئر اشتراها عثمان بن عفان رضي الله عنه وجعلها وقفاً للمسلمين."
    ],
    "source": "med",
    "status": "acces"
  },
  {
    "id": "qiblatayn",
    "title": [
      "Al-Qiblatayn",
      "مسجد القبلتين"
    ],
    "coord": [
      24.4841,
      39.5789
    ],
    "desc": [
      "Mosquée associée au changement de direction de la prière vers la Kaaba.",
      "مسجد مرتبط بتحويل القبلة نحو الكعبة."
    ],
    "source": "med",
    "status": "principal"
  },
  {
    "id": "trench",
    "title": [
      "Al-Khandaq et complexe des Sept Mosquées",
      "الخندق والمساجد السبعة"
    ],
    "coord": [
      24.47803792,
      39.59303839
    ],
    "desc": [
      "Lieu de mémoire de la bataille du Fossé ; le complexe comprend Al-Fath, Salman, Abou Bakr, Omar, Ali et Fatima. Petites mosquées : accès à vérifier.",
      "موضع ذكرى غزوة الخندق؛ يضم الفتح وسلمان وأبا بكر وعمر وعلياً وفاطمة. تحققوا من فتح المساجد الصغيرة."
    ],
    "source": "seven",
    "status": "exterieur"
  },
  {
    "id": "suqya",
    "title": [
      "As-Suqya",
      "مسجد السقيا"
    ],
    "coord": [
      24.463253,
      39.597218
    ],
    "desc": [
      "Lieu de prière associé au départ vers Badr.",
      "موضع صلاة مرتبط بالخروج إلى بدر."
    ],
    "source": "med",
    "status": "acces"
  },
  {
    "id": "urwa",
    "title": [
      "Wadi Al-Aqiq et palais d’Urwa",
      "وادي العقيق وقصر عروة"
    ],
    "coord": [
      24.45039,
      39.5816615
    ],
    "desc": [
      "Vallée historique et patrimoine des premières générations musulmanes ; le palais est postérieur à la vie du Prophète ﷺ.",
      "وادٍ تاريخي وتراث الأجيال الإسلامية الأولى؛ القصر من فترة لاحقة لعهد النبي ﷺ."
    ],
    "source": "med",
    "status": "acces"
  },
  {
    "id": "jumua",
    "title": [
      "Al-Jum’a",
      "مسجد الجمعة"
    ],
    "coord": [
      24.4455,
      39.615333
    ],
    "desc": [
      "Lieu associé à la première prière du vendredi du Prophète ﷺ à Médine.",
      "موضع مرتبط بأول جمعة صلاها النبي ﷺ في المدينة."
    ],
    "source": "jumua",
    "status": "acces"
  },
  {
    "id": "ghars",
    "title": [
      "Puits Ghars",
      "بئر غرس"
    ],
    "coord": [
      24.4451667,
      39.6271667
    ],
    "desc": [
      "Puits historique associé à la vie du Prophète ﷺ. Ne pas présumer que son eau est potable.",
      "بئر تاريخية مرتبطة بسيرة النبي ﷺ. لا تفترضوا أن ماءها صالح للشرب."
    ],
    "source": "ghars",
    "status": "acces"
  },
  {
    "id": "quba",
    "title": [
      "Mosquée de Quba",
      "مسجد قباء"
    ],
    "coord": [
      24.4391667,
      39.6172222
    ],
    "desc": [
      "Mosquée fondée lors de l’Hégire ; le Prophète ﷺ aimait y revenir.",
      "مسجد أسس عند الهجرة وكان النبي ﷺ يعود إليه."
    ],
    "source": "med",
    "status": "principal"
  },
  {
    "id": "unaif",
    "title": [
      "Bani Unaif",
      "مسجد بني أنيف"
    ],
    "coord": [
      24.4356944,
      39.6154167
    ],
    "desc": [
      "Mosquée restaurée en pierre associée à des visites et prières du Prophète ﷺ.",
      "مسجد حجري مرمم مرتبط بزيارات النبي ﷺ وصلواته."
    ],
    "source": "med",
    "status": "acces"
  },
  {
    "id": "miqat",
    "title": [
      "Dhul-Hulayfa, Abyar Ali",
      "ميقات ذي الحليفة، أبيار علي"
    ],
    "coord": [
      24.41337446,
      39.5410611
    ],
    "desc": [
      "Pour votre Omra, entrer en ihram avec l’intention au plus tard avant de franchir le miqat.",
      "للعمرة أحرموا بالنية عند الميقات أو قبل تجاوزه."
    ],
    "source": "med",
    "status": "principal"
  },
  {
    "id": "rawha",
    "title": [
      "Puits Ar-Rawha",
      "بئر الروحاء"
    ],
    "coord": [
      24.07458,
      39.1673722
    ],
    "desc": [
      "Ancienne halte des voyageurs et lieu associé aux déplacements du Prophète ﷺ.",
      "محطة قديمة للمسافرين مرتبطة بأسفار النبي ﷺ."
    ],
    "source": "med",
    "status": "acces"
  },
  {
    "id": "safra",
    "title": [
      "Wadi Al-Safra",
      "وادي الصفراء"
    ],
    "coord": [
      24.00768227,
      39.06002182
    ],
    "desc": [
      "Vallée historique du corridor de Badr. Repère approximatif ; demander au chauffeur un arrêt accessible.",
      "وادٍ تاريخي في طريق بدر. الموقع تقريبي؛ نسّقوا محطة آمنة مع السائق."
    ],
    "source": "badrroute",
    "status": "exterieur"
  },
  {
    "id": "arish",
    "title": [
      "Mosquée Al-Arish",
      "مسجد العريش"
    ],
    "coord": [
      23.7751571,
      38.7935772
    ],
    "desc": [
      "Lieu associé à l’histoire de Badr.",
      "موضع مرتبط بتاريخ بدر."
    ],
    "source": "badr",
    "status": "acces"
  },
  {
    "id": "badr",
    "title": [
      "Cimetière et sites historiques de Badr",
      "مقبرة شهداء بدر ومعالمها"
    ],
    "coord": [
      23.77196283,
      38.789715
    ],
    "desc": [
      "Lieu de mémoire de Badr. Les paysages d’Al-Adwa et les autres repères se découvrent avec un guide local, sans traverser de zones fermées.",
      "موضع ذكرى بدر، وتستكشف معالم العدوتين وغيرها مع مرشد محلي دون دخول مناطق مغلقة."
    ],
    "source": "badr",
    "status": "exterieur"
  },
  {
    "id": "abwa",
    "title": [
      "Al-Abwa",
      "الأبواء"
    ],
    "coord": [
      23.1098611,
      39.0496944
    ],
    "desc": [
      "Lieu traditionnellement associé à Amina bint Wahb, mère du Prophète ﷺ. Visite extérieure selon accès.",
      "موضع مرتبط بآمنة بنت وهب والدة النبي ﷺ. زيارة خارجية حسب الإتاحة."
    ],
    "source": "med",
    "status": "exterieur"
  },
  {
    "id": "rabigh",
    "title": [
      "Rabigh",
      "رابغ"
    ],
    "coord": [
      22.796827,
      39.033504
    ],
    "desc": [
      "Pause familiale, repas et repos sur le littoral ; pas un rite.",
      "استراحة عائلية وطعام على الساحل؛ ليست من المناسك."
    ],
    "source": "juhfa",
    "status": "option"
  },
  {
    "id": "juhfa",
    "title": [
      "Al-Juhfah",
      "الجحفة"
    ],
    "coord": [
      22.70415,
      39.147125
    ],
    "desc": [
      "Miqat historique du Maghreb pour ceux qui arrivent par cette direction. Depuis Médine vous êtes déjà en ihram.",
      "ميقات أهل المغرب لمن يأتي من جهته. القادم من المدينة يكون قد أحرم."
    ],
    "source": "juhfa",
    "status": "acces"
  },
  {
    "id": "kaec",
    "title": [
      "Bay La Sun, KAEC",
      "البيلسان، مدينة الملك عبدالله الاقتصادية"
    ],
    "coord": [
      22.40732439,
      39.08362272
    ],
    "desc": [
      "Pause facultative à la marina et au parc Juman. Vérifier l’accès ; à supprimer en cas de fatigue.",
      "استراحة اختيارية في المرسى وحديقة جمان. تحققوا من الدخول وألغوها عند التعب."
    ],
    "source": "kaec",
    "status": "option"
  },
  {
    "id": "khulays",
    "title": [
      "Khulays",
      "خليص"
    ],
    "coord": [
      22.1631944,
      39.3403611
    ],
    "desc": [
      "Station historique des routes des caravanes et de l’Hégire.",
      "محطة تاريخية على طريق القوافل والهجرة."
    ],
    "source": "med",
    "status": "acces"
  },
  {
    "id": "haram",
    "title": [
      "Masjid Al-Haram et Kaaba",
      "المسجد الحرام والكعبة"
    ],
    "coord": [
      21.42332911,
      39.82552263
    ],
    "desc": [
      "Centre de la Omra. La visite ne se substitue pas aux rites.",
      "مركز العمرة؛ الزيارة لا تغني عن المناسك."
    ],
    "source": "makkah",
    "status": "principal"
  },
  {
    "id": "haramsites",
    "title": [
      "Pierre noire, Maqam Ibrahim, Hijr, Zamzam, Safa et Marwa",
      "الحجر الأسود ومقام إبراهيم والحِجر وزمزم والصفا والمروة"
    ],
    "coord": null,
    "desc": [
      "Repères de la mosquée et du Sa’i, à découvrir sans gêner la circulation ni chercher à franchir les restrictions.",
      "معالم المسجد والسعي، تُرى دون إعاقة الحركة أو تجاوز القيود."
    ],
    "source": "makkah",
    "status": "interne"
  },
  {
    "id": "birth",
    "title": [
      "Bibliothèque, site traditionnel de la naissance",
      "مكتبة مكة، موقع المولد المنسوب"
    ],
    "coord": [
      21.42493,
      39.82994
    ],
    "desc": [
      "Bâtiment moderne sur un lieu traditionnellement identifié au quartier de Banu Hashim. Il ne s’agit pas de la maison d’origine conservée. Visite extérieure selon accès.",
      "مبنى حديث في موضع يُنسب تقليدياً إلى المولد في شعب بني هاشم؛ ليس المنزل الأصلي المحفوظ. المعاينة الخارجية حسب الإتاحة."
    ],
    "source": "birth",
    "status": "tradition"
  },
  {
    "id": "hashim",
    "title": [
      "Quartier historique de Banu Hashim",
      "شعب بني هاشم"
    ],
    "coord": null,
    "desc": [
      "Quartier associé à la famille du Prophète ﷺ ; les bâtiments anciens n’ont pas tous été conservés.",
      "حي مرتبط بأسرة النبي ﷺ؛ لم تُحفظ جميع المباني القديمة."
    ],
    "source": "makkah",
    "status": "tradition"
  },
  {
    "id": "jinn",
    "title": [
      "Mosquée Al-Jinn",
      "مسجد الجن"
    ],
    "coord": [
      21.43342002,
      39.82894872
    ],
    "desc": [
      "Mosquée associée à la récitation du Coran devant des djinns.",
      "مسجد مرتبط بتلاوة القرآن على الجن."
    ],
    "source": "jinn",
    "status": "acces"
  },
  {
    "id": "mualla",
    "title": [
      "Al-Mualla",
      "مقبرة المعلاة"
    ],
    "coord": [
      21.436991,
      39.829213
    ],
    "desc": [
      "Cimetière historique où repose notamment Khadija selon les sources historiques. Règles d’accès locales.",
      "مقبرة تاريخية تُنسب إليها مدافن منها خديجة رضي الله عنها. اتبعوا ضوابط الدخول."
    ],
    "source": "mualla",
    "status": "acces"
  },
  {
    "id": "tuwa",
    "title": [
      "Puits Dhi Tuwa",
      "بئر ذي طوى"
    ],
    "coord": [
      21.43161045,
      39.81665436
    ],
    "desc": [
      "Ancienne halte du Prophète ﷺ avant d’entrer dans La Mecque ; accès extérieur selon état du site.",
      "محطة قديمة للنبي ﷺ قبل دخول مكة. المعاينة الخارجية حسب حالة الموقع."
    ],
    "source": "tuwa",
    "status": "exterieur"
  },
  {
    "id": "ijabahmek",
    "title": [
      "Al-Ijabah à La Mecque",
      "مسجد الإجابة بمكة"
    ],
    "coord": [
      21.44212117,
      39.83821905
    ],
    "desc": [
      "Lieu de prière attribué au Prophète ﷺ dans le quartier d’Al-Ma’abidah.",
      "موضع صلاة منسوب للنبي ﷺ في حي المعابدة."
    ],
    "source": "ijabah",
    "status": "acces"
  },
  {
    "id": "hira",
    "title": [
      "Jabal Al-Nour, Ghar Hira et quartier culturel",
      "جبل النور وغار حراء وحي حراء الثقافي"
    ],
    "coord": [
      21.45620316,
      39.86905331
    ],
    "desc": [
      "Première révélation, Al-Alaq 96:1–5. Point GPS au quartier culturel ; musée et exposition en alternative à l’ascension difficile, facultative.",
      "أول الوحي، العلق 96:1–5. الإحداثيات للحي الثقافي؛ المتحف والمعرض بديلان عن الصعود الصعب والاختياري."
    ],
    "source": "hira",
    "status": "grotte"
  },
  {
    "id": "thawr",
    "title": [
      "Jabal Thawr, Ghar Thawr et quartier culturel",
      "جبل ثور وغار ثور والحي الثقافي"
    ],
    "coord": [
      21.38828916,
      39.84980875
    ],
    "desc": [
      "Refuge du Prophète ﷺ et d’Abou Bakr durant trois nuits de l’Hégire, At-Tawba 9:40. GPS au quartier culturel, pas au sommet. Ascension facultative.",
      "ملجأ النبي ﷺ وأبي بكر ثلاث ليالٍ في الهجرة، التوبة 9:40. الإحداثيات للحي الثقافي لا للقمة. الصعود اختياري."
    ],
    "source": "thawr",
    "status": "grotte"
  },
  {
    "id": "bayah",
    "title": [
      "Mosquée Al-Bay’a",
      "مسجد البيعة"
    ],
    "coord": [
      21.42467101,
      39.86747998
    ],
    "desc": [
      "Lieu du pacte d’Al-Aqaba précédant l’Hégire.",
      "موضع بيعة العقبة التي سبقت الهجرة."
    ],
    "source": "bayah",
    "status": "acces"
  },
  {
    "id": "mina",
    "title": [
      "Mina et mosquée Al-Khayf",
      "منى ومسجد الخيف"
    ],
    "coord": [
      21.41462005,
      39.89456871
    ],
    "desc": [
      "Lieu des rites du Hajj et de prières durant le pèlerinage d’adieu. Découverte de l’extérieur.",
      "موضع مناسك الحج وصلوات حجة الوداع. المشاهدة من الخارج."
    ],
    "source": "khayf",
    "status": "exterieur"
  },
  {
    "id": "jamarat",
    "title": [
      "Jamarat",
      "الجمرات"
    ],
    "coord": null,
    "desc": [
      "Site des rites du Hajj. Visite extérieure uniquement en suivant les indications des autorités.",
      "موضع من مناسك الحج؛ مشاهدة خارجية وفق تعليمات السلطات."
    ],
    "source": "makkah",
    "status": "exterieur"
  },
  {
    "id": "muzdalifah",
    "title": [
      "Muzdalifah, Al-Mash’ar Al-Haram",
      "مزدلفة والمشعر الحرام"
    ],
    "coord": [
      21.38622314,
      39.91245799
    ],
    "desc": [
      "Étape du Hajj liée au rappel d’Allah (2:198). Vue extérieure, pas de rite à reproduire pendant la Omra.",
      "محطة من الحج مرتبطة بذكر الله (2:198). مشاهدة خارجية بلا أداء مناسك الحج أثناء العمرة."
    ],
    "source": "muz",
    "status": "exterieur"
  },
  {
    "id": "namira",
    "title": [
      "Arafat, mosquée Namira",
      "عرفات ومسجد نمرة"
    ],
    "coord": [
      21.35337702,
      39.96827111
    ],
    "desc": [
      "Site associé au sermon du pèlerinage d’adieu. Mosquée généralement non ouverte aux visites hors Hajj.",
      "موضع مرتبط بخطبة حجة الوداع. المسجد غير متاح عادة للزيارات خارج الحج."
    ],
    "source": "namira",
    "status": "exterieur"
  },
  {
    "id": "rahma",
    "title": [
      "Jabal Al-Rahma",
      "جبل الرحمة"
    ],
    "coord": [
      21.35303068,
      39.98300764
    ],
    "desc": [
      "Repère de la plaine d’Arafat. Aucune ascension nécessaire.",
      "معلم في سهل عرفات؛ لا حاجة للصعود."
    ],
    "source": "arafat",
    "status": "exterieur"
  },
  {
    "id": "jiranah",
    "title": [
      "Al-Ji’ranah",
      "مسجد الجعرانة"
    ],
    "coord": [
      21.56824008,
      39.95121097
    ],
    "desc": [
      "Lieu depuis lequel le Prophète ﷺ a accompli une Omra au retour des événements de Hunayn et Taïf.",
      "موضع أحرم منه النبي ﷺ للعمرة بعد أحداث حنين والطائف."
    ],
    "source": "jiranah",
    "status": "acces"
  },
  {
    "id": "taneem",
    "title": [
      "Al-Tan’im, mosquée Aïcha",
      "التنعيم، مسجد عائشة"
    ],
    "coord": [
      21.47740337,
      39.79641621
    ],
    "desc": [
      "Lieu associé à la Omra d’Aïcha ; sortie du Haram pour une nouvelle Omra, si choisie.",
      "موضع مرتبط بعمرة عائشة؛ الخروج من الحرم للإحرام بعمرة جديدة إن اختيرت."
    ],
    "source": "taneem",
    "status": "acces"
  },
  {
    "id": "hudaybiyah",
    "title": [
      "Al-Hudaybiyah",
      "الحديبية"
    ],
    "coord": [
      21.38422839,
      39.63028624
    ],
    "desc": [
      "Site du traité de l’an 6 de l’Hégire, vestiges et ancien puits.",
      "موضع صلح الحديبية في السنة السادسة للهجرة، وبقايا وبئر قديمة."
    ],
    "source": "hud",
    "status": "exterieur"
  },
  {
    "id": "addas",
    "title": [
      "Mosquée Addas, Taïf",
      "مسجد عداس بالطائف"
    ],
    "coord": [
      21.25768056,
      40.39093611
    ],
    "desc": [
      "Lieu traditionnellement associé à la rencontre avec Addas lors du voyage à Taïf.",
      "موضع يُنسب تقليدياً إلى لقاء عداس في رحلة الطائف."
    ],
    "source": "taif",
    "status": "tradition"
  },
  {
    "id": "ibnabbas",
    "title": [
      "Mosquée Abdullah ibn Abbas",
      "مسجد عبدالله بن عباس"
    ],
    "coord": [
      21.27038621,
      40.40810211
    ],
    "desc": [
      "Patrimoine lié au compagnon et à la famille du Prophète ﷺ ; édifice postérieur à la Sîra.",
      "تراث مرتبط بالصحابي وأهل بيت النبي ﷺ؛ البناء من عهد لاحق."
    ],
    "source": "taif",
    "status": "acces"
  },
  {
    "id": "wadiwaj",
    "title": [
      "Wadi Waj et Al-Hada",
      "وادي وج والهدا"
    ],
    "coord": null,
    "desc": [
      "Paysages et vallée historique de Taïf. Passage si l’itinéraire et la météo le permettent.",
      "مناظر ووادي الطائف التاريخي. مرور إن سمح الطريق والطقس."
    ],
    "source": "taif",
    "status": "option"
  },
  {
    "id": "qarn",
    "title": [
      "Qarn Al-Manazil",
      "ميقات قرن المنازل"
    ],
    "coord": [
      21.63282297,
      40.42767809
    ],
    "desc": [
      "Miqat historique de ceux qui viennent par cette direction. Visite, pas nouvel ihram sauf intention d’une nouvelle Omra.",
      "ميقات تاريخي لمن يأتي من هذه الجهة. زيارة فقط ما لم تنووا عمرة جديدة."
    ],
    "source": "qarn",
    "status": "acces"
  }
];
const siraSources = {
  "med": [
    "Nusuk · Makkah & Madinah",
    "https://umrah.nusuk.sa/MakkahAndMadinah"
  ],
  "baqi": [
    "Saudipedia · Al-Baqi",
    "https://saudipedia.com/en/al-baqi-cemetery"
  ],
  "uhud": [
    "Saudipedia · Mount Uhud",
    "https://saudipedia.com/en/mount-uhud"
  ],
  "seven": [
    "Saudipedia · The Seven Mosques",
    "https://saudipedia.com/en/the-seven-mosques"
  ],
  "jumua": [
    "Saudipedia · Friday Mosque",
    "https://saudipedia.com/en/which-mosque-was-the-first-to-host-the-friday-prayer"
  ],
  "ghars": [
    "Saudipedia · Ghars Well",
    "https://saudipedia.com/en/ghars-well"
  ],
  "badrroute": [
    "Saudipedia · Badr Historical Route",
    "https://saudipedia.com/en/badr-historical-route"
  ],
  "badr": [
    "Saudipedia · Badr",
    "https://saudipedia.com/en/the-site-of-the-battle-of-badr"
  ],
  "juhfa": [
    "Saudipedia · Al-Juhfah",
    "https://saudipedia.com/en/miqat-al-juhfah"
  ],
  "kaec": [
    "Visit Saudi · Juman Park",
    "https://www.visitsaudi.com/en/kaec/attractions/juman-park-in-king-abdullah-economic-city"
  ],
  "makkah": [
    "Saudipedia · Makkah",
    "https://saudipedia.com/en/makkah-al-mukarramah-city"
  ],
  "birth": [
    "Makkah · lieu traditionnel, cartographie OSM",
    "https://mapcarta.com/W187609532"
  ],
  "jinn": [
    "Discover Makkah · Al-Jinn",
    "https://www.discovermakkah.sa/en/places-worth-visiting/landmarks/mosque-of-the-jinn"
  ],
  "mualla": [
    "Saudipedia · Al-Ma’alah",
    "https://saudipedia.com/en/al-ma%E2%80%99alah-cemetery"
  ],
  "tuwa": [
    "Discover Makkah · Tuwa Well",
    "https://www.discovermakkah.sa/en/places-worth-visiting/landmarks/tawa-well"
  ],
  "ijabah": [
    "Discover Makkah · Al-Ijabah",
    "https://www.discovermakkah.sa/en/places-worth-visiting/landmarks/%D9%85%D8%B3%D8%AC%D8%AF-%D8%A7%D9%84%D8%A7%D8%AC%D8%A7%D8%A8%D8%A9"
  ],
  "hira": [
    "Discover Makkah · Ghar Hira",
    "https://www.discovermakkah.sa/en/places-worth-visiting/landmarks/mount-of-light-and-hira-cave"
  ],
  "thawr": [
    "Discover Makkah · Ghar Thawr",
    "https://www.discovermakkah.sa/en/activities/experiences-and-packages/trails/exploring-cave-of-thawr"
  ],
  "bayah": [
    "Discover Makkah · Al-Bay’a",
    "https://www.discovermakkah.sa/en/places-worth-visiting/landmarks/al-bay-ah-mosque"
  ],
  "khayf": [
    "Discover Makkah · Al-Khayf",
    "https://www.discovermakkah.sa/en/places-worth-visiting/landmarks/al-khaif-mosque"
  ],
  "muz": [
    "Discover Makkah · Muzdalifah",
    "https://discovermakkah.sa/en/places-worth-visiting/the-grand-mosque-and-the-holy-sites/muzdalifah"
  ],
  "namira": [
    "Discover Makkah · Namira",
    "https://www.discovermakkah.sa/en/places-worth-visiting/the-grand-mosque-and-the-holy-sites/namira-mosque"
  ],
  "arafat": [
    "Discover Makkah · Arafat",
    "https://www.discovermakkah.sa/en/places-worth-visiting/the-grand-mosque-and-the-holy-sites/mashear-arafat"
  ],
  "jiranah": [
    "Discover Makkah · Al-Ji’ranah",
    "https://www.discovermakkah.sa/en/places-worth-visiting/landmarks/al-jaranah-mosque"
  ],
  "taneem": [
    "Saudi PEP · Al-Tan’im",
    "https://www.pep.gov.sa/index.php/en/news/905"
  ],
  "hud": [
    "Discover Makkah · Hudaybiyah",
    "https://www.discovermakkah.sa/en/places-worth-visiting/landmarks/al-hudaybiyah"
  ],
  "taif": [
    "Saudipedia · Taif",
    "https://saudipedia.com/en/taif-governorate"
  ],
  "qarn": [
    "Saudipedia · Qarn Al-Manazil",
    "https://saudipedia.com/en/qarn-al-manazil"
  ]
};
const siraCircuits = [
  {
    "id": "med-centre",
    "title": [
      "Médine · centre historique",
      "المدينة · المركز التاريخي"
    ],
    "date": [
      "28–29 déc.",
      "28–29 ديسمبر"
    ],
    "duration": [
      "3–4 h",
      "3–4 ساعات"
    ],
    "ids": [
      "nabawi",
      "rawda",
      "baqi",
      "omar",
      "ghamama",
      "abubakr",
      "ali"
    ],
    "mode": "walking",
    "note": [
      "Rendez-vous et permis Rawda inchangés ; scinder les visites selon la fatigue.",
      "مواعيد وتصاريح الروضة ثابتة؛ قسّموا الزيارات حسب التعب."
    ]
  },
  {
    "id": "med-quba",
    "title": [
      "Médine · Quba et arrivée de l’Hégire",
      "المدينة · قباء والوصول في الهجرة"
    ],
    "date": [
      "29 déc. · en complément",
      "29 ديسمبر · تكميلي"
    ],
    "duration": [
      "2–3 h",
      "2–3 ساعات"
    ],
    "ids": [
      "jumua",
      "ghars",
      "quba",
      "unaif"
    ],
    "mode": "driving",
    "note": [
      "Garder le créneau Rawda et As-Safiyyah ; choisir les arrêts complémentaires disponibles.",
      "حافظوا على موعد الروضة والصفية؛ اختاروا المحطات الإضافية المتاحة."
    ]
  },
  {
    "id": "med-nord",
    "title": [
      "Médine · Uhud, Qiblatayn et le Fossé",
      "المدينة · أحد والقبلتان والخندق"
    ],
    "date": [
      "30 déc.",
      "30 ديسمبر"
    ],
    "duration": [
      "4–5 h",
      "4–5 ساعات"
    ],
    "ids": [
      "ijabahmed",
      "uhud",
      "archers",
      "rumah",
      "qiblatayn",
      "trench",
      "suqya",
      "urwa"
    ],
    "mode": "driving",
    "note": [
      "Les petits sites et le palais sont facultatifs si le programme de l’après-midi est maintenu.",
      "المعالم الصغيرة والقصر اختيارية إذا بقي برنامج بعد الظهر."
    ]
  },
  {
    "id": "transfert",
    "title": [
      "Médine → Badr → La Mecque",
      "المدينة ← بدر ← مكة"
    ],
    "date": [
      "31 déc. · variante à confirmer",
      "31 ديسمبر · بديل يحتاج تأكيداً"
    ],
    "duration": [
      "12–14 h",
      "12–14 ساعة"
    ],
    "ids": [
      "miqat",
      "rawha",
      "safra",
      "arish",
      "badr",
      "abwa",
      "rabigh",
      "juhfa",
      "kaec",
      "khulays"
    ],
    "mode": "driving",
    "note": [
      "Départ 06:30 proposé, à confirmer avec le chauffeur. Le trajet direct et le transfert confirmé restent la solution de repli. En ihram, privilégier Badr et les pauses; supprimer les détours si nécessaire. Ne pas imposer une heure de Omra si l’arrivée se décale.",
      "انطلاق مقترح 06:30 بعد تأكيد السائق. يبقى النقل المباشر المؤكد خياراً بديلاً. في الإحرام أعطوا الأولوية لبدر والاستراحات وألغوا الالتفافات عند الحاجة. لا تفرضوا موعد العمرة إذا تأخر الوصول."
    ]
  },
  {
    "id": "mek-centre",
    "title": [
      "La Mecque ancienne",
      "مكة القديمة"
    ],
    "date": [
      "1 ou 3 janv. · fractionner",
      "1 أو 3 يناير · على دفعات"
    ],
    "duration": [
      "2 promenades",
      "جولتان"
    ],
    "ids": [
      "haram",
      "haramsites",
      "birth",
      "hashim",
      "jinn",
      "mualla",
      "tuwa"
    ],
    "mode": "walking",
    "note": [
      "Respecter la Jumu’a et les heures d’accès. Les repères internes du Haram sont à découvrir pendant les rites ou la prière.",
      "احترموا الجمعة وأوقات الدخول. اكتشفوا المعالم الداخلية أثناء المناسك أو الصلاة."
    ]
  },
  {
    "id": "hira-day",
    "title": [
      "Ghar Hira et la Révélation",
      "غار حراء والوحي"
    ],
    "date": [
      "2 janv.",
      "2 يناير"
    ],
    "duration": [
      "3–5 h",
      "3–5 ساعات"
    ],
    "ids": [
      "ijabahmek",
      "hira"
    ],
    "mode": "driving",
    "note": [
      "Quartier culturel et musée en priorité. Ascension uniquement de jour, avec forme physique, chaussures, eau et accès confirmé ; les autres peuvent rester au pied.",
      "الحي الثقافي والمتحف أولاً. الصعود نهاراً فقط مع لياقة وحذاء وماء وتأكيد الإتاحة؛ ويمكن للباقين البقاء في الأسفل."
    ]
  },
  {
    "id": "thawr-day",
    "title": [
      "Ghar Thawr et l’Hégire",
      "غار ثور والهجرة"
    ],
    "date": [
      "3 ou 5 janv. · matinée alternative",
      "3 أو 5 يناير · صباح بديل"
    ],
    "duration": [
      "3–4 h",
      "3–4 ساعات"
    ],
    "ids": [
      "thawr"
    ],
    "mode": "driving",
    "note": [
      "Visiter après l’Omra, séparément de Hira. Exposition et Ala Khutah au pied ; disponibilité à vérifier, ascension facultative.",
      "الزيارة بعد العمرة منفصلة عن حراء. المعرض وتجربة على خطاه أسفل الجبل؛ تحققوا من الإتاحة، والصعود اختياري."
    ]
  },
  {
    "id": "hajj-day",
    "title": [
      "Al-Aqaba et pèlerinage d’adieu",
      "العقبة وحجة الوداع"
    ],
    "date": [
      "4 janv. · avant les loisirs",
      "4 يناير · قبل الترفيه"
    ],
    "duration": [
      "3–4 h",
      "3–4 ساعات"
    ],
    "ids": [
      "bayah",
      "mina",
      "jamarat",
      "muzdalifah",
      "namira",
      "rahma"
    ],
    "mode": "driving",
    "note": [
      "Visites extérieures uniquement lorsque l’accès est restreint. Ne pas reproduire les rites du Hajj hors Hajj.",
      "المشاهدة الخارجية فقط عند تقييد الدخول. لا تؤدوا مناسك الحج خارج الحج."
    ]
  },
  {
    "id": "outskirts",
    "title": [
      "Al-Ji’ranah, Tan’im et Hudaybiyah",
      "الجعرانة والتنعيم والحديبية"
    ],
    "date": [
      "5 janv. · variante",
      "5 يناير · بديل"
    ],
    "duration": [
      "4 h",
      "4 ساعات"
    ],
    "ids": [
      "jiranah",
      "taneem",
      "hudaybiyah"
    ],
    "mode": "driving",
    "note": [
      "Visites historiques facultatives. Pour une nouvelle Omra, choisir un seul point hors Haram et respecter les conditions Nusuk.",
      "زيارات تاريخية اختيارية. لعمرة جديدة اختاروا موضعاً واحداً خارج الحرم والتزموا بشروط نسك."
    ]
  },
  {
    "id": "taif-day",
    "title": [
      "Taïf · extension historique",
      "الطائف · امتداد تاريخي"
    ],
    "date": [
      "6 janv. · alternative à Djeddah",
      "6 يناير · بديل عن جدة"
    ],
    "duration": [
      "6–8 h",
      "6–8 ساعات"
    ],
    "ids": [
      "addas",
      "ibnabbas",
      "wadiwaj",
      "qarn"
    ],
    "mode": "driving",
    "note": [
      "Ne pas prévoir Taïf et Djeddah le même jour. Garder le 7 janvier pour le transfert aéroport confirmé.",
      "لا تجمعوا الطائف وجدة في اليوم نفسه. خصصوا 7 يناير للنقل المؤكد إلى المطار."
    ]
  }
];

const siraHotels = {med:[24.47223722,39.61334877],mek:[21.41804992,39.82556699]};
const siraById = Object.fromEntries(siraPlaces.map(p=>[p.id,p]));
const siraStatus = {
 principal:['Site majeur','معلم رئيسي'],acces:['Accès à confirmer','تحقق من الدخول'],
 exterieur:['Vue extérieure / selon accès','مشاهدة خارجية حسب الإتاحة'],
 interne:['Dans le site principal','داخل المعلم الرئيسي'],
 option:['Facultatif','اختياري'],tradition:['Attribution traditionnelle','نسبة تقليدية'],
 grotte:['Ascension facultative · GPS au pied','الصعود اختياري · الموقع عند السفح']
};
const siraMyMapsUrl = 'https://www.google.com/maps/d/u/0/viewer?mid=1FE8gDs1Rr4hJDio2R556IqmhrL7Rg4s&ll=22.890277770679127%2C39.6086965&z=8';
const siraKey = 'rafik-sira-v1';
let siraState={circuit:'med-centre',visited:{},notes:{}};
let siraLoaded=false;
function siraLoad(){
  if(siraLoaded)return;
  siraLoaded=true;
  try{
    const v=JSON.parse(localStorage.getItem(siraKey)||'null');
    if(v&&typeof v==='object'){
      if(siraCircuits.some(c=>c.id===v.circuit))siraState.circuit=v.circuit;
      for(const p of siraPlaces)if(v.visited?.[p.id]===true)siraState.visited[p.id]=true;
      for(const c of siraCircuits)if(typeof v.notes?.[c.id]==='string')siraState.notes[c.id]=v.notes[c.id].slice(0,4000);
    }
  }catch{}
}
function siraSave(){
  try{localStorage.setItem(siraKey,JSON.stringify(siraState));return true;}catch{return false;}
}
// Route entries have stable names and coordinates; unlocated sub-sites are retained
// as historical notes, never represented by invented GPS coordinates.
// Mapbox directions, calculated 2026-12-23, ordered routes, without real-time traffic.
// Distances in metres; durations in seconds; stops, visits and climbs excluded.
const siraMetricsSource={provider:'Mapbox Directions',date:'2026-12-23'};
const siraRouteMetrics={"med-centre":{"mode":"walking","meters":4775,"seconds":3444,"legs":[{"from":"base-med","to":"nabawi","meters":854,"seconds":613},{"from":"nabawi","to":"baqi","meters":337,"seconds":252},{"from":"baqi","to":"omar","meters":1012,"seconds":724},{"from":"omar","to":"ghamama","meters":451,"seconds":312},{"from":"ghamama","to":"abubakr","meters":460,"seconds":334},{"from":"abubakr","to":"ali","meters":427,"seconds":284},{"from":"ali","to":"base-med","meters":1234,"seconds":925}]},"med-quba":{"mode":"driving","meters":37232,"seconds":2937,"legs":[{"from":"base-med","to":"jumua","meters":8767,"seconds":727},{"from":"jumua","to":"ghars","meters":4259,"seconds":410},{"from":"ghars","to":"quba","meters":7313,"seconds":444},{"from":"quba","to":"unaif","meters":8155,"seconds":526},{"from":"unaif","to":"base-med","meters":8738,"seconds":830}]},"med-nord":{"mode":"driving","meters":28949,"seconds":2945,"legs":[{"from":"base-med","to":"ijabahmed","meters":455,"seconds":74},{"from":"ijabahmed","to":"uhud","meters":4156,"seconds":346},{"from":"uhud","to":"rumah","meters":5569,"seconds":453},{"from":"rumah","to":"qiblatayn","meters":2030,"seconds":463},{"from":"qiblatayn","to":"trench","meters":3350,"seconds":442},{"from":"trench","to":"suqya","meters":4065,"seconds":306},{"from":"suqya","to":"urwa","meters":3725,"seconds":309},{"from":"urwa","to":"base-med","meters":5599,"seconds":552}]},"transfert":{"mode":"driving","meters":695860,"seconds":28173,"legs":[{"from":"base-med","to":"miqat","meters":11659,"seconds":934},{"from":"miqat","to":"rawha","meters":70481,"seconds":2521},{"from":"rawha","to":"safra","meters":82937,"seconds":2901},{"from":"safra","to":"arish","meters":63482,"seconds":2630},{"from":"arish","to":"badr","meters":1084,"seconds":106},{"from":"badr","to":"abwa","meters":128233,"seconds":4837},{"from":"abwa","to":"rabigh","meters":64953,"seconds":3138},{"from":"rabigh","to":"juhfa","meters":23488,"seconds":1186},{"from":"juhfa","to":"kaec","meters":46321,"seconds":1837},{"from":"kaec","to":"khulays","meters":67334,"seconds":2704},{"from":"khulays","to":"base-mek","meters":135888,"seconds":5379}]},"mek-centre":{"mode":"walking","meters":8732,"seconds":6385,"legs":[{"from":"base-mek","to":"haram","meters":945,"seconds":706},{"from":"haram","to":"birth","meters":1004,"seconds":766},{"from":"birth","to":"jinn","meters":1091,"seconds":849},{"from":"jinn","to":"mualla","meters":494,"seconds":379},{"from":"mualla","to":"tuwa","meters":2681,"seconds":1914},{"from":"tuwa","to":"base-mek","meters":2517,"seconds":1771}]},"hira-day":{"mode":"driving","meters":26382,"seconds":2217,"legs":[{"from":"base-mek","to":"ijabahmek","meters":6423,"seconds":603},{"from":"ijabahmek","to":"hira","meters":9149,"seconds":732},{"from":"hira","to":"base-mek","meters":10810,"seconds":882}]},"thawr-day":{"mode":"driving","meters":24225,"seconds":2003,"legs":[{"from":"base-mek","to":"thawr","meters":12710,"seconds":1002},{"from":"thawr","to":"base-mek","meters":11515,"seconds":1001}]},"hajj-day":{"mode":"driving","meters":64437,"seconds":4773,"legs":[{"from":"base-mek","to":"bayah","meters":10130,"seconds":983},{"from":"bayah","to":"mina","meters":9549,"seconds":901},{"from":"mina","to":"muzdalifah","meters":6626,"seconds":501},{"from":"muzdalifah","to":"namira","meters":13004,"seconds":879},{"from":"namira","to":"rahma","meters":1911,"seconds":161},{"from":"rahma","to":"base-mek","meters":23217,"seconds":1348}]},"outskirts":{"mode":"driving","meters":132519,"seconds":7022,"legs":[{"from":"base-mek","to":"jiranah","meters":31678,"seconds":1814},{"from":"jiranah","to":"taneem","meters":31895,"seconds":1580},{"from":"taneem","to":"hudaybiyah","meters":31094,"seconds":1390},{"from":"hudaybiyah","to":"base-mek","meters":37852,"seconds":2238}]},"taif-day":{"mode":"driving","meters":234172,"seconds":11163,"legs":[{"from":"base-mek","to":"addas","meters":93607,"seconds":4626},{"from":"addas","to":"ibnabbas","meters":4152,"seconds":471},{"from":"ibnabbas","to":"qarn","meters":51941,"seconds":2483},{"from":"qarn","to":"base-mek","meters":84472,"seconds":3583}]}};
const siraBasePoints={
 med:{id:'base-med',title:['Base à Médine','نقطة الانطلاق بالمدينة'],coord:siraHotels.med},
 mek:{id:'base-mek',title:['Base à La Mecque','نقطة الانطلاق بمكة'],coord:siraHotels.mek}
};
const siraSubsites={rawda:'nabawi',archers:'uhud',haramsites:'haram',hashim:'birth',jamarat:'mina',wadiwaj:'ibnabbas'};
function siraRouteEntries(circuit){
  const from=circuit.id.startsWith('med-')||circuit.id==='transfert'?'med':'mek';
  const to=circuit.id==='transfert'?'mek':from;
  return [siraBasePoints[from],...circuit.ids.map(id=>siraById[id]).filter(p=>p.coord),siraBasePoints[to]];
}
function siraRoutePoints(circuit){return siraRouteEntries(circuit).map(p=>p.coord);}
function siraDirections(points,mode){
  const p=new URLSearchParams({api:'1',origin:points[0].coord.join(','),destination:points.at(-1).coord.join(','),travelmode:mode});
  if(points.length>2)p.set('waypoints',points.slice(1,-1).map(v=>v.coord.join(',')).join('|'));
  return 'https://www.google.com/maps/dir/?'+p.toString();
}
function siraEstimate(circuit){
  const m=siraRouteMetrics[circuit.id],points=siraRouteEntries(circuit);
  if(!m||m.mode!==circuit.mode||m.legs.length!==points.length-1||!m.legs.every((leg,i)=>leg.from===points[i].id&&leg.to===points[i+1].id))return null;
  return m;
}
function siraSumLegs(legs){
  if(!legs.length||legs.some(l=>!l))return null;
  return legs.reduce((sum,l)=>({meters:sum.meters+l.meters,seconds:sum.seconds+l.seconds}),{meters:0,seconds:0});
}
function siraRouteSegments(circuit){
  const points=siraRouteEntries(circuit),segments=[],metrics=siraEstimate(circuit);
  // Google Maps URLs: mobile browsers support at most 3 intermediate stops.
  // The final point of each part becomes the origin of the next part.
  for(let start=0;start<points.length-1;start+=4){
    const stops=points.slice(start,start+5);
    const hops=stops.slice(1).map((to,i)=>({from:stops[i],to,url:siraDirections([stops[i],to],circuit.mode),estimate:metrics?.legs[start+i]??null}));
    segments.push({stops,url:siraDirections(stops,circuit.mode),hops,estimate:siraSumLegs(hops.map(h=>h.estimate))});
  }
  return segments;
}
function siraRouteLinks(circuit){return siraRouteSegments(circuit).map(s=>s.url);}
function siraFullJourney(){
  let number=0;
  return siraCircuits.map(c=>({circuit:c,segments:siraRouteSegments(c).map(segment=>({...segment,number:++number}))}));
}
function siraMapLink(p){
  return p.coord?'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.coord.join(',')):null;
}
function renderSiraCircuit(){
  const host=document.getElementById('sira-circuit');
  if(!host)return;
  siraLoad();
  const t=(fr,ar)=>bilingual([fr,ar]),tr=value=>bilingual(value);
  const create=(tag,txt,cls)=>{
    const el=document.createElement(tag);
    if(txt!==undefined)el.textContent=txt;
    if(cls)el.className=cls;
    return el;
  };
  const btn=(label,fn)=>{const b=create('button',label,'btn');b.type='button';b.addEventListener('click',fn);return b;};
  const link=(label,url)=>{const a=create('a',label,'btn');a.href=url;if(/^https:/.test(url)){a.target='_blank';a.rel='noopener noreferrer';}return a;};
  const distance=meters=>meters<1000?Math.max(10,Math.round(meters/10)*10)+' '+t('m','م'):t((meters/1000).toFixed(1).replace('.',',')+' km',(meters/1000).toFixed(1)+' كم');
  const duration=seconds=>{const minutes=Math.max(1,Math.round(seconds/60)),h=Math.floor(minutes/60),m=minutes%60;return h?h+' '+t('h','س')+(m?' '+m+' '+t('min','د'):''):m+' '+t('min','د');};
  const fmt=m=>m?distance(m.meters)+' · '+duration(m.seconds):t('Estimation indisponible','التقدير غير متوفر');
  const mode=circuit=>circuit.mode==='walking'?t('À pied','مشياً'):t('En voiture','بالسيارة');
  const asEstimate=m=>t('≈ ','حوالي ')+fmt(m);
  const estimateNote=t('Calcul Mapbox du 23/12/2026 : déplacements estimatifs, sans trafic en temps réel, visites, arrêts ni ascensions. Google Maps recalcule les itinéraires au départ. Accès et conditions locales à confirmer.','حساب Mapbox بتاريخ 23/12/2026: تقديرات التنقل دون احتساب حركة المرور الآنية والزيارات والتوقفات والصعود. تعيد خرائط Google حساب الطريق عند الانطلاق. تحققوا من الإتاحة والظروف المحلية.');

  const c=siraCircuits.find(x=>x.id===siraState.circuit)||siraCircuits[0];
  host.replaceChildren();
  host.append(create('h3',t('Sur les traces du Prophète ﷺ','على خطى الرسول ﷺ')),
    create('p',t('10 circuits, 52 fiches dont 46 repères GPS. Programme complémentaire : hôtels, vols, permis et transferts confirmés restent inchangés.','10 مسارات و52 بطاقة منها 46 موقعاً جغرافياً. برنامج تكميلي؛ الفنادق والرحلات والتصاريح والنقل المؤكد دون تغيير.')));
  const mapDirect=link(t('Ouvrir la carte complète · Google My Maps','فتح الخريطة الكاملة · خرائط Google'),siraMyMapsUrl);
  mapDirect.id='sira-mymaps-direct';
  host.append(mapDirect,create('p',t('48 repères sur la carte familiale. Consultation selon les droits Google ; sinon utilisez les liens GPS ci-dessous, qui ne nécessitent pas d’accès à cette carte.','48 موقعاً في خريطة العائلة. العرض حسب صلاحيات Google؛ وإلا استخدموا روابط الملاحة أدناه دون الحاجة إلى صلاحية الخريطة.')));
  // One continuous, ordered navigation index, separate from the day's circuit.
  const full=siraFullJourney(),total=full.reduce((n,g)=>n+g.segments.length,0);
  const journey=create('details',undefined,'sira-journey');journey.id='sira-google-maps';
  journey.append(create('summary',t('Google Maps · trajet complet de A à Z','خرائط Google · المسار الكامل')),
    create('p',t(`Les 46 repères GPS et les deux bases sont organisés en ${total} tronçons numérotés. Ouvrez-les dans l’ordre ; chaque tronçon reprend à l’arrivée du précédent. Les alternatives restent facultatives.`,`46 موقعاً جغرافياً ونقطتا انطلاق موزعة على ${total} جزءاً مرقماً. افتحوها بالترتيب؛ يبدأ كل جزء من نهاية الجزء السابق. تبقى البدائل اختيارية.`)));
  const exports=create('div',undefined,'row');
  const kml=link(t('Télécharger la carte KML (48 repères)','تنزيل خريطة KML (48 نقطة)'),'./sira-google-maps.kml');kml.setAttribute('download','Rafik-Omra-Sira.kml');
  exports.append(link(t('Consulter la carte complète','عرض الخريطة الكاملة'),siraMyMapsUrl),kml);
  journey.append(exports,create('p',t('La carte familiale est déjà créée : ouvrez-la directement avec un compte autorisé. Le fichier KML reste une solution de secours importable sur ordinateur. Les liens ci-dessous calculent les trajets routiers ou piétons dans Google Maps.','تم إنشاء خريطة العائلة: افتحوها مباشرة من حساب مصرح له. ملف KML خيار احتياطي للاستيراد على الكمبيوتر. تحسب الروابط أدناه المسارات بالسيارة أو مشياً.')));
  for(const group of full){
    const day=create('details',undefined,'sira-journey-day');
    day.append(create('summary',tr(group.circuit.date)+' · '+tr(group.circuit.title)+' · '+asEstimate(siraEstimate(group.circuit))),create('p',mode(group.circuit)+' · '+t('Total déplacement','إجمالي التنقل')+' : '+asEstimate(siraEstimate(group.circuit))+' · '+t('hors visites','دون الزيارات')),create('p',tr(group.circuit.note),'sira-note'));
    for(const segment of group.segments){
      const part=create('div',undefined,'sira-segment');
      const route=segment.stops.map(p=>tr(p.title)).join(' → ');
      part.append(create('strong',t('Tronçon ','الجزء ')+segment.number+' / '+total+' · '+asEstimate(segment.estimate)),create('p',route),link(t('Ouvrir ce tronçon dans Google Maps','فتح هذا الجزء في خرائط Google'),segment.url));
      const hops=create('details');hops.append(create('summary',t('Distances, durées et navigation étape par étape','المسافات والمدد والتنقل محطة بمحطة')));
      for(const hop of segment.hops)hops.append(link(tr(hop.from.title)+' → '+tr(hop.to.title)+' · '+asEstimate(hop.estimate),hop.url));
      part.append(hops);day.append(part);
    }
    const missing=group.circuit.ids.map(id=>siraById[id]).filter(p=>!p.coord);
    if(missing.length)day.append(create('p',t('À visiter depuis les secteurs voisins, sans GPS distinct vérifié : ','للزيارة من المناطق المجاورة، دون إحداثيات مستقلة مؤكدة: ')+missing.map(p=>tr(p.title)).join(' · ')));
    journey.append(day);
  }
  journey.append(create('small',estimateNote));
  host.append(journey);
  const status=create('p','','sira-status');status.setAttribute('role','status');
  const label=create('label',t('Choisir un circuit','اختر مساراً'));label.htmlFor='sira-select';
  const select=create('select');select.id='sira-select';
  for(const item of siraCircuits){const opt=create('option',tr(item.date)+' · '+tr(item.title)+' · '+fmt(siraEstimate(item)));opt.value=item.id;select.append(opt);}
  select.value=c.id;select.addEventListener('change',()=>{siraState.circuit=select.value;siraSave();renderSiraCircuit();document.getElementById('sira-select')?.focus();});
  host.append(label,select);
  const counter=()=>c.ids.filter(id=>siraState.visited[id]).length;
  const progress=create('p',t('Visites cochées : ','الزيارات المسجلة: ')+counter()+' / '+c.ids.length,'sira-progress');
  const refreshProgress=()=>{progress.textContent=t('Visites cochées : ','الزيارات المسجلة: ')+counter()+' / '+c.ids.length;};
  const stats=create('div',undefined,'sira-estimate-total');stats.id='sira-estimate-total';
  stats.append(create('small',mode(c)+' · '+t('Distance et durée de déplacement estimées','مسافة ومدة التنقل التقديرية')),create('strong',asEstimate(siraEstimate(c))),create('p',t('Durée de sortie proposée (avec visites) : ','مدة الجولة المقترحة مع الزيارات: ')+tr(c.duration)));
  host.append(create('h4',tr(c.title)),create('p',tr(c.date)),stats,create('small',estimateNote),create('p',tr(c.note),'sira-note'),progress);
  if(c.id==='transfert'){
    const a=link(t('Trajet direct de repli','المسار المباشر البديل'),
        'https://www.google.com/maps/dir/?'+new URLSearchParams({api:'1',origin:siraHotels.med.join(','),destination:siraHotels.mek.join(','),travelmode:'driving'}).toString());
    host.append(a);
  }
  // An offline schematic, deliberately not a road map or a walking path.
  const ordered=c.ids.map(id=>siraById[id]).filter(p=>p.coord);
  const frame=create('figure',undefined,'sira-map');
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 360 240');svg.setAttribute('role','img');
  const title=document.createElementNS(svg.namespaceURI,'title');title.textContent=t('Schéma de position des étapes, non routable','مخطط مواقع المحطات وليس خريطة ملاحة');svg.append(title);
  const coords=siraRoutePoints(c),lat=coords.map(x=>x[0]),lon=coords.map(x=>x[1]);
  const minLat=Math.min(...lat),maxLat=Math.max(...lat),minLon=Math.min(...lon),maxLon=Math.max(...lon);
  const xy=([y,x])=>[22+316*(x-minLon)/Math.max(maxLon-minLon,.00001),218-196*(y-minLat)/Math.max(maxLat-minLat,.00001)];
  const add=(tag,props,display)=>{const n=document.createElementNS(svg.namespaceURI,tag);for(const [key,val] of Object.entries(props))n.setAttribute(key,String(val));if(display!==undefined)n.textContent=display;svg.append(n);return n;};
  add('polyline',{points:coords.map(p=>xy(p).join(',')).join(' '),fill:'none',stroke:'#8c9a8a','stroke-width':2,'stroke-dasharray':'5 4'});
  ordered.forEach((p,index)=>{
    const [x,y]=xy(p.coord);const label=String(index+1);
    add('circle',{cx:x,cy:y,r:10,fill:siraState.visited[p.id]?'#517454':'#175341',stroke:'#fff','stroke-width':1.5});
    add('text',{x,y:y+4,'text-anchor':'middle',fill:'#fff','font-size':10,'font-weight':700},label);
  });
  frame.append(svg,create('figcaption',t('Schéma hors ligne : positions relatives, pas un tracé routier. Les fiches sans GPS appartiennent au site voisin.','مخطط دون اتصال للمواقع النسبية، وليس مساراً طرقياً. البطاقات دون إحداثيات تابعة للمعلم المجاور.')));
  host.append(frame);
  // Each journey leg, visible without opening an accordion. Distances and durations are cached.
  const allLegs=siraRouteSegments(c).flatMap(segment=>segment.hops);
  const legList=create('ol',undefined,'sira-leg-list');legList.id='sira-leg-list';
  host.append(create('h4',t('Distances et durées entre chaque étape','المسافات والمدد بين كل محطة')));
  let cumMeters=0,cumSeconds=0,known=true;
  for(const [index,hop] of allLegs.entries()){
    const item=create('li',undefined,'sira-leg');
    if(hop.estimate){cumMeters+=hop.estimate.meters;cumSeconds+=hop.estimate.seconds;}else known=false;
    const text=create('div',undefined,'sira-leg-text');
    text.append(create('strong',String(index+1)+'. '+tr(hop.from.title)+' → '+tr(hop.to.title)),create('p',t('Trajet : ','التنقل: ')+asEstimate(hop.estimate),'sira-leg-metric'));
    if(known)text.append(create('small',t('Cumul depuis le départ : ','المجموع منذ الانطلاق: ')+asEstimate({meters:cumMeters,seconds:cumSeconds})));
    item.append(text,link(t('GPS','الملاحة'),hop.url));legList.append(item);
  }
  host.append(legList);
  const missing=c.ids.map(id=>siraById[id]).filter(p=>!p.coord);
  if(missing.length)host.append(create('p',t('Sites complémentaires sans GPS distinct et sans durée mesurée séparément : ','مواقع إضافية دون إحداثيات مستقلة أو مدة منفصلة: ')+missing.map(p=>tr(p.title)).join(' · ')));
  const nav=create('div',undefined,'sira-segment-list');
  for(const [i,segment] of siraRouteSegments(c).entries()){
    const part=create('div',undefined,'sira-segment');
    part.append(create('p',segment.stops.map(p=>tr(p.title)).join(' → ')+' · '+asEstimate(segment.estimate)),link(t('Google Maps · tronçon ','خرائط Google · الجزء ')+(i+1),segment.url));
    nav.append(part);
  }
  host.append(nav,create('p',t('Navigation externe : Internet ou cartes téléchargées séparément. Les arrêts et accès sont à confirmer.','الملاحة الخارجية تحتاج الإنترنت أو خرائط محمّلة مسبقاً. تحققوا من المحطات والإتاحة.')));
  const list=create('ol',undefined,'sira-list');
  let pin=0;
  for(const id of c.ids){
    const p=siraById[id],li=create('li');
    const line=create('div',undefined,'sira-line');
    const check=create('input');check.type='checkbox';check.id='sira-visited-'+p.id;check.checked=!!siraState.visited[p.id];
    const checkLabel=create('label',(p.coord?String(++pin)+' · ':'')+tr(p.title));checkLabel.htmlFor=check.id;
    check.addEventListener('change',()=>{siraState.visited[p.id]=check.checked;const ok=siraSave();refreshProgress();status.textContent=ok?t('Progression conservée sur cet appareil.','تم حفظ التقدم على هذا الجهاز.'):t('Stockage indisponible.','التخزين غير متاح.');});
    line.append(check,checkLabel);li.append(line,create('small',tr(siraStatus[p.status])),create('p',tr(p.desc)));
    const links=create('div',undefined,'row');
    const source=siraSources[p.source];links.append(link(t('Source · ','المصدر · ')+source[0],source[1]));
    if(p.coord)links.append(link(t('GPS','الموقع'),siraMapLink(p)));
    if(p.id==='rawda')links.append(link('Nusuk','https://www.nusuk.sa/en/rawdah/'));
    if(p.id==='hira')links.append(link(t('Quartier culturel','حي حراء الثقافي'),'https://hiradistrict.com/en/experiences/'));
    if(p.id==='thawr')links.append(link('Ala Khutah · على خطاه','https://www.discovermakkah.sa/en/activities/experiences-and-packages/trails/ala-khutah'));
    links.append(btn(t('Écouter','استمع'),()=>{
      try{
        const synth=window.speechSynthesis;
        if(!synth||typeof SpeechSynthesisUtterance==='undefined')throw Error();
        const lang=t('fr','ar'),voice=synth.getVoices().find(v=>v.localService&&v.lang.toLowerCase().startsWith(lang));
        if(!voice){status.textContent=t('Aucune voix locale disponible. Le texte reste accessible hors ligne.','لا يوجد صوت محلي متاح. النص متاح دون اتصال.');return;}
        synth.cancel();const u=new SpeechSynthesisUtterance(tr(p.title)+'. '+tr(p.desc));u.lang=voice.lang;u.voice=voice;u.rate=.9;synth.speak(u);
      }catch{status.textContent=t('Lecture audio indisponible.','القراءة الصوتية غير متاحة.');}
    }));
    li.append(links);list.append(li);
  }
  host.append(list,status);
  const notesLabel=create('label',t('Carnet de voyage · notes personnelles','دفتر الرحلة · ملاحظات شخصية'));notesLabel.htmlFor='sira-notes';
  const notes=create('textarea');notes.id='sira-notes';notes.rows=3;notes.maxLength=4000;notes.value=siraState.notes[c.id]||'';
  notes.addEventListener('input',()=>{siraState.notes[c.id]=notes.value;status.textContent=siraSave()?t('Note conservée sur cet appareil.','تم حفظ الملاحظة على هذا الجهاز.'):t('Stockage indisponible.','التخزين غير متاح.');});
  host.append(notesLabel,notes,create('p',t('Notes et coches restent sur ce téléphone ; aucune localisation n’est envoyée par ce module.','الملاحظات والتأشيرات تبقى على هذا الهاتف؛ لا يرسل هذا القسم موقعك.')));
  const more=create('details');more.append(create('summary',t('Sites complémentaires à confirmer à Médine','معالم إضافية تحتاج إلى تأكيد بالمدينة')),create('p',t('Al-Mustarah, Banu Haram, Ar-Rayah, As-Sajdah, Ad-Dur’, Al-Manaratayn, Misbah : à ajouter avec un guide après vérification de l’accès. Ce ne sont pas des étapes obligatoires.','المستراح وبني حرام والراية والسجدة والدرع والمنارتين ومصباح: تضاف مع مرشد بعد التحقق من الدخول. ليست محطات لازمة.')),link('Saudipedia · المساجد','https://saudipedia.com/en/a-list-of-mosques-where-the-prophet-prayed-in-al-madinah-al-munawwarah'));
  host.append(more,link(t('Voir le programme familial confirmé / proposé','عرض برنامج العائلة المؤكد والمقترح'),'#programme'));
}
if(typeof module!=='undefined'&&module.exports)module.exports={siraMetricsSource,siraRouteMetrics,siraEstimate,siraSumLegs,siraMyMapsUrl,siraPlaces,siraSources,siraCircuits,siraBasePoints,siraSubsites,siraRouteEntries,siraRoutePoints,siraRouteSegments,siraRouteLinks,siraFullJourney,siraMapLink};

const visitHoursUnknown=['Horaires à confirmer sur place.','يُرجى تأكيد الأوقات في الموقع.'];
const visitPublicMix=['Femmes et hommes ensemble dans les espaces publics.','يمكن للنساء والرجال التجول معًا في الأماكن العامة.'];
const visitMosquePublic=['Femmes et hommes aux abords. Accès et espace femmes à vérifier à l’entrée.','المحيط للنساء والرجال. تحقّقوا من الدخول ومصلّى النساء عند الباب.'];
const visitWorshipPublic=['Espaces de prière séparés. Suivre la signalétique.','مصلّيات منفصلة. اتّبعوا اللوحات الإرشادية.'];
const visitVenuePublic=['En famille. Règles particulières à vérifier si indiquées à la réservation.','الزيارة عائلية. تحقّقوا من أي شروط خاصة عند الحجز.'];
const visitDaylight=['En journée, selon les accès ouverts.','نهارًا وفق المداخل المفتوحة.'];
const visitBetweenPrayers=['Entre deux prières si l’accès est ouvert. Éviter le pic du vendredi.','بين صلاتين إذا كان الدخول متاحًا. تجنّبوا ذروة الجمعة.'];
const visitOpeningQuiet=['Premier créneau disponible en semaine.','أول موعد متاح خلال أيام العمل.'];
const visitMorningQuiet=['Tôt en journée, en dehors du week-end.','في وقت مبكر من النهار خارج عطلة نهاية الأسبوع.'];
const visitNoQuiet=['Aucun créneau calme vérifié.','لم يُتحقّق من أي وقت قليل الازدحام.'];
const visitClockLocal=['Horaires en heure saoudienne.','المواعيد بتوقيت السعودية.'];

const visitProfiles={
  mosque:{hours:['Intérieur selon l’ouverture et les prières.','الدخول بحسب فتح المسجد ومواقيت الصلاة.'],quiet:visitBetweenPrayers,audience:visitMosquePublic,prayerTimes:true},
  exterior:{hours:visitDaylight,quiet:visitMorningQuiet,audience:visitPublicMix},
  venue:{hours:visitHoursUnknown,quiet:visitOpeningQuiet,audience:visitVenuePublic},
  hike:{hours:visitHoursUnknown,quiet:['Tôt après le lever du soleil si le sentier est ouvert.','مبكرًا بعد الشروق إذا كان المسار مفتوحًا.'],audience:visitPublicMix},
  airport:{hours:['Suivre les horaires du vol et du terminal.','تُراعى مواعيد الرحلة والصالة.'],quiet:visitNoQuiet,audience:['Hall public pour tous. Zone contrôlée réservée aux voyageurs autorisés.','الصالة العامة للجميع. المنطقة الخاضعة للتفتيش للمسافرين المصرّح لهم.'],quietKind:'unknown'},
  hotel:{hours:['Chambre dès 16 h. Départ avant 12 h.','الغرفة من 16:00. المغادرة قبل 12:00.'],quiet:visitNoQuiet,audience:['Familles. Chambres et services selon la réservation.','الإقامة للعائلات. الغرف والخدمات بحسب الحجز.'],quietKind:'unknown',action:false}
};

const visitCondition=(profile,specific={})=>({...visitProfiles[profile],...specific});

const haramQuietHours={
  quiet:['22 h–4 h ou 9 h–16 h, selon le guide de l’Autorité.','22:00–04:00 أو 09:00–16:00 وفق دليل الهيئة.'],
  quietKind:'published',
  sources:[[['Guide des heures d’affluence','دليل أوقات الازدحام'],'https://www.pep.gov.sa/index.php/en/news/1017']],
  guide:'mecque'
};
const hiraVisitorCenter=[['Horaires du quartier de Hira','مواعيد حي حراء'],'https://hiradistrict.com/en/service/visitor-center/'];
const hiraMuseumSchedule=['Sam.–mer. 7 h 30–23 h 30 · jeu. 7 h 30–1 h · ven. 15 h 30–1 h. Les fermetures à 1 h sont le lendemain.','السبت–الأربعاء 07:30–23:30 · الخميس 07:30–01:00 · الجمعة 15:30–01:00. الإغلاق عند 01:00 من اليوم التالي.'];
const visitAuthorityFaq=[['FAQ Alharamain','أسئلة هيئة الحرمين'],'https://alharamain.gov.sa/public/?page=faq-fr'];

const visitConditions={
  airport:visitCondition('airport'),
  millenniumTaiba:visitCondition('hotel',{
    fare:['Hébergement','إقامة فندقية'],
    sources:[[['Horaires de l’hôtel','مواعيد الفندق'],grandMillenniumSource]]
  }),
  nabawi:visitCondition('mosque',{
    hours:['Mosquée ouverte 24 h/24. Rawdah sur créneau Nusuk.','يفتح المسجد 24 ساعة. زيارة الروضة حسب موعد نسك.'],
    audience:visitWorshipPublic,
    guide:'medine',
    sources:[visitAuthorityFaq,[['Occupation des espaces de prière','إشغال المصلّيات'],'https://alharamain.gov.sa/public/?module=prayers_en']]
  }),
  rawdah:visitCondition('mosque',{
    hours:['Heure et point de rassemblement indiqués dans le permis Nusuk.','الساعة ونقطة التجمع في تصريح نسك.'],
    quiet:['Choisir parmi les créneaux libres dans Nusuk.','اختاروا من المواعيد المتاحة في نسك.'],
    quietKind:'availability',
    audience:['Créneaux et parcours distincts pour les femmes et les hommes.','مواعيد ومسارات منفصلة للنساء والرجال.'],
    guide:'medine'
  }),
  sira:visitCondition('venue',{
    hours:['Dim.–jeu. 8 h–22 h 30 · ven. 13 h–22 h 30 · sam. 16 h 30–23 h 30.','الأحد–الخميس 08:00–22:30 · الجمعة 13:00–22:30 · السبت 16:30–23:30.'],
    quiet:['Premier créneau dans votre langue, du dimanche au jeudi.','أول موعد بلغتكم من الأحد إلى الخميس.'],
    fare:['40 ou 70 SAR','40 أو 70 ريالًا'],
    sources:[[['Horaires, langues et tarifs du musée','مواعيد المتحف ولغاته وأسعاره'],'https://med.ethaf.com/fr/faqs']]
  }),
  nabawiArchitecture:visitCondition('venue',{
    hours:['Tous les jours de 4 h à 22 h selon l’Autorité.','يوميًا من 04:00 إلى 22:00 وفق الهيئة.'],
    guide:'medine'
  }),
  nabawiLibrary:visitCondition('venue',{
    hours:['Ouverte 24 h/24 selon la FAQ.','المكتبة مفتوحة 24 ساعة وفق الأسئلة الشائعة.'],
    quiet:['En journée, à distance des prières.','نهارًا بعيدًا عن أوقات الصلاة.'],
    audience:['Hommes par la porte 10. Femmes dans les secteurs 16 et 24.','الرجال عبر الباب 10 والنساء في قطاعي 16 و24.'],
    guide:'medine'
  }),
  quba:visitCondition('mosque',{
    hours:['Ouverture annoncée 24 h/24.','مفتوح 24 ساعة وفق الموقع الرسمي.'],
    sources:[[['Horaires de Quba · Visit Madinah','مواعيد قباء · روح المدينة'],'https://visitmadinahsa.com/en/destinations/quba-mosque']]
  }),
  jumua:visitCondition('mosque',{
    hours:['Site indiqué 24 h/24. Vérifiez l’accès intérieur.','الموقع مدرج على مدار الساعة. تحقّقوا من دخول المسجد.'],
    quiet:['Pour la façade, choisir un jour hors prière du vendredi.','لمشاهدة الواجهة، اختاروا يومًا بعيدًا عن صلاة الجمعة.'],
    sources:[[['Fiche Al-Jumu‘ah · Visit Madinah','بطاقة مسجد الجمعة · روح المدينة'],'https://visitmadinahsa.com/en/destinations/al-jumu-ah-mosque']]
  }),
  ghamama:visitCondition('mosque',{
    hours:['Site indiqué 24 h/24. Vérifiez l’accès à l’intérieur.','الموقع مدرج على مدار الساعة. تحقّقوا من الدخول إلى الداخل.'],
    sources:[[['Fiche Al-Ghamamah · Visit Madinah','بطاقة الغمامة · روح المدينة'],'https://visitmadinahsa.com/en/destinations/al-ghamamah-mosque']]
  }),
  ijabah:visitCondition('mosque'),
  qiblatayn:visitCondition('mosque',{
    hours:['Prière annoncée 24 h/24. La fiche de visite indique 9 h–17 h.','الصلاة على مدار الساعة بحسب الإعلان. بطاقة الزيارة تشير إلى 09:00–17:00.'],
    sources:[[['Fiche de visite · Visit Madinah','بطاقة الزيارة · روح المدينة'],'https://visitmadinahsa.com/en/destinations/al-qiblatain-mosque'],
      [['Annonce de l’ouverture pour la prière','إعلان فتح المسجد للصلاة'],'https://www.spa.gov.sa/en/N2414993']]
  }),
  trench:visitCondition('exterior',{
    hours:['Abords en journée. Ouverture variable selon l’édifice.','المحيط نهارًا. تختلف أوقات فتح المباني.'],
    audience:['Abords mixtes. Conditions intérieures propres à chaque mosquée.','المحيط للنساء والرجال. شروط الدخول تختلف حسب المسجد.']
  }),
  baniHaram:visitCondition('mosque'),
  uhud:visitCondition('exterior',{
    hours:['Site de la bataille annoncé 24 h/24. Pour le mont, la fiche locale indique 7 h–minuit.','موقع الغزوة معلن على مدار الساعة. للجبل، تشير البطاقة المحلية إلى 07:00–00:00.'],
    quiet:['Pour les abords et le mont des Archers, tôt en matinée.','لمحيط الموقع وجبل الرماة، في وقت مبكر صباحًا.'],
    audience:['Abords mixtes. Entrée du cimetière selon les règles sur place.','المحيط للنساء والرجال. دخول المقبرة حسب التعليمات في الموقع.'],
    sources:[[['Horaires du mont · Visit Madinah','مواعيد جبل أُحد · روح المدينة'],'https://visitmadinahsa.com/en/destinations/mount-uhud']]
  }),
  miqat:visitCondition('mosque',{
    hours:['Visite indiquée 16 h–minuit. Pour l’ihram, repérez les installations ouvertes au moment du passage.','الزيارة مدرجة 16:00–00:00. للإحرام، حدّدوا المرافق المفتوحة وقت المرور.'],
    quiet:visitNoQuiet,quietKind:'unknown',
    audience:['Miqât pour femmes et hommes. Accès aux salles de prière fléché.','الميقات للنساء والرجال. اتّبعوا اللوحات إلى المصلّيات.'],
    sources:[[['Fiche de visite · Visit Madinah','بطاقة الزيارة · روح المدينة'],'https://visitmadinahsa.com/en/destinations/miqat-mosque-dhul-hulayfah']]
  }),
  badrMosque:visitCondition('mosque'),
  badrMartyrs:visitCondition('exterior',{
    hours:['Abords en journée. Entrée du cimetière à confirmer.','المحيط نهارًا. تحقّقوا من دخول المقبرة.'],
    audience:['Abords mixtes. Entrée du cimetière selon les règles sur place.','المحيط للنساء والرجال. دخول المقبرة حسب التعليمات في الموقع.']
  }),
  fairmont:visitCondition('hotel',{fare:['Hébergement','إقامة فندقية'],guide:'mecque'}),
  haram:visitCondition('mosque',{
    ...haramQuietHours,
    hours:['Mosquée ouverte 24 h/24. Accès aux portes et niveaux régulé.','المسجد مفتوح 24 ساعة. يُنظّم الدخول عبر الأبواب والطوابق.'],
    audience:['Tawaf et sa’i en famille. Espaces de prière séparés.','الطواف والسعي مع العائلة. المصلّيات منفصلة.']
  }),
  kingGate:visitCondition('exterior',{
    ...haramQuietHours,
    hours:['Ouverture selon la gestion des flux et les agents.','فتح الباب بحسب تنظيم الحشود وتوجيه الموظفين.'],
    audience:['Porte du Haram. Suivre le parcours fléché sur place.','أحد أبواب الحرم. اتّبعوا المسار المحدد في الموقع.']
  }),
  safa:visitCondition('exterior',{
    ...haramQuietHours,
    hours:['Pendant l’ouverture du niveau du sa’i indiqué sur place.','أثناء فتح طابق المسعى المحدد في الموقع.']
  }),
  marwa:visitCondition('exterior',{
    ...haramQuietHours,
    hours:['Pendant l’ouverture du niveau du sa’i indiqué sur place.','أثناء فتح طابق المسعى المحدد في الموقع.']
  }),
  haramLibrary:visitCondition('venue',{
    hours:['Bibliothèque dans le Haram ouverte 24 h/24 selon la FAQ.','المكتبة داخل الحرم مفتوحة 24 ساعة وفق الأسئلة الشائعة.'],
    quiet:['Viser un créneau autorisé éloigné des prières.','اختاروا موعدًا متاحًا بعيدًا عن أوقات الصلاة.'],
    audience:['Créneaux distincts pour les femmes et les hommes.','أوقات مختلفة للنساء والرجال.'],
    guide:'mecque'
  }),
  kiswah:visitCondition('venue',{
    hours:['Du samedi au jeudi, sur créneau proposé dans le portail.','السبت إلى الخميس بحسب الموعد المتاح في البوابة.'],
    quiet:['Choisir parmi les créneaux libres.','اختاروا من المواعيد المتاحة.'],
    quietKind:'availability',
    audience:['Visiteurs inscrits sur le permis. Jusqu’à 10 accompagnants pour un particulier.','الزوار المسجّلون في التصريح. حتى 10 مرافقين للطلب الفردي.'],
    fare:['Permis gratuit','تصريح مجاني'],
    guide:'mecque',sources:[visitAuthorityFaq]
  }),
  hira:visitCondition('venue',{
    hours:['Quartier 24 h/24. '+hiraMuseumSchedule[0],'الحي 24 ساعة. '+hiraMuseumSchedule[1]],
    quiet:['Tôt après l’ouverture des expositions du samedi au mercredi.','بعد فتح المعارض بوقت قصير من السبت إلى الأربعاء.'],
    fare:['Quartier libre · expo 25/30 SAR','الحي مجاني · المعرض 25 أو 30 ريالًا'],
    sources:[hiraVisitorCenter]
  }),
  hiraCave:visitCondition('hike',{
    hours:['Sentier annoncé ouvert 24 h/24. Confirmez l’accès le jour même.','المسار معلن على مدار الساعة. تحقّقوا من الوصول يوم الزيارة.'],
    sources:[hiraVisitorCenter]
  }),
  quranMuseum:visitCondition('venue',{
    hours:hiraMuseumSchedule,
    quiet:['À l’ouverture du samedi au mercredi.','عند الفتح من السبت إلى الأربعاء.'],
    fare:['25/30 SAR selon la catégorie','25 أو 30 ريالًا حسب الفئة'],
    sources:[hiraVisitorCenter]
  }),
  thawr:visitCondition('venue',{
    hours:['Horaires des espaces du quartier à confirmer.','تحقّقوا من مواعيد مرافق الحي.'],
    quiet:visitNoQuiet,quietKind:'unknown'
  }),
  thawrCave:visitCondition('hike'),
  mina:visitCondition('exterior',{
    hours:['Hors Hajj, voies publiques selon ouverture.','خارج الحج، تُستخدم الطرق العامة المفتوحة.'],
    audience:['Voies publiques. Campements soumis aux règles du Hajj.','الطرق العامة متاحة. للمخيّمات ضوابط الحج.']
  }),
  bayah:visitCondition('mosque',{
    hours:['Façade en journée hors restrictions. Intérieur à confirmer.','الواجهة نهارًا حين يُسمح بالوصول. تحقّقوا من فتح الداخل.'],
    quiet:visitMorningQuiet
  }),
  arafat:visitCondition('exterior',{
    hours:['En journée, hors restrictions liées au Hajj.','نهارًا خارج القيود المرتبطة بالحج.']
  }),
  muzdalifah:visitCondition('exterior',{
    hours:['Abords en journée. Intérieur selon l’ouverture de la mosquée.','المحيط نهارًا. الدخول بحسب فتح المسجد.'],
    audience:['Abords mixtes. Conditions de la salle de prière à vérifier.','المحيط للنساء والرجال. تحقّقوا من شروط دخول المصلّى.']
  }),
  hudaybiyyah:visitCondition('mosque',{
    hours:['Halte extérieure en journée. Intérieur à confirmer.','التوقف الخارجي نهارًا. تحقّقوا من إمكانية الدخول.'],
    quiet:visitMorningQuiet
  }),
  babMakkah:visitCondition('exterior',{
    hours:['Ruelles publiques en accès libre. Commerces selon leur ouverture.','الأزقة العامة في دخول حرّ. المحلات بحسب أوقات فتحها.'],
    quiet:['Pour la balade, matin en semaine. Pour les souks, vérifier les ouvertures.','للتجوّل، صباح أيام العمل. تحقّقوا من مواعيد الأسواق.']
  }),
  shafii:visitCondition('mosque'),
  nassif:visitCondition('venue',{
    hours:['Façade en accès libre. Visite intérieure indiquée 17 h–23 h par Mzar, à confirmer.','الواجهة متاحة. تذكر منصة مزار 17:00–23:00 لزيارة الداخل، تحقّقوا منها.'],
    quiet:['À l’ouverture un jour de semaine si l’intérieur est accessible.','عند الفتح في أحد أيام العمل إذا كانت الزيارة الداخلية متاحة.'],
    audience:['Place mixte. Conditions de la visite intérieure à confirmer.','الساحة للنساء والرجال. تحقّقوا من شروط زيارة الداخل.'],
    sources:[[['Horaires indicatifs · Mzar','مواعيد إرشادية · مزار'],'https://www.mzar.sa/en/places/nassif-house']]
  }),
  teamlab:visitCondition('venue',{
    hours:['Fermé depuis le 16 novembre 2026 selon l’exploitant. Réouverture à confirmer.','مغلق منذ 16 نوفمبر 2026 بحسب المشغّل. تحقّقوا من إعادة الافتتاح.'],
    quiet:['À vérifier après la réouverture.','يُراجع بعد إعادة الافتتاح.'],quietKind:'unknown'
  }),
  tayebat:visitCondition('venue',{
    hours:['Sam.–jeu. 8 h–12 h et 17 h–21 h indiqués. Vendredi fermé. À confirmer.','السبت–الخميس 08:00–12:00 و17:00–21:00 بحسب المصدر. الجمعة مغلق. يُرجى التأكيد.'],
    fare:['80 SAR indiqués · à confirmer','80 ريالًا بحسب المصدر · يحتاج تأكيدًا'],
    sources:[[['Horaires et prix indicatifs · Roavina','الساعات والأسعار الإرشادية · روفينا'],'https://roavina.com/fr/arabie-saoudite/djeddah/musee-municipal-al-tayibat-de-la-civilisation-internationale']]
  }),
  islamicArts:visitCondition('venue',{
    hours:['Sam.–jeu. 10 h–22 h · ven. 17 h–23 h affichées par le musée.','السبت–الخميس 10:00–22:00 · الجمعة 17:00–23:00 بحسب المتحف.'],
    quiet:['À l’ouverture du dimanche au jeudi, après confirmation.','عند الفتح من الأحد إلى الخميس بعد التأكيد.'],
    sources:[[['Horaires et contact du musée','المواعيد والاتصال بالمتحف'],'https://www.iarts.sa/en/contactus']]
  }),
  corniche:visitCondition('exterior',{
    hours:['Promenade publique. Horaires propres aux activités.','الممشى عام. للأنشطة مواعيد مختلفة.'],
    quiet:['Matin en semaine, avant les sorties du soir.','صباح أيام العمل قبل الخروج المسائي.']
  }),
  rahma:visitCondition('mosque',{
    hours:['Extérieur libre. Salle de prière selon l’ouverture.','المشاهدة من الخارج متاحة. دخول المصلى بحسب فتحه.'],
    quiet:['Pour l’extérieur, matin en semaine avant le coucher du soleil.','لمشاهدة الخارج، صباح أيام العمل قبل وقت الغروب.']
  }),
  aquarium:visitCondition('venue',{
    hours:['Aquarium 10 h–23 h affiché. Vérifiez horaires et places des spectacles le jour choisi.','الأكواريوم 10:00–23:00 بحسب الموقع. تحقّقوا من أوقات العروض والأماكن في يوم الزيارة.'],
    quiet:['À l’ouverture en semaine, avant les spectacles du soir.','عند الفتح في أيام العمل قبل العروض المسائية.'],
    sources:[[['Programme de l’aquarium','جدول الأكواريوم'],'https://fakiehaquarium.com/']]
  }),
  baylasun:visitCondition('exterior',{
    hours:['Activités selon leur programme. Vérifiez l’entrée du véhicule à KAEC.','مواعيد الأنشطة حسب برنامجها. تحقّقوا من دخول المركبة إلى المدينة الاقتصادية.'],
    audience:['Ville et marina en famille. Conditions propres aux plages et activités privées.','المدينة والمارينا للعائلات. شروط خاصة للشواطئ والأنشطة الخاصة.'],
    sources:[[['Enregistrement d’accès à KAEC','التسجيل للدخول إلى المدينة الاقتصادية'],'https://www.kaec.net/register-2/']]
  }),
  rabigh:visitCondition('exterior',{
    hours:['Promenade publique selon les accès ouverts.','الممشى العام بحسب المداخل المفتوحة.']
  }),
  yanbu:visitCondition('exterior',{
    hours:['Rues publiques en accès libre. Maisons et musées selon leur programme.','الأزقة العامة في دخول حرّ. للبيوت والمتاحف مواعيدها.'],
    quiet:['Matin en semaine pour les ruelles. Confirmez les animations et visites.','صباح أيام العمل للأزقة. تحقّقوا من الفعاليات والزيارات.']
  }),
  jeddahAirport:visitCondition('airport')
};

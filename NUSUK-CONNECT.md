# Rafik Omra V2 — Nusuk Connect
État de la vérification publique : 23 décembre 2026.

## Sources officielles et accès
- Le guide public Nusuk annonce 59 services particuliers et professionnels : https://www.nusuk.sa/en/services/
- La présentation générale couvre permis, certificats, voyages, visites, spiritualité et assistance : https://www.nusuk.sa/en/about/
- Rawdah : https://www.nusuk.sa/en/rawdah/ ; confirmation entre H-48 et H-2, selon la FAQ officielle, arrivée H-30 minutes, code officiel requis.
- Permis Omra, Rawdah et consultation : https://www.nusuk.sa/en/service/umrah-permit/ ; https://www.nusuk.sa/en/service/rawdah-permit/ ; https://www.nusuk.sa/en/service/view-permits/
- Cartes, Mutawwif et affluence : https://www.nusuk.sa/en/service/nusuk-maps/ ; https://www.nusuk.sa/en/service/digital-mutawwif/ ; https://www.nusuk.sa/fr/service/prayer-crowd/
- Exploration : https://www.nusuk.sa/fr/service/tours/ et https://www.nusuk.sa/fr/discover/ ; fiches publiques, offres et disponibilités à consulter dans Nusuk. Les chiffres des pages institutionnelles diffèrent (plus de 100 programmes sur la fiche, plus de 400 sur la présentation) ; aucun chiffre n'est utilisé comme stock de prestations.
- Données ouvertes : https://www.nusuk.sa/en/statistics/ — statistiques agrégées, données mensuelles de permis, portail national. Pas de données individuelles ni de créneaux en temps réel accessibles par ce canal.
- Demande officielle d'API open data : https://my.gov.sa/en/services/2531944 ; https://haj.gov.sa/en/Open-Data. Demande après connexion au ministère. Ce mécanisme ne garantit pas l'accès aux permis individuels.
- Plateformes professionnelles : https://www.nusuk.sa/en/platforms/ ; https://www.nusuk.sa/en/business/ — Nusuk Masar vise les opérateurs habilités. Aucun contrat, documentation publique, OAuth ou API transactionnelle pour une application indépendante de pèlerin n'a été identifié.
- Conditions : https://www.nusuk.sa/en/terms/. Aucun appel aux endpoints privés, aucun usage des cookies ou identifiants Nusuk. Les liens pointent vers des fiches, dont certaines demandent ensuite l'application Nusuk. Le lien officiel de téléchargement est https://onelink.to/nusukportal1. Aucun deep link vers un écran authentifié n'est présumé.

## Implémentation
- Répertoire de 22 entrées vérifiées (19 services/parcours + 3 ressources générales) avec recherche FR/AR et liens vers le guide complet. Il s'agit d'un répertoire de fiches, sans récupération des stocks ni des tarifs. Huit suggestions Rafik de lieux, champ libre pour une sortie Nusuk, heure saoudienne et durée. Les sorties ajoutées sont personnelles.
- Import de capture via Tesseract.js 7.0.0 et Tesseract.js Core 7, exécuté dans un worker local avec modèles eng/fra/ara. Les fichiers sont distribués avec l'application ; aucune image, OCR, QR ou donnée d'identité envoyés à un serveur ni conservés. Le résultat extrait est éphémère, type et créneau sont validés par l'utilisateur. Dates ambiguës ou multiples requièrent saisie. Calendrier grégorien ; les dates hégiriennes ne sont pas converties. Le stockage local ne conserve que les champs sélectionnés ; il n'est pas chiffré, il reste sur le navigateur du téléphone.
- La clé existante des sept voyageurs est conservée. Les excursions ont une clé locale séparée. Les créneaux et sorties s'affichent dans le programme familial de Rafik et signalent les conflits indicatifs. Pas de modification des données de voyage existantes, pas de synchronisation avec Nusuk ni entre téléphones.
- Rappels ICS avec horaires convertis d'Asia/Riyadh en UTC, confirmation Rawdah H-48/H-6, QR H-2 et arrivée H-30 min, excursion H-1. Import manuel et compatibilité des alarmes selon l'agenda. Aucun push Nusuk. La présence n'est jamais confirmée automatiquement.
- Cache PWA v51 inclut les moteurs et modèles OCR (environ 9 Mo en supplément). Préparer le guide en ligne, puis utilisation locale hors connexion. Les fiches externes et les réservations exigent Internet.
- Les bibliothèques ont été récupérées des distributions npm locales ; licences Apache 2.0 dans vendor/ocr. Modèles tessdata_best quantifiés (tesseract.js-data 4.0.0_best_int), projets https://github.com/naptha/tesseract.js et https://github.com/tesseract-ocr/tessdata_best.

## Suite technique avec autorisation du ministère
1. Demander un accès documenté aux données de lieux, catalogue, horaires et affluence ; préciser droits de réutilisation, fréquence, schémas et quotas.
2. Pour les permis individuels, demander séparément si un programme partenaire autorise un OAuth délégué, accès lecture seule, révocation, sandbox et scope strict. Ne jamais collecter le mot de passe Nusuk.
3. Exiger confirmation explicite de l'usage des données, tests contractuels et audit de confidentialité avant activation. Actuellement aucune intégration API ne peut être déclarée opérationnelle.

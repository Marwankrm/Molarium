window.DISCIPLINES = window.DISCIPLINES || [];
// Choix de la couronne et de la technique.
var CPP_CHOIX = {
  titre: "Quelle couronne et quelle technique ?", court: "Choix couronne et technique", icone: "tooth",
  intro: "Trois façons de poser une couronne pédiatrique préformée (CPP) sur une dent temporaire. **La technique de Hall ne s'applique qu'à la couronne métallique.**",
  table: {
    cols: ["", "Métallique : conventionnelle", "Métallique : technique de Hall", "Zircone (céramique)"],
    rows: [
      ["**Anesthésie**", "Oui", "**Non**", "Oui"],
      ["**Carie**", "Retirée (et pulpe traitée si besoin)", "**Laissée en place**, scellée sous la couronne", "Retirée (et pulpe traitée si besoin)"],
      ["**Préparation de la dent**", "Réduction occlusale d'environ 1,5 mm, proximale minime", "**Aucune** (séparateurs si les contacts sont serrés)", "Plus importante : environ 2 mm en occlusal, 0,5 à 1 mm en vestibulaire"],
      ["**Adaptation de la couronne**", "Découpe et sertissage possibles", "Choix de la taille, pas de découpe", "**Ni découpe ni sertissage** : choix de la taille seul"],
      ["**Esthétique**", "Faible", "Faible", "**Très bonne**, stable dans le temps"],
      ["**Avantages**", "Fiable à long terme, indications larges", "Rapide, sans anesthésie, préféré des enfants et des parents (EAPD)", "Esthétique, très résistante à la fracture"],
      ["**Limites**", "Anesthésie et préparation, nickel (allergie)", "Pas si pulpite, nécrose ou pathologie péri-apicale ; surocclusion passagère", "Plus chère, préparation, isolation sèche, retouches impossibles"]
    ]
  }
};
// Contrôles à prévoir après un traumatisme (IADT 2020).
var TRAUMA_SUIVI = {
  titre: "Contrôles à prévoir selon le traumatisme", court: "Calendrier des contrôles", icone: "tooth",
  intro: "Calendrier proposé par l'IADT 2020. **S** = dépose de la contention. Si une lésion des tissus durs s'associe à une luxation, on suit le calendrier de la luxation. Les durées de contention figurent dans les étapes. **Luxations de dent permanente** : l'AAE 2026 propose un suivi un peu plus soutenu (2 semaines, 4 semaines, 6-8 semaines, 3 mois, 6 mois, 1 an, puis chaque année pendant au moins 5 ans), y compris pour la commotion et la subluxation (calendrier IADT : voir le tableau).",
  table: {
    cols: ["Traumatisme", "Dent temporaire", "Dent permanente immature"],
    rows: [
      ["**Fêlure ou fracture de l'émail**", "Aucun suivi", "Fêlure seule : aucun suivi. Fracture de l'émail : 6-8 semaines, 1 an"],
      ["**Fracture émail-dentine** (sans exposition pulpaire)", "6-8 semaines", "6-8 semaines, 1 an"],
      ["**Fracture avec exposition pulpaire**", "1 semaine, 6-8 semaines, 1 an", "6-8 semaines, 3 mois, 6 mois, 1 an"],
      ["**Fracture corono-radiculaire**", "1 semaine, 6-8 semaines, 1 an", "1 semaine, 6-8 semaines, 3 mois, 6 mois, 1 an, puis chaque année pendant au moins 5 ans"],
      ["**Fracture radiculaire**", "1 semaine, 6-8 semaines, 1 an. Si contention : 4 semaines (S), 8 semaines, 1 an", "4 semaines (S), 6-8 semaines, 4 mois, 6 mois, 1 an, puis chaque année pendant au moins 5 ans. Si fracture cervicale, S à 4 mois"],
      ["**Fracture alvéolaire**", "1 semaine, 4 semaines (S), 8 semaines, 1 an, puis contrôle vers 6 ans", "4 semaines (S), 6-8 semaines, 4 mois, 6 mois, 1 an, puis chaque année pendant au moins 5 ans"],
      ["**Commotion**", "1 semaine, 6-8 semaines", "4 semaines, 1 an"],
      ["**Subluxation**", "1 semaine, 6-8 semaines", "2 semaines (S si contention), 12 semaines, 6 mois, 1 an"],
      ["**Extrusion**", "1 semaine, 6-8 semaines, 1 an", "2 semaines (S), 4 semaines, 8 semaines, 12 semaines, 6 mois, 1 an, puis chaque année pendant au moins 5 ans"],
      ["**Luxation latérale**", "1 semaine, 6-8 semaines, 6 mois, 1 an. Si contention : 4 semaines (S), 8 semaines, 6 mois, 1 an", "2 semaines, 4 semaines (S), 8 semaines, 12 semaines, 6 mois, 1 an, puis chaque année pendant au moins 5 ans"],
      ["**Intrusion**", "1 semaine, 6-8 semaines, 6 mois, 1 an ; contrôle vers 6 ans si intrusion sévère", "2 semaines, 4 semaines (S), 8 semaines, 12 semaines, 6 mois, 1 an, puis chaque année pendant au moins 5 ans"],
      ["**Avulsion**", "6-8 semaines, puis contrôle vers 6 ans (suivi de la dent permanente)", "Dent réimplantée à apex ouvert : 2 semaines (S), 1, 2, 3 et 6 mois, 1 an, puis chaque année pendant au moins 5 ans"]
    ]
  }
};
// Choix du matériau de scellement parmi les produits du service.
var SEAL_CHOIX = {
  titre: "Quel matériau de scellement parmi ceux du service ?", court: "Choix du matériau", icone: "tooth",
  intro: "Les produits du service ne sont **pas tous prévus pour sceller des sillons**. Seuls **Tetric EvoFlow** (composite fluide) et **Fuji Triage** (verre ionomère) sont retenus.",
  table: {
    cols: ["Produit du service", "Type", "Pour le scellement de sillons"],
    rows: [
      ["**Tetric EvoFlow** (Ivoclar)", "Composite fluide", "**Retenu (option A)** : la notice de son successeur Evetric Flow cite le scellement étendu des sillons, **champ sec obligatoire** ; notice du Tetric EvoFlow du service à vérifier"],
      ["**Fuji Triage** (GC), capsule", "Verre ionomère à prise rapide", "**Retenu (option B)** : « protection des sillons » dans ses indications ; tolère l'humidité ; photopolymérisable"],
      ["SDR flow+ (Dentsply Sirona)", "Composite fluide bulk fill", "**Non adapté** : indiqué comme base en classes I et II, en couches de 4 mm à recouvrir"],
      ["EQUIA Forte HT Fil + Coat (GC)", "Verre hybride de restauration", "**Non prévu** : restauration des classes I, II et V"],
      ["Ionofil Molar AC (VOCO)", "Verre ionomère de restauration", "**Non prévu** : restauration (classe V, dents temporaires, classe II sans contrainte)"],
      ["Fuji II LC (GC)", "Verre ionomère modifié par résine", "**Non prévu** : restauration des classes III et V"]
    ]
  }
};
// Repères d'usage du dentifrice fluoré : HAS, novembre 2026 (tableau 6 de la synthèse et §5.5.1 de l'argumentaire).
var PREV_DENTIFRICE = {
  titre: "Dentifrice fluoré : concentration et quantité (HAS 2026)", court: "Dentifrice fluoré par âge", icone: "tooth",
  intro: "Brossage **deux fois par jour, dont le soir**. Le dentifrice fluoré est la référence : **les dentifrices sans fluor ne sont pas recommandés** comme substituts.",
  table: {
    cols: ["Âge", "Concentration", "Quantité et précautions"],
    rows: [
      ["**Premières dents à 2 ans**", "1 000 ppm", "**Grain de riz** ; brossage **réalisé ou supervisé par un adulte**"],
      ["**2 à 6 ans**", "Au moins 1 000 ppm (adapter si besoin au risque carieux)", "**Petit pois** ; brossage réalisé par un adulte et complété par l'enfant ; limiter l'ingestion"],
      ["**Après 6 ans et adulte**", "Environ 1 450 ppm", "Deux brossages par jour ; au-delà de 1 450 ppm, le gain est incertain (risque de fluorose chez le jeune enfant)"]
    ]
  }
};
window.DISCIPLINES.push({
  id: "pedodontie",
  ordre: 7,
  nom: "Odontologie pédiatrique",
  sigle: "PE",
  couleur: "#c2255c",
  description: "Soins de l'enfant : prévention de la carie (séance de prévention, séance de prophylaxie, HAS 2026), MEOPA, couronnes pédiatriques préformées (technique conventionnelle et technique de Hall), pulpotomie, scellement de sillons, traumatologie en urgence (dent temporaire et dent permanente immature).",
  protocoles: [
    {
      id: "seance-prevention",
      titre: "Séance de prévention de la carie chez l'enfant",
      resume: "Séance d'éducation et de conseils aux parents et à l'enfant : alimentation, brossage matin et soir, dentifrice fluoré adapté à l'âge, mesures fluorées et scellements selon le risque, suivi. Recommandation HAS de novembre 2026.",
      duree: "Séance sans soin invasif",
      niveau: "Tous niveaux",
      statut: "brouillon",
      annexes: [PREV_DENTIFRICE],
      sourceType: "Recommandation HAS « Évaluation des stratégies de prévention de la carie dentaire » (novembre 2026) + repères OMS 2022 et EAPD 2019 cités par la HAS – à valider par le service",
      maj: "2026-12",
      indications: [
        "**Tout enfant** : socle commun de prévention (alimentation, brossage fluoré, suivi)",
        { t: "**Quand**", sub: [
          "**Premier contact préventif dès la première année** ou à l'éruption des premières dents, avec les parents, sans attendre une douleur ou une lésion ; il **ne remplace pas** l'examen bucco-dentaire systématique à **3 ans**",
          "Suivi **au moins annuel** chez l'enfant et l'adolescent (« M'T dents tous les ans ! »), à adapter au risque individuel",
          "Suivi **plus rapproché** si risque carieux élevé ou vulnérabilités cumulées"
        ] },
        { t: "**Prévention renforcée** (risque carieux élevé ou besoins particuliers)", sub: [
          "Antécédents carieux, prises sucrées répétées, brossage insuffisant, dentifrice fluoré peu ou pas utilisé",
          "Sécheresse buccale, maladie chronique, médicaments, handicap, précarité, difficultés d'accès aux soins"
        ] },
        "**Femmes enceintes et jeunes parents** : aborder la santé orale dès le début de la grossesse, puis régulièrement"
      ],
      contreIndications: [
        "Pas de contre-indication à la prévention ; **un soin ne doit pas être retardé** : toute lésion repérée appelle une prise en charge concrète (dépistage sans accès aux soins = efficacité limitée)",
        "**Le suivi orthodontique ne remplace pas** le suivi de prévention"
      ],
      materiel: [
        "Brosse à dents adaptée à l'âge (manuelle ou électrique), mâchoire ou typodont pour la démonstration",
        "Échantillons ou exemples de dentifrices fluorés (1 000 ppm et 1 450 ppm)",
        "Support écrit pour les parents (alimentation, brossage, dentifrice) et carnet ou invitation M'T dents",
        "Si risque élevé : **vernis fluoré** ([Duraphat](#/materiaux/duraphat-colgate), indiqué pour la prévention des caries) et matériel de scellement [[à préciser]]",
        "Révélateur de plaque si le service en dispose [[à préciser]]"
      ],
      alertes: [
        "**Dentifrice fluoré obligatoire** : un dentifrice sans fluor ne remplace pas le fluoré (HAS).",
        "**Quantité selon l'âge** pour limiter l'ingestion et la **fluorose** : grain de riz jusqu'à 2 ans, petit pois de 2 à 6 ans (voir [l'annexe](#annexe-0)).",
        "**Ne pas culpabiliser** les parents : adapter les conseils aux conditions de vie et à la situation de la famille.",
        "**Le premier contact préventif n'est pas l'examen bucco-dentaire** : il ne remplace pas celui de 3 ans.",
        "**L'absence de douleur ne signifie pas l'absence de carie** ni de risque.",
        "**Fluor par comprimés ou gouttes** : sur prescription seulement, après bilan des apports fluorés, pour éviter le cumul (ANSM 2025 : pas avant 6 mois).",
        "Le **xylitol seul** n'est pas recommandé (effet préventif insuffisant)."
      ],
      etapes: [
        { cas: "Pour tous les enfants", titre: "Temps 1 – Accueil et évaluation du risque", details: [
          { t: "**Accueillir** l'enfant et ses parents, sans culpabiliser", sub: ["Adapter les mots au niveau de compréhension et aux conditions de vie de la famille"] },
          { t: "**Repérer les facteurs de risque** à l'interrogatoire", sub: ["Prises sucrées répétées, boissons sucrées, biberon la nuit", "Fréquence et qualité du brossage, qui brosse", "Usage du dentifrice fluoré (lequel, quelle quantité)", "Antécédents carieux (enfant, fratrie, parents)", "Sécheresse buccale, maladie chronique, médicaments"] },
          { t: "**Faire le point sur le fluor**", sub: ["Dentifrice, éventuelle prescription de comprimés ou de gouttes : éviter le cumul des sources"] },
          { t: "**Examiner**", sub: ["Plaque, gencive, lésions initiales ou cavitaires", "Toute lésion repérée : prévoir une prise en charge concrète (soins)"] },
          { t: "**Classer le risque** carieux (faible ou élevé) pour adapter la suite", sub: ["Il détermine les mesures du temps 5 et la fréquence du suivi"] }
        ], validation: "l'évaluation du risque" },
        { cas: "Pour tous les enfants", titre: "Temps 2 – Alimentation", details: [
          { t: "**Cible principale : les prises répétées de sucres en dehors des repas**", sub: ["Limiter le grignotage", "Réduire la quantité et la fréquence des sucres libres"] },
          { t: "**Boissons sucrées**", sub: ["Limiter les prises répétées (sodas, jus, sirops)", "Privilégier l'eau entre les repas (conseil usuel)"] },
          { t: "**La nuit**", sub: ["Pas de biberon la nuit ni d'eau sucrée ou de boisson sucrée au coucher"] },
          { t: "**Rester réaliste**", sub: ["Conseils adaptés aux conditions de vie de la famille ; ne pas faire peser sur elle seule l'environnement alimentaire"] }
        ] },
        { cas: "Pour tous les enfants", titre: "Temps 3 – Brossage matin et soir", details: [
          { t: "**Deux fois par jour, matin et soir** (le brossage du soir est indispensable)", sub: ["Commencer dès les premières dents, autour de la première année"] },
          { t: "**Qui brosse**", sub: ["Jeune enfant : un adulte réalise ou supervise le brossage", "2 à 6 ans : brossage réalisé par un adulte et complété par l'enfant"] },
          { t: "**Brosse**", sub: ["Manuelle ou électrique, adaptée à l'âge et aux capacités de l'enfant", "L'essentiel est un brossage régulier, de durée suffisante et de bonne qualité"] },
          { t: "**Montrer le geste**", sub: ["Démonstration sur la mâchoire puis dans la bouche de l'enfant", "Faire refaire le geste par le parent puis par l'enfant"] },
          { t: "**Après le brossage**", sub: ["Recracher l'excès de dentifrice", "Enfant qui ne sait pas cracher : quantité réduite"] }
        ], materiel: ["brosse à dents", "mâchoire ou typodont"], validation: "la démonstration du brossage" },
        { cas: "Pour tous les enfants", titre: "Temps 4 – Dentifrice fluoré adapté à l'âge", details: [
          { t: "**Concentration et quantité selon l'âge** (voir [l'annexe](#annexe-0))", sub: ["Premières dents à 2 ans : 1 000 ppm, grain de riz", "2 à 6 ans : au moins 1 000 ppm, petit pois", "Après 6 ans : environ 1 450 ppm"] },
          { t: "**Limiter l'ingestion**", sub: ["Surveiller le brossage du jeune enfant", "Éviter à la fois le sous-dosage (moins efficace) et l'excès (fluorose)"] },
          { t: "**Dentifrice sans fluor**", sub: ["Non recommandé comme substitut"] }
        ] },
        { cas: "Si risque carieux élevé ou besoins particuliers", titre: "Temps 5 – Mesures professionnelles selon le risque", details: [
          { t: "**Vernis fluoré**", sub: ["Dents temporaires et permanentes", "2 à 4 fois par an, à 3 à 6 mois d'intervalle, en complément du dentifrice", "Produit pour la prévention des caries : Duraphat (voir [la séance de prophylaxie](#/pedodontie/seance-prophylaxie))"] },
          { t: "**Gel fluoré ou bain de bouche**", sub: ["À partir de 6 ans seulement, selon le risque", "Capacité à recracher nécessaire (gel déconseillé avant 6 ans)"] },
          { t: "**Scellement des sillons** (résine) des molaires permanentes", sub: ["Autour de 6 et 12 ans, à l'éruption des molaires ; en priorité si risque élevé", "Peut être associé au vernis fluoré (voir [la fiche Scellement de sillons](#/pedodontie/scellement-sillons))"] },
          { t: "**Lésions actives difficiles à soigner**", sub: ["Fluorure diamine d'argent, couronne préformée avec la technique de Hall sur molaires temporaires (voir [la fiche Couronne pédiatrique préformée](#/pedodontie/couronne-pediatrique-preformee))", "Informer de la coloration noire due au fluorure diamine d'argent"] }
        ], materiel: ["vernis fluoré Duraphat", "matériel de scellement"] },
        { cas: "Pour terminer (tous les enfants)", titre: "Temps 6 – Conclure et organiser le suivi", details: [
          { t: "**Rappeler les trois messages**", sub: ["Se brosser les dents deux fois par jour, dont le soir", "Utiliser un dentifrice fluoré adapté à l'âge", "Limiter les aliments sucrés et le grignotage"] },
          { t: "**Vérifier la compréhension**", sub: ["Faire reformuler les messages aux parents et à l'enfant"] },
          { t: "**Planifier le suivi**", sub: ["Au moins un rendez-vous par an (M'T dents tous les ans !)", "Plus rapproché si risque élevé ; vernis tous les 3 à 6 mois si indiqué", "Examen bucco-dentaire à 3 ans pour tout enfant"] },
          { t: "**Remettre le support écrit** aux parents", sub: ["Noter dans le dossier : risque, conseils donnés, orientations"] }
        ] }
      ],
      suivi: [
        "**Revoir au moins une fois par an** (M'T dents tous les ans !), plus souvent si le risque est élevé",
        "**Réévaluer le risque** à chaque visite et à chaque changement (santé, médicaments, famille, accès aux soins)",
        "Vernis fluoré : **tous les 3 à 6 mois** si indiqué ; **contrôler la rétention des scellements** à chaque visite",
        "Relancer les familles en **rupture de suivi**"
      ],
      consignes: [
        "**Brosser les dents deux fois par jour**, matin et soir, avec un dentifrice fluoré adapté à l'âge.",
        "**Grain de riz** jusqu'à 2 ans, **petit pois** de 2 à 6 ans : un adulte brosse ou surveille.",
        "**Limiter le grignotage** et les boissons sucrées ; **pas de biberon ni de boisson sucrée la nuit**.",
        "**Le dernier brossage du soir** est le plus important : rien à manger ensuite, sauf de l'eau.",
        "**Venir au rendez-vous de contrôle chaque année**, même sans douleur.",
        "**Consulter** devant une tache, une douleur ou une dent abîmée."
      ],
      complications: [
        "**Fluorose** si le jeune enfant avale trop de dentifrice fluoré : respecter la quantité par âge et surveiller le brossage",
        "**Sous-dosage** (dentifrice trop peu fluoré ou en quantité insuffisante) : protection moindre",
        "**Coloration noire des lésions** après fluorure diamine d'argent : prévenir les parents avant"
      ],
      erreurs: [
        "Conseiller un **dentifrice sans fluor**",
        "Laisser le jeune enfant se brosser **seul** ou avec **trop de dentifrice**",
        "**Culpabiliser** les parents",
        "Se contenter de **conseils** devant une lésion qui demande un soin",
        "Penser que le suivi orthodontique remplace le **suivi de prévention**",
        "Prescrire du **fluor systémique** sans bilan des autres apports en fluor",
        "Oublier le **brossage du soir** et le biberon sucré de la nuit"
      ],
      references: [
        "[HAS – Évaluation des stratégies de prévention de la carie dentaire : recommandation de santé publique (novembre 2026)](https://www.has-sante.fr/jcms/p_4607035/fr/evaluation-des-strategies-de-prevention-de-la-carie-dentaire-recommandation-sante-publique) ; [synthèse](https://www.has-sante.fr/jcms/p_4607036/fr/evaluation-des-strategies-de-prevention-de-la-carie-dentaire-synthese)",
        "[HAS – Caries dentaires : une prévention commune, à adapter aux réalités de chacun (communiqué, 23 novembre 2026)](https://www.has-sante.fr/jcms/p_4615813/fr/caries-dentaires-une-prevention-commune-a-adapter-aux-realites-de-chacun)",
        "Repères sur le vernis fluoré et le scellement (OMS 2022) et sur les concentrations de dentifrice (EAPD 2019) : cités par la HAS, non relus à la source.",
        "Le texte HAS 2026 était « en cours de relecture typographique » : le tableau 6 de la synthèse (concentrations par âge) est retenu ; un passage de l'argumentaire parle de « ≤ 1 000 ppm » pour les enfants."
      ]
    },
    {
      id: "seance-prophylaxie",
      titre: "Séance de prophylaxie chez l'enfant : détartrage, polissage et vernis fluoré",
      resume: "Séance préventive de l'enfant et de l'adolescent en trois gestes : détartrage supra-gingival, déplaquage et polissage, puis vernis fluoré quand le risque carieux le justifie, avec motivation à l'hygiène des parents et de l'enfant.",
      duree: "1 séance",
      niveau: "Étudiant encadré",
      statut: "brouillon",
      sourceType: "Recommandations HAS 2026 (prévention de la carie, antibiotiques) et HAS 2024 (endocardite) + guideline EFP S3 2020 + RCP Duraphat et notice Profluorid Varnish – à valider par le service",
      maj: "2026-12",
      indications: [
        { t: "**Détartrage et polissage**", sub: ["Plaque et tartre supra-gingivaux, gingivite (fréquente autour des appareils orthodontiques)", "Contrôle professionnel de la plaque et motivation à l'hygiène chez l'enfant et l'adolescent"] },
        { t: "**Vernis fluoré** : selon le risque carieux", sub: [
          "Enfants et adolescents à **risque carieux élevé** ou à besoins particuliers : sur dents temporaires et permanentes, **2 à 4 fois par an**, à 3 à 6 mois d'intervalle (HAS 2026)",
          "Prévention des caries récidivantes (marges de restaurations), des caries des sillons, de la décalcification autour des appareils orthodontiques",
          "Hypersensibilité dentinaire (indication du vernis Duraphat)"
        ] }
      ],
      contreIndications: [
        "**Parodontite** (rare chez l'enfant) ou gingivite sévère : la séance de prophylaxie ne la remplace pas ; avis du senior (voir [l'examen parodontal](#/parodontologie/examen-parodontal))",
        { t: "**Vernis fluoré** : contre-indications (RCP Duraphat, notice Profluorid Varnish)", sub: ["Hypersensibilité au fluorure de sodium ou à la **colophane**", "**Gingivite ulcérative**, **stomatite**, inflammation ulcérante de la muqueuse", "**Asthme bronchique** (contre-indication du Duraphat ; dyspnée rare chez l'enfant asthmatique avec des vernis comparables)", "Grossesse et allaitement : déconseillé pour le Duraphat (33,8 % d'éthanol)"] }
      ],
      materiel: [
        "Détartreur ultrasonique **Satelec** (pièce à main **Newtron Slim**) et inserts ; curettes manuelles",
        "**Révélateur de plaque**",
        "Cupule ou brossette et **pâte à polir** : [CleanPolish (Kerr)](#/materiaux/cleanpolish-kerr), pâte à polir à la pierre ponce (composition à confirmer sur la notice Kerr) ; bandelettes ou fil pour les faces proximales ; aéropolisseur si le service en dispose [[à préciser]]",
        "**Vernis fluoré**, 5 % de fluorure de sodium (22 600 ppm de fluor) : [Duraphat 50 mg/mL (Colgate)](#/materiaux/duraphat-colgate) ou [Profluorid Varnish SingleDose 0,40 mL (VOCO)](#/materiaux/profluorid-varnish-voco) : les deux sont disponibles au service ; petit pinceau, sonde ou tampon, pompe à air ou coton",
        "Brosse à dents, brossettes interdentaires ou fil pour la démonstration d'hygiène"
      ],
      alertes: [
        { t: "**Antibioprophylaxie** : à vérifier à l'anamnèse avant le détartrage", sub: [
          "**Population générale** : non recommandée pour le sondage et le détartrage (HAS 2026, grade AE)",
          "**Patient à haut risque d'endocardite** : détartrage autorisé **avec antibioprophylaxie** (amoxicilline 2 g par voie orale, 1 heure avant le geste ; HAS 2024)",
          "**Risque infectieux augmenté** : au cas par cas (voir [la fiche Détartrage et polissage](#/parodontologie/detartrage-polissage) et [la fiche Antibiotiques](#/tronc-commun/antibiotiques-has-2026))"
        ] },
        { t: "**Vernis fluoré** (Duraphat : RCP ; Profluorid Varnish : notice VOCO)", sub: [
          "**Dose** (identique pour les deux) : environ **0,25 mL** en denture temporaire, **0,40 mL** en denture mixte ou permanente (Duraphat jusqu'à 0,75 mL en denture permanente) ; l'unidose Profluorid fait 0,40 mL",
          "**Fine couche** : une couche épaisse se décolle sans bénéfice",
          "**Sécher** avant d'appliquer (excès de plaque éliminé) ; le vernis tolère la salive et durcit à son contact ; **humecter** légèrement la surface traitée si besoin (Profluorid)",
          "**4 heures après l'application** : pas de brossage, pas de fil dentaire, pas d'aliment à mastiquer (liquides possibles), et pas d'alcool (Profluorid)",
          "**Le jour même** : aucun autre produit fluoré à forte concentration (gel) ; ensuite, pas de comprimés fluorés pendant plusieurs jours",
          "**Contre-indications communes** : allergie à la **colophane**, inflammation ulcérante de la gencive ou de la muqueuse ; **asthme** (contre-indication du Duraphat ; dyspnée rare chez l'enfant asthmatique avec des vernis comparables)",
          "La colophane peut gêner la **collage des composites** (Profluorid) : ne pas appliquer sur une surface à coller",
          "Éviter de traiter toute la denture chez un sujet **à jeun** (Duraphat)"
        ] },
        { t: "**Indication selon la notice du produit**", sub: [
          "**Duraphat** : prévention des caries (récidivantes, évolutives, sillons, décalcification autour des appareils d'orthodontie) et hypersensibilité dentinaire",
          "**Profluorid Varnish** : la notice cite seulement le traitement des dents hypersensibles et le scellement des tubulis dentinaires",
          "**Choix selon la notice** : prévention des caries : **Duraphat** ; hypersensibilité dentinaire : l'un ou l'autre. Utiliser Profluorid pour prévenir les caries est hors de sa notice : à voir avec le senior"
        ] },
        "**Le vernis ne remplace pas** le dentifrice fluoré ni l'hygiène quotidienne (voir [la séance de prévention de l'enfant](#/pedodontie/seance-prevention)).",
        "**Insert, puissance et polissage adaptés** pour ne pas abîmer l'émail ni les restaurations."
      ],
      etapes: [
        { titre: "Temps 1 – Accueil, anamnèse et évaluation", details: [
          { t: "**Anamnèse médicale** (avec les parents)", sub: ["Cardiopathie à risque d'endocardite, immunodépression, traitements : décider de l'**antibioprophylaxie**", "Allergies (fluor, colophane), **asthme**, grossesse ou allaitement"] },
          { t: "**Évaluer le risque carieux**", sub: ["Prises sucrées répétées, brossage, dentifrice fluoré, antécédents carieux, sécheresse buccale", "Il décide de l'application du vernis et du rythme des séances"] },
          { t: "**Examiner**", sub: ["Indices de plaque et de saignement", "Gencive, tartre, lésions initiales, restaurations", "Sondage parodontal pour écarter une parodontite"] }
        ], materiel: ["sonde parodontale"], validation: "l'indication et l'antibioprophylaxie" },
        { titre: "Temps 2 – Révélation de la plaque et motivation", details: [
          { t: "**Révéler la plaque**", sub: ["Appliquer le révélateur, montrer les zones colorées au patient (ou aux parents)"] },
          { t: "**Enseigner l'hygiène**", sub: ["Brossage matin et soir avec un dentifrice fluoré adapté à l'âge (voir [la séance de prévention](#/pedodontie/seance-prevention)), démonstration puis geste fait par l'enfant et par le parent", "Jusqu'à 6 ans, brossage réalisé par un adulte et complété par l'enfant (HAS 2026)", "Nettoyage interdentaire adapté (voir [la fiche Motivation à l'hygiène](#/parodontologie/motivation-hygiene))"] }
        ], materiel: ["révélateur de plaque", "brosse à dents", "brossettes ou fil"] },
        { titre: "Temps 3 – Détartrage", details: [
          { t: "**Détartrage supra-gingival aux ultrasons**", sub: ["Inserts et puissance adaptés, irrigation à l'eau", "Complété à la curette si besoin"] },
          { t: "**Contrôler**", sub: ["Sonde et lumière : plus de tartre ni de dépôt rugueux", "Caries cervicales, débords et restaurations inadaptées : à corriger ou à planifier"] }
        ], materiel: ["ultrasons et inserts", "curettes"] },
        { titre: "Temps 4 – Déplaquage et polissage", details: [
          { t: "**Polir les surfaces dentaires**", sub: ["Cupule ou brossette avec la pâte CleanPolish, en mouvements courts, sans échauffement", "Faces proximales : bandelettes ou fil"] },
          { t: "**Vérifier**", sub: ["Rincer, puis repasser le révélateur : plus de plaque résiduelle", "Reprendre les zones colorées"] }
        ], materiel: ["cupule ou brossette", "pâte CleanPolish", "révélateur de plaque"], validation: "le résultat du détartrage et du polissage" },
        { cas: "Si indiqué (risque carieux, orthodontie, hypersensibilité)", titre: "Temps 5 – Vernis fluoré", details: [
          { t: "**Choisir le vernis**", sub: ["Prévention des caries : Duraphat (c'est son indication)", "Hypersensibilité dentinaire : Duraphat ou Profluorid Varnish"] },
          { t: "**Préparer**", sub: ["Éliminer l'excès de plaque, sécher les dents (pompe à air ou coton), un ou deux quadrants à la fois", "Commencer par la mandibule, avant que la salive ne gêne"] },
          { t: "**Appliquer en fine couche**", sub: ["Pinceau, sonde ou tampon, par petites touches", "Sites les plus à risque : sillons, faces proximales, marges des restaurations, autour des brackets, collets sensibles", "Surfaces lisses si décalcification ou lésion évolutive ; faces linguales pas toujours nécessaires"] },
          { t: "**Respecter la dose**", sub: ["Dents de lait environ 0,25 mL, denture mixte ou permanente environ 0,40 mL (unidose Profluorid : 0,40 mL)", "Duraphat : jusqu'à 0,75 mL en denture permanente"] },
          "**Ne pas retirer** le film de vernis : il durcit au contact de la salive"
        ], materiel: ["Duraphat ou Profluorid Varnish", "pinceau ou sonde", "pompe à air ou coton"] },
        { cas: "Pour terminer", titre: "Temps 6 – Consignes et suivi", details: [
          { t: "**Consignes après le vernis**", sub: ["Pas de brossage ni d'aliments à mastiquer pendant 4 heures, liquides possibles", "Pas de gel fluoré fort ce jour-là, pas de compléments fluorés les jours suivants"] },
          { t: "**Consignes générales**", sub: ["Brossage deux fois par jour avec un dentifrice fluoré, nettoyage interdentaire", "Limiter les prises sucrées et le grignotage"] },
          { t: "**Planifier**", sub: ["Prochaine séance selon le risque : vernis tous les 3 à 6 mois si risque élevé", "Contrôle au moins annuel chez l'enfant et l'adolescent"] }
        ] }
      ],
      suivi: [
        "**Prochaine séance de prophylaxie** selon le risque carieux et parodontal ; **vernis tous les 3 à 6 mois** si le risque est élevé (HAS 2026)",
        "**Contrôle au moins annuel** chez l'enfant et l'adolescent (« M'T dents tous les ans ! »)",
        "Réévaluer le risque à chaque séance ; en cas de poches ou de saignement persistant, passer à la prise en charge parodontale"
      ],
      consignes: [
        "**Après le vernis fluoré** : ne pas brosser les dents, ne pas passer de fil dentaire et ne pas mâcher d'aliments pendant **4 heures** ; boissons et aliments liquides possibles, sans alcool.",
        "Les dents peuvent paraître jaunâtres tant que le film de vernis est en place : c'est normal ; après les 4 heures, le brossage l'élimine.",
        "**Sensibilité** possible au froid quelques jours après le détartrage ; dentifrice pour dents sensibles si besoin.",
        "**Saignement léger** possible le jour même.",
        "**Brossage matin et soir** avec un dentifrice fluoré, nettoyage entre les dents tous les jours.",
        "**Limiter** le grignotage et les boissons sucrées.",
        "Pas de compléments fluorés ni de gel fluoré fort les jours qui suivent le vernis."
      ],
      complications: [
        "**Sensibilité dentinaire** transitoire après le détartrage",
        "**Saignement** gingival léger",
        "**Réaction allergique** au vernis (colophane, fluor) ou **crise d'asthme** chez un asthmatique : motif de contre-indication",
        "**Nausées** si une grande quantité de vernis est avalée, rarement : respecter la dose",
        "Lésions de l'émail ou des restaurations par un insert ou une puissance inadaptés"
      ],
      erreurs: [
        "Détartrer sans **vérifier l'antibioprophylaxie** chez un patient à risque",
        "Faire une prophylaxie chez un patient qui a une **parodontite** non traitée",
        "Appliquer le vernis chez un **asthmatique**, en cas de **stomatite** ou d'allergie à la colophane",
        "Dépasser la **dose** de vernis, ou l'appliquer sur une dent **non séchée**, ou avec trop de plaque",
        "Oublier de dire de **ne pas brosser ni mastiquer pendant 4 heures**",
        "Détartrer sans **enseignement de l'hygiène**",
        "Compter sur le vernis à la place du **dentifrice fluoré**"
      ],
      references: [
        "[Sanz M. et al. EFP S3 guideline, J Clin Periodontol 2020 – étape 1 : contrôle professionnel de la plaque](https://pmc.ncbi.nlm.nih.gov/articles/PMC7891343/)",
        "[HAS – Évaluation des stratégies de prévention de la carie dentaire (novembre 2026)](https://www.has-sante.fr/jcms/p_4607035/fr/evaluation-des-strategies-de-prevention-de-la-carie-dentaire-recommandation-sante-publique) : vernis fluoré",
        "[HAS – Prise en charge bucco-dentaire des patients à risque d'endocardite infectieuse (2024)](https://www.has-sante.fr/jcms/p_3507982/fr/prise-en-charge-bucco-dentaire-des-patients-a-risque-d-endocardite-infectieuse-recommandations)",
        "[HAS – Prescription des antibiotiques en pratique bucco-dentaire (2026)](https://has-sante.fr/jcms/p_3525810/fr/prescription-des-antibiotiques-en-pratique-bucco-dentaire)",
        "[Base de données publique des médicaments – Duraphat 50 mg/mL, suspension dentaire (RCP)](https://base-donnees-publique.medicaments.gouv.fr/medicament/60681425/extrait) : doses, contre-indications, consignes",
        "[VOCO – Profluorid Varnish, mode d'emploi (FR)](https://www.proclinic.es/media/proclinic-es/annexes/profluorid_varnish_ifu_es_en_de_fr_it.pdf) : indications, dose, consignes, précautions",
        "La notice de la pâte CleanPolish (Kerr) n'a pas été trouvée : sa composition reste à confirmer. Les deux vernis (Duraphat et Profluorid Varnish) sont disponibles au service ; la fiche suit leurs notices."
      ]
    },
    {
      id: "meopa",
      titre: "MEOPA : sédation consciente au fauteuil",
      resume: "Mélange équimolaire oxygène et protoxyde d'azote (Kalinox 50 %/50 %) inhalé au masque pour détendre l'enfant, l'adolescent ou le patient anxieux ou handicapé pendant les soins : indications, contre-indications, préparation, déroulement, surveillance, sécurité.",
      duree: "Au moins 3 minutes d'inhalation avant le soin ; 60 minutes au plus en continu par jour",
      niveau: "Praticien formé au MEOPA ; étudiant sous sa supervision",
      statut: "brouillon",
      sourceType: "RCP Kalinox 50 %/50 % (base de données publique des médicaments, 2026) + information MACSF sur la formation – à valider par le service",
      maj: "2026-12",
      indications: [
        { t: "**Sédation pour les soins dentaires** (RCP)", sub: ["**Nourrissons, enfants et adolescents**", "**Patients anxieux**", "**Patients handicapés**"] },
        "**Analgésie de courte durée** pour un acte douloureux ou une douleur légère à modérée, chez l'adulte et l'enfant de plus d'un mois",
        "**Moins efficace avant 3 ans** : la concentration nécessaire est plus élevée chez le très jeune enfant (RCP)",
        "**Ce n'est pas une anesthésie** : à 50 %, il n'y a aucun effet anesthésique (RCP) ; l'anesthésie locale reste prévue pour les soins qui l'exigent"
      ],
      contreIndications: [
        "**Patient nécessitant une ventilation à l'oxygène pur**",
        "**Hypertension intracrânienne** ; anomalie neurologique récente et inexpliquée",
        "**Altération de la conscience** empêchant la coopération",
        { t: "**Air piégé dans le corps** (le protoxyde d'azote diffuse dans les cavités gazeuses)", sub: ["Traumatisme crânien ou maxillo-facial, pneumothorax, bulles d'emphysème, embolie gazeuse", "Plongée sous-marine récente, accident de décompression", "Chirurgie de l'oreille moyenne, de l'oreille interne ou des sinus", "Distension gazeuse abdominale", "Gaz oculaire récent (SF6, C3F8, C2F6) : au moins 3 mois et tant qu'une bulle persiste"] },
        "**Carence connue en vitamine B12 ou en folates**, non supplémentée"
      ],
      materiel: [
        "**Bouteille de MEOPA 50 %/50 %** (Kalinox) : produit et conditionnement du service [[à préciser]]",
        "**Manodétendeur-débitmètre** spécifique du mélange, à 170 bar",
        "**Masque nasal** (soins dentaires, débit continu) ou **masque naso-buccal avec valve à la demande** ; **ballon réservoir** en débit contrôlé",
        "**Système de récupération des gaz usagés** ou ventilation du local",
        "Moyens de **surveillance** et d'**urgence** du service (oxygène, aspiration) [[à préciser]]",
        "**Aide opératoire formée** : une tierce personne est recommandée"
      ],
      alertes: [
        { t: "**Prérequis (France)**", sub: [
          "**Formation spécifique** au MEOPA reconnue par l'Ordre des chirurgiens-dentistes, puis demande d'**aptitude** (attestation de formation et formation aux gestes d'urgence de moins de 5 ans)",
          "**Locaux adaptés** et personnel formé dont les connaissances sont réévaluées",
          "Le Kalinox est un **médicament** : prescription et délivrance réglementées"
        ] },
        "**Arrêter l'administration dès la perte du contact verbal** : retirer le masque et attendre le retour du contact (RCP).",
        "**Surveillance continue** du patient pendant toute l'administration ; le patient doit rester détendu, respirer normalement et répondre à des ordres simples.",
        "**Auto-administration à privilégier** : avec une valve à la demande, le patient lâche le masque s'il est trop sédaté. Le **débit continu** expose à une sédation profonde : réservé à une personne formée.",
        "**Médicaments dépresseurs du système nerveux central** (morphiniques, benzodiazépines) : risque de sédation profonde, de désaturation, de vomissements : **surveillance renforcée**.",
        "**Éviter l'hyperventilation** (mouvements anormaux).",
        "**Stockage** : jamais en dessous de 0 °C (séparation des gaz et risque d'hypoxie) ; ne pas utiliser une bouteille suspecte d'avoir gelé ; **FiO2 jamais inférieure à 21 %**.",
        "**Comburant** : aucun corps gras ni huile sur le matériel, à l'écart de toute flamme ou source d'ignition.",
        "**Protéger l'équipe** : récupération des gaz usagés ou ventilation, pour rester sous les limites d'exposition professionnelle.",
        "**Mésusage** : le protoxyde d'azote est recherché à des fins récréatives ; une administration prolongée ou répétée peut entraîner abus ou dépendance."
      ],
      etapes: [
        { titre: "Temps 1 – Évaluation et information", details: [
          { t: "**Vérifier l'indication**", sub: ["Anxiété, comportement, handicap ; âge du patient", "Soin prévu : le MEOPA est-il la meilleure option ?"] },
          { t: "**Rechercher les contre-indications** à l'anamnèse", sub: ["Air piégé : traumatisme, plongée récente, chirurgie de l'oreille ou des sinus, gaz oculaire", "Atteinte neurologique récente, hypertension intracrânienne", "Carence en vitamine B12 ou facteurs de risque : régime végétarien, alcool, anémie, gastrite atrophique, méthotrexate"] },
          { t: "**Médicaments**", sub: ["Morphiniques, benzodiazépines : surveillance renforcée"] },
          { t: "**Expliquer** au patient et aux parents le but, l'effet et le mode d'administration", sub: ["Respirer normalement par le nez", "Sensations possibles : fourmillements, détente, euphorie, somnolence"] },
          "**Recueillir l'accord** des parents ou du patient"
        ], validation: "l'indication et l'absence de contre-indication" },
        { titre: "Temps 2 – Préparation du matériel et du local", details: [
          { t: "**Bouteille**", sub: ["Stockée à plus de 0 °C ; bouteille pleine laissée 48 heures à l'horizontale entre 10 et 30 °C avant usage", "Fixée et arrimée, robinet fermé tant qu'on n'utilise pas"] },
          { t: "**Circuit**", sub: ["Manodétendeur-débitmètre adapté, état du joint vérifié", "Masque à la bonne taille ; valve à la demande ou ballon réservoir"] },
          { t: "**Local et équipe**", sub: ["Récupération des gaz usagés ou ventilation en marche", "Aide opératoire formée présente", "Matériel d'urgence à portée"] }
        ], materiel: ["bouteille de MEOPA", "manodétendeur-débitmètre", "masque et valve", "récupération des gaz"] },
        { titre: "Temps 3 – Familiarisation et début de l'inhalation", details: [
          { t: "**Présenter le masque** à l'enfant", sub: ["Le laisser le toucher, le tenir lui-même si possible"] },
          { t: "**Installer le masque** sur le nez", sub: ["Masque nasal pour les soins dentaires", "Régler le débit selon la ventilation du patient (ballon réservoir en débit contrôlé)"] },
          { t: "**Faire respirer normalement**", sub: ["Rester en contact verbal avec le patient", "Éviter l'hyperventilation"] }
        ], materiel: ["masque nasal", "ballon réservoir"] },
        { titre: "Temps 4 – Attendre l'effet (au moins 3 minutes)", details: [
          { t: "**Au moins 3 minutes d'inhalation** avant de commencer le soin", sub: ["L'efficacité n'est complète qu'après ce délai"] },
          { t: "**Vérifier l'état**", sub: ["Patient détendu, respiration normale, répond aux ordres simples"] }
        ], validation: "le patient prêt à recevoir le soin" },
        { titre: "Temps 5 – Pendant le soin", details: [
          { t: "**Faire le soin** en continuant l'inhalation", sub: ["Masque nasal : administration en continu", "Masque naso-buccal : périodes de 20 à 30 s, masque remonté sur le nez pendant ces périodes"] },
          { t: "**Surveiller sans arrêt**", sub: ["Respiration, couleur, réponse aux ordres simples", "Perte du contact verbal : retirer le masque jusqu'à la reprise du contact", "Cyanose : arrêter immédiatement et appeler à l'aide"] },
          { t: "**Aide opératoire**", sub: ["Surveille le patient et maintient le masque si le patient ne peut pas le tenir, sans contrainte physique forte"] }
        ], materiel: ["matériel du soin", "surveillance"], astuce: "Une anesthésie locale reste nécessaire pour les actes douloureux : le MEOPA seul n'anesthésie pas." },
        { titre: "Temps 6 – Fin de l'inhalation et récupération", details: [
          { t: "**Retirer le masque** et fermer l'arrivée du gaz", sub: ["Le retour à l'état initial est rapide, sans effet qui persiste"] },
          { t: "**Repos de 5 minutes sur le fauteuil**", sub: ["Surveiller jusqu'au retour de l'état normal"] },
          { t: "**Rechercher les effets indésirables**", sub: ["Nausées, vomissements, vertiges, maux de tête, douleur d'oreille"] },
          { t: "**Noter dans le dossier**", sub: ["Durée d'inhalation, débit, déroulement, effets éventuels"] }
        ] }
      ],
      suivi: [
        "**Repos de 5 minutes** après l'arrêt, puis retour à l'état de vigilance d'avant avant de quitter le cabinet ; un patient qui doit conduire reste surveillé jusqu'à la disparition des effets (RCP)",
        "**Durée** : 60 minutes au plus en continu par jour ; en cas de répétition, pas plus de 15 jours de suite (RCP)",
        "**Administration répétée ou prolongée** : penser à la vitamine B12 (supplémentation recommandée par le RCP)",
        "**Déclarer** tout effet indésirable grave (pharmacovigilance)"
      ],
      consignes: [
        "**Rester au calme** quelques minutes après le soin, le temps que les effets disparaissent.",
        "**Nausées ou vertiges** passagers possibles : le dire à l'équipe.",
        "**Après un MEOPA**, ne pas conduire ni utiliser de machines tant que la vigilance n'est pas revenue.",
        "**Signaler** une douleur d'oreille, un mal de tête ou toute sensation anormale persistante."
      ],
      complications: [
        "**Nausées, vomissements** (fréquents)",
        "**Agitation, angoisse, euphorie, rêves, hallucinations, fourmillements, sédation excessive** (peu fréquents)",
        "**Vertiges, maux de tête, douleur d'oreille** si la trompe d'Eustache est bouchée",
        "**Dépression respiratoire** chez le jeune enfant (rare)",
        "**Hypoxie** si le mélange s'est séparé (bouteille exposée au froid) : cyanose, arrêt de l'administration, ventilation à l'air ambiant ou à l'oxygène",
        "**Troubles liés à la vitamine B12** après une exposition prolongée ou répétée : anémie, atteinte neurologique"
      ],
      erreurs: [
        "Utiliser le MEOPA **sans formation** ni **locaux adaptés**",
        "Ne pas rechercher les **contre-indications** (air piégé, plongée récente, gaz oculaire, atteinte neurologique)",
        "Commencer le soin **avant 3 minutes** d'inhalation",
        "**Laisser le masque** malgré la perte du contact verbal",
        "Travailler **sans récupération** des gaz usagés ni ventilation",
        "Utiliser une bouteille **gelée** ou mal stockée",
        "Oublier l'**anesthésie locale** pour un acte douloureux",
        "**Dépasser 60 minutes** en continu par jour"
      ],
      references: [
        "[Base de données publique des médicaments – KALINOX 50 %/50 %, gaz médicinal comprimé (RCP, mis à jour 2026)](https://base-donnees-publique.medicaments.gouv.fr/medicament/67577233/extrait) : indications, posologie, contre-indications, précautions, stockage",
        "[MACSF – MEOPA au cabinet dentaire : prescription et délivrance régulées](https://www.macsf.fr/responsabilite-professionnelle/actes-de-soins-et-technique-medicale/sedation-consciente-utilisation-meopa-cabinet-dentaire) : formation, aptitude, locaux",
        "Les règles du service (jeûne, surveillance par oxymètre, matériel, dossier) ne figurent pas dans le RCP : à confirmer avec l'encadrant.",
        "Le RCP ne parle pas de jeûne avant l'administration."
      ]
    },
    {
      id: "couronne-pediatrique-preformee",
      titre: "Couronne pédiatrique préformée : métallique (conventionnelle et Hall) et zircone",
      resume: "Couronne préformée sur molaire temporaire très délabrée : couronne métallique posée en technique conventionnelle ou en technique de Hall (sans anesthésie ni préparation), et couronne en zircone esthétique. Indications, choix, étapes, contrôles.",
      duree: "Selon la technique",
      niveau: "Étudiant encadré",
      statut: "brouillon",
      annexes: [CPP_CHOIX],
      variantes: { question: "Quelle couronne et quelle technique ?", aide: "Le matériel et les étapes affichés s'adaptent à votre choix.", annexe: 0, options: [
        { id: "conventionnelle", titre: "Métallique · technique conventionnelle", sous: "Anesthésie, carie retirée, dent préparée, couronne adaptée", cas: ["Couronne métallique : technique conventionnelle"] },
        { id: "hall", titre: "Métallique · technique de Hall", sous: "Sans anesthésie ni préparation, carie laissée en place", cas: ["Couronne métallique : technique de Hall"] },
        { id: "zircone", titre: "Couronne en zircone", sous: "Esthétique, préparation plus importante, aucune retouche", cas: ["Couronne en zircone"] }
      ] },
      sourceType: "Guidance EAPD 2022 + revues sur les couronnes pédiatriques préformées (Materials 2022) et sur les couronnes en zircone (IJERPH 2022) + essai de la technique de Hall (BMC Oral Health 2007) + HAS 2026 – à valider par le service",
      maj: "2026-12",
      indications: [
        { t: "**Couronne métallique** (molaire temporaire)", sub: [
          "Carie atteignant **deux faces ou plus**, impossibilité d'une restauration durable",
          "**Après un traitement pulpaire** (pulpotomie, pulpectomie)",
          "Défaut de développement, **fracture**, **bruxisme sévère**",
          "Enfant à **risque carieux élevé**, ou soigné sous **anesthésie générale**",
          "**Pilier** d'un mainteneur d'espace"
        ] },
        { t: "**Technique de Hall** : lésion dentinaire d'une molaire temporaire, **dent sans signe de pulpite**", sub: [
          "Carie occlusale ou proximale que l'enfant ne tolère pas de soigner autrement (restauration, curetage partiel, scellement)",
          "Recommandée par l'EAPD 2022 : moins de douleur et d'échecs que les restaurations conventionnelles, préférée par les enfants et les parents"
        ] },
        { t: "**Couronne en zircone**", sub: ["Mêmes indications qu'une couronne métallique", "Quand l'**esthétique** compte (demande des parents) et que l'enfant coopère pour une préparation"] }
      ],
      contreIndications: [
        "**Allergie ou sensibilité au nickel** (couronne métallique)",
        "**Dent proche de l'exfoliation** ou **résorption radiculaire de plus de la moitié de la racine** à la radiographie",
        "**Enfant non coopérant** pour la technique conventionnelle ou la zircone",
        "**Dent partiellement sortie**",
        { t: "**Technique de Hall** : pas dans ces cas", sub: ["Pulpite irréversible, exposition pulpaire, infection de la pulpe", "Pas de bande de dentine visible au-dessus de la pulpe à la radiographie", "Pathologie péri-radiculaire (abcès, fistule, lésion de la furcation)", "Couronne dentaire extrêmement détruite"] }
      ],
      materiel: [
        { t: "**Assortiment de couronnes métalliques** pour molaires temporaires (acier inoxydable)", v: ["conventionnelle", "hall"] },
        { t: "**Assortiment de couronnes en zircone** (par exemple NuSmile ZR, EZ-Pedo, Kinder Krowns)", v: "zircone" },
        { t: "**Restauration de la cavité sous la couronne** : verre ionomère **Fuji II LC** (GC) ou **Ionofil Molar AC** (VOCO), composite fluide **Tetric EvoFlow** (Ivoclar)", v: ["conventionnelle", "zircone"] },
        { t: "**Scellement de toutes les couronnes** (métallique conventionnelle, technique de Hall, zircone) : **Fuji PLUS** (GC), ciment verre ionomère modifié par résine en capsule, avec son **Conditioner**", soin: "**Scellement** : **Fuji PLUS** (GC), ciment verre ionomère modifié par résine en capsule, avec son **Conditioner**" },
        { t: "Conventionnelle et zircone : **anesthésie locale**, digue ou isolation, fraises diamantées de réduction, sonde", v: ["conventionnelle", "zircone"], soin: "**Anesthésie locale**, digue ou isolation, fraises diamantées de réduction, sonde" },
        { t: "Technique de Hall : **séparateurs orthodontiques** ou fil dentaire", v: "hall", soin: "**Séparateurs orthodontiques** ou fil dentaire" },
        "Papier d'occlusion, radiographies rétro-alvéolaires"
      ],
      alertes: [
        "**Choisir la technique** selon la dent, la pulpe et la coopération (voir [l'annexe](#annexe-0)).",
        "**Hall : toujours une dent sans signe de pulpite**, vérifiée à la radiographie : bande de dentine visible, pas de pathologie péri-apicale.",
        "**Hall : la couronne est choisie, jamais retouchée ni préparée** ; elle doit **recouvrir toutes les cuspides** et donner une sensation de rebond jusqu'aux points de contact, **sans les dépasser**.",
        "**Surocclusion transitoire après Hall** : normale, elle disparaît en quelques jours sous la mastication ; prévenir l'enfant et les parents.",
        "**Conventionnelle : la couronne ne doit pas descendre à plus de 1 mm sous la gencive** ; au-delà, l'adapter (ciseaux, sertissage), sinon gingivite et marge débordante.",
        "**Zircone : aucune retouche possible** (pas de découpe ni de sertissage) ; la préparation doit donc être suffisante et l'isolation sèche pour le scellement.",
        "**Couronne et gencive** : enseigner l'hygiène aux parents ; une marge mal ajustée favorise la gingivite.",
        "**Consentement des représentants légaux**, avec l'aspect de la couronne métallique."
      ],
      etapes: [
        { cas: "Pour toutes les couronnes", titre: "Temps 1 – Évaluation, indication et choix", details: [
          { t: "**Examen**", sub: ["Dent, douleur, comportement de l'enfant", "Radiographie rétro-alvéolaire : atteinte de la pulpe, bande de dentine, furcation, résorption de la racine"] },
          { t: "**Choisir** la couronne et la technique (voir [l'annexe](#annexe-0))", sub: ["Pulpe saine ou réversible, dent restaurable : Hall, conventionnelle ou zircone", "Pulpite irréversible : traitement pulpaire d'abord, puis couronne conventionnelle"] },
          { t: "**Mesurer** la taille de la couronne", sub: ["Largeur mésio-distale entre les points de contact", "Couronne la plus petite qui convient"] },
          "**Informer** et recueillir le **consentement** des parents"
        ], materiel: ["radiographies"], validation: "l'indication et la technique" },
        { cas: "Couronne métallique : technique conventionnelle", titre: "Temps 2 – Anesthésie, isolation et préparation", details: [
          { t: "**Anesthésie locale** et **isolation**", sub: ["Digue ou autre isolation efficace"] },
          { t: "**Traiter la dent** si besoin", sub: ["Retirer la carie, traitement pulpaire éventuel", "Restaurer la cavité avec les matériaux du service : verre ionomère (Fuji II LC, Ionofil Molar AC) ou composite fluide (Tetric EvoFlow)"] },
          { t: "**Préparer la dent**", sub: ["Réduction occlusale d'environ **1,5 mm**", { t: "Réduction proximale : créer un **slice** avec une **fraise fine** (fissure fine ou diamantée conique fine) pour rompre le point de contact", sub: ["Faire le slice sous le point de contact, jusqu'à pouvoir passer la sonde entre les dents, au plus 1 mm", "Parois proximales quasi verticales, légèrement convergentes vers l'occlusal, limite en biseau fin", "Ne laisser aucune marche, ne pas abîmer la dent voisine"] }, "Pas de réduction vestibulaire ni linguale, ou minime"] }
        ], materiel: ["anesthésie locale", "fraises diamantées", "digue"], validation: "la préparation" },
        { cas: "Couronne métallique : technique conventionnelle", titre: "Temps 3 – Essai, adaptation et scellement", details: [
          { t: "**Essayer la couronne**", sub: ["Elle ne descend pas à plus de **1 mm** sous la gencive", "Sinon : ajuster la hauteur aux ciseaux ou à la meule"] },
          { t: "**Adapter**", sub: ["Sertir la couronne à la pince pour fermer les marges", "Amincir les bords à la pierre blanche et polir"] },
          { t: "**Sceller** avec le Fuji PLUS (capsule)", sub: ["Conditioner 20 s, rinçage abondant, sécher sans dessécher", "Activer la capsule 2 s, mélanger 10 s, garnir la couronne et la poser aussitôt (2 min de travail), pression modérée", "Poser d'abord côté lingual, puis rouler vers le vestibulaire", "Retirer les excès quand le ciment devient caoutchouteux"] },
          { t: "**Terminer**", sub: ["Retirer tous les excès de ciment, passer le fil dans les contacts", "Contrôler l'occlusion au papier"] }
        ], materiel: ["couronne métallique", "Fuji PLUS (capsule)", "GC Fuji PLUS Conditioner", "papier d'occlusion"], validation: "l'adaptation avant le scellement" },
        { cas: "Couronne métallique : technique de Hall", titre: "Temps 2 – Préparation sans anesthésie ni fraise", details: [
          { t: "**Pas d'anesthésie, pas de curetage, pas de préparation**", sub: ["La carie est **scellée** sous la couronne et isolée de la bouche"] },
          { t: "**Séparer les dents si les contacts sont serrés**", sub: ["Séparateur orthodontique ou fil dentaire, laissé environ **5 jours**", "Poser la couronne à un autre rendez-vous"] },
          { t: "**Choisir la couronne**", sub: ["Elle recouvre **toutes les cuspides**", "Sensation de **rebond** jusqu'aux contacts, sans les dépasser"] }
        ], materiel: ["couronnes métalliques", "séparateurs orthodontiques"], validation: "la taille de la couronne" },
        { cas: "Couronne métallique : technique de Hall", titre: "Temps 3 – Scellement par pression", details: [
          { t: "**Remplir** la couronne de Fuji PLUS", sub: ["Capsule activée 2 s et mélangée 10 s, extrudée dans la couronne", "Si la cavité est large, un peu de ciment au fond de la cavité"] },
          { t: "**Placer** la couronne régulièrement sur la dent", sub: ["Faire **mordre fermement** l'enfant pour l'enfoncer", "Sinon, **pression du doigt**"] },
          { t: "**Retirer** le ciment qui déborde", sub: ["L'enfant continue de mordre jusqu'à la prise du ciment"] },
          { t: "**Terminer**", sub: ["Retirer les excès de ciment, passer le fil dans les contacts", "Donner les consignes après la pose"] }
        ], materiel: ["couronne métallique", "Fuji PLUS (capsule)", "fil dentaire"], validation: "le scellement" },
        { cas: "Couronne en zircone", titre: "Temps 2 – Anesthésie, isolation et préparation", details: [
          { t: "**Anesthésie locale** et **isolation sèche** (digue)", sub: ["Un champ sec est nécessaire au scellement"] },
          { t: "**Traiter la dent** si besoin", sub: ["Retirer la carie, traitement pulpaire éventuel", "Restaurer la cavité : Fuji II LC, Ionofil Molar AC ou Tetric EvoFlow"] },
          { t: "**Préparer la dent** (sans couronne qui se retouche)", sub: ["Réduction occlusale d'environ **2 mm**", "Vestibulaire d'environ 0,5 à 1 mm, linguale d'environ 0,75 à 1,25 mm", "Limite gingivale en lame de couteau, 1 à 2 mm sous la gencive", "Vérifier l'espace avec la dent antagoniste"] }
        ], materiel: ["anesthésie locale", "digue", "fraises diamantées"], validation: "la préparation" },
        { cas: "Couronne en zircone", titre: "Temps 3 – Essai et scellement", details: [
          { t: "**Choisir et essayer** la couronne", sub: ["Taille adaptée à la dent, aucune retouche possible", "Suivre les valeurs de préparation du fabricant"] },
          { t: "**Sceller** avec le Fuji PLUS (capsule)", sub: ["Conditioner 20 s, rinçage abondant, sécher sans dessécher", "Activer la capsule 2 s, mélanger 10 s, garnir la couronne et la poser aussitôt (2 min de travail), pression modérée", "Retirer **tous les excès** de ciment quand il devient caoutchouteux"] },
          { t: "**Contrôler**", sub: ["Occlusion, contacts, marges gingivales"] }
        ], materiel: ["couronne en zircone", "Fuji PLUS (capsule)", "GC Fuji PLUS Conditioner"], validation: "le scellement" },
        { cas: "Pour toutes les couronnes", titre: "Temps 4 – Contrôle et consignes", details: [
          { t: "**Contrôler** à la fin de la séance", sub: ["Occlusion et contacts", "Marges de la couronne : pas de débord, pas de ciment résiduel"] },
          { t: "**Consignes** aux parents et à l'enfant", sub: [{ t: "Gêne et sensibilité possibles quelques jours ; après Hall, la dent paraît haute puis s'ajuste", soin: { conventionnelle: "Gêne et sensibilité possibles quelques jours", zircone: "Gêne et sensibilité possibles quelques jours", hall: "Gêne et sensibilité possibles quelques jours ; la dent paraît haute puis s'ajuste" } }, "Brossage soigneux de la gencive autour de la couronne"] },
          { t: "**Planifier le suivi**", sub: ["Contrôle clinique à chaque visite, radiographie selon le risque"] }
        ], materiel: ["radiographies"] }
      ],
      suivi: [
        "**Contrôle clinique à chaque visite** : couronne en place, gencive saine, pas de douleur, pas de fistule",
        "**Radiographie** selon le risque (carie scellée sous Hall, dent traitée) ; **contrôles annuels** dans l'étude de la technique de Hall",
        "**Hall** : si douleur, fistule ou abcès : pulpectomie ou avulsion selon le cas ; surocclusion qui ne disparaît pas : revoir l'enfant",
        "**Zircone et métallique** : vérifier le scellement, la gencive et l'usure de la dent opposée",
        "Se fier à la **clinique** plutôt qu'à un seul aspect radiographique (EAPD 2022)"
      ],
      consignes: [
        "**Gêne ou douleur légère** possible quelques jours : paracétamol seulement si besoin.",
        "**Après la technique de Hall**, la dent peut paraître plus haute : la gêne disparaît en un ou deux jours.",
        "**Gencive** un peu rouge ou qui saigne les premiers jours : brosser doucement autour de la couronne.",
        "**Brossage** matin et soir avec un dentifrice fluoré ; limiter les sucres.",
        "**Revenir** au contrôle et consulter en cas de douleur, de gonflement ou de couronne qui se décolle."
      ],
      complications: [
        "**Surocclusion** transitoire (Hall)",
        "**Gingivite** autour d'une couronne mal ajustée ou d'un débord",
        "**Marge ou contour inadapté** : couronne mal ajustée, marche proximale",
        "**Décollement** de la couronne",
        "**Pulpite ou abcès** sous une couronne posée sur une dent atteinte (indication mal posée)",
        "**Allergie au nickel** (couronne métallique)",
        "**Fracture** ou usure de la dent opposée (zircone)"
      ],
      erreurs: [
        "Poser une **couronne de Hall sur une dent avec pulpite**, abcès ou fistule",
        "**Retoucher ou préparer** une couronne en technique de Hall",
        "Choisir une couronne **trop grande**, qui descend trop sous la gencive",
        "**Oublier de retirer** le ciment qui déborde",
        "**Couper ou sertir** une couronne en zircone",
        "Poser le ciment de la zircone **sans champ sec**",
        "Ne pas enseigner l'**hygiène** autour de la couronne"
      ],
      references: [
        "[EAPD – Best clinical practice guidance for treating deep carious lesions in primary teeth (2022)](https://pmc.ncbi.nlm.nih.gov/articles/PMC9637614/) : couronnes préformées avec la technique de Hall",
        "[Randall RC. Preformed metal crowns for primary and permanent molar teeth: review of the literature. Pediatr Dent 2002](https://pubmed.ncbi.nlm.nih.gov/12412964/) : slices mésial et distal, absence de marche, limite en biseau fin",
        "[Université Columbia, cours sur les couronnes en acier inoxydable](https://columbia.edu/itc/hs/dental/d7710/client_edit/stainless-steel-crowns_files/v3_outline_expanded.htm) : slice proximal à la fraise diamantée conique fine jusqu'à rupture complète du contact, sans marche",
        "[Review on Preformed Crowns in Pediatric Dentistry – The Composition and Application. Materials 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC8950869/) : indications, contre-indications, étapes, zircone",
        "[Zirconia Crowns for Primary Teeth: A Systematic Review and Meta-Analyses. IJERPH 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC8910015/)",
        "[Innes NP et al. The Hall Technique, a randomized controlled clinical trial. BMC Oral Health 2007](https://pmc.ncbi.nlm.nih.gov/articles/PMC2265270/) : protocole de pose",
        "[HAS – Évaluation des stratégies de prévention de la carie dentaire (2026)](https://www.has-sante.fr/jcms/p_4607035/fr/evaluation-des-strategies-de-prevention-de-la-carie-dentaire-recommandation-sante-publique) : technique de Hall sur les molaires temporaires",
      ]
    },
    {
      id: "pulpotomie-temporaire",
      titre: "Pulpotomie sur dent temporaire",
      resume: "Conserver une molaire temporaire à pulpe vitale après exposition carieuse : anesthésie, digue, amputation de la pulpe camérale, hémostase, Biodentine (ciment silicate de calcium) et restauration étanche. EAPD 2022, AAPD 2026 et Biodentine du service.",
      duree: "30 à 40 min",
      niveau: "Étudiant encadré",
      statut: "brouillon",
      sourceType: "Guidance EAPD 2022 + guideline AAPD 2026 (pulp therapy) + HAS 2024 (endocardite) et HAS 2026 (antibiotiques) + notice Biodentine – à valider par le service",
      maj: "2026-12",
      hopital: [
        "**Biodentine** (Septodont) : très utilisée au service pour la **pulpotomie** et le coiffage, chez l'enfant et chez l'adulte",
        "**Validation par l'encadrant** : avant de placer le médicament sur la pulpe radiculaire"
      ],
      indications: [
        { t: "**Exposition pulpaire pendant le curetage** d'une carie profonde sur **molaire temporaire**", sub: [
          "Pulpe **normale ou pulpite réversible**, sans signe radiographique d'infection ni de résorption pathologique",
          "Exposition **traumatique** de la pulpe, sans signe d'infection (AAPD 2026)"
        ] },
        { t: "**Pulpite irréversible** de dent temporaire : possible avec un ciment silicate de calcium", sub: [
          "Douleur spontanée, **sans signe clinique ni radiographique d'infection** (AAPD 2026, recommandation conditionnelle) : à décider avec le senior"
        ] },
        "**Pulpotomie plutôt que pulpectomie** en première intention : technique plus conservatrice, aux succès élevés (EAPD 2022)"
      ],
      contreIndications: [
        { t: "**Signes d'atteinte de la pulpe radiculaire**", sub: ["Suppuration, pus, nécrose", "**Hémorragie excessive** qui ne s'arrête pas à la boulette de coton après plusieurs minutes", "Alors : pulpectomie ou avulsion (pas de pulpectomie chez l'enfant à haut risque d'endocardite : avulsion)"] },
        "**Abcès, fistule**, mobilité pathologique",
        "**Lésion de la furcation** ou **péri-apicale** à la radiographie, **résorption radiculaire** interne ou externe avancée",
        "**Dent proche de l'exfoliation** ou non restaurable",
        "**Impossibilité** d'anesthésier correctement ou de poser la digue : voir le senior",
        "**Allergie** à un constituant du matériau"
      ],
      materiel: [
        "**Anesthésie locale** adaptée à l'enfant ; **digue**, clamp et cadre",
        "Fraises (boule diamantée, fraise de dégagement) et **curettes** stériles ; boulettes de coton stériles humides",
        "**Médicament** : **Biodentine** (Septodont), capsule et vibreur",
        "Restauration étanche : **couronne préformée métallique**, ou composite (**Tetric EvoFlow**) ou verre ionomère (**Fuji II LC**, **Ionofil Molar AC**)",
        "Radiographies rétro-alvéolaires"
      ],
      alertes: [
        "**Hémostase indispensable** avant d'appliquer le médicament : si le saignement n'est pas contrôlé en quelques minutes, la pulpe radiculaire est trop atteinte (pulpectomie ou avulsion).",
        "**Restauration étanche** : un bon scellement coronaire est **essentiel** au succès (EAPD 2022).",
        "**Médicament** : ciments silicate de calcium (**MTA, Biodentine**) ou sulfate ferrique ; **ne pas utiliser le formocrésol** (toxicité) ni l'**hydroxyde de calcium** (le moins bon taux de succès).",
        "**Biodentine** : placée **sans compression** sur la pulpe ; éviter l'eau et les fluides pendant la prise initiale (**12 minutes**).",
        "**Jugement du succès** : se fier d'abord à la **clinique** ; ne pas réintervenir sur un seul échec radiographique (EAPD 2022).",
        { t: "**Antibioprophylaxie**", sub: [
          "**Population générale** : non recommandée pour la pulpotomie de dent temporaire (HAS 2026, accord d'experts)",
          "**Enfant à haut risque d'endocardite** : pulpotomie des dents temporaires **autorisée avec antibioprophylaxie** : amoxicilline 50 mg/kg par voie orale, dans l'heure qui précède (HAS 2024) ; la pulpectomie des dents temporaires est **contre-indiquée** chez ces enfants",
          "**Enfant à risque infectieux augmenté** : au cas par cas (HAS 2026)"
        ] },
        "**Consentement des représentants légaux.**"
      ],
      etapes: [
        { titre: "Temps 1 – Évaluation et accord", details: [
          { t: "**Anamnèse**", sub: ["Maladie cardiaque (risque d'endocardite), allergies, médicaments", "Comportement et coopération de l'enfant"] },
          { t: "**Diagnostic**", sub: ["Douleur provoquée brève ou spontanée ; test de sensibilité adapté à l'âge", "Gencive : pas de fistule ni de tuméfaction"] },
          { t: "**Radiographie rétro-alvéolaire**", sub: ["Profondeur de la carie, furcation et zone péri-apicale", "Résorption radiculaire, germe de la dent permanente"] },
          { t: "**Informer** et recueillir le **consentement** des parents", sub: ["Alternatives : traitement indirect, pulpectomie, avulsion", "Possibilité d'échec"] }
        ], materiel: ["radiographies"], validation: "l'indication" },
        { titre: "Temps 2 – Anesthésie et isolation", details: [
          { t: "**Anesthésie locale profonde**", sub: ["Une anesthésie insuffisante compromet la pulpotomie"] },
          { t: "**Digue**", sub: ["Isolation de la dent et protection de l'enfant", "Référence pour les soins pulpaires (AAPD 2026)"] }
        ], materiel: ["anesthésique", "digue, cadre, clamp"] },
        { titre: "Temps 3 – Exérèse de la pulpe camérale", details: [
          { t: "**Éliminer toute la carie**", sub: ["Jusqu'à la dentine saine sur le pourtour"] },
          { t: "**Ouvrir la chambre pulpaire**", sub: ["Retirer tout le toit, sans toucher le plancher"] },
          { t: "**Amputer la pulpe camérale**", sub: ["Curette ou fraise ronde stérile, jusqu'aux orifices des canaux", "Rincer et retirer les débris"] },
          { t: "**Hémostase**", sub: ["Boulette de coton stérile humide appliquée sur les moignons pulpaires, quelques minutes", "Saignement arrêté : pulpe radiculaire jugée vitale", "Saignement persistant, pus : pas de pulpotomie"] }
        ], materiel: ["fraises", "curettes", "boulettes stériles"], astuce: "Une hémostase non obtenue en quelques minutes oriente vers une pulpectomie ou une avulsion.", validation: "l'hémostase avant de placer le médicament" },
        { titre: "Temps 4 – Médicament : Biodentine", details: [
          { t: "**Préparer la Biodentine** en capsule", sub: ["5 gouttes de la monodose, vibreur 4 000 à 4 200 oscillations/min pendant 30 s"] },
          { t: "**La placer dans la chambre pulpaire**", sub: ["Sur les orifices, **sans compression**", "Bien adaptée aux parois, en remplissant la chambre"] },
          { t: "**Respecter la prise**", sub: ["Éviter l'eau et les fluides pendant 12 minutes"] }
        ], materiel: ["Biodentine (capsule et vibreur)"], validation: "le médicament en place" },
        { titre: "Temps 5 – Restauration étanche immédiate", details: [
          { t: "**Étanchéité coronaire dans la même séance**", sub: ["**Couronne préformée métallique** (recommandée sur les molaires temporaires traitées ; voir [la fiche Couronne pédiatrique préformée](#/pedodontie/couronne-pediatrique-preformee))", "Ou restauration étanche avec les matériaux du service : composite (Tetric EvoFlow) ou verre ionomère (Fuji II LC, Ionofil Molar AC)"] },
          { t: "**Contrôler**", sub: ["Occlusion", "**Radiographie post-opératoire**"] }
        ], materiel: ["couronne préformée", "ciment ou composite"] }
      ],
      suivi: [
        "**Évaluation clinique à 6 mois**, puis **annuelle** jusqu'à l'exfoliation (à confirmer avec l'encadrant)",
        "**Succès** : dent asymptomatique, sans fistule ni mobilité, sans résorption pathologique ni lésion de la furcation ou péri-apicale ; une résorption interne stable peut être surveillée",
        "**Échec** : douleur, fistule, abcès, lésion radiographique : pulpectomie ou avulsion selon le cas",
        "Se fier à la **clinique** plutôt qu'à un seul échec radiographique (EAPD 2022)"
      ],
      consignes: [
        "**Douleur légère** possible quelques jours : paracétamol seulement si besoin.",
        "**Anesthésie** : surveiller que l'enfant ne **mordille pas** sa lèvre ou sa joue.",
        "**Brossage** matin et soir avec un dentifrice fluoré ; limiter les sucres.",
        "**Consulter** en cas de douleur, de gonflement ou de bouton sur la gencive.",
        "**Venir aux contrôles** prévus."
      ],
      complications: [
        "**Échec** : pulpite persistante, nécrose de la pulpe radiculaire, abcès ou fistule",
        "**Résorption radiculaire** interne ou externe pathologique",
        "**Perte de l'étanchéité** de la restauration, infiltration",
        "**Morsure** de la lèvre ou de la joue sous anesthésie"
      ],
      erreurs: [
        "Appliquer le médicament **sans hémostase**",
        "Travailler **sans digue** ou avec une anesthésie insuffisante",
        "Utiliser le **formocrésol** ou l'**hydroxyde de calcium**",
        "**Comprimer** la Biodentine sur la pulpe",
        "**Oublier la restauration étanche** dans la même séance",
        "Poser l'indication malgré des **signes d'infection** radiographiques ou une hémorragie incontrôlée",
        "Juger un échec sur **la seule radiographie**"
      ],
      references: [
        "[EAPD – Best clinical practice guidance for treating deep carious lesions in primary teeth (2022)](https://pmc.ncbi.nlm.nih.gov/articles/PMC9637614/) : pulpotomie, médicaments, scellement coronaire, critères de succès",
        "[AAPD – Pulp therapy for primary and immature permanent teeth: indications and objectives (2026)](https://www.aapd.org/globalassets/media/policies_guidelines/bp_pulptherapy26.pdf) : indications, hémostase, ciments silicate de calcium, pulpite irréversible de dent temporaire",
        "[Notice Biodentine capsules (Septodont), copie d'un distributeur](https://www.proclinic.es/media/proclinic-es/annexes/19062_biodentine.pdf) : préparation, pulpotomie, prise",
        "[HAS – Prise en charge bucco-dentaire des patients à risque d'endocardite infectieuse (2024)](https://www.has-sante.fr/jcms/p_3507982/fr/prise-en-charge-bucco-dentaire-des-patients-a-risque-d-endocardite-infectieuse-recommandations)",
        "[HAS – Prescription des antibiotiques en pratique bucco-dentaire (2026) – tableau 1](https://has-sante.fr/jcms/p_3525810/fr/prescription-des-antibiotiques-en-pratique-bucco-dentaire)",
        "Dent permanente : voir [la fiche Coiffage pulpaire](#/dre/coiffage-pulpaire).",
        "Le rythme de suivi, l'instrument d'amputation et le type de restauration sont à confirmer avec l'encadrant."
      ]
    },
    {
      id: "scellement-sillons",
      titre: "Scellement de sillons (composite fluide ou CVI)",
      resume: "Barrière physique sur les sillons des molaires permanentes : composite fluide (Tetric EvoFlow) sous digue quand l'isolation est sèche, verre ionomère (Fuji Triage) en isolation relative quand elle est difficile, avec les produits du service.",
      duree: "Selon le nombre de dents",
      niveau: "Étudiant encadré",
      statut: "brouillon",
      annexes: [SEAL_CHOIX],
      variantes: { question: "Quelle option de scellement ?", aide: "Le matériel et les étapes affichés s'adaptent à votre choix.", annexe: 0, options: [
        { id: "composite", titre: "Option A · Composite fluide", sous: "Tetric EvoFlow, sous digue : dent entièrement sortie, champ sec", cas: ["Option A – Composite fluide (Tetric EvoFlow)"] },
        { id: "cvi", titre: "Option B · Verre ionomère", sous: "Fuji Triage, sans digue : dent en éruption, isolation difficile", cas: ["Option B – Verre ionomère (Fuji Triage)"] }
      ] },
      sourceType: "Recommandation HAS 2026 (prévention de la carie) + guideline ADA/AAPD 2016 + Cochrane 2017 + notices GC (Fuji Triage) et Ivoclar (Evetric Flow) + pratique du service (mordançage, adhésif) – à valider par le service",
      maj: "2026-12",
      indications: [
        { t: "**Molaires permanentes**", sub: ["**Premières molaires vers 6 ans**, **deuxièmes molaires vers 11-13 ans**, à l'éruption", "**Proposé en priorité aux enfants à risque carieux élevé** (HAS 2026)", "Sillons profonds ou difficiles à nettoyer"] },
        { t: "**Surfaces concernées**", sub: ["Surface occlusale **saine** ou avec une **lésion non cavitaire** (ADA/AAPD 2016 : recommandation forte pour les molaires permanentes)", "Molaires temporaires : possible (ADA/AAPD 2016)"] },
        "Le scellement peut être associé à un **vernis fluoré** selon le risque (HAS 2026)"
      ],
      contreIndications: [
        "**Lésion cavitaire** ou carie dentinaire : restauration ou soin adapté, pas de scellement simple",
        "**Signe pulpaire**, douleur, fistule",
        "**Allergie** aux méthacrylates (composite) ou au verre ionomère (CVI)",
        "**Digue impossible** : ne pas poser un composite ; voir l'option CVI et le senior"
      ],
      materiel: [
        { t: "**Option A (composite)** : **digue**, cadre, clamp adapté à la molaire (parfois clamp pour molaire en éruption), pince porte-clamp", v: "composite", soin: "**Digue**, cadre, clamp adapté à la molaire (parfois clamp pour molaire en éruption), pince porte-clamp" },
        { t: "**Option B (CVI)** : isolation relative, **rouleaux de coton** et aspiration", v: "cvi", soin: "Isolation relative, **rouleaux de coton** et aspiration" },
        "Brossette ou cupule avec de la **ponce et de l'eau** ; sonde exploratrice ; aspiration, seringue à air",
        { t: "**Option A** : composite fluide **Tetric EvoFlow** (Ivoclar), mordançage **Etch Gel** 37 % (Henry Schein) et adhésif **G-Premio Bond** (GC), lampe à photopolymériser", v: "composite", soin: "Composite fluide **Tetric EvoFlow** (Ivoclar), mordançage **Etch Gel** 37 % (Henry Schein) et adhésif **G-Premio Bond** (GC), lampe à photopolymériser" },
        { t: "**Option B** : verre ionomère **Fuji Triage** en capsule (GC), **GC Cavity Conditioner** (facultatif), vernis de protection (**Fuji Varnish**, **Fuji Coat LC** ou **G-Coat Plus**), lampe à photopolymériser", v: "cvi", soin: "Verre ionomère **Fuji Triage** en capsule (GC), **GC Cavity Conditioner** (facultatif), vernis de protection (**Fuji Varnish**, **Fuji Coat LC** ou **G-Coat Plus**), lampe à photopolymériser" },
        "Papier d'occlusion, fraise diamantée extra-fine ou pointe silicone pour la finition"
      ],
      alertes: [
        "**Digue pour le composite** : elle isole la dent, protège le patient du mordançage et améliore la rétention. Le composite **ne se pose pas sans champ sec**. **Pour le verre ionomère**, la digue n'est pas exigée : isolation relative aux rouleaux de coton et à l'aspiration.",
        { t: "**Choix du matériau** (voir [l'annexe](#annexe-0))", sub: [
          "**Composite fluide**, **sous digue**, si la dent est entièrement sortie et que le champ reste sec : meilleure rétention",
          "**Verre ionomère (Fuji Triage)**, **sans digue** (cotons et aspiration), si l'isolation est difficile (dent en éruption, gencive qui recouvre le sillon) : il supporte l'humidité",
          "Aucun matériau n'est supérieur sur le plan de la prévention de la carie (ADA/AAPD 2016, preuves de très faible qualité) ; le **verre ionomère se perd plus souvent** que la résine : prévoir les contrôles"
        ] },
        "**Ne pas utiliser** pour sceller : SDR flow+ (base), EQUIA Forte, Ionofil Molar AC, Fuji II LC (matériaux de restauration).",
        "**Mordançage de l'émail obligatoire avant une résine** ; si la salive touche l'émail mordancé, **refaire le mordançage**.",
        "**Surfaces à vérifier avant de sceller** : une carie cavitaire ne se scelle pas ; en cas de doute, radiographie et avis du senior.",
        "**Tetric EvoFlow du service** : la notice lue est partielle. L'Evetric Flow, son successeur, impose un **champ sec** et des couches de **2 mm au plus** : vérifier la notice de la seringue."
      ],
      etapes: [
        { cas: "Pour toutes les dents", titre: "Temps 1 – Sélection de la dent et choix du matériau", details: [
          { t: "**Vérifier l'indication**", sub: ["Molaire permanente, sillons profonds, risque carieux", "Pas de cavité, pas de douleur, radiographie si doute"] },
          { t: "**Choisir le matériau** (voir [l'annexe](#annexe-0))", sub: [{ t: "Dent entièrement sortie, digue possible : option A, composite fluide sous digue", v: "composite" }, { t: "Dent en éruption, digue difficile : option B, verre ionomère Fuji Triage en isolation relative", v: "cvi" }] },
          "**Informer** l'enfant et les parents, obtenir leur accord"
        ], validation: "l'indication et le choix du matériau" },
        { cas: "Pour toutes les dents", titre: "Temps 2 – Nettoyage et isolation", details: [
          { t: "**Nettoyer les sillons**", sub: ["Brossette ou cupule avec de la ponce et de l'eau, sonde pour dégager les sillons", "Rincer abondamment"] },
          { t: "**Option A, composite : poser la digue**", v: "composite", soin: "**Poser la digue**", sub: ["Clamp sur la molaire à sceller, digue isolant la dent et les dents voisines", "Vérifier l'étanchéité autour de la dent"] },
          { t: "**Option B, verre ionomère : isoler sans digue**", v: "cvi", soin: "**Isoler sans digue**", sub: ["Rouleaux de coton et aspiration", "Garder la surface propre, humide mais sans salive abondante"] },
          { t: "**Sécher** la surface occlusale (pour le verre ionomère : sans dessécher)", soin: { composite: "**Sécher** la surface occlusale", cvi: "**Sécher** la surface occlusale, sans la dessécher" } }
        ], materiel: [{ t: "digue, cadre, clamp (composite)", v: "composite", soin: "digue, cadre, clamp" }, { t: "rouleaux de coton, aspiration (verre ionomère)", v: "cvi", soin: "rouleaux de coton, aspiration" }, "brossette ou cupule", "ponce", "sonde"] },
        { cas: "Option A – Composite fluide (Tetric EvoFlow)", titre: "Temps 3 – Mordançage, adhésif et composite", details: [
          { t: "**Mordancer l'émail** avec l'Etch Gel 37 %", sub: ["Sur toute la surface à sceller", "10 à 15 s dans la pratique du service pour le G-Premio Bond ; vérifier la notice de la seringue", "Rincer, puis sécher : l'émail doit être mat, crayeux"] },
          { t: "**Adhésif G-Premio Bond**", sub: ["Appliquer et photopolymériser comme pour une restauration (pratique du service) [[à confirmer avec l'encadrant pour le scellement]]"] },
          { t: "**Appliquer le composite fluide**", sub: ["Embout de la seringue plongé dans le matériau pour éviter les bulles", "Remplir les sillons en couche mince (2 mm au plus), sans déborder des sillons", "Chasser les bulles avec la sonde"] },
          { t: "**Photopolymériser**", sub: ["20 s à 500-900 mW/cm² (notice du successeur Evetric Flow) ; vérifier la notice de la seringue"] }
        ], materiel: ["Etch Gel 37 %", "G-Premio Bond", "Tetric EvoFlow", "lampe à photopolymériser"], validation: "le mordançage et le composite" },
        { cas: "Option B – Verre ionomère (Fuji Triage)", titre: "Temps 3 – Verre ionomère Fuji Triage", details: [
          { t: "**Conditionner** (facultatif, pour plus de rétention)", sub: ["GC Cavity Conditioner pendant 10 s, puis rinçage abondant"] },
          { t: "**Sécher sans dessécher**", sub: ["Tamponner au coton ou souffler doucement : la surface doit rester brillante, humide"] },
          { t: "**Préparer et appliquer** Fuji Triage", sub: ["Capsule : activer juste avant le mélange et utiliser aussitôt, selon la notice de la capsule", "Film mince étalé dans les puits et fissures au pinceau ou à l'applicateur, embout dans le matériau (pas de bulles)"] },
          { t: "**Photopolymériser**", sub: ["20 à 40 s, lampe de plus de 700 mW/cm²"] },
          { t: "**Protéger**", sub: ["Fuji Varnish (séché à l'air) ou Fuji Coat LC / G-Coat Plus (photopolymérisé), sur le scellement et ses bords"] },
          { t: "**Finition** si besoin", sub: ["À partir de 4 minutes, sous spray, fraise diamantée extra-fine ou pointe silicone", "Remettre le vernis de protection"] }
        ], materiel: ["Fuji Triage", "GC Cavity Conditioner", "Fuji Varnish ou Fuji Coat LC", "lampe à photopolymériser"], validation: "le scellement" },
        { cas: "Pour terminer", titre: "Temps 4 – Contrôle", details: [
          { t: "**Contrôler le scellement**", sub: ["À la sonde : sillons remplis, pas de bulle, pas de bord décollé", "Reprendre ou compléter si besoin"] },
          { t: "**Retirer la digue ou les cotons**, puis contrôler l'occlusion", sub: ["Papier d'occlusion, retouche d'un excès éventuel"] },
          { t: "**Planifier le suivi**", sub: ["Contrôle de la rétention à chaque visite", "Refaire le scellement s'il est perdu"] }
        ], validation: "le contrôle final" }
      ],
      suivi: [
        "**Contrôler la rétention à chaque visite** et refaire le scellement perdu ; une surveillance régulière est nécessaire (HAS 2026)",
        "**Verre ionomère** : contrôles plus rapprochés, car il se perd plus vite que la résine ; envisager de le remplacer par un composite quand la dent est sortie",
        "**Carie sous un scellement** : dépister à la radiographie et à l'examen, traiter la lésion",
        "Associer **dentifrice fluoré**, hygiène et conseils alimentaires (voir [la séance de prévention](#/pedodontie/seance-prevention))"
      ],
      consignes: [
        "Le scellement protège les **sillons**, il ne remplace pas le brossage : **dentifrice fluoré matin et soir**.",
        "**Éviter de mordre** des aliments très durs ou collants.",
        "**Revenir au contrôle** : le scellement doit être vérifié à chaque visite.",
        "**Prévenir** si le scellement se détache ou si la dent fait mal."
      ],
      complications: [
        "**Perte du scellement**, plus fréquente avec le verre ionomère (risque de perte environ 5 fois supérieur à celui de la résine sur 2 à 3 ans ; preuves de très faible qualité, ADA/AAPD 2016)",
        "**Bulle ou défaut** de remplissage laissant un sillon exposé",
        "**Excès occlusal** : gêne, surocclusion",
        "**Carie sous le scellement** si une lésion n'avait pas été vue",
        "**Réaction allergique** aux méthacrylates (rare)"
      ],
      erreurs: [
        "Poser un composite **sans digue** ou sur un champ humide",
        "**Contaminer l'émail** après le mordançage sans le refaire",
        "Sceller une **lésion cavitaire**",
        "Utiliser **SDR flow+, EQUIA Forte, Ionofil ou Fuji II LC** comme matériau de scellement",
        "**Oublier le contrôle** de l'occlusion et de la rétention",
        "Ne pas **revoir** l'enfant ni refaire un scellement perdu"
      ],
      references: [
        "[HAS – Évaluation des stratégies de prévention de la carie dentaire (novembre 2026)](https://www.has-sante.fr/jcms/p_4607035/fr/evaluation-des-strategies-de-prevention-de-la-carie-dentaire-recommandation-sante-publique) : scellement des molaires permanentes, vers 6 et 12 ans, en priorité si risque élevé",
        "[Wright JT et al. Evidence-based clinical practice guideline for the use of pit-and-fissure sealants. JADA / Pediatr Dent 2016](https://www.aapd.org/globalassets/assets/piis0002817716304731-sealants-cpg.pdf) : matériaux, rétention, isolation",
        "[Cochrane – Ahovuo-Saloranta A et al. Pit and fissure sealants for preventing dental decay in permanent teeth (2017)](https://www.cochrane.org/CD001830)",
        "[GC – Fuji Triage, mode d'emploi](https://gc.dental/europe/sites/europe.gc.dental/files/products/downloads/fujitriage/ifu/22211_IFU_Fuji_Triage_W.pdf) : version poudre-liquide ; la capsule du service suit sa notice",
        "[Ivoclar – Evetric Flow, mode d'emploi (successeur du Tetric EvoFlow)](https://dentstore.ro/img/cms/EvetricFlow_eIFU_16spr_REV0%20(1).pdf) : scellement étendu des sillons, champ sec, temps de photopolymérisation",
        "Les notices de la capsule Fuji Triage et du Tetric EvoFlow du service, ainsi que les temps de mordançage, restent à confirmer avec l'encadrant."
      ]
    },
    {
      id: "traumatologie-urgence",
      cmi: true,
      titre: "Traumatologie dentaire en urgence : dent temporaire et dent permanente immature",
      resume: "Conduite à tenir devant un traumatisme dentaire de l'enfant : urgence médicale écartée, consentement, examen, imagerie, certificat médical initial, puis traitement d'urgence selon la dent (temporaire ou permanente à apex ouvert) et le type de lésion, avec les contrôles à prévoir. D'après le cours de traumatologie (Dr Hainot) et l'IADT 2020.",
      duree: "30 à 60 min",
      niveau: "Étudiant encadré",
      statut: "brouillon",
      sourceType: "Cours de traumatologie de la dent temporaire et de la dent permanente (Dr Hainot, UE1-EC1, 2026-2027), d'après l'IADT 2020, l'ESE 2021, l'EAPD 2025, l'AAE 2026 et la HAS 2026 – à valider par le service",
      maj: "2026-12",
      annexes: [TRAUMA_SUIVI],
      variantes: { question: "Quelle dent est traumatisée ?", aide: "Les étapes affichées s'adaptent à votre choix.", options: [
        { id: "temporaire", titre: "Dent temporaire", sous: "Ne pas se précipiter : préserver le germe, ne jamais réimplanter", cas: ["Dent temporaire"] },
        { id: "permanente", titre: "Dent permanente immature", sous: "Apex ouvert : préserver la pulpe, réimplanter l'avulsée sans attendre", cas: ["Dent permanente immature (apex ouvert)"] }
      ] },
      hopital: [
        "**Contention souple** : fil d'acier passif de 0,4 mm au plus collé au composite, ou fil de nylon : produits du service [[à préciser]]",
        "**Biodentine** (Septodont) : coiffage ou pulpotomie sur dent temporaire et sur dent permanente immature",
        "**IRM** : encore utilisé au service pour la pulpotomie de la **dent temporaire** (cours) ; **jamais sur une dent permanente** au contact de la pulpe",
        "**Restauration provisoire ou définitive** : Fuji II LC, Ionofil Molar AC, Tetric EvoFlow",
        "**Suspicion de maltraitance au CHU Dijon** : prévenir un senior et contacter l'**UAPED**",
        "**Validation par l'encadrant** : avant de repositionner une dent ou de poser une contention",
        "**Équipe d'orientation** pour les lésions complexes et le suivi à long terme [[à préciser]]"
      ],
      indications: [
        "**Traumatisme dentaire de l'enfant**, avec ou sans lésion des tissus mous",
        { t: "**Dent temporaire**", sub: ["Fractures de la couronne, de la racine ou de l'os alvéolaire", "Luxations : commotion, subluxation, extrusion, luxation latérale, intrusion", "Avulsion"] },
        { t: "**Dent permanente immature** : racine non terminée, apex ouvert", sub: ["Mêmes lésions que ci-dessus", "L'enjeu est de **préserver la pulpe** pour que la racine continue de se former"] }
      ],
      contreIndications: [
        { t: "**Urgence médicale** : à traiter avant tout soin dentaire (15 ou 112)", sub: [
          "Perte de connaissance, confusion, convulsion, vomissements répétés après un choc crânien, céphalée importante ou croissante, comportement inhabituel",
          "Difficulté respiratoire ou suspicion d'inhalation d'une dent ou d'un fragment",
          "Hémorragie importante non contrôlée, plaie importante, traumatisme facial majeur ou mécanisme à haute énergie, otorragie ou écoulement par le nez ou l'oreille"
        ] },
        "**Dent ou fragment non retrouvé** : le chercher (lèvre, joue, nez), puis orienter vers les urgences médicales en cas de doute d'ingestion ou d'inhalation, surtout s'il y a des signes respiratoires",
        "**Avulsion d'une dent temporaire** : ne **jamais** la réimplanter",
        "**Impact sur le menton** avec douleur devant l'oreille, limitation ou déviation de l'ouverture, malocclusion nouvelle : suspicion de fracture condylienne, avis maxillo-facial et imagerie adaptée",
        "**Lésions multiples ou complexes**, enfant très anxieux : adresser dans les jours qui suivent à une équipe habituée aux traumatismes de l'enfant"
      ],
      materiel: [
        "Gants, aspiration, sérum physiologique",
        "**Radiographies** : capteur de taille 0 (ou capteur de taille 2 pour un cliché occlusal), angulateur ; **tablier plombé** pour le parent qui tient l'enfant ; collier thyroïdien si la thyroïde ne peut pas être exclue du faisceau",
        "**Appareil photo** : photographies extra-orales et intra-orales",
        { t: "**Test de sensibilité** au froid", v: "permanente" },
        "**Anesthésie locale** (sans vasoconstricteur de préférence pour une réimplantation)",
        "**Contention souple** : fil passif de 0,4 mm au plus ou fil de nylon, mordançage, adhésif et composite",
        "Sutures, ciseaux, pince",
        "**Biodentine**, verre ionomère, composite fluide (**Tetric EvoFlow**), digue",
        "**Certificat médical initial** (CMI)"
      ],
      alertes: [
        "**Avulsion d'une dent permanente** : urgence absolue, **réimplanter sans attendre** (si possible sur place par un proche). Une **dent temporaire** ne se réimplante **jamais** (risque d'inhalation, atteinte du germe).",
        "**Dent temporaire** : objectifs = **préserver le germe**, **ne pas être iatrogène**, **ne pas traumatiser l'enfant de plus**. L'**abstention** et le suivi sont souvent la meilleure option en urgence, sauf risque d'ingestion ou d'inhalation, ou gêne occlusale importante : **il est parfois urgent d'attendre**. Ne pas vouloir tout sauver.",
        "**Extraction immédiate d'une dent temporaire intrusée ou luxée vers le germe** : **n'est plus recommandée** : la dent se ré-érupte souvent seule, l'extraction peut léser le germe et rien ne prouve qu'elle réduise les séquelles.",
        "**Dent permanente immature** : **pas de traitement canalaire d'emblée**. La pulpe peut se revasculariser, la racine continue alors de se former ; on traite seulement si nécrose et infection sont avérées.",
        "**Test de sensibilité** : seulement sur **dent permanente** (même immature), pour avoir un état de référence. **Positif : bon signe. Négatif : ne prouve pas la nécrose** (dent immature, sidération pulpaire après luxation). Sur **dent temporaire**, il est **peu fiable et non recommandé**.",
        { t: "**Suspicion de maltraitance**", sub: [
          "Signes d'alerte : récit absent, vague, changeant ou discordant ; mécanisme incompatible avec les lésions ou l'âge de l'enfant ; retard de consultation, accidents répétés ; lésions multiples ou inhabituelles ; lésion du frein labial d'un nourrisson non mobile ; traumatismes dentaires multiples",
          "Aucun signe isolé ne permet de conclure. **Le chirurgien-dentiste n'a pas à prouver** la maltraitance : des éléments qui la font présumer justifient la transmission, autorisée par la loi, sans engager sa responsabilité si elle est faite de bonne foi",
          "**Enfant en danger ou en risque, sans danger immédiat** : information préoccupante à la CRIP. **Doute sur la conduite** : avis de la CRIP ou 119. **Danger imminent** : signalement au procureur de la République, copie à la CRIP. **Urgence médicale ou vitale** : 15. **Menace sécuritaire immédiate** : 17 ou 112",
          "Ne pas entrer en confrontation avec l'accompagnant ; décrire les lésions et noter les propos entre guillemets. **Au CHU Dijon : prévenir un senior et contacter l'UAPED**"
        ] },
        { t: "**Médicaments**", sub: [
          "**Douleur** : **paracétamol 15 mg/kg par prise**, toutes les 6 h si besoin, sans dépasser **60 mg/kg par jour** ; un antalgique de palier 1 suffit le plus souvent",
          "**Luxations de dent temporaire** : pas d'antibiotique systémique d'office ; à l'appréciation du praticien si plaies des tissus mous, chirurgie importante ou terrain à risque infectieux (contacter le pédiatre en cas de doute)",
          "**Avulsion permanente** : **plus d'antibioprophylaxie systématique** chez le patient de la population générale (HAS 2026, EAPD 2025) ; l'IADT 2020 et l'ESE 2018 la recommandent encore, l'AAE 2026 décide au cas par cas. **Indiquée** si risque infectieux augmenté, plaie très souillée ou contaminée, morsure de mammifère, plaies sévères des tissus mous ou contexte médical particulier : **pénicilline adaptée à l'âge et au poids** (7 jours d'après l'AAE). **Pas de doxycycline** en première intention (cycline interdite avant 8 à 12 ans, pas de place dans le protocole français)",
          "**Tétanos** : vérifier le carnet et l'état de la plaie. Enfant à jour : rien. **Non à jour, plaie mineure et propre : une dose de vaccin** contenant la valence tétanique, rapidement. **Non à jour, plaie majeure ou souillée de terre : avis médical urgent** (vaccin et immunoglobulines)"
        ] },
        "**Radiographies** : seulement celles qui changent la décision (principe ALARA) ; la panoramique n'est pas systématique (elle sert à chercher une fracture condylienne ou mandibulaire) ; le CBCT est rarement indiqué chez le jeune enfant.",
        "**Consentement du représentant légal** et **certificat médical initial** (CMI) systématique : voir le Temps 1. L'urgence ne doit pas retarder les soins urgents si le consentement ne peut pas être recueilli à temps ; les démarches sont tracées dans le dossier."
      ],
      etapes: [
        { cas: "Pour toutes les dents", titre: "Temps 1 – Accueil, urgence médicale, anamnèse et examen", details: [
          { t: "**Écarter d'abord une urgence médicale**", sub: ["Traumatisme crânien ou facial, détresse respiratoire ou suspicion d'inhalation, hémorragie importante : **15 ou 112**", "Au téléphone : âge, circonstances, dent de lait ou permanente, état général, dent ou fragment retrouvé, toux brutale ou sifflement (inhalation)"] },
          { t: "**Rassurer l'enfant** et ses parents", sub: ["Ne pas culpabiliser : un traumatisme arrive à beaucoup d'enfants, le plus souvent à la maison", "Dans la majorité des cas, la dent permanente ne garde aucune séquelle ; informer **sans minimiser**", "Antalgique si douleur : **paracétamol 15 mg/kg**, 60 mg/kg par jour au plus", "Gestion de l'anxiété : voir [la fiche MEOPA](#/pedodontie/meopa) ; approche progressive, limiter l'attente en salle d'attente"] },
          { t: "**Consentement**", sub: ["Identifier le **représentant légal**, recueillir son consentement, associer l'enfant selon sa maturité", "Si le consentement ne peut pas être recueilli à temps, l'urgence ne retarde pas les soins urgents ; tracer dans le dossier"] },
          { t: "**Anamnèse**", sub: [
            "**Date, heure, lieu, mécanisme** du choc, circonstances (tiers impliqué ?) ; **le récit correspond-il aux lésions ?** (voir « Suspicion de maltraitance »)",
            "Signes généraux depuis le choc, retentissement fonctionnel : l'enfant a-t-il pu manger, a-t-il repris la tétine, saignement abondant ou persistant ?",
            "Maladie générale (cardiopathie à risque d'endocardite), allergies, vaccination antitétanique",
            "Dent ou fragment retrouvé ? Temps passé hors de la bouche et **milieu de conservation** (avulsion)",
            "Parents stressés, récit incomplet : à cet âge, l'enfant confond souvent douleur et gêne"
          ] },
          { t: "**Examen cranio-facial et des tissus mous**", sub: [
            "Du général au particulier ; ne pas se limiter à la dent traumatisée",
            "**Menton** touché : chercher une fracture condylienne (douleur devant l'oreille, ouverture limitée ou déviée, asymétrie, malocclusion nouvelle)",
            "**Palper** (mobilité de la dent et de l'os alvéolaire) ; examiner l'occlusion : une interférence peut orienter vers l'extraction",
            "Lèvres, joues, langue, plancher, palais, gencive, freins : abrasion, plaie, hématome, œdème, corps étranger ; **irriguer** au sérum physiologique et éliminer les débris",
            "Dent ou fragment manquant : ingestion, inhalation, impaction, expulsion, fragment dans la lèvre (radiographie des tissus mous)"
          ] },
          { t: "**Examen de la dent**", sub: [
            "Occlusion, mobilité, position et couleur, douleur à la percussion (le plus souvent positive juste après le choc ; un son métallique évoque une ankylose), saignement du sulcus",
            { t: "**Dent permanente** : test de sensibilité au froid, pour avoir un état de référence ; positif = bon signe, négatif = ne prouve pas la nécrose", v: "permanente", soin: "Test de sensibilité au froid, pour avoir un état de référence ; positif = bon signe, négatif = ne prouve pas la nécrose" },
            { t: "**Dent temporaire** : pas de test de sensibilité (peu fiable, non recommandé)", v: "temporaire", soin: "Pas de test de sensibilité (peu fiable, non recommandé)" }
          ] },
          { t: "**Photographies** extra-orales et intra-orales", sub: ["Fortement recommandées : état initial, suivi des tissus mous et de la couleur, valeur médico-légale"] },
          { t: "**Certificat médical initial (CMI)**", sub: [
            "À rédiger **systématiquement**, avec l'assistant [Rédiger le certificat](#/cmi) : lésions décrites de façon précise et objective, soins réalisés et prévisibles, **réserves pronostiques** (surtout pour la dent permanente en développement)",
            "Circonstances et doléances rapportées entre guillemets, sans conclure sur la responsabilité d'un tiers",
            "**Le remettre au représentant légal** et en conserver un double"
          ] }
        ], materiel: ["gants", "sérum physiologique", { t: "test au froid", v: "permanente" }, "appareil photo", "certificat médical initial"], validation: "l'examen" },
        { cas: "Pour toutes les dents", titre: "Temps 2 – Imagerie et diagnostic", details: [
          { t: "**Dent temporaire**", v: "temporaire", soin: "**Radiographie** rétro-alvéolaire ou occlusale", sub: ["Rétro-alvéolaire (capteur de taille 0, technique du parallélisme) **ou** occlusale (capteur de taille 2)", "Pas de radiographie pour une fracture de l'émail ou une commotion typique et isolée", "Si une radiographie de suivi est prévue : technique reproductible (angulateur, collimation rectangulaire)"] },
          { t: "**Dent permanente**", v: "permanente", soin: "**Radiographies**", sub: ["IADT 2020 : un cliché rétro-alvéolaire parallèle plus deux clichés sous d'autres incidences (verticale ou horizontale) et un cliché occlusal selon la lésion ; AAE 2026 : trois clichés rétro-alvéolaires parallèles et un occlusal", "Angulateur pour la reproductibilité ; sur dent immature, la radiographie montre aussi un défaut d'édification radiculaire", "CBCT seulement si les clichés ne suffisent pas à planifier le traitement (fracture radiculaire ou corono-radiculaire, luxation latérale)"] },
          { t: "**Radiographie des tissus mous** si un fragment est suspecté dans la lèvre ou la joue" },
          { t: "**Radioprotection**", sub: ["Justifier chaque cliché, éviter les reprises", "Parent qui tient l'enfant : hors du faisceau, avec un **tablier plombé**", "Collier thyroïdien non systématique : si la thyroïde ne peut pas être exclue du faisceau"] },
          { t: "**Poser le diagnostic** pour chaque dent", sub: ["Lésion des tissus durs (fracture) et du parodonte (luxation), souvent associées ; une fracture coronaire peut cacher une commotion ou une subluxation", "Blessure combinée (fracture et luxation) : le risque de nécrose augmente, **suivre le calendrier de la luxation**", { t: "Dent temporaire : position de la racine par rapport au **germe** de la dent permanente (clichés sous plusieurs angulations pour apprécier le sens du déplacement)", v: "temporaire" }] }
        ], materiel: ["radiographies", "tablier plombé"], validation: "le diagnostic" },

        { cas: "Dent temporaire", titre: "Temps 3 – Fractures", details: [
          { t: "**Émail seul**", img: "dt-amelaire", sub: ["Abstention, ou polissage en cas de bord coupant ou de gêne ; restauration de l'éclat de l'émail seulement en cas de demande esthétique (les parents sont souvent plus demandeurs que l'enfant)", "Pas de radiographie ni de suivi systématiques"] },
          { t: "**Émail et dentine**, sans exposition de la pulpe", img: "dt-amelodentinaire", sub: ["**Recouvrir toute la dentine exposée** de composite ou de verre ionomère (CVI ou CVIMAR) ; le choix dépend de l'isolation possible, de la proximité de la pulpe et de la coopération", "Examiner la profondeur de la fracture pour exclure une exposition pulpaire", "Le collage du fragment n'est pas la stratégie citée par l'IADT pour la dent temporaire", "Radiographie initiale facultative ; contrôle clinique à 6-8 semaines"] },
          { t: "**Fracture avec exposition pulpaire** : **on réalise toujours un geste** (pas d'abstention)", img: "dt-expo-pulpaire", sub: [
            "**Pulpotomie partielle** (dent restaurable et vitale), sous champ opératoire : hémostase, coiffage direct par ciment bioactif (**Biodentine**, MTA), voire CVI/CVIMAR, composite ou hydroxyde de calcium ; **IRM** encore utilisé au service. Voir [la fiche Pulpotomie sur dent temporaire](#/pedodontie/pulpotomie-temporaire)",
            "**Pulpotomie cervicale** si l'exposition est plus importante (dent restaurable et vitale)",
            "**Pulpectomie** si la préservation pulpaire n'est pas indiquée, la dent restaurable, le stade radiculaire et la coopération suffisants : ciment résorbable (oxyde de zinc-iodoforme-Ca(OH)₂ type Endoflas, eugénol, Ca(OH)₂-iodoforme type Vitapex)",
            "**Avulsion** si la dent n'est pas restaurable ou si le rapport bénéfice-risque d'un traitement pulpaire est défavorable",
            "Choix selon la restaurabilité, la vitalité et l'hémostase, le stade radiculaire et le délai avant l'exfoliation, la coopération et la possibilité de suivi. **Ne pas vouloir tout sauver** : quel bénéfice d'une pulpectomie mal réalisée, dans les hurlements, qui finit en extraction ?"
          ] },
          { t: "**Fracture corono-radiculaire**", img: ["dt-corono-radiculaire", "dt-corono-radiculaire-expo"], sub: [
            "**Retirer le fragment mobile**, puis évaluer la restaurabilité",
            "Sans exposition pulpaire, dent restaurable : couvrir la dentine exposée au **CVI**, puis restauration coronaire",
            "Avec exposition pulpaire, dent restaurable : pulpotomie partielle, pulpotomie cervicale ou pulpectomie (mêmes critères que ci-dessus)",
            "Dent non restaurable : **extraction** ; un fragment radiculaire apical ferme peut être laissé en place, sans léser le germe"
          ] },
          { t: "**Fracture radiculaire**", img: "dt-radiculaire", sub: [
            "Fragment coronaire non déplacé : abstention",
            "Déplacé, sans gêne occlusale majeure et peu mobile : le laisser se repositionner seul",
            "Déplacé, très mobile et gênant l'occlusion, sous anesthésie : soit **repositionnement doux et contention souple de 4 semaines** si la coopération le permet, soit extraction du **seul fragment coronaire** (le fragment apical reste en place). L'abstention peut aussi être un bon choix : quel bénéfice d'une contention dans la salive, qui se détache en quelques jours et qu'on doit déposer sans coopération ?"
          ] },
          { t: "**Fracture alvéolaire** (plusieurs dents bougent ensemble quand on en mobilise une)", img: "dt-alveolaire", sub: ["Repositionner doucement le segment déplacé, **contention souple de 4 semaines** collée aux dents voisines non traumatisées", "Adresser à une équipe expérimentée en traumatologie pédiatrique : une anesthésie générale peut être nécessaire selon l'étendue et la coopération"] }
        ], materiel: ["verre ionomère ou composite", "Biodentine", "IRM", "anesthésie locale", "contention souple"], validation: "le geste choisi" },
        { cas: "Dent temporaire", titre: "Temps 4 – Luxations", details: [
          { t: "**Commotion ou subluxation**", img: ["dt-commotion", "dt-subluxation"], sub: ["Abstention thérapeutique, avec surveillance", "La mobilité doit diminuer ; sa persistance ou son augmentation est défavorable (une succion non nutritive ou un nouveau choc l'entretiennent)", "Subluxation : radiographie initiale ; commotion typique et isolée : pas de radiographie de référence"] },
          { t: "**Extrusion**", img: "dt-extrusion", sub: ["Abstention si la dent ne gêne pas l'occlusion et n'est pas excessivement mobile : repositionnement spontané, souvent dans les 6 mois", "Dent excessivement mobile, gênant l'occlusion ou sortie de plus de 3 mm : **extraction** sous anesthésie", "Le **repositionnement dans l'alvéole n'est plus recommandé** (IADT)"] },
          { t: "**Luxation latérale**", img: "dt-laterale", sub: [
            "Pas ou peu de gêne à l'occlusion : abstention, repositionnement spontané (souvent en moins de 6 mois)",
            "Dent très déplacée, gênant l'occlusion ou risque d'ingestion ou d'inhalation : **extraction** sous anesthésie ; alternative : repositionnement doux, puis **contention souple de 4 semaines** si la dent est instable"
          ] },
          { t: "**Intrusion**", img: "dt-intrusion", sub: [
            "**Abstention : laisser la dent se ré-ériger seule**, quelle que soit la direction de l'impaction (souvent en 6 mois, parfois 1 an)",
            "**Adressage rapide** (dans les jours qui suivent) à une équipe habituée aux traumatismes de l'enfant",
            "**Ne pas extraire d'emblée**, même si l'apex est dirigé vers le germe permanent"
          ] }
        ], materiel: ["anesthésie locale", "contention souple"], validation: "le geste choisi" },
        { cas: "Dent temporaire", titre: "Temps 5 – Avulsion et information des parents", details: [
          { t: "**Ne jamais réimplanter une dent temporaire**", img: "dt-expulsion", sub: ["Elle peut léser le germe ou perturber son éruption", "Charge de soins disproportionnée pour un bénéfice non démontré (réimplantation, contention, dépose, traitement canalaire)", "Une dent réimplantée et instable expose au risque d'**aspiration**, la principale complication médicale redoutée"] },
          { t: "**Retrouver la dent**", sub: ["Si elle n'est pas apportée, ne pas conclure d'emblée à l'expulsion : chercher une **impaction**, une inclusion dans les tissus mous, une aspiration ; **radiographie intra-orale** pour exclure l'impaction", "Introuvable : urgences médicales, surtout s'il y a des signes respiratoires (palper les tissus mous, penser aux fosses nasales)"] },
          { t: "**Informer les parents** des conséquences possibles sur la dent permanente", sub: ["Surtout après intrusion, expulsion ou fracture alvéolaire : défaut de l'émail, dilacération, trouble d'éruption, plus rarement arrêt de l'édification radiculaire ou séquestration du germe", "Le noter dans le dossier et dans le CMI"] }
        ], materiel: ["radiographies"] },

        { cas: "Dent permanente immature (apex ouvert)", titre: "Temps 3 – Fractures", details: [
          { t: "**Fêlure de l'émail**", img: "dp-felure", sub: ["Abstention dans la majorité des cas", "Fêlure importante : mordançage et résine adhésive pour limiter la coloration et la contamination bactérienne", "Pas de suivi si on est certain qu'il s'agit d'une fêlure isolée"] },
          { t: "**Émail seul ou émail et dentine** sans exposition de la pulpe", img: "dp-amelaire", sub: [
            "**Fragment retrouvé** : le recoller (s'il est sec, le **réhydrater 15 à 20 minutes** dans l'eau ou le sérum avant)",
            "Sinon : composite, ou verre ionomère sur la dentine exposée (provisoire si la restauration définitive est différée) ; défaut minime de l'émail : polissage",
            "Dentine à moins de 0,5 mm de la pulpe (pulpe rose, sans saignement) : fond d'**hydroxyde de calcium** recouvert d'un verre ionomère avant la restauration ; **pas de composite au contact direct de la pulpe**"
          ] },
          { t: "**Exposition de la pulpe** : la **préserver**", sub: [
            "**Coiffage direct** ou **pulpotomie partielle** (de préférence si l'exposition est importante ou la prise en charge différée) avec un **silicate de calcium hydraulique non colorant** (**Biodentine**) ; hydroxyde de calcium possible ; **pas d'IRM**",
            "**Pulpotomie cervicale** si l'hémostase n'est pas obtenue en **5 minutes**",
            "Puis reconstitution coronaire étanche ou recollage du fragment (réhydraté)",
            "Pulpe nécrosée, ou ancrage corono-radiculaire nécessaire : traitement endodontique, ou **apexification ou revitalisation** sur dent immature",
            "Une thérapeutique conservatrice reste possible même si la consultation est retardée"
          ] },
          { t: "**Fracture corono-radiculaire**", img: ["dp-corono-radiculaire", "dp-corono-radiculaire-expo"], sub: [
            "Protéger la dentine ou la pulpe exposée en attendant le traitement définitif",
            "**Stabiliser** provisoirement le fragment mobile aux dents voisines (quelques jours), ou le **retirer** (± gingivectomie) puis restaurer : protection au **CVI**, ou restauration au composite si la limite est accessible",
            "Avec exposition pulpaire : retrait du fragment, puis thérapeutique pulpaire conservatrice ou endodontique avant restauration (isolation difficile, à essayer)",
            "Plan ultérieur selon la coopération, l'accessibilité de la limite cervicale et les compétences : **extrusion orthodontique**, **extrusion chirurgicale**, réimplantation intentionnelle, enfouissement radiculaire, extraction, autotransplantation"
          ] },
          { t: "**Fracture radiculaire**", img: "dp-radiculaire", sub: [
            "Fragment **non déplacé et non mobile** : abstention, pas de contention systématique, surveillance clinique et radiographique",
            "Fragment **déplacé ou mobile** : **repositionnement précoce**, contrôle radiographique, **contention passive et souple de 4 semaines** (jusqu'à 4 mois si la fracture est cervicale)",
            "**Aucun traitement canalaire** le jour de l'accident ; cicatrisation favorable dans environ 80 % des cas",
            "Nécrose et infection du fragment coronaire seul : traitement endodontique **jusqu'à la ligne de fracture**, sans instrumenter le fragment apical (souvent vital)"
          ] },
          { t: "**Fracture alvéolaire**", img: "dp-alveolaire", sub: ["Repositionner le segment, **contention passive et souple de 4 semaines**, suturer les plaies gingivales", "Pas de traitement canalaire d'emblée : surveiller le statut pulpaire de toutes les dents du segment"] }
        ], materiel: ["Biodentine", "verre ionomère", "composite", "contention souple", "digue"], astuce: "Une dent immature dont la pulpe est conservée continue à former sa racine : toujours essayer de la préserver.", validation: "le traitement" },
        { cas: "Dent permanente immature (apex ouvert)", titre: "Temps 4 – Luxations", details: [
          { t: "**Commotion**", img: "dp-commotion", sub: ["Abstention", "Vérifier le statut pulpaire sur une durée longue : une réponse négative peut persister 8 semaines, voire 3 à 6 mois, sans prouver la nécrose"] },
          { t: "**Subluxation**", img: "dp-subluxation", sub: ["Abstention dans la majorité des cas", "**Contention passive et souple de 2 semaines au plus**, seulement si la dent est très mobile ou douloureuse à la mastication"] },
          { t: "**Extrusion**", img: "dp-extrusion", sub: ["Sous anesthésie, **repousser doucement** la dent dans son alvéole (au doigt ou au davier), contrôle radiographique", "**Contention souple de 2 semaines** (4 semaines de plus, soit 6 en tout, si fracture de l'os marginal)", "Pas d'endodontie précoce sur dent immature : la revascularisation spontanée est attendue"] },
          { t: "**Luxation latérale**", img: "dp-laterale", sub: [
            "Sous anesthésie, **déverrouiller la dent** de sa position osseuse puis la replacer doucement par pression digitale ; contrôle radiographique",
            "**Contention souple de 4 semaines** (plus longtemps si fracture alvéolaire importante) ; suturer les lacérations gingivales",
            "**Revascularisation spontanée** possible : traiter seulement si nécrose infectée ou résorption inflammatoire (traitement adapté à la dent immature)"
          ] },
          { t: "**Intrusion**", img: "dp-intrusion", sub: [
            "**Abstention : ré-éruption spontanée attendue**, quelle que soit la profondeur de l'intrusion",
            "**Sans ré-éruption à 4 semaines** : traction orthodontique, pour éviter une ankylose définitive",
            "**Pas d'endodontie précoce** (surtout pas sur dent immature) : traiter seulement en cas de nécrose ou d'infection (régénération ou apexification) ; exception : intrusion associée à une fracture coronaire, endodontie immédiate ou précoce envisageable (IADT)"
          ] }
        ], materiel: ["anesthésie locale", "contention souple"], validation: "le geste choisi" },
        { cas: "Dent permanente immature (apex ouvert)", titre: "Temps 5 – Avulsion", details: [
          { t: "**Sur les lieux de l'accident** (conseil par téléphone)", sub: [
            "S'assurer que c'est une **dent permanente** ; garder le calme",
            "Prendre la dent par la **couronne**, ne pas toucher la racine ; si elle est sale, la rincer au lait, au sérum ou à la salive, **sans frotter ni désinfecter**",
            "**La remettre immédiatement dans son alvéole**, l'enfant mordant dans une compresse ou un mouchoir",
            "Impossible : la placer dès que possible dans du **lait**, puis HBSS, salive recueillie ou sérum physiologique (l'eau est un mauvais milieu, mais meilleure que la dent séchée à l'air), et consulter sans attendre"
          ] },
          { t: "**Classer la dent** selon le temps passé à sec et le milieu", sub: ["**Groupe A** : réimplantée sur place en moins de 15 minutes, cellules du ligament probablement viables", "**Groupe B** : milieu adapté et moins de 60 minutes à sec, cellules viables mais compromises", "**Groupe C** : plus de 60 minutes à sec, cellules considérées comme non viables"] },
          { t: "**Groupe A : dent déjà remise en place**", sub: [
            "Nettoyer la zone (eau, sérum ou chlorhexidine), **vérifier la position** en bouche et à la radiographie, laisser la dent en place",
            "Mal positionnée ou dans le mauvais alvéole : la corriger sous anesthésie par une légère pression digitale ; elle peut être ressortie et réimplantée jusqu'à **48 h** après le traumatisme"
          ] },
          { t: "**Groupe B : moins de 60 minutes à sec**", sub: [
            "Retirer les débris en secouant doucement la dent dans son milieu ou au filet de sérum ; la laisser dans le milieu pendant l'examen",
            "**Anesthésie locale**, de préférence sans vasoconstricteur",
            "Irriguer l'alvéole au sérum, retirer le caillot, repositionner la paroi si elle est fracturée",
            "**Réimplanter lentement** par pression digitale douce ou au davier, **vérifier** la position (clinique et radiographie)"
          ] },
          { t: "**Groupe C : plus de 60 minutes à sec**", sub: ["Même technique de réimplantation : elle reste presque toujours la bonne décision (maintenir esthétique et fonction, préserver l'os, garder des options)", "Pronostic parodontal défavorable : **ankylose** et résorption de remplacement très probables ; chez l'enfant, surveiller l'**infraposition** (décoronation à discuter plus tard)"] },
          { t: "**Contention et suites**", sub: [
            "**Contention passive et souple de 2 semaines** (fil de 0,4 mm au plus, ou nylon de 0,13 à 0,25 mm), composite **loin de la gencive** ; 4 semaines si fracture alvéolaire ; suturer les plaies gingivales",
            "**Antibiotique, tétanos** : voir « Médicaments » ci-dessus",
            "**Pas de traitement canalaire d'emblée** : l'objectif est la **revascularisation** spontanée de la pulpe et la poursuite de l'édification radiculaire ; le risque de résorption inflammatoire (très rapide chez l'enfant) reste à surveiller",
            "**Nécrose infectée** : revitalisation ou apexification. **Résorption inflammatoire** : urgence endodontique, traitement canalaire immédiat avec hydroxyde de calcium 3 à 4 semaines",
            "Antibiotique topique sur la racine avant réimplantation : **non recommandé**"
          ] }
        ], materiel: ["anesthésie locale", "sérum physiologique", "contention souple", "sutures"], astuce: "Chaque minute compte : la réimplantation immédiate est le meilleur traitement.", validation: "la réimplantation" },

        { cas: "Pour toutes les dents", titre: "Temps 6 – Consignes et rendez-vous", details: [
          { t: "**Consignes aux parents**", sub: ["Voir la section « Consignes »", "Remettre le calendrier des contrôles (voir [l'annexe](#annexe-0)) : **les contrôles sont à respecter même sans symptôme**"] },
          { t: "**Noter dans le dossier**", sub: ["Lésions de chaque dent, traitement fait, radiographies et photographies", "Information donnée sur le risque pour la dent permanente ; consentement ; CMI remis"] }
        ], materiel: ["dossier"] }
      ],
      suivi: [
        "**Le suivi est obligatoire** après un traumatisme : le calendrier dépend de la lésion et de la dent (voir [l'annexe](#annexe-0)) ; **blessure combinée** (fracture et luxation) : calendrier de la luxation",
        "**À chaque contrôle** : douleur, couleur, mobilité, percussion, fistule ou gonflement ; sensibilité pulpaire pour les dents permanentes ; photographies ; radiographie seulement si la clinique évoque une complication (hors clichés programmés)",
        "**Dent temporaire** : une dyschromie est la séquelle la plus fréquente ; **une dyschromie isolée n'est pas une indication de traitement**. Gris foncé persistant : n'évoque une infection que s'il s'y ajoute au moins un autre signe clinique ou radiographique. Jaunâtre : en général une oblitération pulpaire, évolution favorable",
        "**Dent permanente immature** : vérifier que la **racine continue de se former** ; un canal qui s'oblitère après réimplantation est attendu et correspond à la cicatrisation pulpaire",
        "**Signes défavorables** : fistule, gonflement, mobilité croissante, résorption, absence d'édification radiculaire, pas de ré-éruption ou de réalignement, ankylose (son métallique, infraposition) : prise en charge spécialisée",
        "**Après avulsion ou intrusion d'une dent temporaire** : suivre l'éruption de la dent permanente (contrôle vers 6 ans)",
        "**Suivi long** : un suivi pluridisciplinaire peut s'étendre sur des années (pédodontiste, endodontiste, orthodontiste, chirurgien oral, implantologue) ; ne pas clore trop vite le dossier d'assurance, les réserves du CMI portent sur l'évolution à long terme"
      ],
      consignes: [
        "**Soigner la zone** : nettoyer doucement avec une brosse souple ou un coton-tige ; **chlorhexidine 0,12 % sans alcool**, deux fois par jour, 7 jours pour une dent temporaire (7 à 14 jours pour une dent permanente, si l'enfant sait recracher ; 2 semaines après réimplantation).",
        "**Alimentation molle** quelques jours, sans mordre avec la dent traumatisée.",
        "**Éviter un nouveau choc** : pas de sport de contact ni d'activité à risque pendant la cicatrisation ; réduire ou arrêter le pouce et la tétine.",
        "**Douleur** : paracétamol, 15 mg/kg par prise, toutes les 6 heures si besoin, sans dépasser 60 mg/kg par jour.",
        "**Revenir vite** en cas de douleur persistante ou croissante, de refus de manger ou de mordre, de gonflement de la gencive, de bouton sur la gencive, de dent qui bouge davantage ou qui change durablement de couleur.",
        "**Venir à tous les contrôles**, même en l'absence de symptôme : l'enfant peut ne pas se plaindre alors qu'une infection est présente.",
        "**Vaccin antitétanique** : vérifier le carnet de santé.",
        "**Lèvre blessée** : après cicatrisation complète, un massage des zones touchées favorise la vascularisation et évite la fibrose."
      ],
      complications: [
        { t: "**Dent temporaire**", sub: [
          "**Dyschromie** (la plus fréquente), oblitération canalaire",
          "**Nécrose pulpaire et infection** : douleur ou sensibilité persistante, fistule, abcès, mobilité croissante, radioclarté péri-apicale, résorption infectieuse : pulpectomie si la dent est restaurable et le suivi possible, sinon extraction",
          "**Résorptions** : inflammatoire externe (supprimer la source infectieuse), de remplacement avec **ankylose** (pas de rééruption, infraocclusion, aucun traitement pulpaire ne l'arrête), de surface (réparation, simple surveillance), atypique (surveillance)"
        ] },
        { t: "**Séquelles pour la dent permanente** (surtout après intrusion ou expulsion)", sub: [
          "**Défauts de l'émail** (les plus fréquents) : opacité délimitée, hypoplasie localisée (dent de Turner)",
          "**Dilacération** coronaire ou radiculaire, duplication ou angulation radiculaire, malformation de type odontome (rare)",
          "**Arrêt de l'édification radiculaire**, séquestration du germe (rare et sévère, après un traumatisme très précoce ou une infection chronique de la dent temporaire)",
          "**Troubles de l'éruption** : ectopique, retardée ou impaction, précoce"
        ] },
        { t: "**Dent permanente immature**", sub: [
          "**Nécrose pulpaire** et arrêt de l'édification radiculaire (racine courte, parois fines, dent fragile)",
          "**Résorption inflammatoire externe** liée à l'infection : très rapide chez l'enfant, parfois dès 3 à 4 semaines ; traitement canalaire sans délai",
          "**Ankylose** et résorption de remplacement : infraposition de la dent, trouble de croissance de l'os alvéolaire ; ne pas tracter une dent ankylosée en orthodontie ; décoronation à discuter",
          "**Transient apical breakdown** : dyschromie et réponse négative transitoires après luxation, qui peuvent mimer une nécrose ; l'évolution confirme le diagnostic, **pas d'endodontie** si elle se confirme",
          "Oblitération canalaire, coloration"
        ] },
        "**Angoisse** de l'enfant et stress post-traumatique : limiter les gestes invasifs au premier rendez-vous"
      ],
      erreurs: [
        "**Réimplanter une dent temporaire**",
        "**Extraire d'emblée** une dent temporaire intrusée ou luxée, ou multiplier les extractions au premier rendez-vous",
        "**Vouloir tout sauver** sur une dent temporaire (pulpectomie sous cris), ou au contraire **s'abstenir** devant une exposition pulpaire de dent temporaire",
        "**Traiter le canal** d'une dent permanente immature le jour de l'accident, sans signe d'infection ; conclure à la nécrose sur un **seul test de sensibilité négatif**",
        "**Poser un composite ou de l'IRM** au contact de la pulpe d'une dent permanente",
        "**Laisser sécher** la dent avulsée, la **frotter** ou la désinfecter, la conserver dans l'eau du robinet",
        "**Contention rigide**, trop longue, ou **colle sur la gencive**",
        "**Oublier de chercher** la dent ou le fragment manquant",
        "**Oublier** le consentement, le **certificat médical initial**, les photographies, le tétanos, et la suspicion de maltraitance quand le récit ne colle pas",
        "**Ne pas revoir** l'enfant ou ne pas prévenir les parents des risques pour la dent permanente"
      ],
      references: [
        "Cours de traumatologie de la **dent temporaire** (Dr R. Hainot, avec le concours du Dr J. Chum, UE1-EC1) : prise en charge, certificat médical initial, maltraitance, thérapeutiques, suivi, complications ; **schémas des traumatismes** tirés des deux cours",
        "Cours de traumatologie de la **dent permanente** (Dr R. Hainot, OD4, 2026-2027) : dents immatures, évaluation pulpaire, résorptions, thérapeutiques, avulsion, antibiotiques, suivi ; références citées : IADT 2020, ESE 2021 et 2023, EAPD 2025, AAE 2026, HAS 2026",
        "[Day PF et al. IADT guidelines for the management of traumatic dental injuries: 3. Injuries in the primary dentition. Dent Traumatol 2020](https://doi.org/10.1111/edt.12576) : dent temporaire",
        "[Bourguignon C et al. IADT guidelines for the management of traumatic dental injuries: 1. Fractures and luxations. Dent Traumatol 2020](https://doi.org/10.1111/edt.12578) : fractures et luxations de la dent permanente, dent immature",
        "[Fouad AF et al. IADT guidelines for the management of traumatic dental injuries: 2. Avulsion of permanent teeth. Dent Traumatol 2020](https://doi.org/10.1111/edt.12573) : avulsion, dent à apex ouvert, contention, suivi",
        "[Levin L et al. IADT guidelines for the management of traumatic dental injuries: General introduction. Dent Traumatol 2020](https://doi.org/10.1111/edt.12574)",
        "Les produits du service pour la contention et l'équipe d'orientation restent à confirmer avec l'encadrant."
      ]
    }
  ]
});

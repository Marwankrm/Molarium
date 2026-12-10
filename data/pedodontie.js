window.DISCIPLINES = window.DISCIPLINES || [];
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
  description: "Soins de l'enfant : prévention de la carie (séance de prévention, HAS 2026), carie profonde des dents temporaires (EAPD), pulpotomie, scellement de sillons.",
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
        "Si risque élevé : **vernis fluoré** et matériel de scellement : produits du service [[à préciser]]",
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
          { t: "**Vernis fluoré**", sub: ["Dents temporaires et permanentes", "2 à 4 fois par an, à 3 à 6 mois d'intervalle, en complément du dentifrice"] },
          { t: "**Gel fluoré ou bain de bouche**", sub: ["À partir de 6 ans seulement, selon le risque", "Capacité à recracher nécessaire (gel déconseillé avant 6 ans)"] },
          { t: "**Scellement des sillons** (résine) des molaires permanentes", sub: ["Autour de 6 et 12 ans, à l'éruption des molaires ; en priorité si risque élevé", "Peut être associé au vernis fluoré (voir [la fiche Scellement de sillons](#/pedodontie/scellement-sillons))"] },
          { t: "**Lésions actives difficiles à soigner**", sub: ["Fluorure diamine d'argent, technique de Hall sur molaires temporaires (voir [la fiche Carie profonde](#/pedodontie/carie-profonde-temporaire))", "Informer de la coloration noire due au fluorure diamine d'argent"] }
        ], materiel: ["vernis fluoré", "matériel de scellement"] },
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
      id: "carie-profonde-temporaire",
      titre: "Carie profonde sur dent temporaire",
      resume: "Arbre décisionnel EAPD : fluorure diamine d'argent, technique de Hall, curetage sélectif, coiffage indirect, pulpotomie et choix des matériaux de restauration.",
      duree: "Selon la technique",
      niveau: "Étudiant encadré",
      statut: "brouillon",
      sourceType: "Guidance EAPD 2022",
      maj: "2026-11",
      indications: ["Lésion carieuse profonde sur molaire temporaire, pulpe vitale"],
      contreIndications: ["Signes d'atteinte pulpaire irréversible ou de nécrose : voir pulpotomie / pulpectomie / avulsion", "Enfant très coopérant requis pour les techniques complexes : adapter selon le comportement"],
      materiel: [
        "**Fluorure diamine d'argent (SDF) 38 %** : 1 à 2 applications par an",
        "**Couronnes préformées métalliques** (technique de Hall)",
        "Ciments verre ionomère, verre ionomère à haute viscosité, verre ionomère modifié par résine",
        "Compomères, composites hybrides ou bulk-fill",
        "Lampe à photopolymériser calibrée"
      ],
      alertes: [
        "**Utiliser la technique la moins invasive** permettant un résultat prévisible.",
        "Un **bon scellement coronaire** est essentiel pour préserver une pulpe vitale.",
        "Ne plus utiliser l'amalgame sur dent temporaire (convention de Minamata) ; ne pas utiliser le formocrésol en pulpotomie.",
        "L'ART (restauration atraumatique) n'est pas recommandé pour les caries multi-faces."
      ],
      etapes: [
        { titre: "Évaluer", details: ["Risque carieux, comportement de l'enfant", "Radiographie : profondeur de la lésion, état de la furcation et du périapex", "Symptômes pulpaires (douleur spontanée, fistule, mobilité)"] },
        { titre: "Mesures non invasives", details: [{ t: "**SDF 38 %**", sub: ["Une à deux fois par an, avantage pour l'arrêt de la carie, meilleurs résultats avec deux applications annuelles", "Intéressant chez l'enfant à haut risque carieux ou très jeune pour retarder un traitement invasif"] }] },
        { titre: "Technique de Hall", details: [{ t: "Couronne préformée métallique posée **sans anesthésie ni élimination de la carie**", sub: ["Réduit le risque de douleur et d'échec de la restauration", "Mieux acceptée par enfants et parents"] }, "Les couronnes préformées sont aussi recommandées sur les molaires temporaires traitées endodontiquement"] },
        { titre: "Élimination sélective du tissu carié", details: ["**Curetage sélectif (en une étape) ou en deux temps** : à envisager pour les lésions atteignant le tiers ou le quart interne de la dentine, en l'absence de signes de pulpite irréversible, afin d'éviter l'exposition pulpaire", "Coiffage indirect : taux de succès élevé ; **Biodentine** très utilisée au service"] },
        { titre: "Pulpotomie (si exposition ou pulpite réversible)", details: ["Recommandée : taux de succès élevés", "Au service : **Biodentine** (très utilisée)",
          "Recommandations : **MTA** ou **sulfate ferrique** équivalents",
          "Formocrésol à abandonner",
          "**Hydroxyde de calcium : le moins performant, déconseillé**", "Coiffage direct : usage limité (dents asymptomatiques, conditions non infectieuses)", "Pulpectomie : pas en 1re intention sur molaire temporaire vitale ; envisageable plutôt que l'avulsion si perte d'espace ou absence de successeur"] },
        { titre: "Restauration", details: [
          "**Classe I** : verre ionomère (GIC, HVGIC, RMGIC), compomère ou composite hybride / bulk-fill",
          { t: "**Classe II**", sub: ["Compomère, composite hybride ou bulk-fill", "HVGIC/RMGIC avec prudence", "**Verre ionomère renforcé de métal et glass carbomer non recommandés**"] },
          "Multi-faces : privilégier la couronne préformée"
        ], astuce: "Lampe calibrée et polymérisation suffisante (en tenant compte de la couche inhibée par l'oxygène)." },
        { titre: "Suivi", details: ["Le critère de succès principal est **clinique** ; ne pas réintervenir sur un seul échec radiographique"] }
      ],
      references: [
        "[Duggal M. et al. Best clinical practice guidance for treating deep carious lesions in primary teeth: an EAPD policy document. Eur Arch Paediatr Dent 2022;23:659-666](https://pmc.ncbi.nlm.nih.gov/articles/PMC9637614/)"
      ]
    },
    {
      id: "pulpotomie-temporaire",
      titre: "Pulpotomie sur molaire temporaire",
      resume: "Pulpotomie d'une molaire temporaire à pulpe vitale : indications, médicament, restauration étanche.",
      duree: "30 à 40 min",
      niveau: "Étudiant encadré",
      statut: "brouillon",
      sourceType: "Guidance EAPD 2022 + recommandation HAS 2026",
      maj: "2026-11",
      indications: ["Carie profonde avec exposition pulpaire sur dent temporaire", "Pulpe coronaire inflammatoire, pulpe radiculaire saine"],
      contreIndications: ["Abcès, fistule, mobilité pathologique", "Résorption radiculaire avancée", "Lésion de la furcation", "Enfant à risque d'endocardite : prise en charge selon la recommandation dédiée"],
      alertes: [
        "**Pas d'antibioprophylaxie en population générale** pour la pulpotomie de dent temporaire (HAS 2026, accord d'experts) ; recommandée au cas par cas chez l'enfant à risque infectieux augmenté.",
        "Médicament : **Biodentine** au service (très utilisée) ; recommandations : **MTA ou sulfate ferrique** (résultats comparables) ; **ne pas utiliser le formocrésol** (toxicité) ni l'hydroxyde de calcium (moins bons résultats).",
        "**Consentement des représentants légaux.**"
      ],
      materiel: ["Digue", "Fraises, curette", "Médicament de pulpotomie : **Biodentine** (MTA ou sulfate ferrique selon les recommandations)", "Matériau de restauration étanche : couronne préformée ou composite/compomère"],
      etapes: [
        { titre: "Évaluation et accord", details: ["Radiographie, évaluation du comportement", "Information et consentement des parents"] },
        { titre: "Anesthésie et isolation", details: ["Anesthésie locale adaptée à l'enfant", "Digue"] },
        { titre: "Exérèse de la pulpe coronaire", details: ["Ouverture de la chambre", "Amputation de la pulpe coronaire (curette ou fraise)", "Hémostase par compression"], astuce: "Une hémostase non obtenue rapidement oriente vers une pulpectomie ou une avulsion." },
        { titre: "Application du médicament", details: ["**Hémostase** d'abord : indispensable avant d'appliquer la Biodentine", "Placer la **Biodentine** directement dans la chambre pulpaire, bien adaptée aux parois (mélange en capsule : voir la page Matériaux)", "Obturer la chambre"] },
        { titre: "Restauration définitive", details: ["Étanchéité immédiate : couronne préformée ou restauration adhésive", "Contrôle radiographique"] }
      ],
      suivi: ["Évaluation **clinique** à 6 mois puis annuelle", "Surveillance jusqu'à l'exfoliation"],
      references: [
        "[EAPD – Best clinical practice guidance for deep carious lesions in primary teeth (2022)](https://pmc.ncbi.nlm.nih.gov/articles/PMC9637614/)",
        "[HAS – Prescription des antibiotiques en pratique bucco-dentaire (2026) – tableau 1](https://has-sante.fr/jcms/p_3525810/fr/prescription-des-antibiotiques-en-pratique-bucco-dentaire)"
      ]
    },
    {
      id: "scellement-sillons",
      titre: "Scellement de sillons",
      resume: "Mesure préventive sur molaires définitives à risque : sélection, isolation, collage, contrôle.",
      duree: "15 à 20 min / dent",
      niveau: "Étudiant",
      statut: "brouillon",
      sourceType: "À compléter par le service",
      maj: "2026-11",
      indications: ["Molaires permanentes à sillons profonds chez un enfant à risque carieux", "Dents récemment sorties"],
      contreIndications: ["Lésion carieuse cavitaire (restauration nécessaire)", "Isolation impossible"],
      etapes: [
        { titre: "Sélection et nettoyage", details: ["Évaluer le risque carieux", "Nettoyage des sillons et rinçage"] },
        { titre: "Isolation", details: ["Digue ou cotons et aspiration continue", "Séchage soigneux"] },
        { titre: "Mordançage et collage", details: ["Mordançage / adhésif selon le produit", "Application du **composite fluide** ; photopolymérisation"] },
        { titre: "Contrôle", details: ["Rétention et occlusion", "Contrôle à chaque visite"] }
      ],
      references: ["Aucune source externe n'a encore été intégrée à cette fiche : protocole et matériaux du service à renseigner."]
    }
  ]
});

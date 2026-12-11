window.DISCIPLINES = window.DISCIPLINES || [];
window.DISCIPLINES.push({
  id: "parodontologie",
  ordre: 6,
  nom: "Parodontologie",
  sigle: "PD",
  couleur: "#0b6e7f",
  description: "Examen parodontal, motivation à l'hygiène, gingivite et péricoronarite, détartrage, surfaçage, réévaluation, chirurgie, maintenance et urgences parodontales.",
  protocoles: [
    {
      id: "examen-parodontal",
      groupe: "Examen et plan de traitement",
      titre: "Examen parodontal initial",
      resume: "Recueil des données cliniques et radiologiques dans le logiciel Logos, diagnostic (stade, grade) et plan de traitement par étapes.",
      duree: "1 séance, 45 à 60 min",
      niveau: "Étudiant encadré",
      statut: "brouillon",
      sourceType: "Pratique du service (CHU) + classification 2018 + guideline EFP S3 2020",
      maj: "2026-11",
      hopital: [
        "**Charting** réalisé sur le logiciel **Logos** [[version à préciser]]",
        "**Relevés** : plaque, saignement, profondeur de poche, niveau d'attache, mobilité, atteinte de furcation",
        "**Radiographies** : bilan long cône et panoramique",
        "**Diagnostic de stade et de grade** posé",
        "**Validation par l'encadrant** : après le sondage"
      ],
      indications: ["Tout nouveau patient du service", "Suspicion de maladie parodontale (saignement, mobilité, migration, récession, halitose)"],
      materiel: [
        "Sonde parodontale graduée",
        "Logiciel **Logos** pour le charting parodontal",
        "Radiographies : **bilan long cône et panoramique**",
        "Révélateur de plaque **GC Tri Plaque ID Gel** (rose ou rouge : plaque récente ; bleu clair : plaque de plus de 48 h) ; miroir, sonde, précelle"
      ],
      alertes: [
        "Informer le patient du **diagnostic, des causes, des facteurs de risque, des alternatives et des risques/bénéfices**, y compris les conséquences d'un refus de traitement ; convenir d'un plan de soins personnalisé (EFP).",
        "**Facteurs favorisants** à rechercher dès l'examen : **tabac** et **diabète** (leur contrôle fait partie de l'étape 1), puis stress, obésité, génétique, médicaments, et les facteurs locaux (biofilm, tartre, débords de restauration).",
        "**Pas d'anesthésie locale pour le charting** : elle se fait après, pour le surfaçage.",
        "Chaque patient parodontal doit être inclus dans un programme de **maintenance** après le traitement actif."
      ],
      etapes: [
        { titre: "Temps 1 – Anamnèse et facteurs favorisants", details: [
          { t: "**Antécédents**", sub: ["**Parodontaux** : traitements antérieurs, perte de dents pour mobilité", "**Familiaux** : parodontite chez les parents ou la fratrie (terrain génétique)"] },
          { t: "**Facteurs favorisants généraux**", sub: [
            { t: "**Tabagisme**", sub: ["Quantité et durée", "Moins de 10 ou 10 cigarettes et plus par jour (modifie le grade)"] },
            { t: "**Diabète**", sub: ["Type, ancienneté, **HbA1c**", "HbA1c inférieure à 7 % ou de 7 % et plus (modifie le grade)"] },
            "**Obésité**, **stress**, mauvaise alimentation, manque de sommeil",
            "**Maladies inflammatoires chroniques** ; changements hormonaux (grossesse)",
            "**Médicaments** gingivo-hyperplasiants (ciclosporine, phénytoïne, inhibiteurs calciques) et **traitements immunosuppresseurs**"
          ] }
        ], materiel: ["questionnaire médical"] },
        { titre: "Temps 2 – Examen clinique et sondage", details: [{ t: "**Charting sans anesthésie locale**", sub: ["Le patient doit pouvoir signaler la **douleur ou la sensibilité** au sondage", "La vasoconstriction de l'anesthésique peut **diminuer le saignement** au sondage et fausser le relevé", "L'anesthésie vient **après** le charting, pour le surfaçage"] }, "**Indices de plaque et de saignement**, mobilité, atteinte de furcation (classes I à III), récessions, défauts intra-osseux", "**Sondage 6 sites par dent** : profondeur de poche, niveau d'attache clinique, saignement au sondage ; saisie dans **Logos**", { t: "**Facteurs locaux favorisants** à repérer", sub: ["**Biofilm** : hygiène insuffisante, plaque visible", "**Tartre** supra et sous-gingival", "**Débords** et restaurations ou prothèses inadaptées", "Dents en malposition, caries cervicales"] }], materiel: ["sonde parodontale", "Logos", "révélateur de plaque (GC Tri Plaque ID Gel)"], validation: "sondage" },
        { titre: "Temps 3 – Examen radiologique", details: ["**Bilan long cône et panoramique** : niveau osseux, lésions intra-osseuses, furcations", "Facteurs rétentifs de plaque : tartre, débords de restauration"], materiel: ["radiographies"] },
        { titre: "Temps 4 – Diagnostic et plan de traitement", details: [{ t: "Classification 2018", sub: ["**Stade (I à IV)** selon la sévérité et la complexité", "**Grade (A à C)** selon la vitesse de progression et les facteurs de risque (tabac, diabète)"] }, { t: "**Plan par étapes (EFP)**", sub: ["Étape 1 : hygiène et facteurs de risque", "Étape 2 : instrumentation", "Étape 3 : phase de thérapie additionnelle", "Étape 4 : maintenance"] },
          "**Donner le devis** au patient",
          "**Étape 1 (motivation à l'hygiène)** : [voir la fiche](#/parodontologie/motivation-hygiene)"], materiel: ["Logos", "fiche d'information"], astuce: "Consigner stade et grade dans le dossier : ils orientent le plan de traitement." }
      ],
      consignes: [
        "**Diagnostic expliqué** : maladie de la gencive et de l'os, qui se soigne mais demande une hygiène quotidienne rigoureuse et un suivi.",
        "**Facteurs de risque** : l'arrêt du tabac et l'équilibre du diabète font partie du traitement.",
        "**Prochaines étapes** : motivation à l'hygiène, puis traitement de la gencive en séances."
      ],
      erreurs: [
        "Sondage incomplet (moins de 6 sites par dent) ou saisie incomplète dans Logos",
        "Facteurs favorisants (tabac, diabète, médicaments, facteurs locaux) non recherchés ou non consignés",
        "Charting réalisé sous anesthésie locale",
        "Stade et grade non consignés ; plan de traitement non expliqué au patient",
        "Pas de validation de l'encadrant après le sondage"
      ],
      references: [
        "[Tonetti M.S., Greenwell H., Kornman K.S. Staging and grading of periodontitis: framework and proposal of a new classification and case definition. J Clin Periodontol 2018;45 Suppl 20:S149-S161](https://pubmed.ncbi.nlm.nih.gov/29926495/) — tabac et HbA1c comme modificateurs du grade",
        "[Sanz M. et al. Treatment of stage I-III periodontitis – The EFP S3 level clinical practice guideline. J Clin Periodontol 2020;47 Suppl 22:4-60](https://pmc.ncbi.nlm.nih.gov/articles/PMC7891343/)",
      ]
    },
    {
      id: "motivation-hygiene",
      groupe: "Étape 1 – Contrôle de la plaque et des facteurs de risque",
      titre: "Étape 1 – Séance de motivation à l'hygiène",
      resume: "Étape 1 du traitement. Objectifs : motivation du patient, changements comportementaux et contrôle des facteurs de risque locaux et systémiques (plaque, brossettes interdentaires, tabac, diabète). Pas d'étape 2 (surfaçage) tant que l'étape 1 n'est pas validée.",
      duree: "1 séance",
      niveau: "Étudiant encadré",
      statut: "brouillon",
      sourceType: "Guideline EFP S3 2020 + pratique courante – à compléter par le service",
      maj: "2026-11",
      hopital: [
        "**Choix des brosses et brossettes** : variable selon l'étudiant [[pas de produit imposé]]"
      ],
      indications: ["Tout patient atteint de gingivite ou de parodontite, **après l'examen initial** (charting, diagnostic, plan de traitement) et **avant** l'instrumentation sous-gingivale", "Réinstructions à chaque séance, puis à chaque séance de maintenance"],
      materiel: [
        "Révélateur de plaque **GC Tri Plaque ID Gel**",
        "Brosse à dents (manuelle ou électrique), **dentifrice fluoré**, **brossettes interdentaires** de tailles adaptées, éventuellement fil dentaire",
        "Miroir, modèle ou typodont de démonstration",
        "Fiche de conseils d'hygiène"
      ],
      alertes: [
        "**Objectifs de l'étape 1** : **motivation du patient**, **changements comportementaux** et **contrôle des facteurs de risque locaux et systémiques**.",
        "**Pas d'étape 2 si l'étape 1 n'est pas validée** : le surfaçage ne commence qu'une fois l'étape 1 atteinte (voir la fiche [Surfaçage radiculaire](#/parodontologie/surfacage-radiculaire)).",
        "**Ordre** : examen initial et diagnostic d'abord, puis motivation. L'étape 1 concerne **tous** les patients atteints de parodontite, quel que soit le stade, et doit être **réévaluée fréquemment** pour entretenir la motivation et l'adhésion (EFP).",
        "**Les pratiques d'hygiène sont déterminantes à toutes les étapes** du traitement (EFP).",
        "L'**entretien motivationnel** ou la thérapie cognitivo-comportementale n'ont pas montré d'impact significatif : privilégier la démonstration pratique et le suivi.",
        "**Arrêt du tabac** et **contrôle du diabète** : recommandés dès l'étape 1."
      ],
      etapes: [
        { titre: "Séance – Indices de plaque et enseignement de l'hygiène", details: [
          "**Révélation de plaque**, relevé de l'indice de plaque et de saignement, **comparé à l'examen initial** ; montrer les zones à problème au miroir",
          "**Démonstration du brossage**, choix et essai des **brossettes interdentaires**",
          "**Dire au patient d'utiliser un dentifrice fluoré**",
          "**Détartrage supra-gingival et polissage** : [voir la fiche](#/parodontologie/detartrage-polissage)",
          { t: "**Facteurs favorisants à aborder avec le patient**", sub: ["**Tabagisme** et **diabète** (HbA1c)", "Obésité, stress, alimentation, sommeil", "Maladies inflammatoires chroniques, grossesse", "Médicaments gingivo-hyperplasiants et immunosuppresseurs"] },
          { t: "**Passage à l'étape 2 (surfaçage)** seulement si l'étape 1 est validée", sub: ["**Patient motivé**, gestes d'hygiène maîtrisés (il refait le geste devant l'étudiant)", "**Détartrage supra-gingival et polissage** réalisés",
            "**Contrôle de plaque** satisfaisant par rapport à l'examen initial", "**Facteurs de risque** locaux et systémiques pris en charge (tabac, diabète, tartre, débords)", "Sinon : **refaire une séance** de motivation et de contrôle", "Fiche : [Surfaçage radiculaire](#/parodontologie/surfacage-radiculaire)"] }
        ], materiel: ["révélateur de plaque", "brosse à dents", "dentifrice fluoré", "brossettes interdentaires", "miroir"], validation: "étape 1, avant de passer au surfaçage", astuce: "Le patient doit refaire le geste devant l'étudiant : c'est la démonstration qui compte." }
      ],
      consignes: [
        "**Brossage** : deux à trois fois par jour, en insistant sur le collet des dents ; brosse souple ou électrique selon les conseils reçus, avec un **dentifrice fluoré**.",
        "**Espaces entre les dents** : **brossettes interdentaires** chaque soir, de la bonne taille ; le fil dentaire seul n'est pas le premier choix en maintenance (EFP).",
        "**Saignement des gencives** : normal au début, il diminue en quelques jours avec une bonne hygiène ; ne pas arrêter de brosser.",
        "**Tabac et diabète** : en parler avec le médecin ; leur contrôle améliore la cicatrisation.",
        "**Prochains rendez-vous** : traitement de la gencive en séances."
      ],
      erreurs: [
        "Enseigner sans faire refaire le geste au patient",
        "Ne faire qu'une seule séance de motivation, sans réévaluer l'hygiène aux séances suivantes",
        "Brossettes de taille inadaptée (trop petites ou trop grosses)",
        "**Passer à l'étape 2** (instrumentation sous-gingivale) **sans que l'étape 1 soit validée** : contrôle de plaque insuffisant, patient non motivé, facteurs de risque non pris en charge",
        "Oublier le tabac et le diabète"
      ],
      references: ["[Sanz M. et al. EFP S3 guideline, J Clin Periodontol 2020 – étape 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC7891343/)"]
    },
    {
      id: "detartrage-polissage",
      groupe: "Étape 1 – Contrôle de la plaque et des facteurs de risque",
      titre: "Étape 1 – Détartrage et polissage",
      resume: "Élimination professionnelle du tartre et du biofilm supra-gingival, polissage et suppression des facteurs rétentifs de plaque.",
      duree: "1 séance",
      niveau: "Étudiant encadré",
      statut: "brouillon",
      sourceType: "Guideline EFP S3 2020 + recommandation HAS 2026 + pratique courante – à compléter par le service",
      maj: "2026-11",
      indications: ["Gingivite, et étape 1 du traitement parodontal (contrôle professionnel de plaque)", "Séances de maintenance"],
      materiel: ["Détartreur ultrasonique **Satelec** (pièce à main **Newtron Slim**) et inserts", "Curettes manuelles", "Cupule et pâte à polir", "Révélateur de plaque", "Irrigant : eau (ultrasons)"],
      alertes: [
        { t: "**Antibioprophylaxie** : vérifier l'indication à l'anamnèse", sub: ["**Population générale** : non recommandée pour le sondage et le détartrage (HAS 2026, grade AE)", { t: "**Patients à risque infectieux augmenté** : recommandée **au cas par cas** pour le détartrage (HAS 2026, grade AE)", sub: ["En cours de **chimiothérapie aplasiante**", "En cours de traitement **immunosuppresseur, immunomodulateur ou biothérapie** (risque variable selon la molécule : à évaluer au cas par cas, avec le prescripteur)", "Sous **corticoïdes ≥ 10 mg/jour** d'équivalent prednisolone depuis plus de 2 semaines", "En cours de traitement **anti-rejet** (greffe d'organe solide ou allogreffe de cellules souches hématopoïétiques)", "**VIH** avec un taux de CD4 < 200/mm³", "**Neutropénie** < 500/mm³", "**Déficit immunitaire** congénital ou du complément", "**Asplénie** depuis moins de 5 ans", "**Diabète** avec hémoglobine glyquée (**HbA1c ≥ 9 %**)", "**Insuffisance rénale sévère** (DFG < 30 ml/min/1,73 m²)", "Patients **dialysés**", "**Insuffisance hépato-cellulaire sévère** (taux de prothrombine ≤ 50 %)", "**Syndrome drépanocytaire majeur** (risque à évaluer avec le praticien référent du patient)"] }, "**Patients à haut risque d'endocardite** (antécédent d'endocardite, prothèse valvulaire…) : **recommandée**, amoxicilline 2 g une heure avant (HAS 2024)", "Au moindre doute : contacter le médecin du patient"] },
        "Le **contrôle professionnel de la plaque et des facteurs rétentifs** est un élément fondamental de l'étape 1 (EFP)."
      ],
      etapes: [
        { titre: "Séance – Détartrage supra-gingival et polissage", details: ["Indices de plaque et de saignement ; **détartrage supra-gingival aux ultrasons**, complété à la curette si besoin", "**Polissage** des surfaces",
          { t: "**Suppression des autres facteurs rétentifs de plaque**", sub: ["**Débords** et restaurations ou prothèses inadaptées : à corriger ou à planifier", "Caries cervicales : à traiter"] },
          "**Enseignement de l'hygiène** : [voir la fiche](#/parodontologie/motivation-hygiene)"], materiel: ["ultrasons + inserts", "curettes", "cupule et pâte à polir", "révélateur de plaque"] }
      ],
      consignes: [
        "**Sensibilité** : sensibilité au froid possible quelques jours ; dentifrice pour dents sensibles si besoin.",
        "**Saignement** léger normal le jour même.",
        "**Hygiène** : brossage et brossettes interdentaires comme appris ; prochain rendez-vous selon le plan de traitement."
      ],
      erreurs: ["Détartrage sans enseignement de l'hygiène", "Facteurs rétentifs (débords) non traités", "Insert ou puissance inadaptés (lésions de l'émail ou des restaurations)"],
      references: [
        "[Sanz M. et al. EFP S3 guideline, J Clin Periodontol 2020 – étape 1 : PMPR](https://pmc.ncbi.nlm.nih.gov/articles/PMC7891343/)",
        "[HAS – Prescription des antibiotiques en pratique bucco-dentaire (2026) – tableau 2](https://has-sante.fr/jcms/p_3525810/fr/prescription-des-antibiotiques-en-pratique-bucco-dentaire)"
      ]
    },
    {
      id: "surfacage-radiculaire",
      groupe: "Étape 2 – Instrumentation sous-gingivale",
      titre: "Étape 2 – Surfaçage radiculaire (instrumentation sous-gingivale)",
      resume: "Étape 2 du traitement : sondage, anesthésie et instrumentation sous-gingivale aux inserts parodontaux, en une ou deux séances pour une bouche entière.",
      duree: "1 à 2 séances pour une bouche entière (selon le patient et le temps disponible)",
      niveau: "Étudiant encadré",
      statut: "brouillon",
      sourceType: "Pratique du service (CHU) + guideline EFP S3 2020 + recommandation HAS 2026",
      maj: "2026-11",
      hopital: [
        "**Séances** : bouche entière en **une séance** si le patient est d'accord et si le temps le permet, sinon en **2 séances** (une moitié de bouche par séance)",
        "**Instrumentation** : **inserts parodontaux dédiés** (ultrasons)",
        "**Bain de bouche** prescrit (**Eludril Perio** (chlorhexidine 0,20 %))",
        "**Antibiotiques** : selon la recommandation **HAS 2026**",
        "**Validation par l'encadrant** : **après le sondage** et **après le surfaçage**"
      ],
      indications: ["Parodontite de stade I à III (étape 2 pour tous)"],
      contreIndications: ["**Étape 1 non validée** (contrôle de plaque insuffisant, patient non motivé) : reporter le surfaçage", "Patient à haut risque d'endocardite : prise en charge selon la recommandation HAS 2024", "Pathologie systémique instable : avis médical"],
      materiel: [
        "**Inserts parodontaux** dédiés pour ultrasons **Satelec** (pièce à main **Newtron Slim**) ; curettes manuelles ; pierre d'affûtage",
        "Anesthésique local ; sonde parodontale",
        "Bain de bouche prescrit : **Eludril Perio** (chlorhexidine 0,20 %)"
      ],
      alertes: [
        "**Pas d'étape 2 si l'étape 1 n'est pas validée** : motivation, changements de comportement et contrôle des facteurs de risque d'abord (voir la fiche [Séance de motivation à l'hygiène](#/parodontologie/motivation-hygiene)).",
        "**Facteurs favorisants à contrôler** : le tabac et le diabète mal équilibré favorisent la progression de la maladie ; rappeler au patient leur contrôle (étape 1, EFP).",
        "**Antibiotiques systémiques en routine : non recommandés** en complément de l'instrumentation (EFP, grade A). HAS 2026 : antibiothérapie recommandée **après la dernière séance d'instrumentation** pour une **parodontite stade III/IV avec inadéquation entre le biofilm et la destruction et ratio perte osseuse/âge > 1** ; maladie nécrosante avec atteinte systémique.",
        { t: "**Antibioprophylaxie** : vérifier l'indication à l'anamnèse", sub: ["**Population générale** : non recommandée pour le sondage, le détartrage et le surfaçage (HAS 2026, grade AE)", { t: "**Patients à risque infectieux augmenté** : recommandée **au cas par cas** pour le détartrage et le surfaçage (HAS 2026, grade AE)", sub: ["En cours de **chimiothérapie aplasiante**", "En cours de traitement **immunosuppresseur, immunomodulateur ou biothérapie** (risque variable selon la molécule : à évaluer au cas par cas, avec le prescripteur)", "Sous **corticoïdes ≥ 10 mg/jour** d'équivalent prednisolone depuis plus de 2 semaines", "En cours de traitement **anti-rejet** (greffe d'organe solide ou allogreffe de cellules souches hématopoïétiques)", "**VIH** avec un taux de CD4 < 200/mm³", "**Neutropénie** < 500/mm³", "**Déficit immunitaire** congénital ou du complément", "**Asplénie** depuis moins de 5 ans", "**Diabète** avec hémoglobine glyquée (**HbA1c ≥ 9 %**)", "**Insuffisance rénale sévère** (DFG < 30 ml/min/1,73 m²)", "Patients **dialysés**", "**Insuffisance hépato-cellulaire sévère** (taux de prothrombine ≤ 50 %)", "**Syndrome drépanocytaire majeur** (risque à évaluer avec le praticien référent du patient)"] }, "**Patients à haut risque d'endocardite** (antécédent d'endocardite, prothèse valvulaire…) : **recommandée**, amoxicilline 2 g une heure avant (HAS 2024)", "Au moindre doute : contacter le médecin du patient"] },
        "**Chlorhexidine** : en bain de bouche pendant une période limitée, elle peut être envisagée en adjuvant (recommandation ouverte, EFP).",
        "Bouche entière en 24 h ou par quadrants : modalités équivalentes (EFP)."
      ],
      etapes: [
        { titre: "Séance 1 – Sondage, anesthésie et surfaçage", details: [
          "**Sondage de contrôle** et indices",
          "Validation par l'encadrant",
          "**Anesthésie** de la zone",
          "**Surfaçage** aux **inserts parodontaux** (curettes en complément) : **première moitié de la bouche**, ou **bouche entière** si le patient est d'accord et si le temps le permet",
          "**Validation du surfaçage par l'encadrant**"
        ], materiel: ["sonde parodontale", "anesthésique", "inserts parodontaux", "curettes"], validation: "du sondage, puis du surfaçage" },
        { titre: "Séance 2 (si surfaçage en deux fois) – Seconde moitié de la bouche", details: [
          "**Anesthésie** et **surfaçage** de la seconde moitié de la bouche",
          "**Validation du surfaçage par l'encadrant**"
        ], materiel: ["anesthésique", "inserts parodontaux", "curettes"], validation: "surfaçage" },
        { titre: "Fin de la dernière séance – Consignes et prescription", details: [
          "**Consignes** et **prescription d'un bain de bouche** (**Eludril Perio** (chlorhexidine 0,20 %))",
          "Rendez-vous de **réévaluation à 3 mois**"
        ], materiel: ["ordonnance"] }
      ],
      consignes: [
        "**Sensibilité** au froid et au chaud possible plusieurs jours ; dentifrice pour dents sensibles.",
        "**Saignement** léger et gencive sensible les premiers jours ; poursuivre le brossage doux.",
        "**Alimentation** : éviter les aliments très chauds, durs ou épicés tant que l'anesthésie persiste et que la gencive est sensible.",
        "**Bain de bouche** : **Eludril Perio** (chlorhexidine 0,20 %) selon l'ordonnance.",
        "**Hygiène** : brossettes interdentaires comme appris ; l'efficacité du traitement dépend de l'hygiène à la maison.",
        "**Prochains rendez-vous** : réévaluation puis maintenance.",
        "**Consulter** en cas de gonflement, de douleur forte ou de fièvre."
      ],
      erreurs: [
        "Instrumenter sans contrôle de plaque satisfaisant",
        "Pas de validation de l'encadrant après le sondage ou après le surfaçage",
        "Surfaçage incomplet des poches profondes ou des furcations",
        "Prescrire un antibiotique en dehors des cas de la HAS 2026",
        "Oublier de programmer la réévaluation"
      ],
      suivi: ["**Réévaluation à 3 mois** après l'instrumentation sous-gingivale"],
      references: [
        "[Sanz M. et al. EFP S3 guideline, J Clin Periodontol 2020 – étape 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC7891343/)",
        "[HAS – Prescription des antibiotiques en pratique bucco-dentaire (2026) – tableaux 2, 13 et 14](https://has-sante.fr/jcms/p_3525810/fr/prescription-des-antibiotiques-en-pratique-bucco-dentaire)"
      ]
    },
    {
      id: "reevaluation-parodontale",
      groupe: "Étape 2 – Instrumentation sous-gingivale",
      titre: "Étape 2 – Réévaluation parodontale",
      resume: "Contrôle de la réponse à l'instrumentation : sondage complet, indices, décision : maintenance (étape 4) ou phase de thérapie additionnelle (étape 3).",
      duree: "1 séance",
      niveau: "Étudiant encadré",
      statut: "brouillon",
      sourceType: "Guideline EFP S3 2020 + pratique courante – à compléter par le service",
      maj: "2026-11",
      indications: ["**À 3 mois** après l'instrumentation sous-gingivale"],
      materiel: ["Sonde parodontale", "Logiciel Logos", "Révélateur de plaque", "Radiographies si besoin"],
      alertes: ["**Objectifs de santé** (EFP) : **aucune poche > 4 mm avec saignement au sondage** et **aucune poche ≥ 6 mm**. Atteints : maintenance (étape 4). Non atteints : phase de thérapie additionnelle (étape 3). Ces objectifs peuvent ne pas être atteignables sur toutes les dents dans une parodontite de stade III sévère (EFP)."],
      etapes: [
        { titre: "Séance – Sondage complet et décision", details: ["**Sondage 6 sites par dent**, indices de plaque et de saignement, saisie dans **Logos** et comparaison avec l'examen initial", { t: "**Décision**", sub: [
          { t: "**Passage direct à l'étape 4 (maintenance)** si les deux conditions sont réunies", sub: ["**Aucune poche > 4 mm avec saignement au sondage**", "**Aucune poche ≥ 6 mm**"] },
          { t: "**Passage à l'étape 3 (phase de thérapie additionnelle)** si au moins un des deux critères n'est pas atteint", sub: ["Poches **> 4 mm avec saignement au sondage** : réinstrumentation sous-gingivale", "Poches **≥ 6 mm** : chirurgie"] },
          { t: "Avant l'étape 3 : **revérifier les facteurs favorisants**", sub: ["Tabac et diabète (HbA1c)", "Hygiène et indice de plaque", "Facteurs locaux restants : tartre, débords, restaurations inadaptées"] },
          "Consignes d'hygiène"] }], materiel: ["sonde parodontale", "Logos", "révélateur de plaque"], validation: "sondage" }
      ],
      consignes: ["**Résultat** du traitement expliqué au patient ; objectifs et prochaines étapes ; **maintenance** à rythme personnalisé."],
      erreurs: ["Réévaluation trop précoce, avant la cicatrisation", "Sondage incomplet", "Absence de décision écrite (maintenance ou phase de thérapie additionnelle)"],
      references: ["[Sanz M. et al. EFP S3 guideline, J Clin Periodontol 2020 – réévaluation après l'étape 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC7891343/)", "[EFP – Mariano Sanz répond aux questions sur le guideline : délai de réévaluation (avis d'expert : pas avant 8 semaines, de 2 à 6 mois)](https://www.efp.org/news-events/news/mariano-sanz-answers-questions-on-efp-clinical-practice-guideline-30525/)"]
    },
    {
      id: "chirurgie-parodontale",
      groupe: "Étape 3 – Phase de thérapie additionnelle",
      titre: "Étape 3 – Phase de thérapie additionnelle",
      resume: "Si les objectifs ne sont pas atteints à la réévaluation : poches de 4-5 mm avec saignement, réinstrumentation sous-gingivale ; poches ≥ 6 mm, chirurgie. La chirurgie (lambeau d'accès, chirurgie résectrice ou régénératrice) ne concerne que les poches profondes, les défauts intra-osseux et les furcations ; elle est réalisée au service par des praticiens formés.",
      duree: "Selon l'acte",
      niveau: "Nouveau surfaçage : étudiant encadré ; chirurgie : praticien formé / spécialiste (pas les étudiants de 4e et 5e année)",
      statut: "brouillon",
      sourceType: "Pratique du service (CHU) + guideline EFP S3 2020 + HAS 2026",
      maj: "2026-11",
      hopital: [
        "**Dans un premier temps**, le surfaçage est refait sur les poches résiduelles modérées (4-5 mm)",
        "**Chirurgie parodontale réalisée au service**, **mais pas par les étudiants de 4e et 5e année**"
      ],
      indications: [
        "**Poches résiduelles modérées (4-5 mm)** : nouveau surfaçage en premier",
        "Poches > 4 mm avec saignement et/ou poches profondes ≥ 6 mm persistant à la réévaluation après l'étape 2",
        "Lésions intra-osseuses et lésions de furcation"
      ],
      contreIndications: ["**Chirurgie non indiquée chez les patients n'atteignant pas un contrôle de plaque suffisant**", "Les actes de chirurgie parodontale sont contre-indiqués chez les patients traités pour une pathologie maligne ou irradiés ≥ 40 Gy (HAS 2026, certains actes)"],
      alertes: [
        "**Avant d'opérer, vérifier** : contrôle de plaque (un score de plaque inférieur à 20-25 % est associé à de meilleurs résultats chirurgicaux, EFP), **arrêt du tabac** et **contrôle du diabète** maintenus.",
        "**L'étape 3 ne commence pas par la chirurgie** : on **refait d'abord le surfaçage** des poches résiduelles modérées (4-5 mm). La chirurgie ne concerne que les poches profondes (≥ 6 mm), les défauts intra-osseux et les furcations.",
        "La chirurgie doit être réalisée par un praticien **avec formation spécifique supplémentaire** ou un spécialiste (EFP).",
        "Antibioprophylaxie : non recommandée en population générale pour la chirurgie d'assainissement, l'élongation coronaire ou la chirurgie plastique ; recommandée au cas par cas pour les patients à risque infectieux augmenté ou à haut risque d'ostéonécrose (HAS 2026)."
      ],
      etapes: [
        { titre: "Temps 1 – Poches de 4-5 mm avec saignement : réinstrumentation sous-gingivale", details: ["**Répéter la réinstrumentation sous-gingivale** des poches résiduelles de 4-5 mm", "Avec ou sans lambeau d'accès", "Dans un contexte d'étapes 1 et 2 de qualité et de maintenance fréquente"] },
        { titre: "Temps 2 – Poches ≥ 6 mm : chirurgie", details: ["**Lambeau d'accès** (EFP : « nous suggérons », grade B, chez les patients de stade III) ; différents dessins de lambeau possibles", "Chirurgie résectrice : possible, avec risque d'augmentation de la récession"] },
        { titre: "Temps 3 – Défauts intra-osseux ≥ 3 mm : chirurgie régénératrice", details: ["**Chirurgie régénératrice** recommandée", "Régénération : **membranes** ou **dérivés de la matrice amélaire**, avec ou sans greffe d'origine osseuse ; lambeaux de préservation papillaire"] },
        { titre: "Temps 4 – Lésions de furcation", details: ["Traitement parodontal recommandé sur molaires de classes II et III avec poches résiduelles : **l'atteinte de furcation n'est pas une raison d'extraction**", "Classe II mandibulaire et classe II vestibulaire maxillaire : régénération recommandée",
          "Classe III et lésions complexes : tunnelisation, séparation ou résection radiculaire possibles"] },
        { titre: "Temps 5 – Réévaluation après l'étape 3", details: ["Mêmes objectifs : aucune poche ≥ 5 mm avec saignement, aucune poche ≥ 6 mm ; puis maintenance"] }
      ],
      consignes: ["Après un nouveau surfaçage : mêmes consignes qu'à l'étape 2.", "Après une chirurgie : consignes post-opératoires, bain de bouche et contrôle selon l'acte réalisé."],
      erreurs: ["Passer directement à la chirurgie sans avoir refait le surfaçage des poches résiduelles modérées", "Opérer un patient sans contrôle de plaque satisfaisant", "Chirurgie réalisée par un opérateur non formé", "Maintenance non planifiée après la chirurgie"],
      references: [
        "[Sanz M. et al. EFP S3 guideline, J Clin Periodontol 2020 – étape 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC7891343/)",
        "[HAS – Prescription des antibiotiques en pratique bucco-dentaire (2026) – tableau 2](https://has-sante.fr/jcms/p_3525810/fr/prescription-des-antibiotiques-en-pratique-bucco-dentaire)"
      ]
    },
    {
      id: "reevaluation-maintenance",
      groupe: "Étape 4 – Maintenance",
      titre: "Étape 4 – Maintenance parodontale",
      resume: "Soins de soutien parodontal : rythme à partir de 3 mois, contenu des séances, hygiène et adjuvants.",
      duree: "1 séance, 30 à 45 min",
      niveau: "Étudiant",
      statut: "brouillon",
      sourceType: "Pratique du service (CHU) + guideline EFP S3 2020",
      maj: "2026-11",
      hopital: [
        "**Rythme de maintenance : à partir de 3 mois** [[à confirmer : rythme exact]]"
      ],
      indications: ["Tous les patients après un traitement actif réussi : risque élevé de récidive ou de progression"],
      alertes: ["**L'adhésion à la maintenance est déterminante** pour la stabilité parodontale à long terme.", "Objectifs de santé : aucune poche > 4 mm avec saignement, aucune poche profonde ≥ 6 mm."],
      materiel: ["Sonde parodontale, ultrasons **Satelec Newtron Slim** et inserts", "Brossettes interdentaires adaptées aux espaces", "Éventuellement brosse électrique (alternative possible à la brosse manuelle)", "Dentifrice ou bain de bouche antiseptique si indiqué : chlorhexidine, huiles essentielles, chlorure de cétylpyridinium (suggérés par l'EFP)"],
      etapes: [
        { titre: "Fréquence des visites", details: ["Intervalle **à partir de 3 mois**, jusqu'à 12 mois au maximum, personnalisé selon le profil de risque et l'état parodontal (EFP)"] },
        { titre: "Contenu de la séance", details: ["Instructions d'hygiène répétées et individualisées, incluant le nettoyage interdentaire", "**Débridement mécanique professionnel de plaque** (suggéré), sondage des sites à risque, réévaluation"] },
        { titre: "Hygiène à domicile", details: ["Brossage complété par **brossettes interdentaires** (recommandé) ; **fil dentaire non suggéré** en 1er choix chez le patient en maintenance"] },
        { titre: "Facteurs favorisants", details: [{ t: "**À chaque visite**, vérifier et renforcer", sub: ["**Tabac** : maintenir l'arrêt", "**Diabète** : maintenir le contrôle (HbA1c)", "Obésité, stress, médicaments : signaler tout changement", "Facteurs locaux : tartre, débords, restaurations ou prothèses inadaptées"] }] }
      ],
      consignes: ["**Rendez-vous réguliers** à vie : la maintenance évite la récidive.", "**Hygiène** quotidienne avec brossettes interdentaires ; signaler tout saignement, mobilité ou gonflement."],
      erreurs: ["Intervalle trop espacé pour un patient à risque", "Pas de sondage lors de la séance", "Abandon du suivi par le patient non relancé"],
      references: ["[Sanz M. et al. EFP S3 guideline, J Clin Periodontol 2020 – étape 4](https://pmc.ncbi.nlm.nih.gov/articles/PMC7891343/)"]
    },
    {
      id: "gingivite",
      groupe: "Gingivite et péricoronarite (hors parodontite)",
      titre: "Traitement de la gingivite / péricoronarite",
      resume: "Deux situations sans parodontite : la gingivite induite par la plaque (contrôle de plaque par le patient, détartrage) et la péricoronarite (inflammation de la gencive qui recouvre une dent partiellement sortie, le plus souvent la dent de sagesse inférieure). Antibiotiques non recommandés dans les formes simples (HAS 2026).",
      duree: "1 à 2 séances",
      niveau: "Étudiant",
      statut: "brouillon",
      sourceType: "Recommandation HAS 2026 + guideline EFP S3 2020 + pratique courante – à compléter par le service",
      maj: "2026-11",
      indications: ["**Gingivite** : gencive rouge, œdématiée, saignant au sondage ou au brossage, **sans perte d'attache**", "**Péricoronarite** : inflammation du capuchon de gencive (opercule) qui recouvre en partie la couronne d'une dent en cours d'éruption ou partiellement incluse, le plus souvent la **dent de sagesse mandibulaire**"],
      contreIndications: ["Perte d'attache ou poches : diagnostic de parodontite (voir les fiches de traitement parodontal)", "Péricoronarite avec **signes d'extension** (tuméfaction de la joue, trismus, dysphagie, fièvre, adénopathies) : antibiothérapie et avis du chirurgien, orientation si besoin"],
      materiel: ["Révélateur de plaque", "Brosse, brossettes interdentaires", "Détartreur ultrasonique et curettes", "Cupule et pâte à polir", "Péricoronarite : sérum physiologique ou chlorhexidine pour l'irrigation sous l'opercule, seringue à embout fin"],
      alertes: [
        "**Gingivite : antibiothérapie non recommandée** (HAS 2026, grade B).",
        "**Péricoronarite simple : antibiothérapie non recommandée** (HAS 2026, grade C) ; **recommandée** s'il y a un signe d'extension locale (suppuration), régionale (tuméfaction, trismus) ou systémique (adénopathie, fièvre) (grade C).",
        { t: "**Antibioprophylaxie** : vérifier l'indication à l'anamnèse", sub: ["**Population générale** : non recommandée pour le détartrage (HAS 2026, grade AE)", { t: "**Patients à risque infectieux augmenté** : recommandée **au cas par cas** pour le détartrage (HAS 2026, grade AE)", sub: ["En cours de **chimiothérapie aplasiante**", "En cours de traitement **immunosuppresseur, immunomodulateur ou biothérapie** (risque variable selon la molécule : à évaluer au cas par cas, avec le prescripteur)", "Sous **corticoïdes ≥ 10 mg/jour** d'équivalent prednisolone depuis plus de 2 semaines", "En cours de traitement **anti-rejet** (greffe d'organe solide ou allogreffe de cellules souches hématopoïétiques)", "**VIH** avec un taux de CD4 < 200/mm³", "**Neutropénie** < 500/mm³", "**Déficit immunitaire** congénital ou du complément", "**Asplénie** depuis moins de 5 ans", "**Diabète** avec hémoglobine glyquée (**HbA1c ≥ 9 %**)", "**Insuffisance rénale sévère** (DFG < 30 ml/min/1,73 m²)", "Patients **dialysés**", "**Insuffisance hépato-cellulaire sévère** (taux de prothrombine ≤ 50 %)", "**Syndrome drépanocytaire majeur** (risque à évaluer avec le praticien référent du patient)"] }, "**Patients à haut risque d'endocardite** (antécédent d'endocardite, prothèse valvulaire…) : **recommandée**, amoxicilline 2 g une heure avant (HAS 2024)", "Au moindre doute : contacter le médecin du patient"] },
        "Éliminer les **facteurs rétentifs de plaque** (tartre, débords de restauration) et rechercher les **facteurs favorisants** : biofilm, médicaments gingivo-hyperplasiants, grossesse ou changements hormonaux, tabac, diabète."
      ],
      etapes: [
        { cas: "Gingivite", titre: "Séance 1 – Anamnèse, diagnostic, motivation et détartrage", details: [
          { t: "**Anamnèse** : rechercher les facteurs généraux", sub: ["**Tabac**", "**Diabète** déséquilibré (hyperglycémie)", "**Stress**", "**Immunodépression**, dont infection par le **VIH**", "**Hormones sexuelles** : puberté, grossesse, cycle, contraceptifs", "**Médicaments** : anticonvulsivants, inhibiteurs calciques, ciclosporine, médicaments xérostomiants", "**Carences nutritionnelles** et malnutrition", "**Maladies hématologiques** (leucémie)"] },
          { t: "**Examen** : poser le diagnostic et rechercher les facteurs locaux", sub: ["**Sondage** (absence de perte d'attache), indices de plaque et de saignement", "**Biofilm** : hygiène insuffisante", "**Tartre** supra et sous-gingival", "**Débords** et restaurations ou prothèses inadaptées", "Dents en malposition, caries cervicales", "**Douleur, ulcération et nécrose des papilles, saignement spontané, mauvaise haleine** : suspecter une gingivite ulcéro-nécrotique (voir la fiche [Abcès parodontal, gingivite ulcéro-nécrotique et urgences](#/parodontologie/abces-parodontal-urgence))"] },
          "**Enseignement de l'hygiène** : [voir la fiche Motivation à l'hygiène](#/parodontologie/motivation-hygiene)",
          "**Détartrage supra-gingival et polissage** ; suppression des facteurs rétentifs"], materiel: ["sonde parodontale", "révélateur de plaque", "ultrasons", "cupule et pâte à polir"], validation: "sondage" },
        { cas: "Gingivite", titre: "Séance 2 (si nécessaire) – Contrôle", details: ["Nouveau relevé de plaque et de saignement ; renforcement de l'hygiène", { t: "Si la gencive reste inflammatoire", sub: ["Vérifier que les **facteurs locaux** repérés en séance 1 ont bien été supprimés (tartre résiduel, débord, restauration inadaptée, carie cervicale)", "Facteur **général** non équilibré : adresser le patient au médecin (diabète, immunodépression, hématologie)", "Sondage de contrôle : chercher une perte d'attache (parodontite)"] }], materiel: ["sonde parodontale", "révélateur de plaque"] },
        { cas: "Péricoronarite (prise en charge indépendante de la gingivite)", titre: "Temps 1 – Évaluation, geste local et prescription", details: [
          { t: "**Évaluer**", sub: ["Douleur localisée, opercule rouge et gonflé, parfois pus et mauvais goût", "**Signes d\'extension** : tuméfaction de la joue, trismus, dysphagie, fièvre, adénopathies", "Radiographie panoramique : position de la dent, place disponible"] },
          { t: "**Geste local**", sub: ["**Irrigation** antiseptique sous l\'opercule (sérum ou chlorhexidine)", "**Débridement doux** des débris et de la plaque", "Vérifier que la **dent antagoniste ne traumatise pas** l\'opercule"] },
          { t: "**Antibiotiques**", sub: ["Péricoronarite simple : **non recommandés** (HAS 2026, grade C)", "Signe d\'extension : **recommandés** (grade C), amoxicilline 1 g × 3/jour pendant 3 jours, réévaluation à 3 jours"] },
          "**Antalgiques** : paracétamol (4 g par jour au maximum, en 4 prises)",
          "**Récidive ou résistance au traitement local** : avis du chirurgien pour l\'avulsion de la dent (voir la fiche [Avulsion de dent de sagesse](#/chirurgie/troisieme-molaire))"
        ], materiel: ["sérum ou chlorhexidine", "seringue à embout fin", "radiographie panoramique"] }
      ],
      consignes: [
        "**Brossage** soigneux deux à trois fois par jour et **brossettes interdentaires** ; le saignement doit diminuer en quelques jours.",
        "**Bain de bouche** : seulement s'il est prescrit (**Eludril Perio** (chlorhexidine 0,20 %)) ; pas d'antibiotiques pour la gingivite.",
        "**Contrôle** : revenir pour vérifier que la gencive est saine.",
        "**Péricoronarite** : rincer doucement sous le capuchon de gencive comme montré ; revenir vite en cas de gonflement qui augmente, de fièvre, de gêne pour ouvrir la bouche ou avaler."
      ],
      erreurs: ["Confondre gingivite et parodontite (sondage oublié)", "Prescrire des antibiotiques pour une gingivite ou une péricoronarite simple", "Détartrer sans enseigner l'hygiène", "Passer à côté des signes d'extension d'une péricoronarite (trismus, fièvre, tuméfaction)"],
      references: [
        "[HAS – Prescription des antibiotiques en pratique bucco-dentaire (2026) – tableaux 2 et 13](https://has-sante.fr/jcms/p_3525810/fr/prescription-des-antibiotiques-en-pratique-bucco-dentaire)",
        "[Sanz M. et al. EFP S3 guideline, J Clin Periodontol 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7891343/)",
      ]
    },
    {
      id: "abces-parodontal-urgence",
      groupe: "Urgences",
      titre: "Abcès parodontal, gingivite ulcéro-nécrotique et urgences parodontales",
      resume: "Prise en charge d'un abcès parodontal ou d'une maladie parodontale nécrosante : geste local, antibiotiques selon la HAS 2026, orientation.",
      duree: "1 séance, 30 à 45 min",
      niveau: "Étudiant encadré",
      statut: "brouillon",
      sourceType: "Recommandation HAS 2026 + pratique courante – à compléter par le service",
      maj: "2026-11",
      indications: ["Tuméfaction gingivale douloureuse avec poche profonde et suppuration (abcès parodontal)", "Douleur, ulcération et nécrose des papilles, saignement spontané, halitose, parfois fièvre et adénopathies : **maladie parodontale nécrosante** (gingivite ulcéro-nécrotique, GUN)", "Lésion endo-parodontale"],
      contreIndications: ["Signes de gravité (trismus, dysphagie, tuméfaction cervico-faciale, fièvre élevée) : orientation hospitalière"],
      materiel: ["Anesthésique local", "Sonde parodontale, curettes et inserts ultrasoniques fins", "Sérum physiologique ou chlorhexidine (**Eludril Perio** (chlorhexidine 0,20 %)) pour l'irrigation", "Test de vitalité pulpaire (diagnostic différentiel endodontique)"],
      alertes: [
        "**Le geste local est prioritaire** : drainage et débridement ; l'antibiothérapie s'ajoute au geste local (HAS 2026, grade A).",
        "**Abcès parodontal et abcès endo-parodontal** : antibiothérapie **non recommandée** sauf patient à haut risque d'endocardite ou à risque infectieux augmenté, signe d'extension locale, régionale ou systémique (adénopathie, fièvre), ou geste local impossible.",
        "**Maladie parodontale nécrosante** : antibiotiques si **atteinte systémique** ; sans atteinte systémique, uniquement chez le patient à haut risque d'endocardite ou à risque infectieux augmenté.",
        "**Schéma adulte (HAS 2026)** : abcès parodontal : **amoxicilline 1 g × 3/j pendant 3 jours** ; maladie parodontale nécrosante : **métronidazole 500 mg × 3/j pendant 3 jours** (alternative : amoxicilline 1 g × 3/j) ; prolonger de 2 jours si les symptômes persistent ; réévaluation à 3 jours.",
        "**Drapeaux rouges** : cellulite, trismus, dysphagie, fièvre → hospitalisation (voir la fiche [Prise en charge des cellulites d'origine dentaire](#/chirurgie/cellulites))."
      ],
      etapes: [
        { cas: "Abcès parodontal et lésion endo-parodontale", titre: "Temps 1 – Diagnostic", details: ["Sondage, mobilité, suppuration ; **test de vitalité** et radiographie pour distinguer une origine parodontale, endodontique ou combinée", "Évaluation de l'état général (fièvre, adénopathies, trismus)"], materiel: ["sonde parodontale", "test de vitalité", "radiographie"] },
        { cas: "Abcès parodontal et lésion endo-parodontale", titre: "Temps 2 – Geste local", details: ["Anesthésie ; **drainage** par la poche ou incision, **débridement** doux à l'insert et aux curettes, irrigation", "Lésion endodontique associée : traitement endodontique (voir les fiches d'endodontie)"], materiel: ["anesthésique", "inserts fins", "curettes", "irrigation"] },
        { cas: "Abcès parodontal et lésion endo-parodontale", titre: "Temps 3 – Prescription et suite", details: ["Antibiotiques **seulement dans les cas de la HAS 2026**",
          "Antalgiques : **paracétamol** (4 g par jour au maximum, en 4 prises)",
          "Bain de bouche (**Eludril Perio** (chlorhexidine 0,20 %))", "**Contrôle rapidement après l'urgence**, puis traitement parodontal complet"], materiel: ["ordonnance"] },
        { cas: "Gingivite ulcéro-nécrotique (maladie parodontale nécrosante)", titre: "Temps 1 – Diagnostic et facteurs prédisposants", details: [
          "**Reconnaître** : douleur vive, papilles ulcérées et « décapitées » recouvertes d'un enduit grisâtre, saignement spontané, halitose marquée",
          "**Atteinte systémique** : fièvre, adénopathies",
          { t: "**Facteurs prédisposants** à rechercher", sub: ["**Immunodépression**, dont **VIH** : proposer un bilan médical si non connue", "**Stress**, fatigue, manque de sommeil", "**Tabac**", "**Malnutrition**", "Hygiène insuffisante"] }
        ], materiel: ["sonde parodontale", "thermomètre"] },
        { cas: "Gingivite ulcéro-nécrotique (maladie parodontale nécrosante)", titre: "Temps 2 – Geste local (prioritaire)", details: [
          "Anesthésie locale, **débridement doux** à l'insert ultrasonique et aux curettes",
          "Irrigation abondante (sérum ou chlorhexidine)",
          "**Pas de surfaçage radiculaire ni de chirurgie** en phase aiguë"
        ], materiel: ["anesthésique", "inserts fins", "curettes", "irrigation"] },
        { cas: "Gingivite ulcéro-nécrotique (maladie parodontale nécrosante)", titre: "Temps 3 – Antibiotiques et suite", details: [
          { t: "**Antibiotiques**", sub: ["**Avec atteinte systémique** : recommandés (métronidazole 500 mg × 3/j pendant 3 jours)", "**Sans atteinte systémique** : non recommandés, sauf patient à haut risque d'endocardite ou à risque infectieux augmenté"] },
          "Hygiène douce mais maintenue ; bain de bouche à la chlorhexidine si prescrit",
          "**Contrôle** à 2-3 jours puis à 1 semaine : la cicatrisation doit être nette",
          "Après la phase aiguë : motivation à l'hygiène puis traitement parodontal complet",
          "Absence d'amélioration ou récidive : bilan général (VIH, hématologie) et avis médical"
        ], materiel: ["ordonnance"] }
      ],
      consignes: [
        "**Hygiène** douce mais maintenue ; ne pas arrêter le brossage.",
        "**Antibiotiques** (si prescrits) : les prendre jusqu'au bout.",
        "**Consulter en urgence** en cas de gonflement qui augmente, de fièvre, de difficulté à ouvrir la bouche ou à avaler.",
        "**Rendez-vous** de contrôle puis traitement de la maladie parodontale."
      ],
      erreurs: ["Prescrire un antibiotique sans geste local", "Passer à côté d'une origine endodontique", "Faire un surfaçage ou une chirurgie sur une gingivite ulcéro-nécrotique en phase aiguë", "Ne pas chercher les facteurs prédisposants (immunodépression, stress, tabac)", "Ne pas rechercher les signes de gravité", "Ne pas programmer le traitement parodontal ensuite"],
      references: [
        "[HAS – Prescription des antibiotiques en pratique bucco-dentaire (2026) – tableaux 13 et 14](https://has-sante.fr/jcms/p_3525810/fr/prescription-des-antibiotiques-en-pratique-bucco-dentaire)",
        "[Herrera D. et al. Acute periodontal lesions (periodontal abscesses and necrotizing periodontal diseases) and endo-periodontal lesions, J Periodontol 2018](https://pubmed.ncbi.nlm.nih.gov/29926946/)",
        "[Chapple I. et al. Periodontal health and gingival diseases and conditions on an intact and a reduced periodontium, J Periodontol 2018](https://pubmed.ncbi.nlm.nih.gov/29926951/)",
      ]
    },
    {
      id: "seance-prophylaxie",
      groupe: "Prophylaxie",
      titre: "Séance de prophylaxie : détartrage, polissage et vernis fluoré",
      resume: "Séance préventive en trois gestes : détartrage supra-gingival, déplaquage et polissage, puis application d'un vernis fluoré quand le risque carieux le justifie, avec motivation à l'hygiène et consignes.",
      duree: "1 séance",
      niveau: "Étudiant encadré",
      statut: "brouillon",
      sourceType: "Guideline EFP S3 2020 + recommandations HAS 2026 (prévention de la carie, antibiotiques) et HAS 2024 (endocardite) + RCP Duraphat – à valider par le service",
      maj: "2026-12",
      indications: [
        { t: "**Détartrage et polissage**", sub: ["Tartre et plaque supra-gingivaux, gingivite", "Séance de contrôle professionnel de la plaque chez un patient à parodonte sain ou en maintenance"] },
        { t: "**Vernis fluoré** : selon le risque carieux", sub: [
          "Enfants et adolescents à **risque carieux élevé** ou à besoins particuliers : sur dents temporaires et permanentes, **2 à 4 fois par an**, à 3 à 6 mois d'intervalle (HAS 2026)",
          "Prévention des caries récidivantes (marges de restaurations), des caries des sillons, de la décalcification autour des appareils orthodontiques",
          "Hypersensibilité dentinaire (indication du vernis Duraphat)"
        ] }
      ],
      contreIndications: [
        "**Parodontite** : la séance de prophylaxie ne la remplace pas (voir [l'examen parodontal](#/parodontologie/examen-parodontal) et les étapes du traitement)",
        { t: "**Vernis fluoré** : contre-indications (RCP Duraphat, notice Profluorid Varnish)", sub: ["Hypersensibilité au fluorure de sodium ou à la **colophane**", "**Gingivite ulcérative**, **stomatite**, inflammation ulcérante de la muqueuse", "**Asthme bronchique** (contre-indication du Duraphat ; dyspnée rare chez l'enfant asthmatique avec des vernis comparables)", "Grossesse et allaitement : déconseillé pour le Duraphat (33,8 % d'éthanol)"] }
      ],
      materiel: [
        "Détartreur ultrasonique **Satelec** (pièce à main **Newtron Slim**) et inserts ; curettes manuelles",
        "**Révélateur de plaque**",
        "Cupule ou brossette et **pâte à polir** : **CleanPolish (Kerr)**, pâte à polir à la pierre ponce (composition à confirmer sur la notice Kerr) ; bandelettes ou fil pour les faces proximales ; aéropolisseur si le service en dispose [[à préciser]]",
        "**Vernis fluoré**, 5 % de fluorure de sodium (22 600 ppm de fluor) : **Duraphat 50 mg/mL (Colgate)** ou **Profluorid Varnish SingleDose 0,40 mL (VOCO)**  : les deux sont disponibles au service ; petit pinceau, sonde ou tampon, pompe à air ou coton",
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
          { t: "**Anamnèse médicale**", sub: ["Cardiopathie à risque d'endocardite, immunodépression, traitements : décider de l'**antibioprophylaxie**", "Allergies (fluor, colophane), **asthme**, grossesse ou allaitement"] },
          { t: "**Évaluer le risque carieux**", sub: ["Prises sucrées répétées, brossage, dentifrice fluoré, antécédents carieux, sécheresse buccale", "Il décide de l'application du vernis et du rythme des séances"] },
          { t: "**Examiner**", sub: ["Indices de plaque et de saignement", "Gencive, tartre, lésions initiales, restaurations", "Sondage parodontal pour écarter une parodontite"] }
        ], materiel: ["sonde parodontale"], validation: "l'indication et l'antibioprophylaxie" },
        { titre: "Temps 2 – Révélation de la plaque et motivation", details: [
          { t: "**Révéler la plaque**", sub: ["Appliquer le révélateur, montrer les zones colorées au patient (ou aux parents)"] },
          { t: "**Enseigner l'hygiène**", sub: ["Brossage matin et soir avec un dentifrice fluoré, démonstration puis geste fait par le patient", "Nettoyage interdentaire adapté (voir [la fiche Motivation à l'hygiène](#/parodontologie/motivation-hygiene))"] }
        ], materiel: ["révélateur de plaque", "brosse à dents", "brossettes ou fil"] },
        { titre: "Temps 3 – Détartrage", details: [
          { t: "**Détartrage supra-gingival aux ultrasons**", sub: ["Inserts et puissance adaptés, irrigation à l'eau", "Complété à la curette si besoin"] },
          { t: "**Contrôler**", sub: ["Sonde et lumière : plus de tartre ni de dépôt rugueux", "Caries cervicales, débords et restaurations inadaptées : à corriger ou à planifier"] }
        ], materiel: ["ultrasons et inserts", "curettes"] },
        { titre: "Temps 4 – Déplaquage et polissage", details: [
          { t: "**Polir les surfaces dentaires**", sub: ["Cupule ou brossette avec la pâte, en mouvements courts, sans échauffement", "Faces proximales : bandelettes ou fil"] },
          { t: "**Vérifier**", sub: ["Rincer, puis repasser le révélateur : plus de plaque résiduelle", "Reprendre les zones colorées"] }
        ], materiel: ["cupule ou brossette", "pâte à polir", "révélateur de plaque"], validation: "le résultat du détartrage et du polissage" },
        { cas: "Si indiqué (risque carieux, orthodontie, hypersensibilité)", titre: "Temps 5 – Vernis fluoré", details: [
          { t: "**Préparer**", sub: ["Éliminer l'excès de plaque, sécher les dents (pompe à air ou coton), un ou deux quadrants à la fois", "Commencer par la mandibule, avant que la salive ne gêne"] },
          { t: "**Appliquer en fine couche**", sub: ["Pinceau, sonde ou tampon, par petites touches", "Sites les plus à risque : sillons, faces proximales, marges des restaurations, autour des brackets, collets sensibles", "Surfaces lisses si décalcification ou lésion évolutive ; faces linguales pas toujours nécessaires"] },
          { t: "**Respecter la dose**", sub: ["Dents de lait environ 0,25 mL, denture mixte ou permanente environ 0,40 mL (unidose Profluorid : 0,40 mL)", "Duraphat : jusqu'à 0,75 mL en denture permanente"] },
          "**Ne pas retirer** le film de vernis : il durcit au contact de la salive"
        ], materiel: ["vernis fluoré", "pinceau ou sonde", "pompe à air ou coton"] },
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
    }
  ]
});

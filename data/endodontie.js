window.DISCIPLINES = window.DISCIPLINES || [];

// Repères sur les limes ProTaper Gold : fiche technique Dentsply Sirona (tip card) et mode d'emploi.
var PTG_ANNEXE = {
  titre: "Limes ProTaper Gold : repères", court: "Limes ProTaper Gold", icone: "tooth",
  intro: "Couleur de la bague, taille de pointe en 1/100 mm et conicité de la pointe (fiche technique Dentsply Sirona). La conicité varie le long de la lame : tailles à vérifier sur les limes du service.",
  table: {
    cols: ["Lime", "Pointe / conicité", "Rôle"],
    rows: [
      ["**S1** (violet)", "18/100 mm, 2 %", "Lime de mise en forme : prépare le canal du collet vers l'apex, en brossant"],
      ["**S2** (blanc)", "20/100 mm, 4 %", "Lime de mise en forme : même rôle que la S1, un peu plus large, en brossant"],
      ["**SX** (sans bague)", "19/100 mm, 4 %", "Lime courte : entrée du canal, racine courte, éloigner le canal d'une furcation (selon le cas)"],
      ["**F1** (jaune)", "20/100 mm, 7 %", "Lime de finition, sans brossage, à la longueur de travail"],
      ["**F2** (rouge)", "25/100 mm, 8 %", "Lime de finition : **préparation apicale habituelle au service (25/100)**"],
      ["**F3** (bleu)", "30/100 mm, 9 %", "Lime de finition : si le canal est plus large"]
    ]
  }
};
// Limes de retraitement ProTaper Universal : fiche produit Dentsply Sirona France.
var PTU_RETRAIT = {
  titre: "Limes ProTaper Universal Retreatment : repères", court: "Limes de désobturation", icone: "tooth",
  intro: "Trois limes rotatives à utiliser **en séquence** pour retirer la gutta-percha, les obturateurs à base de support et les ciments (fiche produit Dentsply Sirona). **Vitesse** : **500 à 700 tr/min** pour la gutta-percha et les obturateurs à base de support, **300 tr/min** pour les ciments (pâtes) ; moteur à **contrôle de couple** (la notice ne donne pas de valeur de couple pour ces limes). Limes à usage **unique**, pour un seul patient.",
  table: {
    cols: ["Lime", "Pointe / conicité / longueur", "Rôle"],
    rows: [
      ["**D1**", "30/100 mm, 9 %, 16 mm", "Tiers **coronaire** ; pointe **coupante** : facilite la pénétration initiale dans l'obturation"],
      ["**D2**", "25/100 mm, 8 %, 18 mm", "Tiers **moyen** ; pointe non coupante"],
      ["**D3**", "20/100 mm, 7 %, 22 mm", "Tiers **apical** ; pointe non coupante"]
    ]
  }
};
window.DISCIPLINES.push({
  id: "endodontie",
  ordre: 3,
  ordreSections: ["s-indic", "s-etapes", "s-suivi", "s-consignes", "s-compl", "s-annexe", "s-alertes", "s-erreurs", "s-refs", "s-todo"],
  nom: "Endodontie",
  sigle: "EN",
  couleur: "#b3262e",
  description: "Traitement endodontique, pulpotomie, retraitement, reconstitution pré-endodontique (RCPE) et urgences pulpaires et péri-apicales : irrigation, médication intracanalaire, obturation.",
  protocoles: [
    {
      id: "traitement-endodontique",
      titre: "Traitement endodontique",
      resume: "Le plus souvent en une seule séance : accès, digue, mise en forme aux limes rotatives ProTaper Gold, irrigation, essayage de la gutta, obturation par thermocompaction et restauration coronaire. Une 2e séance avec hydroxyde de calcium si nécessaire.",
      duree: "Le plus souvent 1 séance ; 2 séances si nécessaire",
      niveau: "Étudiant encadré",
      statut: "brouillon",
      annexes: [PTG_ANNEXE],
      sourceType: "Pratique du service (CHU) + consensus d'experts 2024 + recommandation HAS 2026 + revue 2022 (douleur post-opératoire)",
      maj: "2026-11",
      hopital: [
        "Traitement **très souvent réalisé en une seule séance** ; **2e séance** en cas de **manque de temps, de suintement ou de douleur** (avec **hydroxyde de calcium** entre les séances)",
        "**Mise en forme** : limes rotatives **ProTaper Gold (Dentsply Sirona)**, séquence **SX, S1, S2, F1, F2, F3**, préparation apicale **en général jusqu'au 25/100 (F2)**",
        "**Localisateur d'apex** utilisé",
        "**Irrigation** : hypochlorite de sodium ; **pas de chlorhexidine** ; **activation manuelle de l'irrigant** (pas d'équipement d'activation)",
        "**Obturation par thermocompaction** ; **cônes ProTaper Gold Conform Fit** (Dentsply Sirona) assortis aux limes ; ciment canalaire (Pulp Canal Sealer EWT, Kerr)",
        "**Étanchéité provisoire** : matériau d'obturation temporaire : **IRM** (Dentsply Sirona), ou **CVI photopolymérisable** pour une étanchéité totale",
        "**EDTA** : **CanalPro EDTA 17 %** (Coltène) ; **hydroxyde de calcium** : **Supracal** (R&S), pâte prête à l'emploi en seringue",
        "**Validation par l'encadrant** : longueur de travail, essayage de la gutta (maître-cône) et obturation",
        "**3 radiographies** : **pré-opératoire**, **essayage de la gutta**, **contrôle d'obturation**"
      ],
      indications: ["Pulpite irréversible", "Nécrose pulpaire avec ou sans parodontite apicale", "Traitement pré-prothétique nécessitant un ancrage radiculaire"],
      contreIndications: ["Dent non restaurable", "Fracture radiculaire verticale", "Dent sans intérêt stratégique chez un patient à risque (avis senior)"],
      materiel: [
        "Digue, clamps, cadre",
        "Hypochlorite de sodium **R&S 2,5 %** (Magnum Dental, flacon de 500 mL)",
        "**CanalPro EDTA 17 %** (Coltène, flacon de 500 mL) ; eau pour rincer entre les irrigants",
        "Seringue 5 mL à embout **Luer-Lock** et aiguille **30 G** (Ø externe 0,298–0,320 mm), à ouverture latérale (réduit l'extrusion apicale) ; aiguilles du service : **Access** (30 G, 25 mm), **NaviTip** double sideport (Ultradent), **IrriFlex** (30 G) ; **Capillary Tips** (Ultradent) pour **aspirer** (jamais pour délivrer un irrigant)",
        "Limes rotatives **ProTaper Gold (Dentsply Sirona)** : S1, S2, F1, F2 (SX et F3 si besoin) ; limes manuelles de cathétérisme (jusqu'au 15/100) et, si besoin, gel d'EDTA (**Glyde File Prep**, Dentsply Sirona) ; localisateur d'apex **NSK iPex II**",
        "**Cônes ProTaper Gold Conform Fit** (Dentsply Sirona), assortis aux limes, et matériel de **thermocompaction** ; **ciment canalaire : Pulp Canal Sealer EWT** (Kerr)",
        "Hydroxyde de calcium en pâte prête à l'emploi en seringue (**Supracal**, R&S), si 2e séance",
        "**IRM** (Dentsply Sirona, poudre 40 g et liquide 15 mL) ou **CVI photopolymérisable** (étanchéité totale) pour l'étanchéité coronaire",
        "Radiographies : 3 (pré-opératoire, essayage de la gutta, contrôle d'obturation)"
      ],
      alertes: [
        "**Digue obligatoire** pendant l'irrigation (protège la muqueuse, évite l'ingestion de l'irrigant) : elle se pose **après la cavité d'accès**, avant tout contact avec l'hypochlorite.",
        "**Ne jamais forcer l'irrigant** vers l'apex : aiguille libre dans le canal, mouvements verticaux de faible amplitude, **sans pression excessive**. L'extrusion d'hypochlorite cause une lésion des tissus péri-apicaux.",
        "**Rincer à l'eau entre les irrigants** : l'EDTA fait perdre à l'hypochlorite son pouvoir de dissolution tissulaire ; **ne pas terminer par l'EDTA** (il continue à ramollir la dentine).",
        "**Respecter la longueur de travail** (mise en forme, irrigation, obturation) : éviter l'extrusion de débris, d'irrigant, de gutta-percha ou de ciment, principales causes de douleurs post-opératoires.",
        "Accident d'exposition à l'hypochlorite : antibiothérapie post-opératoire recommandée (amoxicilline 1 g × 2/j pendant 5 jours, HAS 2026).",
        "Antibioprophylaxie non recommandée pour le traitement endodontique en population générale (HAS 2026). **Exception : patient à haut risque d'endocardite** (antécédent d'endocardite, prothèse ou réparation valvulaire, certaines cardiopathies congénitales) : amoxicilline 2 g par voie orale, 1 heure avant le geste (HAS 2024). Détail dans la [fiche Retraitement endodontique](#/endodontie/retraitement-endodontique).",
        "**Une séance ou deux ?** Au service, le traitement est **très souvent fait en une seule séance**. Une 2e séance avec hydroxyde de calcium est surtout envisagée pour une dent avec lésion péri-apicale, fistule ou exsudat, ou si le temps manque. **Au service : 2e séance en cas de manque de temps, de suintement ou de douleur.** Une méta-analyse de 2017 trouve plus de flare-ups après une séance unique (preuve faible), sans différence de complications ni de douleur."
      ],
      etapes: [
        { titre: "Temps 1 (séance 1, le plus souvent séance unique) – Anesthésie et cavité d'accès (avant la digue)", details: [
          "**Anesthésie locale**",
          "Dépose des anciennes restaurations et des caries ; reconstruction d'une paroi si besoin ([voir la fiche RCPE](#/endodontie/rcpe))",
          "**Cavité d'accès réalisée AVANT la pose de la digue**, directe aux orifices : faire l'accès après avoir posé la digue expose à un **risque de perforation**"
        ], materiel: ["cassette de fraises « Soins » (Komet)"] },
        { titre: "Temps 2 – Pose de la digue, repérage et négociation des canaux", details: [
          "**Pose de la digue**, désinfection du champ",
          "**Dès l'ouverture de la chambre sous digue : injecter l'hypochlorite** pour remplir la chambre et les canaux",
          "Repérer les orifices",
          "**Cathétérisme manuel** avec des limes **jusqu'au 15/100** (10 puis 15), **avant les limes rotatives**, avec, **si besoin**, du **gel d'EDTA** (**Glyde File Prep** : ne pas l'injecter sous pression)",
          "Obtenir un **chemin de glisse** lisse et reproductible : la notice ne l'autorise que dans ces conditions"
        ], materiel: ["digue et clamps", "hypochlorite", "seringue Luer-Lock + aiguille 30 G", "limes manuelles de cathétérisme (jusqu'au 15/100)", "gel d'EDTA si besoin (Glyde File Prep)"] },
        { titre: "Temps 3 – Longueur de travail", details: [
          "**Mesure au localisateur d'apex** (**NSK iPex II**)",
          "**Confirmation par radiographie**"
        ], materiel: ["localisateur d'apex NSK iPex II", "radiographies"], validation: "longueur de travail" },
        { titre: "Temps 4 – Mise en forme et irrigation", details: [
          { t: "**S1 puis S2** jusqu'à la longueur de travail", sub: ["**Mouvement de brossage à la remontée**", "En s'éloignant de la furcation"] },
          { t: "**SX** si besoin", sub: ["Entrée du canal", "Racine courte", "Éloigner le canal d'une furcation"] },
          { t: "**F1 puis F2** (**F3** si le canal est plus large)", sub: ["**Sans brossage**, une seule fois à la longueur de travail", "**1 seconde au plus**", "Préparation apicale en général jusqu'au 25/100 (F2)"] },
          { t: "**Réglages du moteur**", sub: ["Vitesse : **300 tr/min**", "Couple S1 et SX : **5,1 N·cm**", "Couple S2 et F1 : **1,5 N·cm**", "Couple F2 et F3 : **3,1 N·cm**"] },
          "**Pression apicale minimale** : ne jamais forcer",
          { t: "**Irrigation**", sub: ["**Entre chaque lime** : **2 mL d'hypochlorite par canal**", "Au total : **10 à 20 mL d'hypochlorite par canal**", "Aiguille placée **à 2 mm de la longueur de travail**"] }
        ], materiel: ["ProTaper Gold", "moteur endodontique", "hypochlorite", "seringue Luer-Lock + aiguille 30 G"] },
        { titre: "Temps 5 – Irrigation finale et séchage", details: [
          "**Hypochlorite 1 min**, puis **EDTA 17 % 1 min**, puis **hypochlorite 30 s** (plus de 5 mL par canal)",
          "**Activer la solution manuellement** : cône de gutta-percha (ou lime) adapté à la taille du canal, mouvements de va-et-vient dans le canal rempli d'irrigant",
          "**Rinçage à l'eau entre chaque irrigant**",
          "Séchage (rinçage à l'éthanol 95 %, 3 mL par canal, possible)"
        ], materiel: ["hypochlorite, EDTA 17 %, eau", "pointes de papier (ProTaper Gold, Maxima ISO 45-80)"] },
        { titre: "Temps 6 – Essayage de la gutta", details: [
          "**Cône de gutta-percha assorti à la dernière lime**",
          "**Radiographie d'essayage**",
          { t: "**Canal très infecté (fistule, exsudat) ou temps insuffisant : ne pas obturer**", sub: ["Poser l'hydroxyde de calcium (**Supracal**, R&S) sur toute la longueur de travail", "Étanchéifier avec l'**IRM** ou un **CVI photopolymérisable** (étanchéité totale)", "Puis poursuivre en séance 2"] }
        ], materiel: ["cônes de gutta-percha", "radiographies"], validation: "essayage de la gutta" },
        { titre: "Temps 7 – Obturation", details: [
          "**Obturation par thermocompaction** avec le ciment endodontique",
          { t: "**Ciment canalaire : Pulp Canal Sealer EWT (Kerr)**, à l'oxyde de zinc-eugénol", sub: ["Mélange : **une cuillère de poudre pour une goutte de liquide**, en cercles jusqu'à une pâte **lisse, non collante, sans grains d'argent**", "Application à la lime ou au Lentulo puis enrobage du cône", "**Ne pas trop remplir le canal**", "Plus de 6 h de temps de travail sur le bloc, prise en bouche en moins de 2 h"] },
          "**Radiographie de contrôle**"
        ], materiel: ["matériel de thermocompaction", "ciment canalaire (Pulp Canal Sealer EWT, Kerr)", "cônes de gutta-percha", "radiographies"], validation: "obturation" },
        { titre: "Temps 8 – Restauration coronaire", details: [
          "**Restauration coronaire étanche immédiate** : **IRM** (matériau d'obturation temporaire) ou **CVI photopolymérisable** pour une étanchéité totale",
          "Restauration définitive (onlay, couronne) dans les meilleurs délais"
        ], materiel: ["IRM (poudre et liquide)", "CVI photopolymérisable", "lampe à photopolymériser"], astuce: "L'étanchéité coronaire conditionne le succès à long terme. **L'IRM contient de l'eugénol** (oxyde de zinc-eugénol renforcé) : le retirer complètement avant une restauration collée ou scellée, car l'eugénol gêne la prise et l'adhésion de certains matériaux." },
        { titre: "Temps 9 (séance 2, si nécessaire) – Retrait de l'hydroxyde de calcium et obturation", details: [
          { t: "**Quand ?** Au service", sub: ["Manque de temps, suintement (exsudat) ou douleur", "Plus généralement : canal infecté avec lésion ou fistule"] },
          "Intervalle entre les séances : **1 à 2 semaines**",
          "**Dépose de l'étanchéité provisoire** puis de l'hydroxyde de calcium, par **irrigation abondante** (limes de calibrage si besoin)",
          "**Irrigation finale** : hypochlorite, EDTA, hypochlorite (**activation manuelle**), rinçage à l'eau ; séchage",
          "**Essayage de la gutta**",
          "**Obturation par thermocompaction**, radiographie de contrôle",
          "**Restauration coronaire étanche immédiate**"
        ], materiel: ["hypochlorite, EDTA, eau", "cônes de gutta-percha", "matériel de thermocompaction", "ciment canalaire (Pulp Canal Sealer EWT, Kerr)", "IRM ou CVI photopolymérisable", "radiographies"], validation: "essayage de la gutta et obturation" }
      ],
      consignes: [
        "**Douleurs après le traitement : elles sont fréquentes**, le plus souvent maximales dans les premières 24 à 48 heures.",
        "**Antalgiques** : **paracétamol en première intention** (4 g par jour au maximum, en 4 prises), en l'absence de contre-indication.",
        "**Consulter en urgence** en cas de gonflement, fièvre, douleur qui augmente ou difficulté à ouvrir la bouche ou à avaler.",
        "**Dent fragilisée** : éviter de mâcher dessus jusqu'à la restauration définitive.",
        "**Pansement provisoire** : s'il se détache ou se fracture, reprendre rendez-vous rapidement (risque de recontamination).",
        "**Restauration définitive** : à faire sans tarder (onlay ou couronne).",
        "**Contrôles** à 6 et 12 mois."
      ],
      erreurs: [
        "Traiter **sans digue** ou avec une digue non étanche",
        "Accès insuffisant : canaux manqués (**MV2** des molaires maxillaires), instruments qui travaillent mal",
        "**Longueur de travail** mal déterminée (sur- ou sous-instrumentation, extrusion)",
        "Irrigation **sous pression** ou aiguille coincée ; terminer par l'EDTA ; oublier le rinçage à l'eau entre irrigants",
        "Obturation trop courte ou trop longue (extrusion de gutta ou de ciment)",
        "Restauration coronaire non étanche ou différée",
        "Ne pas prévenir le patient des douleurs post-opératoires et de la conduite à tenir"
      ],
      suivi: ["Contrôle clinique et radiologique à 6 et 12 mois"],
      complications: [
        "**Extrusion d'hypochlorite** : douleur immédiate, œdème, ecchymose → **arrêt de l'irrigation**, antalgie, **avis senior**, antibiothérapie (HAS 2026)",
        "**Extrusion d'hydroxyde de calcium ou de ciment** : **surveillance clinique et radiologique** ; **chirurgie endodontique** en cas de symptômes persistants ou d'atteinte du sinus ou du nerf",
        "**Fracture d'instrument, perforation** : **arrêter**, documenter, **avis du senior**"
      ],
      references: [
        "[Dentsply Sirona – ProTaper Gold : fiche technique (tip card)](https://assets.dentsplysirona.com/master/product-procedure-brand-categories/endodontics/product-categories/full-solutions/protaper-gold-solution/product-info/END-TipCard-ProTaper-Gold-web.pdf)", "[Dentsply Sirona – ProTaper Gold : mode d'emploi (version US, 2021)](https://assets.dentsplysirona.com/master/product-procedure-brand-categories/endodontics/product-categories/full-solutions/protaper-gold-solution/ifu/END-IFU-PROTAPER-GOLD-EN-2021-02.pdf)", "[Zou X. et al. Expert consensus on irrigation and intracanal medication in root canal therapy. Int J Oral Sci 2024;16:23](https://pmc.ncbi.nlm.nih.gov/articles/PMC10907616/)",
        "[Di Spirito F. et al. Post-operative endodontic pain management: an overview of systematic reviews. Healthcare 2022;10:760](https://pmc.ncbi.nlm.nih.gov/articles/PMC9141195/)",
        "[Schwendicke F., Göstemeyer G. Single-visit or multiple-visit root canal treatment. BMJ Open 2017;7](https://pmc.ncbi.nlm.nih.gov/articles/PMC5293988/)",
        "[HAS – Prescription des antibiotiques en pratique bucco-dentaire (2026)](https://has-sante.fr/jcms/p_3525810/fr/prescription-des-antibiotiques-en-pratique-bucco-dentaire)"
      ]
    },
    {
      id: "rcpe",
      titre: "RCPE – Reconstitution coronaire pré-endodontique",
      resume: "Reconstruire les parois manquantes avant le traitement endodontique, pour pouvoir poser la digue, assurer l'étanchéité entre les séances et protéger la dent de la fracture. Pourquoi, quand et comment.",
      duree: "Avant la cavité d'accès, dans la même séance",
      niveau: "Étudiant encadré",
      statut: "brouillon",
      sourceType: "Revue Br Dent J 2021 (Gavriil et al.) – à valider par le service",
      maj: "2026-12",
      indications: [
        { t: "**Pourquoi** faire une RCPE", sub: [
          "**Poser la digue** : sans paroi, le crampon ne tient pas et l'étanchéité n'est pas obtenue",
          "**Isoler et irriguer** : la digue empêche l'entrée de salive et de bactéries, et retient l'irrigant ; une chambre reconstruite laisse aussi de la place à l'irrigant",
          "**Assurer l'étanchéité entre les séances** : éviter l'infiltration de salive, la fuite de la médication et la croissance de la gencive dans la cavité",
          "**Protéger** les parois fragilisées de la fracture et garder des **repères reproductibles** pour le traitement",
          "Faciliter la restauration définitive"
        ] },
        { t: "**Quand** la faire (si besoin)", sub: [
          "Parois manquantes (carie, fracture, restauration déposée) qui **ne permettent pas de poser le crampon** ni d'obtenir une digue étanche",
          "Dent à **retraiter** après dépose d'une couronne, d'un tenon ou d'une restauration",
          "Étanchéité provisoire impossible avec la seule cavité d'accès",
          "**Pas de RCPE** si les parois restantes permettent déjà une digue étanche"
        ] }
      ],
      contreIndications: [
        "**Dent non restaurable** après dépose de toute la carie et des tissus non soutenus (avis du senior)",
        "**Marge sous-gingivale impossible à isoler** ou qui empiète sur l'attache supra-crestale : geste parodontal ou orthodontique d'abord (avis spécialisé)",
        "Fracture radiculaire verticale"
      ],
      materiel: [
        "Digue, clamps, ligatures ou ruban PTFE pour l'étanchéité cervicale",
        "Matrices (circonférentielle, sectionnelle), cales ; fil de rétraction si besoin",
        "Adhésif et composite photopolymérisable ; lampe à photopolymériser : produits du service [[à préciser]]",
        "Barrière pour protéger les orifices des canaux (boulette de coton, gutta-percha, ruban PTFE)",
        "Fraises et instruments de dépose des restaurations et des caries ; sonde parodontale"
      ],
      alertes: [
        "**Pas de collage sans champ sec** : une matrice bien adaptée sous digue est un prérequis du collage. Si elle est impossible (marge sous-gingivale), ne pas insister : avis du senior.",
        "**Ne jamais boucher les orifices des canaux** : les protéger (barrière) avant de reconstruire.",
        "**Retirer toute la carie et les tissus non soutenus avant de reconstruire**, puis réévaluer : l'examen clinique et la radiographie sous-estiment les caries, les fêlures et les défauts marginaux.",
        "**Pas de débord cervical** : le surplus de composite irrite la gencive ; il se contrôle à la sonde et à la radiographie.",
        "**Ne pas empiéter sur l'attache supra-crestale** (environ 2 mm, à mesurer par sondage transgingival) : sinon inflammation et saignement persistants.",
        "Les anciennes techniques (amalgame, bague avec ciment provisoire) exposent au déplacement et au ciment dans les canaux.",
        "La séquence du service fait la cavité d'accès avant la digue : la RCPE se fait **avant l'accès**. Le collage demande un champ sec, donc une digue pour la reconstitution [[à confirmer avec l'encadrant]]."
      ],
      etapes: [
        { cas: "Évaluation (tous les patients)", titre: "Temps 1 – Dépose et restaurabilité", details: [
          { t: "**Déposer** les anciennes restaurations, les caries et les tissus non soutenus", sub: ["Puis réévaluer la dent : c'est après la dépose que l'on juge la restaurabilité"] },
          { t: "**Compter les parois restantes**", sub: ["Épaisseur des parois et crêtes marginales conservées", "Ferrule : idéalement 1,5 à 2 mm sur tout le pourtour ; une ferrule partielle (1 à 3 parois) peut suffire", "Conserver la dentine péricervicale (accès économe)"] },
          { t: "**Situer la marge cervicale**", sub: ["Supra-gingivale, au niveau de la gencive ou sous-gingivale", "Distance à l'os : l'attache supra-crestale mesure en moyenne 2,15 à 2,30 mm, à vérifier au sondage transgingival"] },
          { t: "**Choisir**", sub: ["Marge accessible, parois suffisantes pour une matrice : cas A", "Plusieurs parois manquantes, matrice instable : cas B", "Marge sous-gingivale non isolable : cas C"] }
        ], materiel: ["sonde parodontale", "fraises et instruments de dépose"], validation: "la restaurabilité et le choix de technique" },
        { cas: "Cas A – Marge accessible, parois suffisantes", titre: "Temps 2 – Reconstitution avec matrice (relocalisation de la marge)", details: [
          { t: "**Isoler**", sub: ["Digue, crampon, ruban PTFE ou ligature pour l'étanchéité cervicale"] },
          { t: "**Placer la matrice**", sub: ["Bien adaptée à la marge, calée ou stabilisée au ruban PTFE", "Parois fines : les réduire pour que la matrice descende sous la marge", "Marge sous-gingivale : double matrice (sectionnelle dans une circonférentielle)"] },
          { t: "**Sceller la dentine** avant de relocaliser la marge", sub: ["Adhésif sur la dentine exposée"] },
          { t: "**Reconstruire en composite**", sub: ["Par petits incréments", "Composite fluide limité à 1 à 1,5 mm d'épaisseur ; composite compactable préchauffé pour diminuer la viscosité"] },
          { t: "**Contrôler**", sub: ["Retirer la matrice, vérifier l'adaptation de la marge et l'absence de débord (sonde, radiographie)"] }
        ], materiel: ["digue et crampon", "matrices et cales", "adhésif", "composite", "lampe à photopolymériser"], validation: "l'étanchéité de la reconstitution" },
        { cas: "Cas B – Plusieurs parois manquantes, matrice instable", titre: "Temps 2 – Technique en « doughnut » (reconstitution intermédiaire)", details: [
          "**Indication** : restauration finale par couronne (non adhésive), avec une grande marge en dentine",
          { t: "**Protéger les orifices**", sub: ["Interposer une barrière dans la chambre (coton, gutta-percha, PTFE) pour garder les canaux ouverts"] },
          { t: "**Rétracter** la gencive", sub: ["Fil de rétraction pour dégager la marge"] },
          { t: "**Reconstruire** le pourtour de la dent", sub: ["Composite fluide, à main levée ou en deux temps (à main levée puis matrice)", "Surveiller l'adaptation marginale et les débords"] },
          { t: "**Après le traitement endodontique**", sub: ["Retirer la barrière, renforcer si besoin les parois (fibres), puis reconstituer", "L'excès cervical est éliminé à la taille de la dent pour la couronne"] }
        ], materiel: ["fil de rétraction", "barrière (coton, gutta, PTFE)", "composite fluide", "lampe à photopolymériser"], validation: "la reconstitution avant l'accès" },
        { cas: "Cas C – Marge sous-gingivale non isolable", titre: "Temps 2 – Avis spécialisé avant le traitement", details: [
          "Ne pas reconstruire sans isolation : le collage n'est pas fiable",
          { t: "**Gestes envisagés par le spécialiste** (selon la gencive et l'os)", sub: [
            "**Gingivectomie** : gencive kératinisée d'au moins 3 mm et attache supra-crestale respectée",
            "**Lambeau positionné apicalement**, avec ou sans résection osseuse : gencive kératinisée inférieure à 3 mm ou os à réséquer",
            "**Égression orthodontique** : à privilégier en zone esthétique ou si la chirurgie est contre-indiquée"
          ] },
          "**Dent non conservable** : discuter l'avulsion avec le senior"
        ], validation: "la décision (senior)" },
        { cas: "Dans tous les cas", titre: "Temps 3 – Contrôle avant l'accès endodontique", details: [
          "**Étanchéité** : pas de fuite à la digue, marge continue",
          "**Occlusion** : vérifier qu'il n'y a pas de surocclusion",
          "**Orifices dégagés** : la barrière est repérée et retirée à l'accès",
          "Poursuivre par la **cavité d'accès** (voir [le traitement endodontique](#/endodontie/traitement-endodontique) ou [le retraitement](#/endodontie/retraitement-endodontique))"
        ] }
      ],
      suivi: [
        "**Contrôler l'étanchéité** de la RCPE à chaque séance (décollement, fuite, carie en dessous)",
        "La RCPE est **conservée pendant tout le traitement**, puis intégrée à la restauration définitive (couronne ou composite)",
        "Restauration définitive **le plus tôt possible** après l'obturation canalaire"
      ],
      consignes: [
        "Éviter de **croquer sur des aliments durs** avec cette dent pendant le traitement.",
        "**Consulter** si la reconstitution se décolle ou se casse entre deux séances.",
        "Maintenir une **hygiène soigneuse** autour de la dent."
      ],
      complications: [
        "**Décollement ou fuite** de la reconstitution entre deux séances",
        "**Débord cervical** : gencive enflammée, saignement",
        "**Attache supra-crestale empiétée** : inflammation persistante",
        "**Fracture de la dent** entre les séances si les parois restent fragiles",
        "Composite des marges relocalisées qui **se dégrade** à long terme (surtout après 3 ans)"
      ],
      erreurs: [
        "Reconstruire **sans digue** ou sans champ sec",
        "Reconstruire **avant d'avoir retiré toute la carie**",
        "**Boucher les orifices** des canaux",
        "Laisser un **débord cervical**",
        "Reconstruire une dent **non restaurable**",
        "Insister malgré une **marge impossible à isoler** au lieu de demander l'avis du senior"
      ],
      references: [
        "[Gavriil D, Kakka A, Myers P, O'Connor CJ. Pre-endodontic restoration of structurally compromised teeth: current concepts. Br Dent J 2021;231(6):343-349](https://pmc.ncbi.nlm.nih.gov/articles/PMC8463293) – revue narrative ; les auteurs notent que les données de haute qualité restent limitées",
        "Les produits du service et la place exacte dans la séquence du service restent à confirmer avec l'encadrant."
      ]
    },
    {
      id: "pulpotomie-permanente",
      titre: "Pulpotomie sur dent permanente (partielle ou totale)",
      resume: "Conserver la vitalité d'une dent permanente à pulpe exposée par la carie : retrait de 2 à 3 mm de pulpe (partielle) ou de toute la pulpe camérale (totale), hémostase, ciment silicate de calcium (Biodentine) et restauration étanche. Dents temporaires : voir la fiche pédodontie.",
      duree: "45 à 60 min",
      niveau: "Étudiant encadré",
      statut: "brouillon",
      sourceType: "Guideline S3 EFCD-ESE-ORCA 2026 (prise en charge de la carie profonde) + notice Biodentine + pratique du service + HAS 2024 et 2026 (antibiotiques) – à valider par le service",
      maj: "2026-12",
      hopital: [
        "**Biodentine** (Septodont) : très utilisée au service pour la **pulpotomie** et le coiffage, chez l'enfant et chez l'adulte",
        "**Hémostase par compression** à l'hypochlorite de sodium **1 à 6 %** (fiche Septodont reçue du service)",
        "**Validation par l'encadrant** : avant de placer le matériau sur la pulpe"
      ],
      indications: [
        { t: "**Pulpe exposée pendant le curetage d'une carie profonde** (dent permanente)", sub: [
          "**Sans symptôme ou pulpite réversible** : coiffage direct **ou** pulpotomie partielle ou totale (grade B, S3 2026)",
          "**Pulpite irréversible** : pulpotomie **partielle ou totale** (grade B, S3 2026), alternative moins invasive que la pulpectomie ; preuves de faible niveau"
        ] },
        "Le choix entre coiffage direct, pulpotomie partielle et totale **repose sur les signes pendant l'intervention** (hémostase, état de la pulpe), pas sur un seul critère",
        "Dent mature ou immature : les études ne montrent pas de différence nette"
      ],
      contreIndications: [
        "**Nécrose pulpaire**, lésion péri-apicale d'origine endodontique, abcès, fistule : traitement endodontique",
        "**Saignement impossible à contrôler** malgré une pulpotomie totale : pulpectomie",
        "**Dent non restaurable**, ou **isolation à la digue impossible**",
        "**Allergie** à un constituant du matériau",
        "**Secteur antérieur** : les ciments silicate de calcium peuvent colorer la dent ; en informer le patient",
        "**Pulpite irréversible** : la notice de la Biodentine demande d'évaluer d'abord la vitalité pulpaire, alors que le guideline S3 2026 admet la pulpotomie : décision avec le senior"
      ],
      materiel: [
        "**Digue**, **loupes** (grossissement), anesthésie locale",
        "Fraises diamantées stériles, curettes, boulettes de coton stériles",
        "**Hypochlorite de sodium** à 1 à 6 % pour l'hémostase et le lavage",
        "**Biodentine** (Septodont), capsule et vibreur",
        "Restauration : **G-Premio Bond**, **Etch Gel 37 %**, composite (voir la fiche composite postérieure)",
        "Test de sensibilité, radiographies"
      ],
      alertes: [
        "**Protocole renforcé obligatoire** : **digue**, **lavage antimicrobien**, **grossissement** et **matériau adapté**. Sans lui, le succès peut baisser nettement (S3 2026).",
        "**Hémostase indispensable** avant de placer la Biodentine : un saignement qui ne s'arrête pas en quelques minutes impose d'aller plus profond (pulpotomie totale), puis, si besoin, de passer à la pulpectomie.",
        "**Ciment silicate de calcium** (Biodentine) à préférer à l'**hydroxyde de calcium** pour la pulpotomie (grade B, S3 2026) ; Biodentine et MTA donnent des résultats comparables.",
        "**Taux de succès** : environ **87 %** en moyenne pour la pulpotomie de dent permanente (méta-analyse citée par le S3 2026), soit **92 %** si la pulpe est saine ou réversible et **82 %** en pulpite irréversible : prévenir le patient de l'échec possible.",
        { t: "**Antibioprophylaxie**", sub: [
          "**Population générale** : non recommandée pour l'endodontie, pulpotomie comprise (HAS 2026)",
          "**Patient à haut risque d'endocardite** : pulpotomie d'une dent permanente mature **autorisée avec antibioprophylaxie** (amoxicilline 2 g par voie orale, 1 heure avant ; HAS 2024) ; chez l'enfant, la pulpotomie des dents permanentes immatures aussi"
        ] },
        "**Biodentine** : placée **sans compression** sur la pulpe ; éviter l'eau et les fluides pendant la prise initiale (**12 minutes**)."
      ],
      etapes: [
        { cas: "Pour toutes les pulpotomies", titre: "Temps 1 – Diagnostic, indication et accord", details: [
          { t: "**Symptômes**", sub: ["Douleur provoquée brève : plutôt pulpite réversible", "Douleur spontanée ou prolongée : pulpite irréversible"] },
          { t: "**Examen**", sub: ["Test de sensibilité au froid (spray CryoPulp), percussion, palpation", "Radiographie rétro-alvéolaire : profondeur de la carie, zone péri-apicale, stade de la racine"] },
          { t: "**Vérifier qu'il n'y a pas de nécrose** ni de lésion péri-apicale", sub: ["Sinon : traitement endodontique"] },
          { t: "**Informer** le patient", sub: ["Taux de succès, possibilité d'échec et de traitement endodontique ensuite", "Coloration possible de la dent (surtout antérieure)", "Alternative : pulpectomie"] }
        ], materiel: ["test de sensibilité", "radiographies"], validation: "le diagnostic et l'indication" },
        { cas: "Pour toutes les pulpotomies", titre: "Temps 2 – Anesthésie, isolation et accès à la pulpe", details: [
          "**Anesthésie locale**",
          { t: "**Protocole renforcé**", sub: ["**Digue** : isolation indispensable", "**Grossissement** : loupes si disponibles", "Désinfecter le champ et la dent à l'hypochlorite"] },
          { t: "**Éliminer toute la carie** (curetage non sélectif) quand la pulpe est exposée", sub: ["Jusqu'à la dentine dure sur tout le pourtour", "Rincer à l'hypochlorite"] }
        ], materiel: ["anesthésie locale", "digue", "loupes", "fraises et curettes", "hypochlorite"] },
        { cas: "Pulpotomie partielle", titre: "Temps 3 – Retrait de 2 à 3 mm de pulpe", details: [
          { t: "**Retirer la couche superficielle de la pulpe**", sub: ["2 à 3 mm de pulpe exposée, après la préparation de la cavité", "Fraise diamantée stérile ou curette, sous irrigation"] },
          { t: "**Hémostase par compression**", sub: ["Boulette stérile imbibée d'hypochlorite à 1 à 6 %, appliquée sur la pulpe", "Le saignement doit s'arrêter en quelques minutes"] },
          { t: "**Si le saignement persiste**", sub: ["Passer à la pulpotomie totale (étape suivante)"] }
        ], materiel: ["fraise diamantée", "boulettes stériles", "hypochlorite 1 à 6 %"], validation: "l'hémostase avant de placer le matériau" },
        { cas: "Pulpotomie totale", titre: "Temps 3 – Retrait de toute la pulpe camérale", details: [
          { t: "**Enlever toute la pulpe de la chambre**", sub: ["Jusqu'aux orifices des canaux ; la pulpe radiculaire est conservée", "Fraise diamantée stérile ou curette, sous irrigation"] },
          { t: "**Hémostase par compression**", sub: ["Boulette stérile imbibée d'hypochlorite à 1 à 6 %", "Le saignement doit s'arrêter en quelques minutes"] },
          { t: "**Si le saignement ne s'arrête pas**", sub: ["Le tissu restant est trop inflammé : **pulpectomie** (traitement endodontique)"] }
        ], materiel: ["fraise diamantée", "boulettes stériles", "hypochlorite 1 à 6 %"], validation: "l'hémostase avant de placer le matériau" },
        { cas: "Pour toutes les pulpotomies", titre: "Temps 4 – Biodentine", details: [
          { t: "**Préparer la Biodentine** en capsule", sub: ["5 gouttes de la monodose, vibreur 4 000 à 4 200 oscillations/min pendant 30 s", "Vérifier la consistance, récupérer avec la spatule du coffret"] },
          { t: "**La placer sur la pulpe** (chambre pulpaire)", sub: ["Directement sur le tissu, **sans compression**", "Bien adaptée aux parois, en remontant dans la cavité"] },
          { t: "**Respecter la prise**", sub: ["Éviter l'eau et les fluides pendant 12 minutes", "Pression occlusale minimale pendant le durcissement"] }
        ], materiel: ["Biodentine (capsule et vibreur)", "spatule du coffret"], validation: "le matériau sur la pulpe" },
        { cas: "Pour toutes les pulpotomies", titre: "Temps 5 – Restauration étanche et radiographie", details: [
          { t: "**Fin de la 1re séance**", sub: ["Biodentine jusqu'en haut de la cavité, en **sous-occlusion**", "Vérifier l'occlusion", "**Radiographie post-opératoire**"] },
          { t: "**Restauration définitive**", sub: ["Soit **2e séance 6 semaines plus tard** (évaluer la vitalité, retirer 2 mm de Biodentine, mordançage et adhésif, composite)", "Soit **restauration étanche dans la même séance** au composite sous digue (G-Premio Bond)"] }
        ], materiel: ["radiographies", "papier à articuler", "G-Premio Bond", "Etch Gel 37 %", "composite"] }
      ],
      suivi: [
        "**Évaluer la vitalité pulpaire** à la 2e séance (6 semaines) si la restauration est différée",
        "**Contrôle clinique et radiographique** à planifier avec l'encadrant : rythme non précisé par les sources lues",
        "**Échec** (douleur, fistule, lésion péri-apicale, perte de sensibilité) : traitement endodontique",
        "Succès jugé sur la **clinique** et la **radiographie** (absence de symptôme et de lésion)"
      ],
      consignes: [
        "**Douleur légère** possible quelques jours : paracétamol seulement si besoin.",
        "**Éviter de mâcher** sur la dent jusqu'à la restauration définitive.",
        "**Venir au rendez-vous** de restauration définitive et aux contrôles.",
        "**Consulter** en cas de douleur spontanée, de gonflement ou de bouton sur la gencive."
      ],
      complications: [
        "**Douleur post-opératoire**",
        "**Échec** : pulpite persistante, nécrose, lésion péri-apicale",
        "**Coloration** de la dent par le ciment silicate de calcium",
        "**Infiltration** si la restauration est défectueuse"
      ],
      erreurs: [
        "Travailler **sans digue** ou sans protocole renforcé",
        "Placer le matériau **sans hémostase**",
        "Utiliser de l'**hydroxyde de calcium** à la place d'un ciment silicate de calcium",
        "**Comprimer** la Biodentine sur la pulpe",
        "**Laisser un saignement** non contrôlé au lieu de passer à la pulpectomie",
        "Oublier la **restauration étanche** et la **radiographie** post-opératoire"
      ],
      references: [
        "[Deep caries management: EFCD-ESE-ORCA S3-level clinical practice guideline. Caries Res 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13102370/) : recommandations R3.1, R3.2a, R3.2b, énoncé S3.3 et R4",
        "[Notice Biodentine capsules (Septodont), copie d'un distributeur](https://www.proclinic.es/media/proclinic-es/annexes/19062_biodentine.pdf)",
        "[HAS – Prise en charge bucco-dentaire des patients à risque d'endocardite infectieuse (2024)](https://www.has-sante.fr/jcms/p_3507982/fr/prise-en-charge-bucco-dentaire-des-patients-a-risque-d-endocardite-infectieuse-recommandations)",
        "[HAS – Prescription des antibiotiques en pratique bucco-dentaire (2026)](https://has-sante.fr/jcms/p_3525810/fr/prescription-des-antibiotiques-en-pratique-bucco-dentaire)",
        "Dent temporaire : voir [la fiche Pulpotomie sur molaire temporaire](#/pedodontie/pulpotomie-temporaire) ; coiffage direct : voir [la fiche Coiffage pulpaire](#/dre/coiffage-pulpaire).",
        "Le rythme de suivi, les temps d'hémostase et l'instrument de pulpotomie ne sont pas précisés par les sources lues : à confirmer avec l'encadrant."
      ]
    },
    {
      id: "retraitement-endodontique",
      titre: "Retraitement endodontique",
      resume: "Le plus souvent en une seule séance : évaluation, cavité d'accès puis digue, désobturation au Desocclusol Orange (Acteon) et aux limes, mise en forme ProTaper Gold, obturation (thermocompaction, condensation latérale à froid ou compaction axiale à chaud) et restauration coronaire. Une 2e séance avec hydroxyde de calcium si nécessaire.",
      duree: "Le plus souvent 1 séance ; 2 séances si nécessaire",
      niveau: "Interne / étudiant encadré",
      statut: "brouillon",
      annexes: [PTU_RETRAIT, PTG_ANNEXE],
      sourceType: "Pratique du service (CHU) + revues systématiques + consensus 2024 + HAS 2026",
      maj: "2026-11",
      hopital: [
        "Retraitement **très souvent réalisé en une seule séance** ; **2e séance** en cas de **manque de temps, de suintement ou de douleur** (avec **hydroxyde de calcium** entre les séances)",
        "**Desocclusol Orange** (Acteon), solvant à l'huile essentielle d'orange",
        "**Mise en forme** : limes rotatives **ProTaper Gold (Dentsply Sirona)**, séquence **SX, S1 (violet), S2 (blanc), F1 (jaune), F2 (rouge), F3 (bleu)**, préparation apicale **en général jusqu'au 25/100 (F2)** ; désobturation aux limes **ProTaper Universal Retreatment (D1, D2, D3)**",
        "**Localisateur d'apex** utilisé",
        "**Irrigation** : hypochlorite de sodium ; **pas de chlorhexidine** ; **activation manuelle de l'irrigant** (pas d'équipement d'activation)",
        "**Obturation** : **thermocompaction**, **condensation latérale à froid** ou **compaction axiale à chaud** ; **cônes ProTaper Gold Conform Fit** (Dentsply Sirona) assortis aux limes ; ciment canalaire (Pulp Canal Sealer EWT, Kerr)",
        "**Étanchéité provisoire** : matériau d'obturation temporaire : **IRM** (Dentsply Sirona), ou **CVI photopolymérisable** pour une étanchéité totale",
        "**EDTA** : **CanalPro EDTA 17 %** (Coltène) ; **hydroxyde de calcium** : **Supracal** (R&S), pâte prête à l'emploi en seringue",
        "**Validation par l'encadrant** : longueur de travail, essayage de la gutta (maître-cône) et obturation",
        "**3 radiographies** : **pré-opératoire**, **essayage de la gutta**, **contrôle d'obturation**"
      ],
      indications: [
        "Dent déjà traitée avec **parodontite apicale persistante ou symptomatique**",
        "Traitement initial de **qualité insuffisante** (obturation courte ou inhomogène, canal manqué) associé à une lésion ou à un projet prothétique",
        "**Restauration non étanche** prolongée, avec risque de contamination du canal"
      ],
      contreIndications: [
        "Dent **non restaurable** ou fracture radiculaire verticale",
        { t: "**Patient à haut risque d'endocardite** : le retraitement n'est **pas contre-indiqué** (HAS 2024)", sub: [
          "Il est autorisé et recommandé, **avec antibioprophylaxie** (voir Points de vigilance)",
          "Contre-indiqué seulement si : dent non restaurable, soutien parodontal insuffisant, patient non compliant",
          "Contre-indiqué aussi sur une **dent symptomatique avec lésion péri-apicale** si le patient a eu un **remplacement valvulaire il y a moins d'un mois**"
        ] },
        "Retraitement non indispensable si la dent est asymptomatique, sans lésion et correctement obturée"
      ],
      materiel: [
        "Digue, clamps ; ultrasons et fraises pour la dépose de la restauration, de la couronne ou du tenon",
        "**Desocclusol Orange (Acteon)** ; limes **ProTaper Universal Retreatment D1, D2, D3** (Dentsply Sirona)",
        "Limes rotatives **ProTaper Gold (Dentsply Sirona)** (SX, S1 violet, S2 blanc, F1 jaune, F2 rouge, F3 bleu) ; localisateur d'apex **NSK iPex II**",
        "**Hypochlorite de sodium R&S 2,5 %** (Magnum Dental), **CanalPro EDTA 17 %** (Coltène), eau, aiguille 30 G Luer-Lock",
        "Matériel d'obturation (**thermocompaction**, **condensation latérale à froid** ou **compaction axiale à chaud**), **cônes ProTaper Gold Conform Fit** (Dentsply Sirona) assortis aux limes, ciment canalaire (Pulp Canal Sealer EWT, Kerr)",
        "**Hydroxyde de calcium** en pâte prête à l'emploi en seringue (**Supracal**, R&S), si 2e séance",
        "**IRM** ou **CVI photopolymérisable** pour l'étanchéité ",
        "Radiographies : 3 (pré-opératoire, essayage de la gutta, contrôle d'obturation)"
      ],
      alertes: [
        "**Digue indispensable** ; reconstruire une paroi si nécessaire pour l'étanchéité.",
        "**Le retraitement est plus long et moins prévisible** qu'un traitement initial : informer le patient des douleurs post-opératoires fréquentes, des risques (perforation, fracture d'instrument, canal non négociable) et des alternatives.",
        "**Instruments fracturés** : l'échec de retrait est plus fréquent dans le **tiers apical (21 %)** que dans le tiers moyen ou coronaire (8,8 %) (méta-analyse 2024) ; ne pas forcer et demander l'avis du senior.",
        "**Antibioprophylaxie** : non recommandée pour la reprise de traitement en population générale (**sauf patient à haut risque d'endocardite** : voir plus bas) ; recommandée chez les patients à risque infectieux augmenté ; non recommandée chez les patients à haut risque d'ostéonécrose (HAS 2026, tableau 1).",
        "**Rincer à l'eau entre les irrigants** ; **EDTA jamais en dernier** ; irrigation **sans pression**.",
        { t: "**Patient à haut risque d'endocardite** (antécédent d'endocardite, prothèse ou réparation valvulaire, certaines cardiopathies congénitales, assistance ventriculaire) : HAS 2024", sub: [
          "**Antibioprophylaxie obligatoire** : amoxicilline **2 g** par voie orale, **1 heure avant** le geste (allergie : voir le tableau HAS 2024)",
          "Désinfecter la **digue et les dents isolées** avec une compresse imbibée d'hypochlorite de sodium",
          "Aides optiques (loupes, microscope) ; mise en forme au **localisateur d'apex**, pour ne pas extruder de débris",
          "**Désinfection complète du système canalaire dès la 1re séance** ; le moins de séances possible, avec hydroxyde de calcium entre les séances ; **obturation coronaire étanche** entre les séances",
          "**Suivi radiologique à 1, 2 et 4 ans**",
          "Patient à risque **intermédiaire** (valvulopathie, stimulateur à sonde…) : ni contre-indication, ni antibioprophylaxie",
          "En cas de doute sur la cardiopathie : demander au cardiologue ou au médecin traitant"
        ] }
      ],
      etapes: [
        { titre: "Temps 1 (séance 1, le plus souvent séance unique) – Évaluation et dépose", details: [
          "**Cassette d'endodontie** : elle contient tous les instruments stériles nécessaires (seringue, cadre à digue, clamps, miroir, précelle, etc.)",
          "**Évaluation** : radiographie, CBCT si besoin, qualité de l'obturation, restauration non étanche, lésion",
          "**Dépose de la restauration, de la couronne ou du tenon** si nécessaire (ultrasons)",
          "**RCPE** (reconstitution coronaire pré-endodontique) **si besoin** : reconstruire la ou les parois manquantes pour pouvoir poser la digue et assurer l'étanchéité ([voir la fiche RCPE](#/endodontie/rcpe))"
        ], materiel: ["cassette d'endodontie", "radiographies", "ultrasons et fraises"] },
        { titre: "Temps 2 – Anesthésie, cavité d'accès endodontique (avant la digue) puis isolation", details: [
          "**Anesthésie locale**",
          "**Cavité d'accès endodontique AVANT la pose de la digue** : faire la cavité d'accès après avoir posé la digue expose à un **risque de perforation**",
          "**Pose de la digue**, désinfection du champ"
        ], materiel: ["cassette de fraises « Soins » (Komet)", "digue et clamps"] },
        { titre: "Temps 3 – Désobturation et longueur de travail", details: [
          { t: "**Désobturation de la gutta-percha** : ordre des limes", sub: [
            "**Desocclusol Orange** (Acteon) : utilisable **à tout moment** de la désobturation, avec les limes manuelles comme avec les limes rotatives",
            { t: "**1. Limes manuelles** (début)", sub: ["Créer un **chemin initial** avec de petites limes manuelles et le solvant"] },
            { t: "**2. Limes rotatives ProTaper Universal Retreatment, utilisées en séquence**", sub: ["**D1** (pointe coupante, pénétration initiale) : appuyer **doucement sans engager la dentine**", "**D2** (tiers moyen)", "**D3** (tiers apical)", "**Retirer les limes souvent** et nettoyer les spires, jusqu'à ne plus voir de matériau entre les lames"] },
            { t: "**3. Limes manuelles** (fin)", sub: ["Dans le tiers apical d'une anatomie complexe, limes manuelles et solvant"] }
          ] },
          "**Repérage des canaux manqués**, négociation",
          "**Perméabilisation jusqu'à la longueur de travail** (localisateur d'apex, radiographie)"
        ], materiel: ["Desocclusol Orange (Acteon)", "limes ProTaper Universal Retreatment D1, D2, D3", "localisateur d'apex NSK iPex II", "radiographies"], validation: "longueur de travail" },
        { titre: "Temps 4 – Mise en forme et irrigation", details: [
          "**Cathétérisme manuel** jusqu'au 15/100 avant les limes rotatives, avec, **si besoin**, du **gel d'EDTA** (**Glyde File Prep** : ne pas l'injecter sous pression)",
          { t: "**S1 (violet) puis S2 (blanc)** jusqu'à la longueur de travail", sub: ["**Mouvement de brossage à la remontée**", "En s'éloignant de la furcation"] },
          { t: "**SX** (sans bague de couleur) si besoin", sub: ["Entrée du canal", "Racine courte", "Éloigner le canal d'une furcation"] },
          { t: "**F1 (jaune) puis F2 (rouge)** (**F3 (bleu)** si le canal est plus large)", sub: ["**Sans brossage**, une seule fois à la longueur de travail", "**1 seconde au plus**", "Apex en général jusqu'au 25/100"] },
          { t: "**Réglages du moteur**", sub: ["Vitesse : **300 tr/min**", "Couple S1 et SX : **5,1 N·cm**", "Couple S2 et F1 : **1,5 N·cm**", "Couple F2 et F3 : **3,1 N·cm**"] },
          "**Pression apicale minimale** : ne jamais forcer",
          "**Irrigation abondante** : hypochlorite, **2 mL par canal entre chaque lime**"
        ], materiel: ["ProTaper Gold", "moteur endodontique", "gel d'EDTA (si besoin)", "limes manuelles de cathétérisme (jusqu'au 15/100)", "hypochlorite"] },
        { titre: "Temps 5 – Irrigation finale et séchage", details: [
          "**Hypochlorite 1 min**, puis **EDTA 17 % 1 min**, puis **hypochlorite 30 s**",
          "**Activer la solution manuellement** : cône de gutta-percha (ou lime) adapté à la taille du canal, mouvements de va-et-vient dans le canal rempli d'irrigant",
          "**Rinçage à l'eau entre chaque irrigant**",
          "Séchage"
        ], materiel: ["hypochlorite, EDTA, eau", "pointes de papier"] },
        { titre: "Temps 6 – Essayage de la gutta", details: [
          "**Cône de gutta-percha assorti à la dernière lime**",
          "**Radiographie d'essayage**",
          { t: "**Désobturation longue, lésion étendue, fistule ou exsudat : ne pas obturer**", sub: ["Poser l'hydroxyde de calcium radio-opaque aqueux sur toute la longueur de travail", "Étanchéifier avec l'**IRM** ou un **CVI photopolymérisable** (étanchéité totale)", "Puis poursuivre en séance 2"] }
        ], materiel: ["cônes de gutta-percha", "radiographies"], validation: "essayage de la gutta" },
        { titre: "Temps 7 – Obturation", details: [
          { t: "**Obturation**, selon la technique choisie", sub: ["**Thermocompaction**", "**Condensation latérale à froid**", "**Compaction axiale à chaud**"] },
          "**Radiographie de contrôle**"
        ], materiel: ["matériel d'obturation (thermocompaction, condensation latérale à froid, compaction axiale à chaud)", "ciment canalaire (Pulp Canal Sealer EWT, Kerr)", "cônes de gutta-percha", "radiographies"], validation: "obturation" },
        { titre: "Temps 8 – Restauration coronaire", details: [
          "**Restauration coronaire étanche immédiate**",
          "Restauration définitive (onlay, couronne) dans les meilleurs délais"
        ], materiel: ["IRM (poudre et liquide)", "CVI photopolymérisable", "lampe à photopolymériser"], astuce: "La restauration coronaire étanche est aussi importante que l'obturation pour le succès du retraitement." },
        { titre: "Temps 9 (séance 2, si nécessaire) – Retrait de l'hydroxyde de calcium et obturation", details: [
          { t: "**Quand ?**", sub: ["Retraitement avec lésion étendue, fistule ou exsudat (médication à l'hydroxyde de calcium indiquée)", "Travail inachevé en séance 1", "Au service : manque de temps, suintement ou douleur"] },
          "Intervalle entre les séances : **1 à 2 semaines**",
          "**Dépose de l'étanchéité provisoire** puis de l'hydroxyde de calcium, par **irrigation abondante**",
          "**Irrigation finale** : hypochlorite, EDTA, hypochlorite (**activation manuelle**), rinçage à l'eau ; séchage",
          "**Essayage de la gutta**",
          "**Obturation** (thermocompaction, condensation latérale à froid ou compaction axiale à chaud), radiographie de contrôle",
          "**Restauration coronaire étanche immédiate**"
        ], materiel: ["hypochlorite, EDTA, eau", "cônes de gutta-percha", "matériel d'obturation", "ciment canalaire (Pulp Canal Sealer EWT, Kerr)", "IRM ou CVI photopolymérisable", "radiographies"], validation: "essayage de la gutta et obturation" }
      ],
      consignes: [
        "**Douleurs après un retraitement : fréquentes**, surtout dans les premières 24 à 48 heures.",
        "**Antalgiques** : **paracétamol en première intention** (4 g par jour au maximum, en 4 prises), en l'absence de contre-indication.",
        "**Gonflement, fièvre, difficulté à ouvrir la bouche ou à avaler** : consulter en urgence.",
        "**Dent fragilisée** : éviter de mâcher dessus jusqu'à la restauration définitive.",
        "**Pansement provisoire** : s'il se détache, reprendre rendez-vous rapidement.",
        "**Contrôles** cliniques et radiologiques à 6 mois et à 1 an."
      ],
      erreurs: [
        "Ne pas rechercher la **cause de l'échec** (canal manqué, restauration non étanche, fracture, restaurabilité)",
        "Travailler sans digue ou avec une restauration provisoire non étanche",
        "**Forcer un instrument** dans un canal calcifié ou dévié (perforation, fracture d'instrument, marche)",
        "Irrigation sous pression, EDTA en dernier, oubli du rinçage à l'eau entre irrigants",
        "Ne pas expliquer au patient les alternatives, le pronostic et les douleurs possibles",
        "Restauration coronaire différée ou non étanche"
      ],
      suivi: ["Contrôle clinique et radiologique à 6 mois et 1 an, puis selon l'évolution de la lésion"],
      complications: [
        "**Perforation** : **arrêter**, documenter, réparer selon le matériau du service ; **avis du senior**",
        "**Fracture d'instrument** : ne pas forcer ; **avis du senior**",
        "**Flare-up ou douleur persistante** : contrôler l'étanchéité, l'occlusion et les canaux ; reconsidérer la stratégie (chirurgie apicale)",
        "**Accident d'hypochlorite** : voir la fiche « Traitement endodontique »"
      ],
      references: [
        "[Dentsply Sirona – ProTaper Universal : mode d'emploi (vitesse et technique de retraitement)](https://www.dentsplysirona.com/content/dam/dentsply/pim/manufacturer/Endodontics/Glide_Path__Shaping/Rotary__Reciprocating_Files/Shaping/ProTaper_Universal_Retreatment_Files/ProTaper-Universal-Endodontic-System-rvyvmdf-en-1402)",
        "[Dentsply Sirona France – ProTaper Universal : limes en rotation continue de retraitement (D1, D2, D3)](https://www.dentsplysirona.com/fr-fr/acheter/product-page.html/BP-300165/protaper-universal-lime-en-rotation-continue-de-retraitement.html)",
        "[Dentsply Sirona – ProTaper Gold : fiche technique (tip card)](https://assets.dentsplysirona.com/master/product-procedure-brand-categories/endodontics/product-categories/full-solutions/protaper-gold-solution/product-info/END-TipCard-ProTaper-Gold-web.pdf)", "[Dentsply Sirona – ProTaper Gold : mode d'emploi (version US, 2021)](https://assets.dentsplysirona.com/master/product-procedure-brand-categories/endodontics/product-categories/full-solutions/protaper-gold-solution/ifu/END-IFU-PROTAPER-GOLD-EN-2021-02.pdf)", "[Dioguardi M. et al. Comparison of endodontic failures between nonsurgical retreatment and endodontic surgery: systematic review and meta-analysis. Medicina 2022;58:894](https://pmc.ncbi.nlm.nih.gov/articles/PMC9324533/)",
        "[Dioguardi M. et al. Analysis of endodontic successes and failures in the removal of fractured endodontic instruments during retreatment. Healthcare 2024;12:1390](https://pmc.ncbi.nlm.nih.gov/articles/PMC11276083/)",
        "[Shah T. et al. Endodontic retreatment efficacy with and without solvents: a systematic review. J Conserv Dent Endod 2023;26](https://pmc.ncbi.nlm.nih.gov/articles/PMC10823971/)",
        "[Scardini I.L. et al. Postoperative pain following nonsurgical endodontic retreatment. Iran Endod J 2023;18](https://pmc.ncbi.nlm.nih.gov/articles/PMC10155107/)",
        "[Di Spirito F. et al. Post-operative endodontic pain management: an overview of systematic reviews. Healthcare 2022;10:760](https://pmc.ncbi.nlm.nih.gov/articles/PMC9141195/)",
        "[Zou X. et al. Expert consensus on irrigation and intracanal medication in root canal therapy. Int J Oral Sci 2024;16:23](https://pmc.ncbi.nlm.nih.gov/articles/PMC10907616/) — le consensus décrit aussi la chlorhexidine 2 % (non utilisée au service) et l'activation de l'irrigant : manuelle au service (cône de gutta-percha ou lime), sans équipement d'activation",
        "[HAS – Prescription des antibiotiques en pratique bucco-dentaire (2026) – tableau 1](https://has-sante.fr/jcms/p_3525810/fr/prescription-des-antibiotiques-en-pratique-bucco-dentaire)"
      ]
    },
    {
      id: "urgence-endodontique",
      titre: "Urgence endodontique (pulpite, abcès)",
      resume: "Démarche diagnostique, geste local prioritaire et place limitée des antibiotiques (HAS 2026).",
      duree: "30 à 45 min",
      niveau: "Tous niveaux",
      statut: "brouillon",
      sourceType: "Recommandation HAS 2026 + pratique courante",
      maj: "2026-11",
      indications: ["Douleur spontanée, pulsatile ou nocturne", "Tuméfaction ou signes d'infection d'origine dentaire"],
      contreIndications: ["Signes de gravité : prise en charge hospitalière"],
      materiel: ["Anesthésique local", "Matériel d'endodontie et digue", "Hydroxyde de calcium si séance différée", "Antalgiques : paracétamol en 1re intention (posologie ANSM)"],
      alertes: [
        "**Drapeaux rouges → hospitalisation** : cellulite avec dysphagie ou difficultés respiratoires (majorées en décubitus), extension loco-régionale, crépitation sous-cutanée, ostéomyélite, ostéonécrose infectée.",
        "**Le traitement de la cause (drainage, pulpectomie, avulsion) est prioritaire.** L'antibiothérapie s'ajoute au geste local, elle ne le remplace pas (grade A).",
        "**Pulpite : antibiothérapie non recommandée.** Parodontite apicale aiguë, abcès apical aigu, flare-up : antibiotiques uniquement chez les patients à haut risque d'endocardite ou à risque infectieux augmenté, ou en présence de signes d'extension locale (suppuration), régionale (tuméfaction, trismus) ou systémique (adénopathie, fièvre), ou si le geste local est impossible (HAS 2026).",
        "Pas d'antibiotique systématique associé à un anti-inflammatoire."
      ],
      etapes: [
        { titre: "Interrogatoire de la douleur", details: ["Début, durée, déclenchement, irradiation, soulagement", "Intensité (EVA)"] },
        { titre: "Examen clinique et tests", details: ["Inspection, palpation, percussion", "Test au froid (spray **CryoPulp**, Septodont, menthe) ou test électrique selon le cas", "Sondage parodontal (diagnostic différentiel parodontal ou fêlure)"] },
        { titre: "Radiographie", details: ["Rétro-alvéolaire ± panoramique"] },
        { titre: "Diagnostic", details: ["Pulpite irréversible symptomatique", "Nécrose avec parodontite apicale aiguë, abcès apical aigu", "Origine non dentaire (douleur projetée, sinusite…)"] },
        { titre: "Geste local", details: ["Pulpite : pulpectomie ou pulpotomie d'urgence", "Nécrose/abcès : accès, mise en forme/drainage canalaire, drainage par incision si collection", "Si l'accès canalaire est impossible (ancrage, obturation) : antibiothérapie possible avec traitement étiologique programmé au plus tôt"] },
        { titre: "Antibiothérapie si indiquée (adulte, 1re intention)", details: ["**Amoxicilline 1 g × 3/jour pendant 3 jours** (prolonger de 2 jours si symptômes persistants)", "Allergie : clarithromycine 500 mg × 2/j, azithromycine 500 mg × 1/j ou pristinamycine 1 g × 2/j, 3 jours", "**Réévaluation à 3 jours** ; 2e intention : amoxicilline + métronidazole 1 g/500 mg × 3/j ou amoxicilline + acide clavulanique 1 g/125 mg × 3/j"] },
        { titre: "Consignes", details: ["Rendez-vous de traitement définitif", "Signes à surveiller : gonflement, fièvre, trismus, gêne à la déglutition → consulter en urgence"] }
      ],
      references: [ "[HAS – Prescription des antibiotiques en pratique bucco-dentaire (2026)](https://has-sante.fr/jcms/p_3525810/fr/prescription-des-antibiotiques-en-pratique-bucco-dentaire)"]
    }
  ]
});

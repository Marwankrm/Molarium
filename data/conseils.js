// Fiches de conseils post-opératoires à remettre au patient (chirurgie orale).
// Socle commun + conseils propres à chaque acte + modules optionnels.
// Sources : HAS 2019 (avulsion des 3es molaires, § consignes postopératoires), UFSBD (fiche conseil extractions),
// guide patient du CUSM (chirurgie buccale et maxillo-faciale), consignes des fiches du service (HAS 2019/2026, SFCO 2015).
window.CONSEILS = {
  titre: "Conseils après une chirurgie de la bouche",
  etablissementDefaut: "CHU Dijon · Service d'odontologie",
  actes: [
    {
      id: "avulsion-simple", fiche: "chirurgie/avulsion-simple",
      court: "Extraction d'une dent", titre: "Extraction d'une dent",
      intro: "Une dent vient de vous être retirée. Ces conseils vous aident à bien cicatriser.",
      specifique: {
        titre: "À savoir pour votre intervention",
        items: [
          "Une petite **cavité** reste à la place de la dent : elle se comble et se referme en quelques semaines.",
          "Un **caillot de sang** se forme dans cette cavité : c'est lui qui permet la cicatrisation. **Ne le délogez pas.**"
        ]
      }
    },
    {
      id: "avulsions-multiples", fiche: "chirurgie/avulsions-multiples",
      court: "Extractions de plusieurs dents", titre: "Extractions de plusieurs dents",
      intro: "Plusieurs dents viennent de vous être retirées. Ces conseils vous aident à bien cicatriser.",
      specifique: {
        titre: "À savoir pour votre intervention",
        items: [
          "Plusieurs zones ont été opérées : en cas de saignement, placez une **compresse sur chaque zone qui saigne** et mordez dessus.",
          "La gêne et le gonflement peuvent être un peu plus marqués qu'après une seule extraction : gardez une **alimentation molle** aussi longtemps que nécessaire.",
          "Un **caillot de sang** se forme dans chaque cavité : **ne le délogez pas.**"
        ]
      }
    },
    {
      id: "avulsion-alveolectomie-separation-racines", fiche: "chirurgie/avulsion-alveolectomie-separation-racines",
      court: "Extraction avec chirurgie (os ou racines)", titre: "Extraction avec chirurgie",
      intro: "Votre dent a été retirée avec un geste chirurgical. Ces conseils vous aident à bien cicatriser.",
      specifique: {
        titre: "À savoir pour votre intervention",
        items: [
          "Pour retirer la dent, elle a pu être **séparée en plusieurs morceaux** ou l'**os** autour a pu être légèrement remodelé : c'est un geste habituel, mais les suites peuvent être un peu plus marquées (gonflement, gêne) les premiers jours.",
          "**Ne tirez pas sur la lèvre ou sur la joue** pour regarder la plaie : cela peut faire lâcher les fils.",
          "Un **caillot de sang** se forme dans la cavité : **ne le délogez pas.**"
        ]
      }
    },
    {
      id: "troisieme-molaire", fiche: "chirurgie/troisieme-molaire",
      court: "Dent de sagesse", titre: "Extraction d'une dent de sagesse",
      intro: "Une dent de sagesse vient de vous être retirée. Les suites sont souvent plus marquées qu'après une autre extraction : voici comment les traverser.",
      specifique: {
        titre: "À savoir pour votre intervention",
        items: [
          "Le **gonflement** est **maximal au bout de 48 à 72 heures**, puis diminue en 5 à 7 jours.",
          "Un **bleu** du visage ou du cou peut apparaître : il est **sans gravité** et disparaît en quelques jours.",
          "Vous pouvez avoir du mal à **ouvrir la bouche** pendant environ une semaine : faites de **petits exercices d'ouverture, doucement, sans forcer**, plusieurs fois par jour.",
          "**Glace** : gardez-la les 2 à 3 premiers jours, par périodes de 30 minutes. À partir du 4e jour, une compresse tiède peut soulager la raideur.",
          "Un **engourdissement** de la lèvre, du menton ou de la langue, ou une modification du goût, doivent être **signalés** (le plus souvent temporaires)."
        ]
      },
      contact: ["**Une douleur forte qui apparaît ou augmente vers le 2e ou le 3e jour**, parfois jusqu'à l'oreille, malgré les médicaments (alvéole « sèche »)"]
    },
    {
      id: "fermeture-cbs", fiche: "chirurgie/fermeture-cbs",
      court: "Fermeture d'une communication avec le sinus", titre: "Fermeture d'une communication bucco-sinusienne",
      intro: "Une communication entre la bouche et le sinus a été refermée. Pour que la cicatrisation tienne, il faut protéger la zone des variations de pression pendant plusieurs semaines.",
      antibiotiques: true,
      specifique: {
        titre: "Précautions pour le sinus : pendant environ 4 semaines (votre chirurgien précisera la durée)",
        items: [
          "**Ne vous mouchez pas.**",
          "**Éternuez la bouche ouverte.**",
          "**Ne fumez pas.**",
          "**Pas de paille.**",
          "**Pas d'avion, de plongée ni de natation.**",
          "**Évitez les efforts** et le sport intense.",
          "Faites des **lavages du nez au sérum physiologique**, comme l'équipe vous l'a expliqué."
        ]
      },
      contact: ["**Un écoulement du nez qui devient jaune ou verdâtre**, ou une **douleur dans la joue ou sous l'œil** (sinus)", "**Du liquide qui passe de la bouche vers le nez**, ou de l'air qui passe quand vous parlez"]
    }
  ],
  // Socle commun : valable pour tous les actes. Présentation en blocs : règles d'or, trois cartes, « normal / saignement ».
  regles: {
    faire: [
      "**Mordre sur la compresse** pendant 20 à 30 minutes, sans la mâcher. Ne l'enlevez pas pour regarder.",
      "**Dormir la tête surélevée** (2 oreillers).",
      "**Poche de glace** enveloppée dans un linge, sur la joue, **par périodes de 30 minutes** avec des pauses, le jour de l'intervention.",
      "**Prendre les médicaments** contre la douleur comme prescrits, **dès le retour à la maison, avant la fin de l'anesthésie**.",
      "**Vous reposer.**"
    ],
    eviter: [
      "**Tabac et alcool** pendant au moins 24 heures. Le tabac fait saigner et ralentit la guérison : le mieux est de ne pas fumer pendant au moins 3 jours.",
      "**Paille**, **cracher**, **rincer la bouche avec force** : cela peut déloger le caillot.",
      "**Toucher la plaie** avec la langue ou les doigts.",
      "**Efforts et sport intense** pendant au moins 24 heures, jusqu'à 3 jours si l'intervention était importante.",
      "**Vous mordre** la lèvre, la joue ou la langue : la bouche reste engourdie quelques heures."
    ]
  },
  cartes: [
    {
      titre: "Alimentation",
      items: [
        "Le jour de l'intervention : aliments **froids ou tièdes et mous** (compote, yaourt, purée, soupe tiède, œufs brouillés).",
        "**Évitez** les aliments chauds, épicés, durs, croustillants ou qui s'incrustent (graines, pépins).",
        "**Mâchez du côté opposé** à la plaie.",
        "Buvez **souvent et doucement**, sans paille ; reprenez **peu à peu** une alimentation normale."
      ]
    },
    {
      titre: "Hygiène de la bouche",
      items: [
        "**Dès ce soir**, brossez doucement vos autres dents et votre langue, en **évitant la zone opérée** le premier jour.",
        "**À partir du 3e jour** (après 48 heures) : **bain de bouche à la chlorhexidine** prescrit, **pendant 1 semaine**, comme indiqué sur l'ordonnance. Rincez **doucement**, sans cracher fort."
      ]
    },
    {
      titre: "Douleur et médicaments",
      items: [
        "**Paracétamol** : ne dépassez pas **4 g par jour**, en 4 prises (adulte).",
        "**Pas d'aspirine.**",
        "Un anti-inflammatoire (ibuprofène) **seulement s'il vous a été prescrit** ou conseillé, et jamais en cas de fièvre ou d'infection."
      ]
    }
  ],
  normal: {
    titre: "Ce qui est normal",
    items: [
      "Un **léger suintement rose** dans la salive pendant 24 à 48 heures.",
      "Un **gonflement**, une **gêne pour ouvrir la bouche** et parfois un **bleu** sur la joue, les premiers jours.",
      "**Les fils** (s'il y en a) sont **résorbables** : ils tombent **tout seuls en 1 à 2 semaines**, sans qu'il soit nécessaire de les retirer.",
      "**Si un fil se détache plus tôt, ne vous inquiétez pas** : il sert surtout à maintenir les bords de la gencive pendant les premiers jours, et la plaie est alors déjà assez refermée pour tenir seule. Contactez-nous seulement si elle se rouvre ou saigne."
    ]
  },
  saignement: {
    titre: "Si la plaie saigne",
    etapes: [
      "Pliez une **compresse propre et humide** et posez-la sur la plaie.",
      "**Mordez fort pendant 20 à 30 minutes**, sans la changer ni regarder.",
      "Si le saignement **ne s'arrête pas**, contactez-nous ou rendez-vous aux **urgences**."
    ]
  },
  // Quand consulter (socle) ; chaque acte peut ajouter des signes (champ « contact »)
  contactCommun: [
    "**De la fièvre** (plus de 38 °C) ou des frissons",
    "**Un gonflement qui augmente** après le 3e jour, ou qui descend dans le cou",
    "**Une douleur qui augmente** au lieu de diminuer, malgré les médicaments",
    "**Un mauvais goût ou une mauvaise odeur** qui persistent, ou du **pus**",
    "**Un saignement** qui ne s'arrête pas après 30 minutes de compression"
  ],
  urgence: "**Appelez le 15** en cas de difficulté à respirer, à avaler ou à parler, de gonflement important du cou ou du visage, ou de saignement abondant qui ne s'arrête pas.",
  modules: {
    antibiotiques: {
      titre: "Vos antibiotiques",
      items: [
        "Prenez-les **exactement comme prescrit**, **jusqu'à la fin du traitement**, même si vous allez mieux.",
        "Pas d'**alcool** pendant le traitement."
      ]
    },
    antithrombotiques: {
      titre: "Vous prenez un médicament qui fluidifie le sang",
      items: [
        "**N'arrêtez jamais** ni ne modifiez votre traitement de votre propre initiative : c'est **votre médecin** qui décide.",
        "**Pas d'aspirine ni d'anti-inflammatoire** (ibuprofène, kétoprofène…) **sans avis médical**. Pour la douleur : **paracétamol**.",
        "En cas de saignement : **compression 20 à 30 minutes** ; s'il persiste, **venez rapidement** (urgences ou appelez-nous).",
        "Un **appel téléphonique de contrôle** peut vous être proposé **dans les 24 à 48 heures**.",
        "Si vous prenez un **AVK** (Previscan, Coumadine, Sintrom) et qu'on vous prescrit un **antibiotique** : faites **contrôler votre INR** dans les jours qui suivent, selon l'avis de votre médecin."
      ]
    }
  },
  sources: [
    { t: "HAS – Avulsion des 3es molaires : indications, techniques et modalités (mai 2019)", u: "https://www.has-sante.fr/upload/docs/application/pdf/2019-07/avulsion_des_3es_molaires_indications_techniques_et_modalites_-_recommandations.pdf", n: "feuille de recommandations remise au patient (§ 4.6) ; chlorhexidine ; complications fréquentes" },
    { t: "UFSBD – Fiche conseil : les extractions dentaires", u: "https://www.ufsbd.fr/wp-content/uploads/2016/06/Fiche-conseil-LES-EXTRACTIONS-DENTAIRES.pdf", n: "protéger le caillot, saignement, brossage, alimentation" },
    { t: "CUSM – Guide pour les patients : chirurgie buccale et maxillo-faciale", u: "https://cusm.ca/sites/default/files/micro/dentistry-OMFS/GeneralOralSx_French.pdf", n: "œdème maximal à 48-72 h, exercices d'ouverture, tabac, activité, précautions sinusiennes d'environ 4 semaines" },
    { t: "Fiches du site : avulsion simple, avulsions multiples, alvéolectomie, dent de sagesse, CBS, patient sous antithrombotiques", u: "#/chirurgie", n: "consignes du service (HAS 2019 et 2026, SFCO 2015)" }
  ]
};

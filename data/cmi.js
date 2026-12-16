// Aide à la rédaction du certificat médical initial (CMI) après un traumatisme dentaire.
// Les listes proposées reprennent la classification des lésions de la fiche « Traumatologie dentaire » (IADT) ;
// le texte du certificat suit les principes du cours : constat objectif, circonstances et doléances rapportées
// entre guillemets, aucune conclusion sur la réalité des faits ni sur la responsabilité d'un tiers, réserves sur l'évolution.
// Contenu à faire valider par l'encadrant.
window.CMI = {
  mecanismes: ["Chute", "Choc contre un objet ou un meuble", "Accident de sport", "Accident de la voie publique (vélo, trottinette, route)", "Coup ou agression déclarés", "Mastication d'un corps dur", "Autre"],
  lesionGroupes: [
    { t: "Fracture de la couronne", items: ["Fêlure de l'émail", "Fracture de l'émail", "Fracture amélo-dentinaire sans exposition pulpaire", "Fracture amélo-dentinaire avec exposition pulpaire"] },
    { t: "Fracture avec la racine", items: ["Fracture corono-radiculaire sans exposition pulpaire", "Fracture corono-radiculaire avec exposition pulpaire", "Fracture radiculaire"] },
    { t: "Luxation (dent ébranlée ou déplacée)", items: ["Commotion", "Subluxation", "Luxation extrusive", "Luxation latérale", "Luxation intrusive", "Expulsion (avulsion)"] }
  ],
  siegesMous: ["Lèvre supérieure", "Lèvre inférieure", "Gencive", "Muqueuse jugale (joue)", "Langue", "Frein labial", "Palais", "Plancher buccal", "Menton / peau"],
  naturesMous: ["Contusion, ecchymose", "Abrasion", "Plaie linéaire", "Plaie avec perte de substance", "Lacération", "Hématome", "Œdème"],
  signesNeuro: ["Perte de connaissance", "Vomissements", "Maux de tête", "Vertiges ou nausées", "Perte de mémoire de l'accident"],
  signesFace: ["Tuméfaction faciale", "Ecchymose", "Plaie cutanée", "Douleur ou limitation de l'ouverture buccale", "Douleur de l'articulation temporo-mandibulaire", "Gêne ou modification de l'occlusion", "Saignement du nez"],
  radios: ["Rétro-alvéolaire", "Occlusale", "Panoramique", "CBCT", "Radiographie des tissus mous (lèvre, joue)"],
  soins: [
    "Nettoyage et désinfection des plaies", "Suture de la muqueuse", "Réimplantation de la dent", "Repositionnement de la dent déplacée",
    "Contention souple", "Collage du fragment dentaire", "Restauration provisoire (composite ou CVI)", "Pulpotomie ou coiffage pulpaire",
    "Ouverture camérale / pulpectomie", "Avulsion de la dent (dent temporaire)", "Ordonnance : antalgique", "Ordonnance : antibiotique",
    "Ordonnance : bain de bouche à la chlorhexidine", "Conseils post-traumatiques donnés", "Vérification ou rappel de la vaccination antitétanique recommandé", "Orientation vers les urgences ou le chirurgien maxillo-facial"
  ],
  reserves: [
    "Nécrose pulpaire (dont changement de couleur de la dent) pouvant survenir à distance",
    "Résorption radiculaire (inflammatoire ou de remplacement), ankylose",
    "Oblitération canalaire",
    "Arrêt ou trouble de l'édification radiculaire (dent permanente immature)",
    "Atteinte du germe de la dent permanente (défaut de l'émail, dilacération, trouble d'éruption)",
    "Perte de la ou des dents concernées",
    "Évolution de la plaie et séquelles cicatricielles ou esthétiques",
    "Soins et suivi prolongés, parfois sur plusieurs années (réhabilitation éventuelle)"
  ]
};

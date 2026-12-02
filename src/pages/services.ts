/*
 * Une page par prestation, pour être trouvé sur Google (« carrossier [ville] », « vidange [ville] »…).
 * Contenu descriptif du métier uniquement : aucun prix, délai, avis ni chiffre inventé.
 * Chaque page est pré-rendue (routes.tsx) et apparaît dans le plan du site.
 */

export type Icone = 'carrosserie' | 'peinture' | 'sinistre' | 'mecanique' | 'entretien' | 'diagnostic' | 'covering' | 'depannage' | 'flotte' | 'leasing' | 'recherche'

export type PagePrestation = {
  chemin: string
  famille: 'Carrosserie' | 'Mécanique' | 'Services'
  nom: string
  resume: string                  // une ligne (grille de l'accueil)
  icone: Icone
  photo?: string                  // photo de la tuile et de la page (par défaut : celle de l'icône)
  titre: string                   // <title> pour Google (≤ 60 caractères)
  description: string             // 70 à 160 caractères
  h1: string
  accroche: string
  interventions: string[]         // ce qui est pris en charge
  deroulement: [string, string][]
  faq: [string, string][]
  liees: string[]
  /** Captures d'écran à montrer (ex. l'application Flotto) : public/<src>, ordinateur (16/10) ou téléphone (portrait). */
  galerie?: { titre: string; texte: string; images: { src: string; alt: string; legende: string; format: 'ordinateur' | 'telephone' }[] }
  /** Forfaits comparés (ex. flottes) : `inclus[i]` = prestation comprise dans la formule i. Uniquement ce que fournit le garage. */
  forfaits?: Forfaits
}

export type Forfaits = {
  titre: string
  texte: string
  formules: { nom: string; accroche: string }[]
  groupes: { titre: string; lignes: { nom: string; inclus: boolean[]; detail?: string }[] }[]
  mention: string
}

export const PRESTATIONS: PagePrestation[] = [
  {
    chemin: '/carrosserie', famille: 'Carrosserie', icone: 'carrosserie',
    nom: 'Carrosserie', resume: 'Chocs, rayures, bosses : la carrosserie remise à neuf.',
    titre: 'Carrosserie auto près de Dijon | Cars Factory 21',
    description: 'Réparation de carrosserie toutes marques : chocs, bosses, rayures, pare-chocs et éléments remplacés. Devis sur photos. Cars Factory 21 à Chevigny-Saint-Sauveur.',
    h1: 'Réparation de carrosserie',
    accroche: 'Un accrochage sur un parking, une bosse, un pare-chocs fendu : l’atelier redresse ou remplace les éléments abîmés pour rendre à votre voiture son aspect d’origine.',
    interventions: ['Redressage et débosselage', 'Remplacement de pare-chocs, ailes, portières, capots', 'Réparation de rayures et d’éclats', 'Remplacement de rétroviseurs et d’optiques', 'Préparation avant peinture'],
    deroulement: [['Photos ou passage à l’atelier', 'Vous montrez les dégâts ; un devis détaillé vous est remis.'], ['Réparation', 'Redressage ou remplacement des pièces, puis peinture si besoin.'], ['Contrôle et restitution', 'Vérification des jeux, des finitions et de la teinte avant de vous rendre le véhicule.']],
    faq: [['Puis-je avoir un devis sans venir au garage ?', 'Oui : envoyez des photos des dégâts avec le formulaire de devis. Une première estimation vous est donnée, confirmée ensuite en voyant la voiture.'], ['Faut-il passer par mon assurance ?', 'Pas obligatoirement. Si le sinistre est couvert, l’atelier vous aide dans les démarches avec votre assureur.']],
    liees: ['/peinture-automobile', '/reparation-apres-sinistre'],
  },
  {
    chemin: '/peinture-automobile', famille: 'Carrosserie', icone: 'peinture',
    nom: 'Peinture automobile', resume: 'Une teinte identique à l’origine, finition vernie.',
    titre: 'Peinture automobile près de Dijon | Cars Factory 21',
    description: 'Peinture auto élément par élément ou complète, teinte identique à l’origine et vernis de finition. Cars Factory 21 à Chevigny-Saint-Sauveur, près de Dijon.',
    h1: 'Peinture automobile',
    accroche: 'Après une réparation ou pour effacer les traces du temps, la peinture est refaite à la teinte exacte de votre véhicule, puis vernie pour la protéger.',
    interventions: ['Peinture d’un élément après réparation', 'Raccords de teinte sur les éléments voisins', 'Reprise de rayures profondes', 'Vernis de protection', 'Rénovation de l’aspect (polissage)'],
    deroulement: [['Recherche de la teinte', 'À partir du code peinture du véhicule, ajustée à l’usure réelle.'], ['Préparation', 'Ponçage, apprêt et masquage des zones à protéger.'], ['Application et séchage', 'Peinture, vernis, puis contrôle de la finition à la lumière.']],
    faq: [['La couleur sera-t-elle identique ?', 'La teinte est préparée d’après le code peinture de votre voiture et ajustée si la peinture d’origine a vieilli, pour éviter une différence visible.'], ['Peut-on peindre seulement une partie ?', 'Oui, un seul élément peut être repeint, avec un raccord progressif sur les éléments voisins si nécessaire.']],
    liees: ['/carrosserie', '/reparation-apres-sinistre'],
  },
  {
    chemin: '/reparation-apres-sinistre', famille: 'Carrosserie', icone: 'sinistre',
    nom: 'Sinistre et assurance', resume: 'Accident, grêle, vandalisme : on vous accompagne.',
    titre: 'Réparation après sinistre et assurance | Cars Factory 21',
    description: 'Accident, grêle, vandalisme : réparation de votre véhicule et aide pour les démarches avec votre assurance. Cars Factory 21 à Chevigny-Saint-Sauveur.',
    h1: 'Réparation après un sinistre',
    accroche: 'Après un accident ou des dégâts, les démarches paraissent longues. L’atelier répare votre véhicule et vous aide à constituer le dossier pour votre assureur.',
    interventions: ['Réparations après accident', 'Dégâts de grêle', 'Vandalisme et effraction', 'Bris d’éléments de carrosserie', 'Préparation du passage de l’expert', 'Prise en charge de votre franchise jusqu’à 450 €, selon les dossiers'],
    deroulement: [['Déclaration', 'Vous déclarez le sinistre à votre assurance ; l’atelier vous aide à préparer les photos et informations.'], ['Expertise', 'Le véhicule est présenté à l’expert mandaté par l’assurance si besoin.'], ['Réparation', 'Les travaux validés sont réalisés, puis le véhicule vous est rendu.']],
    faq: [['Suis-je libre de choisir mon garage ?', 'Oui, en règle générale vous pouvez choisir le réparateur de votre choix. Vérifiez les conditions de votre contrat.'], ['Qui paie la franchise ?', 'Elle dépend de votre contrat d’assurance. Selon les dossiers, le garage peut prendre en charge votre franchise jusqu’à 450 € : demandez-le lors du devis.']],
    liees: ['/carrosserie', '/peinture-automobile'],
  },
  {
    chemin: '/mecanique-generale', famille: 'Mécanique', icone: 'mecanique',
    nom: 'Mécanique générale', resume: 'Freins, embrayage, distribution, suspensions.',
    titre: 'Garage mécanique à Chevigny-Saint-Sauveur | Cars Factory 21',
    description: 'Mécanique générale : freinage, embrayage, courroie de distribution, suspensions, échappement. Garage à Chevigny-Saint-Sauveur, près de Dijon.',
    h1: 'Mécanique générale',
    accroche: 'Un bruit au freinage, un embrayage qui patine, une courroie à changer : l’atelier diagnostique la panne et vous explique la réparation avant d’intervenir.',
    interventions: ['Freinage : plaquettes, disques, liquide', 'Embrayage', 'Courroie ou chaîne de distribution', 'Amortisseurs et suspensions', 'Échappement', 'Batterie et démarrage'],
    deroulement: [['Diagnostic', 'Recherche de l’origine du problème, essai si nécessaire.'], ['Devis', 'Vous validez les travaux et le prix avant toute intervention.'], ['Réparation et essai', 'Remplacement des pièces, puis vérification sur route.']],
    faq: [['Le garage répare-t-il toutes les marques ?', '[À confirmer avec le garage.]'], ['Puis-je fournir mes pièces ?', '[À confirmer avec le garage.]']],
    liees: ['/entretien-vidange', '/diagnostic-automobile'],
  },
  {
    chemin: '/entretien-vidange', famille: 'Mécanique', icone: 'entretien',
    nom: 'Entretien et vidange', resume: 'Révision, vidange, filtres, selon le carnet.',
    titre: 'Entretien et vidange près de Dijon | Cars Factory 21',
    description: 'Vidange, remplacement des filtres, révision selon le constructeur et contrôle des points de sécurité. Cars Factory 21, Chevigny-Saint-Sauveur.',
    h1: 'Entretien et vidange',
    accroche: 'Un entretien régulier évite les pannes coûteuses. La révision suit les préconisations du constructeur de votre véhicule.',
    interventions: ['Vidange et huile adaptée au moteur', 'Filtres à huile, à air, à carburant, d’habitacle', 'Contrôle des niveaux', 'Contrôle des freins, pneus et éclairage', 'Préparation au contrôle technique'],
    deroulement: [['Rendez-vous', 'Vous choisissez un créneau ; indiquez le kilométrage et le modèle.'], ['Révision', 'Opérations prévues par le constructeur pour ce kilométrage.'], ['Compte rendu', 'Ce qui a été fait, et ce qui sera à prévoir.']],
    faq: [['La révision chez un garage indépendant conserve-t-elle la garantie constructeur ?', 'En principe oui, si l’entretien respecte les préconisations du constructeur et utilise des pièces de qualité équivalente. Conservez les factures.'], ['Tous les combien faire la vidange ?', 'Cela dépend du moteur et de l’usage : le carnet d’entretien de votre véhicule l’indique.']],
    liees: ['/mecanique-generale', '/diagnostic-automobile'],
  },
  {
    chemin: '/diagnostic-automobile', famille: 'Mécanique', icone: 'diagnostic',
    nom: 'Diagnostic électronique', resume: 'Voyant allumé ? Lecture des codes défaut.',
    titre: 'Diagnostic auto, voyant allumé | Cars Factory 21',
    description: 'Voyant moteur allumé, perte de puissance, message d’erreur : codes défaut lus à la valise et recherche de la cause. Cars Factory 21, Chevigny-Saint-Sauveur.',
    h1: 'Diagnostic électronique',
    accroche: 'Un voyant qui s’allume au tableau de bord n’indique pas toujours la pièce à changer. La lecture des codes défaut est le point de départ pour trouver la vraie cause.',
    interventions: ['Lecture et effacement des codes défaut', 'Voyant moteur, ABS, airbag', 'Perte de puissance, mode dégradé', 'Contrôle des capteurs', 'Réinitialisation après intervention'],
    deroulement: [['Lecture', 'Branchement de l’outil de diagnostic sur la prise du véhicule.'], ['Analyse', 'Interprétation des codes et contrôles complémentaires.'], ['Explication', 'Vous savez ce qui est en cause et ce qu’il faut faire.']],
    faq: [['Peut-on simplement effacer le voyant ?', 'On peut effacer le code, mais s’il y a une vraie panne, le voyant reviendra. Le diagnostic sert à trouver la cause.'], ['Mon véhicule est-il compatible ?', '[À confirmer avec le garage.]']],
    liees: ['/mecanique-generale', '/entretien-vidange'],
  },
  {
    chemin: '/covering', famille: 'Carrosserie', icone: 'covering',
    nom: 'Covering', resume: 'Changer de couleur ou protéger sa peinture avec un film.',
    titre: 'Covering voiture près de Dijon | Cars Factory 21',
    description: 'Covering automobile : changement de couleur, finitions mates ou brillantes, pose partielle ou complète d’un film. Cars Factory 21, Chevigny-Saint-Sauveur.',
    h1: 'Covering automobile',
    accroche: 'Le covering habille la carrosserie d’un film adhésif : nouvelle couleur, finition mate, satinée ou brillante, sans repeindre la voiture.',
    interventions: ['Covering complet (changement de couleur)', 'Covering partiel : toit, capot, rétroviseurs', 'Finitions mates, satinées, brillantes', 'Marquage de véhicules professionnels', '[Autres poses proposées : à confirmer avec le garage]'],
    deroulement: [['Choix', 'Couleur, finition et parties du véhicule à habiller.'], ['Préparation', 'Nettoyage et dégraissage minutieux de la carrosserie.'], ['Pose', 'Application du film, découpes et finitions des bords.']],
    faq: [['Le covering abîme-t-il la peinture ?', 'Posé sur une peinture d’origine en bon état, le film se retire sans l’abîmer. Sur une peinture déjà écaillée, il vaut mieux la réparer avant.'], ['Combien de temps dure un covering ?', '[À confirmer avec le garage : durée de vie selon le film utilisé.]']],
    liees: ['/peinture-automobile', '/carrosserie'],
  },
  {
    chemin: '/depannage-auto', famille: 'Services', icone: 'depannage',
    nom: 'Dépannage 24 h/24', resume: 'Panne ou accident : dépannage jour et nuit, 7 j/7.',
    titre: 'Dépannage auto 24 h/24 près de Dijon | Cars Factory 21',
    description: 'Voiture en panne ou accidentée ? Dépannage et remorquage 24 h/24 et 7 j/7 depuis Chevigny-Saint-Sauveur, près de Dijon. Appelez le 07 59 56 38 39.',
    h1: 'Dépannage auto 24 h/24',
    accroche: 'Une panne sur la route, une voiture qui ne démarre plus, un accident : le garage assure le dépannage et le remorquage jour et nuit, 7 jours sur 7.',
    interventions: ['Remorquage vers le garage', 'Véhicule en panne ou accidenté', 'Voiture qui ne démarre pas', 'Réparation au garage après le remorquage', '[Zone d’intervention : à confirmer avec le garage]'],
    deroulement: [['Vous appelez', 'Indiquez où vous êtes, le modèle de votre voiture et ce qui s’est passé.'], ['Remorquage', 'Le véhicule est chargé et conduit au garage.'], ['Diagnostic et devis', 'La panne est recherchée ; vous validez le devis avant la réparation.']],
    faq: [['Que faire en attendant la dépanneuse ?', 'Mettez-vous en sécurité : gilet jaune, triangle de signalisation, et restez derrière la glissière sur une voie rapide.'], ['Mon assurance prend-elle en charge le dépannage ?', 'Beaucoup de contrats incluent une assistance : vérifiez le vôtre ou appelez votre assureur.']],
    liees: ['/reparation-apres-sinistre', '/mecanique-generale'],
  },
  {
    chemin: '/entretien-flotte-entreprise', famille: 'Services', icone: 'flotte', photo: 'entretien',
    nom: 'Flotte d’entreprise', resume: 'Mécanique, suivi des réparations et entretien de vos véhicules.',
    titre: 'Flotte auto d’entreprise près de Dijon | Cars Factory 21',
    description: 'Entreprises : on s’occupe de votre flotte de véhicules, mécanique, suivi des réparations, entretien et dépannage. Cars Factory 21, Chevigny-Saint-Sauveur.',
    h1: 'On s’occupe de votre flotte de véhicules',
    accroche: 'Artisans, PME, commerciaux : vos véhicules de société sont entretenus et réparés au même endroit, avec un seul interlocuteur. Grâce à l’application Flotto, nous gérons et suivons toute votre flotte.',
    interventions: ['Gestion de votre flotte avec l’application Flotto : échéances (contrôle technique, révision, assurance, fin de contrat), réparations et dépenses suivies', 'Mécanique et diagnostic', 'Suivi des réparations, véhicule par véhicule', 'Entretien et vidanges de toute la flotte', 'Carrosserie et peinture après un sinistre', 'Dépannage 24 h/24 de vos véhicules', 'Remise en état avant le retour de leasing', '[Facturation et suivi par véhicule : à confirmer avec le garage]'],
    deroulement: [['Premier contact', 'Vous présentez votre parc : nombre de véhicules, modèles, besoins.'], ['Organisation', 'Les interventions sont planifiées pour limiter l’immobilisation de vos véhicules.'], ['Suivi', 'Chaque intervention vous est expliquée, véhicule par véhicule.']],
    faq: [['Comment suivez-vous ma flotte ?', 'Avec l’application Flotto : chaque véhicule a ses échéances (contrôle technique, révision, assurance, fin de contrat), ses réparations et ses dépenses. Rien n’est oublié, et vous savez où en est chaque véhicule.'], ['À partir de combien de véhicules ?', '[À confirmer avec le garage.]'], ['Vous occupez-vous des véhicules en leasing ?', 'Oui : entretien pendant le contrat et remise en état avant la restitution au loueur.']],
    liees: ['/reparation-retour-leasing', '/entretien-vidange'],
    galerie: {
      titre: 'Votre flotte suivie dans l’application Flotto',
      texte: 'Échéances, réparations, dépenses, conducteurs : tout est au même endroit, sur ordinateur et sur téléphone. Vous voyez d’un coup d’œil où en est chaque véhicule, et rien n’est oublié.',
      images: [
        { src: '/flotto/pc-tableau.webp', alt: 'Tableau de bord Flotto : véhicules suivis, échéances en retard, dépenses du mois', legende: 'Le tableau de bord : toute la flotte et les échéances à traiter', format: 'ordinateur' },
        { src: '/flotto/pc-fiche.webp', alt: 'Fiche véhicule Flotto : conducteur, kilométrage, échéances et relevés', legende: 'La fiche de chaque véhicule : échéances, coûts, kilométrage', format: 'ordinateur' },
        { src: '/flotto/tel-tableau.webp', alt: 'Flotto sur téléphone : tableau de bord', legende: 'Sur téléphone, partout', format: 'telephone' },
        { src: '/flotto/tel-conducteur.webp', alt: 'Flotto sur téléphone : espace conducteur', legende: 'L’espace du conducteur', format: 'telephone' },
        { src: '/flotto/tel-garage.webp', alt: 'Flotto sur téléphone : les véhicules de la flotte', legende: 'Tous les véhicules en un écran', format: 'telephone' },
      ],
    },
    // Source : Plaquette_commerciale_forfaits_citadines_sans_essuie_glaces_eclairage.xlsx (aucun prix dans le fichier).
    forfaits: {
      titre: 'Nos forfaits entreprises',
      texte: 'L’entretien en toute sérénité : trois formules pour vos citadines, à choisir selon vos besoins.',
      formules: [
        { nom: 'Formule 1', accroche: 'L’essentiel pour votre entretien' },
        { nom: 'Formule 2', accroche: 'Un niveau de services étendu' },
        { nom: 'Formule 3', accroche: 'Une couverture renforcée' },
      ],
      groupes: [
        { titre: 'Entretien & mécanique', lignes: [
          { nom: 'Vidange', inclus: [true, true, true], detail: '1 fois par an' },
          { nom: 'Mises à niveau huile et AdBlue', inclus: [true, true, true], detail: 'Inclus dès la formule 1' },
          { nom: 'Remplacement des filtres', inclus: [true, true, true], detail: 'Inclus dès la formule 1' },
        ] },
        { titre: 'Freinage & équipements', lignes: [
          { nom: 'Plaquettes et disques de frein', inclus: [true, true, true], detail: 'Remplacement selon les besoins' },
          { nom: 'Kit de frein arrière', inclus: [true, true, true], detail: 'Remplacement selon les besoins' },
          { nom: 'Vidange du circuit de freinage', inclus: [true, true, true] },
          { nom: 'Climatisation', inclus: [true, true, true], detail: '1 fois sur les 24 mois du contrat' },
          { nom: 'Batterie', inclus: [false, true, true], detail: '1 remplacement sur les 24 mois, si nécessaire' },
          { nom: 'Contrôle technique', inclus: [false, true, true], detail: '1 présentation + contre-visite si nécessaire' },
          { nom: 'Pneumatiques', inclus: [false, true, true], detail: '1 jeu de 2 pneumatiques sur les 24 mois' },
          { nom: 'Distribution', inclus: [false, false, true], detail: 'Selon les préconisations du constructeur' },
          { nom: 'Amortisseurs', inclus: [false, false, true], detail: '1 jeu de 4 amortisseurs sur les 24 mois' },
        ] },
        { titre: 'Services complémentaires', lignes: [
          { nom: 'Appoint des liquides', inclus: [true, true, true], detail: 'Quand vous le souhaitez' },
        ] },
        { titre: 'Diagnostic sécurité', lignes: [
          { nom: 'Contrôle de la pression des pneus', inclus: [true, true, true], detail: 'Quand vous le souhaitez' },
          { nom: 'Réparation de crevaison', inclus: [true, true, true], detail: 'Si le pneu est réparable' },
        ] },
      ],
      mention: 'Forfaits pour citadines, sur un contrat de 24 mois. Tarifs sur devis, selon le véhicule.',
    },
  },
  {
    chemin: '/reparation-retour-leasing', famille: 'Services', icone: 'leasing', photo: 'carrosserie',
    nom: 'Retour de leasing', resume: 'Remise en état avant de rendre la voiture au loueur.',
    titre: 'Réparation avant retour de leasing | Cars Factory 21',
    description: 'LLD ou LOA : rayures, bosses, pare-chocs et peinture réparés avant la restitution, pour rendre une voiture en bon état. Cars Factory 21, près de Dijon.',
    h1: 'Réparations avant le retour de leasing',
    accroche: 'À la fin d’une location longue durée (LLD) ou d’une LOA, le loueur relève chaque dégât à la restitution. Faire réparer avant permet de rendre une voiture en bon état et d’éviter les mauvaises surprises.',
    interventions: ['Rayures, bosses et éclats de carrosserie', 'Pare-chocs, rétroviseurs et optiques', 'Retouches et raccords de peinture', 'Jantes rayées [à confirmer avec le garage]', 'Contrôle de l’état du véhicule avant la restitution'],
    deroulement: [['État des lieux', 'Vous montrez la voiture ou envoyez des photos : les dégâts que le loueur pourrait relever sont listés.'], ['Devis', 'Vous choisissez les réparations à faire.'], ['Remise en état', 'La voiture est prête pour la restitution.']],
    faq: [['Quand faut-il venir ?', 'Idéalement quelques semaines avant la date de restitution, pour avoir le temps de réparer.'], ['Est-ce moins cher que les frais du loueur ?', 'Cela dépend des dégâts et du barème de votre loueur : comparez le devis avec les frais prévus dans votre contrat.']],
    liees: ['/carrosserie', '/entretien-flotte-entreprise'],
  },
  {
    chemin: '/recherche-vehicule', famille: 'Services', icone: 'recherche', photo: 'recherche',
    nom: 'Recherche de véhicule', resume: 'Vous avez une voiture en tête ? On la trouve pour vous.',
    titre: 'Recherche de véhicule personnalisée | Cars Factory 21',
    description: 'Vous cherchez une voiture précise ? Cars Factory 21 la recherche pour vous selon vos critères et votre budget, la contrôle et vous la prépare. Près de Dijon.',
    h1: 'Recherche de véhicule personnalisée',
    accroche: 'Vous avez un souhait de voiture : modèle, couleur, motorisation, budget. Nous la cherchons pour vous, nous la vérifions et nous vous la remettons prête à rouler.',
    interventions: ['Recherche selon vos critères : marque, modèle, année, kilométrage, options, couleur', 'Respect de votre budget', 'Contrôle mécanique et carrosserie du véhicule avant achat', 'Remise en état et préparation si besoin', '[Démarches administratives (carte grise) : à confirmer avec le garage]'],
    deroulement: [['Votre souhait', 'Vous nous décrivez la voiture recherchée et votre budget.'], ['La recherche', 'Nous cherchons le véhicule et vous proposons les offres sérieuses.'], ['La remise', 'Le véhicule est contrôlé, préparé et vous est remis.']],
    faq: [['Combien coûte la recherche ?', '[À confirmer avec le garage.]'], ['Trouvez-vous aussi des véhicules utilitaires ?', 'Oui : voiture particulière ou utilitaire, décrivez-nous votre besoin dans le formulaire de devis.']],
    liees: ['/mecanique-generale', '/carrosserie'],
  },
]

export const prestation = (chemin: string) => PRESTATIONS.find((p) => p.chemin === chemin)

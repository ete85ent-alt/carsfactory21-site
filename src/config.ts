/*
 * Toutes les informations du garage, au même endroit.
 * Sources : informations transmises par Simo (annuaire des entreprises, Pappers, fiche Google), 30/09/2026.
 * Les valeurs entre crochets [ ] sont À REMPLIR avec le client : rien n'a été inventé.
 */

export const site = {
  nom: 'Cars Factory 21',
  metier: 'Carrosserie, peinture et mécanique',
  // Adresse du site en ligne : à confirmer (nom de domaine pas encore choisi)
  siteUrl: 'https://www.carsfactory21.fr',
  // Bandeau « Site en cours de construction » en haut de toutes les pages : passer à false quand le site est terminé
  enConstruction: false,
  telephone: '07 59 56 38 39',
  telephoneLien: '+33759563839',
  email: 'contact@carsfactory21.fr',
  // Adresse du garage, à Chevigny-Saint-Sauveur ; le garage vient chercher les véhicules et les restitue
  adresse: { rue: '1 bis rue de la Fonderie', codePostal: '21800', ville: 'Chevigny-Saint-Sauveur', departement: 'Côte-d’Or' },
  lienItineraire: 'https://www.google.com/maps/dir/?api=1&destination=47.294513,5.1487131',
  // Coordonnées : OpenStreetMap (Nominatim), 01/12/2026
  lieux: [
    { id: 'accueil', titre: 'Notre garage', rue: '1 bis rue de la Fonderie', codePostal: '21800', ville: 'Chevigny-Saint-Sauveur',
      texte: 'Devis, réparation, démarches : tout se fait ici. On vient chercher votre véhicule et on vous le restitue.',
      lat: 47.294513, lon: 5.1487131 },
  ],
  // Agenda Cal.com du garage (ex. 'cars-factory-21/rendez-vous') : vide = agenda de démonstration
  calLink: '',
  lienAvisGoogle: 'https://share.google/71F257lrhUGXV8BaR',              // lien vers les avis Google du garage (à récupérer sur la fiche)
  // Réseaux sociaux du garage : [nom, lien]. Lien vide = pas encore de compte
  // (l'emplacement n'apparaît que sur la démonstration ; sur le vrai site, seuls les liens remplis s'affichent).
  reseaux: [
    ['Fiche Google', 'https://share.google/71F257lrhUGXV8BaR'],
    ['Facebook', ''],
    ['Instagram', ''],
    ['TikTok', 'https://www.tiktok.com/@carsfactory212'],
    ['Snapchat', ''],
    ['WhatsApp', 'https://wa.me/33759563839'],   // même numéro que telephoneLien
  ] as [string, string][],
  snapcode: '',                    // image du Snapcode Snapchat du garage, ex. '/reseaux/snapcode.svg' (à fournir)
  horaires: [
    ['Lundi', 'Fermé'],
    ['Mardi – samedi', '9 h – 19 h'],
    ['Dimanche', 'Fermé'],
    ['Dépannage', '24 h/24, 7 j/7'],
  ] as [string, string][],
  // Horaires pour Google (données structurées)
  horairesGoogle: [{ jours: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], ouverture: '09:00', fermeture: '19:00' }],
  // Engagements : les deux premiers sont confirmés par les informations du garage, les deux suivants sont À CONFIRMER
  atouts: [
    ['Dépannage 24 h/24', 'Panne ou accident : un dépannage 7 jours sur 7, jour et nuit.'],
    ['Tout au même endroit', 'Carrosserie, peinture, mécanique, covering et lavage.'],
    ['Devis gratuit', 'Envoyez des photos : une première estimation sans vous déplacer.'],
    ['Prix annoncé avant travaux', 'Aucun travail supplémentaire sans votre accord.'],
  ] as [string, string][],
  // « Ils nous font confiance » (accueil) : entreprises clientes.
  // logo : fichier déposé dans public/references/ (ex. '/references/eiffage.svg'), avec l'accord de l'entreprise ;
  // vide = le nom est écrit en lettres. nom vide = emplacement libre, visible seulement sur la démonstration.
  references: [
    { nom: 'Eiffage', logo: '/references/logo-eiffage.svg' },
    { nom: 'Colas', logo: '/references/logo-colas.webp' },
    { nom: 'SPIE', logo: '/references/logo-spie.svg' },
    { nom: 'Proxiserve', logo: '/references/logo-proxiserve.svg' },
    { nom: 'Secours populaire', logo: '/references/logo-secours-populaire.webp' },
  ] as { nom: string; logo: string }[],
  // Photos de véhicules d'entreprises clientes : [fichier dans public/references/, légende].
  // Fichier vide = encadré vide (visible aussi sur le vrai site, en attendant la photo) ; retirer la ligne pour supprimer l'encadré.
  photosReferences: [
    ['/references/eiffage.webp', 'Eiffage Génie civil : entretien à l’atelier'],
    ['/references/spie.webp', 'SPIE : réparation après un choc arrière'],
    ['/references/proxiserve.webp', 'Proxiserve : réparation après un choc avant'],
    ['/references/secours-populaire.webp', 'Secours populaire : véhicule suivi par le garage'],
  ] as [string, string][],
  // Autres services du garage (sans page dédiée)
  autresServices: [
    ['Lavage auto', 'Intérieur et extérieur, pour retrouver une voiture propre.', 'lavage'],
    ['Véhicules d’occasion', 'Des véhicules d’occasion à la vente : renseignez-vous au garage.', 'garage'],
  ] as [string, string, 'lavage' | 'garage'][],
  mentions: {
    raisonSociale: 'CARS FACTORY 21, SASU',
    siren: '999 123 458',
    // Siège social (Pappers) : n'apparaît que dans les mentions légales, obligatoires
    siege: '1 bis rue de la Fonderie, 21800 Chevigny-Saint-Sauveur',
    rcs: '[RCS à confirmer]',
    capital: '[Capital social]',
    responsable: 'Khalid Bouimecha, président',
    hebergeur: '[Hébergeur du site, ex. OVH SAS, 2 rue Kellermann, 59100 Roubaix]',
  },
  zone: ['Chevigny-Saint-Sauveur', 'Dijon', 'Quetigny', 'Sennecey-lès-Dijon', 'Neuilly-Crimolois', 'Magny-sur-Tille', 'Varois-et-Chaignot', 'Longvic'],
}

export const adresseComplete = `${site.adresse.rue}, ${site.adresse.codePostal} ${site.adresse.ville}`
export type Lieu = (typeof site.lieux)[number]
export const adresseLieu = (l: Lieu) => `${l.rue}, ${l.codePostal} ${l.ville}`
export const accueil = site.lieux[0]
/** Plan OpenStreetMap intégrable (sans cookie de suivi), centré sur le lieu avec un repère. */
export const planOsm = (l: Lieu, zoom = 0.006) =>
  `https://www.openstreetmap.org/export/embed.html?bbox=${l.lon - zoom},${l.lat - zoom / 2},${l.lon + zoom},${l.lat + zoom / 2}&layer=mapnik&marker=${l.lat},${l.lon}`
export const itineraire = (l: Lieu) => `https://www.google.com/maps/dir/?api=1&destination=${l.lat},${l.lon}`
/** Itinéraire dans Waze (l'application si elle est installée, sinon le site). */
export const waze = (l: Lieu) => `https://waze.com/ul?ll=${l.lat},${l.lon}&navigate=yes`
export const voirOsm = (l: Lieu) => `https://www.openstreetmap.org/?mlat=${l.lat}&mlon=${l.lon}#map=17/${l.lat}/${l.lon}`

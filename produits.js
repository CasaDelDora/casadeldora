/* ============================================================
   CASA DEL DORA : LE SEUL FICHIER À REMPLIR
   Catégories, articles, prix, photos et liens sont ici.
   Les articles ci-dessous sont des EXEMPLES à remplacer.

   - prix : un nombre avec un POINT, sans le signe € (6.50)
     Prix à 0 = « Prix sur demande », avec un bouton vers ton Signal.
   - photo : dépose l'image dans le dossier "photos", puis écris
     "photos/mon-image.jpg". Vide = dos de carte provisoire.
     Choisis une photo carrée : les bords sont coupés sinon.
   - id : un numéro différent pour chaque article.
   - categorie : écrite exactement comme dans "categories".
   - formats : une ligne par choix (à l'unité, lot, display...).
   - details : ce que tu veux (Extension, Langue, État, Rareté...).
     Mets {} s'il n'y a rien à préciser.
   - badge : petit texte sur la photo, ou "" pour rien.
   - disponible : true, ou false pour afficher "Épuisé".
   ============================================================ */
const BOUTIQUE = {
  // Ton lien Signal. S'il est rempli, toutes les commandes passent par Signal.
  // Vide = les commandes passent par Telegram.
  contactSignal: "https://signal.me/#eu/wpT0jdbfRLTkLUVoUtYIdeZd0fhdqoK6YsxuQCLVaNjR2LeAbHJD2p9xZiG0p5Z2",

  // Ton pseudo Telegram SANS le @. Sert à recevoir la commande par message
  // quand la boutique n'est pas ouverte depuis un bouton du clavier du bot.
  contactTelegram: "",

  // LE JEU : l'offre de lancement.
  // debut : premier jour de l'offre, au format "2026-12-31". Elle s'arrête
  //   toute seule après "jours" jours. Vide = offre active sans date de fin.
  // piecesParNiveau : plus le nombre est grand, plus c'est long.
  // minimum : montant d'achat à partir duquel la remise s'applique.
  // Une seule remise par commande. Mets recompenses: [] pour tout couper.
  offre: { debut: "2026-12-25", jours: 7 },
  piecesParNiveau: 400,
  recompenses: [
    { niveau: 10, remise: 10, minimum: 50 }
  ],

  categories: ["Static", "Mousseux", "Weed", "Frozen", "Promotion"],

  produits: [
    {
      id: 1, nom: "Static Tropicana", categorie: "Static",
      description: "Static Tropicana CBD.",
      photo: "photos/static-tropicana-2.jpg", badge: "Static", disponible: true,
      formats: [{ nom: "1,5 g", prix: 20 }, { nom: "4 g", prix: 50 }, { nom: "10 g", prix: 120 }],
      details: { "Catégorie": "Static", "Produit": "CBD" }
    },
    {
      id: 2, nom: "Pistachio", categorie: "Mousseux",
      description: "Mousseux Pistachio CBD.",
      photo: "photos/pistachio-2.jpg", badge: "Mousseux", disponible: true,
      formats: [{ nom: "4 g", prix: 20 }, { nom: "10 g", prix: 50 }, { nom: "20 g", prix: 80 }],
      details: { "Catégorie": "Mousseux", "Produit": "CBD" }
    },
    {
      id: 3, nom: "Omerta", categorie: "Mousseux",
      description: "Omerta Premium Mousse California CBD.",
      photo: "photos/omerta-2.jpg", badge: "Premium Mousse", disponible: true,
      formats: [{ nom: "4 g", prix: 20 }, { nom: "10 g", prix: 50 }, { nom: "20 g", prix: 80 }],
      details: { "Catégorie": "Mousseux", "Produit": "CBD" }
    },
    {
      id: 4, nom: "White Kush", categorie: "Weed",
      description: "White Kush CBD.",
      photo: "photos/white-kush-2.jpg", badge: "CBD", disponible: true,
      formats: [{ nom: "2 g", prix: 20 }, { nom: "5 g", prix: 50 }, { nom: "10 g", prix: 90 }],
      details: { "Catégorie": "Weed", "Produit": "CBD" }
    },
    {
      id: 5, nom: "Milkshake Frozen", categorie: "Frozen",
      description: "Milkshake Frozen CBD.",
      photo: "photos/frozen-milkshake-2.jpg", badge: "Frozen", disponible: true,
      formats: [{ nom: "2 g", prix: 20 }, { nom: "5 g", prix: 50 }, { nom: "10 g", prix: 90 }],
      details: { "Catégorie": "Frozen", "Produit": "CBD" }
    }
  ],

  // LES AVIS : seulement de vrais messages de clients, recopiés tels quels.
  // Exemple : { texte: "Le message du client", nom: "Prénom" }
  // Sans avis, la partie « Vos avis » reste cachée sur l'accueil.
  avis: [
    { texte: "Super qualité, livraison rapide", nom: "" },
    { texte: "5 ans que je commande et j'ai jamais été déçu", nom: "" }
  ],

  // Tes liens, qui commencent par https:// (vide = le réseau est caché)
  reseaux: [
    { nom: "Telegram", url: "" },
    { nom: "Instagram", url: "" },
    { nom: "TikTok", url: "" },
    { nom: "Snapchat", url: "" }
  ]
};

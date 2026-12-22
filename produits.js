/* ============================================================
   CASA DEL DORA : LE SEUL FICHIER À REMPLIR
   Catégories, articles, prix, photos et liens sont ici.
   Les articles ci-dessous sont des EXEMPLES à remplacer.

   - prix : un nombre avec un POINT, sans le signe € (6.50)
   - photo : dépose l'image dans le dossier "photos", puis écris
     "photos/mon-image.jpg". Vide = dos de carte provisoire.
     La photo est affichée en entier, sans être coupée.
   - id : un numéro différent pour chaque article.
   - categorie : écrite exactement comme dans "categories".
   - formats : une ligne par choix (à l'unité, lot, display...).
   - details : ce que tu veux (Extension, Langue, État, Rareté...).
     Mets {} s'il n'y a rien à préciser.
   - badge : petit texte sur la photo, ou "" pour rien.
   - disponible : true, ou false pour afficher "Épuisé".
   ============================================================ */
const BOUTIQUE = {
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
    { niveau: 10, remise: 10, minimum: 80 }
  ],

  categories: ["Boosters", "Coffrets", "Cartes à l'unité", "Accessoires"],

  produits: [
    {
      id: 1, nom: "Booster Pokémon", categorie: "Boosters",
      description: "Un booster scellé de 10 cartes. Exemple à remplacer.",
      photo: "", badge: "Nouveau", disponible: true,
      formats: [{ nom: "À l'unité", prix: 6 }, { nom: "Lot de 3", prix: 17 }, { nom: "Lot de 6", prix: 33 }],
      details: { "Extension": "À préciser", "Langue": "Français", "État": "Neuf, scellé" }
    },
    {
      id: 2, nom: "Coffret Dresseur d'élite", categorie: "Coffrets",
      description: "Boosters, protège-cartes, dés et boîte de rangement. Exemple à remplacer.",
      photo: "", badge: "", disponible: true,
      formats: [{ nom: "À l'unité", prix: 55 }],
      details: { "Extension": "À préciser", "Langue": "Français", "État": "Neuf, scellé" }
    },
    {
      id: 3, nom: "Carte holographique", categorie: "Cartes à l'unité",
      description: "Carte vérifiée et envoyée sous protection. Exemple à remplacer.",
      photo: "", badge: "Rare", disponible: true,
      formats: [{ nom: "Très bon état", prix: 12 }, { nom: "Proche du neuf", prix: 18 }],
      details: { "Extension": "À préciser", "Numéro": "000/000", "Langue": "Français", "Rareté": "Holo rare" }
    },
    {
      id: 4, nom: "Protège-cartes", categorie: "Accessoires",
      description: "Paquet de 65 protège-cartes au format standard. Exemple à remplacer.",
      photo: "", badge: "", disponible: true,
      formats: [{ nom: "Paquet de 65", prix: 8.5 }],
      details: { "Format": "Standard, 63 x 88 mm" }
    },
    {
      id: 5, nom: "Classeur 9 cases", categorie: "Accessoires",
      description: "Pour ranger 360 cartes à plat. Exemple à remplacer.",
      photo: "", badge: "", disponible: true,
      formats: [{ nom: "À l'unité", prix: 22 }],
      details: { "Capacité": "360 cartes" }
    },
    {
      id: 6, nom: "Mini-tin", categorie: "Coffrets",
      description: "Une petite boîte en métal avec 2 boosters. Exemple à remplacer.",
      photo: "", badge: "", disponible: false,
      formats: [{ nom: "À l'unité", prix: 12 }],
      details: { "Langue": "Français", "État": "Neuf, scellé" }
    }
  ],

  // Tes liens, qui commencent par https:// (vide = « Bientôt »)
  reseaux: [
    { nom: "Telegram", url: "" },
    { nom: "Instagram", url: "" },
    { nom: "TikTok", url: "" },
    { nom: "Snapchat", url: "" }
  ]
};

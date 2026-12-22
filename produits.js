/* ============================================================
   CASA DEL DORA : LE SEUL FICHIER À REMPLIR
   Textes, catégories, produits, prix et photos sont ici.

   - Prix : un nombre avec un POINT, sans le signe € (12.50)
   - Photos : à déposer dans le dossier "photos", puis écrire
     photo: "photos/mon-image.jpg". Vide = visuel provisoire.
     Format conseillé : portrait, 800 x 1000 pixels.
   - Chaque produit a un "id" unique.
   - "categorie" doit être écrite comme dans la liste "categories".
   - "formats" : une ligne par taille ou quantité vendue.
   - "badge" : petit texte sur la photo ("Nouveau"), ou vide.
   - "disponible: false" affiche le produit comme épuisé.
   ============================================================ */
const BOUTIQUE = {
  nom: "Casa del Dora",
  titre: "Bienvenue à la maison",
  message: "Choisis tes articles, on s'occupe du reste.",

  // Ton pseudo Telegram SANS le @. Sert à recevoir la commande par
  // message quand la boutique n'est pas ouverte depuis le clavier du bot.
  contactTelegram: "",

  // Les blocs de l'onglet "Infos" (ajoute ou retire des lignes)
  infos: [
    { titre: "Horaires", texte: "Tes horaires iront ici." },
    { titre: "Livraison et retrait", texte: "Tes conditions iront ici." },
    { titre: "Paiement", texte: "Les moyens de paiement acceptés iront ici." },
    { titre: "Contact", texte: "Comment te joindre ira ici." }
  ],

  categories: ["Catégorie 1", "Catégorie 2", "Catégorie 3"],

  produits: [
    {
      id: 1, nom: "Article 1", categorie: "Catégorie 1",
      description: "La description de l'article ira ici, en deux ou trois phrases.",
      photo: "", badge: "Nouveau", disponible: true,
      formats: [
        { nom: "Petit", prix: 10 },
        { nom: "Moyen", prix: 18 },
        { nom: "Grand", prix: 25 }
      ]
    },
    {
      id: 2, nom: "Article 2", categorie: "Catégorie 1",
      description: "La description de l'article ira ici.",
      photo: "", badge: "", disponible: true,
      formats: [{ nom: "Unité", prix: 15 }]
    },
    {
      id: 3, nom: "Article 3", categorie: "Catégorie 2",
      description: "La description de l'article ira ici.",
      photo: "", badge: "", disponible: true,
      formats: [{ nom: "Unité", prix: 20 }, { nom: "Lot de 3", prix: 50 }]
    },
    {
      id: 4, nom: "Article 4", categorie: "Catégorie 2",
      description: "La description de l'article ira ici.",
      photo: "", badge: "Populaire", disponible: true,
      formats: [{ nom: "Unité", prix: 25 }]
    },
    {
      id: 5, nom: "Article 5", categorie: "Catégorie 3",
      description: "La description de l'article ira ici.",
      photo: "", badge: "", disponible: true,
      formats: [{ nom: "Unité", prix: 12.5 }]
    },
    {
      id: 6, nom: "Article 6", categorie: "Catégorie 3",
      description: "La description de l'article ira ici.",
      photo: "", badge: "", disponible: false,
      formats: [{ nom: "Unité", prix: 30 }]
    }
  ]
};

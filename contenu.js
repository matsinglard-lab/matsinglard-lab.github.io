/* =====================================================================
   LE SEUL FICHIER À MODIFIER POUR AJOUTER PLANS, IMAGES, LIENS ET COORDONNÉES

   1. Copier les images et les PDF dans le dossier « medias ».
   2. Remplir les lignes ci-dessous, en gardant les guillemets et virgules.
   3. Enregistrer, puis recharger index.html dans le navigateur (F5).

   Domaines : la liste « domaines » ci-dessous fixe les filtres affichés
   au-dessus des projets, dans cet ordre (« Stage » regroupe les projets
   menés en stage). Chaque projet indique ensuite ses domaines, écrits
   exactement de la même façon.

   Pour chaque projet :
     statut   : facultatif, par exemple "En cours" : étiquette jaune
                devant les domaines
     domaines : un ou deux domaines, affichés en étiquettes sur la liste
                et sur la fiche
     visuels : plans, schémas, rendus CAO, photos. Pour chacun :
       fichier       chemin de l'image
       etape         numéro de l'étape qu'il illustre, tel qu'affiché
                     sur la page (sans etape : sous la présentation)
       titre         ce qui est montré, en quelques mots
       description   le texte affiché à côté de l'image
       pleineLargeur true pour une image très large : la description
                     passe alors en dessous
     liens : rapports, plans PDF, vidéos, dépôts de code.

   Exemple complet :
     pince: {
       visuels: [
         { fichier: "medias/pince-cao.png", etape: 2, titre: "Assemblage SolidWorks",
           description: "Vue éclatée du préhenseur : mors, capteur d'effort, actionneur." },
         { fichier: "medias/pince-prototype.jpg", etape: 3, titre: "Prototype imprimé en 3D",
           description: "Troisième version du préhenseur." },
       ],
       liens: [
         { texte: "Rapport de PFE (PDF)", url: "medias/rapport-pfe.pdf" },
       ],
     },

   Formats d'image : JPG ou PNG, environ 2000 px de large.
   Cliquer sur une image l'ouvre en grand.
   ===================================================================== */

const CONTENU = {

  contact: {
    email: "matsinglard@gmail.com",
    telephone: "06 14 13 04 70",            // mettre null pour ne pas l'afficher
    linkedin: "https://www.linkedin.com/in/mat%C3%A9o-singlard-1a8a672a4/",   // null pour masquer la ligne
    cv: "medias/CV_Singlard_Mateo.pdf",
  },

  domaines: ["Conception", "Calcul et simulation", "Méthodes et qualité", "Stage"],

  projets: {

    bosch: {
      domaines: ["Conception", "Méthodes et qualité", "Stage"],
      visuels: [
        {
          fichier: "medias/bosch-pcv-housing.jpg",
          titre: "La pièce : un PCV-Housing",
          description: "Le 6-pans, au milieu de la pièce, est la zone à ébavurer. Il n’est pas réusiné : son état de surface pèse fortement sur la mesure du cassé d’angle.",
        },
        {
          fichier: "medias/bosch-robot.jpg",
          etape: 1,
          titre: "Le robot Stäubli TX60 dans la machine",
          description: "À gauche, le robot, suspendu dans la machine : il décharge les pièces des plateaux et les oriente pour le robot suivant. À droite, son outil en bout de bras et sa pince.",
        },
        {
          fichier: "medias/bosch-schema-brossage.jpg",
          etape: 2,
          titre: "Schéma de principe de la solution retenue",
          description: "En haut, la pièce au centre, entre deux ensembles moteur, mandrin et brosse, chacun sur un axe de translation (flèches) pour dégager la pièce pendant sa prise par le robot. En bas, la pièce tenue par les trois doigts de la pince PZN-64, fixée par une pièce d’adaptation sur l’unité rotative.",
        },
        {
          fichier: "medias/bosch-banc-ensemble.jpg",
          etape: 4,
          titre: "Le banc d’essai réalisé",
          description: "À gauche, le boîtier de commande et la préparation de l’air comprimé. Au centre, le moteur et sa brosse, montés sur un axe de translation. À droite, l’unité rotative surmontée de la pince, qui tient et fait tourner la pièce.",
        },
        {
          fichier: "medias/bosch-banc-piece.jpg",
          etape: 4,
          titre: "La pièce face à la brosse",
          description: "À gauche, vue de face : la pièce est tenue dans les mors de la pince, au-dessus de l’unité rotative, et la brosse vient au contact. À droite, gros plan sur la brosse et la pièce, au niveau du 6-pans à ébavurer.",
        },
        {
          fichier: "medias/bosch-interface-pince.png",
          etape: 4,
          titre: "Plaque d’interface pince / unité rotative",
          description: "Mise en plan SolidWorks d’une pièce du banc d’essai : plaque de 150 × 100 × 15 mm, quatre passages Ø11 lamés et quatre taraudages M6 pour les deux fixations. En coupe B-B, un alésage de centrage Ø12 (+0,01/0) et un lamage Ø18.",
        },
      ],
      liens: [],
    },

    pince: {
      statut: "En cours",
      domaines: ["Conception"],
      visuels: [
        {
          fichier: "medias/pince-prototype-cao.jpg",
          etape: 2,
          titre: "Premier prototype sous SolidWorks",
          description: "Vue de côté et vue en perspective. Le grain, représenté par une sphère, est posé sur le corps de la pince ; le bras supérieur, porté par des biellettes articulées, vient le comprimer par le dessus. Ce prototype doit encore être testé, puis modifié pour accueillir les composants électroniques.",
        },
        {
          fichier: "medias/pince-impression-3d.jpg",
          etape: 4,
          titre: "Premières pièces imprimées en 3D",
          description: "En haut, le bras supérieur et son embout. En dessous, une pièce du mécanisme et les quatre biellettes. Ces pièces servent à vérifier les jeux d’assemblage avant les essais du prototype.",
        },
      ],
      liens: [],
    },

    topologie: {
      domaines: ["Calcul et simulation"],
      visuels: [
        {
          fichier: "medias/topologie-geometrie.png",
          etape: 1,
          titre: "Géométrie initiale",
          description: "Carré de 70 mm posé sur la pointe, avec deux rainures. La fixation et l’effort de traction s’appliquent dans les deux perçages R5, en haut et en bas : ces zones ne doivent pas être modifiées.",
        },
        {
          fichier: "medias/topologie-contraintes.png",
          etape: 2,
          titre: "Champs de contrainte sous Cast3M",
          description: "Contrainte dans le sens de la traction sur mes trois pièces, à la même échelle. De gauche à droite : allègement intuitif, seuil d’énergie, TopOptim. Les zones rouges sont les plus tendues ; la pièce TopOptim ne garde que les chemins d’effort entre les perçages.",
        },
      ],
      liens: [
        { texte: "Rapport de TP (PDF)", url: "medias/rapports/topologie-rapport.pdf" },
      ],
    },

    bras: {
      domaines: ["Conception"],
      visuels: [
        {
          fichier: "medias/bras-schema-pivot.png",
          etape: 2,
          pleineLargeur: true,
          titre: "Schémas de la note de calcul",
          description: "À gauche, le schéma cinématique détaillant la liaison pivot, avec l’arbre guidé par deux roulements en E et en F, et le pignon placé en B qui entraîne l’avant-bras. À droite, la vue de côté avec le détail des forces exercées sur le système composé de l’articulation et de l’avant-bras.",
        },
        {
          fichier: "medias/bras-plan-ensemble.png",
          etape: 5,
          pleineLargeur: true,
          titre: "Plan d’ensemble SolidWorks (A3)",
          description: "En haut, vue extérieure de l’ensemble, avec le plan de coupe A-A. Au centre, la coupe A-A de l’articulation : arbre Ø12 k5 (repère 2) sur deux roulements (3) maintenus par circlips (8), moyeu expansible (16), manchon expansible (17) et pignon (18). En bas à gauche, la nomenclature. Cliquer sur le plan pour l’ouvrir en grand.",
        },
      ],
      liens: [
        { texte: "Plan d’ensemble (PDF)", url: "medias/rapports/bras-plan-ensemble.pdf" },
        { texte: "Note de calcul manuscrite (PDF, 17 Mo)", url: "medias/rapports/bras-note-de-calcul.pdf" },
      ],
    },

    impact: { domaines: ["Calcul et simulation", "Stage"], visuels: [], liens: [] },

    mesures: {
      domaines: ["Méthodes et qualité", "Stage"],
      visuels: [
        {
          fichier: "medias/mesures-support.jpg",
          etape: 1,
          titre: "Support des pièces de référence",
          description: "Les pièces dédiées au suivi sont marquées STAB. De gauche à droite : une PLV 3, une PLV 4 et une PLV 5, puis un PCV-Housing.",
        },
        {
          fichier: "medias/mesures-palpeur.jpg",
          etape: 2,
          titre: "Poste de mesure à palpeur",
          description: "Utilisé pour les cotes intérieures. La pièce est posée sur son support, sous le palpeur ; les afficheurs donnent la cote au micron.",
        },
      ],
      liens: [],
    },

    paddle: {
      domaines: ["Calcul et simulation"],
      visuels: [
        {
          fichier: "medias/paddle-flexion-4-points.png",
          etape: 1,
          titre: "Flexion quatre points",
          description: "La planche est assimilée à une poutre sur deux appuis, chargée par deux efforts égaux. La charge fictive Q au centre sert seulement à obtenir la flèche par le théorème de Castigliano.",
        },
        {
          fichier: "medias/paddle-deflexion-pression.png",
          etape: 2,
          titre: "Flèche en fonction de la pression",
          description: "Une courbe par module effectif de la peau. Le pointillé marque la pression d’usage, 15 psi (environ 1 bar) : elle se situe au début du plateau, là où gonfler davantage n’apporte presque plus rien.",
        },
        {
          fichier: "medias/paddle-enveloppe-seule.jpg",
          etape: 3,
          titre: "Déformées de l’enveloppe seule",
          description: "(a) Sous pression seule, l’élément gonfle comme un ballon. (b) En flexion seule, une face se creuse et les barres d’angle travaillent en compression. (c) Sous les deux chargements, les déformations se combinent.",
        },
        {
          fichier: "medias/paddle-drop-stitch.jpg",
          etape: 4,
          titre: "Effet des fils drop-stitch",
          description: "À gauche, un cube drop-stitch sous forte pression : les faces reliées par les fils restent planes, seules les faces latérales gonflent. À droite, la section de planche sous pression et flexion : l’écart entre les peaux reste constant et la planche fléchit comme un sandwich composite.",
        },
      ],
      liens: [
        { texte: "Rapport de projet (PDF)", url: "medias/rapports/paddle-rapport.pdf" },
      ],
    },

    usinage: {
      domaines: ["Méthodes et qualité", "Stage"],
      visuels: [
        {
          fichier: "medias/usinage-fusion.jpg",
          etape: 3,
          titre: "Simulation sous Fusion 360",
          description: "Quatre moments de l’animation, dans l’ordre de la gamme : dressage de la face avant et ébauche du fût (T101), perçage du diffuseur (T511), tronçonnage (T602), puis perçage d’ébauche de l’alésage du diffuseur (T901).",
        },
      ],
      liens: [],
    },

  },

};

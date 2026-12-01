// =============================================================
// CONTENU DU PORTFOLIO — Kelly Lachance
// Modifie ce fichier uniquement pour changer textes, projets,
// compétences et liens. Le design est dans index.html.
// =============================================================
const PORTFOLIO = {
  identity: {
    name: "Kelly Lachance",
    eyebrow: "Data · Science du vivant · Agronomie",
    headline: "Data Analyst en formation | Future Data Engineer",
    // Texte court affiché en haut de la page, sous le titre
    about: [
      "Scientifique de formation, consultante pendant dix ans, je me tourne aujourd’hui vers la data.",
      "Ce qui me motive : partir de données brutes, les structurer et en tirer des réponses concrètes."
    ],
    photo: "kelly-profile.png",
    cv: "Kelly-Lachance-CV.pdf" // Exemple : "Kelly-Lachance-CV.pdf"
  },

  // SECTION « À PROPOS » : titre + un élément du tableau par paragraphe
  aboutSection: {
    title: "Un parcours scientifique, une nouvelle direction",
    paragraphs: [
      "Ingénieure AgroParisTech, j’ai passé dix ans chez Deloitte dans le financement de l’innovation, jusqu’au poste de Senior Manager. J’y ai accompagné des entreprises de l’agronomie, de l’agroalimentaire, de l’environnement et des Life Sciences dans leurs projets de R&D : comprendre leurs travaux, analyser leurs données techniques et financières, puis présenter mes conclusions à leurs directions. J’y ai aussi géré un portefeuille clients de 900 k€ et managé des équipes de 3 à 10 consultants.",
      "Avec le temps, j’ai eu envie d’un nouveau défi et d’un métier plus opérationnel. Cette reconversion est aussi un retour à ce qui m’a toujours animée : les sciences, la compréhension des phénomènes et la résolution de problèmes. La data s’est imposée naturellement : elle permet de passer de l’analyse à des réalisations concrètes, sur des sujets très variés.",
      "Après un an d’apprentissage autonome de Python et SQL, j’ai rejoint la Wild Code School pour me former au métier de Data Analyst. Ma conviction : la data ne sert pas qu’à analyser, elle crée surtout de la valeur en alimentant des produits et des services. Et tout commence par des pipelines de données bien structurés. C’est pourquoi je recherche aujourd’hui une alternance en data engineering à partir de mars 2027.",
      "Pragmatique, autonome et persévérante, j’aime comprendre comment les choses fonctionnent, creuser les sujets et trouver des solutions. J’apporte à la data la rigueur d’une scientifique et la compréhension des enjeux business d’une consultante."
    ]
  },

  projectsIntro: "",

  // AJOUTER UN PROJET : copier un objet complet dans ce tableau.
  // context : ligne courte affichée au-dessus du titre (facultatif)
  // highlights : points clés affichés en liste (facultatif)
  // status : encadré en pointillés, ex. pour un projet en cours (facultatif)
  // image : chemin vers une image dans assets/ (facultatif)
  // github et demo : URL (facultatives)
  projects: [
     {
      title: "Sécheresse – Pipeline de suivi des nappes d’Île-de-France",
      context: "Projet personnel · Data Engineering · en cours depuis novembre 2026",
      description: "Les nappes phréatiques alimentent l’irrigation, l’eau potable et les rivières en été : suivre leur niveau permet de voir une sécheresse s’installer bien avant qu’elle soit visible en surface. Je construis pas à pas un pipeline ELT qui collecte chaque jour les mesures des piézomètres franciliens depuis l’API publique Hub’Eau, les historise dans une base locale, puis les transforme avec dbt en indicateurs de sécheresse, en local (DuckDB) comme dans le cloud (Snowflake).",
      highlights: [
        "Extraction de 6 471 stations sur 8 départements, sélection SQL de 64 stations suivies depuis au moins 10 ans",
        "635 000 mesures journalières, jusqu’à plus de 50 ans d’historique, dans une base DuckDB",
        "Ingestion robuste : pagination, relances automatiques en cas de panne, contrôles de complétude",
        "Chargement incrémental et idempotent (clé composite, INSERT OR REPLACE), journalisé avec logging",
        "Migration SQLite → DuckDB reconstruite depuis le brut, puis vérifiée en comparant les deux bases (EXCEPT)",
        "Modélisation dbt en étoile (staging, faits, dimension) et indicateur de sécheresse standardisé, sur le principe de l’IPS du BRGM, avec 19 tests de données",
        "Même projet dbt exécuté sur DuckDB et sur Snowflake (brut en VARIANT, dédoublonnage par QUALIFY) : résultats identiques vérifiés",
        "À venir : météo Open-Meteo, orchestration Prefect, tableau de bord Streamlit"
      ],
      technologies: ["Python", "API REST", "JSON", "SQL", "DuckDB", "dbt", "Snowflake", "Git", "ELT"],
      image: "secheresse-en-cours.png",
      status: "🚧 Projet en cours : ingestion et modélisation dbt terminées (DuckDB et Snowflake). Prochaine étape : météo et orchestration Prefect.",
      github: "https://github.com/kelly-lachance/eau_secheresse",
      demo: ""
    },
    {
      title: "Toys & Models – Tableau de bord de pilotage",
      context: "Projet de groupe · Wild Code School · octobre – novembre 2026",
      description: "Le directeur d’un distributeur de maquettes voulait piloter son entreprise avec un tableau de bord actualisable chaque matin. Nous avons traduit sa demande en 18 indicateurs, exploré sa base MySQL, construit un modèle en étoile, puis livré un tableau de bord Power BI couvrant les ventes, la finance, la logistique et les ressources humaines.",
      highlights: [
        "Modèle en étoile en SQL : 2 tables de faits, 4 dimensions",
        "15 KPI sur 18 livrés, calculés en mesures DAX",
        "Enseignements clés : +30 % de CA en un an, 40 % de marge, dépendance à quelques clients",
        "Limites documentées et recommandations présentées au directeur",
        "Ma contribution : conception et SQL du modèle en étoile, partie Ventes, mesures DAX, documentation"
      ],
      technologies: ["SQL", "MySQL", "Modèle en étoile", "Power BI", "Power Query", "DAX", "Agile"],
      image: "toys-models-ventes.jpg",
      github: "https://github.com/kelly-lachance/toys_and_models",
      demo: ""
    }
  ],

  skillsIntro: "Un socle technique qui s’enrichit chaque semaine, appuyé sur dix ans d’expérience en conseil.",
  skills: [
    { icon: "⌘", title: "Hard skills", items: ["Python · Pandas · NumPy", "Machine Learning · Scikit-learn", "SQL · MySQL · SQLite · modèle en étoile", "Power BI · Power Query · DAX", "Excel avancé", "Web scraping · API · JSON", "Géocodage · Streamlit · HTML", "Git · GitHub"], note: "Pratiqués en formation et en projets" },
    { icon: "✳", title: "Soft skills", items: ["Compréhension des enjeux métier", "Rigueur & esprit d’analyse", "Synthèse & vulgarisation", "Communication avec les directions", "Gestion de projet & des priorités", "Travail en équipe & management"], note: "Développés en 10 ans de conseil" },
    { icon: "↗", title: "En apprentissage", items: ["Pipelines ETL / ELT", "dbt · DuckDB", "Orchestration (Prefect, Airflow)", "Cloud (Snowflake) & bonnes pratiques"], note: "Prochaines étapes vers le Data Engineering" }
  ],

  contact: {
    title: "Restons connectés.",
    text: "À la recherche d’une alternance en Data Engineering à partir de mars 2027.",
    links: [
      { label: "✉ Email", url: "mailto:kelly.lachance99@gmail.com" },
      { label: "in LinkedIn", url: "https://www.linkedin.com/in/kelly-lachance09" },
      { label: "⌘ GitHub", url: "https://github.com/kelly-lachance" },
      { label: "↓ CV", url: "Kelly-Lachance-CV.pdf" }
    ]
  },

  footer: "© Kelly Lachance · Portfolio Data · 2026"
};

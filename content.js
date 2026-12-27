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
      context: "Projet personnel · Data Engineering · novembre – décembre 2026",
      description: "Les nappes phréatiques alimentent l’irrigation, l’eau potable et les rivières en été : suivre leur niveau permet de voir une sécheresse s’installer bien avant qu’elle soit visible en surface. J’ai construit un pipeline ELT qui collecte chaque jour les mesures de 64 piézomètres franciliens (API Hub’Eau) et la météo (Open-Meteo), les transforme avec dbt sur trois bases (DuckDB, Snowflake, BigQuery) et les restitue dans un dashboard Power BI.",
      highlights: [
        "Ingestion incrémentale et idempotente de 636 000 mesures journalières (jusqu’à 50 ans d’historique), avec relances, contrôles de complétude et brut jamais écrasé",
        "Modélisation dbt en étoile (staging, intermediate, marts) testée : indicateur de sécheresse standardisé (principe de l’IPS du BRGM), cumuls de pluie efficace sur 3 à 24 mois",
        "Même projet dbt sur DuckDB, Snowflake et BigQuery grâce à un SQL portable : 14 modèles et 59 tests au vert sur les trois bases",
        "Data lake sur Google Cloud Storage : export Parquet partitionné, lu par BigQuery en tables externes, sans coût récurrent",
        "Orchestration quotidienne avec Prefect (10 tâches, relances et délai maximal ajouté après un incident réel), version équivalente en DAG Airflow",
        "Clustering KMeans des nappes selon leur réaction à la pluie : réactives, inertielles, peu liées, avec garde-fous contre les permutations de groupes",
        "Dashboard Power BI sur les marts BigQuery (mode Import, modèle en étoile) : état actuel des nappes, signature des profils, une nappe face à sa pluie"
      ],
      technologies: ["Python", "SQL", "dbt", "DuckDB", "BigQuery", "Cloud Storage", "Snowflake", "Prefect", "Airflow", "scikit-learn", "Power BI", "Git"],
      image: "secheresse-dashboard.png",
      status: "✅ Projet terminé en décembre 2026 : pipeline quotidien, trois bases, data lake GCP, clustering et dashboard Power BI.",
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

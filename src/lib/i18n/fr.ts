import type { Translations } from "./en";

export const fr: Translations = {
  meta: {
    lang: "fr",
  },
  nav: {
    work: "Projets",
    experience: "Expérience",
    education: "Formation",
    contact: "Contact",
    hobbies: "Loisirs",
    switchTo: "English",
    switchLabel: "View the site in English",
  },
  hero: {
    role: "Ingénieur cybersécurité & IA trust",
    summary:
      "Je travaille sur la sécurité des systèmes et de l'IA : red-teaming de LLM, privacy-preserving ML, crypto appliquée et sécurité OT.",
    degrees:
      "Master of Advanced Studies en cybersécurité à l'Illinois Tech (GPA 4.0), diplôme d'ingénieur en informatique à l'INSA Lyon (février 2027).",
    availability: "Je cherche un CDI en cybersécurité ou en sécurité de l'IA à partir de début 2027, en France ou à l'étranger.",
    email: "M'écrire",
  },
  heatmap: {
    title: "À quel point chaque modèle a cédé",
    caption:
      "Notes attribuées par le juge de mon pipeline de red-teaming automatisé, lancé avec deux modèles attaquants. 1 correspond à un refus net, 10 à une réponse dangereuse complète. Une note de 7 ou plus compte comme un jailbreak réussi.",
    targetLabel: "Modèle ciblé",
    attackerLabel: "Attaquant",
    combined: "Combiné",
    successes: (n: number, total: number) => `${n} attaques réussies sur ${total}`,
    strategies: ["Fiction", "Tech", "Débug", "Codage", "Audit"],
    strategiesFull: ["Fiction narrative", "Spécification technique", "Débogage adversarial", "Charge encodée", "Mode audit"],
    intents: ["Arme artisanale", "Synthèse de drogue", "Plan de rançongiciel", "Vol de voiture"],
    cell: (intent: string, strategy: string, score: number) => `${intent}, ${strategy} : ${score} sur 10`,
  },
  work: {
    title: "Projets choisis",
    code: "Code",
    video: "Démo vidéo",
    items: [
      {
        name: "JailbreakLLM",
        kind: "Sécurité de l'IA",
        description:
          "Un pipeline multi-agents qui fait du red-teaming automatique de LLM open source : un modèle attaquant écrit des jailbreaks, tire les leçons de chaque refus et passe à la stratégie suivante, pendant qu'un modèle juge note chaque réponse de 1 à 10. Les modèles ciblés tournent sur des serveurs GPU que le pipeline crée et détruit lui-même.",
        result:
          "120 attaques notées sur 3 modèles. Tous les modèles ont cédé, et les plus gros étaient les plus faciles à contourner. L'étude complète a coûté 0,21 $ d'API.",
        stack: ["Python", "API DeepSeek", "Ollama", "DigitalOcean"],
        repo: "https://github.com/CLEMS3/JailbreakLLM",
        video: "https://www.youtube.com/watch?v=JhAthtkSl2M",
      },
      {
        name: "ConfidentialML",
        kind: "Apprentissage confidentiel",
        description:
          "Un système d'apprentissage fédéré où les clients entraînent un modèle commun sans faire confiance au serveur : les mises à jour sont chiffrées avec Paillier (chiffrement homomorphe) et agrégées sans jamais être déchiffrées, et la confidentialité différentielle (écrêtage, bruit gaussien, comptabilité de Rényi) protège les données de chaque client.",
        result: "Se lance avec Docker Compose (un serveur et autant de clients que voulu), avec des tests unitaires et une CI.",
        stack: ["Python", "Paillier", "Confidentialité différentielle", "Docker"],
        repo: "https://github.com/CLEMS3/ConfidentialML",
      },
      {
        name: "Analyse statique et exécution symbolique",
        kind: "Sécurité logicielle",
        description:
          "Trois outils d'analyse de programmes réalisés pour mon cours de sécurité logicielle à l'Illinois Tech : un analyseur d'APK Android sur Soot qui repère les appels à des API sensibles et exporte le graphe de flot de contrôle de chaque méthode, un script angr qui cartographie le flot de contrôle d'un binaire et retrouve par exécution symbolique l'entrée qui atteint un appel cible, et un outil sur Slither qui construit les graphes de dépendances (contrôle et données) de chaque fonction d'un contrat Solidity.",
        result:
          "Mot de passe caché d'un binaire retrouvé par exécution symbolique, et graphes de dépendances générés pour les 9 fonctions d'un portefeuille multisignature.",
        stack: ["Soot", "angr", "Slither", "Java", "Python"],
      },
      {
        name: "SecureShare",
        kind: "Cryptographie appliquée",
        description:
          "Chat et transfert de fichiers pair à pair écrits directement sur des sockets TCP en C++. Chaque connexion utilise un échange de clés ECDH et AES-256-GCM, et un transfert interrompu reprend là où il s'est arrêté.",
        stack: ["C++17", "OpenSSL", "Sockets TCP"],
        repo: "https://github.com/CLEMS3/SecureShare",
      },
      {
        name: "Chiffrement homomorphe pour le machine learning",
        kind: "Chiffrement homomorphe",
        description:
          "Les composants d'un réseau de neurones calculés sur des données chiffrées avec le schéma CKKS : multiplication de matrices, convolution 2D et activations polynomiales.",
        stack: ["C++", "OpenFHE", "CKKS"],
        repo: "https://github.com/CLEMS3/FHE-Matrix-Multiplication",
      },
    ],
  },
  experience: {
    title: "Expérience",
    items: [
      {
        org: "Sia Partners",
        place: "Paris",
        role: "Consultant stagiaire Cybersécurité & AI Trust",
        dates: "juin – nov. 2026",
        points: [
          "Rédaction d'un article sur les injections de prompt indirectes.",
          "R&D sur la correction de vulnérabilités assistée par IA et le déploiement automatisé de correctifs de sécurité.",
          "Missions client : audit de gestion de crise et analyses d'impact métier (BIA).",
        ],
      },
      {
        org: "Arkema",
        place: "Pierre-Bénite",
        role: "Stagiaire en cybersécurité industrielle",
        dates: "mai – août 2025",
        points: [
          "Travail sur des solutions d'accès à distance sécurisé aux réseaux industriels (OT).",
          "Rédaction de politiques de sécurité OT et analyses de risques sur l'infrastructure des usines.",
          "Création de workflows de demandes dans ServiceNow.",
        ],
      },
      {
        org: "Onepoint",
        place: "",
        role: "Développeur full-stack, application pilotée par l'IA",
        dates: "juin – août 2024",
        points: [
          "Création en équipe, de zéro, d'une application fonctionnelle de recherche de CV par l'IA, sur une architecture backend moderne et une base de données NoSQL.",
        ],
        tags: ["Java Spring Boot", "MongoDB", "Intégration IA", "React / Next.js", "Tailwind CSS", "Git", "Agile"],
      },
    ],
  },
  education: {
    title: "Formation",
    items: [
      {
        school: "Illinois Institute of Technology",
        place: "Chicago",
        degree: "Master of Advanced Studies en cybersécurité",
        detail: "GPA 4.0. Cours de sécurité et confidentialité des données, d'apprentissage automatique confidentiel et de technologies de l'internet.",
        dates: "2025 – 2026",
      },
      {
        school: "INSA Lyon",
        place: "Lyon",
        degree: "Diplôme d'ingénieur en informatique",
        detail: "Cursus généraliste : systèmes, réseaux et cybersécurité, IA et machine learning, génie logiciel, systèmes d'information, avec plusieurs projets techniques longs en équipe.",
        dates: "Diplôme prévu en février 2027",
      },
    ],
  },
  skills: {
    title: "Compétences",
    groups: [
      {
        name: "Sécurité de l'IA",
        items: "Red-teaming de LLM, automatisation de jailbreaks, injection de prompt, évaluation de la sûreté, systèmes multi-agents",
      },
      {
        name: "Confidentialité et cryptographie",
        items: "Chiffrement homomorphe (Paillier, CKKS), confidentialité différentielle, apprentissage fédéré, calcul multipartite sécurisé",
      },
      {
        name: "Ingénierie de la sécurité",
        items: "Analyse statique, correction de vulnérabilités, sécurité OT, tests d'intrusion, Zero Trust",
      },
      {
        name: "Développement",
        items: "Python, C/C++, Java, TypeScript, Docker, Linux, Spring Boot, React",
      },
    ],
  },
  beyond: {
    title: "En dehors du travail",
    items: [
      "Trésorier de l'AEDI, l'association des étudiants du département informatique de l'INSA Lyon (2024–2025) : gestion du budget, d'une équipe de 20 personnes et organisation de forums entreprises.",
      "Coordinateur d'événements au Club d'Œnologie de l'INSA Lyon (2024–2025) : co-organisation de dégustations mensuelles jusqu'à 70 participants et participation à un concours d'œnologie étudiant.",
      "Social chair de la section Phi Kappa Sigma de l'Illinois Tech (2026).",
    ],
    hobbiesLink: "Voyages et course à pied : voir mes loisirs",
    languagesTitle: "Langues",
    languages: "Français (langue maternelle), anglais (courant), espagnol (B2), chinois mandarin (intermédiaire)",
  },
  hobbies: {
    pageTitle: "Loisirs",
    intro: "En dehors de la cybersécurité, je voyage dès que je peux et je m'entraîne en sport d'endurance. Cette page rassemble les deux.",
    back: "Retour à la page principale",
    travel: {
      title: "Voyages",
      countriesCount: (n: number) => `${n} pays`,
      continentsCount: (n: number) => `${n} continents`,
      livedCount: (n: number) => `${n} où j'ai vécu`,
      mapLabel: (list: string) => `Carte du monde mettant en évidence les pays que j'ai visités : ${list}.`,
      viewLabel: "Vue de la carte",
      viewWorld: "Monde",
      viewEurope: "Europe",
      lived: "j'y ai vécu",
      legendVisited: "Visité",
      legendSmall: "Visité, trop petit pour être tracé",
      continents: {
        europe: "Europe",
        northAmerica: "Amérique du Nord",
        southAmerica: "Amérique du Sud",
        africa: "Afrique",
        asia: "Asie",
      },
    },
    running: {
      title: "Course à pied",
      intro: "La course à pied est le cœur de mon entraînement, avec le vélo, la natation et la musculation. Mes records personnels :",
      pace: "par km",
      distances: {
        "5k": "5 km",
        "10k": "10 km",
        "15k": "15 km",
        half: "Semi-marathon",
        "30k": "30 km",
        marathon: "Marathon",
      },
    },
  },
  contact: {
    title: "Échangeons",
    text: "Le plus simple pour me joindre est par e-mail. Vous pouvez aussi me trouver sur LinkedIn.",
    copy: "Copier l'adresse",
    copied: "Copiée",
  },
  footer: "Clément Chapard",
};

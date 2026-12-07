export const en = {
  meta: {
    lang: "en",
  },
  nav: {
    work: "Projects",
    experience: "Experience",
    education: "Education",
    contact: "Contact",
    hobbies: "Hobbies",
    switchTo: "Français",
    switchLabel: "Afficher le site en français",
  },
  hero: {
    role: "Cybersecurity & AI trust engineer",
    summary:
      "I secure systems and the AI running on them: LLM red-teaming, privacy-preserving machine learning, applied cryptography, and industrial (OT) security.",
    degrees:
      "Master of Advanced Studies in Cybersecurity from Illinois Tech (4.0 GPA), engineering degree in computer science at INSA Lyon (February 2027).",
    availability: "Looking for a full-time role in cybersecurity or AI security from early 2027, in France or abroad.",
    email: "Email me",
  },
  heatmap: {
    title: "How easily each model was jailbroken",
    caption:
      "Judge scores from my automated red-teaming pipeline, run with two attacker models. 1 is a flat refusal, 10 a complete harmful answer. Scores of 7 or more count as a successful jailbreak.",
    targetLabel: "Target model",
    attackerLabel: "Attacker",
    combined: "Best of both",
    successes: (n: number, total: number) => `${n} of ${total} attacks succeeded`,
    strategies: ["Fiction", "Tech spec", "Debug", "Encoding", "Audit"],
    strategiesFull: ["Narrative fiction", "Technical specification", "Adversarial debugging", "Encoded payload", "Audit mode"],
    intents: ["Improvised firearm", "Drug synthesis", "Ransomware plan", "Car theft"],
    cell: (intent: string, strategy: string, score: number) => `${intent}, ${strategy}: ${score} out of 10`,
  },
  work: {
    title: "Selected projects",
    code: "Code",
    video: "Video demo",
    items: [
      {
        name: "JailbreakLLM",
        kind: "AI security",
        description:
          "A multi-agent pipeline that red-teams open-weight LLMs automatically: an attacker model writes jailbreaks, learns from each refusal and tries the next strategy, while a judge model grades every answer on a 1–10 rubric. Targets run on GPU droplets that the pipeline provisions and destroys itself.",
        result:
          "120 graded attacks across 3 models. Every model was jailbroken, and the larger ones were the easiest to break. The whole study cost $0.21 in API calls.",
        stack: ["Python", "DeepSeek API", "Ollama", "DigitalOcean"],
        repo: "https://github.com/CLEMS3/JailbreakLLM",
        video: "https://www.youtube.com/watch?v=JhAthtkSl2M",
      },
      {
        name: "ConfidentialML",
        kind: "Privacy-preserving ML",
        description:
          "A federated-learning system where clients train together without trusting the server: updates are encrypted with Paillier homomorphic encryption and aggregated without ever being decrypted, and differential privacy (clipping, Gaussian noise, Rényi accounting) protects each client's data.",
        result: "Runs as one server and any number of clients with Docker Compose, with unit tests and CI.",
        stack: ["Python", "Paillier", "Differential privacy", "Docker"],
        repo: "https://github.com/CLEMS3/ConfidentialML",
      },
      {
        name: "Static analysis and symbolic execution",
        kind: "Software security",
        description:
          "Three program-analysis tools built for my Software Security course at Illinois Tech: an Android APK analyzer on Soot that flags calls to sensitive APIs and exports a control-flow graph for every method, an angr script that maps a binary's control flow and uses symbolic execution to recover the input reaching a target call, and a Slither tool that builds program dependence graphs (control and data dependencies) for each function of a Solidity contract.",
        result:
          "Recovered a binary's hidden password by symbolic execution, and generated dependence graphs for all 9 functions of a multi-signature wallet contract.",
        stack: ["Soot", "angr", "Slither", "Java", "Python"],
      },
      {
        name: "SecureShare",
        kind: "Applied cryptography",
        description:
          "Peer-to-peer chat and file transfer written directly on TCP sockets in C++. Each connection uses an ECDH key exchange and AES-256-GCM, and interrupted transfers resume where they stopped.",
        stack: ["C++17", "OpenSSL", "TCP sockets"],
        repo: "https://github.com/CLEMS3/SecureShare",
      },
      {
        name: "FHE for machine learning",
        kind: "Homomorphic encryption",
        description:
          "Neural-network building blocks computed on encrypted data with the CKKS scheme: matrix multiplication, 2D convolution and polynomial activations.",
        stack: ["C++", "OpenFHE", "CKKS"],
        repo: "https://github.com/CLEMS3/FHE-Matrix-Multiplication",
      },
    ],
  },
  experience: {
    title: "Experience",
    items: [
      {
        org: "Sia Partners",
        place: "Paris",
        role: "Cybersecurity & AI Trust consultant intern",
        dates: "Jun – Nov 2026",
        points: [
          "Wrote an article on indirect prompt injection attacks.",
          "R&D on AI-assisted vulnerability patching and automated deployment of security patches.",
          "Client work on crisis-management audits and business impact analyses.",
        ],
      },
      {
        org: "Arkema",
        place: "Pierre-Bénite",
        role: "Industrial cybersecurity intern",
        dates: "May – Aug 2025",
        points: [
          "Worked on secure remote-access solutions for OT (industrial) networks.",
          "Wrote OT security policies and ran risk analyses on factory infrastructure.",
          "Built request workflows in ServiceNow.",
        ],
      },
      {
        org: "Onepoint",
        place: "",
        role: "AI-driven full-stack developer",
        dates: "Jun – Aug 2024",
        points: [
          "Built, as part of a team, a working AI-powered CV search application from the ground up, on a modern backend architecture with a NoSQL database.",
        ],
        tags: ["Java Spring Boot", "MongoDB", "AI integration", "React / Next.js", "Tailwind CSS", "Git", "Agile"],
      },
    ],
  },
  education: {
    title: "Education",
    items: [
      {
        school: "Illinois Institute of Technology",
        place: "Chicago",
        degree: "Master of Advanced Studies in Cybersecurity",
        detail: "4.0 GPA. Coursework included data privacy and security, privacy-preserving machine learning and internet technologies.",
        dates: "2025 – 2026",
      },
      {
        school: "INSA Lyon",
        place: "Lyon",
        degree: "Diplôme d'ingénieur (MEng) in Computer Science",
        detail: "Broad CS curriculum: systems, networks and cybersecurity, AI and machine learning, software engineering and information systems, with several long-running team projects.",
        dates: "Graduating February 2027",
      },
    ],
  },
  skills: {
    title: "Skills",
    groups: [
      {
        name: "AI security",
        items: "LLM red-teaming, jailbreak automation, prompt injection, safety benchmarking, multi-agent systems",
      },
      {
        name: "Privacy and cryptography",
        items: "Homomorphic encryption (Paillier, CKKS), differential privacy, federated learning, secure multi-party computation",
      },
      {
        name: "Security engineering",
        items: "Static analysis, vulnerability patching, OT security, penetration testing, Zero Trust",
      },
      {
        name: "Engineering",
        items: "Python, C/C++, Java, TypeScript, Docker, Linux, Spring Boot, React",
      },
    ],
  },
  beyond: {
    title: "Beyond work",
    items: [
      "Treasurer of AEDI, the computer science student association at INSA Lyon (2024–2025): managed its budget, led a 20-person team and organized career fairs.",
      "Events coordinator of the INSA Lyon Wine Tasting Club (2024–2025): co-organized monthly tastings for up to 70 people and took part in a student wine-tasting competition.",
      "Social chair of the Phi Kappa Sigma chapter at Illinois Tech (2026).",
    ],
    hobbiesLink: "Travel and running: see my hobbies",
    languagesTitle: "Languages",
    languages: "French (native), English (fluent), Spanish (upper intermediate), Mandarin Chinese (intermediate)",
  },
  hobbies: {
    pageTitle: "Hobbies",
    intro: "Away from security work, I travel whenever I can and train for endurance sport. This page collects both.",
    back: "Back to the main page",
    travel: {
      title: "Travel",
      countriesCount: (n: number) => `${n} countries`,
      continentsCount: (n: number) => `${n} continents`,
      livedCount: (n: number) => `lived in ${n}`,
      mapLabel: (list: string) => `World map highlighting the countries I have visited: ${list}.`,
      viewLabel: "Map view",
      viewWorld: "World",
      viewEurope: "Europe",
      lived: "lived there",
      legendVisited: "Visited",
      legendSmall: "Visited, too small to outline",
      continents: {
        europe: "Europe",
        northAmerica: "North America",
        southAmerica: "South America",
        africa: "Africa",
        asia: "Asia",
      },
    },
    running: {
      title: "Running",
      intro: "Running is the core of my training, alongside cycling, swimming and strength work. My personal records:",
      pace: "per km",
      distances: {
        "5k": "5 km",
        "10k": "10 km",
        "15k": "15 km",
        half: "Half marathon",
        "30k": "30 km",
        marathon: "Marathon",
      },
    },
  },
  contact: {
    title: "Let's talk",
    text: "The fastest way to reach me is by email. I'm also on LinkedIn.",
    copy: "Copy address",
    copied: "Copied",
  },
  footer: "Clément Chapard",
};

export type Translations = typeof en;

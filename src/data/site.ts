// Données centrales du site : profil, chiffres clés, parcours, compétences.
// Les modifier ici met à jour toutes les pages.

export const site = {
  name: "Théo Grosjean",
  url: "https://theogrsjn.fr",
  title: "Théo Grosjean, élève ingénieur en systèmes embarqués",
  description:
    "Portfolio de Théo Grosjean, étudiant ingénieur en systèmes embarqués à l'ECE Paris : électronique, code embarqué, vision par ordinateur, applications web et infrastructure auto-hébergée.",
  email: "contact@theogrsjn.fr",
  linkedin: "https://www.linkedin.com/in/theogrsjn/",
  // CV principal (systèmes embarqués) et variante logiciel / IA, déposés dans public/cv sur le serveur
  cv: "/cv/TheoGROSJEAN-CV-Embarque.pdf",
  cvAlt: "/cv/TheoGROSJEAN-CV-Logiciel-IA.pdf",
  location: "Paris et périphérie",
  permis: "Permis A2",
  availability: {
    short: "Stage dès avril 2027",
    title: "Disponible en stage",
    detail: "4 à 5 mois, avec un début entre le 19 avril et le 17 mai 2027, à Paris et en périphérie",
    sectors: "Défense, aéronautique, spatial, robotique, objets connectés ou télécoms.",
  },
};

export const nav = [
  { href: "/projets/", label: "Projets" },
  { href: "/parcours/", label: "Parcours" },
  { href: "/homelab/", label: "Homelab" },
  { href: "/photos/", label: "Photos" },
  { href: "/a-propos/", label: "À propos" },
  { href: "/contact/", label: "Contact" },
];

// Chiffres clés repris du CV (accueil)
export const stats = [
  { value: "6e", label: "place mondiale au Hydrogen Grand Prix 2026, 520 tours en 4 h d'endurance" },
  { value: "800+", label: "inscrits sur CoreXtension, plus de 50 utilisateurs actifs chaque jour" },
  { value: "3.63", label: "de GPA en échange à Hanyang University, Corée du Sud" },
  { value: "855", label: "au TOEIC, anglais niveau B2 (IELTS 6.0)" },
];

export const domains = [
  { title: "Électronique", text: "Schémas et routage de PCB sous KiCad, prototypage et fabrication au FabLab." },
  { title: "Embarqué", text: "C/C++ sur ESP32, PIC18F, ATmega et ATtiny, bus UART/SPI/I2C/USB, FPGA en VHDL." },
  { title: "Vision & IA", text: "Détection et suivi d'objets avec YOLO, ré-identification, PyTorch : des données annotées au logiciel temps réel." },
  { title: "Logiciel", text: "Applications web full-stack, extensions navigateur, service d'identité OAuth2/OIDC." },
  { title: "Infrastructure", text: "Linux, Docker, Proxmox et Ansible : j'héberge et supervise mes propres services." },
];

export type Entry = {
  period: string;
  title: string;
  org: string;
  place?: string;
  points: string[];
};

export const experience: Entry[] = [
  {
    period: "Mars 2026 – aujourd'hui",
    title: "Co-fondateur et responsable mécanique / CAO",
    org: "H2 Racing ECE Paris",
    place: "Paris",
    points: [
      "Véhicule à l'échelle 1/10 sur pile à combustible hydrogène pour la finale mondiale du Hydrogen Grand Prix 2026 (Suisse) : 6e place mondiale, 520 tours en 4 h d'endurance.",
      "Conception CAO, prototypage rapide et intégration du véhicule.",
      "Coordination technique de l'équipe, recherche de sponsors et de partenariats.",
    ],
  },
  {
    period: "Sept. 2025 – aujourd'hui",
    title: "Fondateur",
    org: "CoreXtension",
    points: [
      "Éditeur de 4 logiciels (NoteXtension, LaTeXtension, WeSignXtension, PlayXtension) réunis par un compte unique : 800+ utilisateurs inscrits, 50+ actifs par jour.",
      "Développement complet : back-end, front-end et extensions navigateur (Chrome, Firefox, Edge).",
      "Service d'identité maison (OAuth2 / OpenID Connect), déploiement conteneurisé et auto-hébergé, conformité RGPD, SEO.",
    ],
  },
  {
    period: "Janv. 2026 – fév. 2026",
    title: "Stagiaire annotation d'images",
    org: "Thales LAS",
    place: "Élancourt",
    points: [
      "Service de Traitement d'Images, département Techniques Optroniques.",
      "Annotation et classification d'images aériennes du pod TALIOS pour l'entraînement d'algorithmes d'IA.",
      "Relecture et validation des annotations de l'équipe, vérification et correction d'une base de données d'images.",
    ],
  },
  {
    period: "Sept. 2024 – aujourd'hui",
    title: "Ambassadeur FabLab",
    org: "ECE Paris",
    place: "Paris",
    points: [
      "Équipe d'une dizaine d'étudiants qui gère le FabLab de l'école.",
      "Formations hebdomadaires entre étudiants : impression 3D (FDM/SLA), découpe laser CO2 Trotec, fabrication de PCB.",
      "Permanences et accueil lors des journées portes ouvertes.",
    ],
  },
  {
    period: "Sept. 2024 – juil. 2026",
    title: "Assistant de TP",
    org: "ECE Paris",
    place: "Paris",
    points: [
      "Assistance aux enseignants pendant les travaux pratiques des étudiants d'ING1 et ING2 : réponses aux questions techniques, aide à la prise en main des outils et des sujets.",
    ],
  },
  {
    period: "Janv. 2025 – fév. 2025",
    title: "Stagiaire DevOps HPC",
    org: "Institut Pasteur",
    place: "Paris",
    points: [
      "Stage dans une équipe d'infrastructure de calcul haute performance.",
      "Déploiement de Posit Workbench (ex-RStudio) sur serveur Linux RHEL 8, configuration automatisée avec des playbooks Ansible.",
      "Intégration avec VMware et le stockage réseau NFS.",
    ],
  },
  {
    period: "Avr. 2023 – mars 2025",
    title: "Services à la demande (freelance)",
    org: "Yoojo",
    place: "Paris et périphérie",
    points: [
      "Bricolage, jardinage, montage de meubles et cours particuliers de mathématiques (collège) pour plus de 30 clients.",
    ],
  },
];

export const education: Entry[] = [
  {
    period: "Sept. 2023 – juin 2028",
    title: "Diplôme d'ingénieur (CTI), majeure systèmes embarqués",
    org: "ECE Paris",
    place: "Paris",
    points: [
      "2 ans de classe préparatoire intégrée puis 3 ans de spécialisation. Actuellement en ING4 SE (M1).",
      "Projets : vidéosurveillance intelligente Sentinel Vision, rover ECEPILOT, caisse PIC-MARKET, Fruit Ninja sur FPGA, robot DrawBot PID, clone LinkedIn, simulation de réseaux trophiques, jeu ECECooked, mini-console ATtiny.",
    ],
  },
  {
    period: "Sept. 2025 – déc. 2025",
    title: "Échange universitaire, GPA 3.63",
    org: "Hanyang University",
    place: "Ansan, Corée du Sud",
    points: [
      "Machine learning, vision par ordinateur, programmation système (Linux, C, C++), gestion de projet.",
      "Projet : détection d'anomalies thermiques sur images infrarouges, modèle maison comparé à Ultralytics YOLO (PyTorch).",
    ],
  },
];

export const skills = [
  { group: "Électronique & fabrication", items: ["KiCad", "Routage PCB/PCBA", "OnShape", "SolidWorks", "Bambu Studio", "Cura", "Découpe laser Trotec"] },
  { group: "Systèmes embarqués", items: ["C/C++", "ESP32", "PIC18F (C/XC8)", "ATmega328P", "ATtiny85", "Raspberry Pi", "UART/SPI/I2C/USB HID", "FPGA (VHDL, Quartus)"] },
  { group: "Vision & IA", items: ["Python", "PyTorch", "Ultralytics YOLO", "BoT-SORT", "PySide6 (Qt)", "Google Colab"] },
  { group: "Programmation & web", items: ["Python", "JavaScript", "Node.js", "React", "PHP", "SQL", "HTML/CSS"] },
  { group: "Systèmes & infra", items: ["Linux (RHEL, Ubuntu)", "Docker", "Proxmox", "Ansible", "VMware", "Cloudflare", "Tailscale", "WireGuard", "Grafana"] },
  { group: "Bases de données", items: ["PostgreSQL", "MySQL"] },
];

export const languages = [
  { name: "Français", level: "Langue maternelle (C2)" },
  { name: "Anglais", level: "B2, TOEIC 855 et IELTS 6.0" },
];

export const atouts = [
  { title: "Esprit d'initiative", text: "RAIM, CoreXtension, l'écurie H2 Racing : des projets que j'ai lancés moi-même." },
  { title: "Curiosité technique et auto-formation", text: "Linux, le full-stack ou la conception de PCB, appris en construisant." },
  { title: "Pédagogie", text: "Formations entre pairs au FabLab et assistanat de TP pour les ING1 et ING2." },
];

export const interests = [
  { title: "Photographie", text: "Paysages, portraits et retouche." },
  { title: "Bourse et immobilier", text: "Investissements sur le moyen et le long terme." },
];

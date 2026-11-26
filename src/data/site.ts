export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  metric?: string;
  links: ProjectLink[];
};

export type Role = {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  points: string[];
};

export type Education = {
  school: string;
  programme: string;
  period: string;
  location: string;
  points: string;
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export type OtherProject = {
  name: string;
  description: string;
  stack: string;
  href: string;
};

export const site = {
  name: "Tomáš Soušek",
  role: "IT student & software developer",
  email: "tomas.sousek1@gmail.com",
  github: "https://github.com/TomixUG",
  location: "Nový Jičín, Czech Republic",
  description:
    "IT student at FIT VUT Brno. I build mobile apps, web frontends, and the Linux and network infrastructure behind them.",
  cv: "/cv.pdf",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const heroFacts = [
  { label: "Based in", value: "Czechia" },
  { label: "Studying at", value: "FIT VUT Brno" },
  { label: "English", value: "C1" },
  { label: "Google Play", value: "30k+ downloads" },
];

export const projects: Project[] = [
  {
    index: "01",
    title: "Driving School Tests",
    subtitle: "Autoškola testy 2026",
    description:
      "A Flutter app that prepares learners for the Czech driving-theory exam. It bundles the official Ministry of Transport question set with unlimited practice tests, progress tracking, and full offline support.",
    highlights: [
      "30,000+ downloads on Google Play",
      "Works offline with a local SQLite question bank",
      "English and Ukrainian translations, plus dark mode",
    ],
    stack: ["Flutter", "Dart", "SQLite"],
    image: "/projects/drivingschool.webp",
    imageAlt: "Driving School Tests app icon on a purple background",
    metric: "30k+ downloads",
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.tomixug.drivingschool",
      },
    ],
  },
  {
    index: "02",
    title: "Staval",
    subtitle: "Website for a construction company",
    description:
      "A responsive marketing site for a Czech construction company covering electrical installations, building work and water systems — from the service overview through to a project gallery and contact details.",
    highlights: [
      "Live production site for a real client",
      "Mobile-first layout with a project gallery",
      "Responsive across phones, tablets and desktop",
    ],
    stack: ["SvelteKit", "TypeScript", "Tailwind CSS"],
    image: "/projects/staval.webp",
    imageAlt: "Homepage of staval.cz showing a construction company website",
    links: [{ label: "staval.cz", href: "https://staval.cz/" }],
  },
  {
    index: "03",
    title: "Food For Thought",
    subtitle: "School project about eating healthy",
    description:
      "A content site about nutrition and sustainable food, built as a school project. It became a small publication with recipes, interviews and articles, published with a custom Hugo theme.",
    highlights: [
      "Dozens of articles, recipes and photo galleries",
      "Custom Hugo theme with search and light/dark mode",
      "Deployed to Netlify with continuous delivery",
    ],
    stack: ["Hugo", "HTML", "CSS", "Netlify"],
    image: "/projects/foodforthought.webp",
    imageAlt: "Homepage of Food For Thought with a vegetable face illustration",
    links: [
      { label: "Live site", href: "https://ffthought.netlify.app/" },
      { label: "GitHub", href: "https://github.com/TomixUG/foodforthought" },
    ],
  },
];

export const otherProjects: OtherProject[] = [
  {
    name: "School Tool",
    description: "A small web tool for more productive learning.",
    stack: "JavaScript",
    href: "https://github.com/TomixUG/school-tool",
  },
  {
    name: "Volby 2023",
    description: "Interactive visualiser for Czech election results.",
    stack: "Svelte",
    href: "https://github.com/TomixUG/volby",
  },
  {
    name: "NXP Cup",
    description: "Autonomous model car firmware for the NXP Cup competition.",
    stack: "C++",
    href: "https://github.com/TomixUG/nxp-cup",
  },
  {
    name: "Dotfiles",
    description: "My Arch Linux setup, window manager and shell configuration.",
    stack: "Shell",
    href: "https://github.com/TomixUG/dotfiles",
  },
];

export const about = [
  "I'm an IT student at FIT VUT in Brno, Czechia. I got into computing through a technical high school in Frenštát pod Radhoštěm, and I've been building things ever since — mobile apps, web frontends, and a fair amount of Linux and network plumbing along the way.",
  "Alongside my studies I create cybersecurity teaching materials for high schools at Moravskoslezská Technologická Akademie: designing TryHackMe labs and maintaining the Linux, Windows and Active Directory environments behind them.",
  "I like work that ships — real users, real clients, real constraints. Away from the keyboard I run Arch Linux, tinker with self-hosting and dotfiles, and am working my way through the CCNA track.",
];

export const aboutFacts = [
  { label: "Location", value: "Nový Jičín, Czechia" },
  { label: "Education", value: "FIT VUT Brno, 2024–present" },
  { label: "Languages", value: "Czech (native), English (C1)" },
  { label: "Certifications", value: "CCNA ITN, CCNA SRWE" },
];

export const experience: Role[] = [
  {
    company: "Moravskoslezská Technologická Akademie",
    role: "Cybersecurity content creator",
    period: "Jun 2024 — present",
    location: "Bruntál, Czechia",
    current: true,
    points: [
      "Create cybersecurity teaching materials and practical exercises for secondary schools.",
      "Design hands-on labs in TryHackMe using Linux and Windows virtual machines.",
      "Configure and maintain the network, virtualisation and Active Directory lab environments.",
    ],
  },
  {
    company: "Varroc Lighting Systems",
    role: "Software development intern",
    period: "Jul 2022 — Aug 2022",
    location: "Nový Jičín, Czechia",
    points: [
      "Designed and built a device for measuring light intensity, colour and temperature.",
      "Controlled it wirelessly over Bluetooth from a mobile app (ESP32, Flutter).",
      "Developed the companion Flutter app for demonstrating multiple sets of car lamps.",
    ],
  },
  {
    company: "Dronetools",
    role: "Erasmus+ mobility",
    period: "Feb 2023",
    location: "Sevilla, Spain",
    points: [
      "Took part in a two-week international Erasmus+ programme.",
      "Assembled and tested drone hardware and programmed the flight controller.",
    ],
  },
  {
    company: "NXP Semiconductors",
    role: "Technical internship",
    period: "May 2022",
    location: "Rožnov pod Radhoštěm, Czechia",
    points: [
      "Gained hands-on experience programming the NXP FRDM-K64F development board in C.",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "C", "Bash", "HTML & CSS"],
  },
  {
    label: "Frameworks & tools",
    items: ["Flutter", "SvelteKit", "Node.js", "Tailwind CSS", "Docker", "Hugo"],
  },
  {
    label: "Systems & networking",
    items: [
      "Linux server administration",
      "Windows Server",
      "Cisco IOS",
      "TCP/IP",
      "Active Directory",
    ],
  },
  {
    label: "Tooling",
    items: ["Git", "GitHub", "LaTeX", "Vim", "TryHackMe"],
  },
];

export const education: Education[] = [
  {
    school: "Brno University of Technology",
    programme: "BSc Information Technology — FIT VUT",
    period: "Sep 2024 — present",
    location: "Brno, Czechia",
    points:
      "Coursework: data structures, algorithms, databases, computer networks, operating systems, embedded systems.",
  },
  {
    school: "Secondary School of Electrical Engineering and IT",
    programme: "Information Technology",
    period: "Sep 2020 — Jun 2024",
    location: "Frenštát pod Radhoštěm, Czechia",
    points:
      "Coursework: programming, microcontrollers, databases, operating systems, telecommunications, Cisco networking.",
  },
];

export const certifications = [
  {
    name: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    year: "2022",
  },
  {
    name: "CCNA: Switching, Routing and Wireless Essentials",
    issuer: "Cisco Networking Academy",
    year: "2023",
  },
];

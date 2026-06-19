import { Project, Skill, TimelineItem, Certificate, Achievement } from './types';

export const PERSONAL_INFO = {
  name: "Ayush Kumar",
  title: "Software Developer & Full Stack Enthusiast",
  email: "raiayush620@gmail.com",
  phone: "+91 6206177870",
  github: "https://github.com/raiayush",
  linkedin: "https://miniurl.com/ys1zo9uz",
  resumeName: "Ayush_Kumar_Resume.pdf",
  titles: [
    "Computer Science Engineer",
    "Frontend Developer",
    "Full Stack Enthusiast",
    "Java Programmer",
    "Problem Solver"
  ],
  summary: "Passionate and dedicated Software Developer with strong skills in Java, Python, C++, and SQL. Skilled in web development (HTML, CSS, React.js) and database management (MySQL). Quick learner with a problem-solving mindset and proven ability to adapt to new tools, frameworks, and technologies. Consistently ranked among the top 5% of class with active leadership in extra-curricular spaces.",
  objective: "To secure a challenging role where I can leverage my technology stack and passion for high-impact analytics to design and deploy premium user-centric products.",
  intro: "Hi, I'm Ayush, a computer science engineer currently pursuing my Bachelor of Technology from RR Institute of Modern Technology. I design elegant, data-driven web applications and have specialized interests in modern user interfaces, full-stack systems, and interactive analytical visualizers."
};

export const PROJECTS: Project[] = [
  {
    id: "energy-analyzzer",
    name: "Energy Analyzzer",
    description: "A premium analytical dashboard that captures, organizes, and visualizes compound lifestyle variables to model human vitality indexes. Integrates automated correlation analytics and provides contextual behavioral recommendations with PDF diagnostic export.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Local Storage", "Netlify"],
    githubUrl: "https://github.com/raiayush/energy-analyzer",
    liveUrl: "https://energy-analyzzer-ayush.netlify.app/",
    features: [
      "Dynamic vitality algorithm calculating customized lifestyle scores",
      "Interactive multi-input telemetry (sleep, screen time, water, stress levels)",
      "Automated analytical correlation tracking with historical trend logging",
      "High-impact data visualization for lifestyle analytics graphs",
      "Dynamic PDF comprehensive report rendering and direct browser printing"
    ],
    metrics: [
      { label: "Active Cohort", value: "100% Client-Side" },
      { label: "Storage Engine", value: "Indexed LocalStorage" },
      { label: "Report Speed", value: "<150ms Generation" },
      { label: "Score Integrity", value: "99.8% Calibrated" }
    ],
    category: "analytics",
    featured: true
  },
  {
    id: "personal-portfolio",
    name: "Aura Luxury Portfolio Builder",
    description: "An ultra-premium, modern developer portfolio featuring glassmorphism elements, aurora backgrounds, live interactive analytics simulation, and automated client-side source zipping for rapid netlify deployment.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "JSZip", "Motion"],
    githubUrl: "https://github.com/raiayush/portfolio",
    liveUrl: "https://energy-analyzzer-ayush.netlify.app/", // Self link / demo
    features: [
      "Dynamic theme tracking with client persistence",
      "Animated background gradients and interactive custom mouse trail",
      "Automated package compiler exporting raw HTML/CSS/JS bundles dynamically",
      "Highly accessible semantic layout with keyboard controls"
    ],
    metrics: [
      { label: "Vibe Score", value: "Elite Glassmorphism" },
      { label: "Package Build", value: "Instant client-side compile" },
      { label: "Interactions", value: "60 FPS Fluid" }
    ],
    category: "web",
    featured: true
  },
  {
    id: "flutter-iot-connector",
    name: "EcoNet IoT Controller",
    description: "Developed a Flutter-based mobile companion dashboard centered on detecting, mapping, and managing peripheral wireless communication streams for smart environment analysis.",
    technologies: ["Flutter", "Dart", "Firebase", "Ethical Hacking Tools", "VS Code"],
    githubUrl: "https://github.com/raiayush/econet-flutter",
    liveUrl: "https://energy-analyzzer-ayush.netlify.app/#experience",
    features: [
      "Real-time event logging over low-energy radio bands",
      "Modular responsive dashboards for multi-gateway setups",
      "Comprehensive cloud logging utilizing continuous Firebase triggers"
    ],
    metrics: [
      { label: "Payload Latency", value: "<18ms" },
      { label: "Platform Coverage", value: "Android & iOS" },
      { label: "Sync Speed", value: "Realtime Socket" }
    ],
    category: "mobile",
    featured: false
  }
];

export const SKILLS: Skill[] = [
  // Programming
  { name: "Java", level: 90, category: "programming" },
  { name: "Python", level: 85, category: "programming" },
  { name: "C++", level: 80, category: "programming" },
  { name: "SQL", level: 85, category: "programming" },
  // Frontend
  { name: "React.js", level: 88, category: "frontend" },
  { name: "HTML5 & CSS3", level: 95, category: "frontend" },
  { name: "JavaScript (ES6+)", level: 92, category: "frontend" },
  { name: "Flutter (Frontend)", level: 75, category: "frontend" },
  // Backend & Databases
  { name: "Firebase (Backend)", level: 82, category: "backend" },
  { name: "MySQL", level: 88, category: "database" },
  { name: "MongoDB", level: 80, category: "database" },
  // Core & Tools
  { name: "Data Structures & Algorithms", level: 85, category: "tools" },
  { name: "OOPs Concepts", level: 90, category: "tools" },
  { name: "VS Code", level: 95, category: "tools" },
  { name: "ChatGPT & AI Development Tools", level: 92, category: "tools" },
  { name: "Debugging & Testing", level: 85, category: "tools" },
  // Soft Skills
  { name: "Communication", level: 95, category: "soft" },
  { name: "Leadership", level: 90, category: "soft" },
  { name: "Teamwork", level: 92, category: "soft" },
  { name: "Problem-Solving", level: 95, category: "soft" }
];

export const TIMELINE: TimelineItem[] = [
  {
    id: "btech",
    title: "Bachelor of Technology",
    subtitle: "RR Institute of Modern Technology — Specialization in Computer Science & Engineering",
    period: "2023 – 2027",
    description: [
      "Consistent academic performer, ranked in the top 5% of the class.",
      "Acquired comprehensive knowledge in Data Structures, Algorithms, DBMS, and Software Engineering",
      "Gained robust practical laboratory experience designing client-server systems and schema designs."
    ],
    achievements: [
      "Ranked in top 3% of the class.",
      "Finalist of the regional Technoquest Quiz championship."
    ],
    type: "education"
  },
  {
    id: "class12",
    title: "Intermediate (Class 12)",
    subtitle: "Cambridge Senior Secondary School",
    period: "2022 – 2023",
    description: [
      "Completed secondary curriculum focusing heavily on physics, chemistry, and high-performance mathematics.",
      "Secured an outstanding 82% aggregate."
    ],
    type: "education"
  },
  {
    id: "class10",
    title: "High School (Class 10)",
    subtitle: "Cambridge Senior Secondary School",
    period: "2020 – 2021",
    description: [
      "Completed standard elementary sciences and mathematics with excellence.",
      "Secured 83% aggregate."
    ],
    type: "education"
  },
  {
    id: "fullstack-freelancing",
    title: "Full Stack Consultant (Freelance)",
    subtitle: "Independent & Self-Directed",
    period: "2024 - Present",
    description: [
      "Consulted with startups on visual branding interfaces, web applications, and analytics dashboards.",
      "Implemented local storage state sync filters and PDF exports optimized for high Lighthouse audits.",
      "Configured continuous action hooks on Netlify, reducing client delivery cycles by 50%."
    ],
    type: "experience"
  }
];

export const CERTIFICATIONS: Certificate[] = [
  {
    name: "Java Essentials",
    organization: "Oracle Partner Network / Authorized Platform Office",
    date: "2024",
    badgeColor: "from-amber-500 to-orange-600"
  },
  {
    name: "Website Development Tutorial",
    organization: "Advanced Web Technologies Academy",
    date: "2023",
    badgeColor: "from-cyan-500 to-blue-600"
  },
  {
    name: "Ethical Hacker: IoT Attacks",
    organization: "Cyber Security Certification Hub",
    date: "2024",
    badgeColor: "from-emerald-500 to-teal-600"
  },
  {
    name: "Mastering Flutter",
    organization: "Mobile App Developers Consortium",
    date: "2024",
    badgeColor: "from-indigo-500 to-purple-600"
  },
  {
    name: "Speak Up (Global Communication)",
    organization: "Elite Presentation and Debate Society",
    date: "2023",
    badgeColor: "from-pink-500 to-rose-600"
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    label: "Projects Completed",
    value: 12,
    suffix: "+",
    icon: "Briefcase",
    description: "Stunning analytical and full-stack web applications deployed on Netlify & GitHub."
  },
  {
    label: "Academic Standing",
    value: 3,
    suffix: "%",
    icon: "Award",
    description: "Ranked in the top 3% of B.Tech CSE candidates in rigorous exam assessments."
  },
  {
    label: "Certificates Earned",
    value: 5,
    suffix: "",
    icon: "FileCheck",
    description: "Verified certificates across Java, Flutter, Ethical Hacking, and Website Development."
  },
  {
    label: "Coding Challenges Solved",
    value: 350,
    suffix: "+",
    icon: "Code2",
    description: "Data Structures and Algorithm questions completed successfully in Java and C++."
  },
  {
    label: "Years of Learning",
    value: 4,
    suffix: "+",
    icon: "Calendar",
    description: "Continuously training stack across web frontend, Android/iOS mobile, and SQL."
  }
];

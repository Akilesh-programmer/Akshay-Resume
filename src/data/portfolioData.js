export const personalInfo = {
  name: "Akshaya Guhan S",
  title: "Full-Stack Developer & Software Engineer",
  tagline: "Building scalable web & mobile solutions, IoT systems, and innovative agri-fintech platforms.",
  about: "I am a passionate Computer Science Engineering undergraduate at Sri Eshwar College of Engineering. With expertise spanning MERN Stack, Flutter, Spring Boot, and Python, I craft robust web applications, mobile platforms, and hardware-integrated software solutions. Recognized as the Winner of AARAMBH 3.0 Web Designing Hackathon and an active competitive programmer with 1000+ problems solved.",
  email: "akshayaguhan.s2024cse@sece.ac.in",
  phone: "+91 9597339997",
  location: "Tamil Nadu, India",
  college: "Sri Eshwar College of Engineering",
  degree: "B.E. Computer Science and Engineering",
  cgpa: "7.64 (IVth Semester)",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    portfolio: "https://akshaya-portfolio.vercel.app",
    email: "mailto:akshayaguhan.s2024cse@sece.ac.in",
    phone: "tel:+919597339997"
  }
};

export const education = [
  {
    institution: "Sri Eshwar College of Engineering",
    degree: "B.E. Computer Science and Engineering",
    duration: "2024 - 2028",
    score: "CGPA: 7.64 (IVth Sem)",
    type: "College Education",
    highlights: ["MERN Stack Specialization", "Hackathon Winner", "Active Competitive Programmer"]
  },
  {
    institution: "Ponnu Matriculation Higher Secondary School",
    degree: "Higher Secondary Certificate (HSC)",
    duration: "2022 - 2024",
    score: "84%",
    type: "Schooling",
    highlights: ["Mathematics & Computer Science focus", "Academic Distinction"]
  },
  {
    institution: "Ponnu Matriculation Higher Secondary School",
    degree: "Secondary School Leaving Certificate (SSLC)",
    duration: "2021 - 2022",
    score: "78%",
    type: "Schooling",
    highlights: ["Foundational STEM Excellence"]
  }
];

export const internships = [
  {
    role: "Winter Intern – MERN Stack",
    company: "AlgoTutor",
    duration: "2025 (16 Days Intensive)",
    type: "Internship",
    description: "Completed an intensive hands-on internship focused on architecting full-stack web applications using MongoDB, Express.js, React.js, and Node.js.",
    keyTakeaways: [
      "Designed RESTful APIs & modular backend architecture using Node.js & Express",
      "Built dynamic, responsive user interfaces with ReactJS and state management",
      "Implemented MongoDB database modeling, schema validation, and CRUD operations",
      "Mastered full-stack authentication workflows and modern frontend optimization"
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs"]
  }
];

export const projects = [
  {
    id: "crop-plus",
    title: "CROP+ Agri-Tech & Carbon-Fintech Platform",
    date: "July 2026",
    category: "AgriTech / FinTech",
    techStack: ["Flutter", "Firebase", "Sentinel-2 Satellite Data", "PETG 3D Printing", "Computer Vision"],
    summary: "A revolutionary digital platform enabling farmers to access real-time soil analytics, optimize fertilizer usage via computer vision, and monetize carbon credits with automated UPI payouts.",
    detailedDescription: "CROP+ connects agricultural intelligence with financial sustainability. Farmers receive satellite-driven soil moisture & nutrient insights via Sentinel-2 integration, while on-field computer vision models recommend precise fertilizer dosage. The integrated carbon-fintech ledger automatically tracks carbon sequestration and triggers instant UPI payout transfers upon consensus verification.",
    keyFeatures: [
      "Real-time satellite data ingestion using Sentinel-2 integration",
      "Computer vision model for crop disease detection & fertilizer optimization",
      "Automated UPI payout system for carbon credit monetization",
      "Carbon registry ledger monitored by administrative verification dashboards",
      "Custom enclosure engineered with PETG 3D Printing for field hardware"
    ],
    github: {
      frontend: "https://github.com",
      backend: "https://github.com"
    },
    featured: true
  },
  {
    id: "zen-wear",
    title: "Zen Wear - E-Commerce Platform",
    date: "May 2026",
    category: "Full Stack Web",
    techStack: ["ReactJS", "Django", "MongoDB", "Tailwind CSS", "REST APIs"],
    summary: "A modern digital storefront where shoppers discover and purchase premium apparel with customizable size filters, transparent checkout pricing, and dynamic admin order logistics.",
    detailedDescription: "Zen Wear is a scalable e-commerce solution with a responsive shopper storefront and an intuitive administrative portal. Customers enjoy seamless product browsing, multi-attribute filtering, and real-time cart calculation. Administrators gain full control over catalog inventory, real-time sales analytics dashboards, and courier delivery assignment.",
    keyFeatures: [
      "Customizable apparel size/color filters with instant state reactivity",
      "Transparent checkout pricing matrix with discount code engine",
      "Admin sales analytics dashboard with visual chart monitoring",
      "Logistics management hub for assigning local couriers and fulfillment hubs",
      "RESTful API integration between ReactJS frontend and Django backend"
    ],
    github: {
      frontend: "https://github.com",
      backend: "https://github.com"
    },
    featured: true
  },
  {
    id: "sign-translator",
    title: "Smart Sign Language Translator",
    date: "Sep 2025",
    category: "IoT & Mobile App",
    techStack: ["Arduino", "C++", "Flutter", "Dart", "IoT Sensors", "Text-to-Speech Engine"],
    summary: "A wireless smart glove translating sign language gestures into real-time text and speech output with customizable voices and high-accuracy gesture tracking.",
    detailedDescription: "Designed to bridge communication gaps for the hearing and speech-impaired, this project utilizes flex sensors and IMU sensors connected to an Arduino micro-controller mounted on a comfortable glove. Sensor data is processed in real time and transmitted via Bluetooth to a mobile Flutter app, which converts hand gestures into natural audio speech.",
    keyFeatures: [
      "Wireless smart glove hardware with high-precision flex and motion sensors",
      "Real-time gesture-to-text and customizable speech synthesis output",
      "Mobile Flutter application with instant sensor status dashboard",
      "Admin gesture library management for calibrating custom sign mappings",
      "OTA device firmware sync & performance monitoring"
    ],
    github: {
      frontend: "https://github.com",
      backend: "https://github.com"
    },
    featured: true
  }
];

export const achievements = [
  {
    title: "Winner – AARAMBH 3.0 Web Designing Hackathon",
    year: "2026",
    badge: "1st Place",
    description: "Secured Top Rank among competing engineering teams for designing an innovative, accessible, and high-performance web interface.",
    highlight: true
  },
  {
    title: "Finals Shortlisted – SPARKZ 2025 CSS Style Competition",
    year: "2025",
    badge: "Finalist",
    description: "Selected as top finalist for creative CSS architecture, responsive design execution, and visual aesthetics.",
    highlight: false
  },
  {
    title: "Finals Shortlisted – FIESTAA’26 24 Hours Hackathon",
    year: "2025",
    badge: "Finalist",
    description: "Qualified for the final round of 24-hour rapid prototyping hackathon, building full-stack hardware-software integrations under time constraints.",
    highlight: false
  }
];

export const codingProfiles = [
  {
    platform: "LeetCode",
    globalRank: "2,430,153",
    problemsSolved: "100+",
    profileUrl: "https://leetcode.com",
    badge: "Active Problem Solver",
    color: "#f59e0b"
  },
  {
    platform: "SkillRack",
    globalRank: "21,272",
    problemsSolved: "1000+",
    profileUrl: "https://skillrack.com",
    badge: "1000+ Milestone Achieved",
    color: "#3b82f6"
  }
];

export const certificates = [
  { title: "Generative AI Foundations: IT Integration with Generative AI", issuer: "Infosys Springboard", year: "2026", category: "AI / ML" },
  { title: "Introduction to Cloud Computing", issuer: "Infosys Springboard", year: "2026", category: "Cloud" },
  { title: "Web Development Certification", issuer: "Skillvertex", year: "2026", category: "Web Dev" },
  { title: "SQL For Beginners", issuer: "Udemy", year: "2025", category: "Database" },
  { title: "Mastering Data Structures & Algorithms using C and C++", issuer: "Udemy", year: "2025", category: "Core CS" },
  { title: "Introduction to Java Programming", issuer: "Udemy", year: "2025", category: "Programming" }
];

export const skills = {
  languages: [
    { name: "C++", level: 90, category: "Core" },
    { name: "JavaScript (ES6+)", level: 88, category: "Web" },
    { name: "Java", level: 82, category: "Core" },
    { name: "Python", level: 80, category: "Scripting" },
    { name: "C", level: 85, category: "Core" }
  ],
  frameworks: [
    { name: "ReactJS", level: 90 },
    { name: "NodeJS & Express", level: 85 },
    { name: "Spring Boot", level: 75 },
    { name: "Flutter & Dart", level: 82 },
    { name: "Tailwind CSS", level: 92 }
  ],
  databases: [
    { name: "MongoDB", level: 88 },
    { name: "SQL / MySQL", level: 85 },
    { name: "Firebase Realtime DB", level: 80 }
  ],
  tools: [
    "Git", "GitHub", "Postman", "Vercel", "Render", "Figma", "Canva", "VSCode", "Excel", "PowerPoint"
  ],
  coreConcepts: [
    "Data Structures & Algorithms (DSA)",
    "Object-Oriented Programming (OOPS)",
    "Database Management Systems (DBMS)",
    "RESTful API Architecture",
    "Computer Vision & IoT Integration"
  ]
};

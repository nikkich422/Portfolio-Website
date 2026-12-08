export const profileIdentity = {
  name: "Nikki Chaurasia",
  profileImage: "/Images/user_img.jpg",
  primaryTitle: "Full-Stack AI Engineer",
  secondaryTitle: "MERN Stack Developer",
  roleLine: "Full-Stack AI Engineer | MERN Stack Developer",
  experience: "2+ Years",
  currentCompany: "OSWAL",
  location: "Indore, Madhya Pradesh, India",
  email: "nikkichaurasia422@gmail.com",
  phone: "+91-8109332261",
  phoneHref: "tel:+918109332261",
  github: "https://github.com/nikkich422",
  linkedin: "https://www.linkedin.com/in/nikki-chaurasia/",
  portfolio: "https://portfolio-website-nikki.netlify.app/",
  heroHeading:
    "Building Scalable Web Applications & Intelligent AI-Powered Products.",
  heroIntro:
    "I'm Nikki Chaurasia — a software engineer based in Indore with 2+ years of production experience across MongoDB, Express.js, React.js, and Node.js. At OSWAL, I focus on fast APIs and responsive interfaces; outside work, I build practical AI products like AI InterviewIQ.",
  currentFocus:
    "Shipping production MERN software at OSWAL & building voice-driven LLM workflows in AI InterviewIQ.",
  aboutPullQuote:
    "Good software feels effortless on the surface because the data flow, queries, and edge cases underneath were carefully engineered.",
  aboutParagraphs: [
    "I'm Nikki Chaurasia, a Full-Stack AI Engineer focused on building reliable web software and practical AI-driven workflows.",
    "Over the past 2+ years in MERN stack development, I've designed RESTful APIs, implemented JWT and role-based authentication, tuned MongoDB queries and indexes, and improved frontend rendering speed in production.",
    "More recently, I've been applying that full-stack foundation to LLM-powered applications—combining structured prompting, PDF resume parsing, browser speech interfaces, and automated evaluation into end-to-end products.",
  ],
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "expertise", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export const fullStackExpertise = [
  {
    category: "Languages",
    items: ["JavaScript ES6+", "TypeScript", "Java", "SQL"],
  },
  {
    category: "Frontend",
    items: [
      "React.js",
      "Redux Toolkit",
      "React Hooks",
      "Context API",
      "React Router",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Material UI",
      "Axios",
      "Lazy Loading",
      "Code Splitting",
    ],
  },
  {
    category: "Backend & Auth",
    items: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "API Design",
      "Middleware",
      "MVC Architecture",
      "JWT Authentication",
      "OAuth 2.0",
      "Role-Based Access Control",
      "Error Handling",
      "CORS",
    ],
  },
  {
    category: "Databases",
    items: [
      "MongoDB",
      "Mongoose",
      "MySQL",
      "Indexing",
      "Query Optimization",
      "Aggregation Pipeline",
    ],
  },
  {
    category: "Tools & Hosting",
    items: ["Git", "GitHub", "Postman", "VS Code", "npm", "Netlify", "Render"],
  },
];

export const aiEngineeringExpertise = {
  capabilities: [
    {
      title: "LLM API Integration",
      description:
        "Connected Node.js/Express backends to OpenRouter (openai/gpt-4o-mini) with validation, error handling, and response normalization.",
    },
    {
      title: "Structured Prompt Engineering",
      description:
        "Authored schema-constrained system prompts for JSON resume extraction, progressive interview difficulty, and rubric grading.",
    },
    {
      title: "PDF Resume Analysis",
      description:
        "Extracted multi-page text from uploaded PDFs using Multer and pdfjs-dist to parse candidate roles, skills, and projects.",
    },
    {
      title: "Context-Aware Question Generation",
      description:
        "Generated tailored Technical and HR questions dynamically conditioned on parsed resume details and target experience level.",
    },
    {
      title: "Voice Interaction (STT & TTS)",
      description:
        "Built real-time spoken mock interviews using the Web Speech Recognition API and paced Speech Synthesis voice selection.",
    },
    {
      title: "Automated Evaluation & Reporting",
      description:
        "Scored responses across Confidence, Communication, and Correctness, paired with Recharts analytics and downloadable jsPDF reports.",
    },
  ],
  stackTags: [
    "OpenRouter API",
    "OpenAI GPT-4o-mini",
    "Prompt Engineering",
    "PDF.js (pdfjs-dist)",
    "Web Speech Recognition",
    "Web Speech Synthesis",
    "jsPDF",
    "Recharts",
  ],
};

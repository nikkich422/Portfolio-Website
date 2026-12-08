export const flagshipProject = {
  id: "ai-interview-iq",
  title: "AI InterviewIQ",
  category: "AI-Powered Mock Interview Platform",
  badge: "Flagship AI Product",
  img: "/Images/interview_iq.png",
  description:
    "An intelligent mock interview platform that transforms the interview preparation experience using resume analysis, AI-generated questions, real-time voice interaction, and automated candidate evaluation.",
  problemStatement:
    "Conventional interview prep relies on static question banks that ignore a candidate's actual projects, lacks realistic voice-based pressure, and gives no structured feedback on how clearly or confidently an answer was delivered.",
  engineeringImplementation:
    "Built on a decoupled MERN architecture with an OpenRouter LLM service (openai/gpt-4o-mini). Uploaded PDF resumes are parsed server-side with Multer and pdfjs-dist, normalized, and converted into structured JSON (role, experience, skills, projects). The interview engine deducts 50 credits atomically, generates 5 progressive questions (2 Easy · 60s, 2 Medium · 90s, 1 Hard · 120s), conducts timed voice sessions via Web Speech API (SpeechRecognition + SpeechSynthesis), evaluates each response on Confidence, Communication, and Correctness, and exports downloadable jsPDF performance reports.",
  workflowSteps: [
    {
      step: "01",
      title: "Resume Input",
      detail: "PDF upload via Multer",
    },
    {
      step: "02",
      title: "Resume Analysis",
      detail: "PDF.js text extraction + LLM JSON parsing",
    },
    {
      step: "03",
      title: "Question Generation",
      detail: "5 role & project-aware questions (Easy → Hard)",
    },
    {
      step: "04",
      title: "Voice Interview",
      detail: "Web Speech TTS prompt + SpeechRecognition capture",
    },
    {
      step: "05",
      title: "Response Evaluation",
      detail: "LLM rubric scoring: Confidence, Communication, Correctness",
    },
    {
      step: "06",
      title: "Feedback & Report",
      detail: "Recharts analytics dashboard + downloadable jsPDF report",
    },
  ],
  capabilities: [
    "Resume-based interview personalization",
    "LLM-generated interview questions (Technical & HR)",
    "Real-time voice interview experience",
    "Speech recognition & AI text-to-speech",
    "Automated candidate response evaluation",
    "Interview scoring & constructive feedback",
    "Performance analytics & interview history",
    "Firebase Google Auth + JWT HTTP-only cookies",
    "Credit-based access control & Razorpay integration",
    "Downloadable PDF interview reports",
  ],
  techStack: [
    "React.js",
    "Redux Toolkit",
    "Tailwind CSS",
    "Framer Motion",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Mongoose",
    "OpenRouter API (GPT-4o-mini)",
    "Web Speech API",
    "PDF.js",
    "jsPDF",
    "Recharts",
    "JWT & HTTP-only Cookies",
    "Firebase Auth",
    "Razorpay",
  ],
  live: "https://ai-interview-agent-1-4xaq.onrender.com/",
  github: "https://github.com/nikkich422/AI-Interview-Agent",
};

export const featuredProjects = [
  {
    project: "2",
    img_name: "Brain_store",
    img: "/Images/Brain_store.png",
    title: "Brain Store",
    category: "Full-Stack E-Commerce Application",
    description:
      "A scalable full-stack e-commerce platform with secure authentication, shopping cart functionality, order management, and an administrative dashboard.",
    features: [
      "JWT authentication & HTTP-only cookies",
      "Shopping cart & wishlist management",
      "Order tracking & management workflow",
      "Administrative dashboard for inventory & orders",
      "Lazy loading, caching & reusable architecture",
    ],
    techStack: [
      "React.js",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
    ],
    live: "https://brain-store-ecommerce-app.netlify.app/",
    github: "https://github.com/nikkich422/Brain-Store",
  },
  {
    project: "3",
    img_name: "Foody-zone",
    img: "/Images/Foody-zone.png",
    title: "Foody Zone",
    category: "Food Ordering Application",
    description:
      "A modern food ordering application that integrates restaurant and menu data through APIs, providing a smooth restaurant discovery and browsing experience.",
    features: [
      "Dynamic restaurant listings & rating filters",
      "Live restaurant menu integration via APIs",
      "Client-side routing with React Router",
      "Global cart state via Redux Toolkit",
      "Lazy loading & reusable custom hooks",
    ],
    techStack: [
      "React.js",
      "Redux Toolkit",
      "React Router",
      "Tailwind CSS",
      "Custom Hooks",
      "REST APIs",
    ],
    live: "https://food-ordering-react-app-by-nikki422.netlify.app/",
    github: "https://github.com/nikkich422/food-Ordering-reactapp",
  },
];

export const additionalProjects = [
  {
    project: "4",
    img_name: "Streamify",
    img: "/Images/Streamify.png",
    title: "Streamify",
    category: "Video Streaming Web App",
    description:
      "YouTube-inspired streaming application featuring live chat, nested comments, debounced search suggestions, and Redux state management.",
    techStack: ["React.js", "Redux Toolkit", "Tailwind CSS", "REST APIs"],
    live: "https://streamify-react-app.netlify.app/",
    github: "https://github.com/nikkich422/streamify",
  },
  {
    project: "5",
    img_name: "Netflix-gpt",
    img: "/Images/Netflix-gpt.png",
    title: "NetflixGPT",
    category: "AI Movie Discovery App",
    description:
      "Movie discovery platform combining Netflix-style browsing with GPT-powered natural-language content recommendations.",
    techStack: ["React.js", "Redux", "Firebase", "Tailwind CSS", "GPT API"],
    live: "https://netflix-gpt-react-app.netlify.app/",
    github: "https://github.com/nikkich422/netflix-gpt-react-app",
  },
  {
    project: "6",
    img_name: "News-webapp",
    img: "/Images/News-webapp.png",
    title: "News Portal",
    category: "Real-Time News Aggregator",
    description:
      "Real-time news application that fetches and displays the latest headlines across multiple categories using external news APIs.",
    techStack: ["React.js", "Vite", "Tailwind CSS", "News API"],
    live: "https://news-portal-web-app.netlify.app/",
    github:
      "https://github.com/nikkich422/NewsPortal_WebApp/tree/main/vite-project",
  },
  {
    project: "7",
    img_name: "Crypto-converter",
    img: "/Images/Crypto-converter.png",
    title: "Crypto Converter",
    category: "Currency Exchange Utility",
    description:
      "Cryptocurrency conversion tool providing real-time exchange rates to compare and convert digital currencies instantly.",
    techStack: ["React.js", "REST APIs", "CSS3", "Responsive UI"],
    live: "https://crypto-converter-project.netlify.app/",
    github:
      "https://github.com/nikkich422/Crypto_Converter/tree/main/CryptoConverter/coin-exchange",
  },
];

export const Project = [
  {
    project: "1",
    img_name: "interview_iq",
    title: flagshipProject.title,
    description: flagshipProject.description,
    live: flagshipProject.live,
    github: flagshipProject.github,
  },
  ...featuredProjects,
  ...additionalProjects,
];

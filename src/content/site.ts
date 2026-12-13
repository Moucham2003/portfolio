// All site copy lives here, taken from Moucham's résumé (Dec 2026).
// Edit this file to update the portfolio; components only render it.

export const profile = {
  name: "Moucham Bhattacharya",
  role: "Full stack developer",
  location: "Assam, India",
  availability: "Open to web development roles",
  email: "mouchambhattacharya@gmail.com",
  github: "https://github.com/Moucham2003",
  linkedin: "https://linkedin.com/in/moucham-bhattacharya-0b3569257",
  headline: "I build, test and ship web apps end to end.",
  intro:
    "Node.js, Express, React and MongoDB on the web, and Python with local or hosted LLMs when the problem needs AI. Computer Science graduate from Assam University, class of 2026, looking for a web development role: full stack, frontend or backend.",
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  stack: string[];
  live?: string;
  repo?: string;
  facts: { value: string; label: string }[];
  sections: { heading: string; body?: string; points?: string[] }[];
};

export const projects: Project[] = [
  {
    slug: "fitmetric",
    name: "FitMetric",
    tagline: "Full stack fitness dashboard",
    summary:
      "A live dashboard that calculates body metrics, tracks weight goals over time and exports reports, behind real user accounts.",
    stack: ["Node.js", "Express 5", "MongoDB", "Mongoose", "Joi", "JavaScript", "HTML", "CSS"],
    live: "https://fitmetric-moucham.onrender.com",
    repo: "https://github.com/Moucham2003/FitMetric",
    facts: [
      { value: "Live", label: "on Render with MongoDB Atlas" },
      { value: "Express 5", label: "REST API with Joi validation" },
      { value: "Integration", label: "tests against a temporary MongoDB" },
    ],
    sections: [
      {
        heading: "What it does",
        body:
          "FitMetric calculates BMI, energy estimates, macronutrient splits and body composition. It tracks weight goals with weekly and monthly trends, and exports CSV and printable reports.",
      },
      {
        heading: "How the API is built",
        points: [
          "An Express 5 REST API with Joi request validation on every route.",
          "Central error handling, so every failure returns a consistent response.",
          "Per-account data scoping: each query is limited to the signed-in user's records.",
          "MongoDB and Mongoose models for users, measurements and goals.",
        ],
      },
      {
        heading: "Accounts and security",
        points: [
          "Passwords stored as salted scrypt hashes.",
          "Revocable HttpOnly cookie sessions, so signing out really ends the session.",
          "A strict Content Security Policy on every page.",
        ],
      },
      {
        heading: "Testing and deployment",
        points: [
          "Integration tests with the Node test runner, Supertest and jsdom, run against a temporary MongoDB instance.",
          "Deployed on Render with MongoDB Atlas.",
          "The body metrics calculations are packaged as a free agent skill, submitted to the Agensi skills marketplace in December 2026.",
        ],
      },
    ],
  },
  {
    slug: "hwassist",
    name: "hwassist",
    tagline: "Local LLM hardware assistant for Linux",
    summary:
      "A terminal assistant that answers questions about your machine's hardware with local language models, using only allow-listed, read-only tools.",
    stack: ["Python", "Ollama", "Local LLMs", "Tool calling", "pytest", "GitHub Actions"],
    repo: "https://github.com/Moucham2003/hwassist",
    facts: [
      { value: "77", label: "automated tests" },
      { value: "3.9 to 3.12", label: "Python versions in CI" },
      { value: "5 s", label: "timeout on every probe" },
    ],
    sections: [
      {
        heading: "What it does",
        body:
          "hwassist answers questions about a Linux machine's hardware, such as RAM slots, storage, GPU and battery, using language models that run on your own computer.",
      },
      {
        heading: "Keeping the model on a short leash",
        points: [
          "Models can only call named, allow-listed inspection tools.",
          "Tool arguments are validated as JSON before anything runs.",
          "Probes run with fixed paths, the shell disabled and five-second timeouts.",
        ],
      },
      {
        heading: "Answers grounded in evidence",
        points: [
          "Every answer is based on evidence collected in the current turn, not on what the model remembers.",
          "An offline rules backend works with no model at all.",
          "Supports Ollama and OpenAI-compatible local servers.",
        ],
      },
      {
        heading: "Testing",
        body:
          "77 automated tests run in GitHub Actions CI on Python 3.9, 3.10, 3.11 and 3.12.",
      },
    ],
  },
  {
    slug: "kisaan-ai",
    name: "Kisaan AI",
    tagline: "Farming assistant",
    summary:
      "A Streamlit app that recommends crops and fertilizers from soil and weather readings, and spots plant disease from a leaf photo.",
    stack: ["Python", "Streamlit", "Scikit-learn", "TensorFlow Lite"],
    repo: "https://github.com/Moucham2003/kisaan-ai",
    facts: [
      { value: "38", label: "plant disease classes" },
      { value: "TF Lite", label: "image model" },
      { value: "2", label: "recommendation models" },
    ],
    sections: [
      {
        heading: "What it does",
        points: [
          "Recommends crops and fertilizers from soil and weather readings using scikit-learn models.",
          "Detects plant leaf disease from a photo across 38 classes with a TensorFlow Lite image model.",
        ],
      },
    ],
  },
  {
    slug: "weather-now",
    name: "Weather Now",
    tagline: "Weather dashboard",
    summary:
      "A responsive weather dashboard with a hand-drawn canvas landscape that follows the daylight and the weather.",
    stack: ["JavaScript", "HTML5", "CSS3", "Canvas API", "Open-Meteo API"],
    repo: "https://github.com/Moucham2003/Weather_App",
    facts: [
      { value: "24", label: "hourly slots" },
      { value: "7-day", label: "outlook" },
      { value: "°C / °F", label: "unit switch" },
    ],
    sections: [
      {
        heading: "What it does",
        body:
          "Current conditions, 24 hourly slots and a seven-day outlook, with city search, device location and a °C/°F switch.",
      },
      {
        heading: "Details that matter",
        points: [
          "A canvas landscape that follows daylight and weather.",
          "Respects the reduced-motion setting.",
          "Keeps the last good forecast on screen when a request fails.",
        ],
      },
    ],
  },
];

export const otherProjects = [
  {
    name: "SigmaGPT",
    description:
      "A ChatGPT-style app: React chat interface, Node.js and Express backend calling the OpenAI API, conversations stored in MongoDB.",
    stack: ["React", "Node.js", "Express", "OpenAI API", "MongoDB"],
  },
  {
    name: "Stock trading platform",
    description:
      "A React dashboard for holdings, positions and order placement, on Express REST APIs with Mongoose models for users, orders and holdings.",
    stack: ["React", "Node.js", "Express", "MongoDB", "REST API"],
  },
];

export const research = [
  {
    title:
      "An Agricultural Named Entity Dataset for Assamese Language and Evaluation of Language Models",
    venue: "DSISys 2026, accepted",
    note: "B.Tech final-year thesis",
    summary:
      "A new Assamese agricultural NER dataset of 2,245 unique sentences, 14 NER configurations benchmarked, and a question-answering pipeline that combines NER with retrieval-augmented generation over a FAISS index with IndicBERTv2. Seven language models compared across 28 zero-shot and few-shot experiments, plus LoRA and QLoRA fine-tuning on a single T4 GPU.",
    stat: { value: "77.94%", label: "validation F1, NE-BERT" },
  },
  {
    title: "Multimodal Disaster QA System for Assam",
    venue: "IEEE GCON 2026, co-author",
    note: "Presented at IIT Guwahati, June 2026",
    summary:
      "A retrieval-augmented system that answers disaster-related questions for Assam from the text and images in source documents. Five language models compared on accuracy and latency.",
    stat: { value: "90.34%", label: "F1, Gemma-3-4B-IT, 2.24 s average latency" },
    link: "https://doi.org/10.1109/GCON69192.2026.11648987",
  },
];

// Newest first.
export const timeline = [
  {
    date: "Dec 2026",
    title: "FitMetric skill on the Agensi marketplace",
    place: "Independent",
    body: "Packaged FitMetric's body metrics calculations as a free agent skill and submitted it.",
  },
  {
    date: "Jun 2026",
    title: "Paper presented at IEEE GCON 2026",
    place: "IIT Guwahati",
    body: "Presented the co-authored multimodal disaster QA system for Assam.",
  },
  {
    date: "May 2026",
    title: "B.Tech, Computer Science and Engineering",
    place: "Assam University, Silchar",
    body: "Final-semester SGPA 9.58/10. Thesis on Assamese agricultural NER, accepted at DSISys 2026.",
  },
  {
    date: "Jun – Jul 2025",
    title: "SN Bose Summer Research Program",
    place: "Department of CSE, NIT Silchar",
    body: "Researched machine learning-based network traffic congestion prediction under faculty mentorship: preprocessed traffic data, implemented models in Python and evaluated them.",
  },
  {
    date: "Oct 2024",
    title: "Web development training",
    place: "Internshala",
    body: "HTML, CSS, Bootstrap, DBMS, PHP, JavaScript and React.",
  },
  {
    date: "2022",
    title: "Started B.Tech in Computer Science",
    place: "Assam University, Silchar",
    body: "Data structures, algorithms, DBMS, operating systems, software engineering, deep learning and web development.",
  },
];

export const skills = [
  { group: "Languages", items: ["JavaScript (ES6+)", "Python", "SQL", "C", "C++", "HTML5", "CSS3"] },
  {
    group: "Frontend",
    items: ["React", "Responsive design", "Accessibility", "Chart.js", "SVG charts", "Canvas API", "Bootstrap"],
  },
  {
    group: "Backend and APIs",
    items: ["Node.js", "Express 5", "Flask", "REST API design", "Joi validation", "Session auth", "EJS"],
  },
  { group: "Databases", items: ["MongoDB", "Mongoose", "Atlas", "SQL", "Data modeling"] },
  {
    group: "Testing and DevOps",
    items: ["Node test runner", "Supertest", "jsdom", "pytest", "GitHub Actions", "Render", "Git", "Linux"],
  },
  {
    group: "AI and NLP",
    items: ["RAG", "FAISS", "Hugging Face", "PyTorch", "LoRA / QLoRA", "LLM tool calling", "Ollama", "OpenAI API"],
  },
];

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: "1",
    title: "Data Assistant – Professional Education Unit (PEU) Assessment",
    company: "Northwest Missouri State University",
    location: "Maryville, Missouri",
    startDate: "Aug 2025",
    endDate: "Present",
    current: true,
    bullets: [
      "Designed and optimized SQL queries and stored procedures improving data retrieval efficiency by 25%.",
      "Automated recurring reporting using Python/SQL, reducing manual workload for faculty.",
      "Built Power BI/Tableau dashboards for faster decision-making via student performance insights.",
    ],
    technologies: ["SQL", "Python", "Power BI", "Tableau", "Data Analysis"],
  },
  {
    id: "2",
    title: "Graduate Assistant – Generative AI Course",
    company: "Northwest Missouri State University",
    location: "Maryville, Missouri, 64468",
    startDate: "Jan 2025",
    endDate: "Present",
    current: true,
    bullets: [
      "Supported delivery of Generative AI coursework, assisting 50+ students in mastering LLM fine-tuning, Retrieval-Augmented Generation (RAG), and NLP techniques using TensorFlow, PyTorch, and Hugging Face.",
      "Evaluated over 100 technical assignments, ensuring adherence to best practices in prompt engineering, Sentiment Analysis and scalable AI workflows.",
      "Facilitated application of vector and graph databases (Pinecone, Neo4j) for semantic search projects, increasing retrieval accuracy by 20%.",
    ],
    technologies: [
      "TensorFlow",
      "PyTorch",
      "Hugging Face",
      "LLM",
      "RAG",
      "NLP",
      "Pinecone",
      "Neo4j",
      "Sentiment Analysis",
      "Prompt Engineering",
    ],
  },
  {
    id: "3",
    title: "Graduate Assistant – Data Visualization",
    company: "Northwest Missouri State University",
    location: "Maryville, Missouri, 64468",
    startDate: "Jun 2025",
    endDate: "Present",
    current: true,
    bullets: [
      "Assisted in teaching advanced data visualization concepts using Tableau, Power BI, Python (Matplotlib, Seaborn), supporting over 28 graduate students.",
      "Guided students in building dynamic dashboards, interactive reports and supported real-world projects involving time series, geospatial maps, and multi-source data, increasing applied learning outcomes by 30% as measured in final project performance.",
    ],
    technologies: [
      "Tableau",
      "Power BI",
      "Python",
      "Matplotlib",
      "Seaborn",
      "Data Visualization",
      "Time Series",
      "Geospatial Maps",
    ],
  },
  {
    id: "4",
    title: "Frontend Developer – Scalable Web Applications",
    company: "I-WEAVE SOLUTIONS PVT LTD",
    location: "India",
    startDate: "Jan 2022",
    endDate: "Jan 2024",
    current: false,
    bullets: [
      "Developed enterprise web applications using React.js, REST APIs, and modern frontend technologies for 5K+ users.",
      "Led development of an e-commerce platform (10,000+ SKUs) improving conversion rate by 20% and reducing load time by 35%.",
      "Reduced release defect rate by 15% using Agile, Git, and Postman.",
      "Built responsive UIs with modern CSS frameworks and optimized frontend performance.",
      "Implemented JWT authentication, state management, and responsive design patterns.",
    ],
    technologies: [
      "React.js",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "REST APIs",
      "JWT",
      "Git",
      "Responsive Design",
      "State Management",
    ],
  },
];


export interface Project {
  id: string;
  title: string;
  description: string;
  problem: string;
  solution: string;
  impact: string;
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  startDate: string;
  endDate: string;
  current: boolean;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "Sales Assist AI — Real-Time Coaching for Sales Representatives",
    description:
      "React Native app for real-time coaching with voice transcription, tone & sentiment analysis.",
    problem:
      "Sales representatives need real-time feedback and coaching during customer interactions to improve performance and close rates.",
    solution:
      "Developed a React Native mobile application with real-time voice transcription, tone analysis, and sentiment detection. Integrated scalable backend APIs with low latency to provide instant coaching insights. Designed modular architecture for future expansion and additional AI features.",
    impact:
      "Enabled sales teams to receive instant feedback during calls, improving communication effectiveness and sales outcomes.",
    technologies: [
      "React Native",
      "Node.js",
      "Voice Transcription",
      "Sentiment Analysis",
      "REST APIs",
      "AI/ML",
    ],
    githubUrl: "https://github.com/BhaveshGoswami11/Sales-Assist-AI-Frontend",
    startDate: "May 2025",
    endDate: "Present",
    current: true,
  },
  {
    id: "2",
    title: "Medical-Personalized-ChatBot",
    description:
      "AI-powered medical chatbot using Streamlit + GPT-3 with LangChain for contextual queries.",
    problem:
      "Patients need quick, accurate medical information and guidance without waiting for appointments or navigating complex medical websites.",
    solution:
      "Built an AI-powered medical chatbot leveraging GPT-3 and LangChain for contextual understanding. Implemented Streamlit for an intuitive user interface. Added optional Neo4j integration for graph-based knowledge representation, enabling more sophisticated medical knowledge queries.",
    impact:
      "Tested on 50+ query types to ensure accuracy and fast responses, providing users with reliable medical information and reducing unnecessary healthcare visits.",
    technologies: [
      "Python",
      "Streamlit",
      "GPT-3",
      "LangChain",
      "Neo4j",
      "AI/ML",
      "NLP",
    ],
    githubUrl: "https://github.com/BhaveshGoswami11/Medical-Personalized-ChatBot",
    startDate: "Feb 2025",
    endDate: "Apr 2025",
    current: false,
  },
  {
    id: "3",
    title: "Scalable Inventory Management Web Application",
    description:
      "React.js modular platform with RBAC, responsive design, and optimized frontend performance.",
    problem:
      "Businesses need a scalable, user-friendly inventory management system with an intuitive interface that can handle complex data visualization and provide fast, responsive user interactions.",
    solution:
      "Developed a modern inventory management web application using React.js for the frontend. Implemented responsive design patterns and optimized component architecture for performance. Created intuitive user interfaces with role-based access control (RBAC) visualization. Integrated with REST APIs for data management and implemented efficient state management for real-time updates.",
    impact:
      "Delivered a highly responsive user interface with 35% faster load times, improved user experience through intuitive design, and successfully handled complex inventory operations with smooth interactions for enterprise-level users.",
    technologies: [
      "React.js",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "REST APIs",
      "JWT",
      "State Management",
      "Responsive Design",
      "RBAC",
    ],
    startDate: "Jan 2022",
    endDate: "Jan 2024",
    current: false,
  },
];


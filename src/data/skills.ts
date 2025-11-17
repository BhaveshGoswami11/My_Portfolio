export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skills: SkillCategory[] = [
  {
    category: "Programming Languages",
    skills: ["Java", "Python", "SQL", "R", "TypeScript", "JavaScript"],
  },
  {
    category: "Frameworks & Libraries",
    skills: [
      "React.js",
      "Node.js",
      "Next.js",
      "TensorFlow",
      "PyTorch",
    ],
  },
  {
    category: "Web Technologies",
    skills: ["REST APIs", "HTML5", "CSS3", "JSON", "GraphQL"],
  },
  {
    category: "Databases",
    skills: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Firebase",
      "Neo4j",
      "Pinecone",
      "Redis",
    ],
  },
  {
    category: "Cloud & DevOps",
    skills: [
      "AWS (Lambda, EC2, S3)",
      "Docker",
      "Kubernetes",
      "Jenkins",
      "Git",
      "CI/CD",
    ],
  },
  {
    category: "Tools & Platforms",
    skills: [
      "Git",
      "Docker",
      "Kubernetes",
      "Apache Spark",
      "Jupyter",
      "Postman",
      "Power BI",
      "Tableau",
      "Excel",
    ],
  },
  {
    category: "AI/ML",
    skills: [
      "LLM",
      "RAG",
      "Fine-tuning",
      "Sentiment Analysis",
      "Hugging Face",
      "LangChain",
    ],
  },
];


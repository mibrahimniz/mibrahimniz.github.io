export type Project = {
  slug: string;
  name: string;
  category: string;
  period: string;
  description: string;
  role: string;
  contributions: readonly string[];
  technologies: readonly string[];
};

export const projects = [
  {
    slug: "bayanatihub",
    name: "BayanatiHub",
    category: "Enterprise Data Governance",
    period: "September 2025 – Present",

    description:
      "Enterprise data governance platform for cataloging organizational assets and collaborating around them.",

    role: "Senior Full Stack Engineer working across frontend and backend platform capabilities.",

    contributions: [
      "Built metadata management and lineage visualization features for discovering organizational data assets.",
      "Developed integrations for Power BI, Qlik Sense, metadata connectors, and data pipelines.",
      "Implemented Active Directory and ADFS authentication, plus collaboration workflows for Teams, Planner, and shared workspaces.",
      "Contributed to AI-assisted metadata descriptions and profiling workflows.",
    ],

    technologies: [
      "React",
      "Redux Toolkit",
      "React Flow",
      "Socket.IO",
      "Node.js",
      "Express.js",
      "MSSQL Server",
    ],
  },

  {
    slug: "ingage-pfm",
    name: "Ingage PFM",
    category: "Fintech / Personal Finance",
    period: "July 2023 – March 2025",

    description:
      "Personal finance platform that helps banking customers understand spending and manage financial goals.",

    role: "Software Engineer focused on backend services, financial workflows, and integrations.",

    contributions: [
      "Built backend modules for transaction insights, budgeting, savings goals, notifications, and financial workflows.",
      "Implemented RabbitMQ messaging for asynchronous processing across distributed services.",
      "Developed APIs and open-banking integrations for customer-facing financial products.",
      "Supported containerized production deployments using Docker and Kubernetes.",
    ],

    technologies: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "Python",
      "RabbitMQ",
      "Kubernetes",
      "MSSQL Server",
      "Docker",
    ],
  },

  {
    slug: "rubix",
    name: "Rubix",
    category: "Digital Banking",
    period: "February 2022 – June 2023",

    description:
      "Digital banking platform for retail and corporate banking operations.",

    role: "Software Engineer focused on backend services and digital banking workflows.",

    contributions: [
      "Built APIs for accounts, payroll, transfers, standing orders, beneficiaries, and back-office workflows.",
      "Worked across dozens of interconnected microservices supporting banking operations.",
      "Used Redis caching and GraphQL APIs across backend services.",
    ],

    technologies: [
      "Node.js",
      "NestJS",
      "TypeScript",
      "Microservices",
      "GraphQL",
      "Redis",
      "MSSQL Server",
    ],
  },
] as const;

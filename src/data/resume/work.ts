/**
 * Conforms to https://jsonresume.org/schema/
 */
export interface Position {
  name: string;
  position: string;
  url: string;
  startDate: string;
  endDate?: string;
  summary?: string;
  highlights?: string[];
}

const work: Position[] = [
  {
    name: 'Upwork (Freelance)',
    position: 'AI & Automation Engineer | Full-Stack Developer',
    url: 'https://www.upwork.com/freelancers/~01c4fbb1c881914374',
    startDate: '2024-01-01',
    summary: `Top-rated freelance AI engineer building production-ready AI agents, chatbots, RAG systems, and SaaS solutions for international clients across FinTech, HealthTech, Retail, and Education.`,
    highlights: [
      'Delivered AI automation and full-stack development projects with a perfect 5.0 rating and Rising Talent badge.',
      'Built web scraping, data extraction, and API integration systems with fast turnaround and excellent client communication.',
      'Developed custom AI chatbots, RAG pipelines, and automation workflows using OpenAI, LangChain, and n8n.',
    ],
  },
  {
    name: 'AI-Driven SaaS Startup (US-based)',
    position: 'Co-founder & Lead Engineer',
    url: '#',
    startDate: '2022-06-01',
    summary: `Co-founded and built an AI-driven SaaS platform from concept to $1M+ valuation, leading the entire technical architecture and engineering team.`,
    highlights: [
      'Architected and built the full platform including AI agents, data pipelines, and scalable microservices on AWS.',
      'Designed and deployed RAG-based knowledge systems, conversational AI, and automated workflows.',
      'Led a cross-functional engineering team through product development, launch, and scaling.',
      'Implemented CI/CD pipelines, Docker-based deployments, and Kubernetes orchestration for production reliability.',
    ],
  },
  {
    name: 'Amina Swiss Bank',
    position: 'AI Solutions Developer',
    url: '#',
    startDate: '2023-01-01',
    endDate: '2024-06-01',
    summary: `Developed AI-powered automation and data processing systems for one of Switzerland's digital asset banks, streamlining financial operations and compliance workflows.`,
    highlights: [
      'Built automated document processing pipelines using NLP and machine learning for compliance workflows.',
      'Developed REST APIs and microservices handling sensitive financial data with enterprise-grade security.',
      'Integrated AI models for transaction analysis, risk assessment, and regulatory reporting.',
    ],
  },
  {
    name: 'Rappn (Swiss Marketplace)',
    position: 'Full-Stack Developer',
    url: '#',
    startDate: '2022-01-01',
    endDate: '2023-06-01',
    summary: `Built intelligent features for the Swiss marketplace platform, including AI-powered recommendation engines, search optimization, and vendor management automation.`,
    highlights: [
      'Developed the marketplace frontend with Next.js and React, optimizing for performance and SEO.',
      'Built backend services with Node.js and MongoDB, handling high-traffic e-commerce operations.',
      'Implemented AI-powered search and product recommendation systems using embeddings and vector similarity.',
    ],
  },
  {
    name: 'SuperTA (Gulf Education)',
    position: 'AI & Full-Stack Developer',
    url: '#',
    startDate: '2021-01-01',
    endDate: '2022-06-01',
    summary: `Developed an AI-powered educational platform for the Gulf region with intelligent tutoring, automated assessment, and personalized learning pathways.`,
    highlights: [
      'Built the full-stack platform with React, Python, and FastAPI, serving thousands of students.',
      'Developed AI-powered tutoring features using NLP and generative AI for personalized learning.',
      'Implemented automated assessment and grading systems with ML-based evaluation.',
      'Designed and built the analytics dashboard for educators to track student progress.',
    ],
  },
  {
    name: 'Freelance & Contract Work',
    position: 'Full-Stack Developer & AI Engineer',
    url: '#',
    startDate: '2018-01-01',
    endDate: '2021-12-01',
    summary: `Delivered full-stack development and AI/ML solutions for startups and SMEs across multiple industries, building MVPs, SaaS products, and automation systems.`,
    highlights: [
      'Built 20+ production web applications using React, Next.js, Node.js, Python, Django, and Laravel.',
      'Developed custom AI solutions including chatbots, NLP pipelines, and data analytics dashboards.',
      'Deployed and managed cloud infrastructure on AWS, including Lambda, EC2, S3, and containerized services.',
      'Delivered projects across FinTech, HealthTech, Real Estate, and E-Commerce verticals.',
    ],
  },
];

export default work;

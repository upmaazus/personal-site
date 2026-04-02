export interface Project {
  title: string;
  subtitle?: string;
  link?: string;
  image: string;
  date: string;
  desc: string;
  tech?: string[];
  featured?: boolean;
}

const data: Project[] = [
  {
    title: 'AI Enterprise Document Intelligence Platform',
    subtitle: 'Enterprise AI Solution',
    image: '/images/projects/document-intelligence.jpg',
    date: '2025-12-01',
    desc: 'AI-powered platform for automated document processing, extraction, and analysis for enterprise clients. Uses advanced NLP and RAG pipelines for intelligent document understanding.',
    tech: ['Python', 'FastAPI', 'OpenAI', 'LangChain', 'Pinecone', 'React', 'AWS'],
    featured: true,
  },
  {
    title: 'Restaurant Management SaaS',
    subtitle: 'AI-Powered Club & Dining Automation',
    image: '/images/projects/restaurant-saas.jpg',
    date: '2025-10-01',
    desc: 'Full-stack SaaS platform for restaurant and club management with AI-powered automation for reservations, inventory, staff scheduling, and customer engagement.',
    tech: ['Next.js', 'Node.js', 'PostgreSQL', 'OpenAI', 'Stripe', 'AWS'],
    featured: true,
  },
  {
    title: 'AI-Driven SaaS Platform',
    subtitle: 'Co-founded startup valued at $1M+',
    image: '/images/projects/ai-saas.jpg',
    date: '2025-06-01',
    desc: 'Co-engineered an AI-driven SaaS solution from concept to $1M+ valuation. Built the entire technical architecture including AI agents, data pipelines, and scalable microservices.',
    tech: ['Python', 'React', 'FastAPI', 'OpenAI', 'Docker', 'Kubernetes', 'AWS'],
    featured: true,
  },
  {
    title: 'Amina Swiss Bank Integration',
    subtitle: 'FinTech AI Solution',
    image: '/images/projects/fintech.jpg',
    date: '2025-03-01',
    desc: 'Developed AI-powered automation and data processing systems for Amina Swiss Bank, streamlining financial operations and compliance workflows.',
    tech: ['Python', 'Django', 'PostgreSQL', 'AI/ML', 'Docker'],
    featured: true,
  },
  {
    title: 'Rappn Swiss Marketplace',
    subtitle: 'E-Commerce Platform',
    image: '/images/projects/marketplace.jpg',
    date: '2024-11-01',
    desc: 'Built intelligent features for the Swiss marketplace platform including recommendation engines, search optimization, and automated vendor management.',
    tech: ['Next.js', 'Node.js', 'MongoDB', 'OpenAI', 'Redis'],
  },
  {
    title: 'SuperTA Gulf Education Platform',
    subtitle: 'EdTech AI Solution',
    image: '/images/projects/edtech.jpg',
    date: '2024-08-01',
    desc: 'AI-powered educational platform for the Gulf region with intelligent tutoring, automated assessment, and personalized learning pathways.',
    tech: ['React', 'Python', 'FastAPI', 'OpenAI', 'LangChain', 'PostgreSQL'],
  },
  {
    title: 'Web Scraping & Data Extraction Engine',
    subtitle: 'Automation Project',
    image: '/images/projects/scraping.jpg',
    date: '2026-03-01',
    desc: 'High-performance web scraping and data extraction system with API integration, delivering clean structured data from complex web sources. 5-star rated on Upwork.',
    tech: ['Python', 'Selenium', 'FastAPI', 'PostgreSQL', 'Docker'],
  },
  {
    title: 'Multi-Agent AI Chatbot System',
    subtitle: 'Conversational AI',
    image: '/images/projects/chatbot.jpg',
    date: '2025-08-01',
    desc: 'Enterprise conversational AI system with multiple specialized agents handling customer support, sales, and internal knowledge queries using RAG architecture.',
    tech: ['Python', 'LangChain', 'OpenAI', 'Pinecone', 'FastAPI', 'React'],
  },
];

export default data;

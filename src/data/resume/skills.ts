export interface Skill {
  title: string;
  competency: number;
  category: string[];
}

export interface Category {
  name: string;
  color: string;
  /** Pre-computed text color for contrast - 'dark' for light backgrounds, 'light' for dark */
  textColor: 'dark' | 'light';
}

const skills: Skill[] = [
  // AI & LLM
  {
    title: 'OpenAI / GPT',
    competency: 5,
    category: ['AI & Machine Learning'],
  },
  {
    title: 'LangChain',
    competency: 5,
    category: ['AI & Machine Learning'],
  },
  {
    title: 'RAG Systems',
    competency: 5,
    category: ['AI & Machine Learning'],
  },
  {
    title: 'AI Agents',
    competency: 5,
    category: ['AI & Machine Learning'],
  },
  {
    title: 'Claude / Gemini',
    competency: 4,
    category: ['AI & Machine Learning'],
  },
  {
    title: 'NLP',
    competency: 4,
    category: ['AI & Machine Learning'],
  },
  {
    title: 'TensorFlow',
    competency: 4,
    category: ['AI & Machine Learning'],
  },
  {
    title: 'PyTorch',
    competency: 4,
    category: ['AI & Machine Learning'],
  },
  {
    title: 'Hugging Face',
    competency: 4,
    category: ['AI & Machine Learning'],
  },
  {
    title: 'n8n Automation',
    competency: 4,
    category: ['AI & Machine Learning', 'DevOps & Cloud'],
  },
  // Languages
  {
    title: 'Python',
    competency: 5,
    category: ['Languages', 'AI & Machine Learning'],
  },
  {
    title: 'TypeScript',
    competency: 5,
    category: ['Languages', 'Web Development'],
  },
  {
    title: 'JavaScript',
    competency: 5,
    category: ['Languages', 'Web Development'],
  },
  {
    title: 'SQL',
    competency: 4,
    category: ['Languages', 'Databases'],
  },
  // Frontend
  {
    title: 'Next.js',
    competency: 5,
    category: ['Web Development'],
  },
  {
    title: 'React.js',
    competency: 5,
    category: ['Web Development'],
  },
  {
    title: 'Vue.js',
    competency: 4,
    category: ['Web Development'],
  },
  {
    title: 'Tailwind CSS',
    competency: 5,
    category: ['Web Development'],
  },
  // Backend
  {
    title: 'Node.js',
    competency: 5,
    category: ['Web Development'],
  },
  {
    title: 'FastAPI',
    competency: 5,
    category: ['Web Development'],
  },
  {
    title: 'Django',
    competency: 4,
    category: ['Web Development'],
  },
  {
    title: 'NestJS',
    competency: 4,
    category: ['Web Development'],
  },
  {
    title: 'Express.js',
    competency: 4,
    category: ['Web Development'],
  },
  {
    title: 'GraphQL',
    competency: 4,
    category: ['Web Development'],
  },
  {
    title: 'Laravel',
    competency: 3,
    category: ['Web Development'],
  },
  // Databases
  {
    title: 'PostgreSQL',
    competency: 5,
    category: ['Databases'],
  },
  {
    title: 'MongoDB',
    competency: 4,
    category: ['Databases'],
  },
  {
    title: 'MySQL',
    competency: 4,
    category: ['Databases'],
  },
  {
    title: 'Pinecone',
    competency: 4,
    category: ['Databases', 'AI & Machine Learning'],
  },
  {
    title: 'Redis',
    competency: 3,
    category: ['Databases'],
  },
  // DevOps & Cloud
  {
    title: 'AWS',
    competency: 5,
    category: ['DevOps & Cloud'],
  },
  {
    title: 'Docker',
    competency: 5,
    category: ['DevOps & Cloud'],
  },
  {
    title: 'Kubernetes',
    competency: 4,
    category: ['DevOps & Cloud'],
  },
  {
    title: 'Firebase',
    competency: 4,
    category: ['DevOps & Cloud'],
  },
  {
    title: 'Nginx',
    competency: 3,
    category: ['DevOps & Cloud'],
  },
].map((skill) => ({ ...skill, category: skill.category.sort() }));

/**
 * Category colors with pre-computed text contrast.
 * Uses CSS custom properties defined in tailwind.css for runtime styling,
 * with textColor pre-computed from the hex values for accessibility.
 */
const CATEGORY_COLORS: { color: string; textColor: 'dark' | 'light' }[] = [
  { color: 'var(--color-skill-1)', textColor: 'light' },
  { color: 'var(--color-skill-2)', textColor: 'dark' },
  { color: 'var(--color-skill-3)', textColor: 'light' },
  { color: 'var(--color-skill-4)', textColor: 'light' },
  { color: 'var(--color-skill-5)', textColor: 'dark' },
  { color: 'var(--color-skill-6)', textColor: 'dark' },
];

// Fallback colors for categories beyond the predefined set (with pre-computed contrast)
const FALLBACK_COLORS: { color: string; textColor: 'dark' | 'light' }[] = [
  { color: '#3896e2', textColor: 'dark' },
  { color: '#c3423f', textColor: 'light' },
  { color: '#d75858', textColor: 'light' },
  { color: '#747fff', textColor: 'light' },
  { color: '#64cb7b', textColor: 'dark' },
];

/**
 * Build categories from skills with type-safe color assignment.
 * Logs a warning in development if there are more categories than colors.
 */
function buildCategories(skillsList: Skill[]): Category[] {
  const uniqueCategories = Array.from(
    new Set(skillsList.flatMap(({ category }) => category)),
  ).sort();

  const allColors = [...CATEGORY_COLORS, ...FALLBACK_COLORS];

  if (
    process.env.NODE_ENV === 'development' &&
    uniqueCategories.length > allColors.length
  ) {
    console.warn(
      `[skills.ts] Warning: ${uniqueCategories.length} categories but only ${allColors.length} colors defined`,
    );
  }

  return uniqueCategories.map((category, index) => {
    const colorConfig = allColors[index] ?? {
      color: '#888888',
      textColor: 'light' as const,
    };
    return {
      name: category,
      color: colorConfig.color,
      textColor: colorConfig.textColor,
    };
  });
}

const categories: Category[] = buildCategories(skills);

export { categories, skills };

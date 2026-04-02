import type { Metadata } from 'next';

import { PersonSchema } from '@/components/Schema';
import Hero from '@/components/Template/Hero';
import PageWrapper from '@/components/Template/PageWrapper';

export const metadata: Metadata = {
  description:
    'AI & Automation Engineer and Full-Stack Developer with 8+ years of experience. Building production-ready AI agents, RAG systems, chatbots, and SaaS solutions. ICPC Gold Medalist. Houston, TX.',
};

export default function HomePage() {
  return (
    <PageWrapper>
      <PersonSchema />
      <Hero />
    </PageWrapper>
  );
}

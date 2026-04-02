import type { Metadata } from 'next';

import ContactIcons from '@/components/Contact/ContactIcons';
import EmailLink from '@/components/Contact/EmailLink';

import PageWrapper from '@/components/Template/PageWrapper';
import { createPageMetadata } from '@/lib/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Contact',
  description:
    'Get in touch with Maaz Yousuf for AI development, full-stack projects, automation, and consulting. Available on Upwork or via email at upmaazus@gmail.com.',
  path: '/contact/',
});

export default function ContactPage() {
  return (
    <PageWrapper>
      <section className="contact-page">
        <header className="contact-header">
          <h1 className="page-title">Get in Touch</h1>
        </header>

        <div className="contact-content">
          <p className="text-center text-[var(--color-fg-light)] mb-6">
            Have a project in mind? Book a free 15-minute AI strategy audit or
            send me a message.
          </p>

          <div className="contact-email-block">
            <EmailLink />
            <p className="contact-hint">Usually respond within a few hours</p>
          </div>

          <div className="contact-divider">
            <span>or find me on</span>
          </div>

          <ContactIcons />
        </div>
      </section>
    </PageWrapper>
  );
}

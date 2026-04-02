import Link from 'next/link';

import ThemePortrait from './ThemePortrait';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-avatar">
          <ThemePortrait width={160} height={160} priority />
        </div>

        <h1 className="hero-title">
          <span className="hero-name">Maaz Yousuf</span>
        </h1>

        <p className="hero-tagline">
          <strong>AI &amp; Automation Engineer</strong> |{' '}
          <strong>Full-Stack Developer</strong>
          <br />
          Building production-ready AI agents, RAG systems &amp; SaaS solutions
          for global clients.
        </p>

        <div className="hero-chips">
          <span className="hero-chip">ICPC Gold Medalist</span>
          <span className="hero-chip">8+ Years Experience</span>
          <span className="hero-chip">$1M+ AI Venture</span>
          <span className="hero-chip">Google Certified</span>
        </div>

        <div className="hero-cta">
          <a
            href="https://www.upwork.com/freelancers/~01c4fbb1c881914374"
            className="button button-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Hire Me on Upwork
          </a>
          <Link href="/contact" className="button button-secondary">
            Book a Free Strategy Call
          </Link>
        </div>
      </div>

      <div className="hero-bg" aria-hidden="true">
        <div className="hero-gradient" />
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Orbitz Plumbing Service",
  description:
    "Learn about the Orbitz Plumbing Service approach: clear communication, thoughtful recommendations, and careful plumbing service.",
};

export default function AboutPage() {
  return (
    <main>
      <div className="topline">
        <div className="container topline-inner">
          <span>Plumbing help for your home and business</span>
          <div className="topline-links">
            <a href="tel:+18443457758">Call <strong>+1 844 345 7758</strong></a>
            <a href="/contact">Get in touch <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <Link className="brand" href="/" aria-label="Orbitz Plumbing Service home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 42 42" fill="none">
                <path d="M21 4.5C16.2 11.4 10 17.1 10 24a11 11 0 0 0 22 0c0-6.9-6.2-12.6-11-19.5Z" />
                <path d="M16.5 25.5a4.5 4.5 0 0 0 4.5 4.5" />
              </svg>
            </span>
            <span className="brand-name">Orbitz <small>Plumbing Service</small></span>
          </Link>
          <nav className="main-nav" aria-label="Main navigation">
            <Link href="/#services">Services</Link>
            <Link href="/about" aria-current="page">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <Link className="header-cta" href="/contact">Request service <span aria-hidden="true">→</span></Link>
        </div>
      </header>

      <section className="page-hero about-page-hero">
        <div className="container page-hero-inner">
          <p className="eyebrow"><span className="caption-dot" /> About Orbitz</p>
          <h1>Good plumbing service starts with listening.</h1>
          <p>
            Plumbing problems can disrupt a home or business. Our approach is to
            understand what is happening, explain the options clearly, and help
            you choose a practical next step.
          </p>
          <Link className="button button-primary" href="/contact">Talk with our team <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="about-story-section">
        <div className="container about-story-grid">
          <div>
            <p className="eyebrow">The way we work</p>
            <h2>Clear answers.<br />Careful service.</h2>
          </div>
          <div className="about-story-copy">
            <p>
              At Orbitz Plumbing Service, we believe getting plumbing help
              should feel straightforward. That means listening to your
              concerns, taking time to understand the issue, and explaining
              recommendations in plain language.
            </p>
            <p>
              Whether you are dealing with a leak, a blocked drain, a water
              heater issue, or a fixture that needs attention, we aim to make
              the process easier to understand from the first conversation.
            </p>
          </div>
        </div>
      </section>

      <section className="about-values-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">What matters to us</p>
              <h2>Service built around<br />your peace of mind.</h2>
            </div>
            <p className="section-intro">
              Practical service is about more than the repair. It is also about
              knowing what is happening and feeling comfortable with what comes
              next.
            </p>
          </div>
          <div className="about-values-grid">
            <article>
              <span>01</span>
              <h3>Listen first</h3>
              <p>We start by understanding what you have noticed and what matters most to you.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Explain the options</h3>
              <p>We discuss our findings and recommendations before work begins.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Treat your space with care</h3>
              <p>We aim to provide thoughtful service in your home or business.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="container about-cta-inner">
          <div>
            <p className="eyebrow">Here when plumbing needs attention</p>
            <h2>Let’s talk about what’s going on.</h2>
          </div>
          <Link className="button button-primary" href="/contact">Contact us <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <Link className="brand footer-brand" href="/">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 42 42" fill="none">
                <path d="M21 4.5C16.2 11.4 10 17.1 10 24a11 11 0 0 0 22 0c0-6.9-6.2-12.6-11-19.5Z" />
                <path d="M16.5 25.5a4.5 4.5 0 0 0 4.5 4.5" />
              </svg>
            </span>
            <span className="brand-name">Orbitz <small>Plumbing Service</small></span>
          </Link>
          <div className="footer-links"><Link href="/about">About us</Link><Link href="/contact">Contact us</Link></div>
          <span className="copyright">© Orbitz Plumbing Service</span>
        </div>
      </footer>
    </main>
  );
}

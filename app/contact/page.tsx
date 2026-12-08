import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Us | Orbitz Plumbing Service",
  description:
    "Contact Orbitz Plumbing Service about leaks, drains, water heaters, fixtures, and other plumbing needs.",
};

export default function ContactPage() {
  return (
    <main>
      <div className="topline">
        <div className="container topline-inner">
          <span>Plumbing help for your home and business</span>
          <div className="topline-links">
            <a href="tel:+18443457758">Call <strong>+1 844 345 7758</strong></a>
            <a href="/about">About Orbitz <span aria-hidden="true">↗</span></a>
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
            <Link href="/about">About</Link>
            <Link href="/contact" aria-current="page">Contact</Link>
          </nav>
          <a className="header-cta" href="tel:+18443457758">Call now <span aria-hidden="true">→</span></a>
        </div>
      </header>

      <section className="page-hero contact-page-hero">
        <div className="container page-hero-inner">
          <p className="eyebrow"><span className="caption-dot" /> Contact Orbitz Plumbing Service</p>
          <h1>Tell us what’s going on.</h1>
          <p>
            Need help with a plumbing issue or have a question about a service?
            Call or email us and tell us what you have noticed.
          </p>
          <a className="button button-primary" href="tel:+18443457758">Call +1 844 345 7758 <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="contact-page-section">
        <div className="container contact-page-grid">
          <div className="contact-page-intro">
            <p className="eyebrow">Get in touch</p>
            <h2>We’re ready to hear from you.</h2>
            <p>
              When you call or email, it helps to share where the problem is,
              what you have noticed, and when it started. We’ll use that
              information to understand your needs and discuss the next step.
            </p>
            <div className="contact-note">
              <span aria-hidden="true">✓</span>
              <p>We’ll explain the options before any work begins.</p>
            </div>
          </div>

          <div className="contact-page-details">
            <article className="contact-method">
              <span className="contact-method-icon" aria-hidden="true">☎</span>
              <div>
                <span>Call us</span>
                <a href="tel:+18443457758">+1 844 345 7758</a>
                <p>Speak with us about your plumbing needs.</p>
              </div>
            </article>
            <article className="contact-method">
              <span className="contact-method-icon" aria-hidden="true">✉</span>
              <div>
                <span>Email us</span>
                <a href="mailto:contact@orbitzplumbingservice.com">contact@orbitzplumbingservice.com</a>
                <p>Include a brief description of the issue.</p>
              </div>
            </article>
            <article className="contact-method">
              <span className="contact-method-icon" aria-hidden="true">⌖</span>
              <div>
                <span>Visit us</span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=1810+E+Main+St+Richmond+Virginia+23219"
                  target="_blank"
                  rel="noreferrer"
                >
                  1810 E Main St, Richmond, Virginia 23219
                </a>
                <p>Open the address in Google Maps.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="contact-services">
        <div className="container contact-services-inner">
          <div>
            <p className="eyebrow">How can we help?</p>
            <h2>Tell us what needs attention.</h2>
          </div>
          <p>
            Leak and pipe repairs, drain cleaning, water heater service, and
            fixture installations. We’ll discuss your concern and help you
            understand the next step.
          </p>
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

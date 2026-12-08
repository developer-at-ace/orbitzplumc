type ServiceIconName = "leak" | "drain" | "heater" | "fixture";

const serviceIconPaths: Record<ServiceIconName, string[]> = {
  leak: [
    "M14.7 6.3a5 5 0 0 0-6.4 6.4L3.5 17.5a2.1 2.1 0 0 0 3 3l4.8-4.8a5 5 0 0 0 6.4-6.4l-3.1 3.1-3.5-3.5 3.1-3.1Z",
  ],
  drain: [
    "M5 4v5a3 3 0 0 0 3 3h8a3 3 0 0 1 3 3v5",
    "M3 4h4M3 7h4M17 20h4M17 17h4",
  ],
  heater: [
    "M6 3.5h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z",
    "M9 8c1 1 1 2 0 3s-1 2 0 3M14 8c1 1 1 2 0 3s-1 2 0 3",
  ],
  fixture: [
    "M4 10h16M6 10V7h8v3M10 7V4h4M17 10v4a3 3 0 0 1-3 3h-1",
    "M13 18a2 2 0 1 0 4 0c0-1.1-2-3-2-3s-2 1.9-2 3Z",
  ],
};

function ServiceIcon({ type }: { type: ServiceIconName }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {serviceIconPaths[type].map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  );
}

const services: Array<{
  number: string;
  title: string;
  description: string;
  icon: ServiceIconName;
}> = [
  {
    number: "01",
    title: "Leak & pipe repairs",
    description:
      "Help track down drips, damp spots, worn pipe fittings, and everyday plumbing problems.",
    icon: "leak",
  },
  {
    number: "02",
    title: "Drain cleaning",
    description:
      "Clear slow or clogged sinks, showers, tubs, and other household drains.",
    icon: "drain",
  },
  {
    number: "03",
    title: "Water heaters",
    description:
      "Water heater troubleshooting, repair, and replacement for your home.",
    icon: "heater",
  },
  {
    number: "04",
    title: "Fixtures & installs",
    description:
      "Installation and replacement for faucets, toilets, disposals, and more.",
    icon: "fixture",
  },
];

export default function Home() {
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
          <a className="brand" href="#" aria-label="Orbitz Plumbing Service home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 42 42" fill="none">
                <path d="M21 4.5C16.2 11.4 10 17.1 10 24a11 11 0 0 0 22 0c0-6.9-6.2-12.6-11-19.5Z" />
                <path d="M16.5 25.5a4.5 4.5 0 0 0 4.5 4.5" />
              </svg>
            </span>
            <span className="brand-name">Orbitz <small>Plumbing Service</small></span>
          </a>
          <nav className="main-nav" aria-label="Main navigation">
            <a href="#services">Services</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
          </nav>
          <a className="header-cta" href="/contact">Request service <span aria-hidden="true">→</span></a>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Local plumbing support</p>
            <h1>Plumbing problems,<br />handled properly.</h1>
            <p className="hero-description">
              From a stubborn leak to a drain that will not flow, get clear advice,
              careful service, and straightforward options from one team.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="tel:+18443457758">Call for service <span aria-hidden="true">→</span></a>
              <a className="button button-secondary" href="/contact">Request a visit</a>
            </div>
            <div className="hero-note">
              <span className="note-icon" aria-hidden="true">✓</span>
              <span>Upfront explanations before work begins</span>
            </div>
          </div>
          <div className="hero-photo" role="img" aria-label="A bright bathroom with a sink, shower, and plumbing fixtures">
            <div className="photo-caption">
              <span className="caption-dot" />
              <span>Leaks · Drains · Heaters · Fixtures</span>
            </div>
            <div className="hero-service-card">
              <span className="service-card-kicker">Need help now?</span>
              <strong>Talk to our plumbing team</strong>
              <a href="tel:+18443457758">+1 844 345 7758</a>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Service benefits">
        <div className="container trust-grid">
          <div><span>01</span><p><strong>Clear communication</strong><br />Know what we found and what comes next</p></div>
          <div><span>02</span><p><strong>Options explained</strong><br />Practical choices for your home or business</p></div>
          <div><span>03</span><p><strong>Respectful service</strong><br />Careful work and a clean service area</p></div>
        </div>
      </section>

      <section className="leak-section" id="leak-repairs">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A closer look</p>
              <h2>Small leaks can hide<br />in familiar places.</h2>
            </div>
            <p className="section-intro">
              Not sure where the water is coming from? A look at the pipes and
              fixtures is a good place to start. We’ll talk through what needs
              attention and what can wait.
            </p>
          </div>
          <div className="leak-grid">
            <article className="leak-card">
              <div
                className="leak-photo leak-photo-sink-repair"
                role="img"
                aria-label="A plumber repairing a pipe beneath a sink"
              />
              <div className="leak-card-copy">
                <span>01 / UNDER-SINK REPAIR</span>
                <h3>Finding a leak below the sink</h3>
                <p>A look at the joints and drain can help find the source of a damp cabinet or a steady drip.</p>
              </div>
            </article>
            <article className="leak-card">
              <div
                className="leak-photo leak-photo-drain-trap"
                role="img"
                aria-label="A plumber checking pipe connections inside a sink cabinet"
              />
              <div className="leak-card-copy">
                <span>02 / DRAIN CONNECTIONS</span>
                <h3>Checking the drain and fittings</h3>
                <p>Loose connections and worn seals are common places to check when water collects under a sink.</p>
              </div>
            </article>
            <article className="leak-card">
              <div
                className="leak-photo leak-photo-fixture-repair"
                role="img"
                aria-label="A plumber working at a kitchen sink fixture"
              />
              <div className="leak-card-copy">
                <span>03 / FIXTURES</span>
                <h3>Repairing a kitchen fixture</h3>
                <p>A dripping tap or a wet spot around a fitting is a good reason to have it checked.</p>
              </div>
            </article>
            <article className="leak-card">
              <div
                className="leak-photo leak-photo-pipes"
                role="img"
                aria-label="Exposed household pipework and plumbing connections"
              />
              <div className="leak-card-copy">
                <span>04 / PIPEWORK</span>
                <h3>Looking over exposed pipes</h3>
                <p>Water marks, damp patches, or corrosion can help point toward a pipe leak.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="service-strip" aria-label="Service highlights">
        <div className="container strip-inner">
          <span>Residential plumbing</span>
          <span className="strip-divider" />
          <span>Small business service</span>
          <span className="strip-divider" />
          <span>Repairs, installs & maintenance</span>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">How we can help</p>
              <h2>Everyday plumbing,<br />handled with care.</h2>
            </div>
            <p className="section-intro">
              Practical help for the plumbing problems that interrupt your day.
              Tell us what’s going on and we’ll help you figure out the next step.
            </p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-meta">
                  <span className="service-number">{service.number}</span>
                  <span className="service-icon">
                    <ServiceIcon type={service.icon} />
                  </span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="/contact" aria-label={`Ask about ${service.title}`}>Ask us about this <span aria-hidden="true">↗</span></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="process-section">
        <div className="container">
          <div className="process-heading">
            <div>
              <p className="eyebrow">What to expect</p>
              <h2>A straightforward path<br />to getting help.</h2>
            </div>
            <a className="button button-primary" href="/contact">Start a request <span aria-hidden="true">→</span></a>
          </div>
          <div className="process-grid">
            <article>
              <span>01</span>
              <h3>Tell us what you see</h3>
              <p>Share the symptoms, location, and how urgent the issue feels.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Review the findings</h3>
              <p>We explain the likely cause and available repair options clearly.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Choose the next step</h3>
              <p>You decide how to proceed, with work starting only as agreed.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="container about-grid">
          <div className="about-label">
            <p className="eyebrow">The Orbitz approach</p>
            <span className="about-star" aria-hidden="true">✳</span>
          </div>
          <div className="about-copy">
            <h2>Plumbing service should feel simple.</h2>
            <p>
              We believe a good service visit starts with listening. We’ll take
              the time to understand the issue, explain the options, and treat
              your space with care.
            </p>
            <a className="text-link" href="/contact">Let’s talk about your project <span aria-hidden="true">→</span></a>
          </div>
          <div className="about-points">
            <div><span>01</span><p>Friendly, straightforward communication</p></div>
            <div><span>02</span><p>Thoughtful recommendations for your needs</p></div>
            <div><span>03</span><p>Careful work in your home or business</p></div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container contact-inner">
          <div>
            <p className="eyebrow">Need a plumber?</p>
            <h2>Let’s get it sorted.</h2>
            <p>Tell us a little about the plumbing issue and we’ll be in touch.</p>
          </div>
          <div className="contact-details">
            <div className="contact-detail">
              <span className="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              </span>
              <div className="contact-detail-copy">
                <span>Email</span>
                <a href="mailto:contact@orbitzplumbingservice.com">contact@orbitzplumbingservice.com</a>
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M7 3h3l1.5 4-2 1.5a15 15 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 5 5a2 2 0 0 1 2-2Z" />
                </svg>
              </span>
              <div className="contact-detail-copy">
                <span>Phone</span>
                <a href="tel:+18443457758">+1 844 345 7758</a>
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
                  <circle cx="12" cy="10" r="2.2" />
                </svg>
              </span>
              <div className="contact-detail-copy">
                <span>Address</span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=1810+E+Main+St+Richmond+Virginia+23219"
                  target="_blank"
                  rel="noreferrer"
                >
                  1810 E Main St<br />Richmond, Virginia 23219
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="brand footer-brand" href="#">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 42 42" fill="none">
                <path d="M21 4.5C16.2 11.4 10 17.1 10 24a11 11 0 0 0 22 0c0-6.9-6.2-12.6-11-19.5Z" />
                <path d="M16.5 25.5a4.5 4.5 0 0 0 4.5 4.5" />
              </svg>
            </span>
            <span className="brand-name">Orbitz <small>Plumbing Service</small></span>
          </a>
          <p>Reliable plumbing help for everyday life.</p>
          <span className="copyright">© Orbitz Plumbing Service</span>
        </div>
      </footer>
    </main>
  );
}

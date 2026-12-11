import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import founderPortrait from "./assets/founder-portrait.png";
import mdimage from "./assets/mdimage.jpeg";
import gopalImage from "./assets/gopal.png";
import harveyImage from "./assets/harvey-cat.png";
import sathiImage from "./assets/sathi.jpg";
import prathamImage from "./assets/pratham.png";

const photos = {
  executive: mdimage,
  executiveTwo:
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=85",
  executiveThree:
    "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=85",
  executiveFour:
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=85",
  building:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
  buildingTwo:
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
  city:
    "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1000&q=85",
  skyline:
    "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1000&q=85",
  meeting:
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85",
  office:
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=85",
};

const team = [
  {
    name: "Pratham Sharma",
    title: "Director",
    image: prathamImage,
    tag: "Institutional Strategy",
    bio: "Pratham partners with leadership teams to turn ambitious plans into clear priorities, disciplined execution, and enduring enterprise value.",
  },
  {
    name: "Sathi Devanand",
    title: "Director",
    image: sathiImage,
    tag: "Governance & Risk",
    bio: "Sathi helps organizations strengthen governance, build resilient operating models, and make confident decisions through complexity.",
  },
  {
    name: "Gopal Banka",
    title: "Debt Syndication & IPO Readiness",
    image: gopalImage,
    tag: "Fundraising",
    bio: "Most founders can build a product. Far fewer can sit across from a banker or an investor and negotiate the capital that changes everything.",
  },
  {
    name: "Harvey",
    title: "Chief Happiness Officer",
    image: harveyImage,
    tag: "Firm Culture",
    bio: "He has no CA, no CS, no MBA. He has never read a single forensic audit report. And yet he has the lowest stress levels in the entire firm.",
  },
];

const sectors = [
  {
    title: "Banking & Financial Services",
    url: "https://northropindia.com/industry/banking-financial-services",
    description:
      "Forensic credit reviews, RBI regulatory readiness, and asset-quality diligence for NBFCs and institutional lenders.",
  },
  {
    title: "Manufacturing & Industrials",
    url: "https://northropindia.com/industry/manufacturing-industrials",
    description:
      "Working capital optimisation, plant cost controls, and commercial scale-up frameworks for multi-unit manufacturers.",
  },
  {
    title: "Real Estate & Infrastructure",
    url: "https://northropindia.com/industry/real-estate-infrastructure",
    description:
      "Project SPV structuring, escrow monitoring, and RERA/lender compliance for commercial and urban developments.",
  },
  {
    title: "Non-Profit & Grant Advisory",
    url: "https://northropindia.com/industry/non-profit-grant-advisory",
    description:
      "Independent CSR utilisation audits, beneficiary verification, and grant governance for foundations and NGOs.",
  },
  {
    title: "Energy & Utilities",
    url: "https://northropindia.com/industry/energy-utilities",
    description:
      "Tariff modelling, capital project assurance, and enterprise risk registers for power generation and renewables.",
  },
  {
    title: "Textiles & Consumer",
    url: "https://northropindia.com/industry/textiles-consumer",
    description:
      "Export margin analytics, supply-chain controls, and distributor governance for consumer and apparel enterprises.",
  },
];

const pillars = [
  {
    title: "Institutional Strategy",
    url: "https://northropindia.com/pillars/corporate-strategy",
    description: "Lead firms and teams to set goals, grow, and win.",
    image: photos.meeting,
  },
  {
    title: "Capital Advisory",
    url: "https://northropindia.com/pillars/capital-advisory",
    description: "Use funds well to help firms grow and keep value.",
    image: photos.building,
  },
  {
    title: "Risk Governance",
    url: "https://northropindia.com/pillars/risk-governance",
    description: "Keep risk low; help all teams work well each day.",
    image: photos.buildingTwo,
  },
  {
    title: "Financial Controls",
    url: "https://northropindia.com/pillars/financial-controls",
    description: "Keep each book and cost clear; track cash each day.",
    image: photos.office,
  },
  {
    title: "M&A Integration",
    url: "https://northropindia.com/pillars/ma-integration",
    description: "Join teams; keep deals on track; hold value for all.",
    image: photos.city,
  },
  {
    title: "Global Tax Structuring",
    url: "https://northropindia.com/pillars/global-tax-structuring",
    description: "Plan tax well to keep firms in line and grow.",
    image: photos.skyline,
  },
  {
    title: "Digital Sovereignty",
    url: "https://northropindia.com/pillars/digital-sovereignty",
    description: "Strengthen digital infrastructure, data governance, and technology risk.",
    image: photos.executive,
  },
  {
    title: "IPO Readiness",
    url: "https://northropindia.com/pillars/ipo-readiness",
    description: "Prepare governance, reporting, and controls for public markets.",
    image: photos.meeting,
  },
];

const heroStrips = [
  { image: photos.executiveFour, className: "strip-one" },
  { image: photos.executiveTwo, className: "strip-two" },
  { image: photos.building, className: "strip-three" },
  { image: photos.executiveThree, className: "strip-four" },
  { image: photos.executive, className: "strip-five" },
  { image: photos.buildingTwo, className: "strip-six" },
];

function Arrow({ direction = "right" }) {
  return <span aria-hidden="true">{direction === "left" ? "←" : "→"}</span>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Northrop home">
        NORTHROP
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
      </button>
      <nav className={menuOpen ? "main-nav is-open" : "main-nav"}>
        <a href="#insights" onClick={() => setMenuOpen(false)}>Insights</a>
        <a href="#pillars" onClick={() => setMenuOpen(false)}>What we do <span className="nav-chevron">⌄</span></a>
        <a className="active" href="#home" onClick={() => setMenuOpen(false)}>Who we are</a>
        <a href="#vision" onClick={() => setMenuOpen(false)}>Digital</a>
        <a href="#footer" onClick={() => setMenuOpen(false)}>Contact</a>
      </nav>
      <div className="header-actions">
        <a className="social-square" href="#footer" aria-label="LinkedIn">in</a>
        <a className="social-square mail-square" href="mailto:hello@northrop.in" aria-label="Email Northrop">✉</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-main">
        <div className="hero-copy">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            Who we are <span>•</span> Institutional conviction
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            We do not follow
            <br /> the benchmark.
            <br /> We <em>become it.</em>
          </motion.h1>
          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
          >
            Northrop is a management consulting firm built on a single
            conviction: every enterprise we touch must become the benchmark. We
            do not engineer improvement. We engineer dominance.
          </motion.p>
          <motion.div
            className="hero-links"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <a className="button button-gold" href="#pillars">Explore our approach <Arrow /></a>
            <a className="text-link" href="#leadership">Read full profile <Arrow /></a>
          </motion.div>
        </div>
        <div className="hero-gallery" aria-label="Leadership and corporate architecture">
          {heroStrips.map((strip, index) => (
            <motion.div
              className={`hero-strip ${strip.className}`}
              key={strip.className}
              initial={{ opacity: 0, y: index % 2 === 0 ? -90 : 90 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <img src={strip.image} alt="" />
            </motion.div>
          ))}
        </div>
      </div>
      <div className="expertise-strip">
        <a href="#pillars">
          <strong>Institutional Strategy</strong>
          <span>Building category-defining enterprises</span>
        </a>
        <a href="#pillars">
          <strong>Governance &amp; Risk</strong>
          <span>Frameworks for resilience and scale</span>
        </a>
        <a href="#pillars">
          <strong>Leadership &amp; Execution</strong>
          <span>From conviction to institutional performance</span>
        </a>
      </div>
    </section>
  );
}

function Leadership() {
  const leader = team[3];

  return (
    <section className="leadership section-light" id="leadership">
      <div className="leadership-feature">
        <motion.div
          className="leadership-intro"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow light-eyebrow"><span className="gold-rule" /> Firm Leadership</p>
          <h2>The Architect<br />of Scale</h2>
          <p className="intro-subtitle">Leadership that blends institutional rigour with entrepreneurial conviction.</p>
          <span className="short-rule" />
        </motion.div>
        <div className="leader-photo-wrap">
          <motion.a
            className="leader-photo"
            href="https://northropindia.com/md-profile"
            aria-label="Read Ashish Chaudhary's full profile"
            initial={{ opacity: 0, clipPath: "polygon(23% 0, 23% 0, 0% 100%, 0% 100%)" }}
            animate={{ opacity: 1, clipPath: "polygon(23% 0, 100% 0, 77% 100%, 0% 100%)" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={founderPortrait} alt="Northrop management leader" />
          </motion.a>
          <span className="leader-photo-accent" aria-hidden="true" />
        </div>
        <motion.article
          className="leader-bio"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <h3>Ashish Chaudhary</h3>
          <p className="leader-title">Founder &amp; Managing Director</p>
          <p className="leader-company">Northrop Management Private Limited</p>
          <span className="short-rule leader-bio-rule" />
          <p className="bio-copy">
            Ashish Chaudhary is the Founder and Managing Director of Northrop
            Management Private Limited, an advisory firm built around
            assurance, transaction, and risk consulting for businesses,
            financial institutions, investors, and infrastructure stakeholders
            across India.
          </p>
          <a className="button button-gold" href="https://northropindia.com/md-profile">Read full story <Arrow /></a>
        </motion.article>
      </div>

      <div className="team-selector" aria-label="Leadership team">
        {team.slice(0, 3).map((member) => (
          <div className="team-person" key={member.name}>
            <img src={member.image} alt="" />
            <span className="team-name">{member.name}</span>
            <span className="team-title">{member.title}</span>
          </div>
        ))}
      </div>
      <motion.article
        className="selected-profile"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
      >
        <img src={leader.image} alt="" />
        <div className="selected-profile-copy">
          <div className="profile-labels">
            <span className="tag">{leader.tag}</span>
            <span className="team-title">{leader.title}</span>
          </div>
          <h3>{leader.name}</h3>
          <p>{leader.bio}</p>
        </div>
        <a className="button button-outline" href="#footer">Read full profile <Arrow /></a>
      </motion.article>
    </section>
  );
}

function Vision() {
  return (
    <>
      <section className="vision section-light" id="vision">
        <div className="vision-copy">
          <p className="eyebrow light-eyebrow"><span className="gold-rule" /> Institutional Horizon</p>
          <h2>Our vision is to see Indian enterprises lead the Fortune 500, not follow it.</h2>
          <span className="short-rule" />
          <p>
            We identify and eliminate the structural constraints, governance
            gaps, capital inefficiencies, and execution barriers that prevent
            companies from reaching global scale.
          </p>
        </div>
        <div className="vision-image">
          <div className="vision-image-shadow" />
          <img className="vision-main-image" src={photos.building} alt="Glass skyscrapers viewed from below" />
          <div className="vision-image-card">
            <img src={photos.city} alt="City skyline at dusk" />
          </div>
        </div>
      </section>

      <section className="client-profile section-light" id="insights">
        <div className="client-heading">
          <div>
            <p className="eyebrow light-eyebrow">Institutional Trust</p>
            <h2>Strategic Client Profile</h2>
            <p>Sector-spanning partnerships with industry leaders, founders,<br className="desktop-break" /> and institutions driving long-term value.</p>
          </div>
          <p className="client-note">Serving the caliber of<br /> global industry <span className="short-rule" /></p>
        </div>
        <div className="sector-grid">
          {sectors.map((sector) => (
            <article className="sector-card" key={sector.title}>
              <a className="sector-card-link" href={sector.url} aria-label={`Explore ${sector.title}`} />
              <h3>{sector.title}</h3>
              <p>{sector.description}</p>
              <div className="sector-actions">
                <a href={sector.url}>Explore sector</a>
                <a href="mailto:hello@northrop.in">Consult</a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function Pillars() {
  const [active, setActive] = useState(3);
  const [paused, setPaused] = useState(false);
  const [stageWidth, setStageWidth] = useState(1316);
  const [viewportWidth, setViewportWidth] = useState(window.innerWidth);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia("(max-width: 767.9px)").matches);
  const stageRef = useRef(null);
  const scale = Math.min(1, stageWidth / 1316);
  const visibleDistance = isMobile ? 0 : viewportWidth < 1100 ? 1 : 2;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const resizeObserver = new ResizeObserver(() => {
      setStageWidth(stage.clientWidth);
    });
    resizeObserver.observe(stage);
    setStageWidth(stage.clientWidth);

    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    const updateResponsiveState = () => {
      setViewportWidth(window.innerWidth);
      setIsMobile(window.matchMedia("(max-width: 767.9px)").matches);
    };
    window.addEventListener("resize", updateResponsiveState);
    return () => window.removeEventListener("resize", updateResponsiveState);
  }, []);

  useEffect(() => {
    if (paused) return undefined;
    const advanceTimer = window.setTimeout(() => {
      setActive((current) => (current + 1) % pillars.length);
    }, 3800);
    return () => window.clearTimeout(advanceTimer);
  }, [active, paused]);

  const move = (amount) => {
    setActive((current) => (current + amount + pillars.length) % pillars.length);
  };

  const getDistance = (index) => {
    const raw = index - active;
    return ((raw + pillars.length / 2 + pillars.length) % pillars.length) - pillars.length / 2;
  };

  return (
    <section className="pillars-section" id="pillars">
      <div className="pillars-heading">
        <p className="eyebrow light-eyebrow">Institutional Engine</p>
        <h2>The Eight Pillars of Scale.</h2>
        <p>Precision <span>|</span> Protocol <span>|</span> Performance</p>
      </div>
      <div ref={stageRef} className="pillar-stage" style={{ height: `${isMobile ? 390 : 480 * scale}px` }} onTouchStart={(event) => { event.currentTarget.dataset.touchX = event.touches[0].clientX; }} onTouchEnd={(event) => {
        const startX = Number(event.currentTarget.dataset.touchX || 0);
        const delta = event.changedTouches[0].clientX - startX;
        if (Math.abs(delta) > 40) move(delta < 0 ? 1 : -1);
      }}>
        {pillars.map((pillar, index) => {
          const distance = getDistance(index);
          const isActive = distance === 0;
          const position = Math.abs(distance);
          const isHidden = position > visibleDistance;
          const width = isMobile
            ? Math.min(stageWidth, 320)
            : (isActive ? 340 : 220) * scale;
          const height = isMobile
            ? 390
            : (isActive ? 450 : position === 1 ? 280 : 340) * scale;
          const centerOffset = position === 0 ? 0 : (position === 1 ? 304 : 304 + (position - 1) * 244) * scale * Math.sign(distance);
          return (
            <motion.a
              className={`pillar-card ${isActive ? "pillar-active" : ""}`}
              key={pillar.title}
              href={pillar.url}
              aria-label={`Explore ${pillar.title}`}
              aria-hidden={isHidden}
              tabIndex={isHidden ? -1 : undefined}
              style={{ pointerEvents: isHidden ? "none" : "auto" }}
              animate={{
                x: centerOffset - width / 2,
                y: "-50%",
                width,
                height,
                opacity: isHidden ? 0 : position === 2 ? 0.94 : 1,
              }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={pillar.image} alt="" />
              <motion.h3
                className="pillar-card-title"
                animate={{ opacity: isActive ? 0 : 1, y: isActive ? 8 : 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden={isActive}
              >
                {pillar.title}
              </motion.h3>
              <motion.div
                className="pillar-detail"
                animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 8 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{ pointerEvents: isActive ? "auto" : "none" }}
                aria-hidden={!isActive}
              >
                <h3>{pillar.title}</h3>
                <span>{pillar.description}</span>
              </motion.div>
            </motion.a>
          );
        })}
      </div>
      <div className="pillar-controls">
        <div className="control-buttons">
          <button className="control-button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play carousel" : "Pause carousel"}>
            {paused ? "▶" : "Ⅱ"}
          </button>
          <button className="control-button" onClick={() => move(-1)} aria-label="Previous pillar"><Arrow direction="left" /></button>
          <button className="control-button" onClick={() => move(1)} aria-label="Next pillar"><Arrow /></button>
        </div>
        <span className="pillar-counter" aria-live="polite">
          {String(active + 1).padStart(2, "0")} / {String(pillars.length).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
}

function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event) => {
    event.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer className="site-footer" id="footer">
      <div className="footer-main">
        <div className="footer-about">
          <a className="footer-brand" href="#home">
            <span className="brand-mark" aria-hidden="true">
              <i /><i /><i /><i /><i /><i /><i /><i /><i />
            </span>
            <span><strong>NORTHROP</strong><small>Management Private Limited</small></span>
          </a>
          <p>Northrop Management is a leading provider of financial reporting, corporate governance, forensic, due diligence, and management consulting services across India.</p>
        </div>
        <div className="footer-column">
          <h3>Important links</h3>
          <a href="#home">Home</a>
          <a href="#insights">Insights</a>
          <a href="#vision">About us</a>
          <a href="#leadership">Careers</a>
          <a href="mailto:hello@northrop.in">Contact us</a>
        </div>
        <div className="footer-column">
          <h3>Support</h3>
          <a href="#home">Who We Are</a>
          <a href="#leadership">Managing Director Profile</a>
          <a href="#footer">Privacy Policy</a>
        </div>
        <div className="footer-newsletter">
          <h3>Newsletter</h3>
          <form onSubmit={handleSubscribe}>
            <label className="sr-only" htmlFor="newsletter-name">Your name</label>
            <input id="newsletter-name" name="name" placeholder="Your Name" required />
            <label className="sr-only" htmlFor="newsletter-email">Your email</label>
            <input id="newsletter-email" name="email" placeholder="Your Email" type="email" required />
            <button type="submit">{subscribed ? "Thank you for subscribing" : "Subscribe"}</button>
          </form>
          <h3 className="connect-heading">Connect</h3>
          <div className="social-links">
            <a href="#footer" aria-label="LinkedIn">in</a>
            <a href="#footer" aria-label="Facebook">f</a>
            <a href="#footer" aria-label="Instagram">◎</a>
            <a href="#footer" aria-label="X">x</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Northrop Management Private Limited. All rights reserved.</p>
        <div>
          <a href="#footer">Privacy Policy</a>
          <a href="#footer">Terms of Use</a>
          <a href="#footer">Sitemap</a>
          <a className="back-to-top" href="#home" aria-label="Back to top">↑</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Leadership />
        <Vision />
        <Pillars />
      </main>
      <Footer />
    </>
  );
}

import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sparkles,
  Sun,
  Wrench,
  X,
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "AirSense 2.0",
    summary:
      "An air quality web app powered by real sensor readings, with forecasts that help make the next decision clearer.",
    detail:
      "Fixed a forecast-expiry bug while keeping validation thresholds unchanged and the message to users clear about needing newer readings.",
    status: "Deployed on Render",
    tags: ["Python", "Flask", "Machine learning", "Render"],
    categories: ["AI & ML", "Web apps"],
    icon: Cpu,
    accent: "violet",
    link: "https://github.com/asvibes/AirSense-2.0",
  },
  {
    number: "02",
    name: "Florisha",
    summary:
      "A plant-care companion that identifies plants, suggests care, and gives every plant a place in its own journal.",
    detail: "Built around a thoughtful plant-care flow with secure sign-in.",
    status: "May – June 2026",
    tags: ["Python", "Flask", "PostgreSQL", "PlantNet API", "Gemini"],
    categories: ["AI & ML", "Web apps"],
    icon: Sparkles,
    accent: "pink",
  },
  {
    number: "03",
    name: "Explora",
    summary:
      "An outdoor discovery journal powered by locally hosted language models, designed to be curious without pretending to know everything.",
    detail:
      "Testing answers against a ground-truth dataset, with uncertainty and wildlife safety built into the experience.",
    status: "In progress",
    tags: ["Python", "Ollama", "Gemma", "Evaluation"],
    categories: ["AI & ML", "In progress"],
    icon: Sparkles,
    accent: "blue",
  },
  {
    number: "04",
    name: "ProjectIQ",
    summary:
      "A backend that brings project information together and extracts requirements and facts from business documents.",
    detail: "Structured around dependable APIs, data models, and tested behavior.",
    status: "In progress",
    tags: ["Python", "FastAPI", "SQLAlchemy", "REST APIs", "pytest"],
    categories: ["Web apps", "In progress"],
    icon: Database,
    accent: "amber",
  },
];

const skillGroups = [
  { icon: Code2, label: "Languages", detail: "Python · C · SQL" },
  { icon: Database, label: "Backend & data", detail: "Flask · FastAPI · SQLAlchemy · PostgreSQL · MySQL · REST APIs" },
  { icon: Cpu, label: "AI & ML", detail: "LLMs · Ollama · Gemma · Prompt engineering · Model evaluation · NLP" },
  { icon: Wrench, label: "Tools", detail: "Git · GitHub · VS Code · pytest · Render" },
];

const certifications = [
  "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
  "Oracle Cloud Infrastructure Certified Architect Associate",
  "Microsoft Certified: Azure AI Fundamentals",
  "Microsoft Certified: Azure Fundamentals",
];

export default function Home() {
  const [lightMode, setLightMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = lightMode ? "light" : "dark";
    return () => {
      delete document.documentElement.dataset.theme;
    };
  }, [lightMode]);

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <nav className="topbar" aria-label="Main navigation">
        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#toolkit" onClick={closeMenu}>Toolkit</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>
        <div className="nav-actions">
          <button
            className="icon-button theme-button"
            type="button"
            onClick={() => setLightMode((current) => !current)}
            aria-label={`Switch to ${lightMode ? "dark" : "light"} theme`}
            title={`Switch to ${lightMode ? "dark" : "light"} theme`}
          >
            {lightMode ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <a className="nav-contact" href="#contact">Let’s talk <ArrowUpRight size={15} /></a>
          <button
            className="icon-button menu-button"
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-copy" data-reveal>
            <div className="eyebrow"><span className="status-dot" /> COMPUTER SCIENCE · AI &amp; ML</div>
            <h1 id="hero-title">Curiosity,<br />with <span className="gradient-word">code.</span></h1>
            <p className="hero-intro">
              Hi, I’m <strong>Shreya</strong> — a CS student building thoughtful Python apps and putting AI to practical use.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <ArrowDownRight size={17} /></a>
              <a className="social-link" href="https://github.com/asvibes" target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={13} /></a>
              <a className="social-link" href="https://www.linkedin.com/in/shreya-das-834b34368/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} /></a>
            </div>
          </div>
          <div className="hero-index"><span>01</span><span className="index-line" /><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></div>
        </section>

        <section className="work-section section-wrap" id="work" aria-labelledby="work-title">
          <div className="section-heading" data-reveal>
            <div>
              <p className="section-kicker">A FEW THINGS I’VE BEEN MAKING</p>
              <h2 id="work-title">Selected work<span className="heading-period">.</span></h2>
            </div>
            <span className="section-count">({String(projects.length).padStart(2, "0")})</span>
          </div>
          <div className="project-toolbar" data-reveal>
            <span className="project-hint">FOUR EXPERIMENTS. ONE PRACTICAL MINDSET.</span>
          </div>
          <div className="project-grid" aria-live="polite">
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <article className={`project-card accent-${project.accent}`} key={project.name} data-reveal>
                  <div className="project-topline">
                    <span className="project-number">{project.number} / 04</span>
                    <span className={`project-status ${project.status === "In progress" ? "status-progress" : ""}`}><span />{project.status}</span>
                  </div>
                  <div className="project-glyph"><Icon size={24} strokeWidth={1.5} /></div>
                  <h3>{project.name}</h3>
                  <p className="project-summary">{project.summary}</p>
                  <p className="project-detail">{project.detail}</p>
                  <div className="tag-list" aria-label="Technologies">
                    {project.tags.map((tag) => <span className="tech-tag" key={tag}>{tag}</span>)}
                  </div>
                  <div className="project-bottom">
                    {project.link ? (
                      <a className="project-link" href={project.link} target="_blank" rel="noreferrer">View source <ArrowUpRight size={15} /></a>
                    ) : <span className="project-link project-link-muted">A work in progress <span aria-hidden="true">↗</span></span>}
                    <span className="card-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="toolkit-section section-wrap" id="toolkit" aria-labelledby="toolkit-title">
          <div className="section-heading" data-reveal>
            <div><p className="section-kicker">TOOLS I THINK WITH</p><h2 id="toolkit-title">The toolkit<span className="heading-period">.</span></h2></div>
            <p className="heading-aside">A growing stack, picked up one<br />curious question at a time.</p>
          </div>
          <div className="skills-list">
            {skillGroups.map(({ icon: Icon, label, detail }, index) => (
              <div className="skill-row" key={label} data-reveal>
                <span className="skill-index">0{index + 1}</span>
                <span className="skill-icon"><Icon size={19} strokeWidth={1.7} /></span>
                <h3>{label}</h3>
                <p>{detail}</p>
                <ArrowRight className="skill-arrow" size={17} aria-hidden="true" />
              </div>
            ))}
          </div>
        </section>

        <section className="about-section section-wrap" id="about" aria-labelledby="about-title">
          <div className="about-copy" data-reveal>
            <p className="section-kicker">A LITTLE CONTEXT</p>
            <h2 id="about-title">Learning by<br />making<span className="heading-period">.</span></h2>
            <p className="about-lede">I’m drawn to the space where solid engineering meets genuinely useful AI.</p>
            <p className="about-body">Right now, I’m studying Computer Science and Engineering with a focus on AI &amp; ML at Chandigarh University. I like building things, testing assumptions, and making the edges a little more thoughtful.</p>
          </div>
          <div className="education-card" data-reveal>
            <div className="education-card-top"><GraduationCap size={20} /><span>EDUCATION</span><span className="education-year">2025 — NOW</span></div>
            <h3>B.Tech in Computer Science<br />&amp; Engineering <span>(AI &amp; ML)</span></h3>
            <p className="school-name">Chandigarh University, Lucknow</p>
            <div className="cgpa-row"><span>Current CGPA</span><strong>8.69<span> / 10</span></strong></div>
            <div className="cgpa-track"><span /></div>
            <div className="cert-heading"><span>CERTIFICATIONS</span><span>04</span></div>
            <ul className="cert-list">
              {certifications.map((cert) => <li key={cert}><Check size={14} /><span>{cert}</span></li>)}
            </ul>
            <div className="cert-heading"><span>COMMUNITY &amp; ACTIVITIES</span><span>02</span></div>
            <ul className="cert-list">
              <li><Check size={14} /><span>Smart India Hackathon (SIH) — Participant</span></li>
              <li><Check size={14} /><span>Hacktoberfest — Completed</span></li>
            </ul>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-inner" data-reveal>
            <div className="contact-orbit" aria-hidden="true"><span /></div>
            <div className="contact-copy">
              <p className="section-kicker">HAVE SOMETHING IN MIND?</p>
              <h2 id="contact-title">Let’s make<br />something <span className="gradient-word">useful.</span></h2>
              <p>I’m looking for a software engineering internship and always happy to talk about a good idea.</p>
              <a className="button button-primary contact-cta" href="mailto:shreyaarush2015@gmail.com">Say hello <ArrowUpRight size={17} /></a>
            </div>
            <div className="contact-links">
              <a href="mailto:shreyaarush2015@gmail.com"><Mail size={17} /><span>shreyaarush2015@gmail.com</span><ArrowUpRight size={14} /></a>
              <a href="https://www.linkedin.com/in/shreya-das-834b34368/" target="_blank" rel="noreferrer"><Linkedin size={17} /><span>Connect on LinkedIn</span><ArrowUpRight size={14} /></a>
              <a href="https://github.com/asvibes" target="_blank" rel="noreferrer"><Github size={17} /><span>Explore GitHub</span><ArrowUpRight size={14} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="back-top" href="#home">Back to top <ArrowUpRight size={14} /></a>
      </footer>
      <a className="floating-mail" href="mailto:shreyaarush2015@gmail.com" aria-label="Email Shreya"><Mail size={18} /><span>Say hello</span></a>
      <span className="sr-only"><ExternalLink /></span>
    </div>
  );
}

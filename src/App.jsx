import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  FiArrowUpRight,
  FiDownload,
  FiMail,
  FiMenu,
  FiX,
  FiArrowDown,
  FiArrowUp,
  FiMaximize2,
} from "react-icons/fi";
import { profile, projects, skills } from "./data";
import "./App.css";

const base = import.meta.env.BASE_URL;
const sections = [
  ["About", "about"],
  ["Projects", "work"],
  ["Skills", "skills"],
  ["Education", "education"],
  ["Contact", "contact"],
];
const filters = ["All", "AI / ML", "Data Analytics", "Development"];

function External({ href, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}
function Socials() {
  return (
    <div className="socials">
      <External href={profile.github} aria-label="GitHub profile">
        <FaGithub />
      </External>
      <External href={profile.linkedin} aria-label="LinkedIn profile">
        <FaLinkedin />
      </External>
      <a href={"mailto:" + profile.email} aria-label="Email">
        <FiMail />
      </a>
    </div>
  );
}
function Tags({ items }) {
  return (
    <div className="tags">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}
function SectionTitle({ label, title, children }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
      {children && <p className="section-description">{children}</p>}
    </div>
  );
}
const coverTitles = {
  visionfind: "VisionFind",
  ecommerce: "Customer Intelligence",
  airbnb: "Airbnb Price Predictor",
  synthesia: "Synthesia",
  writing: "Adaptive Writing",
  cancer: "Cancer Risk Prediction",
  inventory: "SupplyChainSync",
};
function ProjectCover({ project: p }) {
  // All seven thumbnails are original code-drawn covers, not application screenshots.
  if (p.id === "synthesia")
    return (
      <div className="music-cover" aria-hidden="true">
        <div className="record"></div>
        <div className="sound">
          {Array.from({ length: 7 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
        <strong>Synthesia</strong>
      </div>
    );
  const art = {
    visionfind: (
      <div className="fashion-art">
        <div className="fashion-sheet fashion-back" />
        <div className="fashion-sheet fashion-front">
          <span className="shirt" />
          <span className="fashion-line" />
        </div>
        <span className="scan-corner tl" />
        <span className="scan-corner tr" />
        <span className="scan-corner bl" />
        <span className="scan-corner br" />
        <span className="search-lens" />
      </div>
    ),
    ecommerce: (
      <div className="analytics-art">
        <div className="chart-board">
          <span className="chart-grid" />
          <div className="bars">
            {[35, 60, 48, 81, 100].map((h, i) => (
              <span key={i} style={{ height: h + "%" }} />
            ))}
          </div>
          <span className="chart-spark" />
        </div>
        <div className="analytics-dot dot-one" />
        <div className="analytics-dot dot-two" />
      </div>
    ),
    airbnb: (
      <div className="house-art">
        <div className="house-shadow" />
        <div className="house-body">
          <span className="house-window" />
          <span className="house-door" />
        </div>
        <div className="house-roof" />
        <div className="price-coin">$</div>
      </div>
    ),
    writing: (
      <div className="writing-art">
        <div className="paper paper-back" />
        <div className="paper paper-front">
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={"paper-line line-" + i} />
          ))}
        </div>
        <span className="edit-pencil" />
        <span className="writing-check">✓</span>
      </div>
    ),
    cancer: (
      <div className="dna-art">
        <div className="bio-orbit" />
        <div className="helix">
          {Array.from({ length: 9 }, (_, i) => (
            <span
              key={i}
              style={{
                "--shift": Math.round(19 * Math.cos(i * 0.82)) + "%",
                "--twist": Math.round(27 * Math.sin(i * 0.82)) + "deg",
              }}
            />
          ))}
        </div>
        <div className="bio-dot bio-dot-one" />
        <div className="bio-dot bio-dot-two" />
      </div>
    ),
    inventory: (
      <div className="inventory-art">
        <div className="box-stack">
          <span className="parcel parcel-a" />
          <span className="parcel parcel-b" />
          <span className="parcel parcel-c" />
        </div>
        <span className="logistics-arrow">↔</span>
        <span className="parcel parcel-small" />
      </div>
    ),
  }[p.id];
  return (
    <div className={"concept-cover cover-" + p.id} aria-hidden="true">
      <div className="cover-halo" />
      {art}
      <strong>{coverTitles[p.id]}</strong>
    </div>
  );
}
function ProjectCard({ project: p, onPreview }) {
  return (
    <article className="project-card">
      <div className="project-media">
        <button
          className="image-button"
          aria-label={"Enlarge " + p.name + " visual"}
          onClick={() => onPreview(p)}
        >
          <ProjectCover project={p} />
          <span className="expand">
            <FiMaximize2 />
          </span>
        </button>
      </div>
      <p className="media-caption">{p.caption}</p>
      <div className="project-content">
        <div className="project-meta">
          <span>{p.categories.join(" · ")}</span>
          <span>{p.year}</span>
        </div>
        <h3>{p.name}</h3>
        <p className="tagline">{p.tagline}</p>
        <p className="description">{p.description}</p>
        <ul className="highlights">
          {p.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <div className="metrics">
          {p.metrics.map(([value, label]) => (
            <div key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
        {p.note && <p className="project-note">{p.note}</p>}
        <Tags items={p.tech} />
        <div className="project-links">
          <External href={p.repo} aria-label={p.name + " source code"}>
            <FaGithub /> Source code <FiArrowUpRight className="tiny-arrow" />
          </External>
          {p.demo && (
            <External
              href={p.demo}
              aria-label={p.name + " live demo"}
              className="demo"
            >
              Live demo <FiArrowUpRight />
            </External>
          )}
        </div>
      </div>
    </article>
  );
}
export default function App() {
  const [filter, setFilter] = useState("All");
  const [menu, setMenu] = useState(false);
  const [preview, setPreview] = useState(null);
  const modal = useRef(null);
  useEffect(() => {
    const dlg = modal.current;
    if (preview && dlg && !dlg.open) dlg.showModal();
    if (!preview && dlg?.open) dlg.close();
  }, [preview]);
  const shown = projects.filter(
    (p) => filter === "All" || p.categories.includes(filter),
  );
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header className="header">
        <nav className="container navigation" aria-label="Main navigation">
          <a className="logo" href="#home" aria-label="Home">
            sg<span>.</span>
          </a>
          <button
            className="menu-toggle"
            aria-label={menu ? "Close navigation" : "Open navigation"}
            aria-expanded={menu}
            aria-controls="navigation-links"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <FiX /> : <FiMenu />}
          </button>
          <div
            className={"nav-links " + (menu ? "open" : "")}
            id="navigation-links"
          >
            {sections.map(([name, id]) => (
              <a href={"#" + id} key={id} onClick={() => setMenu(false)}>
                {name}
              </a>
            ))}
            <a
              className="nav-resume"
              href={base + "resume.pdf"}
              download="Sivaranjani_Ganapathy_Resume.pdf"
              onClick={() => setMenu(false)}
            >
              Resume <FiDownload />
            </a>
          </div>
        </nav>
      </header>
      <main id="main" className="container">
        <section id="home" className="hero">
          <div className="hero-main">
            <div className="hero-copy">
              <p className="eyebrow hello">
                <span></span> HELLO, WORLD. I'M
              </p>
              <h1>
                Sivaranjani
                <br />
                Ganapathy<span>.</span>
              </h1>
              <h2>Curiosity. Technology. Impact.</h2>
              <p className="hero-description">
                A Computer Science and Business Systems student passionate about
                learning, building intelligent solutions and turning ideas into
                meaningful experiences.
              </p>
              <p className="hero-note">
                Driven by questions. Inspired by possibilities.
              </p>
              <div className="actions">
                <a className="button primary" href="#work">
                  Explore my work <FiArrowUpRight />
                </a>
                <a
                  className="button secondary"
                  href={base + "resume.pdf"}
                  download="Sivaranjani_Ganapathy_Resume.pdf"
                >
                  Download resume <FiDownload />
                </a>
              </div>
              <Socials />
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="orbit orbit-one"></div>
              <div className="orbit orbit-two"></div>
              <div className="infinity">∞</div>
              <div className="art-label">The art of always learning</div>
            </div>
          </div>
          <div className="stats">
            <div>
              <strong>{String(projects.length).padStart(2, "0")}</strong>
              <span>Projects</span>
            </div>
            <div>
              <strong>CSBS</strong>
              <span>Engineering</span>
            </div>
            <div>
              <strong className="infinite-stat">∞</strong>
              <span>Curiosity</span>
            </div>
            <a
              className="scroll-link"
              href="#about"
              aria-label="Scroll to about"
            >
              <FiArrowDown />
            </a>
          </div>
        </section>
        <section id="about" className="section">
          <SectionTitle
            label="01 / Behind the code"
            title="More than a line of code."
          />
          <div className="about-grid">
            <div className="about-copy">
              <p>
                I'm a Computer Science and Business Systems undergraduate at
                SASTRA Deemed University who enjoys understanding how things
                work, why they matter and how they can be made better.
              </p>
              <p>
                From developing web applications to building intelligent systems
                and finding stories hidden in data, I enjoy connecting
                technology with real-world needs. I'm especially drawn to AI and
                machine learning, and I bring a business perspective to the
                problems I explore.
              </p>
            </div>
            <blockquote>
              <span className="quote-mark">“</span>I may not know everything
              yet, but there's always something new I'm willing to learn.
              <span className="quote-credit">
                — A mindset I carry into every project
              </span>
            </blockquote>
          </div>
        </section>
        <section id="work" className="section">
          <SectionTitle
            label="02 / Projects"
            title="From what if, to what works."
          >
            Ideas explored, challenges embraced and solutions brought to life.
          </SectionTitle>
          <div className="filter-bar">
            <div className="filters" aria-label="Filter projects">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  className={filter === f ? "selected" : ""}
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
            <span className="result-count" aria-live="polite">
              {shown.length} {shown.length === 1 ? "project" : "projects"}
            </span>
          </div>
          <div className="project-grid">
            {shown.map((p) => (
              <ProjectCard key={p.id} project={p} onPreview={setPreview} />
            ))}
          </div>
        </section>
        <section id="skills" className="section">
          <SectionTitle
            label="03 / My toolkit"
            title="Different tools. Endless possibilities."
          >
            The languages, technologies and ways of thinking that help me turn
            curiosity into creation.
          </SectionTitle>
          <div className="skills-grid">
            {skills.map(([category, title, items]) => (
              <article className="skill-card" key={category}>
                <p className="skill-category">{category}</p>
                <h3>{title}</h3>
                <Tags items={items} />
              </article>
            ))}
          </div>
        </section>
        <section id="education" className="section">
          <SectionTitle
            label="04 / The journey"
            title="Learning is a lifelong thing."
          />
          <div className="journey-grid">
            <div className="journey-card">
              <p className="eyebrow">Education</p>
              <div className="timeline-item">
                <span>2023 – 2027</span>
                <h3>SASTRA Deemed University</h3>
                <p>B.Tech — Computer Science &amp; Business Systems</p>
                <p>CGPA: 7.7 / 10</p>
              </div>
              <div className="timeline-item">
                <span>2023</span>
                <h3>Class XII · CBSE</h3>
                <p>Dr. G. S. Kalyanasundaram Memorial School · 83.2%</p>
              </div>
              <div className="timeline-item">
                <span>2021</span>
                <h3>Class X · CBSE</h3>
                <p>Dr. G. S. Kalyanasundaram Memorial School · 94.8%</p>
              </div>
            </div>
            <div className="journey-card">
              <p className="eyebrow">Beyond the classroom</p>
              <div className="timeline-item">
                <span>2024 – 2025</span>
                <h3>Content Writer</h3>
                <p>Daksh Creative Media, SASTRA</p>
              </div>
              <div className="timeline-item">
                <span>2023 – Present</span>
                <h3>NSS Volunteer</h3>
                <p>National Service Scheme, SASTRA</p>
              </div>
            </div>
          </div>
        </section>
        <section id="contact" className="section contact">
          <SectionTitle
            label="05 / Say hello"
            title="Good things begin with a conversation."
          >
            Whether it's an opportunity, an interesting idea, a collaboration or
            simply a hello, I'd love to hear from you.
          </SectionTitle>
          <div className="actions">
            <a className="button primary" href={"mailto:" + profile.email}>
              Let's connect <FiArrowUpRight />
            </a>
            <a
              className="button secondary"
              href={base + "resume.pdf"}
              download="Sivaranjani_Ganapathy_Resume.pdf"
            >
              Download resume <FiDownload />
            </a>
          </div>
          <a className="contact-email" href={"mailto:" + profile.email}>
            {profile.email}
          </a>
          <Socials />
        </section>
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <span className="footer-infinity">∞</span>
            <h2>Never done learning.</h2>
            <p>Because curiosity has no finish line.</p>
          </div>
          <a className="back-top" href="#home" aria-label="Back to top">
            <FiArrowUp />
          </a>
          <small>© 2026 Sivaranjani Ganapathy · Built with curiosity.</small>
        </div>
      </footer>
      <dialog
        className="preview"
        ref={modal}
        onClose={() => setPreview(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setPreview(null);
        }}
        aria-label={
          preview ? preview.name + " project visual" : "Project visual"
        }
      >
        {preview && (
          <div className="preview-inner">
            <div className="preview-top">
              <h2>{preview.name}</h2>
              <button aria-label="Close image" onClick={() => setPreview(null)}>
                <FiX />
              </button>
            </div>
            <div className="dialog-cover">
              <ProjectCover project={preview} />
            </div>
            <p>{preview.caption}</p>
          </div>
        )}
      </dialog>
    </>
  );
}

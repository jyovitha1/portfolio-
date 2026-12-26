import { useEffect, useState } from 'react'
import { portfolioData as data } from './data'
import './App.css'

const ArrowUpRight = () => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M5 15 15 5M7 5h8v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const Sun = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
)

const Moon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M20.5 14.1A8.5 8.5 0 0 1 9.9 3.5a8.5 8.5 0 1 0 10.6 10.6Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
  </svg>
)

function SectionHeading({ children }) {
  return (
    <div className="section-heading">
      <span />
      <h2>{children}</h2>
    </div>
  )
}

function App() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <div className="site">
      <header className="header">
        <a className="brand" href="#top" aria-label={data.name}>
          PP
        </a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
          {data.nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-button" type="button" onClick={() => setDark((value) => !value)} aria-label="Toggle color theme">
            {dark ? <Sun /> : <Moon />}
          </button>
          <button className={menuOpen ? 'menu-button active' : 'menu-button'} type="button" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle menu" aria-expanded={menuOpen}>
            <span /><span />
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section" id="top">
          <div className="hero-copy">
            <p className="eyebrow">{data.hero.eyebrow}</p>
            <h1>{data.name}</h1>
            <p className="hero-description">{data.hero.description}</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">Projects <ArrowUpRight /></a>
              <a className="button secondary" href={`mailto:${data.email}`}>Email <ArrowUpRight /></a>
            </div>
          </div>
          <div className="hero-orb" aria-hidden="true">
            <div className="orb-inner">AI</div>
          </div>
        </section>

        <section className="section" id="about">
          <SectionHeading>{data.about.title}</SectionHeading>
          <div className="about-grid">
            <p className="about-lead">{data.about.paragraphs[0]}</p>
            <div className="about-detail">
              {data.about.paragraphs.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <SectionHeading>{data.projects.title}</SectionHeading>
          <div className="projects-grid">
            {data.projects.items.map((project, index) => (
              <article className="project-card" key={project.name}>
                <div className="project-index">0{index + 1}</div>
                <h3>{project.name}</h3>
                {project.status && <p className="project-status">{project.status}</p>}
                <p className="project-description">{project.description}</p>
                <div className="tags">
                  {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
                {project.code && (
                  <a className="text-link" href={project.code} target="_blank" rel="noreferrer">
                    {data.ui.viewCode} <ArrowUpRight />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="skills">
          <SectionHeading>{data.skills.title}</SectionHeading>
          <div className="skills-list">
            {data.skills.items.map((skill) => <span key={skill}>{skill}</span>)}
          </div>
          <div className="learning">
            <p>{data.skills.learningTitle}</p>
            {data.skills.learning.map((item) => <span key={item}>{item}</span>)}
          </div>
        </section>

        <section className="section" id="achievements">
          <SectionHeading>{data.achievements.title}</SectionHeading>
          <div className="achievement-list">
            {data.achievements.items.map((achievement, index) => (
              <article key={achievement}>
                <span>0{index + 1}</span>
                <p>{achievement}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="education">
          <SectionHeading>{data.education.title}</SectionHeading>
          <div className="education-list">
            {data.education.items.map((item) => (
              <article className="education-row" key={`${item.degree}-${item.period}`}>
                <div>
                  <h3>{item.degree}</h3>
                  <p>{item.institution}</p>
                </div>
                <div className="education-meta">
                  <span>{item.period}</span>
                  <span>{item.detail}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <SectionHeading>{data.contact.title}</SectionHeading>
          <p className="contact-lead">{data.contact.description}</p>
          <div className="contact-links">
            <a href={`mailto:${data.email}`}><span>{data.ui.email}</span>{data.email}<ArrowUpRight /></a>
            <a href={data.github} target="_blank" rel="noreferrer"><span>{data.ui.github}</span>jyovitha1<ArrowUpRight /></a>
            <a href={data.linkedin} target="_blank" rel="noreferrer"><span>{data.ui.linkedin}</span>pavani-pamuluri<ArrowUpRight /></a>
          </div>
        </section>
      </main>

      <footer>
        <span>{data.name}</span>
        <span>{data.location}</span>
      </footer>
    </div>
  )
}

export default App

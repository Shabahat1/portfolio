import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Sun,
  Terminal,
  X,
} from 'lucide-react'
import { profile as p, sections, experience, training } from './content'
import { Portrait } from './Portrait'
import { Projects, Shell, Skills } from './Interactive'
import { useJourney, useMedia } from './motion'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/jetbrains-mono'
import './style.css'
const Scene = lazy(() => import('./Scene'))
class SceneBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}
function Role({ reduced }: { reduced: boolean }) {
  const [value, set] = useState(p.roles[0])
  useEffect(() => {
    if (reduced) return
    let i = 0,
      n = p.roles[0].length,
      back = true
    function tick() {
      if (document.hidden || document.getElementById('home')?.classList.contains('paused')) {
        timer = window.setTimeout(tick, 550)
        return
      }
      n += back ? -1 : 1
      set(p.roles[i].slice(0, n))
      if (n === 0) {
        i = (i + 1) % p.roles.length
        back = false
      } else if (n === p.roles[i].length) back = true
      timer = window.setTimeout(tick, back && n === p.roles[i].length ? 3600 : back ? 38 : 73)
    }
    let timer = window.setTimeout(tick, 4400)
    return () => clearTimeout(timer)
  }, [reduced])
  return (
    <div className="role">
      <span className="sr-only">{p.roles.join(', ')}</span>
      <span aria-hidden="true">
        <b>&gt;_</b> {reduced ? p.roles[0] : value}
        <i />
      </span>
    </div>
  )
}
function LocalTime() {
  const now = () =>
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Karachi',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date())
  const [time, set] = useState(now)
  useEffect(() => {
    const t = setInterval(() => set(now()), 10000)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="location">
      <MapPin size={16} /> {p.location} <span>{time} PKT</span>
    </div>
  )
}
function Socials() {
  return (
    <div className="socials flex items-center">
      <a href={p.github} target="_blank" rel="noreferrer" aria-label="GitHub">
        <Github />
      </a>
      <a href={p.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <Linkedin />
      </a>
      <a href={'mailto:' + p.email} aria-label="Email">
        <Mail />
      </a>
    </div>
  )
}
function CV() {
  return (
    <a href={p.cv} download className="btn secondary">
      <Download size={18} />
      Download CV
    </a>
  )
}
function Heading({ id, title }: { id: number; title: string }) {
  return (
    <div data-reveal>
      <div className="kicker line">
        0{id} / {sections[id]}
      </div>
      <h2>
        {title}
        <span>.</span>
      </h2>
    </div>
  )
}
function Contact() {
  const [status, set] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(p.email)
      set('Email copied')
    } catch {
      set('Select the address to copy it manually')
    }
    setTimeout(() => set(''), 3000)
  }
  return (
    <section id="contact" className="wrap contact">
      <Heading id={5} title="Let’s talk" />
      <p>Have a security role, research question or project in mind?</p>
      <div className="flex items-center gap-3 mail">
        <a href={'mailto:' + p.email}>{p.email}</a>
        <button className="icon" aria-label="Copy email" onClick={copy}>
          {status === 'Email copied' ? <Check /> : <Copy />}
        </button>
      </div>
      <div className="copy-status" aria-live="polite">
        {status}
      </div>
      <div className="actions flex flex-wrap gap-4">
        <a className="btn primary" href={'mailto:' + p.email}>
          Email me <ArrowUpRight size={18} />
        </a>
        <CV />
      </div>
      <footer className="flex items-center justify-between">
        <Socials />
        <a href="#home" className="inline-link">
          Back to top <ArrowUp size={17} />
        </a>
      </footer>
    </section>
  )
}

function App() {
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const desktop = useMedia('(min-width: 901px) and (pointer:fine)')
  const active = useJourney(reduced)
  const [menu, setMenu] = useState(false)
  const [shell, openShell] = useState(false)
  const [light, toggle] = useState(() => {
    try {
      return (localStorage.getItem('theme') || import.meta.env.VITE_THEME) === 'light'
    } catch {
      return false
    }
  })
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), reduced ? 0 : 650)
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(false)
      if (e.key === '`' && !document.querySelector('dialog[open]')) {
        e.preventDefault()
        openShell(true)
      }
    }
    window.addEventListener('keydown', key)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', key)
    }
  }, [reduced])
  useEffect(() => {
    document.documentElement.dataset.theme = light ? 'light' : 'dark'
    try {
      localStorage.setItem('theme', light ? 'light' : 'dark')
    } catch {
      /* Storage may be disabled. */
    }
  }, [light])
  return (
    <>
      <a className="skip" href="#about">
        Skip intro
      </a>
      <div className={'loader ' + (ready ? 'ready' : '')} aria-hidden="true">
        <Terminal /> Initializing secure connection...
      </div>
      <div className="cursor" />
      <div className="noise" />
      <div className="space" aria-hidden="true">
        {desktop && !reduced && ready && (
          <SceneBoundary>
            <Suspense fallback={null}>
              <Scene light={light} />
            </Suspense>
          </SceneBoundary>
        )}
      </div>
      <header>
        <div className="wrap bar flex items-center justify-between">
          <a className="brand" href="#home" onClick={() => setMenu(false)}>
            <img width="40" height="42" alt="" src={import.meta.env.BASE_URL + 'mark.svg'} />
            Shabahat<span>.</span>
          </a>
          <nav className={menu ? 'open' : ''} id="navigation" aria-label="Main">
            {sections.map((s, i) => (
              <a
                key={s}
                href={'#' + s.toLowerCase()}
                aria-current={active === i ? 'location' : undefined}
                onClick={() => setMenu(false)}
              >
                {s}
              </a>
            ))}
          </nav>
          <div className="tools flex items-center">
            <button
              className="icon"
              aria-label="Open terminal"
              title="Terminal (backtick)"
              onClick={() => {
                setMenu(false)
                openShell(true)
              }}
            >
              <Terminal />
            </button>
            <button
              className="icon"
              aria-label={light ? 'Use dark theme' : 'Use light green theme'}
              onClick={() => toggle((v) => !v)}
            >
              {light ? <Moon /> : <Sun />}
            </button>
            <a href="#contact" className="talk" onClick={() => setMenu(false)}>
              Let's talk <ArrowUpRight size={16} />
            </a>
            <button
              className="icon hamburger"
              aria-label="Toggle navigation"
              aria-expanded={menu}
              aria-controls="navigation"
              onClick={() => setMenu((v) => !v)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <div className="progress" />
      </header>
      <aside className="rail" aria-label="Section progress">
        {sections.map((s, i) => (
          <a
            key={s}
            href={'#' + s.toLowerCase()}
            aria-label={s}
            aria-current={active === i ? 'location' : undefined}
          >
            <span>{s}</span>
          </a>
        ))}
      </aside>
      <main>
        <section id="home">
          <div className="wrap hero">
            <div className="hero-copy">
              <div className="line kicker">{p.name}</div>
              <h1>
                {p.headline[0]}
                <br />
                <span>{p.headline[1]}</span>
              </h1>
              <Role reduced={reduced} />
              <div className="actions flex gap-4">
                <a className="btn primary" href="#projects">
                  View projects <ArrowDown size={19} />
                </a>
                <CV />
              </div>
            </div>
            <Portrait />
            <div className="hero-bottom">
              <Socials />
              <a className="scroll" href="#about">
                <i />
                Scroll to explore
              </a>
              <LocalTime />
            </div>
          </div>
        </section>
        <section className="wrap block-section" id="about">
          <Heading id={1} title="About me" />
          <div className="about glass grid md:grid-cols-2 gap-9" data-reveal>
            <div>
              <p>{p.bio}</p>
              <p>{p.focus}</p>
            </div>
            <div>
              <GraduationCap size={31} />
              <h3>{p.degree}</h3>
              <p>{p.university}</p>
              <small>{p.graduation}</small>
            </div>
          </div>
          <div className="learning">
            <b>Currently learning</b>
            <div>
              <span>{p.learning.join('   /   ')}</span>
            </div>
          </div>
        </section>
        <section className="wrap block-section" id="skills">
          <Heading id={2} title="Skill set" />
          <Skills />
        </section>
        <section className="wrap block-section" id="projects">
          <Heading id={3} title="Selected projects" />
          <Projects />
        </section>
        <section className="wrap block-section" id="experience">
          <Heading id={4} title="Experience & training" />
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="timeline">
              {experience.map(([date, title, place, info]) => (
                <article className="event" key={date}>
                  <small>{date}</small>
                  <h3>{title}</h3>
                  <strong>{place}</strong>
                  <p>{info}</p>
                </article>
              ))}
            </div>
            <div className="badges" data-reveal>
              {training.map(([name, issuer, url]) => (
                <a href={url} target="_blank" rel="noreferrer" key={name}>
                  <Award />
                  <span>
                    {name}
                    <small>{issuer}</small>
                  </span>
                  <ArrowUpRight size={18} />
                </a>
              ))}
            </div>
          </div>
        </section>
        <Contact />
      </main>
      {shell && <Shell close={() => openShell(false)} />}
    </>
  )
}
createRoot(document.getElementById('root')!).render(<App />)

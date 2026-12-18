import { useEffect, useRef, useState, type ReactNode, type PointerEvent } from 'react'
import {
  ArrowUpRight,
  X,
  ShieldCheck,
  Radar,
  Terminal,
  ScanLine,
  Globe,
  BrainCircuit,
  Crosshair,
  Shield,
  Code2,
} from 'lucide-react'
import { profile, skills, projects, type Project, labs } from './content'

function Popup({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    d.showModal()
    return () => d.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={close}
      data-lenis-prevent=""
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div className="panel">
        <button className="close icon" aria-label="Close" onClick={close}>
          <X size={21} />
        </button>
        {children}
      </div>
    </dialog>
  )
}

const groups = [Crosshair, Shield, BrainCircuit, Code2]
export function Skills() {
  const [id, setId] = useState(0)
  const [node, setNode] = useState(0)
  const list = skills[id].items
  const Icon = groups[id]
  return (
    <div className="skills-grid" data-reveal>
      <div>
        <div className="tabs flex flex-wrap gap-2">
          {skills.map(({ group }, i) => (
            <button
              key={group}
              aria-pressed={i === id}
              onClick={() => {
                setId(i)
                setNode(0)
              }}
            >
              {group}
            </button>
          ))}
        </div>
        <div className="explain" aria-live="polite">
          <h3>{list[node][0]}</h3>
          <p>{list[node][1]}</p>
        </div>
        <a className="inline-link" href={labs} target="_blank" rel="noreferrer">
          Explore my CTF labs <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="orbit">
        {[0, 1, 2].map((i) => (
          <i className={'ellipse orbit-' + i} key={i} />
        ))}
        <div className="orb">
          <Icon size={42} strokeWidth={1.5} />
        </div>
        {list.map(([name, tip], i) => (
          <button
            key={name}
            className={'planet p' + i}
            aria-pressed={i === node}
            onFocus={() => setNode(i)}
            onPointerEnter={() => setNode(i)}
            onClick={() => setNode(i)}
          >
            {name}
            <span role="tooltip">{tip}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
const icons = [ShieldCheck, Radar, Terminal, ScanLine, Globe, BrainCircuit]
function tilt(e: PointerEvent<HTMLButtonElement>) {
  if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const el = e.currentTarget,
    // Measure the stable wrapper so the tilt cannot feed back into its own input.
    r = el.parentElement!.getBoundingClientRect()
  const x = (e.clientX - r.x) / r.width - 0.5,
    y = (e.clientY - r.y) / r.height - 0.5
  el.style.transform = `perspective(850px) rotateX(${-y * 11}deg) rotateY(${x * 11}deg) translateZ(7px)`
}
export function Projects() {
  const [current, set] = useState<Project | null>(null)
  return (
    <>
      <div className="projects-grid grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((p, i) => {
          const Icon = icons[i]
          return (
            <div key={p.title} data-reveal>
              <button
                className="project glass"
                onPointerMove={tilt}
                onPointerLeave={(e) => (e.currentTarget.style.transform = '')}
                onClick={() => set(p)}
              >
                <span className="flex items-center justify-between">
                  <Icon size={32} strokeWidth={1.5} />
                  <ArrowUpRight size={22} />
                </span>
                <span className="kicker">{p.category}</span>
                <strong>{p.title}</strong>
                <span>{p.summary}</span>
              </button>
            </div>
          )
        })}
      </div>
      {current && (
        <Popup title={current.title} close={() => set(null)}>
          <div className="kicker">{current.category}</div>
          <h3>{current.title}</h3>
          <div className="tags flex flex-wrap gap-2">
            {current.tools.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <h4>Problem</h4>
          <p>{current.problem}</p>
          <h4>Approach</h4>
          <p>{current.approach}</p>
          <h4>Outcome</h4>
          <p>{current.result}</p>
          {current.severity && (
            <figure className="severity">
              <figcaption>
                <strong>12 findings</strong> · Severity levels represented
              </figcaption>
              <ul>
                {current.severity.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </figure>
          )}
          <a
            className="inline-link mt-6"
            href={current.link || profile.github}
            target="_blank"
            rel="noreferrer"
          >
            {current.action || 'View GitHub profile'} <ArrowUpRight size={17} />
          </a>
        </Popup>
      )}
    </>
  )
}

const responses: Record<string, string> = {
  help: 'whoami · skills · projects · contact · sudo hire-me · clear',
  whoami: [profile.name, ...profile.roles, profile.location].join(' / '),
  skills: skills.map((s) => s.group + ' → ' + s.items.map((i) => i[0]).join(', ')).join('\n'),
  projects: projects.map((p, i) => `0${i + 1}  ${p.title}`).join('\n'),
  contact: [profile.email, profile.github, profile.linkedin].join('\n'),
  'sudo hire-me': 'Access granted. Let’s discuss your project.',
}
export function Shell({ close }: { close: () => void }) {
  const [entries, set] = useState<string[]>([])
  const [index, setIndex] = useState(0)
  const [input, type] = useState('')
  const field = useRef<HTMLInputElement>(null)
  useEffect(() => {
    field.current?.focus()
    field.current?.scrollIntoView({ block: 'nearest' })
  }, [entries])
  return (
    <Popup title="Portfolio terminal" close={close}>
      <div className="kicker flex gap-3 items-center">
        <Terminal size={18} /> Portfolio terminal
      </div>
      <div className="shell">
        <p>
          Type <b>help</b> for commands. Press Esc to exit.
        </p>
        <div aria-live="polite">
          {entries.map((cmd, i) => (
            <div key={i}>
              <b>└─$</b> {cmd}
              <div>
                {Object.hasOwn(responses, cmd) ? responses[cmd] : 'Unknown command. Try help.'}
                {['sudo hire-me', 'contact'].includes(cmd) && (
                  <a className="block underline" href={'mailto:' + profile.email}>
                    Send an email ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
        <form
          className="mt-4"
          onSubmit={(e) => {
            e.preventDefault()
            const cmd = input.trim().toLowerCase()
            if (!cmd) return
            const next = cmd === 'clear' ? [] : [...entries.slice(-49), cmd]
            set(next)
            type('')
            setIndex(next.length)
          }}
        >
          <b>┌──(shabahat㉿kali)-[~]</b>
          <label className="flex gap-2">
            <b>└─$</b>
            <input
              ref={field}
              autoComplete="off"
              spellCheck={false}
              aria-label="Terminal command"
              maxLength={100}
              value={input}
              onChange={(e) => type(e.target.value)}
              onKeyDown={(e) => {
                if (!['ArrowUp', 'ArrowDown'].includes(e.key)) return
                e.preventDefault()
                const n = Math.max(0, Math.min(entries.length, index + (e.key === 'ArrowUp' ? -1 : 1)))
                setIndex(n)
                type(entries[n] || '')
              }}
            />
          </label>
        </form>
      </div>
    </Popup>
  )
}

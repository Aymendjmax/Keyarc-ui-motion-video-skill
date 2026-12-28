import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Check, Copy, DownloadSimple, List, Moon, Plus, SpeakerHigh, SpeakerSlash, Sun, X } from '@phosphor-icons/react'
import { GlassButton } from './components/liquid-glass/glass-button'
import { VB, PATH } from './mark'
import { GITHUB, PLATFORMS, REPO, SLUG, T, command, type Lang, type PlatformId } from './data'

type S = (typeof T)[Lang]
const NAV = ['film', 'how', 'install', 'faq'] as const
const Icon = ({ svg }: { svg: string }) => <span className="ico" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />
const Logo = () => <a className="logo title-2" href="#top" dir="ltr"><svg width="28" height="24" viewBox={VB} fill="currentColor" aria-hidden="true"><path d={PATH} /></svg>Keyarc</a>
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Muted loop that plays only while on screen. */
function Clip({ name }: { name: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    if (still()) return
    const v = ref.current!
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.4 })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  return <video ref={ref} className="media" src={`./media/${name}.mp4`} poster={`./media/${name}.jpg`} muted loop playsInline preload="none" aria-hidden="true" />
}

function Film({ s }: { s: S }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [sound, setSound] = useState(false)
  useEffect(() => {
    const v = ref.current!
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause()
      else if (!still()) v.play().catch(() => {})
    }, { threshold: 0.25 })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  const toggle = () => {
    const v = ref.current!
    v.muted = sound
    if (!sound) v.currentTime = 0
    v.play().catch(() => {})
    setSound(!sound)
  }
  return (
    <figure id="film" className="film">
      <video ref={ref} className="media" src="./media/film.mp4" poster="./media/poster.jpg" muted loop playsInline preload="none" controls={sound} />
      <figcaption>
        <span className="caption-2">{s.caption}</span>
        <GlassButton size="sm" onClick={toggle} icon={sound ? <SpeakerSlash size={18} /> : <SpeakerHigh size={18} />} iconPosition="start">{sound ? s.soundOff : s.soundOn}</GlassButton>
      </figcaption>
    </figure>
  )
}

function Command({ s, platform }: { s: S; platform: PlatformId }) {
  const [copied, setCopied] = useState('')
  const [failed, setFailed] = useState(false)
  if (platform === 'web') {
    return <div className="cmd-box"><a className="download button-md" href="./keyarc.zip" download><DownloadSimple size={20} />{s.webCmd}</a><small className="caption-2">{s.webNote}</small></div>
  }
  const text = command(platform)
  const done = copied === text
  const copy = () => navigator.clipboard.writeText(text).then(() => { setCopied(text); setFailed(false) }, () => setFailed(true))
  return (
    <div className="cmd-box">
      <div className="cmd" dir="ltr">
        <code>{text}</code>
        <GlassButton size="sm" onClick={copy} aria-label={s.copy}>{done ? <Check size={20} /> : <Copy size={20} />}</GlassButton>
      </div>
      <small className="caption-2" role="status">{done ? s.copied : failed ? <span>Ctrl + C</span> : s.free}</small>
    </div>
  )
}

export function App() {
  const [lang, setLang] = useState<Lang>('ar')
  const [light, setLight] = useState(false)
  const [open, setOpen] = useState(false)
  const [platform, setPlatform] = useState<PlatformId>('claude-code')
  const [stars, setStars] = useState<number | null>(null)
  const [current, setCurrent] = useState('')
  const s = T[lang]

  useEffect(() => {
    setLight(document.documentElement.dataset.theme === 'light')
    fetch(`https://api.github.com/repos/${SLUG}`).then((r) => r.json()).then((j) => typeof j.stargazers_count === 'number' && setStars(j.stargazers_count)).catch(() => {})
    const spy = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setCurrent(e.target.id)), { rootMargin: '-40% 0px -55% 0px' })
    NAV.forEach((id) => spy.observe(document.getElementById(id)!))
    return () => spy.disconnect()
  }, [])

  // Reveals and the word by word tagline. Without JavaScript everything is simply visible.
  useEffect(() => {
    if (still()) return
    const once = (selector: string, rootMargin: string) => {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.remove('wait'); io.unobserve(e.target) } }), { rootMargin })
      document.querySelectorAll(selector).forEach((el) => { if (el.getBoundingClientRect().top > innerHeight * 0.75) { el.classList.add('wait'); io.observe(el) } })
      return io
    }
    const a = once('.reveal', '0px 0px -10% 0px')
    const b = once('.word', '0px 0px -30% 0px')
    return () => { a.disconnect(); b.disconnect() }
  }, [lang])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = T[lang].dir
  }, [lang])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [open])

  const flip = () => {
    const theme = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* private mode */ }
    setLight(!light)
  }
  const links = NAV.map((id, i) => (
    <a key={id} href={`#${id}`} className="title-4" aria-current={current === id} style={{ '--i': i } as CSSProperties} onClick={() => setOpen(false)}>{s.nav[id]}</a>
  ))

  return (
    <div id="top">
      <a className="skip button-sm" href="#main">{s.skip}</a>
      <header>
        <nav className="bar">
          <Logo />
          <div className="links">{links}</div>
          <a className="tool caption-3" href={REPO} aria-label="GitHub" dir="ltr"><Icon svg={GITHUB} />{stars}</a>
          <button type="button" className="tool theme" onClick={flip} aria-label={s.theme} aria-pressed={light}><Sun size={20} /><Moon size={20} /></button>
          <button type="button" className="tool lang button-xs" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{s.other}</button>
          <button type="button" className="tool burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? s.close : s.menu}>{open ? <X size={20} /> : <List size={20} />}</button>
        </nav>
        <div className={open ? 'sheet open' : 'sheet'}>
          {links}
          <button type="button" className="title-4" style={{ '--i': NAV.length } as CSSProperties} onClick={() => { setLang(lang === 'ar' ? 'en' : 'ar'); setOpen(false) }}>{s.other}</button>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <h1>{s.h1[0]}<br />{s.h1[1]}</h1>
          <p className="lead">{s.sub}</p>
          <Command s={s} platform="claude-code" />
          <Film s={s} />
        </section>

        <section className="reveal split">
          <h2>{s.problemHead}</h2>
          <p className="lead">{s.problem}</p>
        </section>

        <section className="tagline">
          <p>{s.tagline.map((line, l) => <span key={lang + l} className="line">{line.split(' ').map((w, i) => <span key={i} className="word" style={{ '--i': i } as CSSProperties}>{w} </span>)}</span>)}</p>
        </section>

        <section>
          <h2 className="reveal">{s.benHead}</h2>
          {s.benefits.map(([title, text], i) => (
            <article key={title} className="benefit reveal">
              <Clip name={`c${i + 1}`} />
              <div><h3>{title}</h3><p className="lead">{text}</p></div>
            </article>
          ))}
        </section>

        <section id="how" className="reveal">
          <h2>{s.stepsHead}</h2>
          <ol>{s.steps.map(([title, text]) => <li key={title}><h3>{title}</h3><p className="lead">{text}</p></li>)}</ol>
        </section>

        <section id="install" className="reveal">
          <h2>{s.installHead}</h2>
          <div className="platforms" role="radiogroup" aria-label={s.installHead} dir="ltr">
            {PLATFORMS.map((p) => (
              <button key={p.id} type="button" role="radio" className="title-5" aria-checked={p.id === platform} onClick={() => setPlatform(p.id)}><Icon svg={p.icon} />{p.name}</button>
            ))}
          </div>
          <Command s={s} platform={platform} />
          <p className="caption-2 need">{s.need}</p>
        </section>

        <section id="faq" className="reveal">
          <h2>{s.faqHead}</h2>
          {s.faqs.map(([q, a]) => <details key={q} name="faq"><summary className="title-2">{q}<Plus size={20} /></summary><p className="lead">{a}</p></details>)}
        </section>

        <section className="reveal final">
          <h2>{s.cta}</h2>
          <Command s={s} platform="claude-code" />
        </section>
      </main>

      <footer className="caption-1">
        <Logo />
        <a href={`${REPO}/tree/main/docs`}>{s.docs}</a>
        <a href={`${REPO}/blob/main/LICENSE`}>{s.license}</a>
        <a href="./privacy.html">{s.privacy}</a>
        <a href="https://github.com/Aymendjmax/Resol-ui-motion-sound-skill">Resolui</a>
      </footer>
    </div>
  )
}

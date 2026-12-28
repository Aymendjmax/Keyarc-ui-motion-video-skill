import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { T, type Lang } from './content'
import { REPO, SLUG } from './config'
import { CommandBar } from './ui/CommandBar'
import { Faq, Steps } from './ui/Accordions'
import { Header } from './ui/Header'
import { Install } from './ui/Install'
import { Player } from './ui/Player'
import { Logo, still } from './ui/common'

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

export function App() {
  const [lang, setLang] = useState<Lang>('ar')
  const [light, setLight] = useState(false)
  const [stars, setStars] = useState<number | null>(null)
  const s = T[lang]

  useEffect(() => {
    setLight(document.documentElement.dataset.theme === 'light')
    fetch(`https://api.github.com/repos/${SLUG}`).then((r) => r.json()).then((j) => typeof j.stargazers_count === 'number' && setStars(j.stargazers_count)).catch(() => {})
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
  const flip = () => {
    const theme = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* private mode */ }
    setLight(!light)
  }
  return (
    <div id="top">
      <a className="skip button-sm" href="#main">{s.skip}</a>
      <Header s={s} stars={stars} light={light} onTheme={flip} onLang={() => setLang(lang === 'ar' ? 'en' : 'ar')} />

      <main id="main">
        <section className="hero">
          <h1>{s.h1[0]}<br />{s.h1[1]}</h1>
          <p className="lead">{s.sub}</p>
          <CommandBar s={s} />
          <figure id="film" className="film">
            <Player s={s} light={light} />
            <figcaption>{s.caption}</figcaption>
          </figure>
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
          <Steps key={lang} s={s} />
        </section>

        <section id="install" className="reveal">
          <h2>{s.installHead}</h2>
          <Install s={s} />
        </section>

        <section id="faq" className="reveal">
          <h2>{s.faqHead}</h2>
          <Faq key={lang} s={s} />
        </section>

        <section className="reveal final">
          <h2>{s.cta}</h2>
          <CommandBar s={s} />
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

import { useEffect, useRef, useState } from 'react'
import { Clapperboard, CircleHelp, Copy, Download, Eye, Fingerprint, Home, Pause, Play, Route, ShieldCheck, TerminalSquare, Timer } from 'lucide-react'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from './components/liquid-glass/glass-accordion'
import { GlassButton } from './components/liquid-glass/glass-button'
import { GlassCard } from './components/liquid-glass/glass-card'
import { GlassCarousel, GlassCarouselControls, GlassCarouselIndicators, GlassCarouselItem, GlassCarouselNext, GlassCarouselPrevious, GlassCarouselSlides } from './components/liquid-glass/glass-carousel'
import { GlassCounter } from './components/liquid-glass/glass-counter'
import { GlassTabBar } from './components/liquid-glass/glass-tab-bar'
import { GlassToaster, toast } from './components/liquid-glass/glass-toast'
import { RangeSlider } from './components/liquid-glass/controls/RangeSlider'
import { Scene } from './Scene'
import { VB, PATH } from './mark'
import { GITHUB, PLATFORMS, REPO, SLUG, T, command, type Lang, type PlatformId } from './data'

const Icon = ({ svg }: { svg: string }) => <span className="ico" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />
const Logo = () => <a className="logo" href="#home" dir="ltr"><svg width="30" height="26" viewBox={VB} fill="currentColor" aria-hidden="true"><path d={PATH} /></svg>Keyarc</a>
const SECTIONS = ['home', 'install', 'how', 'faq'] as const
type Section = (typeof SECTIONS)[number]
const go = (id: string) => document.getElementById(id)?.scrollIntoView()

function Install({ s }: { s: (typeof T)[Lang] }) {
  const [platform, setPlatform] = useState<PlatformId>('claude-code')
  const text = command(platform)
  const copy = () => navigator.clipboard.writeText(text).then(() => toast.success(s.copied), () => {})
  return (
    <GlassCard className="install">
      <div className="chips" role="radiogroup" aria-label={s.install} dir="ltr">
        {PLATFORMS.map((p) => (
          <button key={p.id} type="button" role="radio" aria-checked={p.id === platform} onClick={() => setPlatform(p.id)}>
            <Icon svg={p.icon} />{p.name}
          </button>
        ))}
      </div>
      {platform === 'web' ? (
        <>
          <GlassButton asChild size="lg" material="tinted" className="main"><a href="./keyarc.zip" download><Download size={18} />{s.zip}</a></GlassButton>
          <small>{s.zipNote}</small>
        </>
      ) : (
        <>
          <code dir="ltr">{text}</code>
          <GlassButton size="lg" material="tinted" className="main" icon={<Copy size={18} />} iconPosition="start" onClick={copy}>{s.copy}</GlassButton>
          <small>{s.need}</small>
        </>
      )}
    </GlassCard>
  )
}

function Demo({ s }: { s: (typeof T)[Lang] }) {
  const [frame, setFrame] = useState(62)
  const [playing, setPlaying] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    setPlaying(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(box.current!)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!playing || !visible) return
    const id = setInterval(() => setFrame((f) => (f >= 120 ? 0 : f + 1)), 33)
    return () => clearInterval(id)
  }, [playing, visible])
  const shown = Math.min(frame, 90)
  return (
    <div ref={box} className="demo" dir="ltr">
      <Scene frame={shown} />
      <div className="controls">
        <GlassButton size="sm" aria-label={playing ? s.pause : s.play} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={18} /> : <Play size={18} />}</GlassButton>
        <RangeSlider label={`render(${shown})`} showValue={false} min={0} max={90} value={shown} onChange={(v) => { setPlaying(false); setFrame(v) }} color="#C8F400" theme="dark" />
      </div>
      <small>{s.demo}</small>
    </div>
  )
}

export function App() {
  const [lang, setLang] = useState<Lang>('ar')
  const [stars, setStars] = useState(0)
  const [section, setSection] = useState<Section>('home')
  const s = T[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = T[lang].dir
  }, [lang])
  useEffect(() => {
    fetch(`https://api.github.com/repos/${SLUG}`).then((r) => r.json()).then((j) => setStars(j.stargazers_count ?? 0)).catch(() => {})
    const spy = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setSection(scrollY < 200 ? 'home' : (e.target.id as Section))), { rootMargin: '-45% 0px -50% 0px' })
    SECTIONS.forEach((id) => spy.observe(document.getElementById(id)!))
    // Reveal on scroll. The class is added here, so the page is fully visible without JavaScript.
    const show = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), show.unobserve(e.target))), { rootMargin: '0px 0px -8% 0px' })
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      document.querySelectorAll('.reveal').forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('wait'); show.observe(el) } })
    return () => { spy.disconnect(); show.disconnect() }
  }, [])

  const links = { home: s.home, install: s.install, how: s.how, faq: s.faq }
  const icons = { home: <Home />, install: <TerminalSquare />, how: <Route />, faq: <CircleHelp /> }
  const whyIcons = [Timer, Eye, Fingerprint, ShieldCheck]

  return (
    <div>
      <header>
        <nav className="bar">
          <Logo />
          <div className="links">{SECTIONS.slice(1).map((id) => <a key={id} href={`#${id}`}>{links[id]}</a>)}<a href={`${REPO}/tree/main/docs`}>{s.docs}</a></div>
          <GlassButton asChild size="sm"><a href={REPO} aria-label="GitHub" dir="ltr"><Icon svg={GITHUB} />{stars > 0 && <GlassCounter value={stars} />}</a></GlassButton>
          <GlassButton size="sm" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{s.other}</GlassButton>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <span className="eyebrow">{s.badge.join(' · ')}</span>
          <h1>{s.h1}</h1>
          <p>{s.sub}</p>
          <div id="install"><Install s={s} /></div>
        </section>

        <section className="reveal"><GlassCard className="p-4"><Demo s={s} /></GlassCard></section>

        <section className="reveal">
          <h2>{s.whyHead}</h2>
          <div className="bento">
            {s.why.map(([title, text], i) => { const I = whyIcons[i]; return (
              <GlassCard key={title} className="p-6"><I size={26} color="#C8F400" /><h3>{title}</h3><p>{text}</p></GlassCard>
            ) })}
          </div>
        </section>

        <section id="how" className="reveal">
          <h2>{s.howHead}</h2>
          <div dir="ltr">
            <GlassCarousel key={lang} aria-label={s.howHead} slideSize="min(82cqw, 340px)">
              <GlassCarouselSlides>
                {s.stages.map(([name, text, file], i) => (
                  <GlassCarouselItem key={name}>
                    <div className="slide" dir={s.dir}><b>{i + 1}</b><h3>{name}</h3><p>{text}</p><code dir="ltr">{file}</code></div>
                  </GlassCarouselItem>
                ))}
              </GlassCarouselSlides>
              <GlassCarouselControls><GlassCarouselPrevious /><GlassCarouselIndicators /><GlassCarouselNext /></GlassCarouselControls>
            </GlassCarousel>
          </div>
        </section>

        <section id="faq" className="reveal">
          <h2>{s.faqHead}</h2>
          <GlassAccordion key={lang} variant="tiles" className="faq">
            {s.faqs.map(([q, a]) => (
              <GlassAccordionItem key={q} value={q}><GlassAccordionTrigger>{q}</GlassAccordionTrigger><GlassAccordionContent>{a}</GlassAccordionContent></GlassAccordionItem>
            ))}
          </GlassAccordion>
        </section>

        <section className="reveal final">
          <Clapperboard size={40} />
          <h2>{s.cta}</h2>
          <GlassButton size="lg" material="tinted" className="dark-btn" onClick={() => go('install')}>{s.install}</GlassButton>
        </section>
      </main>

      <footer><Logo /><a href={REPO}>GitHub</a><a href={`${REPO}/tree/main/docs`}>{s.docs}</a><a href="https://github.com/Aymendjmax/Resol-ui-motion-sound-skill">Resolui</a><span>MIT</span></footer>

      <div className="tabbar" dir="ltr">
        <GlassTabBar<Section> aria-label="sections" value={section} onValueChange={(v) => { setSection(v); go(v) }}
          items={SECTIONS.map((value) => ({ value, label: links[value], icon: icons[value] }))} />
      </div>
      <GlassToaster side="top" />
    </div>
  )
}

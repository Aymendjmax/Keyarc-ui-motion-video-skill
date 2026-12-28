import { useEffect, useState } from 'react'
import { ArrowDown, Check, Copy, Menu, Star } from 'lucide-react'
import { GlassTabs } from './components/liquid-glass/glass-tabs'
import { Scene } from './Scene'
import { VB, PATH } from './mark'
import { GITHUB, PLATFORMS, REPO, T, command, type Lang, type PlatformId } from './data'

const Icon = ({ svg }: { svg: string }) => <span className="ico" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />
const Logo = () => (
  <a className="logo" href="#top" dir="ltr">
    <svg width="30" height="26" viewBox={VB} fill="currentColor" aria-hidden="true"><path d={PATH} /></svg>Keyarc
  </a>
)

function Command({ id, s }: { id: PlatformId; s: (typeof T)[Lang] }) {
  const [done, setDone] = useState('')
  const text = command(id)
  return (
    <div className="cmd" dir="ltr">
      <code>{text}</code>
      <button type="button" aria-label={s.copy} onClick={() => navigator.clipboard.writeText(text).then(() => setDone(text), () => {})}>
        {done === text ? <Check size={18} /> : <Copy size={18} />}<span>{done === text ? s.copied : s.copy}</span>
      </button>
    </div>
  )
}

export function App() {
  const [lang, setLang] = useState<Lang>('ar')
  const [frame, setFrame] = useState(62)
  const [platform, setPlatform] = useState<PlatformId>('claude')
  const [stage, setStage] = useState(0)
  const [stars, setStars] = useState<number | null>(null)
  const s = T[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = T[lang].dir
  }, [lang])
  useEffect(() => {
    fetch(REPO.replace('github.com', 'api.github.com/repos'))
      .then((r) => r.json()).then((j) => typeof j.stargazers_count === 'number' && setStars(j.stargazers_count)).catch(() => {})
  }, [])

  const links = <><a href="#how">{s.how}</a><a href="#install">{s.install}</a><a href={`${REPO}/tree/main/docs`}>{s.docs}</a></>
  const [title, text, file] = s.stages[stage]

  return (
    <div id="top">
      <header>
        <nav className="bar">
          <Logo />
          <div className="links">{links}</div>
          <a className="pill stars" href={REPO} aria-label="GitHub stars" dir="ltr"><Icon svg={GITHUB} /><Star size={15} />{stars ?? ''}</a>
          <button className="pill" type="button" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{s.other}</button>
          <a className="pill pri" href="#install">{s.get}</a>
          <details className="burger" onClick={(e) => (e.target as HTMLElement).closest('a') && e.currentTarget.removeAttribute('open')}>
            <summary className="pill" aria-label={s.menu}><Menu size={20} /></summary>
            <div>{links}</div>
          </details>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div>
            <h1>{s.h1}</h1>
            <p>{s.sub}</p>
            <div className="row">
              <a className="btn pri" href="#install">{s.get}<ArrowDown size={18} /></a>
              <a className="btn" href={REPO}><Icon svg={GITHUB} />{s.source}</a>
            </div>
          </div>
          <figure>
            <Scene frame={frame} />
            <figcaption dir="ltr"><input type="range" min="0" max="90" value={frame} aria-label={s.drag} onChange={(e) => setFrame(+e.target.value)} /><code>render({frame})</code></figcaption>
            <small>{s.drag}</small>
          </figure>
        </section>

        <div className="strip">
          <span>{s.works}</span>
          {PLATFORMS.map((p) => (
            <a key={p.id} href="#install" onClick={() => setPlatform(p.id)} dir="ltr"><Icon svg={p.icon} />{p.name}</a>
          ))}
        </div>

        <section id="install">
          <h2>{s.installHead}</h2>
          <div className="tabs" dir="ltr">
            <GlassTabs aria-label={s.install} size="lg" value={platform} onValueChange={setPlatform}
              options={PLATFORMS.map((p) => ({ value: p.id, label: <span><Icon svg={p.icon} />{p.name}</span> }))} />
          </div>
          <Command id={platform} s={s} />
          <small>{platform === 'zip' ? s.zipNote : s.note}</small>
        </section>

        <section id="how">
          <h2>{s.howHead}</h2>
          <div className="track" role="tablist">
            {s.stages.map(([name], i) => (
              <button key={name} type="button" role="tab" aria-selected={i === stage} onClick={() => setStage(i)}><i />{name}</button>
            ))}
          </div>
          <div className="stage" role="tabpanel">
            <div><h3>{title}</h3><p>{text}</p></div>
            <div className="file" dir="ltr"><small>{s.out}</small><code>{file}</code></div>
          </div>
        </section>
      </main>

      <footer>
        <Logo />
        <p>{s.sound}</p>
        <div className="row"><a href={REPO}>GitHub</a><a href={`${REPO}/tree/main/docs`}>{s.docs}</a><a href="https://github.com/Aymendjmax/Resol-ui-motion-sound-skill">Resolui</a><span>MIT</span></div>
      </footer>
    </div>
  )
}

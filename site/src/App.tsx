import { useEffect, useState } from 'react'
import { GlassButton } from './components/liquid-glass/glass-button'
import { GlassCard } from './components/liquid-glass/glass-card'
import { GlassTabs } from './components/liquid-glass/glass-tabs'
import { RangeSlider } from './components/liquid-glass/controls/RangeSlider'
import { VB, PATH } from './mark'
import { T } from './text'

const REPO = 'https://github.com/Aymendjmax/Keyarc-ui-motion-video-skill'
const CLONE = `git clone --filter=blob:none --sparse ${REPO}\ncd Keyarc-ui-motion-video-skill && git sparse-checkout set skill\npython3 install.py `
const FLAGS = { claude: '--platform claude', codex: '--platform codex', antigravity: '--platform antigravity', cursor: '--platform cursor', web: '--zip' }
type Platform = keyof typeof FLAGS
const NAMES: Record<Platform, string> = { claude: 'Claude Code', codex: 'Codex', antigravity: 'Antigravity', cursor: 'Cursor', web: 'claude.ai' }

/** The video is a function of the frame: the ball travels the arc between two keyframes. */
function Scene({ frame }: { frame: number }) {
  const t = frame / 90
  const e = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
  const at = (v: number) => { const u = 1 - v; return [u * u * 110 + 2 * u * v * 150 + v * v * 660, u * u * 260 + 2 * u * v * 30 + v * v * 110] }
  const [x, y] = at(e)
  const r = 10 + 16 * Math.max(0, 1 - e * 1.25)
  return (
    <svg viewBox="0 0 800 340" role="img" aria-label="Keyframe motion along an arc" className="block w-full">
      <defs><filter id="goo"><feGaussianBlur stdDeviation="14" /><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 26 -12" /></filter></defs>
      <path d="M110 260Q150 30 660 110" fill="none" stroke="#EEF3E6" strokeOpacity=".3" strokeDasharray="3 10" />
      <g filter="url(#goo)" fill="#C8F400">
        <circle cx="110" cy="260" r="46" />
        {Array.from({ length: 14 }, (_, i) => { const [cx, cy] = at((e * (i + 1)) / 15); return <circle key={i} cx={cx} cy={cy} r={r} /> })}
        <circle cx={x} cy={y} r={42 + 30 * e} />
      </g>
      <circle cx="660" cy="110" r="78" fill="none" stroke="#C8F400" strokeDasharray="6 8" />
    </svg>
  )
}

export function App() {
  const [lang, setLang] = useState<'ar' | 'en'>('ar')
  const [frame, setFrame] = useState(54)
  const [platform, setPlatform] = useState<Platform>('claude')
  const [copied, setCopied] = useState(false)
  const s = T[lang]
  const command = CLONE + FLAGS[platform]

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  return (
    <>
      <header>
        <GlassCard className="flex items-center gap-2 !rounded-full py-2 ps-5 pe-2">
          <b dir="ltr" className="me-auto flex items-center gap-2 text-xl text-[#C8F400]">
            <svg width="30" height="26" viewBox={VB} fill="currentColor" aria-hidden="true"><path d={PATH} /></svg>Keyarc
          </b>
          <GlassButton onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{lang === 'ar' ? 'English' : 'العربية'}</GlassButton>
          <GlassButton asChild material="tinted" className="bg-[#C8F400] font-bold text-[#0B2420]"><a href="#install">{s.get}</a></GlassButton>
        </GlassCard>
      </header>
      <main>
        <h1>{s.h1}</h1>
        <p>{s.sub}</p>
        <GlassCard live className="p-5">
          <div dir="ltr">
            <Scene frame={frame} />
            <RangeSlider label={`render(${frame})`} showValue={false} min={0} max={90} value={frame} onChange={setFrame} color="#C8F400" theme="dark" size="lg" />
          </div>
        </GlassCard>
        <p className="mt-4">{s.hint}</p>
        <h2 id="install">{s.install}</h2>
        <GlassCard className="p-5">
          <div dir="ltr" className="overflow-x-auto py-2">
            <GlassTabs aria-label={s.install} value={platform} onValueChange={(v) => { setPlatform(v); setCopied(false) }}
              options={(Object.keys(FLAGS) as Platform[]).map((value) => ({ value, label: NAMES[value] }))} />
          </div>
          <pre><code>{command}</code></pre>
          <GlassButton className="mt-3" onClick={() => navigator.clipboard.writeText(command).then(() => setCopied(true), () => {})}>{copied ? s.copied : s.copy}</GlassButton>
        </GlassCard>
        <h2>{s.how}</h2>
        <ol>{s.steps.map(([title, text]) => <li key={title}><b>{title}</b><span>{text}</span></li>)}</ol>
        <h2>{s.soundTitle}</h2>
        <GlassCard className="p-5">
          <p>{s.sound}</p>
          <GlassButton asChild><a href="https://github.com/Aymendjmax/Resol-ui-motion-sound-skill">Resolui</a></GlassButton>
        </GlassCard>
      </main>
      <footer><span>Keyarc, MIT</span><a href={REPO}>GitHub</a></footer>
    </>
  )
}

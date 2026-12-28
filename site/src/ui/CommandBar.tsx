import { useState } from 'react'
import { Check, Copy, DownloadSimple } from '@phosphor-icons/react'
import { GlassButton } from '../components/liquid-glass/glass-button'
import { GlassSelect } from '../components/liquid-glass/glass-select'
import { PROVIDERS, command } from '../config'
import type { Content } from '../content'
import { Icon } from './common'

const options = PROVIDERS.map((p) => ({ value: p.id, label: <span className="option" title={p.name}><Icon svg={p.icon} /><span className="sr-only">{p.name}</span></span> }))

/** Agent picker on the left, a one line command that scrolls, copy on the right. */
export function CommandBar({ s }: { s: Content }) {
  const [id, setId] = useState('any')
  const [copied, setCopied] = useState('')
  const text = command(id)
  const copy = () => navigator.clipboard.writeText(text).then(() => setCopied(text), () => {})
  return (
    <div className="cmd" dir="ltr">
      <div className="pick">
        <GlassSelect className="picker" label={<span className="sr-only">{s.provider}</span>} options={options} value={id} onValueChange={(v) => v && setId(v)} />
        <Icon svg={PROVIDERS.find((p) => p.id === id)!.icon} />
      </div>
      {id === 'web' ? <a className="zip" href="./keyarc.zip" download>{s.webCmd}</a> : <code tabIndex={0}>{text}</code>}
      {id === 'web' ? (
        <GlassButton asChild size="sm"><a href="./keyarc.zip" download aria-label={s.webCmd}><DownloadSimple size={20} /></a></GlassButton>
      ) : (
        <GlassButton size="sm" onClick={copy} aria-label={copied === text ? s.copied : s.copy}>{copied === text ? <Check size={20} /> : <Copy size={20} />}</GlassButton>
      )}
      <span className="sr-only" role="status">{copied === text ? s.copied : ''}</span>
    </div>
  )
}

import { useState, type CSSProperties } from 'react'
import { Check, Copy, DownloadSimple } from '@phosphor-icons/react'
import { GlassButton } from '../components/liquid-glass/glass-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '../components/liquid-glass/glass-button-group'
import { PROVIDERS, command } from '../config'
import type { Content } from '../content'
import { Icon } from './common'

/** The chosen agent opens to show its name; the others stay icons. */
export function Install({ s }: { s: Content }) {
  const [id, setId] = useState('claude-code')
  const [copied, setCopied] = useState('')
  const text = command(id)
  return (
    <div className="install">
      <div className="group" dir="ltr">
        <GlassButtonGroup size="lg" aria-label={s.installHead}>
          {PROVIDERS.slice(1).map((p) => (
            <GlassButtonGroupItem key={p.id} reveal={p.name} aria-pressed={p.id === id} style={{ '--glass-open': p.id === id ? 1 : 0 } as CSSProperties} onClick={() => setId(p.id)}>
              <Icon svg={p.icon} />
            </GlassButtonGroupItem>
          ))}
        </GlassButtonGroup>
      </div>
      <div className="terminal" dir="ltr">
        <div className="terminal-head">
          <span>{id === 'web' ? 'zip' : 'bash'}</span>
          {id === 'web' ? (
            <GlassButton asChild size="sm"><a href="./keyarc.zip" download><DownloadSimple size={18} />{s.webCmd}</a></GlassButton>
          ) : (
            <GlassButton size="sm" icon={copied === text ? <Check size={18} /> : <Copy size={18} />} iconPosition="start" onClick={() => navigator.clipboard.writeText(text).then(() => setCopied(text), () => {})}>{s.copy}</GlassButton>
          )}
        </div>
        <code tabIndex={0}>{id === 'web' ? 'keyarc.zip' : text}</code>
      </div>
      <p className="note">{id === 'web' ? s.webNote : s.need}</p>
    </div>
  )
}

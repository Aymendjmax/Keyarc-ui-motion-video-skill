import { List, Moon, Star, Sun, Translate } from '@phosphor-icons/react'
import { GlassButton } from '../components/liquid-glass/glass-button'
import { GlassCard } from '../components/liquid-glass/glass-card'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from '../components/liquid-glass/glass-menu'
import { GITHUB, REPO, SECTIONS } from '../config'
import type { Content } from '../content'
import { Icon, Logo } from './common'

type Props = { s: Content; stars: number | null; light: boolean; onTheme: () => void; onLang: () => void }

export function Header({ s, stars, light, onTheme, onLang }: Props) {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView()
  return (
    <header>
      <GlassCard className="bar">
        <div className="bar-lead">
          <nav className="links">{SECTIONS.map((id) => <a key={id} href={`#${id}`}>{s.nav[id]}</a>)}</nav>
          <a className="stars" href={REPO} aria-label={`GitHub ${stars ?? ''}`} dir="ltr"><Icon svg={GITHUB} /><Star size={18} weight="fill" className="star" /><b>{stars}</b></a>
        </div>
        <Logo />
        <div className="bar-tail">
        <GlassButton size="sm" className="round" onClick={onTheme} aria-label={s.theme} aria-pressed={light}>{light ? <Moon size={20} /> : <Sun size={20} />}</GlassButton>
        <GlassMenu>
          <GlassMenuTrigger aria-label={s.menu} className="round"><List size={20} /></GlassMenuTrigger>
          <GlassMenuContent align="end">
            {SECTIONS.map((id) => <GlassMenuItem key={id} onClick={() => go(id)}>{s.nav[id]}</GlassMenuItem>)}
            <GlassMenuItem onClick={() => window.open(`${REPO}/tree/main/docs`, '_blank', 'noopener')}>{s.docs}</GlassMenuItem>
            <GlassMenuSeparator />
            <GlassMenuItem onClick={onLang}><Translate size={18} />{s.other}</GlassMenuItem>
          </GlassMenuContent>
        </GlassMenu>
        </div>
      </GlassCard>
    </header>
  )
}

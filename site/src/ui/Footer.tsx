import { REPO, SECTIONS } from '../config'
import type { Content } from '../content'
import { Logo } from './common'

export function Footer({ s }: { s: Content }) {
  const columns = [
    { title: s.foot.product, links: SECTIONS.map((id) => [s.nav[id], `#${id}`]) },
    { title: s.foot.resources, links: [[s.docs, `${REPO}/tree/main/docs`], ['GitHub', REPO], ['Resolui', 'https://github.com/Aymendjmax/Resol-ui-motion-sound-skill']] },
    { title: s.foot.legal, links: [[s.license, `${REPO}/blob/main/LICENSE`], [s.privacy, './privacy.html']] },
  ]
  return (
    <footer className="foot">
      <div className="foot-brand"><Logo /><span>{s.foot.tagline}</span></div>
      {columns.map((c) => (
        <nav key={c.title} aria-label={c.title}>
          <h4>{c.title}</h4>
          {c.links.map(([name, href]) => <a key={href} href={href}>{name}</a>)}
        </nav>
      ))}
      <div className="foot-end" dir="ltr">© 2026 Keyarc</div>
    </footer>
  )
}

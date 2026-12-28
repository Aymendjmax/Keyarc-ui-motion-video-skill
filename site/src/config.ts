/** Everything you may want to change later lives here and in content.ts. */
import claude from '@lobehub/icons-static-svg/icons/claudecode.svg?raw'
import codex from '@lobehub/icons-static-svg/icons/codex.svg?raw'
import antigravity from '@lobehub/icons-static-svg/icons/antigravity.svg?raw'
import cursor from '@lobehub/icons-static-svg/icons/cursor.svg?raw'
import web from '@lobehub/icons-static-svg/icons/claude.svg?raw'
import github from '@lobehub/icons-static-svg/icons/github.svg?raw'

const terminal = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 7 5 5-5 5M12 18h7"/></svg>'

export const GITHUB = github
export const SLUG = 'Aymendjmax/Keyarc-ui-motion-video-skill'
export const REPO = `https://github.com/${SLUG}`
/** Add a provider here and it appears in every picker. */
export const PROVIDERS = [
  { id: 'any', name: 'All agents', icon: terminal },
  { id: 'claude-code', name: 'Claude Code', icon: claude },
  { id: 'codex', name: 'Codex', icon: codex },
  { id: 'antigravity', name: 'Antigravity', icon: antigravity },
  { id: 'cursor', name: 'Cursor', icon: cursor },
  { id: 'web', name: 'claude.ai', icon: web },
]
export const command = (id: string) => `npx skills add ${SLUG}` + (id === 'any' ? '' : ` -a ${id}`)
export const SECTIONS = ['film', 'how', 'install', 'faq'] as const

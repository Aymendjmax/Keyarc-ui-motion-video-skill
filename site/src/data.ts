import claude from '@lobehub/icons-static-svg/icons/claudecode-color.svg?raw'
import codex from '@lobehub/icons-static-svg/icons/codex-color.svg?raw'
import antigravity from '@lobehub/icons-static-svg/icons/antigravity-color.svg?raw'
import cursor from '@lobehub/icons-static-svg/icons/cursor.svg?raw'
import web from '@lobehub/icons-static-svg/icons/claude-color.svg?raw'
import github from '@lobehub/icons-static-svg/icons/github.svg?raw'

export const GITHUB = github
export const REPO = 'https://github.com/Aymendjmax/Keyarc-ui-motion-video-skill'
const RAW = 'https://raw.githubusercontent.com/Aymendjmax/Keyarc-ui-motion-video-skill/main/install.sh'
export const PLATFORMS = [
  { id: 'claude', name: 'Claude Code', icon: claude },
  { id: 'codex', name: 'Codex', icon: codex },
  { id: 'antigravity', name: 'Antigravity', icon: antigravity },
  { id: 'cursor', name: 'Cursor', icon: cursor },
  { id: 'zip', name: 'claude.ai', icon: web },
] as const
export type PlatformId = (typeof PLATFORMS)[number]['id']
export const command = (id: PlatformId) => `curl -fsSL ${RAW} | bash -s -- ${id}`

export const T = {
  ar: {
    dir: 'rtl', other: 'English', how: 'كيف تشتغل', install: 'التثبيت', docs: 'التوثيق', menu: 'القائمة',
    h1: 'فيديو موشن يبدو من يد مونتير', sub: 'سكيل يجعل وكيلك يفهم هويتك، ويتفق معك على كل مشهد، ثم يبنيه بالكود إطارًا بإطار.',
    get: 'ثبّتها', source: 'المصدر', works: 'تعمل مع', copy: 'انسخ', copied: 'نُسخ', drag: 'اسحب لتتنقل بين الإطارات',
    installHead: 'أمر واحد على منصتك', zipNote: 'ينشئ keyarc.zip في مجلدك، ارفعه إلى claude.ai.', note: 'يحتاج git و python3 (على Windows استعمل Git Bash). يستبدل مجلد keyarc القديم.',
    howHead: 'خمس محطات، وأنت صاحب القرار', out: 'ما تستلمه', sound: 'الصوت من السكيل الشقيق Resolui، مولَّد ومزامن مع الإطارات.',
    stages: [
      ['الدراسة', 'يقرأ الفيديو أو الفكرة أو التعليق الصوتي قبل أي تصميم.', 'understanding.md'],
      ['الفهم', 'يسأل عن الجمهور والهدف والهوية والإحساس.', 'brief.md'],
      ['المشاهد', 'يرسم كل مشهد كاملًا بأسهم وشرح، ولا يتحرك شيء قبل موافقتك.', 'storyboard.md'],
      ['البناء', 'مشهدًا بمشهد، وتعدّل على كل واحد.', 'video.html'],
      ['التسليم', 'يفحص الجودة ثم يسلّم الفيديو ومصدره.', 'final.mp4'],
    ],
  },
  en: {
    dir: 'ltr', other: 'العربية', how: 'How it works', install: 'Install', docs: 'Docs', menu: 'Menu',
    h1: 'Motion video that looks hand-edited', sub: 'A skill that makes your agent learn your identity, agree on every scene with you, then build it in code, frame by frame.',
    get: 'Install', source: 'Source', works: 'Works with', copy: 'Copy', copied: 'Copied', drag: 'Drag to scrub the frames',
    installHead: 'One command on your platform', zipNote: 'Writes keyarc.zip to your folder; upload it to claude.ai.', note: 'Needs git and python3 (use Git Bash on Windows). Replaces an existing keyarc folder.',
    howHead: 'Five stops, and you decide', out: 'You get', sound: 'Sound comes from the sibling skill Resolui, synthesized and synced to the frames.',
    stages: [
      ['Study', 'Reads your video, idea or voiceover before designing anything.', 'understanding.md'],
      ['Understand', 'Asks about audience, goal, identity and feeling.', 'brief.md'],
      ['Scenes', 'Draws each full scene with arrows and notes. Nothing moves before you approve.', 'storyboard.md'],
      ['Build', 'One scene at a time, with your changes.', 'video.html'],
      ['Deliver', 'Runs quality checks, then hands over the video and source.', 'final.mp4'],
    ],
  },
}
export type Lang = keyof typeof T

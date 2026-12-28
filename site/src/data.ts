import claude from '@lobehub/icons-static-svg/icons/claudecode-color.svg?raw'
import codex from '@lobehub/icons-static-svg/icons/codex-color.svg?raw'
import antigravity from '@lobehub/icons-static-svg/icons/antigravity-color.svg?raw'
import cursor from '@lobehub/icons-static-svg/icons/cursor.svg?raw'
import web from '@lobehub/icons-static-svg/icons/claude-color.svg?raw'
import github from '@lobehub/icons-static-svg/icons/github.svg?raw'

export const GITHUB = github
export const REPO = 'https://github.com/Aymendjmax/Keyarc-ui-motion-video-skill'
export const SLUG = 'Aymendjmax/Keyarc-ui-motion-video-skill'
export const PLATFORMS = [
  { id: 'claude-code', name: 'Claude Code', icon: claude },
  { id: 'codex', name: 'Codex', icon: codex },
  { id: 'antigravity', name: 'Antigravity', icon: antigravity },
  { id: 'cursor', name: 'Cursor', icon: cursor },
  { id: 'web', name: 'claude.ai', icon: web },
] as const
export type PlatformId = (typeof PLATFORMS)[number]['id']
export const command = (id: PlatformId) => `npx skills add ${SLUG} -g` + (id === 'web' ? '' : ` -a ${id}`)

export const T = {
  ar: {
    dir: 'rtl', other: 'EN', home: 'الرئيسية', install: 'التثبيت', how: 'الطريقة', faq: 'أسئلة', docs: 'التوثيق',
    badge: ['سكيل مفتوح المصدر', 'رخصة MIT'], h1: 'فيديو موشن يبدو من يد مونتير', sub: 'وكيلك يفهم هويتك، ويعرض عليك كل مشهد قبل تحريكه، ثم يبني الفيديو بالكود.',
    copy: 'انسخ الأمر', copied: 'نُسخ الأمر، الصقه في الطرفية', zip: 'حمّل keyarc.zip', zipNote: 'ثم ارفعه في إعدادات Skills داخل claude.ai.', need: 'يحتاج Node.js. والتشغيل يحتاج ffmpeg و Python.',
    demo: 'اسحب وشاهد كل إطار', play: 'تشغيل', pause: 'إيقاف',
    whyHead: 'لماذا يبدو فيديو الذكاء الاصطناعي رخيصًا؟', why: [['يبدأ بالتحريك فورًا', 'Keyarc يدرس المادة أولًا ويتفق معك على الرسالة.'], ['لا ترى شيئًا قبل النهاية', 'ترى صورة مشروحة لكل مشهد وتعدّلها.'], ['هوية عامة مكررة', 'يأخذ ألوانك وخطك وشعارك.'], ['أخطاء تظهر بعد التصدير', 'كل إطار يُفحص قبل التسليم.']],
    howHead: 'خمس محطات، وأنت صاحب القرار', stages: [['الدراسة', 'يقرأ الفيديو أو الفكرة أو التعليق الصوتي.', 'understanding.md'], ['الفهم', 'يسأل عن الجمهور والهدف والإحساس.', 'brief.md'], ['المشاهد', 'يرسم كل مشهد بأسهم وشرح وينتظر موافقتك.', 'storyboard.md'], ['البناء', 'مشهدًا بمشهد مع تعديلاتك.', 'video.html'], ['التسليم', 'يفحص الجودة ويسلّم الفيديو ومصدره.', 'final.mp4']],
    faqHead: 'قبل أن تثبّت', faqs: [['هل أحتاج خبرة مونتاج؟', 'لا. تصف ما تريد وتوافق على المشاهد.'], ['هل يعمل مع العربية؟', 'نعم، يدعم العربية والكتابة من اليمين.'], ['هل يعدّل فيديو عندي؟', 'نعم، يضيف موشن فوق تصويرك مع مناطق محمية.'], ['والصوت؟', 'من السكيل الشقيق Resolui.']],
    cta: 'جرّبه على أول فيديو لك',
  },
  en: {
    dir: 'ltr', other: 'ع', home: 'Home', install: 'Install', how: 'Method', faq: 'FAQ', docs: 'Docs',
    badge: ['Open source skill', 'MIT license'], h1: 'Motion video that looks hand-edited', sub: 'Your agent learns your identity, shows you every scene before it moves, then builds the video in code.',
    copy: 'Copy command', copied: 'Copied. Paste it in your terminal', zip: 'Download keyarc.zip', zipNote: 'Then upload it in the Skills settings of claude.ai.', need: 'Needs Node.js. Running it needs ffmpeg and Python.',
    demo: 'Drag to inspect any frame', play: 'Play', pause: 'Pause',
    whyHead: 'Why does AI video look cheap?', why: [['It animates immediately', 'Keyarc studies first and agrees on the message.'], ['You see nothing until the end', 'You get an annotated still of every scene to edit.'], ['Generic identity', 'It uses your colors, font and logo.'], ['Errors surface after export', 'Every frame is checked before delivery.']],
    howHead: 'Five stops, and you decide', stages: [['Study', 'Reads your video, idea or voiceover.', 'understanding.md'], ['Understand', 'Asks about audience, goal and feeling.', 'brief.md'], ['Scenes', 'Draws each scene with arrows and waits for approval.', 'storyboard.md'], ['Build', 'One scene at a time, with your changes.', 'video.html'], ['Deliver', 'Checks quality, hands over video and source.', 'final.mp4']],
    faqHead: 'Before you install', faqs: [['Do I need editing skills?', 'No. Describe what you want and approve the scenes.'], ['Does it handle Arabic?', 'Yes, including right-to-left text.'], ['Can it edit my own video?', 'Yes, with graphics over your footage and protected zones.'], ['What about sound?', 'Use the sibling skill, Resolui.']],
    cta: 'Try it on your first video',
  },
}
export type Lang = keyof typeof T

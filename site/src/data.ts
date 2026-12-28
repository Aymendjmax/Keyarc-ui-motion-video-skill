import claude from '@lobehub/icons-static-svg/icons/claudecode.svg?raw'
import codex from '@lobehub/icons-static-svg/icons/codex.svg?raw'
import antigravity from '@lobehub/icons-static-svg/icons/antigravity.svg?raw'
import cursor from '@lobehub/icons-static-svg/icons/cursor.svg?raw'
import web from '@lobehub/icons-static-svg/icons/claude.svg?raw'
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
    dir: 'rtl', other: 'English', skip: 'تخطَّ إلى المحتوى', menu: 'القائمة', close: 'إغلاق', theme: 'بدّل بين الفاتح والداكن',
    nav: { film: 'الفيلم', how: 'الطريقة', install: 'التثبيت', faq: 'الأسئلة' },
    h1: ['فيديو موشن بهويتك،', 'مشهدًا بمشهد'], sub: 'سكيل يعلّم وكيلك أن يتفق معك على كل مشهد قبل أن يحرّكه، ثم يبني الفيديو بالكود.',
    copy: 'انسخ الأمر', copied: 'نُسخ. الصقه في الطرفية', free: 'مجاني ومفتوح برخصة MIT',
    soundOn: 'شغّل الصوت', soundOff: 'أوقف الصوت', caption: 'إعلان Hazzo، صُنع بهذا السكيل بعد هوية كاملة وشرح مفصل ورسومات للمشاهد، ومعه Resol للصوت.',
    problemHead: 'المشكلة ليست في التحريك', problem: 'أغلب فيديوهات الذكاء الاصطناعي تبدأ بالتحريك مباشرة، فلا ترى القرار إلا بعد أن يُبنى. هنا ترى المشهد صورةً أولًا، وتغيّره وهو رخيص.',
    tagline: ['أنت من يقرر شكل كل مشهد.', 'والسكيل يتكفل ببنائه.'],
    benHead: 'ما تحصل عليه', benefits: [['هويتك في كل إطار', 'ألوانك وخطك وشعارك، لا قالب جاهز.'], ['مشاهد متفق عليها', 'صورة مشروحة لكل مشهد قبل الحركة.'], ['حركة قابلة للفحص', 'الفيديو مبني بالكود، فكل إطار يُراجَع.']],
    stepsHead: 'كيف صُنع الفيلم', steps: [['أعطه الهوية والشرح', 'ملف الهوية، وما تريد قوله، ولمن.'], ['اتفقا على المشاهد', 'اقترح رسوماتك وخطط لكل عنصر.'], ['ابنِ خطوة بخطوة', 'راجع كل مشهد، ثم أضف الصوت مع Resol.']],
    installHead: 'ثبّته على منصتك', webCmd: 'حمّل keyarc.zip', webNote: 'ثم ارفعه في إعدادات Skills داخل claude.ai.', need: 'يحتاج Node.js للتثبيت، و ffmpeg و Python للتشغيل.',
    faqHead: 'أسئلة قبل التثبيت', faqs: [['هل ينتج فيلمًا مثل هذا بطلب واحد؟', 'لا. الفيلم أعلاه نتيجة هوية كاملة وتوجيه مفصل وعمل خطوة بخطوة.'], ['هل أحتاج خبرة مونتاج؟', 'لا، لكن وضوح ما تريده يصنع الفرق.'], ['هل يعمل مع العربية؟', 'نعم، ويدعم الكتابة من اليمين.'], ['هل يعدّل فيديو عندي؟', 'نعم، يضيف الموشن فوق تصويرك مع مناطق محمية.'], ['من يصنع الصوت؟', 'السكيل الشقيق Resolui.'], ['هل هو مجاني؟', 'السكيل مجاني برخصة MIT. وكيلك قد يكون مدفوعًا.']],
    cta: 'ابدأ بأول مشهد لك', privacy: 'الخصوصية', license: 'الرخصة', docs: 'التوثيق',
  },
  en: {
    dir: 'ltr', other: 'العربية', skip: 'Skip to content', menu: 'Menu', close: 'Close', theme: 'Switch light and dark',
    nav: { film: 'Film', how: 'Method', install: 'Install', faq: 'FAQ' },
    h1: ['Motion video in your identity,', 'scene by scene'], sub: 'A skill that makes your agent agree on every scene with you before it moves, then builds the video in code.',
    copy: 'Copy command', copied: 'Copied. Paste it in your terminal', free: 'Free and open under MIT',
    soundOn: 'Play with sound', soundOff: 'Mute', caption: 'A Hazzo ad made with this skill, after a full identity, a detailed brief and scene sketches, with Resol for sound.',
    problemHead: 'Animating is not the hard part', problem: 'Most AI video starts animating at once, so you see a decision only after it is built. Here you see each scene as a still first and change it while change is cheap.',
    tagline: ['You decide how every scene looks.', 'The skill takes care of building it.'],
    benHead: 'What you get', benefits: [['Your identity in every frame', 'Your colors, font and logo, not a template.'], ['Scenes you agreed on', 'An annotated still of each scene before motion.'], ['Motion you can inspect', 'The video is code, so any frame can be checked.']],
    stepsHead: 'How the film was made', steps: [['Give it identity and brief', 'Your brand file, your message and your audience.'], ['Agree on the scenes', 'Suggest sketches and plan each element.'], ['Build step by step', 'Review each scene, then add sound with Resol.']],
    installHead: 'Install it on your platform', webCmd: 'Download keyarc.zip', webNote: 'Then upload it in the Skills settings of claude.ai.', need: 'Needs Node.js to install, ffmpeg and Python to run.',
    faqHead: 'Questions before you install', faqs: [['Will one prompt make a film like this?', 'No. The film above took a full identity, detailed direction and step by step work.'], ['Do I need editing skills?', 'No, but knowing what you want makes the difference.'], ['Does it handle Arabic?', 'Yes, including right to left text.'], ['Can it edit my own video?', 'Yes, with graphics over your footage and protected zones.'], ['Who makes the sound?', 'The sibling skill, Resolui.'], ['Is it free?', 'The skill is free under MIT. Your agent may be paid.']],
    cta: 'Start with your first scene', privacy: 'Privacy', license: 'License', docs: 'Docs',
  },
}
export type Lang = keyof typeof T

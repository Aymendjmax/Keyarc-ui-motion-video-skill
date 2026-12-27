<div dir="rtl">

# Keyarc

**فيديوهات موشن مبنية بالكود، مشهدًا بمشهد وبموافقتك، على شكل سكيل للذكاء الاصطناعي.**

[English](../../../README.md)

يعمل الوكيل كمونتير موشن: يدرس الفيديو أو الفكرة، يتعرف على هويتك، يتفق معك على كل مشهد بصور مشروحة، ثم يبنيه بكود حتمي `render(frame)`.

## المراحل
| المرحلة | المخرج |
|---|---|
| ١. دراسة المادة | ملف الفهم |
| ٢. فهم العميل | الملخص (brief) |
| ٣. المشاهد | ستوري بورد وصور مشروحة |
| ٤. البناء | مشهد بمشهد |
| ٥. التسليم | فيديو MP4 والمصدر |

## التثبيت
يحتاج `ffmpeg` و Python 3 مع `pillow` و `requests` و `playwright`.

</div>

```bash
python3 install.py --platform claude   # codex / antigravity / cursor
python3 install.py --zip               # claude.ai
```

<div dir="rtl">

انتبه: المثبّت **يحذف مجلد الوجهة** قبل النسخ.

الصوت عبر السكيل الشقيق [Resolui](https://github.com/Aymendjmax/Resol-ui-motion-sound-skill).

مجلد `reference-packs/` مراجع لأطراف أخرى، وليس جزءًا من السكيل ولا يمنح حق نسخها. كود Keyarc وتوثيقه برخصة MIT.

</div>

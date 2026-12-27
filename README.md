<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="brand-kit/logo/lockup/svg/keyarc-lockup-dark.svg">
  <img alt="Keyarc" src="brand-kit/logo/lockup/svg/keyarc-lockup-light.svg" width="420">
</picture>

### Motion videos built in code, scene by scene, with your approval — as an AI skill.

**English** · [العربية](docs/i18n/ar/README.md)

</div>

---

**Keyarc** teaches an AI to work like a motion editor: it studies your footage or idea, learns your identity, agrees on every scene using annotated stills, then builds the video in deterministic code.

- 🎬 **Three starting points**: a video to edit, only an idea, or material (voiceover, script, images).
- 🧭 **Approval gates**: nothing expensive is built before you approve it.
- 🧱 **Deterministic**: the video is a function `render(frame)`, so any frame can be inspected and exports as shown.
- 🌍 **Arabic/RTL** and multiple formats.
- 🔍 **Automatic QA** before delivery.

## 🧭 How it works

```mermaid
flowchart LR
  A[Study] --> B[Understand] --> C[Storyboard] --> D[Build] --> E[Deliver]
  D -- revise --> C
```

Details: [Workflow](docs/guides/workflow.md)

## 🚀 Quick start

Requires `ffmpeg` and Python 3.

```bash
git clone --filter=blob:none --sparse https://github.com/Aymendjmax/ui-motion-skill
cd ui-motion-skill && git sparse-checkout set skill docs brand-kit
pip install pillow requests playwright && playwright install chromium
python3 install.py --destination ~/.claude/skills/ui-motion-video
```

> The installer **replaces** the destination folder.

Then ask your agent: *“Make me a 20-second ad for my app.”*

→ [Getting started](docs/start/getting-started.md)

## 📚 Documentation

| Page | What is inside |
|---|---|
| [Getting started](docs/start/getting-started.md) | Install and first video |
| [Workflow](docs/guides/workflow.md) | Stages, gates, quick path |
| [Tools](docs/guides/tools.md) | Scripts and web pages |
| [Architecture](docs/project/architecture.md) | Why it is built this way |
| [Brand](docs/project/brand.md) | Keyarc identity |

## 🗂️ Repository

```text
skill/            the skill itself (entry point: skill/SKILL.md)
docs/             documentation
brand-kit/        logo, colors, guide
examples/         text motion preset demo
research/         maintainer notes, not installed
reference-packs/  optional third-party references (~650 MB), not installed by default
```

## 🔊 Sound

Sound design is handled by the sibling skill [Resolui](https://github.com/Aymendjmax/Resol-ui-motion-sound-skill).

## Third-party material and license

`reference-packs/` holds third-party references; they are not part of the Keyarc skill and grant no right to copy or reuse them. This repository has no license file yet.

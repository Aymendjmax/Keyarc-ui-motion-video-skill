[![Keyarc: motion video, scene by scene](cover/cover.jpg)](https://www.keyarc.of.to)

**Website:** https://www.keyarc.of.to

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
git clone --filter=blob:none --sparse https://github.com/Aymendjmax/Keyarc-ui-motion-video-skill
cd Keyarc-ui-motion-video-skill && git sparse-checkout set skill docs brand-kit
pip install -r requirements.txt && playwright install chromium
```

## 🧩 Use it on your AI platform

```bash
npx skills add Aymendjmax/Keyarc-ui-motion-video-skill -g -a claude-code   # or codex, cursor, antigravity
```

Without Node.js:

A shell script (`claude`, `codex`, `antigravity`, `cursor` or `zip`):

```bash
curl -fsSL https://raw.githubusercontent.com/Aymendjmax/Keyarc-ui-motion-video-skill/main/install.sh | bash -s -- claude
```

Or from a clone:

```bash
python3 install.py --platform claude       # Claude Code
python3 install.py --platform codex        # Codex
python3 install.py --platform antigravity  # Antigravity
python3 install.py --platform cursor       # Cursor
python3 install.py --zip                   # keyarc.zip to upload to claude.ai
```

Other agents: point them at `skill/SKILL.md`.

> `--platform` **replaces** the existing `keyarc` folder.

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

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

## 📄 License

[MIT](LICENSE) for Keyarc's own code and docs. `reference-packs/` holds third-party references that are **not** covered and grant no right to copy or reuse them. The Keyarc name and logo are not covered either. Google Sans is under SIL OFL.

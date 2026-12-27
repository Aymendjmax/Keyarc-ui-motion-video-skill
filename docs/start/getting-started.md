# Getting started

## Requirements
- `ffmpeg`
- Python 3 with `pillow`, `requests`, `playwright` (then `playwright install chromium`)
- Optional: a Groq API key for word-level timing. Never paste it in chat or save it to a file.

## Install
```bash
python3 install.py --destination <your-skills-folder>/ui-motion-video
```
Common folders: Claude Code `~/.claude/skills`, Codex `~/.agents/skills`, Cursor `~/.cursor/skills`. For other agents, point them at `skill/SKILL.md`.

The installer copies `skill/` only and **deletes the destination first**.

## First video
Tell the agent what you have:

| You have | It starts by |
|---|---|
| A video | studying frames, motion and speech |
| Only an idea | asking about goal, audience and identity |
| Voice, script or images | turning them into a timeline |

Bring your identity (ZIP, or at least colors, font and logo).

## Optional reference packs
The skill works without them. See `python3 install.py --help` (`--pack`, `--pack-destination`).

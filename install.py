#!/usr/bin/env python3
"""Install the lightweight Core skill, optionally copying selected private packs."""
from __future__ import annotations

import argparse
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PACK_ALIASES = {
    "story-and-hooks": "00-story-and-hooks",
    "editing-workflow": "01-editing-workflow",
    "motion-in-code": "02-motion-in-code",
    "transitions-and-rhythm": "03-transitions-and-rhythm",
    "scenes-and-layouts": "04-scenes-and-layouts",
    "elements-and-3d": "05-elements-and-3d",
    "text-and-captions": "07-text-and-captions",
    "brand-and-app-ads": "brand-and-app-ads",
    "lifestyle-and-learning": "lifestyle-and-learning",
}

PLATFORMS = {
    "claude": "~/.claude/skills",
    "codex": "~/.agents/skills",
    "antigravity": "~/.gemini/config/skills",
    "cursor": "~/.cursor/skills",
}


def main() -> int:
    parser = argparse.ArgumentParser(description="Install UI Motion Core without the heavy library")
    where = parser.add_mutually_exclusive_group(required=True)
    where.add_argument("--destination", help="Target directory for the Core skill (replaced if it exists)")
    where.add_argument("--platform", choices=sorted(PLATFORMS), help="Install into an agent's default skills folder")
    where.add_argument("--zip", action="store_true", help="Write keyarc.zip for claude.ai upload")
    parser.add_argument("--pack", action="append", default=[], help="Optional library pack directory name; repeatable")
    parser.add_argument("--pack-destination", default=None, help="Private destination for selected packs")
    args = parser.parse_args()

    if args.zip:
        out = shutil.make_archive("keyarc", "zip", ROOT, "skill")
        print(f"Wrote {out}")
        return 0
    target_dir = args.destination or f"{PLATFORMS[args.platform]}/keyarc"
    destination = Path(target_dir).expanduser().resolve()
    if destination == ROOT or ROOT in destination.parents:
        raise SystemExit("Refusing to install inside the repository root.")
    if destination.exists():
        shutil.rmtree(destination)
    shutil.copytree(ROOT / "skill", destination)

    if args.pack:
        if not args.pack_destination:
            raise SystemExit("--pack-destination is required when --pack is used.")
        pack_dest = Path(args.pack_destination).expanduser().resolve()
        source_root = ROOT / "reference-packs" / "library"
        for pack in args.pack:
            source_name = PACK_ALIASES.get(pack, pack)
            source = (source_root / source_name).resolve()
            if source_root.resolve() not in source.parents or not source.is_dir():
                raise SystemExit(f"Unknown or unsafe pack: {pack}")
            target = pack_dest / source.name
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copytree(source, target, dirs_exist_ok=True)
    print(f"Installed Core skill to {destination}")
    if args.pack:
        print(f"Copied selected private packs to {Path(args.pack_destination).expanduser().resolve()}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

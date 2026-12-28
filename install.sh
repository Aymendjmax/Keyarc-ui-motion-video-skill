#!/usr/bin/env bash
# Keyarc installer:  curl -fsSL <raw url>/install.sh | bash -s -- claude
set -euo pipefail
platform="${1:-claude}"
case "$platform" in claude|codex|antigravity|cursor) flag=(--platform "$platform") ;; zip) flag=(--zip) ;;
  *) echo "Usage: install.sh [claude|codex|antigravity|cursor|zip]" >&2; exit 2 ;; esac
for c in git python3; do command -v "$c" >/dev/null || { echo "Keyarc needs $c" >&2; exit 1; }; done
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
git clone -q --depth 1 --filter=blob:none --sparse https://github.com/Aymendjmax/Keyarc-ui-motion-video-skill "$tmp/k"
git -C "$tmp/k" sparse-checkout set skill
python3 "$tmp/k/install.py" "${flag[@]}"

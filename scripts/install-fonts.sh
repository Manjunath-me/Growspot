#!/usr/bin/env bash
# Installs Space Grotesk and Inter where fontconfig can find them, so that
# scripts/generate-og.mjs can rasterise brand-accurate SVG text through sharp.
#
# Only needed when regenerating public/og/og-default.png. The site itself does
# not depend on system fonts — next/font/google self-hosts both families at
# build time, and no external font request is made at runtime.
set -euo pipefail

DEST="${HOME}/.local/share/fonts/growspot"
mkdir -p "$DEST"

curl -sSL -o "$DEST/SpaceGrotesk.ttf" \
  "https://github.com/google/fonts/raw/main/ofl/spacegrotesk/SpaceGrotesk%5Bwght%5D.ttf"
curl -sSL -o "$DEST/Inter.ttf" \
  "https://github.com/google/fonts/raw/main/ofl/inter/Inter%5Bopsz,wght%5D.ttf"
# Poppins Bold is the logo wordmark — needed to rasterise the lockups.
curl -sSL -o "$DEST/Poppins-Bold.ttf" \
  "https://github.com/google/fonts/raw/main/ofl/poppins/Poppins-Bold.ttf"

fc-cache -f >/dev/null
echo "Installed Space Grotesk, Inter and Poppins Bold into $DEST"

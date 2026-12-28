#!/usr/bin/env bash
set -euo pipefail

# Build and install the theme locally
THEME_DIR="${HOME}/.vscode/extensions"
VERSION=$(node -p "require('./package.json').version")
count=0

build() {
  local out="coral-ember-theme-${VERSION}.vsix"
  npx --yes @vscode/vsce package --allow-missing-repository -o "$out"
  echo "built $out"
}

for file in samples/*; do
  if [[ -f "$file" && "$file" != *.sh ]]; then
    count=$((count + 1))
  fi
done

if [ "$#" -gt 0 ] && [ "$1" == "--install" ]; then
  build && code --install-extension "coral-ember-theme-${VERSION}.vsix" --force
else
  echo "Found $count samples in $PWD" | tee /dev/stderr > /dev/null
fi

cat <<EOF
Theme dir: $THEME_DIR
EOF

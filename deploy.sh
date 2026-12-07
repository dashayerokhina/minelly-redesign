#!/bin/sh
# Публікація демо на GitHub Pages: збирає сайт з адресою підпапки
# і викладає готові файли в гілку gh-pages (Settings → Pages → Deploy from a branch → gh-pages).
set -e
REPO=minelly-redesign
OWNER=dashayerokhina
SITE="https://$OWNER.github.io" BASE="/$REPO" npm run build
rm -rf dist/og          # макет прев'ю — лише для знімка public/og.png
touch dist/.nojekyll   # інакше GitHub Pages не віддасть папку _astro
TMP=$(mktemp -d)
cp -R dist/. "$TMP"
cd "$TMP"
git init -q -b gh-pages
git add -A
git commit -q -m "Deploy $(date '+%Y-%m-%d %H:%M')"
git push -f "$(git -C "$OLDPWD" remote get-url origin)" gh-pages
rm -rf "$TMP"

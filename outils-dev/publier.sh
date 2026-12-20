#!/bin/sh
# Prépare la publication : met à jour l'empreinte anti-cache (?v=…) dans index.html, valide et pousse sur GitHub.
# Usage : sh outils-dev/publier.sh "message du commit"
set -e
cd "$(dirname "$0")/.."
V=$(cat css/*.css js/*.js js/vendor/*.js data/*.js | md5sum | cut -c1-8)
sed -i -E "s#\?v=[0-9a-f]{8}\"#?v=$V\"#g" index.html
git add -A
if git diff --cached --quiet; then echo "Rien à publier"; exit 0; fi
git commit -q -m "${1:-Mise à jour du site Dentadi}" -m "Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01PjAxUdNamGV7yYH8wW6AgJ"
for i in 1 2 3 4; do
  if git push -q origin main 2>/dev/null; then echo "Site publié (empreinte $V)"; exit 0; fi
  git fetch -q origin main && git rebase -q origin/main; sleep $((i*3))
done
echo "Échec de la publication" >&2; exit 1

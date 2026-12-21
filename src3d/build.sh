#!/bin/sh
# Compile l'animation 3D. Dans un dossier de travail : npm install three meshoptimizer esbuild
# Usage : sh build.sh /chemin/du/dossier/de/travail
set -e
SRC=$(cd "$(dirname "$0")" && pwd)
W=${1:-.}
cd "$W"
node "$SRC/modele.mjs" "$PWD/mesh-data.js"
cp "$SRC/avulsion3d.src.js" .
npx esbuild avulsion3d.src.js --bundle --minify --format=iife --target=es2019 --outfile="$SRC/../js/vendor/avulsion3d.js"

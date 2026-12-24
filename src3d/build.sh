#!/bin/sh
# Compile l'animation 3D. Dans un dossier de travail : npm install three meshoptimizer esbuild
# Usage : sh build.sh /chemin/du/dossier/de/travail
set -e
SRC=$(cd "$(dirname "$0")" && pwd)
W=${1:-.}
cd "$W"
node "$SRC/modele.mjs" "$PWD/mesh-data.js"
node "$SRC/modele-sagesse.mjs" "$PWD/mesh-sagesse.js"
cp "$SRC"/*.src.js "$SRC/commun3d.js" .
npx esbuild avulsion3d.src.js --bundle --minify --format=iife --target=es2019 --outfile="$SRC/../js/vendor/avulsion3d.js"
npx esbuild sagesse3d.src.js --bundle --minify --format=iife --target=es2019 --outfile="$SRC/../js/vendor/sagesse3d.js"

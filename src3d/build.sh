#!/bin/sh
# Compile l'animation 3D (nécessite : npm install three three-mesh-bvh three-bvh-csg esbuild dans un dossier de travail).
# Usage : sh build.sh /chemin/du/dossier/de/travail
W=${1:-.}
cp "$(dirname "$0")/avulsion3d.src.js" "$W/avulsion3d.src.js"
cd "$W" && npx esbuild avulsion3d.src.js --bundle --minify --format=iife --target=es2019 --outfile="$(dirname "$0")/../js/vendor/avulsion3d.js"

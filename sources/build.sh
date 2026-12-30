#!/bin/sh
# sh sources/build.sh: makes the font files and the UFO from the drawings. Needs Node 18 or newer and Python with fontTools 4.63.
set -e
cd "$(dirname "$0")"
out=$(mktemp -d)
node outlines.mjs "$out/type.json"
python3 build.py "$out/type.json" ../fonts/ttf/Hampstead-Regular.ttf
python3 build.py "$out/type.json" ../fonts/otf/Hampstead-Regular.otf
python3 ufo.py ../fonts/otf/Hampstead-Regular.otf Hampstead-Regular.ufo
rm -r "$out"

#!/usr/bin/env bash
# Contact sheet (4x3) for every lesson video, to see what's inside and pick moments.
# Usage: ./extract_stills.sh <videos_dir> <out_dir>
# Then grab a full-res still:  ffmpeg -ss 340 -i lesson.mp4 -frames:v 1 -q:v 2 out/stills/name.jpg
set -e
IN="$1"; OUT="${2:-work}"; mkdir -p "$OUT/sheets" "$OUT/stills"
i=0
for f in "$IN"/*.mp4; do
  i=$((i+1))
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")
  echo "[$i] $(basename "$f")  ${d}s  (sheet frame k ≈ (k+0.5)*$d/12 s)"
  ffmpeg -v error -y -i "$f" -vf "fps=12/$d,scale=480:-1,tile=4x3" -frames:v 1 "$OUT/sheets/s$i.jpg"
done

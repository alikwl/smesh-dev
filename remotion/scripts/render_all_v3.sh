#!/usr/bin/env bash
set -euo pipefail

cd /workspace/smesh-dev-work/remotion
mkdir -p renders/v3 /workspace/smesh-dev-work/public/media/demos

DEMOS=(
  "marketio-ad:5.4"
  "shikarpuri-achar-ad:15.6"
  "seasonal-offer-ad:8.1"
  "tech-website-explainer:7.4"
  "auto-lead-walkthrough:15.7"
)

for entry in "${DEMOS[@]}"; do
  slug="${entry%%:*}"
  poster_t="${entry##*:}"
  for orient in landscape vertical; do
    comp="${slug}-${orient}"
    raw_mp4="renders/v3/${comp}-raw.mp4"
    out_mp4="renders/${comp}.mp4"
    web_mp4="/workspace/smesh-dev-work/public/media/demos/${comp}.mp4"
    poster_webp="/workspace/smesh-dev-work/public/media/demos/${comp}.webp"

    echo ">>> Rendering ${comp} ..."
    npx remotion render "${comp}" "${raw_mp4}"       --codec=h264       --pixel-format=yuv420p       --crf=19       --audio-codec=aac       --audio-bitrate=192k       --concurrency=4       --quiet

    echo ">>> Web-optimizing ${comp} (H.264 +faststart + AAC 128k) ..."
    ffmpeg -y -i "${raw_mp4}"       -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -profile:v high -level 4.1       -c:a aac -b:a 128k -ar 48000       -movflags +faststart       "${out_mp4}" -loglevel error

    cp -f "${out_mp4}" "${web_mp4}"

    # Extract crisp WebP poster from exact payoff timestamp
    if [ "${orient}" = "landscape" ]; then
      scale_arg="scale=1280:-2"
    else
      scale_arg="scale=720:-2"
    fi
    ffmpeg -y -ss "${poster_t}" -i "${out_mp4}" -frames:v 1 -vf "${scale_arg}"       -c:v libwebp -quality 86 -preset picture       "${poster_webp}" -loglevel error

    sz=$(du -h "${web_mp4}" | cut -f1)
    psz=$(du -h "${poster_webp}" | cut -f1)
    dur=$(ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${web_mp4}")
    echo "DONE ${comp}: ${sz} (poster ${psz}), duration=${dur}s"
  done
done

echo "=== ALL 10 MP4s + 10 POSTERS COMPLETE ==="
ls -lh /workspace/smesh-dev-work/public/media/demos/*.mp4 /workspace/smesh-dev-work/public/media/demos/*.webp

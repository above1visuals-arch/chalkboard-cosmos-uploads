#!/bin/sh
# Rebuild the production environment in a fresh workspace (idempotent; ~2–4 min).
# Needs only GitHub access (npm/PyPI are blocked in the workspace). Python numpy/scipy/onnxruntime and
# /opt/node-tools (playwright-core + chromium) come with the workspace image.
set -e
P=$(cd "$(dirname "$0")" && pwd)
mkdir -p /home/claude/ext /home/claude/deliver
[ -e /home/claude/work ] || ln -s "$P/work" /home/claude/work
cd /home/claude/ext
if [ ! -f lemo-opuscar/core/render/video.mjs ]; then
  GIT_LFS_SKIP_SMUDGE=1 git clone -q --depth 1 https://github.com/lemomo-ai/lemo-opuscar
fi
mkdir -p lemo-opuscar/node_modules lemo-opuscar/films
[ -e lemo-opuscar/node_modules/playwright-core ] || ln -s /opt/node-tools/node_modules/playwright-core lemo-opuscar/node_modules/playwright-core
if [ ! -f kokoro/kokoro-v1.0.onnx ]; then
  mkdir -p kokoro
  curl -sSL -o kokoro/kokoro-v1.0.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
  curl -sSL -o kokoro/voices-v1.0.bin https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
fi
mkdir -p kokoro-onnx/src/kokoro_onnx && cp "$P/work/kokoro_config.json" kokoro-onnx/src/kokoro_onnx/config.json
[ -f misaki/misaki/data/us_gold.json ] || git clone -q --depth 1 https://github.com/hexgrad/misaki
if [ ! -x /opt/ff7/ffmpeg ]; then
  curl -sSL -o /tmp/ff.tar.xz https://github.com/BtbN/FFmpeg-Builds/releases/download/latest/ffmpeg-master-latest-linux64-gpl.tar.xz
  mkdir -p /opt/ff7 && tar -xJf /tmp/ff.tar.xz -C /tmp && cp /tmp/ffmpeg-master-latest-linux64-gpl/bin/ff* /opt/ff7/ && rm -rf /tmp/ff.tar.xz /tmp/ffmpeg-master-latest-linux64-gpl
fi
python3 -c "import numpy, scipy, onnxruntime" && /opt/ff7/ffmpeg -version | head -1 && ls /opt/node-tools/node_modules/playwright-core >/dev/null && echo BOOTSTRAP OK

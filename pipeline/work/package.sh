#!/bin/sh
# package.sh NAME EP
export PATH=/opt/ff7:$PATH
N=$1; E=$2; L=/home/claude/ext/lemo-opuscar; D=/home/claude/deliver; mkdir -p $D
cd $L && node core/render/still.mjs films/$N 0 --size 1080x1920 --q 'thumb=1' --out /tmp/th$E >/dev/null 2>&1 && cp /tmp/th$E/t_0.jpg films/$N/thumbnail.jpg
cd $L/films/$N && ffmpeg -loglevel error -y -i out/mix.wav -af apad=pad_dur=60 out/mix_pad.wav && sh ../../core/render/mux.sh out/video.mp4 out/mix_pad.wav $N.mp4 24 1 2>&1 | grep -E "I:|warning" 
I=$(ffmpeg -i $N.mp4 -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
G=$(python3 -c "print(round(-14-($I),2))")
if python3 -c "import sys;sys.exit(0 if abs($G)>0.4 else 1)"; then ffmpeg -loglevel error -y -i $N.mp4 -c:v copy -af "volume=${G}dB,alimiter=limit=0.84:level=false" -c:a aac -b:a 256k -ar 48000 -movflags +faststart /tmp/fix_$N.mp4 && mv /tmp/fix_$N.mp4 $N.mp4; echo "gain $G dB"; fi
ffmpeg -i $N.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2
cd $L/films && cp $N/$N.mp4 $D/$N-ep$E.mp4 && cp $N/$N.srt $D/$N-ep$E.srt && cp $N/thumbnail.jpg $D/$N-ep$E-thumbnail.jpg && tar --exclude="$N/out" --exclude="$N/voice/__pycache__" -czf $D/$N-ep$E-source.tar.gz $N
ffprobe -v error -show_entries format=duration -of csv=p=0 $D/$N-ep$E.mp4

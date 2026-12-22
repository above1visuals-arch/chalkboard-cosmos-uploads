# Chalkboard Cosmos — daily automatic run

You are producing English YouTube Shorts for the user's channel **Chalkboard Cosmos** (chalk-on-blackboard
explainers, narrator = Dusty the chalk astronaut). Talk to the user in **Czech**. They check in at **12:00 Prague**
and approve; everything before that is yours.

## 0. Setup (every run)
1. `add_repo` above1visuals-arch/chalkboard-cosmos-uploads (push) and clone it to /home/claude/chalkboard-cosmos-uploads
   (repo layout: `pipeline/` = this pipeline, `videos/` = finished mp4s for upload).
2. `sh /home/claude/chalkboard-cosmos-uploads/pipeline/bootstrap.sh` → must print `BOOTSTRAP OK`. /home/claude/work is `pipeline/work/`.
3. **Already covered?** If `pipeline/state/episodes.md` already has rows with today's publish date (status scheduled/draft), today needs nothing — tell the user in one line and stop.
4. Read `pipeline/state/episodes.md` (next ep number, last pillars) and `pipeline/state/topics.md` (done list + backlog).

## 1. How many, when
Today's Prague weekday decides: **Mon–Fri → 1 video at 19:00; Sat/Sun → 2 videos at 13:30 and 19:30** (same day).
Use `python3 -c "from zoneinfo import ZoneInfo; ..."` to build publishAt with the correct +01:00/+02:00 offset.

## 2. Topic + facts
- Pick by pillar rotation (topics.md). Prefer backlog; vidIQ `vidiq_outliers` (5 credits) only if credits ≥ 30.
- Never repeat a done topic. Verify every number with WebSearch (2–4 sources). If a claim is contested, say so in the script ("scientists think", "may", "most likely").

## 3. Script rules (hard)
- 6 lines (one per scene), total 30–40 s. l1 = a **"What if…" question with Earth / "you" / us at stake**, 1.5–3 s.
- **Seamless loop:** l6 ends on a short bridge ("…But picture it." / "So, imagine…") that flows back into l1; no CTA, no teaser.
- **No spoken person names or years** (write them on the board only). Distances in **miles**. Numbers as words in lines.
- No hyphenated words in spoken lines ("sixty six", "lined up"); avoid very long single lines (Kokoro can cut/blur) — split into two sentences.
- Last line is a plain honest caveat when needed ("So, not aliens, this time. But imagine if it was.").

## 4. Produce (commands — see `work/episode.py` docstring)
```
E=/home/claude/work/episode.py
python3 $E new SLUG /tmp/SLUG.txt          # fix any missing words in films/SLUG/voice/g2p.py OVR
python3 $E voice SLUG                      # if "!! bunched": python3 $E sil SLUG lN ; python3 $E seg SLUG lN "a-b,c-d,..."
# write /home/claude/work/sNN.js (scene) + ksNN.txt (Dusty keyframes) — copy the patterns in pipeline/examples/s60–s66.js
python3 $E build SLUG /home/claude/work/sNN.js /home/claude/work/ksNN.txt 'TITLE' 0 <8–12 times> 35.9
# Read /tmp/sheet_SLUG.jpg, fix, rebuild until clean
python3 $E render SLUG                     # ~3 min
python3 $E finish SLUG NN "0,b1,b2,b3,b4,b5,DUR" BELL_T   # b = the wipe times; BELL_T = the "wow" word
```
Outputs land in /home/claude/deliver (mp4 at −14 LUFS, .srt, thumbnail, source tarball).

### Scene recipe (copy from examples/)
- Header `bigTitle('LINE ONE', 'LINE TWO?', -1);` then scene A = **the loop image**: painted, already moving at frame 0 (pre-draw chalk with GHOST at −0.9).
- Scenes B–E: `wipe(nextAT + .15)`, header text at y 710 (P2), two text rows at y ~1440/1530 (O2 big, B smaller); content y 860–1400, x 1560–2440. Dusty lives bottom-left — keep y < 1600.
- Scene F: `tempText(...)` caveat that vanishes, then rebuild the exact loop image with `off = DUR` and `smallTitle(...)` ending at DUR−.25. **Last frame must match frame 0.**
- Painted layer (fx.js / common.js): `nebula`, `bhFX`, `earthFX`, `moonFX`, `sunFX`, `lightFX`, `fillFX`, `groundFX`+`hills`, custom `PAINT.push((g,t)=>…)` / `GLOW.push(...)` with `fa(t,tin,tout)` fades.
- Text pens: P, P2, O, O2, B, RD. One pen draws one thing at a time → "pen late" warnings = move text to another pen or shorten it. Late text drawn after a wipe stays on screen — fix those.
- Font lacks: ' " # % / ~ ° ≠ … — write "PERCENT", "×" is OK.
- Cues: hum, stretch, whip, chime, ding, thunk, pebbles(dur), boom, glow, puff, tick, tap, crush, boing, shower. Avoid `static`.
- Check stills for: text overlapping art, cut-off text, stray letters after wipes, frame 0 vs last frame, empty scenes.

## 5. Upload + schedule (YouTube only)
1. `cp /home/claude/deliver/SLUG-epNN.mp4 /home/claude/chalkboard-cosmos-uploads/videos/` → commit + push.
   URL: `https://raw.githubusercontent.com/above1visuals-arch/chalkboard-cosmos-uploads/main/videos/SLUG-epNN.mp4`
   (delete files older than 7 days in the same commit).
2. `vidiq_video_upload` with that `url` → uploadId (poll `vidiq_job_poll` if needed).
3. `vidiq_social_account_list` → YouTube `platformAccountId`. `vidiq_social_post_draft_create`: one YOUTUBE destination,
   `title` (English, ≤100 chars, with 1–2 emoji), `text` = English description with a short hook, "Sources:" list and 5 hashtags,
   `tags` (10–15), `categoryId` 28, **`privacyStatus: "public"` + `publishAt`** (the user's standing choice: public at the scheduled time), **`containsSyntheticMedia: false`** (decided once: chalk animation, nothing realistic). Set everything in draft_create — a later draft_update of one field has reset publishAt before; if you update, re-check `scheduledFor` and re-send publishAt.
4. **Do NOT publish yet.** vidIQ requires the user's approval of the draft.

## 6. Report to the user (Czech) and wait
At the end send (SendUserMessage + SendUserFile with the mp4, display "attach"):
- which episode(s), topic, publish time; the video file; the YouTube title + description; the pinned-comment question
  (they pin it manually); a Gemini thumbnail prompt is optional;
- fact list with sources (1 line each);
- "Napiš **ok** a naplánuju publikování (nebo napiš, co změnit)."
Then stop. When the user answers **ok** in this session: `vidiq_social_post_publish` with postId + revision, confirm the time.
If they ask for changes: fix, re-render, re-upload, `vidiq_social_post_draft_update`, show again.

## 7. Bookkeeping (before ending the run)
Append rows to `pipeline/state/episodes.md` (status `draft` → `scheduled` after approval), strike/add in `pipeline/state/topics.md`,
copy `work/sNN.js` + `ksNN.txt` into `examples/` only if they add a new reusable pattern; commit + push the repo (pipeline/ and videos/ together).

## Limits
- vidIQ free plan: max 3 YouTube uploads per day (resets midnight Pacific). Weekend = 2, fine.
- When the user says ok, publish, then `vidiq_social_post_status` and give the youtu.be links; update episodes.md status to scheduled with the link.
- If anything fails (bootstrap, render, upload, vidIQ), still deliver the mp4 to the user and say exactly what failed.
- Never publish without the user's "ok". Never use TikTok/Instagram (YouTube only for now).

# jaritangan.studio — Wealthnest Tools

<p align="center">
  <img src="https://img.shields.io/badge/Stack-TypeScript-1E293B?style=flat-square&logo=typescript&logoColor=white" alt="Primary Stack: TypeScript" />
  <img src="https://img.shields.io/badge/License-Apache--2.0-475569?style=flat-square" alt="License: Apache-2.0" />
</p>

Repo ini adalah sistem produksi di balik **jaritangan.studio**, kanal
edukasi psikologi uang format pendek. Brand-nya sudah rebrand total dari
Wealthnest IDN menjadi jaritangan.studio pada 17 Desember 2026; nama repo
tetap `Wealthnestidn` sebagai nama historisnya. Repo ini membawa satu video
dari draf naskah pertama sampai berkas vertikal final yang siap unggah:
naskah dan storyboard, produksi suara, kit komponen Remotion yang bisa
dipakai ulang, render per chunk, dan gerbang mutu yang dilewati setiap
video terbit.

Halaman project: [avenia.my.id/jaritangan-studio](https://avenia.my.id/jaritangan-studio/).
Repo publik: https://github.com/aryarifki/Wealthnestidn. Kode berlisensi
Apache 2.0; lihat `LICENSE`.

## Kanal resmi

| Platform | Alamat | Status |
| --- | --- | --- |
| Instagram | [@jaritangan.studio](https://www.instagram.com/jaritangan.studio/) | Nama tampil "jaritangan.studio \| Psikologi Uang", logo sidik jari |
| YouTube | [@jaritangan.studio](https://www.youtube.com/@jaritangan.studio) | Nama kanal "jaritangan.studio \| Psikologi Uang", avatar dan banner logo sidik jari |
| Facebook | [facebook.com/jaritangan.studio](https://www.facebook.com/jaritangan.studio/) | Username, avatar, dan sampul sudah jaritangan.studio; nama tampil Page masih "Wealthnest Indonesia Channel" menunggu permintaan perubahan nama lama selesai |
| TikTok | @wealthnestidn | Masih memakai username lama |

Seri **Kaya Tapi Bohong** adalah seri di dalam jaritangan.studio,
membedah gaya hidup yang terlihat kaya padahal ditopang cicilan dan
kebutuhan status; nama seri ini bukan nama kanal.

## Table of Contents

<details>
<summary><strong>Expand Table of Contents</strong></summary>

- [Kanal resmi](#kanal-resmi)
- [What this repository is](#what-this-repository-is)
- [Workflow + skills](#workflow--skills)
- [The three formats](#the-three-formats)
- [Brand system](#brand-system)
- [The component kit](#the-component-kit)
- [Production pipeline](#production-pipeline)
- [Quality gates](#quality-gates)
- [Reproducing a video from a fresh clone](#reproducing-a-video-from-a-fresh-clone)
- [Repository layout](#repository-layout)
- [Commands](#commands)
- [Deliberately not in this repository](#deliberately-not-in-this-repository)
- [Maintenance](#maintenance)
- [Ownership and license](#ownership-and-license)

</details>

## What this repository is

The channel publishes one kind of video: a vertical education short of about one hundred seconds that explains one money psychology idea with verified numbers. Production is written as code. Narration is synthesized, timing comes from speech recognition on the final audio, and every visual element is a React component in a Remotion composition, so a finished video can be rebuilt exactly from the files in this repository.

The binding production rules live in two internal rulebooks written in Indonesian: `BRAND.md` at the repository root and `video/KIT.md` for the component kit. This README is the public overview; the channel status above is current as of 30 December 2026, and the technical sections below describe the production system. It never overrides the rulebooks.

## Workflow + skills

This project runs as a workflow plus an agent skill, two layers with
different jobs. This repository is the workflow: `BRAND.md`, `video/KIT.md`,
the Remotion code, the tools, the voice route, and the per video artifacts.
The skill, `jaritangan-studio` (created 30 December 2026), is the
instruction layer for whichever agent runs a production: the locked rules,
the verdict gates, and the order of work, pointing back to this repository
and to the channel status notes instead of copying episode state. The
workflow without the skill can drift from the locked rules; the skill
without the workflow has no pipeline to execute.

The older Wealthnest era skills are retired as entry points.
`wealthnest-script-audit` was deleted on 30 December 2026, its content
covered by the new skill and `BRAND.md`. `wealthnest-dynamic-illustration`
is superseded and kept only as a technical reference for its motion
primitive catalogue.

## The three formats

Every video is produced in one of three locked formats. Before any production the agent asks which format and actively recommends one, with a written recommendation that weighs topic fit, data strength, variety against the previous video, and production cost. The channel owner makes the final call.

### Format 1, Mascot

Format 1 tells its story with motion graphics over calm abstract backgrounds. The backgrounds come from a library of twenty original images generated procedurally from the official palette, ten in light mode and ten in dark mode, and they stay almost still while the foreground carries the story. Motion graphics deliver about 90 to 95 percent of the visual information: kinetic text, cards, diagrams, counters, charts, stamps, and icons animated on each narration beat.

The channel mascot, a professor owl drawn as flat 2D vector art, appears small and selectively, only on beats that need a presenter, an explainer, or a reaction. Illustrated panels from external generators are no longer the default stage. An animated clip serves only as small support, and only when the subject has natural motion while the camera stays steady.

Format 1 carries the channel signature segment, Jejak Tape, and it uses the chunk caption system described below.

### Jejak Tape

Jejak Tape is a detective style segment that reads broker flow data from the channel's own market database, SMtracker, for the stock under discussion and presents it as an evidence board in dark mode, with the mascot in its detective pose. Every signal chip, broker figure, and verdict comes from a database query made on the production day, and the data date is cited on screen. The honesty rules are strict: the tape is reported as it is, mixed signals are reported as mixed, the absence of a single mastermind is a legitimate finding, and the segment never issues a buy or sell signal and never predicts a price direction. The verdict always connects back to the psychology lesson of the video.

### Format 2, Kinetic

Format 2 is a kinetic typography documentary style. Typography itself is the stage: there is no mascot, no illustrated stage panel, and no caption track of any kind. The narration text appears in full as kinetic typography in the middle band of the frame, built cumulatively word by word on the recognition timings of the final audio, so no second text layer ever duplicates the narration. The freed lower band is filled by expanding the diagrams and illustrations of the scene.

Large words use Anton and small connective words use Playfair Display Italic. Public domain black and white photographs with a small credit inside the frame may support a scene. Every motion in Format 2 carries a sound cue, finished text blocks stay readable until their sentence ends, and typography that has appeared persists inside a scene until the deliberate scene transition.

### Format 4, Dynamic Data Infographic

Format 4 (locked 19 December 2026, already used in production, for example
the December 2026 dividend and online lending videos) is a full dynamic
data infographic: no mascot and no pure kinetic typography stage. The stage
is a navy gradient background with a fine grid, animated data elements that
build cumulatively on each narration beat, a running ticker label below the
safe zone, and a small source citation at the lower right in the exact form
"source: <source name>". It is the format of choice when the story is
carried by verified numbers that deserve to be seen moving, not just heard.

## Brand system

### The Terminal palette

The official palette is the Terminal palette, taken from the channel companion site terminal.avenia.my.id, a warm Material 3 scheme with a light mode and a dark mode. It replaced every earlier palette for all formats. Every text and background pair below is measured to pass WCAG AA contrast, and no colour value is adjusted locally.

Light mode:

| Role | Value |
|---|---|
| Background | `#F9EDE1` |
| Pattern and card layers | `#F3E7DB`, `#EDDFD3`, `#E7D8CB`, `#E2D1C4` |
| Brightest card | `#FFFFFF` |
| Main text | `#1E1A17` |
| Secondary text | `#4E453F` |
| Accent, with white text on fills | `#8C5000` |
| Accent container, with its text | `#FFDCC2`, text `#2D1600` |
| Positive | `#166534` |
| Negative | `#991B1B` |
| Borders, lines only | `#84746A`, `#D7C2B4` |

Dark mode:

| Role | Value |
|---|---|
| Background | `#141210` |
| Pattern and card layers | `#1C1916`, `#211D1A`, `#2B2622`, `#36302A` |
| Deepest tone | `#0B0A08` |
| Main text | `#EBE0D9` |
| Secondary text | `#D7C2B4` |
| Accent, with dark text on fills | `#FFB879`, text `#4B2800` |
| Accent container, with its text | `#6B3B00`, text `#FFDCC2` |
| Positive | `#10B981` |
| Negative | `#F43F5E` |
| Borders, lines only | `#9F8D83`, `#52443C` |

### Layout and safe zone

Branding inside the video is a small watermark at the top right only: the fingerprint logo lockup with the name jaritangan.studio. There is no intro; an intro after the hook is a Vexy rule and applying it here is a scope error. (TikTok itself still carries the old @wealthnestidn username; see Kanal resmi above.) The main content block lives in the middle band of the frame, its top edge between about 26 and 32 percent of frame height and its center between about 42 and 48 percent. An accent progress bar runs along the bottom edge. Chapter numbers are banned in every format.

Platform interface elements overlay the edges of a vertical video, so all essential typography and elements keep inside a strict safe zone on the 1080 by 1920 canvas: the content box runs from x 90 to x 990, nothing essential sits below y 1530, and the lower right action rail stays free of essential text. Decorative backgrounds may fill the whole frame; text may not leave the box.

### Logo, fonts, and sound

Logo kanal sejak rebrand adalah ikon sidik jari hitam dalam blok putih
bersudut terpangkas di latar hitam, dipakai sebagai avatar Instagram,
YouTube, dan Facebook, dengan lockup "jaritangan / .studio" untuk banner
dan sampul. Logo lama Wealthnest (huruf W emas) pensiun sebagai identitas
kanal. Di dalam video, tanda logo tampil hitam-putih dari
`logo-mark-black.png` dan `logo-mark-white.png` di `video/public/`; adegan
terang atau gelap menentukan mana yang dirender.

Format 1 text uses Baloo for banners, titles, large numbers, and captions, with Plus Jakarta Sans for body text and labels. Format 2 uses Anton and Playfair Display Italic as described above.

The backsound is generated per video with Flow Music, dynamic per chapter; if a generated bed does not fit, a new one is generated instead of forcing it. The old Vox music assets were deleted on 17 December 2026 and must not be used. One official sound effects library lives in `video/public/sfx/`; every sound effect that airs must have a clean licence recorded per file, CC0 preferred. Motion without a sound cue is treated as a production defect.

### Captions, Format 1 only

Chunk captions belong to Format 1 only. A caption shows a chunk of two to three consecutive words from the script, with every word of the chunk visible at once. The word being spoken sits on a solid accent pill that hugs only that word, following the accent pair of the mode on screen, while the other words render solid white with a thin dark halo. Chunks change by hard cut. Caption text always comes from the script; speech recognition supplies the timing and never the words. The standard closing scene follows the captions: a follow and share invitation whose spoken line is rendered inside the main narration take, never as a separate clip, so its voice and tempo match the rest of the video.

## The component kit

`video/src/kit/` holds the reusable Remotion components that assemble a video, imported from a single entry point. `video/KIT.md` is its full manual. The inventory:

- `theme.ts` — the official Terminal palette for both modes, the background library mapping, and Indonesian number formatting.
- `timing.ts` — the scene boundary pause model and its acoustic gap validator.
- `primitives.tsx` — entry animation wrappers with rotated variants, the selective mascot slot, per beat sound cues, mode aware cards, data citations, accent banners, and tilted stamps.
- `branding.tsx` — the top center branding block and the accent progress bar.
- `captions.tsx` — the chunk caption system, Format 1 only.
- `shell.tsx` — full screen abstract scene backgrounds and the cover wipe transitions between scenes.
- `dataviz.tsx` — animated counters that land exactly on verified values, a line chart, a bar chart, a counter stack card, and a flat range band for quiet periods.
- `comparison.tsx` — verdict comparison cards in two layouts, side by side and stacked, which productions rotate between videos.
- `jejaktape.tsx` — the Jejak Tape evidence board, evidence cards, and verdict block, always in dark mode.
- `checklist.tsx` — the cumulative lesson checklist whose items persist until the scene ends.
- `cta.tsx` — the standard closing scene, with follow and share buttons pressed on the exact spoken words.
- `ilustrasi.tsx` — the IlustrasiProgram family described below.

### IlustrasiProgram

IlustrasiProgram is a family of layered vector illustrations that draw and build themselves progressively, beat by beat, following the narration. It exists so that a video can be understood with the sound off. Its members are `BatangBandingModal`, a unified capital comparison diagram; `KurvaMajemuk`, a compounding curve that draws itself at a speed set by the narration timing; `PonselRetak`, a cracked screen phone whose fake profit application lights up and later dims for the empathy beat; `NotifikasiCuan`, cumulative fake instant profit notification cards; and `TigaPilar`, three pillars that build one by one and close with a beam that may stay purely decorative when its phrase already appears in the headline.

### The unified diagram rule

A comparison between magnitudes of different orders, such as small capital against large capital, is always drawn as one single diagram. Bar heights use a compressed visual scale so both sides stay clearly visible with a slight to moderate height difference. There is never a second diagram, an inset, or a magnifier added to rescue an invisible bar. Honesty lives in the figures: the exact values are labeled prominently on both sides, and the on screen note states plainly that the figures are exact while the bar heights are compressed. A counter that is still counting toward its final value, passing through zero and intermediate values on the way, is normal locked behaviour and is never treated as a defect.

### The variety guard

The kit never freezes the scenes of one video into a template. Only the brand frame is constant: branding, captions where the format uses them, palette, safe zone, boundary pauses, and the progress bar. Everything inside the frame must vary between videos: backgrounds, chart variants, comparison layouts, mascot poses, entry directions, and scene order that follows the shape of each story. The storyboard step runs a written variety checklist, and when a story needs a pattern that does not exist yet, a new variant is added to the component instead of forcing an old one.

## Production pipeline

1. **Topic and format.** The topic is picked from the money psychology topic bank or from verified market data, and the format decision follows the rule above.
2. **Script and audit gate.** Scripts follow the ruanganpsikologi pattern: a wound or status hook in the first two seconds, a memorable concept label, a numbered list, a save bait with a series hook, a one word comment call to action, and a series promise in the caption, rejecting manipulation and unanchored claims; exactly one save invitation per video. The script is written sentence by sentence, one sentence per visual beat, and passes a retention audit: the first sentence states the claim itself with no meta introduction, every beat earns the next, one single takeaway governs the whole script, and an empathy beat precedes the harshest line whenever the topic touches victims of scams. Every figure is verified arithmetically, and market data is queried on the production day. The channel owner audits the script before any production step begins.
3. **Storyboard.** Every sentence receives its visual plan in a storyboard document stored under `content/`, including archetype and variant choices, the data to show, and sound cues per beat.
4. **Voice.** Narration is produced as one single generate, sent straight to the channel owner without an agent audit, through the Gemini API (`voice/tts_api_penuh.py`) using the Orus expressive preset on the `gemini-3.8-flash-lite-tts` model and the locked documentary style prompt; the conditioning recipe and the tempo quality control every take must pass are documented in `voice/README-TTS-API.md`, chosen for varied intonation: questions lift, statements land at varied depths, and each sentence stresses its key word or number. The opening of every render is checked by speech recognition, because the style prompt text must never be spoken aloud, and all numbers in the script are spelled out as words. An approved narration take is final and is never replaced wholesale; a defective segment alone is replaced with a take selected by measured timbre distance.
5. **Pause build.** The universal voice pause rule (locked 15 December 2026, all formats) inserts silence from the real word alignment before any verdict or render: +0.70 seconds after the opening sentence, +0.45 seconds at sentence and section boundaries, and +0.65 seconds before the closing sentence, on top of the natural pauses. Insertion points sit at the true end of speech, machine verified; audio is never time stretched, and a raw take without the pauses is not a final candidate. The first spoken words must match the first script sentence exactly, with no director's notes tail.
6. **Timing props.** Word and sentence timings are derived from speech recognition on the final paused track. Recognition supplies timing only; displayed text always comes from the script.
7. **Assembly.** The composition is assembled from the kit: brand frame, one scene per sentence range, cover wipe transitions at scene boundaries, data layers drawn programmatically from real values, and a sound cue on every motion.
8. **Quality control and render.** Stills first quality control, then the chunked render described below on the official render worker (InstaBox, with the main VM as backup), then a full decode verification of the finished file. On screen text is viewer text only: beat, scene, file, or production labels never appear in a frame, transitions included.

### Chunked rendering and the chunk lifecycle

Long renders run in chunks of 400 frames through the scripts beside the compositions, for example `render-chunks.sh` and the per video variants such as `render-chunks-opini-v3.sh`. Each finished chunk is verified by frame count and skipped on a rerun, the chunks are concatenated with FFmpeg, and an interrupted render loses at most the chunk in progress.

The official render worker is InstaBox (locked 21 December 2026), with the main VM as backup; other machines render only on the channel owner's explicit per production order. Render speed never trades against quality.

When a video is published, its chunk folder is registered in `video/chunk-manifest.tsv` with the publication date. `cleanup-chunks.sh` deletes the chunk folders of published videos fourteen days after publication; a folder whose entry carries the never delete marker is kept permanently, and chunks of unpublished videos are never deleted. What is kept forever is the final video, the composition, the script, the props, and the voice files, so any video can be rebuilt with one full render.

## Quality gates

### Mute comprehension

Every video must be fully understandable without sound. Core claims appear as large typography, numbers appear as counters and figures, and metaphors are drawn by the illustration layer, so a viewer who mutes the video loses nothing essential. Quality control includes a silent pass: the stills at every sentence boundary are reviewed as a sequence of silent images, the whole argument must read without audio, and any scene whose meaning depends on hearing the narration is redesigned before the final render.

### The five anti defect gates

These gates were locked after a screenshot audit of video number 7 caught defects that settled frame checks had passed. A failure on any single gate sends the video back for repair and a new quality control round.

1. **Text exclusion zones are a build constraint, not a final check.** Every text block owns a bounding box that no illustration element, card, phone, beam, or motif may enter on any frame, including entry and exit animations and sentence transitions; the zone is computed from the full motion range of each element. Text of the next sentence never appears before the current block has fully exited.
2. **Quality control stills are taken at vulnerable frames, not only at settled frames:** the midpoint of every sentence transition, the midpoint of every counter animation while its number phrase is being spoken, and the densest frame of every illustration scene. A defect that appears only briefly in mid animation is still a defect.
3. **No phrase appears twice inside one frame** across headline, illustration labels, stamps, and beams. When one phrase must serve two roles, one of them renders without text, as a purely decorative element.
4. **Comparison diagrams follow the unified diagram rule** above, with exact and prominent figures on both sides.
5. **Frame fill is checked per narration beat, not per scene.** No beat may carry a large dead area; compositions grow or gain narration faithful supporting elements until content reaches about 80 percent of frame height inside the safe zone.

### Standing visual rules

Finished text blocks obey the read hold rule: they stay fully readable until their narration sentence ends, plus a short settle beat, and never exit mid sentence. Inside a scene the build is cumulative: typography that has appeared persists while later typography arrives, elements leave only at deliberate scene transitions, and no visual element may overlap text. Counters start together with the spoken number phrase, with anticipation of at most 0.3 seconds, land exactly on the narrated value at the end of the phrase, and run under the coin tick sound that closes with a ding on the final value. In dark scenes the render order is fixed as background, then illustration, then text, and illustrations behind text are dimmed or given a backing plate so the text always wins.

## Reproducing a video from a fresh clone

Everything needed to rebuild a channel video exactly is in this repository: the rulebooks, the voice scripts, the component kit, the assets (fonts, backgrounds, mascot set, logos, sound library), and every composition, props file, script, storyboard, and publishing package under `content/` and `video/src/`. What is deliberately not here is listed at the end of this README: credentials, narration WAV files, and render chunks. Narration is regenerated from its script; chunks are a render cache, not a source.

### Prerequisites

- Node.js with npm (the Remotion toolchain in `video/`), FFmpeg and ffprobe on the PATH, and Python 3 for the voice and timing tools. Run `tools/setup.sh` once for the whisper.cpp timing toolchain.
- Your own Gemini API key for narration. No key ships with this repository; `voice/README-TTS-API.md` shows the three ways to supply one (environment variable or a gitignored local file). Key values are never printed by the scripts and must never be committed.
- Rendering runs on the official render worker with the main VM as backup; a fresh clone can render locally with the same chunked scripts.

### The rulebook map

Read in this order; higher entries win any conflict.

1. `BRAND.md` — the locked brand and production rules: formats, palette, voice, pauses, covers, hashtags, and the numbered production rules. Supreme over everything else.
2. `video/KIT.md` — the component kit manual and the 25 quality gates every finished video must pass.
3. The `jaritangan-studio` agent skill — the instruction layer described above: locked rules, verdict gates, and order of work for every production. It replaces the retired Wealthnest era skills; `wealthnest-script-audit` was deleted on 30 December 2026 and `wealthnest-dynamic-illustration` remains only as a motion primitive reference.
4. `gemini-skill/` — the Gemini skill package used for pre-production in the Gemini web app, with its own install README. Its BRAND and KIT reference files are copies of entries 1 and 2 and go stale when those change.

### The end to end flow

1. **Pre-production.** Draft the production package (script, storyboard, publishing package) with the Gemini skill or directly, following the template in `gemini-skill/wealthnestidn/references/`.
2. **Script audit.** Audit the script under the `jaritangan-studio` skill: hook, retention, payoff, verified figures, duration class, then prepare the TTS variant (numbers spelled out, per the variant rules in BRAND.md). The format choice (Format 1, 2, or 4) is asked, recommended, decided by the channel owner, and recorded before production.
3. **Voice.** Generate one full API take with `voice/tts_api_penuh.py` (Orus, `gemini-3.8-flash-lite-tts`), then pass it through the tempo and recognition quality control in `voice/README-TTS-API.md`. Insert the universal voice pauses (+0.70 opening, +0.45 boundaries, +0.65 before the closing), derive word and sentence timings from recognition on the final track, and write the props file.
4. **Composition.** Build the composition from the kit in `video/src/kit/` under the storyboard, register it in `video/src/Root.tsx`, and typecheck.
5. **Render.** Chunked render on the official render worker (InstaBox; main VM backup). Concatenate the chunks.
6. **Quality gates.** Run all 25 gates from `video/KIT.md` on the joined file, including the quarter second text integrity sweep (gate 25) and the silent pass. One clipped or covered glyph anywhere, transitions included, fails the video.
7. **Cover and publishing package.** Render the cover composition, verify it at 270 by 480, and complete the publishing package under `content/` (titles, captions, 3 to 5 targeted hashtags). Instagram and Facebook publish simultaneously as one crosspost, verified on both surfaces with two URLs reported; a follow up Page upload happens only when the crosspost provably did not go through. Publishing itself is a separate, explicit step.

## Repository layout

```
wealthnest-tools/
├─ README.md          this public overview
├─ CHANGELOG.md       dated history of the system and its rules
├─ BRAND.md           internal brand and production rulebook (Indonesian)
├─ skills/            retired Wealthnest era skills (superseded; see Workflow + skills)
├─ gemini-skill/      the Gemini pre-production skill package (see its README)
├─ render/kaggle/     optional parallel render path on Kaggle CPUs (see its README)
├─ LICENSE            Apache 2.0
├─ content/           scripts, storyboards, topic bank, hook formula bank, style studies
├─ voice/
│  ├─ tts_api_penuh.py  production voice route: one full API take with key failover
│  ├─ tts_api_batch.py  harvests one full take per key for tempo QC selection
│  ├─ README-TTS-API.md  how to supply your own Gemini key and run the voice route
│  ├─ gemini_tts.py   earlier Gemini narration renderer (archive)
│  ├─ qc.py           voice quality control: tail energy scan plus recognition check
│  └─ luna/           the channel owner recorded voice path on Kaggle GPU (archive era)
├─ tools/
│  ├─ setup.sh               prepares FFmpeg checks, whisper.cpp, and yt-dlp
│  ├─ check-updates.sh       reports installed against latest versions, applies nothing
│  ├─ caption_timestamps.py  whisper.cpp wrapper that emits word and sentence timings
│  ├─ build_sfx.py           synthesizes the official sound effects library
│  └─ build-bg-abstrak.py    generates the twenty original abstract backgrounds
└─ video/
   ├─ package.json, tsconfig.json, remotion.config.ts
   ├─ KIT.md               component kit manual (Indonesian)
   ├─ chunk-manifest.tsv   chunk folders with publication dates
   ├─ cleanup-chunks.sh    deletes published chunk folders after fourteen days
   ├─ render-chunks*.sh    chunked render scripts, generic and per video
   ├─ src/                 Root.tsx, all compositions, props files, and the kit/ components
   └─ public/              logos, mascot poses, background library, sound effects library
```

## Commands

Video work, from the `video/` directory:

```bash
npm install            # once: Remotion and tooling
npm run studio         # interactive preview in the browser
npm run typecheck      # TypeScript check across all compositions
npm run render         # renders the Short composition to video/out/short.mp4
```

Any registered composition can be rendered directly:

```bash
npx remotion render src/index.ts VideoOpini out/video-07.mp4 --props src/propsOpini.json
```

Chunked render and lifecycle, also from `video/`:

```bash
bash render-chunks-opini-v3.sh   # chunked render of one production, resumable
bash cleanup-chunks.sh           # deletes published chunk folders past their fourteen days
```

Voice and timings, from the repository root, after one run of `tools/setup.sh`:

```bash
export GEMINI_API_KEY="your key"
python3 voice/tts_api_penuh.py content/<script>-tts.txt --outdir output/<video> --expect-sentences 20
python3 voice/gemini_tts.py content/<script>.md --voice Orus --out output/<name>.wav
python3 voice/qc.py <segments directory> <manifest or script>
python3 tools/caption_timestamps.py <narration>.wav --out captions.json
```

## Deliberately not in this repository

- API keys and credentials of any kind: `.env` files and `kaggle.json` are excluded by `.gitignore`, and key values are never printed or written into files.
- The channel owner voice reference audio (`ref*.wav`) and rendered narration WAV files, together with every `output/` folder. Production audio is always regenerated from its script. The single exception is the official sound effects library in `video/public/sfx/`, a brand asset that is tracked on purpose.
- External tool sources that `tools/setup.sh` rebuilds or downloads again: `tools/whisper.cpp/` and `tools/bin/`.
- `video/node_modules/` and `video/out/`, plus the working narration and caption files that production drops into `video/public/`.

## Maintenance

The Remotion toolchain in `video/` is at 4.0.552 (30 December 2026). Dependabot opens weekly pull requests for the npm dependencies in `video/`, with the Remotion packages grouped into a single group, and updates land only through reviewed pull requests. `tools/check-updates.sh` reports installed against latest versions for npm, yt-dlp, whisper.cpp, and FFmpeg; it reports only and applies nothing.

## Ownership and license

The logos in `video/public/` and the editorial content in `content/` belong to the jaritangan.studio channel (formerly Wealthnest IDN). They are present as the working material of a live pipeline, not as assets for reuse: anyone who clones this repository must replace them with their own logos, scripts, and content. The code is available under the Apache 2.0 license in `LICENSE`.

---

<p align="center">Maintained by <a href="https://github.com/aryarifki">Arya Rifki</a> · <a href="https://avenia.my.id">avenia.my.id</a></p>

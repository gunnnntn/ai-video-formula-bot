// ai-video-formula-bot — Best AI Video Formula for Animation (make.fun)
// Writes one formula text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR for local tests).
// Node stdlib only. No network, no starter-kit code.
//
// BRAINSTORM (ONE-LINER-STANDARD.md, L-024 criteria-first, L-015 avoid cliche):
// 4 variants drafted, judged on judge criterion #1 first (full formula:
// template + workflow + toolchain + settings + per-scene prompts), then
// character/sound/quality locks, then clarity/repeatability:
//  - Variant A (template-first, dense, 965 chars): GUGUR — covers all
//    criteria but terse abbreviations ("S1/S2/S3", "4/10") are slightly
//    harder for another creator to rerun verbatim tomorrow.
//  - Variant B (workflow-first prose, 1373 chars): GUGUR — clearest, but
//    over the 1000-char gate; cannot be submitted as-is.
//  - Variant C (minimalist, 623 chars): GUGUR — complete on paper but thin:
//    workflow detail and per-scene prompts are compressed, so it risks
//    losing criterion #1 against any fuller formula.
//  - Variant B' (numbered workflow, 986 chars): DIPILIH — same numbered
//    structure as B compressed to fit the gate; every judge criterion is
//    named explicitly (template, workflow, tools, settings, char/sound/
//    quality locks, 3 Milo scenes, carry-over rule), in an order a creator
//    can follow step by step tomorrow.
// Lessons applied: L-024 (criteria-first), L-015 (no cliche first answer —
// the "just reuse the same prompt" one-liner was rejected as a variant),
// L-032/L-034 (raw score does not transfer across bounties; judge on the
// brief's own criteria), L-038 (entrypoint written + revised in >1 message).
// Gate check (verified locally): entry is 986 chars, UTF-8, 1-1000 — see README.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `LOCK CHARACTER, SOUND & QUALITY — AI ANIMATION FORMULA
1 CHAR LOCK: one sheet, never reworded: Milo, small orange tabby, big green eyes, blue knitted scarf. Milo_ref.png + seed 42 in EVERY prompt.
2 TEMPLATE: [sheet]+[action]+[place]+[light]+[style]+[camera], same order every scene.
3 WORKFLOW: sheet+ref, storyboard, generate, compare each frame vs ref, sound, edit.
4 TOOLS: Midjourney (stills), Kling/Runway (motion), ElevenLabs (voice), CapCut (edit).
5 QUALITY: 9:16, 24fps, Pixar-style 3D, soft warm light, motion 4/10, slow smooth camera.
6 SOUND: Milo = one warm meow, same ElevenLabs voice ID; soft rain loop -18dB; one gentle piano track, 60bpm, all scenes.
7 MILO + THE RAIN LANTERN. S1 Milo walks alone in gentle rain, lantern unlit. S2 lantern glows warm gold, rain turns to sparkles. S3 Milo shares the light with friends under one big umbrella.
8 CARRY-OVER: each scene starts from the last frame + same seed/sheet/voice; if Milo drifts, raise ref weight and regenerate.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);

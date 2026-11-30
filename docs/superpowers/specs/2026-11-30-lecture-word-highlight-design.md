# Lecture: highlight what the voice says

**Why.** When the narration reads a long formula ("1 over E minus v is minus the natural log of E minus v")
it becomes a stream of letters. Lighting up each symbol in the formula on screen while the voice names it
lets the learner follow along.

**Approaches considered.**
1. Estimate word times from text length (no new services). Off by 0.1–0.6 s on a one-sentence test, drifts on long lines.
2. Keep the Chirp3-HD voice and measure word times with Google Speech-to-Text on each generated MP3 — **chosen**.
3. A voice that reports word times itself: Neural2/Wavenet SSML marks (rejected: cadence and tempo judged
   horrible), Studio (no marks), Chirp3-HD/Gemini (no timepoints), ElevenLabs/Azure (new account, not needed).

**Design.**
- Server: `GET /api/tts/<id>.json` → `{ times: [start seconds of each word of the spoken line] }`. The first request
  runs Speech-to-Text (`v1p1beta1/speech:recognize`, word time offsets, 24 kHz — TTS is asked for 24 kHz
  so the rate is known) on the cached MP3, aligns the heard words to the known line (`alignWords`: longest common
  subsequence, unmatched words spread by length) and caches `<id>.json` next to the MP3. Same allow-list as the audio.
- Browser: while a line plays, the word at `audio.currentTime` is looked up; if it names a symbol (single letter,
  Greek name, number) every matching KaTeX glyph in the current formula (newest derivation step's lines, or the
  current board item) gets `.lec-hl`. Until the timings arrive, and in captions-only mode, `estimateTimes` is used.
- Not in scope: subscripts ("R 1" lights every R), syncing term slides to words (next step, builds on these timings).

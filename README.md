## Monster voices

Monster Male 2 and Monster Male 3 are custom adult male choices. They generate the normal Male 2 (140 Hz default) or Male 3 (125 Hz default) voice first, then stack time-preserving Rubber Band pitch shifts at −12 and +12 semitones over it. Default levels are regular 100%, low 65%, high 45%; each can be adjusted from 0–150%. A shared master gain prevents clipping. All layers use the same text, duration, pronunciation edits and performance, including singing and monotone. Regular Male 2 and Male 3 are unchanged.

## Current voice and effect update

Male 2 defaults to **140 Hz**. Added 10 custom adult male (Male 48–57), 10 adult female, 5 synthetic boy and 5 synthetic girl voices. Custom choices are grouped by family. Female characters use the two native TruVoice female foundations and Microsoft Mary; child-style characters use tract, excitation and cadence changes as well as pitch. These are synthesized characters, not recordings of specific children. Added 20 new rhythmic, stereo, spectral and space effects.

### Original MacinTalk over STAR

The original Mac voices are available through the same public STAR service used by WebsimTalk: https://speech.seedy.cc/. The app contains 95 observed original voice/version choices spanning Lion, Snow Leopard, Leopard and Tiger. These are online provider voices, **not the removed local recreations**. Their actual availability depends on connected providers; Check online availability queries the current list. Text is sent only when synthesizing or previewing a selected online voice. Audio files stay local. Other voice families continue to synthesize locally.

The client uses STAR's documented revision-4 WebSocket protocol (`star-client.js`) so it does not depend on cross-origin HTTP permissions or a public CORS proxy. Returned audio is decoded in the main thread, then handed to the DSP worker for decimal pitch/speed changes, effects and export. Singing supports up to 12 words per online request and reuses a bounded in-memory cache. Cancellation closes the socket; failures are shown rather than silently substituting a different voice. The STAR URL can be changed to another compatible server. For an independently hosted method, run the [STAR coagulator and macsay provider](https://github.com/samtupy/star) on a Mac with the desired installed voices, using provider names that match the selected catalogue. Hosting such a service is separate from GitHub Pages; the editor itself remains static.

Validation: `node tests/family-update.test.cjs`, `node tests/star-client.test.cjs`, and the earlier performance/reference suites. The original service returned Fred audio in a live check. The full online audio/worker pipeline, singing and WAV export are also exercised in the browser with recorded original Fred audio; live provider synthesis can still stall even while its voice list is available. Public online services can disconnect, stall, or remove providers; no offline MacinTalk engine is bundled. For a direct fallback, use Open original WAV directly, save the returned audio, and Import generated WAV. For an alternative automatic transport, install the Python websockets package and run tools/star-http-bridge.py on your computer, then set the STAR URL to ws://127.0.0.1:8766/. It uses the public HTTP synthesis API rather than a speech-provider WebSocket request, binds only to loopback, and contacts only speech.seedy.cc. Browsers may require permission for a local-network connection; a same-computer local HTTP hosting setup is another option.

# VoiceEditorWeb · SwingCrush

## Host it

1. Extract this ZIP.
2. Upload the contents of `SwingCrush_GitHub_Pages` to the root of a GitHub repository. Keep `index.html`, `sapi4.wasm`, and `wasm_exec.js` together.
3. In the repository, open **Settings → Pages → Deploy from a branch**, choose the branch and `/ (root)`, and save.
4. Open the Pages URL. The site works on mobile and desktop with no backend or Windows installation.

For a local test, run `python3 -m http.server 8000` in this folder and open `http://localhost:8000`. Original-compatible synthesis requires HTTP/HTTPS; a directly opened HTML file can still use the sample-derived voice engine.

## Agent voices

The default engine is the OpenSAPI4 reimplementation of L&H TruVoice. Male 2 uses Adult Male #2 (Sidney); Male 3 uses Adult Male #3 (Eddie). The custom section includes Male 1 and Male 4–27, built from eight male foundations with deliberately contrasting vocal-tract, excitation and delivery profiles. The nasal Male 7, raspy Male 11 and goofy Male 12 retain their requested characters. Their numbered app labels do not imply unmodified original TruVoice presets. The earlier sample-derived engine remains selectable.

Natural intonation and pronunciation come from TruVoice in original-compatible mode. Source Character, Clarity and Expression controls belong to sample-derived mode and are hidden in original-compatible mode. Pitch, tempo, wobble, telephone filtering and pronunciation corrections are available with both engines.

The pronunciation editor supports respelling, phonemes, stressed vowel, word speed, emphasis, and start/end pitch. Drag the two endpoints of each word's pitch line or edit the numbers. Word preview does not replace a track. Dictionaries can be exported/imported as JSON; browser-local storage also remembers them when available. Corrections apply to all twenty-seven Agent voices.

Your text and audio are processed locally. Original-compatible synthesis downloads the included WebAssembly file, not your audio or text. No hosted speech API is used.

## Swing

Auto now moves the full signal instead of mixing unchanged tonal audio with delayed percussion. This avoids doubled original/swung attacks. Auto/Tight use transient-aligned anchors; Smooth retains the classic timing curve. Swing at 50% bypasses the warp. The beat detector keeps its wide range but prefers a plausible half-time interpretation above 210 BPM when strongly supported; half/double choices remain available.

A BPM estimate is not a guarantee of the intended musical meter. Check source BPM, first beat offset, and eighth/sixteenth subdivision. Existing echo/reverb presets or racks still apply if you enable them.

## Included engines and provenance

- OpenSAPI4 v0.2.0: https://github.com/phyce/OpenSAPI4/tree/v0.2.0
- Release voice data: `opensapi4-voices-v0.2.0.zip`, https://github.com/phyce/OpenSAPI4/releases/tag/v0.2.0
- Go 1.26.0 WebAssembly runtime.
- The original app also includes Rubber Band and its bundled voice/synthesis components; its in-app credits remain intact.

The port adds an embedded read-only filesystem adapter and a small JavaScript-facing synthesis wrapper. Those modified source files are in `source/`. To rebuild, check out OpenSAPI4 v0.2.0, replace its `truvoice/datapack/datapack.go` with `source/datapack-embedded.go`, place `source/sapi4-wasm-main.go` in `cmd/swingwasm/main.go`, and copy the release's `voices/truvoice` folder under `cmd/swingwasm/voices/truvoice`. With Go 1.26, build using `GOOS=js GOARCH=wasm go build -trimpath -ldflags='-s -w' -o sapi4.wasm ./cmd/swingwasm`. Copy Go's matching `lib/wasm/wasm_exec.js` beside the HTML.

The OpenSAPI4 MIT license included here is supplied by the project’s main branch (the v0.2.0 tag does not contain a license file); Go's runtime uses the included BSD license. Converted original Microsoft/L&H voice data is not covered by the OpenSAPI4 code license; its authors state that their code license grants no rights to that data. Names identify compatibility and do not imply Microsoft or L&H endorsement.

## Validation

The browser build's Male 2 and Male 3 PCM was compared with a native build of the same pinned engine and matched byte-for-byte for the test utterance. Mobile tests cover all twenty-seven original-compatible voices, word correction/preview, pitch editing, dictionary export/import, playback and WAV export. Both supplied swing tracks were rendered in full with unchanged duration; a synthetic offbeat test verifies suppression of the unswung duplicate. Older tempo maps, cutoff stutter, sample sentence mixing, and Feeder have regression coverage.

## This update

- Exactly 57 additional palette entries: 50 effects and 7 adjustable tools. Select **Latest 57** to see just these additions. The app now has 164 effect presets and 22 tools.
- Agent voices are numbered **Male 1–Male 27**. Male 8–17 add ten modified voices with different resonances, vocal-tract shapes, excitation, pacing and registers. The latest character revision uses all eight native male foundations instead of just Male 2/3.
- **Male 2 defaults to 157 Hz**, before the pitch-shift control. Its sample-derived fallback model also starts at 157 Hz. This intentionally differs from the unmodified engine default.
- New tools: Three-Band Parametric EQ, Stereo Matrix, Three-Band Drive, Transient Designer, Loop Region, Silence Trim, RMS Level Match. Tool processing happens before Cutoff Stutter. The Loop Region count includes the first play; a count of 1 bypasses the repetition.
- The new presets and their processing descriptions are listed in [CHANGELOG.md](CHANGELOG.md).

Run the offline DSP regression tests from this folder with `node tests/audio-expansion.test.cjs` (Node 18 or newer). These tests need no installed dependencies or network. Browser generation of all 17 native voices, Male 2’s requested pitch, mobile layout and WAV export were also checked.

## Distinct voice characters

- **Male 7 — Nasal:** a pinched vocal tract, a nasal resonance and an oral anti-formant.
- **Male 11 — Raspy / uncleared throat:** irregular subharmonic closure, coarse nonlinear excitation and quiet breath.
- **Male 12 — Goofy:** loose cartoon vowels, a bouncy drawl and word-aligned pitch scoops.
- Male 1 and Male 4–17 have dedicated formant, excitation and delivery profiles. Male 2 and Male 3 retain their previous reference output, with Male 2 still set to 157 Hz.
- **Voice demo** now synthesizes the currently selected character. It no longer plays a shared source recording. The uploaded-reference button is separate and visible only for Male 2/3.

Run `node tests/voice-identity.test.cjs` to synthesize all 27 voices at the same 157 Hz and matched speed, check spectral distinction, and verify that Male 2/3 match the previous output hashes. This uses the included WebAssembly engine and needs no network or additional Node packages.

## Voice sections and performance modes

The voice panel has two visible sections: **Original SAPI4** (Male 2 and Male 3) and **Custom voices** (Male 1 and Male 4–27). Selecting a voice in either section activates it. Natural Speak mode preserves the two original reference outputs.

- **Speak:** normal pronunciation and phrasing.
- **Sing:** one written word per entered note. The melody repeats if it is shorter than the text. Enter notes such as `C3 D3 F#3 Bb3`, rests such as `R`, and optional beat lengths such as `C3:2 D3:0.5 R:1`. Set the song tempo and use the pitch control to transpose. Singing uses native monotone notes and time-stretches the middle of each word while retaining short consonant edges. Limits: 80 words, 45 seconds, note octaves 2–5, 0.125–8 beats per entry, and 30–300 BPM.
- **Robotic / monotone:** native TruVoice flat-pitch character; set Robotic Texture to 0 for clean monotone. Wobble, Goofy scoops and pronunciation pitch curves are ignored. Increasing texture adds digital coloration.

### Ten new characters

| Voice | Character |
|---|---|
| Male 18 | Copper goblin: pinched upper resonance and crooked vowels |
| Male 19 | Sibilant serpent: breath and bright fricative-like color |
| Male 20 | Hollow android: separated resonances and electronic ring |
| Male 21 | Mellow velvet: smooth low excitation and gentle diction |
| Male 22 | Rusty throat: coarse irregular closure and dry grit |
| Male 23 | Pixel puppet: miniature cavities and brittle digital color |
| Male 24 | Wooden giant: deep hollow resonance and a woody midrange |
| Male 25 | Nervous gremlin: quivery speech and springy resonance |
| Male 26 | Chrome broadcaster: shifted spectral overtones over a vocal core |
| Male 27 | Corrupted Male 2: 3-bit crushing, repeated fragments and large pitch jumps |

Male 27 applies corruption after the chosen performance, so it can intentionally disrupt melody or monotone pitch. Its Corruption control blends from the clean Male 2-based voice at 0% to heavy damage at 100%. Corruption uses repeatable seeded stutters, pitch changes and sample-rate reduction.

Run `node tests/performance.test.cjs` for original-voice hash checks, native monotone pitch, sung note/rest durations and pitch, new voice output, validation and corruption checks. The existing voice-identity test now covers 27 voices at matched pitch/speed; the effects/tools test remains unchanged.


## Expanded retro voice bank

The original section contains all 10 bundled L&H TruVoice voices and all 19 Microsoft modes available in OpenSAPI4 v0.2.0 (Sam, Mike, Mary, telephone, whispers, RoboSoft and room variants). SAPI4 is an API with additional third-party engines; these 29 entries cover the two bundled engines, not every third-party SAPI4 product. Male 2 now uses the requested 140 Hz default. The 27 numbered voices remain intact. Soda Drinker adds speech-following low burps and damped bubble chirps with a rounded vocal tract.

MacinTalk recreations have been removed, including their engine, dictionary and build adapter. Custom voices now include Male 28–47, each with its own native male foundation, tract shape, excitation and resonance settings. The original numbered characters and Soda Drinker remain available.

The SAPI4 WASM build now embeds both `voices/truvoice` and `voices/microsoft` from the v0.2.0 packs. Apply source/whistler-datapack-embedded.go to upstream whistler/datapack/datapack.go as well as the existing TruVoice adapter; use the matching Go 1.26 runtime. The extra Microsoft pack is loaded inside the worker, not the UI thread.

Sing mode includes a touch piano with octave selection, note lengths, rest insertion, undo, clear, and melody audition. It writes the same editable note sequence used for voice generation. Piano audition uses a synthesized triangle tone and overtone; it is a composition aid rather than an acoustic piano sample.

Talk It! is now integrated with 20 personalities from the portable [TalkIt_OSS](https://github.com/glebasos/TalkIt_OSS) engine, pinned to 6cb35a063399e45909b12222e0cbfa1dd8cad18e, and the original application presets from [OpenTalkIt](https://github.com/glebasos/OpenTalkIt). The prior Windows-DLL limitation was based on older project information and is superseded. The engine is compiled to WebAssembly and runs in the existing audio worker. English and Spanish, normal/breathy/whispered vocal effort, decimal pitch/speed controls, singing, the piano, mixing and WAV export are supported. Talk It! uses its own portable engine regardless of the legacy engine selector. Pronunciation respellings are supported; ARPAbet overrides target the other engines. Text is limited to Latin-1; long text is chunked below the engine's 514-character limit and output is capped at two minutes. Original speech tables remain owned by SoftVoice, as upstream documents. See `source/TalkIt-data-notice.md`.

Rebuild with Emscripten 7.0.1: `EMCC=/path/to/emcc bash source/build-talkit.sh /path/to/TalkIt_OSS`. The C wrapper reserves a 2 MB stack, exports unsigned 8-bit 11025 Hz PCM, and frees prior buffers on each call. `node tests/talkit.test.cjs` checks all 20 personalities in both languages against native-build PCM hashes, plus singing, fractional controls, long text, and unsupported-character handling.

Validation: `node tests/expanded-bank.test.cjs`, `node tests/performance.test.cjs`, `node tests/voice-identity.test.cjs`, and `node tests/audio-expansion.test.cjs`.

The compiled engine is shipped as `sapi4.wasm.gz` and decompressed with the browser DecompressionStream API before instantiation. After rebuilding the WASM, gzip it before deployment.

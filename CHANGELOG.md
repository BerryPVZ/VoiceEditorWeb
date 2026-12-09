## 20p / 2006 Video

- Added a Vintage filter approximating heavily compressed early web-video audio with mono, narrow bandwidth, volume pumping and coarse spectral artifacts.
- Preserves duration and pitch; Preset amount blends the effect for preview and export.

## Monster Male 2 and 3

- Added Monster Male 2 and Monster Male 3 to custom adult male voices.
- Each stacks the unchanged regular voice with synchronized lower and upper octaves.
- Added separate regular/low/high layer levels and peak protection, with support for Speak, Sing and Monotone.

## Original online MacinTalk and family expansion

- Added 95 original Mac voice/version choices over STAR, with a visible online-service label, availability check, configurable endpoint, cancellation and local audio export.
- Changed Male 2 default pitch to 140 Hz.
- Added 10 adult male, 10 adult female, 5 boy and 5 girl synthetic custom voices, grouped in the selector.
- Added 20 effects covering harmonic tremolo, Euclidean/Morse gates, splice shuffle, stereo motion, octave slicing, pre-swells, spring/velvet reverb, tape heads and spectral shaping.

## Custom male voice expansion

- Removed all 18 MacinTalk recreations, their section, engine and dictionary assets.
- Added Male 28–47: 20 custom male characters spanning reedy, rough, airy, brassy, croaky, mechanical and projected vocal styles.
- Preserved original SAPI4, Talk It!, Soda Drinker, singing, piano and export.

## Portable Talk It! integration

- Corrected the outdated claim that OpenTalkIt required Windows DLLs.
- Added the portable TalkIt_OSS WebAssembly engine and 20 original personalities in a dedicated section.
- Added English/Spanish and vocal effort controls; connected Talk It! to singing, the piano, effects, mixer and WAV export.
- Added native/WASM PCM fixtures for every personality in both languages.

## Retro voice expansion and singing piano

- Added 8 remaining TruVoice originals and 19 Microsoft modes to the original section (29 total).
- Added a separate 18-character MacinTalk recreation section with local synthesis and export.
- Added Soda Drinker, a rounded speaking character with concurrent burp and bubble layers.
- Added touch piano, octave selection, fractional note lengths, rests, undo, clear, and melody audition to Sing mode.
- Documented the Windows-only SoftVoice dependency blocking genuine Talk It! voices in the current browser build.
- Preserved the original Male 2/Male 3 reference waveforms and all earlier custom characters.

# VoiceEditorWeb expansion

57 additions in total: **50 effects + 7 tools**. Existing entries are retained.

| Effect | Processing |
|---|---|
| DC Block | Remove DC offset and sub-audible drift with a 12 Hz high-pass. |
| Invert Polarity | Flip the sign of both channels without changing timing or level. |
| Swap Left / Right | Exchange the two stereo channels. |
| Left Channel Only | Copy the left channel to both outputs. |
| Mono Bass | Center frequencies below 180 Hz while retaining upper stereo detail. |
| All-Pass Width | Decorrelate the sides through a chain of all-pass filters. |
| Stereo Level Balance | Attenuate the louder channel to match the quieter channel’s RMS. |
| Mid-Only Drive | Saturate the center while preserving the stereo side signal. |
| Bass Left / Treble Right | Route bass to the left and treble to the right with an 800 Hz crossover. |
| Headphone Crossfeed | Blend a quiet, delayed low-frequency copy of each channel into the other. |
| Mid / Side Color | Add warmth to the center and brightness to the sides. |
| Small-Speaker Bass | Create upper harmonics from low bass to make it audible on smaller speakers. |
| Envelope Ducker | Reduce gain as the incoming envelope grows louder. |
| Soft-Knee Expander | Gradually attenuate low-level sound rather than abruptly gating it. |
| Upward Compression | Lift quieter audible passages with a bounded gain boost. |
| Parallel Compression | Blend heavy compression with the uncompressed signal. |
| Hysteresis Gate | Use separate opening/closing thresholds, a hold time and smooth gain edges. |
| Short Sustain | Reduce sustained portions while retaining attacks. |
| Long Sustain | Emphasize sustain relative to the attack. |
| Ducking Echo | Suppress dotted-eighth echoes while the source is loud, revealing them in gaps. |
| Reversed-Fragment Echo | Play delayed 140 ms fragments backward behind the source. |
| Diffused Delay | Diffuse a delayed signal through all-pass stages for a softer repeat. |
| Pitch-Tap Echo | Combine a faster fifth-up repeat with a slower octave-down repeat. |
| Dotted-Eighth Delay | Three diminishing repeats at three-quarters of the current beat length. |
| Bouncing-Ball Echo | Make successive echoes arrive closer together and fade away. |
| Spectral Gate | Suppress quiet frequency bins relative to each analysis frame’s strongest bin. |
| Spectral Contrast | Accentuate narrow spectral peaks and reduce energy between them. |
| Harmonic Stem | Extract the sustained component with a median spectral mask; separation is approximate. |
| Percussive Stem | Extract transient/percussive energy with a median spectral mask; separation is approximate. |
| Spectral Mirror | Reflect the frequency spectrum from bass to treble. |
| 95 Hz Frequency Shift | Move frequencies by a fixed amount, creating inharmonic rather than musical transposition. |
| Stereo Frequency Split | Shift left and right frequencies in opposite directions. |
| Odd Harmonic Drive | Symmetric soft saturation adds predominantly odd harmonics. |
| Even Harmonic Drive | Asymmetric saturation adds even harmonics; a high-pass removes the resulting DC. |
| Third-Harmonic Shaper | Apply the third Chebyshev polynomial; a sine input produces a strong third harmonic. |
| Fifth-Harmonic Shaper | Apply the fifth Chebyshev polynomial for a pronounced fifth-harmonic character. |
| Crossover Distortion | Introduce a small dead zone around zero, as in a poorly biased amplifier. |
| Zero-Crossing Hold | Hold the preceding half-wave’s peak until the next zero crossing. |
| Slew-Rate Limiter | Limit sample-to-sample slope for rounded, rate-dependent transients. |
| Magnetic Memory | A stateful nonlinear saturation model gives the signal a magnetic-memory response. |
| Pulse-Width Voice | Drive a pulse-width oscillator with the audio and follow its loudness envelope. |
| Peak Inversion | Invert and attenuate waveform portions above a fixed amplitude threshold. |
| Chord Resonator | Excite four narrow resonances tuned to A, C-sharp, E and A. |
| Frozen Formant Color | Hold an early spectral envelope while retaining the changing source phase and dynamics. |
| Random-Access Scrub | Read deterministic random half-beat fragments with short edge fades. |
| Palindrome Grains | Alternate forward and backward reads within small audio grains. |
| Beat Mosaic | Reorder each group of four half-beat slices into a 1–4–2–3 pattern. |
| Velocity Humanizer | Vary each half-beat’s volume with a repeatable seed without changing its timing. |
| Quiet-Beat Filler | Fill very quiet beats using the most recent sufficiently loud beat. |
| Spectral Phase Scatter | Apply fixed, repeatable per-frequency phase rotations while retaining magnitudes. |

## Seven tools

Three-Band Parametric EQ; Stereo Matrix; Three-Band Drive; Transient Designer; Loop Region; Silence Trim; RMS Level Match.

## Voices

Ten new modified voices, Male 8–Male 17, join the existing Male 1–Male 7. Male 2 now requests 157 Hz by default.

## Distinct character revision

Male 1 and Male 4–17 now draw on eight native male foundations and dedicated vocal-tract/excitation profiles rather than minor repitches of Male 3. Cepstral-envelope formant changes preserve the source carrier pitch; breath, nasal anti-formants and irregular closure add character where appropriate. Male 7 is Nasal, Male 11 is Raspy / uncleared throat, and Male 12 is Goofy. The Voice demo plays the selected generated character, while uploaded-reference playback is separate. Male 2 remains at 157 Hz and Male 3 is unchanged.

Validation includes all 17 voices at the same pitch and matched speed, unchanged reference-audio hashes for Male 2/3, finite bounded outputs, mobile generation/demo/export and the existing 57-item effects/tools suite.

## Performance modes and 27-character bank

- Split the original Male 2/3 references and the custom character bank into separate visible sections.
- Strengthened the identities of the non-reference, non-requested characters while retaining Nasal (Male 7), Raspy (Male 11) and Goofy (Male 12).
- Added ten voices, Male 18–Male 27. Male 27 is a corrupted Male 2 with seeded stutters, large pitch jumps, 3-bit quantization and strong sample-rate reduction; its intensity is adjustable.
- Added natural Speak, melody-based Sing and native Robotic/Monotone performance modes. Singing supports note lengths, rests, repeating melodies, tempo and transposition.
- Added performance regression tests for actual note pitch/timing, monotone, clean reference output, 27-character diversity and corruption.

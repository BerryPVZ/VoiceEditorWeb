#!/usr/bin/env bash
set -eu
# Requires Emscripten 7.0.1 and TalkIt_OSS 6cb35a063399e45909b12222e0cbfa1dd8cad18e.
# Usage: EMCC=/path/to/emcc bash source/build-talkit.sh /path/to/TalkIt_OSS
root="$(cd "$(dirname "$0")/.." && pwd)"
src="$1"
"${EMCC:-emcc}" -O2 -I"$src/include" "$root/source/talkit-browser.c" "$src"/src/*.c "$src"/data/*.c \
 -DTISPEECH_HAVE_ENG=1 -DTISPEECH_HAVE_SPAN=1 -DTISPEECH_HAVE_SYNTH_ENG=1 -DTISPEECH_HAVE_FRONTEND_SPAN=1 -DTISPEECH_HAVE_SYNTH_SPAN=1 \
 -sSTACK_SIZE=2097152 -sMODULARIZE=1 -sEXPORT_NAME=createTalkIt -sENVIRONMENT=web,worker,node -sALLOW_MEMORY_GROWTH=1 -sINITIAL_MEMORY=33554432 -sMAXIMUM_MEMORY=268435456 \
 -sEXPORTED_FUNCTIONS='["_talk_speak","_talk_pcm","_talk_count","_talk_rate","_tispeech_capabilities","_malloc","_free"]' \
 -sEXPORTED_RUNTIME_METHODS='["cwrap","HEAPU8"]' -o "$root/talkit.js"

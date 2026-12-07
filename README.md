# Rescue The Girl

A paper-sketch slingshot puzzle. This repository publishes the builds.

## The APK

**PaperGirl-1.0.6-fix19.apk** — 28,449,803 bytes

sha256 `349e5e9fd2078c02e2a8d084d05ed4a9321f914ba3c5e53eb0b7788ebfb69661`

Unity 6000.3.30f1, **Mono scripting backend**, **armeabi-v7a only (32-bit)**, Android 7.1 (API 25) and up, portrait.

This build carries the chapter work: 13 level rows in seven chapters (knife, lever, ball, mirror, fan, rubber, tnt), each one proven winnable with its winning window inside the build band, plus the new engine pieces behind them (mirror, rubber band, TNT, fire, fold, eraser, catch zone, fan zone), the Arabic UI, the text atlas, the voice clips and the tool HUD row. Being winnable is not the same as needing the mechanic: an audit that neutralises a chapter's mechanic and re-solves the row passes 3 of the 14 rows built so far, so the chapter ladder is still being redesigned and the number of levels with a proven necessary mechanic is 3, not 13.

Three things are true of this build and were not true of fix17, and they are stated here rather than left to be discovered:

- It is built with **Mono**, not IL2CPP. That was forced by the build machine: the 7.7 GiB box kills the IL2CPP compiler (exit code 137, out of memory) partway through generating the C++ for the assemblies, and it has no swap to fall back on. Mono needs far less memory, so the APK is larger and a little slower at runtime.
- It was built with **Unity 6000.3.30f1** on the Simular box, not 6000.2.15f1 on Kaggle, so the engine version differs from every earlier build here.
- The minimum Android version is **API 25 (7.1)**, because Unity 6.3 rejects the API 24 setting fix17 used.
- **This APK is 32-bit only.** Player Settings asks for ARMv7 and ARM64, but Unity 6.3's Mono backend builds ARMv7 and silently leaves ARM64 out: the package holds eight libraries, all under lib/armeabi-v7a, and no lib/arm64-v8a at all. ARM64 needs the IL2CPP backend, and IL2CPP could not be built here: the build machine has 7.7 GiB of RAM and no swap, and the compiler is killed (exit code 137) while generating the C++, even with a single worker, ARM64 alone and managed stripping on. A phone that refuses 32-bit-only packages will not install this build.

Not installed or run on a device. What was checked is the package itself: the version name inside the manifest reads 1.0.6-fix19, the packaged resources carry the text atlas, the voice clips and the intro, both ABIs are present, and the file re-downloads from this repository at the same size and the same sha256. Nothing here says it was tested on a phone.

### Earlier build

**PaperGirl-1.0.6-fix17.apk** — 33,130,158 bytes, sha256 `2f2d765ad9d4f14c416285f1842e2857ccd6537250271e80097ce75b1806066e`. Unity 6, IL2CPP, arm64-v8a and armeabi-v7a, API 24 and up. It carries the 177-row ladder but no text atlas, so its UI text does not draw.

## Play the ladder in a browser (prototype)

**https://moahaatman.github.io/rescue-the-girl/**

This is a prototype of the level ladder, not the shipping game. It is one HTML file and a JSON file of the level rows, drawn on a canvas, with the same fixed-step physics as the Unity build (gravity 1500, 1/120 s steps, three-pass collision, breakable walls at impulse 260, movers, zones, cage hit points). It exists so the ladder and the tool system can be played on a phone today.

What it carries:

- the level rows of chapter 1, each with the stored solution drawn as a faint dotted path when you are aiming
- the tool bitmask from the level data, with the HUD icon row (slingshot, knife, ball, magnet, pulley, lever)
- level 151, a rope-cut demo: the cage hangs on a cord, the cord breaks when hit, the cage drops to the floor

What it does not carry: sound, the Arabic UI, vibration, the chapter table, and the Unity rendering. The APK is the shipping artifact.

Verified: every one of the rows is cleared within its shot budget by its stored shot, re-simulated with the same code the page runs.

# Rescue The Girl

A paper-sketch slingshot puzzle. This repository publishes the builds.

## The APK

**PaperGirl-1.0.7.apk** — 28,639,011 bytes

sha256 `e7af615107dc7a5b95931c598c4b64017c1e76ef3ed71bdba7844e1977d95e3d`

Unity 6000.3.30f1, **Mono scripting backend**, **armeabi-v7a only (32-bit)**, Android 7.1 (API 25) and up, portrait.

This build carries **13 level rows**. The first five are the new levels, in this order:

1. **the fold** — the page is creased; folding it brings what was far away within reach. Flat, no shot wins it (0 of 966); folded, 35 of 966 do.
2. **the gravity dial** — the page's gravity turns a quarter at a time. Turning it right opens 38 of 966; the other three turns open none, and the straight shot wins on none of them.
3. **the line that stays** — a shot can leave a line on the page, and a later stone rides it at full speed. 5 of 253 win ballistically, 26 of 253 once a line can be left; the straight shot wins none.
4. **the walking cage** — the cage is carried up and down behind a wall with a gap in it. 14 of 253 angle-and-power pairs win at some launch moment; the straight shot wins none.
5. **the tear** — a wide sheet of paper is stretched across the path. It breaks into a hole at the cost of 38 percent of the stone's speed, and the hole stays open for the next stone. With the paper intact no shot wins (0 of 253); once it is torn, 20 of 253 do; the straight shot wins none.

Rows six to thirteen are the chapter-1 levels from the previous build, in their old order.

Every number above was measured on the same fixed-step physics the game runs (gravity 1500, 1/120 s steps, three-pass collision, breakable walls at impulse 260, movers, zones), swept over a grid of angles and powers, not eyeballed.

What is not claimed: no build here was played on a phone. The proofs are on the physics model, which does not model the frame loop, hit-stop, preview state or the mover clock.

Four things are true of this build and are stated here rather than left to be discovered:

- It is built with **Mono**, not IL2CPP. That is forced by the build machine: the 7.7 GiB box kills the IL2CPP compiler (exit code 137, out of memory) partway through generating the C++ for the assemblies, and it has no swap to fall back on. Mono needs far less memory, so the APK is larger and a little slower at runtime.
- It was built with **Unity 6000.3.30f1** on the Simular box.
- The minimum Android version is **API 25 (7.1)**, because Unity 6.3 rejects the API 24 setting older builds used.
- **This APK is 32-bit only.** Player Settings asks for ARMv7 and ARM64, but Unity 6.3's Mono backend builds ARMv7 and silently leaves ARM64 out: the package holds eight libraries, all under lib/armeabi-v7a, and no lib/arm64-v8a at all. ARM64 needs the IL2CPP backend, and IL2CPP could not be built here. A phone that refuses 32-bit-only packages will not install this build.

Not installed or run on a device. What was checked is the package itself: the version name inside the manifest reads **1.0.7**, the packaged resources carry the text atlas, the voice clips and the intro, lib/ holds eight libraries and every one of them is under lib/armeabi-v7a, and the file re-downloads from this repository at the same size and the same sha256. Nothing here says it was tested on a phone.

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

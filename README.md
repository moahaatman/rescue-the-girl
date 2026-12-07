# Rescue The Girl

A paper-sketch slingshot puzzle. This repository publishes the builds.

## The APK

**PaperGirl-1.0.6-fix20.apk** — 28,450,759 bytes

sha256 `6ef0a82f68a6ceaf3620afb17095090d2d2780b08cb1fda97e5dc785514505f8`

Unity 6000.3.30f1, **Mono scripting backend**, **armeabi-v7a only (32-bit)**, Android 7.1 (API 25) and up, portrait.

This build carries **28 level rows across 9 chapters**: knife 1, magnet 7, ball 4, mirror 4, fan 4, rubber 3, tnt 3, fire 1, eraser 1. Every row was measured, not eyeballed, against a 966-shot sweep of angles and powers on the same fixed-step physics the game runs:

- the stored shot wins the row;
- the winning window is between 4 and 25 percent of that sweep (narrower is a fluke, wider is a level that solves itself);
- nothing overlaps the cage;
- the straight line from the sling to the cage fails at every power, so the shortest path is not the answer;
- with the chapter's mechanic removed from the row, no shot wins that also wins with the mechanic in place. This is the test that matters: it is what separates a level that needs its mechanic from one where the mechanic is decoration.

Six chapters are empty in this build, each named with its reason rather than filled with a row that did not pass.

**Two of the fifteen planned mechanics do not exist in the engine at all**, and that is a gap in the game, not a slow generator:

- **ink has no tool.** The player's tools are the six in the HUD (sling, knife, ball, magnet, pulley, lever) and a level can only hold the ten wall types and the four zones. There is no ink object, no drawn line, and nothing a player can draw. No ink row can be built until that mechanic is written into the engine.
- **pulley has no trigger.** The only cage motion the engine offers for a pulley is a scripted ride on the level clock: nothing in the row releases it, so the cage moves whether the player shoots or waits. The result then depends on when the player lets go, the winning window cannot be measured, and this build does not publish a number it cannot measure.

That leaves **13 of 15 mechanics present in the engine**. The other four empty chapters are present in the engine but have no row that passed:

- **lever**: the engine does have the plank (the cage falls and slides once a wall breaks), and a layout was built for it: the cage hangs in a closed pocket whose floor is a glass shelf, the shot breaks the shelf on its way up, and the cage slides away to where that shot comes down. Fifty-three complete rows passed every other test and all fifty-three failed the straight-shot rule, because the shot that breaks the shelf is necessarily underneath the cage and meets it on the way down. That is a conflict between the mechanic and the rule, not a shortage of tries.
- **combined**: the generator produced seven candidates and all seven failed the removal test.
- **catch**: 271 to 292 of every 240-try run produced no layout in which the stored shot wins.
- **fold**: 55 to 66 of every 240 tries left the mechanic unnecessary.

What is not claimed: no row and no build here was played on a phone. The proofs are on the physics model (1/120 s steps, three-pass collision, breakable walls, movers, zones), which does not model the frame loop, hit-stop, preview state or the mover clock.

Three things are true of this build and were not true of fix17, and they are stated here rather than left to be discovered:

- It is built with **Mono**, not IL2CPP. That was forced by the build machine: the 7.7 GiB box kills the IL2CPP compiler (exit code 137, out of memory) partway through generating the C++ for the assemblies, and it has no swap to fall back on. Mono needs far less memory, so the APK is larger and a little slower at runtime.
- It was built with **Unity 6000.3.30f1** on the Simular box, not 6000.2.15f1 on Kaggle, so the engine version differs from every earlier build here.
- The minimum Android version is **API 25 (7.1)**, because Unity 6.3 rejects the API 24 setting fix17 used.
- **This APK is 32-bit only.** Player Settings asks for ARMv7 and ARM64, but Unity 6.3's Mono backend builds ARMv7 and silently leaves ARM64 out: the package holds eight libraries, all under lib/armeabi-v7a, and no lib/arm64-v8a at all. ARM64 needs the IL2CPP backend, and IL2CPP could not be built here: the build machine has 7.7 GiB of RAM and no swap, and the compiler is killed (exit code 137) while generating the C++, even with a single worker, ARM64 alone and managed stripping on. A phone that refuses 32-bit-only packages will not install this build.

Not installed or run on a device. What was checked is the package itself: the version name inside the manifest reads 1.0.6-fix20, the packaged resources carry the text atlas, the voice clips and the intro, lib/ holds eight libraries and every one of them is under lib/armeabi-v7a, and the file re-downloads from this repository at the same size and the same sha256. Nothing here says it was tested on a phone.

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

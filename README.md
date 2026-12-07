# Rescue The Girl

A paper-sketch slingshot puzzle. This repository publishes the builds.

## The APK

**PaperGirl-1.0.6-fix17.apk** — 33,130,158 bytes

sha256 `2f2d765ad9d4f14c416285f1842e2857ccd6537250271e80097ce75b1806066e`

Unity 6, IL2CPP, arm64-v8a and armeabi-v7a, Android 7.0 (API 24) and up, portrait.

This build carries all 177 level rows, the Arabic UI, the voice clips and the tool HUD row (slingshot, knife, ball, magnet, pulley, lever).

Not installed or run on a device. What was checked is the package itself: the version name inside the manifest reads 1.0.6-fix17, the file re-downloads at the same size and sha256, and both ABIs are present. Nothing here says it was tested on a phone.

## Play the ladder in a browser (prototype)

**https://moahaatman.github.io/rescue-the-girl/**

This is a prototype of the level ladder, not the shipping game. It is one HTML file and a JSON file of the level rows, drawn on a canvas, with the same fixed-step physics as the Unity build (gravity 1500, 1/120 s steps, three-pass collision, breakable walls at impulse 260, movers, zones, cage hit points). It exists so the ladder and the tool system can be played on a phone today.

What it carries:

- the level rows of chapter 1, each with the stored solution drawn as a faint dotted path when you are aiming
- the tool bitmask from the level data, with the HUD icon row (slingshot, knife, ball, magnet, pulley, lever)
- level 151, a rope-cut demo: the cage hangs on a cord, the cord breaks when hit, the cage drops to the floor

What it does not carry: sound, the Arabic UI, vibration, the chapter table, and the Unity rendering. The APK is the shipping artifact.

Verified: every one of the rows is cleared within its shot budget by its stored shot, re-simulated with the same code the page runs.

# Rescue The Girl

A paper-sketch slingshot puzzle. This repository publishes the builds.

## Play the ladder in a browser (prototype)

**https://moahaatman.github.io/rescue-the-girl/**

This is a prototype of the level ladder, not the shipping game. It is one HTML file and a JSON file of the 150 level rows, drawn on a canvas, with the same fixed-step physics as the Unity build (gravity 1500, 1/120 s steps, three-pass collision, breakable walls at impulse 260, movers, zones, cage hit points). It exists so the ladder and the tool system can be played on a phone today.

What it carries:

- all 150 rows of chapter 1, each with the stored solution drawn as a faint dotted path when you are aiming
- the tool bitmask from the level data, with the HUD icon row (slingshot, knife, ball, magnet, pulley, lever)
- level 151, a rope-cut demo: the cage hangs on a cord, the cord breaks when hit, the cage drops to the floor

What it does not carry: sound, the Arabic UI, vibration, the chapter table, and the Unity rendering. The APK is the shipping artifact.

Verified: every one of the 150 rows is cleared within its shot budget by its stored shot, re-simulated with the same code the page runs.

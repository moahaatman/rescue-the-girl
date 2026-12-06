# Rescue The Girl

A paper-sketch slingshot puzzle game for Android. Hand-drawn ink on paper, 150 levels: drag, aim, release, and break the cage to free the girl.

## Download

Grab `PaperGirl-1.0.5-fix9-universal.apk` from this repository (top of the file list).

- Android 7.0 (API 24) or newer
- 64-bit and 32-bit devices: this one build contains both arm64-v8a and armeabi-v7a
- If you still have `1.0.4` installed, uninstall it first: that build was signed with a different key, so Android will refuse the update. Every `1.0.5` build is signed with the same key, so they update over each other with no uninstall.
- Verified package: 21,671,103 bytes, sha256 `4ded5328dfacd2b32da88421e9ffb70476ce4e41b7676ad77913d42fd0a3307e`, versionName `1.0.5-fix9`, versionCode 14.

## How to play

- Every level gives you three shots. Drag back from the slingshot to aim, release to fire, and the ball flies while the cage takes the hit.
- Clear the cage on your first shot for three stars, on the second for two, on the third for one. Running out of shots fails the level and you try again. Some levels need two hits on the cage, so read the level before you fire.
- Stars and best scores are kept at their best ever: a worse replay never takes them away.
- Points come from clearing a level and from shots you did not need. Spend them on hints, which draw the ball's path on the paper for you.
- The paper is the level: every wall, crate and rope is drawn on it.

## What each build changed

| Version | What it carried |
| --- | --- |
| 1.0.4 | first public build |
| 1.0.5-fix3 | 64-bit only, freeze fixed |
| 1.0.5-fix4 | both ABIs in one file |
| 1.0.5-fix5 | aiming and touch mapping fixed |
| 1.0.5-fix6 | buttons, level counter, the beat after the win |
| 1.0.5-fix7 | first break effect, hit stop, dust, screen shake, girl recoil |
| 1.0.5-fix8 | bars tear into 3 to 5 pieces that stay on the page, slow motion after the hit, and the black screen before the intro is gone |
| 1.0.5-fix9 | levels can now demand that a breakable wall is smashed by the same shot that frees the girl, and moving obstacles cross the line of fire on 64 of the 150 levels |

## Credits

Design and code by Mohamed Ayman. Built in Unity.

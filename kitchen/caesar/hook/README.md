# Hook v3 (57.9 s)
v2 improved from the user's 8-point list; same voice files, only pauses moved (`mk.py`). New: slow realisation, horse eye drawn live and follows the tortoise,
scout really goes to the window, one-beat HALT and restart, pear physics, hankie soldier, round shields grow on the legion shields and become the ship,
young Caesar without wreath (`cyParts` in `../look/rig.js`), less blur, captions timed to the measured words.

# Hook v2 (59 s)
`film.js` = acting, shots and camera; faces `../look/rig.js`; people and horse `../look/people2.js`; places `places.js`; small props `props.js`.
Every army step (0.5 s) shakes the room. People have no legs. `old/` = v1 pictures, rejected.
Voices are temporary. "Sir!" is unclear in the temporary voice itself.
Render: `OUT=dir N=4 node r.js x film`; sound: `mix.py` (about -14.8 LUFS). Videos are not in git (53 MB).

---- v1 notes ----
# Hook of the Caesar film (59 s, script from the user's PDF, scene 1)
Order: mk.py (temporary voices, tl.js) -> r.js x film (pictures) -> mix.py (sound) -> ffmpeg.
cast.js = all people and places as SVG. film.js = shots, cameras, acting. Caesar comes unchanged from ../look/caesar3.js.
Extras: dot eyes, one helmet or scarf, stick arms. Voices are TEMPORARY: ask the user before final voices.
Music: Investigations, Marty Gots a Plan (Kevin MacLeod, CC BY). At HALT the music only gets quieter, it never stops.

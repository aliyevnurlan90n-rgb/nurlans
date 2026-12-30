# How to make a HistoryLite video (read this first)

HistoryLite is a small YouTube channel: funny cartoon history videos drawn fully in code, with free tools only.
Goal: the pace, comedy and simple look of OverSimplified, with our OWN characters, jokes, scenes and logo.
Never copy their characters, logo, footage or exact jokes.

The user supplies the final script and records the voices. Do not rewrite the script. Speak to the user in plain, simple English and keep credit use low.

## 1. Read these files
1. `kitchen/style/STYLE.md`: all style rules and what we measured. Where rules disagree, the LATER section wins.
2. `kitchen/shorts/s1/`: the smallest complete example (voices, scenes, sound, render).
3. `kitchen/rest/`: main part of the long film. `man.js` = cast and scene engine, `s5.js`...`s15.js` = one file per scene.
4. `finished/`: approved thumbnails, logo and banners.
Finished videos are not in the repository. Ask the user for the MP4 if you need to see movement.

## 2. Tools (all free)
- Pictures: JavaScript canvas 2D, opened in Chromium with Playwright, saved frame by frame. 30 frames a second, 1920x1080 (Shorts 1080x1920).
- Sound: Python with numpy and soundfile. Joining and MP4: ffmpeg.
- Speech check: faster-whisper.
- Voices: the user's own voice and ElevenLabs files, made by the user. Never generate or change a voice without asking.

## 3. Main code
- `chars.js`, `people6.js`, `man.js`: characters. `act(type,x,y,{k:size,f:face,l:1 = face left})` draws one.
- `life.js`: blinking, breathing, hands, talking. `cam4.js`: hold still, then a fast snap.
- `map4.js`, `geo.js`: maps. `art3.js`: places and objects. `v5.js`: name cards, date cards.
- `kitchen/sfx/sfx.py` and `kitchen/sfx/bank/`: sound effects (CC0).
- `kitchen/sfx/env.sh`: sets `P`, the work folder. Change it for your machine. Paths expect `/home/user/nurlans`.
- Files called `patch*.py`, `p3...p9.py`, `e1...e9.py` were one-time edits. Do not run them.

## 4. Steps
1. Read the script. Check facts and dates. List scenes, characters, places and maps.
2. Send the user a numbered line list for recording, grouped by character.
3. Show 3 or 4 still pictures of the main characters and places. **Wait for approval.**
4. When the voices arrive: put every line on a timeline (`vo.py`, or `au.py` for a Short). This writes `tl.json`. Pictures follow the voices, never the other way round. Make mouth shapes with `sfx/mouth.py`.
5. Build one scene per file. Check stills before rendering: `node r.js s 2.5 10 31`.
6. Make the first 60 seconds complete, with sound. **Show it and wait for approval.** Then make the rest.
7. Mix the sound, render (`node r.js film`, 4 parts at the same time), join with ffmpeg.
8. Run every check in part 8, fix, then send one version with music and one without.

## 5. Picture and movement
- Big round head, simple block body, thin dark arms, dot eyes, thick hand-drawn outline, flat muted colours, one soft dark edge.
- Calm painted backgrounds, detail only far away and at the sides. No 3D.
- A person holds still, snaps to a new pose in 0.15 to 0.3 seconds, then holds again. No constant wobble.
- Teaser cuts about every second. Dialogue scenes hold 4 to 5 seconds. In the long reference film the picture changed about 16 times a minute.
- Hold a big number at least 0.8 s, a card 1.5 s, and give about 1 s of reaction after a punchline.
- Speech text never covers a face, hat or sign.
- Maps: light sea, soft land, thin borders, big arrows, no faces on countries.

## 6. Comedy
- Serious line with a silly picture. Long proud speech, then a two-word answer. The same mistake again and again. One running joke through the whole film.
- Leaders talk like normal, petty people.
- Real deaths and suffering: no jokes, no cartoon sounds, slow down, use silence. No gore. No jokes about anyone's race or accent.

## 7. Sound and music
- Voices are always the loudest. Music drops under speech.
- Every visible action gets its own small sound. Quiet room or nature sound everywhere.
- Music starts and STOPS with the jokes: cut it dead just before a punchline. Change track with the mood. Do not run one track under everything.
- Final loudness about -15 LUFS, peak below -1 dB.
- Music is by Kevin MacLeod, incompetech.com, licence CC BY 4.0. The credit MUST be in the description (see `kitchen/publish/`).

| Mood | Tracks we used |
|---|---|
| Sneaky, comedy | Sneaky Snitch, Marty Gots a Plan, Fast Talkin, Outfoxing the Fox, Bumbly March |
| Planning, spies | Investigations, Covert Affair, I Knew a Guy, Hard Boiled |
| Battle, big moments | Exotic Battle, Faceoff, Expeditionary, Fife and Drum |
| Asia, maps | Digya, Earth Prelude, Infados |
| Serious, dark | Lightless Dawn, Night Cave, The Descent, Aftermath, Dark Times, Constance |
| Party, 1960s | Kool Kats, Dances and Dames, Who Likes to Party, Americana |
| Other | Accralate, Invariance, Minima, The Chamber |

Exact times for every track in our film: `MUSIC.md`.

Moods are a guide: listen or check before using. The music files are not in the repository.

## 8. Checks before sending anything
- Look at still sheets of EVERY scene: covered faces, cut-off text, closed eyes, things floating, wrong flags.
- Black slivers at the edges in zooms and shakes: `edge.py` / `edge.js`.
- Flicker: `shorts/s1/trk.py`; one-frame jumps: `sfx/jump.py`.
- Cut-off words: `sfx/clip.js`. Run speech recognition on the final sound and compare every line with the script.
- Loudness, long silences, video length and frame count (see `shorts/s1/fin.sh`).
- Compare a still with a reference picture from the user, side by side. Take the pace and simplicity, never the content.
- Tell the user honestly what was not checked.

## 9. Mistakes we already made
- Bushes and soldiers changed every frame because of live random numbers. Use a fixed seed (`fixd(seed, ...)`) and a fixed identity (`n6`).
- A wrong skin setting (`sk`) makes a face black. Leave it out if unsure.
- Zooms showed the edge of the background. Paint it larger than the screen.
- Too much detail and too-perfect lines looked wrong. Simple and slightly hand-drawn won.
- Thumbnails with bright rays, yellow words and giant heads were rejected. The user wanted calm painted scenes, full characters, one joke and few words: `finished/thumbnails_long/calm/`.

## 10. Saving credit
- One scene at a time. Check small still sheets, not whole videos.
- Render only the part that changed.
- Reuse characters, maps and sounds from here.
- Short messages. Ask only when you are really blocked.
- Save to GitHub after every finished scene.

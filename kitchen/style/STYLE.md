# Channel style: funny history videos (agreed with the user)
> **Read `STUDY.md` first (December 2026): the full study of both reference films, our tools and the rules for the new look. Where it differs from the notes below, STUDY.md wins.**
## Story
- Start on the MAP. Tell one story: this happened, SO that happened. Not a list of strange facts.
- Leaders talk like normal, petty people. Quick back-and-forth dialogue. Normal spoken English, about 205 words a minute, few pauses.
- One running joke that keeps coming back, and one main character who is in the whole video.
- Natural jokes that come out of true facts. No clever-sounding AI one-liners. No jokes where people suffer: slow down and be serious there.
- Check every fact and date before it goes in.
## Picture
- Flat 2D cartoon only, no 3D. One map style: bright countries, white borders, blue sea; land changes colour when it is conquered; armies, arrows, big year.
- New picture about every 2 seconds. Hops, slides, snap zooms, screen shake, sudden face changes, words popping up next to the speaker.
- Memes: own drawn versions (freeze-frame, health bar, error message, sunglasses). No famous photos, clips or music.
## Characters (user's choice: same drawing style as the reference picture they sent; code in style/v2/c.html)
- Big round head turned 3/4, plain block body with no legs, thin black line arms without hands.
- Medium black outline, flat muted colours, one darker shadow along the back and bottom edge.
- Small black dot eyes, thick eyebrows, drawn nose, thin wrinkle lines, small mouth. Wide white eyes only for shock.
- They hop, lean and slide; the head tilts while talking. Words appear next to the head with a line to the speaker.
- Our own people, jokes and scenes: never his characters, logo, exact jokes or footage.
- Vietnam video: the farmer with the cone hat and rice bowl, and the American general with the cap and medals.
## Sound and delivery
- The user adds the music. Deliver one version with voices and one with sound effects only.
- Voice: the user's own voice or ElevenLabs preferred.
- Steps: script and character picture first, the user approves, then the full video.

## Measured from the user's reference trailer (2 min, studied cut by cut and in 7 frame-by-frame passages)
Pace: teaser cuts about every 1 s (median 0.9 s, mean 1.3 s); dialogue scenes hold 4-5 s. Music stops / black pause / silence before or after a punchline.
Movement:
- Pose to pose: character holds STILL, snaps to a new pose in 0.15-0.3 s with strong motion blur, then holds again. No constant wobble.
- Mouths do not lip-sync: the mouth stays in one shape or barely changes; the voice and the text beside the head do the talking.
- Camera: very slow push-in while they talk; quick 0.3-0.4 s blurred move/zoom following action; hard cut to extreme close-up for the joke.
- Loose parts (plume, hat, hair) settle a few frames later than the body. Turning around = the drawing flips.
- Bodies tilt, jump, spin and fall as one stiff block.
Characters: extras = 2 dots for eyes, often no mouth. Leads = detailed grumpy face. For big reactions swap in a special ugly/detailed face.
  Crowds of 5-30 copies with small differences.
Picture: detailed painted backgrounds with soft shading (houses, trees, sea, sky). Maps: real relief land texture, dark navy sea, white glowing borders,
  bright countries, fat arrows with words, flag tokens moving, slow zoom.
Text: small white rounded letters, thin dark edge, short line to the speaker; appears word by word with the voice.
Jokes: (1) serious line + silly picture, (2) obvious thing explained seriously, (3) long confident speech + deadpan two-word reply,
  (4) same disaster repeats, (5) body jokes, tiny and quick, (6) modern things in history, (7) epic movie moment ruined by something small,
  (8) real stock clips / photo head flashed under 1 s, (9) one last silly joke after the end title.
Sound: every action has its own effect; loud epic part against sudden silence.
Limits: no gore or death jokes about real Vietnam War victims; stock clips only with a free licence.

## CURRENT LOOK: style/v4 (v1, v2 and v3 were rejected; v3 had far too much detail)
- Simple people: round head r=100, narrow block body, skin/shoe strip at the bottom, thin dark arms, two dot eyes low and to the front, no nose, no wrinkles.
- Thin outline, flat muted colour, ONE soft airbrushed dark edge, one soft highlight. Extras = dots only, no mouth.
- Background: horizon high (about 20-30% from the top), big almost empty muted ground, detail only far away and at the sides, streaky painted sky.
- Always compare our frame with a frame of the reference side by side before showing the user.

## CURRENT LOOK: style/v5 (replaces v4, which was too clean and computer-perfect)
- Ink lines drawn by hand: slightly wobbly, thicker and thinner; heads and hats have the thickest line.
- Heads always tilted a little. Skin completely flat. Hats and clothes matte with uneven brushwork and dirty edges, no shiny spots.
- Clothes: collar, pockets, wavy hem, a few folds, one signature item each (farmer: checked scarf and bowl; general: sunglasses, cigar, medals).
- Trees without outline, 3 flat greens in scalloped layers, brown trunk with streaks. Far mountains soft and hazy, no outline.

## STORY TARGETS (user's list): similarity to the reference
story structure 95, character style 95, comedy timing / maps / simple animation / dialogue 90, faces 85, narrator personality 60, branding 0, scripts and jokes 0 (all our own).
How he builds a story: short cold open, name + one flaw for each leader, dialogue of 3-6 very short lines after each fact, a true absurd fact as punchline, things planted early that pay off later, small people reappearing between big events, one serious stretch with no jokes, ending that returns to the start.
Script: /home/user/nurlans/kitchen/script/vietnam_script_v3.txt (final text)

## MOVING FILM: /home/user/nurlans/kitchen/open (scene 0 + 1, 70 s)
vo.py (voices + timeline) -> r.js stills/film (4 pages) -> mix.py (effects) -> join p.txt + final.wav. film.js = shots, more.js = extra characters/props/room/cards, chars.js split in body+head layers.
Movement: pose() snaps + small settle, head tilts/bobs while talking, words pop one by one, cam() slow push + blurred snap zooms.
Facts kept in pictures: China ruled only the north (red stops at ~16 N).
v2 (after review): opening-test-v2.mp4. `node r.js film 53.4` re-renders only from a time (q0-3.mp4). Never call blur() around a loop of small rects (each is blurred alone): paint once with lay() at low z.
Rules: big number held >=0.8 s; serious scenes (evacuation) = no jokes, faces + wide crowd; every shot has some life (blink, steam, slow push).

## SCENES 2-4: /home/user/nurlans/kitchen/part2 (147.6 s)
vo.py (lines+pauses; `vo.py id` remakes one line) -> new.js (mongol, french, suit = Ho/Truman/aide/doorman, props, gate/paris/office) -> film.js (2,3) + film_b.js (4) -> mix.py -> r.js film -> p.txt + final.wav. join.txt/join.wav = opening + these. base.js/tail.js = shared helpers taken from open/film.js.
ElevenLabs text: script/elevenlabs_opening_to_scene4.txt. Speech text must never cover a face, hat or the sign: put it in empty wall/sky. The 1945 photo (photo()) returns later in the film.
Next: scenes 5-15.

## Full film pipeline (scenes 5-15, folder rest/)
- vo.py -> voice.wav + tl.json (lines and markers); s5.js ... s15.js = one file per scene; man.js = cast table WHO + scene engine scn(); art3.js = places and props.
- bash mkf.sh (builds f.html) ; bash sh.sh name cols t1 t2 ... (still sheet) ; node r.js film (p0-3.mp4) ; mkmix.py -> mix.py (final.wav with voices, fx.wav effects only).
- Join: open/ + part2/ + rest/ -> rest/out/.
- "TRUE STORY" yellow stamp = documented fact; everything the characters say is comedy fiction. No jokes, text gags or effects on: evacuation crowd, scene 11, My Lai, Kent State, the death counts.
- Speech text goes above the heads when two people stand close. Never over a face.

## Added in revision 2 (keep for every later film)
- `life.js`: every person blinks, looks around, breathes, and has live arms (`gest`): talking hands, pointing, shrugging, crossed arms, hand on chin, nervous hands. Extra faces: huh, gog, grit.
- `scn`: the speaker leans in, listeners lean away from shouting, nod, raise an eyebrow at questions; punchlines get the closest camera.
- `buf.js`: background company (buffalo, hen with big eyes, a child looking round the hut, the portrait that copies its owner's face).
- `sfx/`: real CC0 recordings (`sfx.py`), near/middle/far explosions, muffled underground knocks, room sound everywhere, `hush()` = silence before a punchline.
- Checks before delivery: `sfx/clip.js` (cut-off words), `edge.js` (unpainted edges), `sfx/jump.py` (single-frame glitches), loudness, speech check.
- Serious scenes: no cartoon sounds, no hand jokes; fade to dark before returning to comedy.

## Added in revision 3
- `sfx/mouth.py` -> mo.js: mouth shapes from the loudness of every recorded line (run after vo.py; new voices = run again). `mlev()` in life.js decides who is speaking.
- `mb.js`: MISSION board (tent0, board0 with b1/b2 ticks, mess, old). Opening, then 1973 (`tick2`).
- `rest/rev3.js`: siege, desk joke, paper map cut, calendar, Tonkin small print, bridge cyclist + May 1972, Tet two results, fuel gauge, page transitions (TRN).
- At most three extra visual jokes; none in the serious scenes.
- `sfx.py` rev 3: bird band turned down, three kinds of countryside in rotation, fewer ticks and chirps. `sfx/bird.py` measures it.
- Cards need 1.5 s, a punchline needs about 1 s of reaction, a number needs a full stop.

## Added in version 4 (after studying the long reference film)
- What was measured: the reference changes picture about 16 times a minute, holds a completely still frame 29 % of the time, then moves very fast. We take the rhythm, never its jokes, characters or pictures.
- `sfx/map4.js` = our map look: dark ink sea with shallow-water rings, painted land, mountain ranges, rivers, saturated countries with a cream border. `brd` border, `fac` country fill, `lbl` label with red arrow.
- `cface(t,x,y,size,{h,f,l,m,t0,arm})` = a living country: h hat (vn cn mg fr us), f face, l where it looks, m mouth, arm it can poke with. Never on serious scenes. Vietnam = tired neighbour, China = big neighbour who keeps visiting. No face for Cambodia or Laos. **NOT USED ANY MORE (user, version 5): maps never have eyes, mouths or moving country shapes.**
- `sfx/cam4.js` = hold, then snap: no drifting camera; a cut inside the same place becomes a .3 s blurred whip (never two within 1.4 s; `W4.no` = list of serious time ranges with plain cuts). `sfx/whips.js` lists them.
- `sfx/book4.js` = the farmer's GUEST BOOK (`GB` entries, `book4(a,b,index)`), loading bar `bar4`, achievement slip `slip4`, `over4` puts something over a shot.
- `life.js`: every face change has crouch, hop and landing; a speaker gives a small push when the line starts; the head bounces with the mouth.
- sfx/p4.py, p5.py, p6.py were one-time edit scripts. Do not run again.

## Version 5 rules (from the user's final revision list)
- Maps: light sea, thin outlines, soft land, NO faces. Vietnam golden yellow, North red, South yellow, China dark muted crimson, US blue, Laos muted green, Cambodia muted brown, France muted blue. Solid arrow = advance, dots = supplies, round badge = guerrillas. Humour comes from real characters standing on or beside the map.
- First appearance of a leader = name + job card (`who5`). Date card = `date5`. Helpers live in `sfx/v5.js` (copied to each part as v5a.js), scenes in each part's `v5.js`.
- No achievement pop-ups. Clarity before speed. Serious scenes: no jokes, real silence.
- New sentences are silent until the user records them: `(id, who, text, 0)` in vo.py. Never generate voices for the finished film; drafts get temporary voices (user, Iran film: iran/film/tvo.py).

## Iran film (measured from the 28-minute reference, December 2026)
- Dialogue: hold ONE wide picture with a crowd in it and let people act; only the punchline gets a close-up. Reference 8 to 18 cuts a minute, over 40 % of frames still. Fast cutting is only for montages.
- Every new person gets a name card with a flag (`iran/film/cards.js`, `CARDS` list): name, then a short job. Bottom of the picture, never on a face or a subtitle. The goal is: easy to understand first, funny second.
- Do not exaggerate noses or other ethnic features. Jokes come from what people do.
- MAPS (41 map scenes, about 1/5 of the reference): two sides = two strong flat colours, thick white border, everything else quiet land colours; one idea per map; start wide, then one fast zoom to the place that matters; city = white dot + line + name; people and armies are small pieces with a flag and name; land changes colour WHEN the voice says it; red arrow, big one-word label, ticking boxes, falling number counter. Same colours for the same country in the whole film (`land9`, `rim9`, `city9`, `flagS` in `iran/film/places.js`). His maps talk with cartoon eyes: that is his trademark, we use small people standing on the map instead.
- Glitch rules (user feedback on draft 4): everybody has exactly TWO arms. If a shot draws an arm by hand, hide the normal one with `G1.slam` / `G1.cut`. Arms glide (`gest` wrapper in `shots.js`), no body jumps on a face change, nobody ducks or pops in and out, no blinking lights, no smeared camera blur. Run a one-frame jump check and look at the frames before AND after every hit.

## MEASURED FROM HIS 25-MINUTE FILM (Second Punic War part 1): use these numbers
Music
- Music plays 80-87 % of the time. About 3 new pieces a minute. One piece lasts 8-32 s (middle 12-20 s, longest about 70 s).
- About 1.5 full stops a minute, 2-5 s long, exactly ON the awkward question, the short answer or the punchline. It starts again with the narrator's next idea.
- New place or new topic = new piece. It builds up before a reveal. Light plucky music under explaining. Many talks between two people have only room and crowd sound.
- About 10 dB under the voice, and almost the same loudness when nobody talks. Never a dead silent file: put soft room air in the stops.
- User rule: the opening minute never goes quiet.
Pictures
- About 6 real cuts a minute, a shot lasts about 6 s, 70 % of frames stand still. One wide picture, people act inside it, one close-up for the joke.
- Wide places full of small people, joke signs in the background. Plain white picture for explaining.
- A quarter of the shots are maps: dark blue sea, satellite land, flat strong country colours, white borders, big arrows, little leaders and soldiers walking on them. No faces on countries.
- Our tools: iran/film/up9.js (places, crowds sen9 aud9, marching mar9, map9, calm camera), cutc.js counts cuts, mix9.py prints the music numbers.

## User review of the Iran first part (keep for every film)
- MUSIC: childish tunes (Monkeys, Duck, Carefree, Bumbly) = "terrible". Use sneaky detective / spy / jazz pieces. Heard in his 25-minute film and also in our free library: Investigations 26 s (angry crowd talk), Infados 14 s (map, then money trouble), Thinking Music 12 s (silly horse scene), Fast Talkin 47 s (battle plan speech), Dances and Dames 14 s (being tricked), Constance 22 s (danger, weaker match). One piece runs through a whole scene, 15-40 s.
- MOUTHS: his almost never move. Ours are now held shapes (end of `look9.js`), wide open only in a shout.
- Every new person gets a card that says WHO and WHAT, also side characters (oil man, helper).
- No body parts pasted over a figure (prince's uniform). Things people do must be shown: hands take the blanket, then pull it.
- Maps: no modern borders, empires as one solid shape. Very simple sentences.
- FACES (final): `iran/film/calm11.js`. Two dots, thin brows, one small mouth line, small mouth when talking. White eyes only for real surprise. No veins, no rows of teeth, no giant grins.
- MUSIC (user's ears): Investigations under conversations, Marty Gots a Plan under the story, used again and again. Whole incompetech library before mid-2021 (1388 pieces) checked against his Second Punic War film: only 5-6 clear matches, the rest of his music there is not from this library.
- Hook order: funny question, gifts, receipt, "best friends" photo tears, "Let's rewind", years run back, story starts.
- NAPOLEON FILM (his, 30 min, about 175 words a minute): one hero with one want is in nearly every scene; the hook is ONE silly idea that keeps growing in one room; talking scenes run long so a joke can build; old jokes come back later; the narrator teases people. Music matched there: Investigations (6:11, 6:24, 23:25), Marty Gots a Plan (23:53), Digya (23:43, 24:21), Minima (8:44), Sneaky Snitch (15:20).
- IRAN v4: story is America + Iran only. Couples therapy is the spine; the America chair spins to the next president. Britain gets about half a minute.

## New opening rules (measured on OverSimplified's Napoleon, used in Iran parts 20-23)
- Hook: ONE room, one silly idea that keeps growing, very few words. His hook is about 55 words a minute; ours is about 100. Story after it: about 150-170 (his is about 200).
- Hold a talking scene in one wide picture for 12-22 s, with short close-ups only on the punchline. New place about every 8-10 s in the story.
- People are small (about a third of the height) inside a big, deep, detailed room. A plain white background is for quick word or calendar gags.
- No narrator subtitles: only what people say, plus one or two key words on the picture.
- Sitting people keep the USUAL short body and tiny feet, resting on the seat. Never long legs (user's correction).
- An angry camera shake is one short jolt that dies out, never a whole line long.
- A name card must be gone before the next scene starts.

## BODY RULES, measured (user's correction: "check the body type, height, everything"). Use for EVERY video, Shorts too
Reference numbers for a head 260 high. Working code: `kitchen/shorts/shoemaker/rig.js`.
- One body for everybody. No fat, thin or box people: differences of a few percent only. People differ by hair, moustache, hat and clothes.
- Head = round ball, 260 x 260. It covers the top 30 of the body.
- Body from ground to shoulders 290, so the part you see is about as tall as the head. Small sloping shoulders (0.3 of the head width), 0.7 of the head width at the ground.
- Coat ends at 0.8, then a short strip of trousers and a flat black shoe strip (15).
- Face sits LOW: eyes at one third of the head from the bottom, two small round dots (radius 9), small mouth just under them. Brow lines carry the feeling.
- Only the hero gets a real face. Everybody else, also an angry officer, has dots, brows and a moustache. White eyes only for a shock or a scream.
- Ink line about 1.4% of the head width. Arms: thin dark line lying against the body.
- Soft dark painted edge inside every shape, calm colours, soft dark picture corners.
- Hair: one soft mass round the back and top, ragged strand edge on the skin, sideburn, a few combed lines.

- LEGS (rig.js `legs`): short, with hip, knee and foot. Walking = `walk` distance + `S0`, the standing foot never slides. `up` = one leg raised. Sitting = `drop` + `ft:1`: knees bend, the body lands, both legs lie forward. Never just squash a person to make them sit.
- Shorts: one fact and one joke per shot, captions one short phrase, only the key word yellow, no caption before the word is spoken.

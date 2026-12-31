# How the two reference films are made (studied December 2026)
Films: his Napoleon (29:41) and Second Punic War part 1 (28:15). Copies are 640x360, so very fine line detail could not be judged.
We learn the METHOD. Never his characters, drawings, jokes, logo or music choices one to one.
"Seen" = looked at in the pictures. "Measured" = counted by a program over the film.

## 1. Biggest finding
Our amount of movement is already like his. The gap is the DRAWING: hero faces, costumes, calm backgrounds.
| Measured | Napoleon | Punic War | Our Iran film |
|---|---|---|---|
| cuts and fast changes a minute | 30 | 34 | 23 |
| frames that stand still | 55 % | 44 % | 54 % |
| pictures on a plain white background | 19 % | 9 % | 0 % (only two parts checked) |
| lines and small detail in a scene | 10.6 % | 9.7 % | 14 % |
| strong bright colour, share of the picture | 13 % | 7 % | 4-6 % |
Our pictures are about 40 % busier and have less strong colour, so the people get lost.
(The Iran numbers in the last three rows come from about 2 minutes of film. The "cuts" here also count fast camera moves.)

## 2. People: two classes
HEROES (1 to 3 in a film)
- A real portrait on a cartoon body: 3/4 face at the FRONT of the head, real nose, brow bone, eyes with lids and white, cheek line, chin, ear. Skin has one soft shadow.
- One tired or grumpy side look, kept almost the whole film. The joke is that the face does NOT react.
- One big shape you know from far away: hat or helmet about as wide as the head or wider. Two or three strong costume colours that nobody else wears.
- Rich costume: buttons, sash, trims, armour plates, pleats. This is where the "expensive" look comes from.
- Same costume at every age, also as a baby.
SECOND RANK (kings, generals): plainer drawn face, own hair and moustache, own coat colour, name under them on white.
EXTRAS: smooth round head, two dots, often no mouth, one hair shape, simple clothes. Copied 5 to 60 times with small changes. Angry = two short slanted brows.
BODY for all: narrow stiff block, about 0.75-0.85 of the head width, about 1.1 head heights tall, slightly wider at the bottom, no legs, strip of skin or shoe. Thin even black line. Arms are thin dark lines without hands and mostly hidden until needed.

## 3. Backgrounds
- Real depth: floor boards, streets and carpets run to one far point. Camera often a little above.
- Rooms: one wall colour, 2-4 windows, one row of furniture against the wall, big EMPTY floor. People stand on the empty part.
- Outside: soft painted sky, 2-3 hazy layers, flat ground. Detail far away, not behind heads.
- Dull walls and ground, strong clothes. Thin lines, softer than the lines on people.
- One modern thing per scene as a joke (office board, gym, traffic cones, wheelbarrow, TV).
- White page: the hero alone, word gags, family trees, lists, "good / bad" charts, falling words.
- Maps: near-black blue sea, satellite land, 2-4 flat countries with a white glowing border, flag plus big name, battle maps in light green with rivers and roads. Mountains = same blue triangle many times.
- Old paintings on black for true events, stock photos for one-second gags.

## 4. Movement
Measured: in 200 s of each film a single move lasts about 7-8 frames in the middle (0.25 s), from 2 to 16. Then a full stop.
- TURN: old head fades into the turned head in 2 frames. Body stays. (Seen.)
- ENTER: slides in from the side, stretched and blurred, stops dead.
- LEAVE: tilts, spins or shoots out in 4-6 frames; the WORDS fly away with the person.
- TALK: head moves a little; mouth hardly at all; words arrive in small groups beside the head with a short line.
- ARM: swings around the shoulder like a stick, blurred only while it is fast.
- CAMERA: slow push in a joke scene, or 8-12 frame zoom with blur. Hero small in a big place, then the zoom.
- FALL, DIE, FLY: the whole person is one stiff cut-out that rotates.
- Three easings are enough: fast start with soft stop; straight line for falling things; pop from small to full for words and signs.
- Nothing wobbles by itself. Stillness is part of the joke.

## 5. Words
White rounded letters with a thin dark edge in scenes; black letters on white pages. Two short lines at most. Shouting = capitals and bigger. Red arrow + one word for "this is the government". Yellow note for "he really said this".

## 6. Scene recipe
1. Wide place, hero small. 2. One plain fact. 3. Silly answer. 4. One close-up for the punchline. 5. Still for about a second. 6. White page or map to go on.
No picture type stays long: place -> white page -> map -> place -> painting.

## 7. Software
Creator Handbook and viducer.ai say he uses Photoshop and After Effects. Neither page shows a proof from him, so treat it as likely. The pictures fit it: flat layers, blur on moving layers, stiff cut-outs. We do the same thing in code.

## 8. Our tools (all tested on this machine)
| Tool | What for | State |
|---|---|---|
| `kit/trace.py` | real statue or painting -> clean ink lines and flat shadow shapes (SVG) | works on Caesar and Cleopatra; full-body statues come out broken, use heads only |
| `kit/kit.js` `svgPaths`, `drawPaths` | puts those lines into our canvas | tested |
| `kit/kit.js` `snapTo`, `smear` | his kind of move: still, fast, still, with true motion blur | tested, about 25 ms for a blurred 1280x720 picture |
| `kit/moves.py`, `kit/colours.py` | measure any film; run on OUR film before showing it | used for this study |
| statue photos | Caesar, Cleopatra, Octavian and the Cicero painting are here; Pompey and Crassus are not | Wikimedia blocks automatic downloads (its robot rules). Do not retry by script: a person saves those photos by hand |
| `kit/animate_ref/` | notes from github.com/cth9191/animate (MIT licence): what a good frame needs, how to match a look | read, kept as a checklist |
Looked at and not used: OpenMontage (its rules are basic and the licence, AGPL, is strict), Stretchy Studio (bends pictures like rubber; his people are stiff), Spine (paid), Remotion and Motion Canvas (our engine already does this), AI picture and video services (paid accounts).
Open now (user allowed them): openclipart.org, opengameart.org (check the licence of each item), huggingface.co. The sites answer; nothing has been taken from them yet. Not open: Met Museum search. Wikimedia refuses scripts, also for licence questions, so photo licences are NOT checked yet.
The traced lines are a GUIDE under our own drawing, not the finished face: raw lines are uneven. Check the photo licence before anything traced goes into a film.

## 9. Rules for the new Caesar (only when the user says go)
1. ONE Caesar first. Next to a hero from the reference at the same size. Then the user decides.
2. Trace the real statue -> turn to a 3/4 face -> redraw by hand with smooth lines -> flat skin + one shadow.
3. Tired side look. Gold leaf crown as the big shape. White toga, deep red cape: nobody else gets that red.
4. Extras keep dots. No blush cheeks, no wide bodies, no thick arms.
5. Background test: `colours.py` must show detail at 11 % or lower.
6. Then one 5-second move test. Only then the hook.

## 10. The model for our heroes is NAPOLEON, not Hannibal (user, December 2026)
Napoleon is simple and funny, Hannibal is handsome and detailed. What makes him work:
- 6-8 big clear shapes, flat colours, one soft inner shadow along the edges. No fold shading, no realistic skin.
- Hat wider than the body and pulled down over round white eyes; tiny pupils rolled sideways and up; very small sad mouth; big ear; no neck; short squashed face.
Our Caesar (user chose the bored one, crown changed to the open statue crown): `caesar({crown:openCrown})` in `caesar/look/caesar3.js`, picture `caesar_FINAL.png`. APPROVED by the user after this last hair change: do not redesign him (v1 and v2 were too handsome). His own things: open gold laurel crown like the marble statues (two branches from behind the ears), thick separate locks in layers (user picked this hair), long Roman nose, white toga, red cape with a gold pin.

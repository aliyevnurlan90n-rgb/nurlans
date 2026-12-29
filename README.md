# nurlans

Source files for the HistoryLite cartoon history videos. Everything is drawn in code (canvas, run in Chromium with Playwright).

## Folders
- `finished/`: final thumbnails, logo, banners and poll pictures
- `kitchen/open`, `kitchen/part2`, `kitchen/rest`: the long film "The Vietnam War, Simply Explained", in three parts
- `kitchen/shorts/s1`: Short 1, "China lost to sticks"
- `kitchen/thumbs7`, `kitchen/brand`, `kitchen/poll`: scripts for thumbnails, logo, banners and poll pictures
- `kitchen/nar`: voice tracks (FLAC) and timing for the long film
- `kitchen/sfx/bank`: sound effects (CC0, see `kitchen/sfx/LICENSES.txt`)
- `kitchen/publish`: titles and descriptions for YouTube, with music credits
- `kitchen/long`, `balloon`, `emu-war`, `ideas`: earlier videos and ideas

## Build Short 1
Run in `kitchen/shorts/s1`:
1. `au.py` places the voices and writes the timing
2. `mix.py` mixes voices, music and sounds
3. `fin.sh` renders the pictures and makes the MP4

Scripts expect the repository at `/home/user/nurlans`. `kitchen/sfx/env.sh` sets `P`, a work folder that must hold:
- `nar/<part>/voice.wav`: convert from `kitchen/nar/<part>/voice.flac`
- `mus/tr/<track>.mp3`: the music tracks
- `v/`: a Python environment with numpy, soundfile and faster-whisper

## Not in this repository
- Rendered videos and frames (too big, and the scripts make them)
- Music files: by Kevin MacLeod, free at incompetech.com (CC BY 4.0). The track list is in `kitchen/publish/Description_LONG_video.txt`

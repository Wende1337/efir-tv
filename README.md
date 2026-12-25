# Эфир (efir-tv)

Live TV web app for a Philips TV, steered with the remote. Everything is in `index.html`: no build step and no server code.

## Run it

Open `index.html` from a web address. On a computer in the same network as the TV:

    python3 -m http.server 8000

Then open `http://<computer-ip>:8000` in the TV's browser.

## Change channels

Edit the `CHANNELS` list near the top of the scripts in `index.html`. Each entry holds the name, group, picture, colour, HLS address and a description in English, German and Russian.

## Controls

The app notices how you steer it and shows the matching hints at the bottom of the screen.

**Arrow keys** (best for everyday use)

| Key | Overview | While watching |
| --- | --- | --- |
| Left, Right | previous, next channel; Left from the first column opens the categories | previous, next channel |
| Up, Down | one row up or down | next, previous channel |
| OK | watch | open the menu |
| Hold OK | add or remove a favourite | |
| 0 to 9 | go to a channel number | go to a channel number |
| Yellow (F on a keyboard) | add or remove a favourite | add or remove a favourite |
| Back (Esc) | one step back | overview |

**Mouse pointer** (for TV browsers that keep the arrow keys for a cursor): click a tile to watch, click its star to save it. While watching, move the pointer to show the buttons.

In TV Bro, hold OK until a small menu opens, then press Down (Direct navigation). The arrows then go to the app. Back returns to the pointer.

Favourites are stored in the TV's browser by channel name.

## Archive and rewind

**Archive** lists what a station published on its own YouTube channel in the last 14 days, and plays it with the YouTube player. Channels with an archive carry a small clock on their tile. It is not a recording of the broadcast: stations upload only part of their programme, and stations without recent uploads have no archive.

- `archive/sources.json` maps a channel name from the `CHANNELS` list to its YouTube channel (`@handle` or `UC...` id). Add a line there to give another channel an archive.
- `.github/workflows/archive.yml` runs `archive/update.mjs` every hour and stores the list on the branch `archive`. YouTube's feeds only show the newest 15 entries, so for busy stations the 14 days fill up over time.
- To stop it, open the Actions tab, choose "Update archive" and disable the workflow.

**Rewind**: while watching live, press OK and choose "Back 10 min". It appears when the station's stream keeps enough of the past.

If a channel stays black on the TV, try Settings, Video player, TV's own player. The option appears only if the TV supports it.

Includes [hls.js](https://github.com/video-dev/hls.js) 1.7.5 (Apache License 2.0, see `LICENSE-hls.js`).

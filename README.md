# Эфир (efir-tv)

Live TV web app for a Philips TV, steered with the remote. Everything is in `index.html`: no build step and no server code.

## Run it

Open `index.html` from a web address. On a computer in the same network as the TV:

    python3 -m http.server 8000

Then open `http://<computer-ip>:8000` in the TV's browser.

## Change channels

Edit the `CHANNELS` list near the top of the scripts in `index.html`. Each entry holds the name, group, picture, colour, HLS address and a description in English, German and Russian.

The position in the list is the channel number. The order follows the Russian audience:

1. Channels 1 to 10: audience share from Mediascope TV Index, second quarter of 2026 (Спас: first quarter; Известия and РБК: January to September). They also form the row "Most watched in Russia"; the list `TOP` in the script holds their names.
2. National and Moscow channels without a published national figure, in no measured order.
3. Regional channels, by population of their region.
4. Channels that are not broadcast on TV in Russia.

## Controls

The app notices how you steer it.

**Home** shows rows of channels under the live picture of the selected one. Favourites are the first row, and the app opens on the first of them. **All channels** in the menu lists every channel by number, with category filters.

**Arrow keys** (best for everyday use)

| Key | Home | While watching |
| --- | --- | --- |
| Left, Right | along the row; Left from the first channel opens the menu | previous, next channel of the row |
| Up, Down | other row; Up from the first row reaches the buttons | next, previous channel |
| OK | watch | open the menu |
| Hold OK | add or remove a favourite | |
| 0 to 9 | go to a channel number | go to a channel number |
| Yellow (F on a keyboard) | add or remove a favourite | add or remove a favourite |
| Back (Esc) | to the first channel, then leave | home |

**Mouse pointer** (for TV browsers that keep the arrow keys for a cursor): click a tile to watch, click its star to save it. The arrows at the end of a row and the white buttons scroll. While watching, move the pointer to show the buttons.

In TV Bro, hold OK until a small menu opens, then press Down (Direct navigation). The arrows then go to the app. Back returns to the pointer.

Favourites are stored in the TV's browser by channel name. Their row follows the channel order, so the most watched come first.

## Channel covers

A channel's cover is a small still of what it last showed on this device. It is taken while the channel plays and stays in the browser; nothing is uploaded. Until then the cover shows rings in the channel's colour from the `CHANNELS` list. Settings, Channel pictures takes a still of every channel in one go. With the TV's own player no stills can be taken.

## Archive and rewind

**Archive** lists what a station published on its own YouTube channel in the last 14 days, and plays it with the YouTube player. The newest uploads also have a row on the home screen. It is not a recording of the broadcast: stations upload only part of their programme, and stations without recent uploads have no archive.

- `archive/sources.json` maps a channel name from the `CHANNELS` list to its YouTube channel (`@handle` or `UC...` id). Add a line there to give another channel an archive.
- `.github/workflows/archive.yml` runs `archive/update.mjs` every hour and stores the list on the branch `archive`. YouTube's feeds only show the newest 15 entries, so for busy stations the 14 days fill up over time.
- To stop it, open the Actions tab, choose "Update archive" and disable the workflow.

**Rewind**: while watching live, press OK and choose "Back 10 min". It appears when the station's stream keeps enough of the past.

If a channel stays black on the TV, try Settings, Video player, TV's own player. The option appears only if the TV supports it.

Includes [hls.js](https://github.com/video-dev/hls.js) 1.7.5 (Apache License 2.0, see `LICENSE-hls.js`).

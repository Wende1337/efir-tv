# Эфир (efir-tv)

Live TV web app for a Philips TV, steered with the remote. Everything is in `index.html`: no build step and no server code.

## Run it

Open `index.html` from a web address. On a computer in the same network as the TV:

    python3 -m http.server 8000

Then open `http://<computer-ip>:8000` in the TV's browser.

## Change channels

Edit the `CHANNELS` list near the top of the scripts in `index.html`. Each entry holds the name, group, picture, colour, HLS address and a description in English, German and Russian.

## Remote keys

| Key | Action |
| --- | --- |
| Up, Down, CH+, CH- | change channel while watching |
| Left | channel list |
| OK | select, or show channel info |
| 0 to 9 | go to a channel number |
| Yellow (F on a keyboard) | add or remove a favourite |
| Back (Esc) | one step back |

If a channel stays black on the TV, try Settings, Video player, TV's own player. The option appears only if the TV supports it.

Includes [hls.js](https://github.com/video-dev/hls.js) 1.7.5 (Apache License 2.0, see `LICENSE-hls.js`).

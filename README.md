# Lazyboy's Lonesome Island World

An original browser game set on Friday 17 June 1994 in the Vaxholm archipelago, Sweden. You are Lasse "LazyBoy" B., 35. Everyone else is gone. The cars still have their keys in, the shops are open and the radio is playing.

## Play

Open `index.html` through a web server (it loads `vax3.json` and the model files next to it), for example:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

You can also turn on GitHub Pages for this repository (Settings → Pages → deploy from the `main` branch, root folder) to play it online.

## Controls

- WASD or arrow keys: move. Shift: run (and go faster on bikes and skateboards).
- Space: jump on foot, kickflip on a skateboard.
- E: interact, steal vehicles, enter shops, eat blueberries, take a sauna.
- M: map. C: change camera view. T: fast-forward on ferries.
- In shop and place menus: ↑ ↓ (or W S) to choose, E to buy or pick, Esc to leave.
- Shift while swimming: swim faster.

## Building

The game is built from the parts in `src/` into two files: a small `index.html` (start card and loading screen, `src/a_head.html` + `src/a1_loader.js`) that shows up at once, and `game.js` (all the game code), which the loading screen downloads with a progress bar. The recorded sounds (`src/w_snddata.js`) are copied to `vox.js`, which the game fetches once the world is built. Edit a part, then run:

```sh
sh build.sh
```

`tools/opt.mjs` is the script that shrank the character model.

## Credits

- Map data © OpenStreetMap contributors, available under the Open Database License (ODbL). Some extra buildings are from the Overture Maps Foundation.
- Character model from Sketchfab, licensed CC BY 4.0 (author credited on the start screen).
- Leaf, needle and rock textures from the Sketchfab model "the landscape is a forest in the mountains" by dasy444, Sketchfab Standard license.
- three.js r158 (MIT license), with an adapted copy of its GLTFLoader (MIT).

## License

All rights reserved. No one may copy, use, modify or distribute the code or assets of this game without prior written permission from the owner. See [LICENSE](LICENSE). Third-party material listed under Credits keeps its own licence.

# Sewing the clothes

The garments in `cloth70/` are made here, not in the game.

1. `export_body.js` runs in the game page (swim shorts on) and writes `body.json`: his skin, shaped by `src/z_lazy70.js`.
2. `python3 g_suit.py` and the others cut each garment round the body, let the cloth settle, add collars, pockets, buttons and hems, and write `cloth70/<name>.bin` (needs numpy, scipy, scikit-image, gpytoolbox).

Re-run both steps if the shape of his body changes. `src/z_cloth70.js` paints and shows them.

How the clothes hang, swing and blow in the game is worked out at the end of `src/z_cloth70.js` (SW70), from the sewn shape.

#!/bin/sh
# Rebuilds index.html from the source parts in src/ (order matters).
set -e
cd "$(dirname "$0")"
TMP=$(mktemp)
( cd src && cat a_head.html b_core.js c_render.js c2_post.js d_terrain.js e_build.js f_nature.js g0_gltf.js g_models.js g1_veh.js j_v2audio.js h_world.js i_game.js l_life.js m_items.js n_places.js o_shore.js q_shops.js r_rifle.js s_arsenal.js t_marina.js u_extra.js v_v27.js w_snddata.js w_sounds.js x_v29.js y_v58.js k_main.js ) > "$TMP"
echo '</script>' >> "$TMP"
( echo '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'; cat src/head_icons.html; echo '</head><body>'; sed 's#https://cdn.jsdelivr.net/npm/three@0.158.0/build/three.min.js#three.min.js#' "$TMP"; echo '</body></html>' ) > index.html
rm "$TMP"
echo "Built index.html"

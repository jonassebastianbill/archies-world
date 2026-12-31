#!/bin/sh
# Rebuilds the game from the source parts in src/ (order matters).
#  index.html  small page: start card + loading screen (src/a_head.html, src/a1_loader.js); paints at once
#  game.js     the game code itself, downloaded by the loader with a progress bar
#  vox.js      Jonas's recorded sounds (src/w_snddata.js), fetched by the game once the world is built
set -e
cd "$(dirname "$0")"
( printf "'use strict';\n"; cd src && cat b_core.js c_render.js c2_post.js d_terrain.js e_build.js f_nature.js g0_gltf.js g_models.js g1_veh.js j_v2audio.js h_world.js i_game.js l_life.js m_items.js n_places.js o_shore.js q_shops.js r_rifle.js s_arsenal.js t_marina.js u_extra.js v_v27.js w_sounds.js x_v29.js y_v58.js z_v62.js z_red63.js z_dog65.js z_mow66.js z_grass67.js z_fly67.js z_tree68.js z_berry68.js z_skejt69.js z_lazy70.js z_cloth70.js z_hat70.js k_main.js; printf "\nwindow.__LZ_VOXV='%s';window.__LZ_RAN=1;\n" "$(cksum w_snddata.js | cut -d' ' -f1)" ) > game.js
# v62: the recorded sounds are fetched after the world is ready
cp src/w_snddata.js vox.js
sz(){ wc -c < "$1" | tr -d ' '; }
SIZES="{\"three.min.js\":$(sz three.min.js),\"game.js\":$(sz game.js),\"vax3.json\":$(sz vax3.json),\"archie.json\":$(sz archie.json)}"
VER=$(cksum game.js | cut -d' ' -f1)
( echo '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'; cat src/head_icons.html; echo '</head><body>'
  cat src/a_head.html
  echo '<script>'; sed -e "s#__LZ_SIZES__#$SIZES#" -e "s#__LZ_VER__#$VER#" src/a1_loader.js; echo '</script>'
  echo '</body></html>' ) > index.html
echo "Built index.html ($(sz index.html) bytes) and game.js ($(sz game.js) bytes)"

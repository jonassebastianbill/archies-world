import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune, dedup, metalRough, textureCompress, weld, quantize } from '@gltf-transform/functions';
import sharp from 'sharp';
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc=await io.read('src/scene.gltf');const root=doc.getRoot();
for(const a of root.listAnimations())a.dispose();
const drop=/Tongue|Teeth|Tearline|Eye_Occlusion|Cornea|Eyelash/;
for(const m of root.listMeshes())for(const p of m.listPrimitives()){const mat=p.getMaterial();const nm=mat?mat.getName():'';
  if(drop.test(nm)){p.dispose();continue}
  for(const t of p.listTargets())t.dispose();
  for(const s of p.listSemantics())if(/TEXCOORD_[1-9]|TANGENT|COLOR_0/.test(s))p.setAttribute(s,null);}
for(const m of root.listMeshes())m.setWeights([]);
await doc.transform(metalRough());
for(const mat of root.listMaterials()){mat.setNormalTexture(null);mat.setMetallicRoughnessTexture(null);mat.setMetallicFactor(0);mat.setRoughnessFactor(0.75)}
await doc.transform(prune(),dedup(),textureCompress({encoder:sharp,slots:/baseColor/,resize:[512,512],quality:82}));
let ti=0;for(const t of root.listTextures()){const mt=t.getMimeType();t.setURI('archie_tex/t'+(ti++)+(mt==='image/png'?'.png':'.jpg'))}
await io.write('out/archie.gltf',doc);
for(const m of root.listMaterials())console.log(m.getName(),m.getAlphaMode(),!!m.getBaseColorTexture(),m.getBaseColorFactor().map(x=>x.toFixed(2)).join(','));

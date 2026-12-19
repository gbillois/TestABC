import {normalesCompactes} from './compact.js';
// Bâtiments de la BD TOPO (IGN) : emprise et hauteur réelles, toit teinté par l'orthophoto.
import * as T from 'three';
import {parSecteurs} from './champ.js';
import {indexerPans} from './pans.js';
import {veille,interieurGLSL} from './eclairage.js';
import {estRelais} from './relief-motte.js';
import {estChapelle} from './chapelle.js';
import {dansLudolac} from './ludolac-modele.js';
import {dansPlage} from './plage-modele.js';
import {dansBase} from './basevoile.js';
import {quartiers} from './maisons.js';

export async function orthoSampler(src, level) {
  const img = new Image();
  img.src = src;
  await img.decode();
  const c = document.createElement('canvas');
  c.width = img.width; c.height = img.height;
  const g = c.getContext('2d', {willReadFrequently: true});
  g.drawImage(img, 0, 0);
  const {data} = g.getImageData(0, 0, c.width, c.height);
  return (x, z, out) => {
    const u = (x - level.x0) / (level.x1 - level.x0), v = (z - level.z0) / (level.z1 - level.z0);
    const i = Math.max(0, Math.min(c.width - 1, Math.round(u * c.width)));
    const j = Math.max(0, Math.min(c.height - 1, Math.round(v * c.height)));
    const k = 4 * (i + j * c.width);
    return out.setRGB(data[k] / 255, data[k + 1] / 255, data[k + 2] / 255, T.SRGBColorSpace);
  };
}

export async function createBuildings(data, roofColor, {skip,low=false} = {}) {
  const pos = [], col = [], fac = [];
  const wall = new T.Color(), roof = new T.Color(), tmp = new T.Color(), tile = new T.Color();
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const proches=quartiers(data,roofColor,low);
  for (const [id,b] of data.buildings.entries()) {
    if (skip && skip(b)) continue;
    // la chapelle de la Motte a son modèle détaillé (chapelle.js)
    if (estChapelle(b)||estRelais(b)) continue;
    // (le Ludolac et la base de voile ont leurs maquettes : leurs emprises BD TOPO, décalées, faisaient doublon et clignotaient)
    { const r = b.r, cx = r.reduce((a, p) => a + p[0], 0) / r.length, cz = r.reduce((a, p) => a + p[1], 0) / r.length; if (dansLudolac(cx, cz, 3) || dansBase(cx, cz, 1.5) || dansPlage(cx, cz, 3)) continue; }
    let ring = b.r;
    if (ring.length > 3 && ring[0][0] === ring.at(-1)[0] && ring[0][1] === ring.at(-1)[1]) ring = ring.slice(0, -1);
    if (ring.length < 3) continue;
    data.assises.push(ring);
    if(proches.ajouter(id,b,ring))continue;
    let base = Infinity, cx = 0, cz = 0;
    for (const [x, z] of ring) { base = Math.min(base, data.heightAt(x, z)); cx += x; cz += z; }
    cx /= ring.length; cz /= ring.length;
    base -= .6;
    const top = base + .6 + Math.max(2.5, b.h);
    const industrial = b.u === 'Industriel' || b.u === 'Commercial et services' || b.n === 'Industriel, agricole ou commercial';
    const religious = b.u === 'Religieux';
    if (religious) wall.setHSL(.1, .08, .98);
    else if (industrial) wall.setHSL(.08, .05, .62 + .12 * rnd());
    else wall.setHSL(.09 + .03 * rnd(), .15 + .15 * rnd(), .62 + .3 * rnd());
    // hangars de la base de voile : même bardage crème que le club (photos)
    if (Math.hypot(cx + 685, cz + 340) < 25) wall.setRGB(.93, .91, .84);
    wall.convertSRGBToLinear();
    if (religious) wall.multiplyScalar(1.6); // enduit blanc en plein soleil, la chapelle se détache sur le ciel
    // Couleur du toit : moyenne de l'ortho sur quelques points intérieurs.
    roof.setRGB(0, 0, 0);
    const pts = [[cx, cz], ...ring.slice(0, 4).map(([x, z]) => [(x * 2 + cx) / 3, (z * 2 + cz) / 3])];
    for (const [x, z] of pts) roof.add(roofColor(x, z, tmp));
    roof.multiplyScalar(1 / pts.length);
    // Tuiles de terre cuite pour l'habitat : l'ortho, vue d'en haut et voilée, les rend trop pâles.
    if (!industrial && !religious && rnd() < .8) roof.lerp(tile.setRGB(.285, .121, .076), .54);
    for (let n = 0; n < ring.length; n++) {
      const [x1, z1] = ring[n], [x2, z2] = ring[(n + 1) % ring.length];
      const quad = [[x1, base, z1], [x2, base, z2], [x2, top, z2], [x1, base, z1], [x2, top, z2], [x1, top, z1]];
      // façade : abscisse le long du mur (m), hauteur au-dessus du sol (m), genre (1 habitation, 2 autre), graine
      // genre et hauteur du mur dans la même valeur : 1 + h/100 (maison) ou 2 + h/100 (autre), h < 49 m
      const L = Math.hypot(x2 - x1, z2 - z1), kind = (industrial || religious ? 2 : 1) + Math.min(.49, (top - base - .6) / 100), sd = rnd();
      const uv = [[0, -.6], [L, -.6], [L, top - base - .6], [0, -.6], [L, top - base - .6], [0, top - base - .6]];
      for (let q = 0; q < 6; q++) { pos.push(...quad[q]); col.push(wall.r, wall.g, wall.b); fac.push(uv[q][0], uv[q][1], kind, sd); }
    }
    if (religious && b.h > 8) {
      // Clocher : tour blanche carrée au-dessus de la nef, coiffée d'une flèche sombre (photo 1).
      const w = 2.2, tw = top + .35 * b.h, tip = [cx, tw + .5 * b.h, cz];
      const sq = [[cx - w, cz - w], [cx + w, cz - w], [cx + w, cz + w], [cx - w, cz + w]];
      for (let n = 0; n < 4; n++) {
        const [ax, az] = sq[n], [bx, bz] = sq[(n + 1) % 4];
        for (const p of [[ax, top, az], [bx, top, bz], [bx, tw, bz], [ax, top, az], [bx, tw, bz], [ax, tw, az]]) { pos.push(...p); col.push(wall.r, wall.g, wall.b); fac.push(0, 0, 0, 0); }
        for (const p of [[ax, tw, az], [bx, tw, bz], tip]) { pos.push(...p); col.push(.035, .035, .04); fac.push(0, 0, 0, 0); }
      }
    }
    let area = 0;
    for (let n = 0; n < ring.length; n++) { const [x1, z1] = ring[n], [x2, z2] = ring[(n + 1) % ring.length]; area += x1 * z2 - x2 * z1; }
    area = Math.abs(area) / 2;
    if (!industrial && !religious && area < 600 && ring.length <= 12) {
      // Maison : toit à quatre pans vers le centre (pente ~35°), visible depuis la rive.
      const rise = Math.min(5, Math.max(1.5, .32 * Math.sqrt(area)));
      // Débord de toit : le pan descend de 45 cm au-delà du mur (même pente) ; sous-face sombre, dans l'ombre.
      const out = ring.map(([x, z]) => {
        const dx = x - cx, dz = z - cz, d = Math.hypot(dx, dz) || 1, o = .45;
        return [x + dx / d * o, top - rise * o / d, z + dz / d * o];
      });
      // Pour chaque coin du mur, le sommet du toit, le coin et le
      // débord sont alignés. Une sous-face géométrique supplémentaire
      // serait exactement dans le plan des tuiles. Orienter le dessus
      // vers le ciel, porter la couleur du dessous dans l'attribut libre.
      const sommet=[cx,top+rise,cz];
      for(let n=0;n<out.length;n++){
        const a=out[n],b=out[(n+1)%out.length];
        const dessus=(a[2]-cz)*(b[0]-cx)-(a[0]-cx)*(b[2]-cz);
        for(const p of dessus>=0?[a,b,sommet]:[b,a,sommet]){
          pos.push(...p);
          col.push(roof.r,roof.g,roof.b);
          fac.push(wall.r*.45,wall.g*.45,-1,wall.b*.45);
        }
      }
      continue;
    }
    const shape = ring.map(([x, z]) => new T.Vector2(x, z));
    const faces = T.ShapeUtils.triangulateShape(shape, []);
    for (const f of faces) for (const i of f) {
      pos.push(ring[i][0], top, ring[i][1]);
      col.push(roof.r, roof.g, roof.b);
      fac.push(0, 0, -2, 0);
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  geo.setAttribute('facade', new T.Float32BufferAttribute(fac, 4));
  geo.computeVertexNormals();
  indexerPans(geo);
  if(low)normalesCompactes(geo);
  const mat = new T.MeshStandardMaterial({vertexColors: true, roughness: .9, side: T.DoubleSide});
  // Façades dessinées dans le nuanceur : soubassement, fenêtres à encadrement blanc et volets roulants,
  // une porte au rez-de-chaussée des maisons.
  mat.onBeforeCompile = sh => {
    sh.uniforms.veille = veille;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 facade;\nvarying vec4 vFacade;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFacade = facade;');
    sh.fragmentShader = interieurGLSL + sh.fragmentShader.replace('#include <common>', `#include <common>
      varying vec4 vFacade;
      float hb(float n) { return fract(sin(n * 91.7) * 43758.5); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      if (vFacade.z < -.5 && vFacade.z > -1.5 && !gl_FrontFacing) {
        diffuseColor.rgb=vFacade.xyw;
      } else if (vFacade.z > .5) {
        float u = vFacade.x, v = vFacade.y, sd = vFacade.w;
        bool house = vFacade.z < 1.5;
        float H = fract(vFacade.z) * 100.;
        // Lissage des bords à la taille du pixel (plus de crénelage ni de grésillement au bord des fenêtres) ;
        // conserver le contraste des baies tant qu'elles occupent plusieurs pixels.
        float px = max(fwidth(u), fwidth(v));
        #define S(e, x) smoothstep((e) - px * .7, (e) + px * .7, (x))
        #define BOX(x0, x1, y0, y1) (S(x0, fu) * (1. - S(x1, fu)) * S(y0, fv) * (1. - S(y1, fv)))
        float detail = 1. - smoothstep(.24, .93, px);
        vec3 wallC = diffuseColor.rgb;
        vec3 c = wallC;
        // soubassement gris, un peu en retrait (ligne d'ombre au-dessus)
        float plinth = 1. - S(.45, v);
        c = mix(c, wallC * .55 + vec3(.02), plinth);
        c *= 1. - .25 * (S(.45, v) * (1. - S(.52, v)));
        // débord du toit : ombre portée sous l'égout et gouttière (zinc) en haut du mur
        c *= mix(1., .62, S(H - .55, v));
        float gut = S(H - .16, v);
        c = mix(c, vec3(.42, .43, .42), gut * (house ? 1. : .5));
        float bay = house ? 3.4 : 4.2, fl = house ? 2.7 : 3.4;
        float cell = floor(u / bay), fu = fract(u / bay) * bay;
        float floorI = floor((v - .9) / fl), fv = (v - .9) - floorI * fl;
        float hs = hb(sd * 71.3);
        float present = step(.2, hb(cell * 7.1 + floorI * 3.3 + sd * 50.)) * step(0., v - .9) * step(v, H - .7);
        float ww = house ? 1.1 : 2.2, wh = house ? 1.35 : 1.6;
        float x0 = (bay - ww) * .5, x1 = x0 + ww;
        float inW = BOX(x0, x1, 0., wh);
        // embrasure : ombre de 8 cm en haut et à gauche (le mur a 30 cm d'épaisseur)
        float reveal = inW * (1. - S(x0 + .1, fu) * (1. - S(wh - .12, fv)));
        // vitre : reflet du ciel plus clair en haut, voilage derrière, croisillon central et traverse
        vec3 glass = mix(vec3(.03, .035, .045), vec3(.16, .19, .24), smoothstep(0., wh, fv));
        glass = mix(glass, vec3(.32, .31, .29), .35 * step(.45, hb(cell * 5.7 + floorI + sd * 9.)) * S(.15, fv) * (1. - S(wh - .25, fv)));
        float sash = BOX(x0, x1, 0., wh) * (1. - BOX(x0 + .07, x1 - .07, .07, wh - .07));
        float mull = BOX((x0 + x1) * .5 - .035, (x0 + x1) * .5 + .035, 0., wh);
        vec3 frameC = vec3(.86, .86, .84);
        // volets : roulants (baissés en partie), battants ouverts de part et d'autre, ou aucun, selon la maison
        float kindS = house ? floor(hs * 3.) : 0.;
        float roll = inW * (kindS < .5 ? 1. : 0.) * S(wh * (.45 + .55 * hb(cell + floorI * 1.7 + sd * 13.)), fv);
        vec3 shutC = vec3(.62, .62, .6);
        float leaves = (kindS > .5 && kindS < 1.5) ? (BOX(x0 - ww * .5 - .04, x0 - .04, 0., wh) + BOX(x1 + .04, x1 + ww * .5 + .04, 0., wh)) : 0.;
        vec3 leafC = hb(sd * 3.1) < .33 ? vec3(.33, .42, .45) : hb(sd * 3.1) < .66 ? vec3(.36, .44, .3) : vec3(.72, .7, .64);
        float slats = .85 + .15 * step(.5, fract(fv * 9.));
        // appui en pierre claire sous la fenêtre, plus large, avec son ombre
        float sill = BOX(x0 - .1, x1 + .1, -.1, -.02);
        float sillSh = BOX(x0 - .1, x1 + .1, -.2, -.1);
        vec3 w = c;
        w = mix(w, glass, inW);
        w = mix(w, w * .55, reveal);
        w = mix(w, frameC, max(sash, mull) * inW);
        w = mix(w, shutC * (.9 + .1 * step(.5, fract(fv * 14.))), roll);
        w = mix(w, leafC * slats, min(1., leaves));
        w = mix(w, w * .7, sillSh);
        w = mix(w, vec3(.78, .76, .72), sill);
        c = mix(c, w, present);
        // porte au rez-de-chaussée (une travée sur trois) : encadrement, panneau, seuil
        float jour = present * max(0.,inW-max(sash,mull)-roll);
        if (house) {
          float isDoor = step(.66, hb(cell * 2.3 + sd * 31.)) * step(floorI, 0.);
          float dx = abs(fu - bay * .5);
          float doorF = isDoor * (1. - S(.55, dx)) * (1. - S(2.25, v)) * S(.25, v);
          float doorIn = isDoor * (1. - S(.47, dx)) * (1. - S(2.17, v)) * S(.3, v);
          vec3 doorC = hb(sd * 17.) < .5 ? vec3(.2, .13, .08) : vec3(.32, .36, .38);
          jour *= 1.-doorF;
          c = mix(c, frameC, doorF);
          c = mix(c, doorC * (.85 + .15 * S(.9, v) * (1. - S(1.95, v))), doorIn);
          c = mix(c, c * .35, doorIn * (1. - S(.4, v)) * .5);
        }
        // descente d'eau pluviale près d'un angle (une façade sur deux)
        float pipe = step(.5, hb(sd * 23.)) * (1. - S(.5, abs(u - .35) * 20.)) * (1. - gut);
        c = mix(c, vec3(.5, .5, .49), pipe * step(.0, v) * (1. - S(H - .1, v)));
        c = mix(wallC * mix(1., .78, plinth) * (1. - .12 * step(.9, v) * step(v, H)), c, detail);
        diffuseColor.rgb = c;
        // La même baie que le jour. Un volet baissé ou une porte ne produit
        // aucune lumière. Éteindre progressivement avant la taille d'un pixel.
        float cle = fract(sd*17.413+cell*.357+floorI*.731);
        totalEmissiveRadiance += pieceEclairee(vec2((fu-x0)/ww,fv/wh),cle)
          * (jour * (1.-.86*pipe) * (house ? 1. : .31) * (1.-smoothstep(.42,1.36,px)));
        #undef S
        #undef BOX
      }`);
  };
  const mesh = new T.Mesh(geo, mat);
  mesh.name = 'batiments-lointains';
  const groupe=new T.Group();
  groupe.name='batiments';
  groupe.add(parSecteurs(mesh,650));
  proches.ajouterAuGroupe(groupe);
  return groupe;
}

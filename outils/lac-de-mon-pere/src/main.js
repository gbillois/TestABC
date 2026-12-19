import {avancerHeure,lireHeure} from './lac/horloge.js';
import {creerOmbrage} from './lac/ombrage.js';
import {champDuLac,fenetreMiroir,petitsObjets,cadrerTuiles} from './lac/champ.js';
import {seriesDuClub} from './lac/serie.js';
import {ouvragesLointains} from './lac/ouvrages-loin.js';
import {detailVoitures} from './lac/voitures-loin.js';
// Le lac de mon père : le lac de Vesoul-Vaivre reconstitué à partir des données publiques.
import * as T from 'three';
import {polish,profilDesPieces} from './lac/models.js';
import {createOptics} from './lac/optics.js';
import {loadData} from './lac/data.js';
import {createTerrain} from './lac/terrain.js';
import {createBuildings, orthoSampler} from './lac/buildings.js';
import {createTrees} from './lac/trees.js';
import {createFeatures} from './lac/features.js';
import {createGrass, coverMask} from './lac/grass.js';
import {createFleet} from './lac/fleet.js';
import {createVoisins} from './lac/voisins.js';
import {createBase} from './lac/base.js';
import {createLoisirs} from './lac/loisirs.js';
import {createDurgeon} from './lac/durgeon.js';
import {createPromeneurs} from './lac/promeneurs.js';
import {createChemin} from './lac/chemin.js';
import {createAutour} from './lac/autour.js';
import {createBaseVoile, distBase} from './lac/basevoile.js';
import {amenagerStade} from './lac/stade.js';
import {amenagerSquare} from './lac/square.js';
import {installerHaltes} from './lac/haltes.js';
import {carteSud} from './lac/sols-sud.js';
import {carteOuest} from './lac/sols-ouest.js';
import {clotureBase} from './lac/cloture-base.js';
import {dansLudolac} from './lac/ludolac-modele.js';
import {createPlageModele, dansPlage} from './lac/plage-modele.js';
import {cartePlage, surTerrasse, solTerrasse} from './lac/sols-plage.js';
import {createAmbiances} from './lac/ambiances.js';
import {creerBelvedere} from './lac/belvedere.js';
import {createChapelle} from './lac/chapelle.js';
import {OSM} from './lac/loisirs-osm.js';
import {createGate} from './lac/portes.js';
import {creerContacts} from './lac/contacts.js';
import {surfaceMap, buildingMap} from './lac/sol.js';
import {createJoueur, VUES_TIERS} from './lac/joueur.js';
import {ARBRES_AIRE} from './lac/aire.js';
import {rendreVues} from './lac/matrices.js';
import {chronometreGPU} from './lac/chrono-gpu.js';
import {essaiLocal} from './lac/essai.js';
import {compteurLocal} from './lac/diagnostic.js';
import {profilModeste} from './lac/profil.js';
import {createPerf} from './lac/perf.js';
import {createPrecip, weatherizeScene, setSaison, marcher} from './lac/precip.js';
import {createChart} from './lac/chart.js';
import {navigationUI} from './lac/instruments.js';
import {simpleUI} from './lac/simple.js';
import {createAmis} from './lac/amis.js';
import {creerNage} from './lac/nage.js';
import {createGarage} from './lac/garage.js';
import {createProps} from './lac/props.js';
import {createNight} from './lac/night.js';
import {createFauna} from './lac/fauna.js';
import {createFlora} from './lac/flora.js';
import {createStreet} from './lac/street.js';
import {stationnement} from './lac/stationnement.js';
import {createSpray} from './lac/spray.js';
import {createWater,projectionMiroir} from './lac/water.js';
import {BRISES, noeuds, degres} from './lac/vent-voile.js';
import {brise} from './lac/brise.js';
import {createWeather, SKIES, BEAUFORT, COMPASS} from './lac/weather.js';
import {createViews, createControls} from './lac/camera.js';
import {daylight} from './lac/sun.js';
import {createAudio} from './lac/audio.js';

const params = new URLSearchParams(location.search);
const essai=params.get('essai')==='fluidite';
if(essai){
  params.set('view','bord');
  for(const [k,v] of Object.entries({qualite:'auto',date:'2025-07-14',h:13,sky:'beau',wind:2,campings:5}))
    if(!params.has(k))params.set(k,v);
}

const $ = id => document.getElementById(id);
// Écran d'accueil : la vue de la fenêtre de la maison bleue (accueil.jpg, rendue par le jeu) en fond, dès qu'elle est là.
{ const f = document.getElementById('fond'), im = new Image(); im.onload = () => { f.style.backgroundImage = 'url(accueil.jpg)'; f.classList.add('pret'); }; im.src = 'accueil.jpg'; }
// le vent vivant (setupUI le règle selon le type de vent ; appelé à chaque image)
let vent = () => {};
let intro = null;   // l'ouverture du jeu (zoom depuis la fenêtre)
const progress = (f, label) => { $('progress').style.width = `${Math.round(f * 100)}%`; $('status').textContent = label; };

async function start() {
  const canvas = $('scene');
  const renderer = new T.WebGLRenderer({canvas, antialias: true, // Profondeur inversée et flottante (EXT_clip_control) plutôt que logarithmique : même précision jusqu'à 60 km, mais le
    // test de profondeur précoce reste actif (la profondeur logarithmique rendait chaque image 4 à 8 fois plus lente).
    logarithmicDepthBuffer: params.has('logdepth'), reversedDepthBuffer: !params.has('logdepth'), powerPreference: 'high-performance'});
  // Ordinateur modeste (comme Sierra Water) : peu de cœurs ou de mémoire, petite carte graphique intégrée ou rendu logiciel.
  // On part du niveau minimal et d'au plus 1 million de pixels ; la résolution dynamique fait le reste.
  const gl = renderer.getContext(), dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const carte = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : '';
  const faible=params.has('faible')||(!params.has('high')&&profilModeste({
    carte,coeurs:navigator.hardwareConcurrency,memoire:navigator.deviceMemory,
    taille:renderer.capabilities.maxTextureSize,flottant:renderer.extensions.has('EXT_color_buffer_float')
  }));
  // À faire AVANT de décoder les orthophotos et de préparer les maillages.
  // Une petite carte ne doit pas déjà avoir chargé toute la scène haute
  // définition lorsque la mesure de la première image devient disponible.
  const low = params.has('low') || (!params.has('high') &&
    (faible || matchMedia('(max-width: 700px), (pointer: coarse)').matches));
  profilDesPieces(low);
  // Pixels rendus au plus (qualité adaptative, perf.js) : sur un écran Retina, la pleine résolution coûte 4 fois plus.
  let maxPixels = low ? 1300000 : 2400000, perfRef = null;
  function resizeScreen() {
    const w=Math.max(1,innerWidth), h=Math.max(1,innerHeight);
    const ratio=(perfRef?.echelle ?? 1) * Math.min(devicePixelRatio, low ? 1.5 : 2, Math.sqrt(maxPixels / (w*h)));
    if (canvas.width!==Math.floor(w*ratio) || canvas.height!==Math.floor(h*ratio) || renderer.getPixelRatio()!==ratio)
      renderer.setDrawingBufferSize(w, h, ratio);
  }
  resizeScreen();
  renderer.info.autoReset = false;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  // Ombres portées douces (soleil seulement ; boîte de 116 m autour du promeneur, voir weather.js).
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(55, innerWidth / innerHeight, .3, 60000);

  progress(.05, 'Chargement des données IGN');
  const data = await loadData(progress);
  const contacts=data.contacts=creerContacts();
  const loader = new T.TextureLoader();
  const manager = loader.manager;
  // (anisotrope ×4 : au-delà, les grandes orthophotos coûtaient cher en vue rasante pour un gain à peine visible)
  const anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());

  progress(.3, 'Le relief et les rives');
  const chemin = createChemin(data.levels.lake);
  data.surChemin = chemin.surChemin;
  data.bordChemin = chemin.bordProche;
  data.plage = cartePlage();
  progress(.4, 'Couleurs de l\'orthophoto');
  const [lakeColor, nearColor] = await Promise.all([
    orthoSampler(data.url('lake_ortho_small.jpg'), data.meta.levels.lake),
    orthoSampler(data.url('near_ortho_small.jpg'), data.levels.near)]);
  const L = data.meta.levels.lake;
  const orthoColor = (x, z, out) => (x > L.x0 && x < L.x1 && z > L.z0 && z < L.z1 ? lakeColor : nearColor)(x, z, out);
  progress(.45, 'Les maisons de Vaivre-et-Montoille');
  // l'avenue et les maisons en face de l'aire de camping-cars, refaites en détail ; leurs boîtes IGN sont retirées
  const street = createStreet(data, {low, orthoColor});
  data.ouest = carteOuest(data.parvis);
  const places = stationnement(data);
  const montrerStade=amenagerStade(scene,data,low);
  const animerSquare=amenagerSquare(scene,data,low,places);
  const haltes=installerHaltes(scene,data,low);
  data.sud = carteSud(low,data.sousCaisses);
  const batiments=await createBuildings(data, nearColor, {skip: street.skip,low});
  // Les bordures sont nécessaires au maillage fin des pelouses.
  data.ombrage=creerOmbrage(low);
  const terrain = createTerrain(data, {low, loader, anisotropy, chemin});
  scene.add(terrain.group);
  scene.add(batiments);
  scene.add(street.group);
  progress(.52, 'Les arbres, à leur hauteur mesurée par le LiDAR');
  // Pas d'arbre planté sur l'enrobé ni sur un toit refait (avenue, aire, base de voile) : les maxima LiDAR y tombaient
  // au milieu de la chaussée. Masque des surfaces horizontales de la rue, tronc et 1 m autour.
  const surRue = coverMask([street.group]);
  const surRoute = (x,z) => data.sud.surMineral(x,z) || data.plage.surMineral(x,z) || data.ouest.surMineral(x,z) || chemin.surRue(x,z) || surRue(x,z);
  // Marche : hauteur des surfaces de la rue et emprises des bâtiments (sol.js).
  data.surfaceAt = surfaceMap([street.group], data);
  // (autour de la base de voile, les murs sont ceux de la maquette du propriétaire, pas les emprises BD TOPO décalées ;
  // et le sol refait y suit le relief aplani, sans marche : le personnage marchait de travers contre des murs invisibles)
  { const bd = buildingMap(data), sf = data.surfaceAt;
    data.inBuilding = (x, z) => { const d = distBase(x, z); return d < 12 ? d < .35 : dansLudolac(x, z, .35) || dansPlage(x, z, .35) || bd(x, z); };
    data.mur=(x,z)=>bd(x,z)&&distBase(x,z)>=12;
    data.surfaceAt = (x, z) => {
      const marche = x>2500?(data.motte.marche?.(x,z)??data.motte.dalle?.(x,z)):street.solPortillon(x,z);
      if (marche != null) return marche;
      if(x< -723&&z>175&&z<202){
        const rampe=data.solRampe(x,z);
        if(rampe!=null)return rampe;
      }
      const bord = data.accotements.niveau(x,z);
      if (bord != null) return bord;
      if (data.surDalle(x, z)) return data.ludoSol;
      if (surTerrasse(x,z)) return solTerrasse;
      const v = sf(x, z); return distBase(x, z) < 15 ? Math.min(v, data.heightAt(x, z) + .12) : v; }; }
  // ni dans l'eau (pied plus bas que 10 cm au-dessus du lac : maxima LiDAR sur des branches au-dessus de l'eau)
  // (seulement sur l'enrobé : gris peu saturé sur l'orthophoto ; les pelouses redessinées, comme celle de la pointe de la
  // base avec ses trois grands platanes, gardent leurs arbres — vérifié contre la vue aérienne)
  const gris = (x, z) => { const c = new T.Color(); orthoColor(x, z, c); const mx = Math.max(c.r, c.g, c.b), mn = Math.min(c.r, c.g, c.b); return (mx - mn) / Math.max(mx, 1e-3) < .18; };
  // (ni sur un toit : maxima LiDAR dans l'emprise d'un bâtiment)
  // les bâtiments de la base de voile (maquette du propriétaire)
  const locaux=createBaseVoile(data).group;
  scene.add(locaux);
  const enceinte = clotureBase(data,street.portes);
  scene.add(enceinte.group);
  scene.add(places.group);
  const interieur = data.inBuilding;
  data.inBuilding = (x,z) => street.bloque(x,z) || enceinte.bloque(x,z) || places.bloque(x,z) || interieur(x,z);
  // la zone de la plage (dossier de design du propriétaire)
  const plage=createPlageModele(data);
  scene.add(plage);
  data.surRoute = surRoute;
  const skipArbre = (x, z) => data.sud.surMineral(x,z) || data.heightAt(x, z) < .1 || data.surDalle(x, z, .65) || chemin.surChemin(x, z, 1) || data.inBuilding(x, z) || ([[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => surRoute(x + a, z + b)).length >= 3 && gris(x, z));
  // Rideau de peupliers d'Italie (OpenStreetMap, alignement d'arbres de la rive est ; photos du propriétaire : grands
  // peupliers fuselés au bord de l'eau) : un peuplier tous les 7 m, 24 à 29 m de haut.
  const peupliers = [];
  { const row = OSM.peupliers;
    for (let i = 0; i < row.length - 1; i++) {
      const [ax, az] = row[i], [bx, bz] = row[i + 1], L = Math.hypot(bx - ax, bz - az);
      for (let d = 0; d < L; d += 7) { const t = d / L, x = ax + (bx - ax) * t, z = az + (bz - az) * t;
        if (data.heightAt(x, z) > .3) peupliers.push([x, z, 24 + 5 * Math.abs(Math.sin(x * 1.7 + z)), 2.2, 1, 4]); }
    } }
  // Les grands arbres du haut du lac, le long du chemin qui part de la maison bleue vers la gauche (rive nord puis est,
  // jusqu'à la plage) : des peupliers d'Italie fuselés (souvenir du propriétaire et ses photos). Ceux de plus de 14 m, à
  // moins de 45 m de la rive, au nord de la base de voile et sur la rive est.
  const rive = terrain.shoreAt;
  const espece = (x, z, ht) => {
    const nord = z < -360 && x > -720, est = x > 450 && z < 470;
    return (nord || est) && ht > (nord ? 10 : 14) && rive(x, z) < 45 && rive(x, z) > -1 ? 4 : null;
  };
  // Les petits tilleuls sur tige de l'aire de camping-cars (aire.js).
  for (const [x, z, r] of ARBRES_AIRE) peupliers.push([x, z, 3.1 + 1.6 * r, r * 1.05, 0, 9, false, 0, true]);
  const trees = await createTrees(data, {low, orthoColor, skip: skipArbre, extra: peupliers, espece});
  scene.add(trees.group);
  progress(.6, 'Le ciel de Haute-Saône');
  const weather = createWeather(scene, renderer, low);
  progress(.7, "L'eau du lac");
  const water = createWater(data, renderer, {low, sun:weather.sun});
  const spray=createSpray(low);
  scene.add(water.mesh,spray.drops);
  const features = createFeatures(data, water, {low});
  scene.add(features.group);
  const grass = createGrass(data, {low, shoreAt: terrain.shoreAt, orthoColor, covers: [street.group]});
  scene.add(grass.mesh);
  const boat = createFleet(data, water);
  // La Louisette et le pédalo de la grève : l'objet posé (props.js) disparaît pendant qu'on navigue avec.
  // D'autres navigateurs sur le lac (bateaux de l'école, planches à voile).
  const voisins = createVoisins(data, water, {low});
  // les bateaux voisins sont des obstacles pour celui qu'on pilote (fleet.js : évitement et contact)
  voisins.joueur = () => boat.current ? boat.state : null;
  boat.obstacles = () => voisins.list.map(e => ({x: e.boat.state.x, z: e.boat.state.z, r: (e.spec.length || 3) * .5}));
  scene.add(voisins.group);
  // Le barreur (l'aventurier roux, le personnage du joueur) est visible par défaut en vue extérieure ; ?sansbarreur le cache.
  $('crew').checked=boat.showCrew=!params.has('sansbarreur');
  $('crew').onchange=()=>{boat.showCrew=$('crew').checked;$('crew').blur();};
  const props = createProps(data, water, {low, msaa:renderer.getContext().getContextAttributes()?.antialias, arbres:trees.trees, shoreAt: terrain.shoreAt, orthoColor});
  scene.add(props.group);
  boat.onShore = (name, visible) => { const o = props.group.getObjectByName(name); if (o) o.visible = visible; };
  // Abords de la base de voile (OpenStreetMap et photos du club) : enrochement, parc à catamarans, anse, bouées.
  const base = createBase(data, {low});
  scene.add(base.group);
  // L'autre rive : Ludolac, plage, pontons de bois ; pêcheurs sur la rive sud (OpenStreetMap et photos).
  const loisirs = createLoisirs(data, {low, water});
  scene.add(loisirs.group);
  // Le Durgeon (eau et nénuphars) et le barrage du déversoir.
  const durgeon = createDurgeon(data, {low,water});
  scene.add(durgeon.group);
  const lacDansLeChamp=champDuLac(water.mesh.geometry,durgeon.surfaces);
  // Le test du cadre inclut le Durgeon, même dos au lac. Sa surface
  // est rendue après le lac et relit le miroir de celui-ci.
  water.mesh.frustumCulled=false;
  // Promeneurs, joggeurs et cyclistes sur le chemin du tour du lac (OpenStreetMap ; selon la saison, l'heure et le temps).
  const promeneurs = createPromeneurs(data, scene, {low});
  // Brume du lac au lever du soleil, mouettes au coucher.
  const ambiances = createAmbiances(data, {low});
  scene.add(ambiances.group);
  // La chapelle Notre-Dame de la Motte, modèle détaillé (chapelle.js).
  const chapelle = createChapelle(data, {low,shared:terrain.shared});
  const belvedere=creerBelvedere(scene,data,low,terrain.shared);
  scene.add(chapelle.group);
  // Faune et flore d'après le cahier des charges du Refuge LPO du lac (2008).
  const fauna = await createFauna(data, water, {low, shoreAt: terrain.shoreAt});
  scene.add(fauna.group);
  const flora = await createFlora(data, {low, roseaux:props.roseaux, shoreAt: terrain.shoreAt, orthoColor});
  scene.add(flora.group);
  const night = await createNight(data, {low});
  scene.add(night.group);
  scene.add(boat.group);
  // Qui porte une ombre et qui la reçoit : les objets en dur (maisons, avenue, pontons, bateaux) ;
  // le sol la reçoit. Les matériaux faits à la main (ciel, eau, herbe, arbres) restent à part.
  const solid = o => o.isMesh && (o.material?.isMeshStandardMaterial || o.material?.isMeshLambertMaterial || o.material?.isMeshPhongMaterial);
  for (const g of [street.group, scene.getObjectByName('batiments'), props.group, boat.group]) {
    g?.traverse(o => { if (solid(o) && o.name !== 'ombre-contact') { o.castShadow = true; o.receiveShadow = true; } });
  }
  terrain.group.traverse(o => { if (o.isMesh && o.name !== 'terrain-far') o.receiveShadow = true; });

  await new Promise(resolve => {
    if (!manager.isLoading) return resolve();
    manager.onLoad = resolve;
    setTimeout(resolve, 20000);
  });
  progress(.9, 'Premiers reflets');

  // Bateaux et planches posés à terre : des obstacles pour la marche (boîte de chaque objet, dans son repère, +15 cm)
  {
    const obst = [], inv = new T.Matrix4(), v = new T.Vector3();
    scene.updateMatrixWorld(true);
    scene.traverse(o => {
      if (!o.userData.obstacle) return;
      const box = new T.Box3(); o.updateMatrixWorld(true); inv.copy(o.matrixWorld).invert();
      o.traverse(q => { if (!q.isMesh || /masque|ombre/.test(q.name) || !q.geometry.attributes.position) return;
        const pos = q.geometry.attributes.position, m = new T.Matrix4().multiplyMatrices(inv, q.matrixWorld);
        // Les sommets indexés sont partagés. Chaque sommet peut constituer une extrémité.
        for (let i = 0; i < pos.count; i++) box.expandByPoint(v.fromBufferAttribute(pos, i).applyMatrix4(m)); });
      if (!box.isEmpty()) { box.expandByScalar(.15); obst.push({objet:o,inv: inv.clone(), box, c: o.getWorldPosition(new T.Vector3()), r: box.getSize(v).length() / 2 + .3}); }
    });
    const inBuilding0 = data.inBuilding, maison=data.mur;
    function objet(x,z,y) {
      for (const o of obst) {
        if(!o.objet.visible)continue;
        if (Math.abs(x - o.c.x) > o.r || Math.abs(z - o.c.z) > o.r) continue;
        if(y!=null&&y>o.c.y+3.22)continue;
        v.set(x, y??o.c.y + .3, z).applyMatrix4(o.inv);
        if (v.x > o.box.min.x && v.x < o.box.max.x && v.z > o.box.min.z && v.z < o.box.max.z &&
            (y==null||v.y<o.box.max.y&&v.y>o.box.min.y)) return true;
      }
      return false;
    };
    data.inBuilding=(x,z)=>inBuilding0(x,z)||objet(x,z);
    data.mur=(x,z,y)=>maison(x,z)||objet(x,z,y);
  }
  contacts.decor(street.group,locaux,enceinte.group,plage,base.group,loisirs.group,props.group,durgeon.group);
  for(const t of trees.trees)contacts.arbre(t,trees.species[t.k].futs,data.heightAt);
  const views = createViews(data);
  const controls = createControls(camera, canvas, data, water, boat);
  controls.nage=creerNage({controls,boat,data,water,scene,camera,low,terrain,loisirs,voisins});
  contacts.joueur=controls.state;
  // Sons du lac (tout en code) : créés au premier geste (règle des navigateurs) ; M pour couper ou remettre.
  const audio = createAudio(data, {low});
  addEventListener('pointerdown', () => audio.start());
  addEventListener('keydown', e => {
    if (e.key.toLowerCase() === 'm' && !e.repeat) audio.toggle();
    else audio.start();
  });
  // Départ par défaut : sur le ponton de la base, face à la Motte (demande du propriétaire).
  const first = views.find(v => v.id === params.get('view')) || views.find(v => v.id === 'bord') || views[0];
  const baseExposure = {value: 1};
  const horloge=setupUI({views, controls, weather, water, first, renderer, baseExposure, audio});
  controls.go(first);
  $('view').value = first.id;

  const instruments=navigationUI({views,controls,boat,weather,canvas,camera});
  const autour = createAutour({controls, camera, promeneurs, data});
  // un vélo garé devant la maison bleue et la Rosalie à la plage : on s'approche, on les prend (garage.js, simple.js)
  const garage = createGarage(data); scene.add(garage.group);
  // les oiseaux s'écartent du personnage (ou du bateau), pas de la caméra ; rien en vue aérienne (fauna.js)
  fauna.derangeur = () => { const m = controls.state.mode; return m === 'vol' ? null : boat.current ? boat.state : m === 'autour' ? camera.position : controls.state; };
  const simple=simpleUI({controls,boat,instruments,autour,weather,garage,data});
  // Le personnage jouable à pied (l'aventurier roux), vu de dos dans les vues de promenade ; V pour changer de vue.
  const joueur = createJoueur({scene, camera, controls, data});
  const vueTiers = () => { joueur.tiers = VUES_TIERS.has($('view').value); };
  vueTiers();
  // Appliquer la caméra dès le déplacement, avant la première image du lieu.
  $('view').addEventListener('change', vueTiers);
  const chart=createChart({data,boat,controls,instruments,water,camera,weather,params});
  scene.add(chart.group);
  // « Visiter avec ses amis » (RÉGLAGES) : jusqu'à six joueurs par le relais du lac (amis.js).
  const amis=createAmis({scene,camera,renderer,controls,data,water,boat,autour,joueur,weather,simple,chart,views});
  // Pluie, neige, sol mouillé et manteau neigeux sur tous les matériaux opaques (sauf l'eau, le ciel et les nuages).
  const precip = createPrecip({low});
  scene.add(precip.drops);
  weatherizeScene(scene, [water.mesh, weather.sky]);
  const precipNow = () => { const p = SKIES[weather.state.sky] || {}; return {rain: p.rain || 0, snow: p.snow || 0}; };
  precip.settle(precipNow());
  $('view').addEventListener('change', () => setTimeout(() => precip.settle(precipNow())));
  const reflections = polish(scene, low);
  const optics = createOptics(renderer,camera,{low,direct:params.has('direct'),stable:!params.has('sansLissage')});
  // Mesure des performances (window.lac.perf.report(renderer)) et qualité adaptative (?qualite=0..5 la fige).
  // Qualité : automatique par défaut (objectif de 30 images/s), ou forcée dans le panneau
  // (mémorisée sur cet appareil) ou par ?qualite=0..5.
  let choixQualite = params.get('qualite') ?? (() => { try { return localStorage.getItem('lac:qualite'); } catch (e) { return null; } })() ?? 'auto';
  const perf = createPerf({cible: 30, leger: low, auto: choixQualite === 'auto', dynamique: !params.has('fixe'),
    depart: choixQualite === 'auto' ? (low || faible ? 0 : 2) : +choixQualite});
  const chrono=chronometreGPU(gl);
  const compteur=params.has('fluidite')?compteurLocal(perf,canvas):null;
  perfRef = perf;
  perf.carte = carte; perf.faible = faible; perf.leger = low; perf.rendu = optics.mode;
  perf.couleur = optics.couleur ?? 'écran';
  $('qualite').value = choixQualite;
  $('qualite').onchange = () => {
    choixQualite = $('qualite').value;
    try { localStorage.setItem('lac:qualite', choixQualite); } catch (e) {}
    perf.auto = choixQualite === 'auto';
    if (!perf.auto) perf.niveau = +choixQualite;
    $('qualite').blur();
  };
  // Calque « détail » (1) : vu par la caméra, mais ni dans le reflet du lac ni dans les ombres (leurs caméras ne voient
  // que le calque 0). L'herbe, les petites feuilles des buissons, la flore, la pluie et les embruns.
  camera.layers.enable(1);
  projectionMiroir(scene,camera,water.mesh);
  const refletLudolac=loisirs.installerReflets(scene,camera,weather,trees,joueur);
  cadrerTuiles(scene,terrain.group,camera,water.mesh.camera,weather.sun);
  // Pendant que le miroir du lac rend la scène, le terrain saute son détail de près (terrain.js : inMirror).
  // En qualité basse ou moyenne, le reflet n'est recalculé qu'une image sur deux (l'eau garde le précédent).
  let refletTous = 1;
  { const m = water.mesh, avant = m.onBeforeRender;
    const cadre=fenetreMiroir(m.getRenderTarget(),lacDansLeChamp);
    const dernierPoint = new T.Vector3(), dernierRegard = new T.Quaternion();
    let attente=0, dernierChamp=0;
    m.onBeforeRender = function (r, s, cam, ...args) {
      // Pas de réutilisation après redimensionnement, saut de caméra ou
      // changement brusque de focale. En marche lente on conserve la cadence
      // allégée et la matrice de projection associée au dernier reflet.
      if (!m.forceUpdate && attente>0 && dernierPoint.distanceToSquared(cam.position)<.85**2 &&
          Math.abs(dernierRegard.dot(cam.quaternion))>.9998 && Math.abs(dernierChamp-cam.fov)<1.5 &&
          cadre.reutilisable(cam)) {
        attente--;
        return;
      }
      cadre.cadrer(cam);
      terrain.shared.inMirror.value = 1;
      trees.reflet(true);
      voitures.reflet(true);
      ouvrages.reflet(true);
      try { avant.call(this, r, s, cam, ...args); }
      finally {
        ouvrages.reflet(false);
        voitures.reflet(false);
        trees.reflet(false);
        terrain.shared.inMirror.value = 0;
      }
      dernierPoint.copy(cam.position);
      dernierRegard.copy(cam.quaternion);
      dernierChamp=cam.fov;
      attente=refletTous-1;
    }; }
  const detail = o => o?.traverse(m => m.layers.set(1));
  detail(grass.mesh); detail(flora.group);
  flora.group.getObjectByName('butomes').layers.set(0);
  detail(precip.drops); detail(spray.drops);
  const repousses=[];
  scene.traverse(o => {
    if (o.name !== 'repousses' && o.name !== 'troenes-jardin') return;
    o.layers.set(1);
    // Le cœur de la haie fournit déjà son ombre. Les ombres des
    // feuilles d'un centimètre vibraient d'un texel à l'autre.
    o.castShadow=false;
    o.computeBoundingSphere();
    const volume=o.boundingSphere.clone().applyMatrix4(o.matrixWorld);
    repousses.push({o,volume});
  });
  // Petits objets (moins de 1,2 m) : hors du reflet et des ombres. Ils faisaient la moitié des appels de dessin du reflet
  // (chaque maillage d'un bateau voisin, d'un équipage, d'une table) sans s'y distinguer.
  for (const g of [voisins.group, props.group, base.group]) g.traverse(o => {
    if (!o.isMesh) return;
    o.geometry.boundingSphere || o.geometry.computeBoundingSphere();
    const r = o.geometry.boundingSphere.radius * Math.max(o.scale.x, o.scale.y, o.scale.z);
    if (r < 1.2) o.layers.set(1);
  });
  const ouvrages=ouvragesLointains(loisirs.group,low,plage,garage);
  seriesDuClub(props.group,base.group,street.group,ouvrages);
  const accessoires=petitsObjets([loisirs.group,plage,base.group,props.group,voisins.group,boat.group],low,ouvrages.inclus);
  const voitures=detailVoitures(scene,places.lots,low);
  // Le portillon du jardin et la grille de la base s'ouvrent quand on arrive.
  const portes = street.portes.map(g => createGate(data, g));
  data.portes=portes;
  for (const g of portes) scene.add(g.group);
  const appliquer = r => {
    maxPixels = low || faible ? Math.min(r.pixels, 1000000) : r.pixels;
    resizeScreen();
    const sz = renderer.getDrawingBufferSize(new T.Vector2());
    water.resize(sz.x, sz.y, r.reflet);
    refletLudolac(sz.x,sz.y,low||!renderer.extensions.has('EXT_color_buffer_float')?0:r.reflet);
    optics.resize(sz.x, sz.y);
    optics.setQualite({msaa: r.msaa, post: r.post});
    weather.setOmbres(r.ombres);
    grass.setDensity(r.herbe);
    voisins.poseEvery = r.poses;
    refletTous = r.refletTous ?? (r.pixels < 2e6 ? 2 : 1);
  };
  // Modifier les tampons en bloc au début d'une image. Changer les
  // dimensions du canvas juste après le rendu efface l'image à afficher.
  let redimensionner=false;
  const demanderTaille=()=>{ redimensionner=true; };
  perf.surChangement(demanderTaille);
  perf.surEchelleChange(demanderTaille);
  function ajusterTaille() {
    if (!redimensionner) return;
    redimensionner=false;
    camera.aspect=Math.max(1,innerWidth)/Math.max(1,innerHeight);
    camera.updateProjectionMatrix();
    appliquer(perf.reglage);
  }
  ajusterTaille();
  const clock = new T.Clock();
  let enJeu=false;
  document.addEventListener('visibilitychange',()=>clock.getDelta());
  let time = 0, hudClock = 0, etaitABord = false;
  const vue=()=>optics.render(scene);
  function frame() {
    renderer.info.reset();
    perf.debut();
    ajusterTaille();
    const duree=clock.getDelta();
    if(enJeu&&!chart.paused&&!document.hidden)horloge(duree);
    const dt = Math.min(chart.paused?0:.1, duree);
    time += dt;
    vent(dt);
    perf.t('simple', () => simple.update(dt));
    perf.t('base', () => base.update(dt, camera, weather));
    montrerStade(camera);
    animerSquare(time,camera,weather.state.wind);
    perf.t('loisirs', () => loisirs.update(dt, camera, weather));
    chapelle.update(weather.state.night || 0);
    belvedere(camera.position);
    perf.t('ambiances', () => ambiances.update(dt, camera, weather));
    perf.t('precip', () => precip.update(dt, camera, weather.env, {...precipNow(), windDir: water.state.dir, windSpeed: water.state.U}));
    perf.t('navigation', () => voisins.naviguer(dt));
    perf.t('controls', () => controls.update(dt));
    autour.update(dt, controls.keys);
    marcher(controls.state.x, controls.state.z, controls.state.heading, controls.state.mode === 'pied');
    // En descendant d'un bateau (RENTRER, DÉBARQUER) ou en finissant une balade à vélo ou en Rosalie : on retrouve le
    // personnage vu de dos, jamais la vue dans les yeux (remarque du propriétaire).
    { const ab = !!boat.current || autour.actif; if (etaitABord && !ab && controls.state.mode === 'pied') joueur.tiers = true; etaitABord = ab; }
    perf.t('joueur', () => joueur.update(dt));
    if (intro) intro(dt);
    perf.t('voisins', () => voisins.presenter(dt,camera));
    perf.t('terrain', () => terrain.lod(camera));
    haltes(camera,terrain.shared.soilMap.value);
    durgeon.update(camera);
    perf.t('promeneurs', () => promeneurs.update(dt, camera, weather, controls.state, joueur.heros));
    // (les amis bougent et la position part même carte ouverte, jeu en pause)
    perf.t('amis', () => amis.update(Math.min(.1, duree)));
    perf.t('weather', () => weather.update(dt, time, camera));
    setSaison(weather.state.month,weather.state.day,weather.state.partSaison);
    weather.env.heures=weather.state.hours;
    data.ombrage.update(trees.trees,camera,weather.env,weather.sun.castShadow);
    perf.t('reflets', () => reflections(weather.env));
    perf.t('water', () => water.update(dt, time, weather.env, camera, boat));
    controls.nage.remous();
    // Sillages des autres bateaux (école de voile, moniteur, voiliers, planches) : la vague en V derrière chaque coque qui
    // avance, des ondes qui s'ouvrent et s'éloignent (water.js, wash) ; le bateau du joueur a en plus son sillage simulé.
    for (const v of voisins.list) {
      const st = v.boat.state; if (!st) continue;
      const u = Math.hypot(st.u || 0, st.v || 0); if (u < .35) continue;
      const h = st.heading * Math.PI / 180;
      water.wake(st.x, st.z, Math.atan2(-Math.cos(h), Math.sin(h)), Math.max(.6, (v.spec?.length || 3) * .42), Math.min(.3, u / 9), v.frame || 0);
    }
    perf.t('spray', () => spray.update(dt,boat.current?boat.state:null,weather.env,camera,canvas.height));
    perf.t('features', () => features.update(dt, time, weather.state.night || 0, weather.env.mist, weather.env, camera, renderer));
    perf.t('trees', () => trees.update(weather.env, weather.state, camera));
    perf.t('props', () => props.update(dt, time, weather.env, weather.state, camera, canvas.height));
    perf.t('fauna', () => fauna.update(dt, time, weather.env, weather.state, camera,canvas.height));
    perf.t('flora', () => flora.update(weather.env, weather.state, camera));
    perf.t('night', () => night.update(weather.state.night || 0, weather.state.hours, camera, renderer));
    perf.t('street', () => street.update(weather.env, weather.state, time, dt, camera));
    // reflet de la Lune : la lune est un disque bien moins intense que le Soleil ; l'eau calme n'en montre qu'une tache et
    // quelques éclats (IMG_5277). Avec l'exposition de nuit, un scintillement plus fort saturait en trait blanc continu.
    water.mesh.material.uniforms.dusk.value = weather.state.night || 0;
    water.mesh.material.uniforms.glintScale.value = (1 - .997 * (weather.state.night || 0)) * (weather.state.sunGlint ?? 1);
    // La nuit, l'œil (et le téléphone) s'adapte : exposition relevée.
    renderer.toneMappingExposure = baseExposure.value * (1 + 2 * (weather.state.night || 0));
    perf.t('grass', () => grass.update(camera, time, weather.env, water, weather.state, canvas.height));
    perf.t('audio', () => audio.update(dt, camera, weather.env, weather.state, water.state, controls.state.mode === 'bateau' ? boat.state : null));
    camera.updateMatrixWorld();
    const porteeFeuille=54*Math.max(.75,camera.projectionMatrix.elements[5]*.52);
    for (const {o,volume} of repousses) o.visible=volume.distanceToPoint(camera.position)<porteeFeuille;
    perf.t('chart', () => chart.update(dt,time));
    if ((hudClock += dt) > .075) { hudClock = 0; perf.t('instruments', () => instruments.refresh()); }
    water.mesh.visible = lacDansLeChamp(camera,water.mesh.material.uniforms.textureMatrix.value);
    accessoires(camera,canvas.height);
    ouvrages.choisir(camera,canvas.height,water.mesh.getRenderTarget().height);
    voitures.choisir(camera,canvas.height,water.mesh.getRenderTarget().height);
    const dureeGPU=chrono.debut();
    try { perf.t('optics', () => rendreVues(scene,()=>controls.nage.rendre(dt,weather.env,vue))); }
    finally { chrono.fin(); }
    perf.fin(dt,dureeGPU);
    if(compteur&&enJeu)compteur();
  }
  // Mise en route derrière l'écran de chargement (demande du propriétaire : « je préfère attendre sur l'écran de chargement
  // et que ça ne rame pas après ») : tous les shaders compilés d'avance, puis le jeu tourne caché jusqu'à ce que le
  // personnage soit là et que les images arrivent à la cadence visée (la résolution dynamique a trouvé son cran), 25 s au plus.
  // Ouverture : on part de la vue de la fenêtre de l'étage (celle de l'écran d'accueil) et la caméra descend en 7 s,
  // en douceur, jusque derrière le personnage, au bord du lac, face à la Motte (sauf si une vue est demandée dans l'adresse).
  if (!params.get('view')) {
    const vf = views.find(v => v.id === 'fenetre'), vb = views.find(v => v.id === 'bord');
    if (vf && vb) {
      // Arbres de près jusqu'à deux fois plus loin pendant l'accueil et le zoom (rive et avenue au-delà de 63 m de la fenêtre).
      trees.detail(2);
      controls.go(vf); controls.update(0); camera.updateMatrixWorld();
      const pA = camera.position.clone(), qA = camera.quaternion.clone(), fA = camera.fov;
      controls.go(vb); joueur.tiers = true; controls.update(0); joueur.update(.016); camera.updateMatrixWorld();
      const pB = camera.position.clone(), qB = camera.quaternion.clone(), fB = camera.fov;
      let t = -1.2, parti = false, attente = 0, derive = false;   // (1,2 s d'arrêt sur la vue de la fenêtre pendant que l'écran d'accueil s'efface)
      let fA0 = fA;
      window.lacPartir = () => { parti = true; fA0 = camera.fov; };
      window.lacDerive = () => { derive = true; };   // (après le fondu : l'image d'accueil est cadrée sur la vue de départ)
      intro = dt => {
        // En attendant DÉMARRER, la vue de la fenêtre est le vrai jeu (le fond de l'écran d'accueil) : la caméra s'y
        // approche très lentement, comme un plan de cinéma ; le zoom vers le personnage repart de là, sans saut.
        if (!parti) {
          if (derive) attente += dt;
          const k = Math.min(1, attente / 45);
          camera.position.copy(pA); camera.quaternion.copy(qA); camera.fov = fA * (1 - .06 * k * (2 - k)); camera.updateProjectionMatrix(); return;
        }
        t += dt;
        // (l'arrivée est la caméra de dos telle que le personnage la place à cette image : calculée au départ, quand le
        // personnage n'était pas encore chargé, elle tombait à hauteur de ses yeux, puis la caméra repartait en arrière)
        if (joueur.pret && joueur.tiers) { pB.copy(camera.position); qB.copy(camera.quaternion); }
        const k = Math.min(1, Math.max(0, t / 7)), e = k * k * (3 - 2 * k);
        if (k >= 1) { intro = null; perf.gel = false; trees.detail(1); return; }
        trees.detail(2 - e);   // (retour progressif au détail du jeu pendant la descente)
        camera.position.lerpVectors(pA, pB, e);
        // (la caméra monte un peu au milieu du trajet : une courbe au-dessus du jardin et de l'avenue)
        camera.position.y += Math.sin(Math.PI * e) * 4;
        camera.quaternion.slerpQuaternions(qA, qB, e);
        camera.fov = fA0 + (fB - fA0) * e; camera.updateProjectionMatrix();
        if (controls.touch.forward || controls.keys.size) t = 99;   // un geste du joueur : on y est tout de suite
      };
      intro(0);
    }
  }
  progress(.94, 'Préparation des images');
  try { await renderer.compileAsync(scene, camera); } catch (e) { console.warn('compileAsync', e); }
  perf.rapide = true;
  renderer.setAnimationLoop(frame);
  {
    const debut = performance.now(), budget = 1000 / 30;
    let stable = 0;
    while (performance.now() - debut < 25000) {
      await new Promise(r => setTimeout(r, 200));
      const ecoule = (performance.now() - debut) / 1000;
      progress(.95 + .05 * Math.min(1, ecoule / 12), 'Mise en route');
      const pret = joueur.pret && ecoule > 3;
      stable = pret && (perf.frameMs < budget * 1.12 || perf.plancher) ? stable + 1 : 0;
      if (stable >= 8) break;   // 1,6 s de suite à la bonne cadence
    }
    perf.rapide = false;
    // (le réglage trouvé ne bouge plus jusqu'à la fin du zoom d'ouverture : pas de saut de netteté pendant le passage)
    if (intro) perf.gel = true;
  }
  addEventListener('resize', demanderTaille);
  const avecDemarrer = !params.get('view');
  // Bouton DÉMARRER (le propriétaire) : le jeu est prêt, l'écran d'accueil attend un clic ; ce clic lance aussi les sons
  // (les navigateurs l'exigent) et le zoom de la fenêtre vers le personnage. Avec ?view=…, pas d'attente.
  if (avecDemarrer) {
    // L'image d'accueil cède la place au jeu lui-même, encore sous le titre : au clic, plus d'échange d'image (avant :
    // une photo plus ancienne, plus sombre et plus nette remplacée d'un coup par le jeu, qui paraissait plus pauvre).
    $('loading').classList.add('direct');
    await new Promise(r => setTimeout(r, 1600));
    window.lacDerive?.();
    const bd = $('demarrer');
    $('status').textContent = 'Prêt';
    bd.hidden = false; bd.focus();
    await new Promise(r => { bd.onclick = r; addEventListener('keydown', function k(e) { if (e.code === 'Enter' || e.code === 'Space') { removeEventListener('keydown', k); r(); } }); });
    audio.start?.();
    window.lacPartir?.();
  }
  enJeu=true;clock.getDelta();
  $('loading').classList.add('done');
  $('panel').hidden = false;
  // (l'ancien pavé tactile ◀ ▶ ▼ ▲ n'est plus montré : sur tablette, la grande barre du bas sert aussi à pied)
  window.lac = {autour,base,trees,terrain,perf,joueur,precip,voisins,simple,chart,amis,instruments,scene, camera, renderer, data, weather, water, controls, boat, audio, ready: true};
  if(essai){
    window.lac.essai=essaiLocal({autour,controls,renderer,perf,promeneurs},{
      suspendre(){renderer.setAnimationLoop(null);},
      reprendre(){
        const url=new URL(location.href);
        url.searchParams.delete('essai');
        weather.tempsReel=!url.searchParams.has('h');
        try{history.replaceState(history.state,'',url);}catch{/* Navigation locale restreinte */}
        controls.go(first);
        joueur.tiers=true;
        clock.getDelta();
        renderer.setAnimationLoop(frame);
      }
    });
  }
}

function setupUI({views, controls, weather, water, first, renderer, baseExposure, audio}) {
  const sel = $('view');
  for (const [label,filter] of [
    ['Navigation',v=>['depart','passerelle'].includes(v.id)||v.mode==='bateau'],
    ['Autour du lac',v=>!['depart','passerelle'].includes(v.id)&&v.mode!=='bateau']
  ]){
    const group=document.createElement('optgroup');
    group.label=label;
    for(const v of views.filter(filter))group.append(new Option(v.label,v.id));
    sel.append(group);
  }
  // Exposition propre à chaque photo de référence (un téléphone règle la sienne : contre-jour, ciel couvert).
  const expose = v => { baseExposure.value = v.ambiance?.exposure ?? 1; };
  sel.onchange = () => {
    const v = views.find(v => v.id === sel.value);
    controls.go(v); expose(v); sel.blur();
    // Les vues photographiques doivent se retrouver avec leur éclairage même en venant d'une autre vue.
    if (v.ambiance) { preset(v.ambiance); apply(); }
  };
  expose(first);
  for (const [k, s] of Object.entries(SKIES)) $('sky').add(new Option(s.label, k));
  for (const [name, deg] of COMPASS) $('windFrom').add(new Option(name + ' · ' + degres(deg), deg));
  // par défaut, le vent habituel du lac : sud-ouest, force 2 à risées (Windfinder : ~6 nœuds, rafales ~16, secteur SO)
  $('windFrom').value = 225;
  $('windFrom').value = '225';

  // Ambiance propre à la vue de départ (date et météo de la photo de référence), puis valeurs de l'adresse.
  const defaultSecchi = $('secchi').value;
  function preset(amb) {
    for (const [input, key] of Object.entries({date:'date',hour:'h',sky:'sky',wind:'wind',windFrom:'from'}))
      if (amb[key] != null) $(input).value = amb[key];
    $('secchi').value = amb.secchi ?? defaultSecchi;
  }
  preset(first.ambiance || {});
  // Valeurs initiales depuis l'adresse (utile pour partager une ambiance).
  if (params.get('date')) $('date').value = params.get('date');
  if (params.get('h')) $('hour').value = params.get('h');
  if (params.get('sky') in SKIES) $('sky').value = params.get('sky');
  if (params.get('wind')) $('wind').value = params.get('wind');
  if (params.get('from')) $('windFrom').value = params.get('from');
  if (params.get('secchi')) $('secchi').value = params.get('secchi');

  const fmt = lireHeure;
  // Un lien d'éclairage (?h=...) doit rester reproductible.
  weather.tempsReel=!params.has('h');
  let heureLue='',derniereMinute=-1;
  const ventLac=brise(water,weather);
  vent=ventLac.avancer;
  function apply() {
    const [y, m, d] = $('date').value.split('-').map(Number);
    const {sunrise, sunset} = daylight(y, m - 1, d);
    const hour = $('hour');
    // Toute la journée et la nuit (clair de lune, lumières de la ville).
    hour.min = 0;
    hour.max = 23.999;
    const h=hour.value===heureLue?weather.state.hours:+hour.value;
    heureLue=hour.value;
    $('hourText').textContent = fmt(h);
    weather.set({year: y, month: m - 1, day: d, hours: h, sky: $('sky').value});
    const s = weather.state.solar;
    $('sunText').textContent = `Soleil : ${s.elevation.toFixed(1)}° au-dessus de l'horizon, azimut ${s.azimuth.toFixed(0)}°. Lever ${fmt(sunrise)}, coucher ${fmt(sunset)}.`;
    const bft = +$('wind').value;
    const U = BEAUFORT[bft];
    ventLac.regler(U,+$('windFrom').value,$('windType').value);
    $('windText').textContent = `${BRISES[bft][0]} · force ${bft} · ${noeuds(U)} nd · vagues ≈ ${Math.round(water.state.sea.Hs * 100)} cm`;
    const z = +$('secchi').value;
    water.setSecchi(z);
    $('secchiText').textContent = `${z.toFixed(2).replace('.', ',')} m`;
  }
  for (const id of ['date', 'hour', 'sky', 'wind', 'windFrom', 'secchi', 'windType']) $(id).addEventListener('input', apply);
  apply();
  $('fold').onclick = () => {
    const folded=$('panel').classList.toggle('folded');
    $('fold').setAttribute('aria-expanded',String(!folded));
    $('fold').blur();
  };
  const legendes=barre(apply, audio);
  return secondes=>{
    if(!weather.tempsReel)return;
    const s=weather.state,jour=s.day;
    avancerHeure(s,secondes);
    if(jour!==s.day){
      $('date').value=[s.year,String(s.month+1).padStart(2,'0'),String(s.day).padStart(2,'0')].join('-');
    }
    const minute=Math.floor(s.hours*60);
    if(minute===derniereMinute)return;
    derniereMinute=minute;
    $('hourText').textContent=lireHeure(s.hours);
    $('hour').value=s.hours;
    heureLue=$('hour').value;
    legendes();
  };

}

// Barre de boutons ronds (comme dans Les Voyageurs du temps) : chaque appui passe à la saison,
// au temps ou au moment suivant, et règle le panneau, qui reste la seule source des valeurs.
const SAISONS = [
  {nom: 'Printemps', mois: [3, 4, 5], date: '-04-25'},
  {nom: 'Été', mois: [6, 7, 8], date: '-06-20'},
  {nom: 'Automne', mois: [9, 10, 11], date: '-10-18'},
  {nom: 'Hiver', mois: [12, 1, 2], date: '-01-20'},
];
const MOMENTS = [
  {nom: 'Matin', h: 8}, {nom: 'Midi', h: 13}, {nom: 'Soir', h: 19.5}, {nom: 'Nuit', h: 23},
];
function barre(apply, audio) {
  $('haut').hidden = false;
  let minuteur;
  const dire = t => {
    const el = $('toast');
    el.textContent = t;
    el.classList.add('vu');
    clearTimeout(minuteur);
    minuteur = setTimeout(() => el.classList.remove('vu'), 1600);
  };
  // Sous chaque gros bouton, ce qu'il fait maintenant (saison, temps, moment), lisible sans ouvrir le panneau.
  const legendes = () => {
    const m = +$('date').value.split('-')[1], h = +$('hour').value;
    $('bSaison').dataset.nom = (SAISONS.find(s => s.mois.includes(m)) || SAISONS[0]).nom;
    $('bMeteo').dataset.nom = SKIES[$('sky').value]?.label || 'Météo';
    $('bHeure').dataset.nom = [...MOMENTS].reverse().find(x => h >= x.h - .3)?.nom || (h < 6 ? 'Nuit' : 'Matin');
  };
  for (const id of ['date', 'hour', 'sky', 'view']) $(id).addEventListener(id === 'view' ? 'change' : 'input', () => setTimeout(legendes));
  legendes();
  const regler = (id, v) => { $(id).value = v; apply(); legendes(); };
  $('bSaison').onclick = () => {
    const [y, m] = $('date').value.split('-').map(Number);
    const i = SAISONS.findIndex(s => s.mois.includes(m));
    const s = SAISONS[(i + 1) % SAISONS.length];
    regler('date', y + s.date);
    dire(s.nom);
  };
  $('bMeteo').onclick = () => {
    // Six temps bien distincts pour le gros bouton (le panneau détaillé garde tous les ciels).
    const cles = ['beau', 'cumulus', 'nuageux', 'pluie', 'neige', 'brume'];
    const k = cles[(cles.indexOf($('sky').value) + 1) % cles.length];
    regler('sky', k);
    dire(SKIES[k].label);
  };
  $('bHeure').onclick = () => {
    const h = +$('hour').value;
    // Le moment suivant celui où l'on est (après 23 h, on revient au matin).
    const m = MOMENTS.find(m => m.h > h + .25) || MOMENTS[0];
    regler('hour', m.h);
    dire(m.nom);
  };
  const son = on => {
    $('bSon').classList.toggle('coupe', !on);
    if ($('sound')) $('sound').checked = on;
  };
  if (audio) {
    $('bSon').onclick = e => { e.stopPropagation(); audio.start?.(); son(audio.toggle()); dire(audio.enabled ? 'Sons du lac' : 'Silence'); };
    const avant = audio.onchange;
    audio.onchange = on => { avant?.(on); son(on); };
  } else $('bSon').hidden = true;
  return legendes;
}

start().catch(err => {
  console.error(err);
  $('status').textContent = `Erreur : ${err.message}`;
});

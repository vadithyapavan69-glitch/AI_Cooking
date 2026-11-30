import * as THREE from 'three';
import { VisualActionId } from '../../services/cookingVisualResolver.js';
import {
  getWoodTexture,
  getCountertopTexture,
  getStainlessSteelTexture,
  getCastIronTexture,
  getSteamTexture,
  getCurryTexture,
  getRotiTexture,
  getDosaTexture,
  getTileTexture,
  getPaneerTexture,
  getChickenTexture,
  getIdliTexture,
  getBiryaniRiceTexture,
  getMakhaniGravyTexture,
  getCopperTexture
} from './proceduralTextures.js';

export interface SceneAnimationController {
  rootGroup: THREE.Group;
  update: (elapsed: number, delta: number, isPlaying: boolean) => void;
  dispose: () => void;
}

export interface CookingSceneContext {
  recipe?: any;
  step?: any;
  subStep?: any;
  ingredients?: string[];
}

/**
 * Creates the luxurious kitchen environment:
 * - Thick beveled Italian Calacatta marble countertop slab
 * - Subtle subway tile kitchen backsplash in the background
 * - Warm natural wood floating shelf with glass spice jars, olive oil bottle, and fresh herb pot
 * - Heavy cast-iron gas burner trivet with glowing blue flame jets underneath cookware
 */
function createKitchenBase(includeBurner = true, burnerActive = true): {
  group: THREE.Group;
  updateFlame?: (elapsed: number) => void;
} {
  const baseGroup = new THREE.Group();

  // 1. Countertop slab with bevel
  const countertopGeo = new THREE.BoxGeometry(7.2, 0.45, 5.0);
  const countertopMat = new THREE.MeshStandardMaterial({
    map: getCountertopTexture(),
    roughness: 0.28,
    metalness: 0.05,
    color: 0xfaf8f5
  });
  const countertop = new THREE.Mesh(countertopGeo, countertopMat);
  countertop.position.y = -0.225;
  countertop.receiveShadow = true;
  baseGroup.add(countertop);

  // Countertop front bullnose edge trim
  const edgeTrimGeo = new THREE.CylinderGeometry(0.04, 0.04, 7.2, 16);
  const edgeTrim = new THREE.Mesh(edgeTrimGeo, countertopMat);
  edgeTrim.rotation.z = Math.PI / 2;
  edgeTrim.position.set(0, 0, 2.5);
  baseGroup.add(edgeTrim);

  // 2. Kitchen subway tile backsplash in background
  const backsplashGeo = new THREE.PlaneGeometry(8.0, 3.8);
  const backsplashMat = new THREE.MeshStandardMaterial({
    map: getTileTexture(),
    roughness: 0.22,
    metalness: 0.08
  });
  const backsplash = new THREE.Mesh(backsplashGeo, backsplashMat);
  backsplash.position.set(0, 1.7, -2.4);
  backsplash.receiveShadow = true;
  baseGroup.add(backsplash);

  // 2b. Warm natural teak floating wall shelf on backsplash
  const shelfGeo = new THREE.BoxGeometry(4.4, 0.08, 0.45);
  const shelfMat = new THREE.MeshStandardMaterial({
    map: getWoodTexture(),
    roughness: 0.7,
    metalness: 0.05
  });
  const shelf = new THREE.Mesh(shelfGeo, shelfMat);
  shelf.position.set(0, 1.45, -2.15);
  shelf.castShadow = true;
  shelf.receiveShadow = true;
  baseGroup.add(shelf);

  // Brass brackets supporting the shelf
  const bracketMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.88, roughness: 0.25 });
  [-1.6, 1.6].forEach((xPos) => {
    const bracketGeo = new THREE.BoxGeometry(0.06, 0.35, 0.42);
    const bracket = new THREE.Mesh(bracketGeo, bracketMat);
    bracket.position.set(xPos, 1.28, -2.16);
    baseGroup.add(bracket);
  });

  // Studio prop 1: Trio of glass spice jars on shelf
  const jarGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.5,
    roughness: 0.08,
    transmission: 0.9,
    ior: 1.5
  });
  const jarBrassCapMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.9, roughness: 0.2 });
  const spiceColors = [0xeab308, 0xdc2626, 0x854d0e]; // Turmeric golden yellow, Chili red, Cumin warm brown
  const jarXPositions = [-1.4, -1.0, -0.6];

  jarXPositions.forEach((xPos, idx) => {
    const jarGroup = new THREE.Group();
    jarGroup.position.set(xPos, 1.52, -2.15);

    // Glass cylinder body
    const jarGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.26, 16);
    const jarMesh = new THREE.Mesh(jarGeo, jarGlassMat);
    jarGroup.add(jarMesh);

    // Ground spice contents inside
    const spiceGeo = new THREE.CylinderGeometry(0.105, 0.105, 0.2, 16);
    const spiceMat = new THREE.MeshStandardMaterial({ color: spiceColors[idx], roughness: 0.85 });
    const spiceMesh = new THREE.Mesh(spiceGeo, spiceMat);
    spiceMesh.position.y = -0.02;
    jarGroup.add(spiceMesh);

    // Brass lid
    const lidGeo = new THREE.CylinderGeometry(0.125, 0.125, 0.04, 16);
    const lidMesh = new THREE.Mesh(lidGeo, jarBrassCapMat);
    lidMesh.position.y = 0.14;
    jarGroup.add(lidMesh);

    baseGroup.add(jarGroup);
  });

  // Studio prop 2: Olive/Mustard oil cruet bottle
  const cruetGroup = new THREE.Group();
  cruetGroup.position.set(0.35, 1.52, -2.15);
  const cruetGeo = new THREE.CylinderGeometry(0.08, 0.14, 0.38, 16);
  const cruetMesh = new THREE.Mesh(cruetGeo, jarGlassMat);
  cruetGroup.add(cruetMesh);

  // Amber oil inside
  const oilGeo = new THREE.CylinderGeometry(0.065, 0.12, 0.28, 16);
  const oilMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.15, transparent: true, opacity: 0.85 });
  const oilMesh = new THREE.Mesh(oilGeo, oilMat);
  oilMesh.position.y = -0.04;
  cruetGroup.add(oilMesh);

  // Stainless pour spout
  const spoutMat = new THREE.MeshStandardMaterial({ color: 0xe5e7eb, metalness: 0.95, roughness: 0.15 });
  const spoutGeo = new THREE.CylinderGeometry(0.02, 0.04, 0.12, 12);
  const spout = new THREE.Mesh(spoutGeo, spoutMat);
  spout.position.y = 0.22;
  spout.rotation.z = -0.25;
  cruetGroup.add(spout);
  baseGroup.add(cruetGroup);

  // Studio prop 3: Mini potted fresh coriander herb
  const herbPotGroup = new THREE.Group();
  herbPotGroup.position.set(1.25, 1.52, -2.15);
  const potGeo = new THREE.CylinderGeometry(0.16, 0.11, 0.22, 16);
  const potMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.88 });
  const potMesh = new THREE.Mesh(potGeo, potMat);
  herbPotGroup.add(potMesh);

  // Soil
  const soilGeo = new THREE.CylinderGeometry(0.145, 0.145, 0.04, 16);
  const soilMat = new THREE.MeshStandardMaterial({ color: 0x27190d, roughness: 0.95 });
  const soilMesh = new THREE.Mesh(soilGeo, soilMat);
  soilMesh.position.y = 0.09;
  herbPotGroup.add(soilMesh);

  // Green leaves
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.5 });
  for (let l = 0; l < 9; l++) {
    const leafGeo = new THREE.SphereGeometry(0.07, 6, 6);
    const leafMesh = new THREE.Mesh(leafGeo, leafMat);
    const angle = (l / 9) * Math.PI * 2;
    leafMesh.position.set(Math.cos(angle) * 0.09, 0.16 + (l % 3) * 0.04, Math.sin(angle) * 0.09);
    leafMesh.scale.set(0.9, 0.4, 1.1);
    herbPotGroup.add(leafMesh);
  }
  baseGroup.add(herbPotGroup);

  // Studio prop 4: Heavy stone granite mortar & pestle on counter rear corner
  const mortarGroup = new THREE.Group();
  mortarGroup.position.set(-2.5, 0.14, -1.4);
  const mortarGeo = new THREE.CylinderGeometry(0.38, 0.28, 0.28, 24);
  const mortarMat = new THREE.MeshStandardMaterial({
    map: getCastIronTexture(),
    color: 0x374151,
    roughness: 0.82,
    metalness: 0.3
  });
  const mortar = new THREE.Mesh(mortarGeo, mortarMat);
  mortar.castShadow = true;
  mortar.receiveShadow = true;
  mortarGroup.add(mortar);

  // Hollow cavity
  const cavityGeo = new THREE.CylinderGeometry(0.28, 0.02, 0.16, 20);
  const cavity = new THREE.Mesh(cavityGeo, mortarMat);
  cavity.position.y = 0.07;
  mortarGroup.add(cavity);

  // Pestle resting diagonally in the mortar
  const pestleGeo = new THREE.CylinderGeometry(0.065, 0.08, 0.52, 16);
  const pestle = new THREE.Mesh(pestleGeo, mortarMat);
  pestle.position.set(0.06, 0.19, 0.04);
  pestle.rotation.z = -0.55;
  pestle.rotation.x = 0.2;
  mortarGroup.add(pestle);
  baseGroup.add(mortarGroup);

  let updateFlame: ((elapsed: number) => void) | undefined = undefined;

  // 3. Stove burner trivet & flickering blue gas flame (for stove cookware)
  if (includeBurner) {
    const burnerGroup = new THREE.Group();
    burnerGroup.position.set(0, 0, 0);

    // Cast iron drip tray
    const dripTrayGeo = new THREE.CylinderGeometry(1.4, 1.25, 0.04, 32);
    const castIronMat = new THREE.MeshStandardMaterial({
      map: getCastIronTexture(),
      color: 0x1e2124,
      roughness: 0.82,
      metalness: 0.55
    });
    const dripTray = new THREE.Mesh(dripTrayGeo, castIronMat);
    dripTray.position.y = 0.02;
    dripTray.receiveShadow = true;
    burnerGroup.add(dripTray);

    // Machined central brass burner cap
    const burnerCapGeo = new THREE.CylinderGeometry(0.5, 0.45, 0.06, 24);
    const brassCapMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.85,
      roughness: 0.28
    });
    const burnerCap = new THREE.Mesh(burnerCapGeo, brassCapMat);
    burnerCap.position.y = 0.05;
    burnerGroup.add(burnerCap);

    // 4 Cast-iron finger trivets
    for (let i = 0; i < 4; i++) {
      const fingerGeo = new THREE.BoxGeometry(0.09, 0.1, 0.65);
      const finger = new THREE.Mesh(fingerGeo, castIronMat);
      finger.position.y = 0.07;
      finger.rotation.y = (i * Math.PI) / 2;
      finger.translateZ(0.72);
      burnerGroup.add(finger);
    }

    // Glowing blue gas flames (active during cooking steps)
    if (burnerActive) {
      const flameGroup = new THREE.Group();
      flameGroup.position.y = 0.06;
      const flameCount = 18;
      const flameMeshes: THREE.Mesh[] = [];
      const flameGeo = new THREE.ConeGeometry(0.04, 0.12, 6);
      const flameMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending
      });

      for (let i = 0; i < flameCount; i++) {
        const fMesh = new THREE.Mesh(flameGeo, flameMat);
        const angle = (i / flameCount) * Math.PI * 2;
        fMesh.position.set(Math.cos(angle) * 0.48, 0, Math.sin(angle) * 0.48);
        fMesh.rotation.x = Math.PI; // point upwards
        flameGroup.add(fMesh);
        flameMeshes.push(fMesh);
      }
      burnerGroup.add(flameGroup);

      updateFlame = (elapsed: number) => {
        flameMeshes.forEach((flame, idx) => {
          const flicker = 0.85 + Math.sin(elapsed * 24 + idx) * 0.18;
          flame.scale.set(1.0, flicker, 1.0);
        });
      };
    }

    baseGroup.add(burnerGroup);
  }

  return { group: baseGroup, updateFlame };
}

/**
 * Creates realistic, soft, multi-particle culinary steam system.
 */
function createSteamSystem(count = 18, origin = new THREE.Vector3(0, 0.6, 0)): {
  group: THREE.Group;
  update: (elapsed: number) => void;
} {
  const group = new THREE.Group();
  const particles: { mesh: THREE.Mesh; speed: number; phase: number; radius: number; baseScale: number }[] = [];
  const steamGeo = new THREE.PlaneGeometry(0.42, 0.42);
  const steamMat = new THREE.MeshBasicMaterial({
    map: getSteamTexture(),
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    blending: THREE.NormalBlending
  });

  for (let i = 0; i < count; i++) {
    const mesh = new THREE.Mesh(steamGeo, steamMat);
    mesh.position.copy(origin);
    group.add(mesh);
    particles.push({
      mesh,
      speed: 0.32 + Math.random() * 0.28,
      phase: Math.random() * Math.PI * 2,
      radius: 0.08 + Math.random() * 0.22,
      baseScale: 0.7 + Math.random() * 0.4
    });
  }

  const update = (elapsed: number) => {
    particles.forEach((p, idx) => {
      const cycle = ((elapsed * p.speed + idx / count) % 1);
      // Gentle buoyant rise with thermal spread
      p.mesh.position.y = origin.y + cycle * 1.55;
      p.mesh.position.x = origin.x + Math.sin(elapsed * 2.2 + p.phase) * p.radius * (1 + cycle * 1.5);
      p.mesh.position.z = origin.z + Math.cos(elapsed * 1.9 + p.phase) * p.radius * (1 + cycle * 1.5);
      const scale = p.baseScale * (0.8 + cycle * 1.8);
      p.mesh.scale.setScalar(scale);
      (p.mesh.material as THREE.MeshBasicMaterial).opacity = Math.sin(cycle * Math.PI) * 0.45;
      p.mesh.rotation.z = elapsed * 0.25 + p.phase;
    });
  };

  return { group, update };
}

/**
 * Main Builder: Instantiates high-fidelity procedural 3D scenes with realistic materials & step animations.
 */
export function buildCookingScene(
  actionId: VisualActionId,
  _context?: CookingSceneContext
): SceneAnimationController {
  const rootGroup = new THREE.Group();

  // Determine whether scene sits on stove burner
  const isStoveAction = [
    'pour_oil',
    'add_spices',
    'stir_masala',
    'fry_saute',
    'boil_simmer',
    'cook_roti',
    'spread_dosa',
    'roast_dosa',
    'steam_idli',
    'add_chicken',
    'add_paneer',
    'cook_meat',
    'simmer_curry',
    'layer_biryani',
    'cover_pot',
    'cook_general'
  ].includes(actionId);

  const kitchenBase = createKitchenBase(isStoveAction, isStoveAction);
  rootGroup.add(kitchenBase.group);

  // Common high-fidelity PBR materials
  const brushedSteelMat = new THREE.MeshStandardMaterial({
    map: getStainlessSteelTexture(),
    color: 0xe5e7eb,
    metalness: 0.94,
    roughness: 0.22
  });
  const polishedChromeMat = new THREE.MeshStandardMaterial({
    color: 0xf3f4f6,
    metalness: 0.98,
    roughness: 0.08
  });
  const darkCastIronMat = new THREE.MeshStandardMaterial({
    map: getCastIronTexture(),
    color: 0x1f2326,
    metalness: 0.62,
    roughness: 0.78
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.88,
    roughness: 0.25
  });
  const copperMat = new THREE.MeshStandardMaterial({
    map: getCopperTexture(),
    color: 0xc87d55,
    metalness: 0.9,
    roughness: 0.32
  });
  const chickenMat = new THREE.MeshStandardMaterial({
    map: getChickenTexture(),
    roughness: 0.55,
    metalness: 0.08
  });
  const paneerMat = new THREE.MeshStandardMaterial({
    map: getPaneerTexture(),
    roughness: 0.68,
    metalness: 0.02
  });
  const idliMat = new THREE.MeshStandardMaterial({
    map: getIdliTexture(),
    roughness: 0.75,
    metalness: 0.02
  });
  const biryaniRiceMat = new THREE.MeshStandardMaterial({
    map: getBiryaniRiceTexture(),
    roughness: 0.55,
    metalness: 0.05
  });
  const makhaniMat = new THREE.MeshStandardMaterial({
    map: getMakhaniGravyTexture(),
    roughness: 0.35,
    metalness: 0.1
  });
  const ceramicMat = new THREE.MeshStandardMaterial({
    color: 0xfcfbf9,
    metalness: 0.05,
    roughness: 0.14
  });
  const woodMat = new THREE.MeshStandardMaterial({
    map: getWoodTexture(),
    roughness: 0.68,
    metalness: 0.05
  });
  const clearGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.4,
    roughness: 0.06,
    metalness: 0.05,
    transmission: 0.9,
    ior: 1.5
  });

  const disposables: (THREE.BufferGeometry | THREE.Material)[] = [
    brushedSteelMat,
    polishedChromeMat,
    darkCastIronMat,
    brassMat,
    copperMat,
    chickenMat,
    paneerMat,
    idliMat,
    biryaniRiceMat,
    makhaniMat,
    ceramicMat,
    woodMat,
    clearGlassMat
  ];

  let updateFn: (elapsed: number, delta: number, isPlaying: boolean) => void = () => {};

  // =============================================================
  // 1. CHOP VEGETABLES SCENE
  // Thick butcher block, realistic chef knife on rocking fulcrum,
  // fresh carrot with leafy top and crisp slices advancing
  // =============================================================
  if (actionId === 'chop_vegetables') {
    // End-grain thick acacia butcher block
    const boardGeo = new THREE.BoxGeometry(3.0, 0.2, 2.0);
    disposables.push(boardGeo);
    const board = new THREE.Mesh(boardGeo, woodMat);
    board.position.set(0, 0.1, 0);
    board.castShadow = true;
    board.receiveShadow = true;
    rootGroup.add(board);

    // Juice groove routed around perimeter
    const grooveGeo = new THREE.TorusGeometry(1.2, 0.02, 8, 32);
    disposables.push(grooveGeo);
    const grooveMat = new THREE.MeshStandardMaterial({ color: 0x6e3810, roughness: 0.9 });
    disposables.push(grooveMat);
    const groove = new THREE.Mesh(grooveGeo, grooveMat);
    groove.rotation.x = Math.PI / 2;
    groove.scale.set(1.15, 0.72, 1);
    groove.position.set(0, 0.201, 0);
    rootGroup.add(groove);

    // Realistic tapered whole carrot
    const carrotGroup = new THREE.Group();
    carrotGroup.position.set(-0.35, 0.26, 0.05);

    const carrotMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      roughness: 0.52,
      metalness: 0.05
    });
    disposables.push(carrotMat);

    // Main carrot cone
    const carrotGeo = new THREE.ConeGeometry(0.18, 1.4, 20);
    disposables.push(carrotGeo);
    const carrotMesh = new THREE.Mesh(carrotGeo, carrotMat);
    carrotMesh.rotation.z = Math.PI / 2;
    carrotMesh.position.x = -0.55;
    carrotMesh.castShadow = true;
    carrotGroup.add(carrotMesh);

    // Leafy green carrot top
    const stemGeo = new THREE.ConeGeometry(0.09, 0.45, 8);
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.65 });
    disposables.push(stemGeo, stemMat);
    const stem = new THREE.Mesh(stemGeo, stemMat);
    stem.rotation.z = -Math.PI / 2;
    stem.position.set(-1.4, 0, 0);
    carrotGroup.add(stem);

    rootGroup.add(carrotGroup);

    // Sliced carrot rounds that push outward onto board
    const sliceGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.07, 20);
    disposables.push(sliceGeo);
    const slices: THREE.Mesh[] = [];
    for (let i = 0; i < 5; i++) {
      const slice = new THREE.Mesh(sliceGeo, carrotMat);
      slice.rotation.x = Math.PI / 2;
      slice.position.set(0.35 + i * 0.16, 0.23, -0.05 + (i % 2) * 0.08);
      slice.castShadow = true;
      rootGroup.add(slice);
      slices.push(slice);
    }

    // High-carbon steel Chef's Knife (Blade + Bolster + Riveted Wooden Handle)
    const knifePivot = new THREE.Group();
    knifePivot.position.set(0.2, 0.2, 0); // Tip anchored at board for culinary rocking cut

    // Beveled knife blade
    const bladeGeo = new THREE.BoxGeometry(1.3, 0.3, 0.02);
    disposables.push(bladeGeo);
    const knifeSteelMat = new THREE.MeshStandardMaterial({
      color: 0xf3f4f6,
      metalness: 0.98,
      roughness: 0.12
    });
    disposables.push(knifeSteelMat);
    const blade = new THREE.Mesh(bladeGeo, knifeSteelMat);
    blade.position.set(0.65, 0.16, 0);
    blade.castShadow = true;
    knifePivot.add(blade);

    // Polished stainless bolster
    const bolsterGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.32, 12);
    disposables.push(bolsterGeo);
    const bolster = new THREE.Mesh(bolsterGeo, polishedChromeMat);
    bolster.position.set(1.3, 0.16, 0);
    knifePivot.add(bolster);

    // Contoured wooden knife handle with brass rivets
    const handleGeo = new THREE.BoxGeometry(0.65, 0.14, 0.045);
    disposables.push(handleGeo);
    const handle = new THREE.Mesh(handleGeo, woodMat);
    handle.position.set(1.65, 0.16, 0);
    handle.castShadow = true;
    knifePivot.add(handle);

    // 3 brass rivets
    for (let r = 0; r < 3; r++) {
      const rivetGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.05, 8);
      disposables.push(rivetGeo);
      const rivet = new THREE.Mesh(rivetGeo, brassMat);
      rivet.rotation.x = Math.PI / 2;
      rivet.position.set(1.48 + r * 0.16, 0.16, 0);
      knifePivot.add(rivet);
    }

    rootGroup.add(knifePivot);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      // Rhythmic chopping cycle (period ~ 0.75 seconds)
      const chopCycle = Math.sin(elapsed * 8.0);
      const chopAngle = Math.max(0, chopCycle) * 0.36;
      knifePivot.rotation.z = -chopAngle;

      // Carrot body advances subtly with rhythm
      carrotGroup.position.x = -0.35 + Math.sin(elapsed * 2.0) * 0.02;

      // Slices shift and stack naturally
      slices.forEach((s, idx) => {
        s.position.x = 0.35 + idx * 0.16 + Math.sin(elapsed * 2.5 + idx) * 0.025;
      });
    };
  }

  // =============================================================
  // 2. WASH VEGETABLES SCENE
  // Perforated stainless steel colander, crystal running water stream,
  // splash droplets, fresh crisp vegetables
  // =============================================================
  else if (actionId === 'wash_vegetables') {
    // Stainless steel colander bowl
    const bowlGeo = new THREE.CylinderGeometry(1.2, 0.75, 0.85, 32, 1, true);
    disposables.push(bowlGeo);
    const bowl = new THREE.Mesh(bowlGeo, brushedSteelMat);
    bowl.position.set(0, 0.5, 0);
    bowl.castShadow = true;
    rootGroup.add(bowl);

    // Base foot ring
    const footGeo = new THREE.TorusGeometry(0.74, 0.04, 16, 32);
    disposables.push(footGeo);
    const foot = new THREE.Mesh(footGeo, brushedSteelMat);
    foot.rotation.x = Math.PI / 2;
    foot.position.set(0, 0.08, 0);
    rootGroup.add(foot);

    // Two ergonomic loop handles
    [-1.25, 1.25].forEach((hx) => {
      const handleGeo = new THREE.TorusGeometry(0.2, 0.035, 16, 16, Math.PI);
      disposables.push(handleGeo);
      const hMesh = new THREE.Mesh(handleGeo, brushedSteelMat);
      hMesh.position.set(hx, 0.82, 0);
      hMesh.rotation.y = hx > 0 ? -Math.PI / 2 : Math.PI / 2;
      rootGroup.add(hMesh);
    });

    // Fresh vegetables inside colander (sweet peas, carrot rounds, green beans)
    const veggieGroup = new THREE.Group();
    const peaMat = new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.4 });
    const beanMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.5 });
    const carrotChunkMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.55 });
    disposables.push(peaMat, beanMat, carrotChunkMat);

    for (let i = 0; i < 14; i++) {
      const pea = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 12), peaMat);
      pea.position.set(
        (Math.random() - 0.5) * 1.0,
        0.35 + Math.random() * 0.35,
        (Math.random() - 0.5) * 1.0
      );
      veggieGroup.add(pea);
    }
    for (let i = 0; i < 5; i++) {
      const carrotChunk = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.22, 16), carrotChunkMat);
      carrotChunk.rotation.x = Math.random() * Math.PI;
      carrotChunk.rotation.z = Math.random() * Math.PI;
      carrotChunk.position.set(
        (Math.random() - 0.5) * 0.9,
        0.42 + Math.random() * 0.3,
        (Math.random() - 0.5) * 0.9
      );
      veggieGroup.add(carrotChunk);
    }
    rootGroup.add(veggieGroup);

    // Crystal running water stream
    const waterMat = new THREE.MeshPhysicalMaterial({
      color: 0x67e8f9,
      transparent: true,
      opacity: 0.75,
      roughness: 0.05,
      metalness: 0.05,
      transmission: 0.85
    });
    disposables.push(waterMat);
    const streamGeo = new THREE.CylinderGeometry(0.09, 0.2, 2.0, 16);
    disposables.push(streamGeo);
    const waterStream = new THREE.Mesh(streamGeo, waterMat);
    waterStream.position.set(0, 1.55, 0);
    rootGroup.add(waterStream);

    // Splash droplets
    const droplets: THREE.Mesh[] = [];
    const dropGeo = new THREE.SphereGeometry(0.04, 8, 8);
    disposables.push(dropGeo);
    for (let i = 0; i < 16; i++) {
      const drop = new THREE.Mesh(dropGeo, waterMat);
      rootGroup.add(drop);
      droplets.push(drop);
    }

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      bowl.rotation.z = Math.sin(elapsed * 3) * 0.04;
      bowl.rotation.x = Math.cos(elapsed * 2.5) * 0.03;
      veggieGroup.rotation.y = elapsed * 0.25;

      waterStream.scale.x = 0.95 + Math.sin(elapsed * 14) * 0.12;
      waterStream.scale.z = 0.95 + Math.cos(elapsed * 14) * 0.12;

      droplets.forEach((d, idx) => {
        const cycle = ((elapsed * 2.2 + idx * 0.15) % 1);
        d.position.y = 0.55 + Math.sin(cycle * Math.PI) * 0.5;
        const angle = (idx / 16) * Math.PI * 2 + elapsed * 0.6;
        d.position.x = Math.cos(angle) * (0.2 + cycle * 0.6);
        d.position.z = Math.sin(angle) * (0.2 + cycle * 0.6);
      });
    };
  }

  // =============================================================
  // 3. POUR OIL / GHEE SCENE
  // Heavy sauté pan, tilted glass oil cruet, golden shimmering flow,
  // expanding oil pool with realistic surface gloss
  // =============================================================
  else if (actionId === 'pour_oil') {
    // Sauté Pan with rolled rim
    const panGeo = new THREE.CylinderGeometry(1.3, 1.1, 0.42, 32);
    disposables.push(panGeo);
    const pan = new THREE.Mesh(panGeo, darkCastIronMat);
    pan.position.set(0, 0.24, 0);
    pan.castShadow = true;
    rootGroup.add(pan);

    // Pan long riveted handle
    const panHandleGeo = new THREE.CylinderGeometry(0.045, 0.055, 1.35, 16);
    disposables.push(panHandleGeo);
    const panHandle = new THREE.Mesh(panHandleGeo, brushedSteelMat);
    panHandle.rotation.z = Math.PI / 2;
    panHandle.position.set(1.75, 0.38, 0);
    panHandle.castShadow = true;
    rootGroup.add(panHandle);

    // Expanding golden oil pool with shimmering gloss
    const oilPoolGeo = new THREE.CircleGeometry(0.8, 32);
    const oilPoolMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.08,
      metalness: 0.15,
      transparent: true,
      opacity: 0.88
    });
    disposables.push(oilPoolGeo, oilPoolMat);
    const oilPool = new THREE.Mesh(oilPoolGeo, oilPoolMat);
    oilPool.rotation.x = -Math.PI / 2;
    oilPool.position.set(0, 0.4, 0);
    rootGroup.add(oilPool);

    // Glass Cruet Bottle
    const bottleGroup = new THREE.Group();
    bottleGroup.position.set(0.65, 1.5, 0);
    bottleGroup.rotation.z = -0.78; // Pouring angle

    // Glass body
    const bottleBodyGeo = new THREE.CylinderGeometry(0.28, 0.38, 1.1, 16);
    disposables.push(bottleBodyGeo);
    const bottleBody = new THREE.Mesh(bottleBodyGeo, clearGlassMat);
    bottleGroup.add(bottleBody);

    // Oil reservoir inside bottle
    const innerOilGeo = new THREE.CylinderGeometry(0.25, 0.34, 0.9, 16);
    disposables.push(innerOilGeo);
    const innerOil = new THREE.Mesh(innerOilGeo, oilPoolMat);
    bottleGroup.add(innerOil);

    // Stainless pour spout
    const spoutGeo = new THREE.CylinderGeometry(0.035, 0.1, 0.45, 16);
    disposables.push(spoutGeo);
    const spout = new THREE.Mesh(spoutGeo, polishedChromeMat);
    spout.position.set(0, 0.74, 0);
    bottleGroup.add(spout);

    rootGroup.add(bottleGroup);

    // Flowing golden oil stream
    const streamGeo = new THREE.CylinderGeometry(0.025, 0.045, 0.95, 16);
    disposables.push(streamGeo);
    const oilStream = new THREE.Mesh(streamGeo, oilPoolMat);
    oilStream.position.set(0.12, 0.86, 0);
    oilStream.rotation.z = 0.28;
    rootGroup.add(oilStream);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      bottleGroup.position.y = 1.5 + Math.sin(elapsed * 2.2) * 0.04;
      bottleGroup.rotation.z = -0.78 + Math.sin(elapsed * 2.2) * 0.06;

      const poolScale = 0.85 + Math.sin(elapsed * 3.2) * 0.15;
      oilPool.scale.set(poolScale, poolScale, 1);
      oilStream.scale.x = 0.9 + Math.sin(elapsed * 12) * 0.2;

      kitchenBase.updateFlame?.(elapsed);
    };
  }

  // =============================================================
  // 4. ADD SPICES & TADKA SCENE
  // Pan on active flame, brass spice spoon shedding mustard seeds,
  // cumin seeds, cloves and green cardamom crackling in hot oil
  // =============================================================
  else if (actionId === 'add_spices') {
    const panGeo = new THREE.CylinderGeometry(1.3, 1.1, 0.42, 32);
    disposables.push(panGeo);
    const pan = new THREE.Mesh(panGeo, brushedSteelMat);
    pan.position.set(0, 0.24, 0);
    pan.castShadow = true;
    rootGroup.add(pan);

    // Hot oil surface bed
    const oilMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.12,
      transparent: true,
      opacity: 0.78
    });
    disposables.push(oilMat);
    const oilBed = new THREE.Mesh(new THREE.CircleGeometry(1.05, 32), oilMat);
    oilBed.rotation.x = -Math.PI / 2;
    oilBed.position.set(0, 0.4, 0);
    rootGroup.add(oilBed);

    // Traditional brass tadka spoon
    const spoonGroup = new THREE.Group();
    spoonGroup.position.set(0.55, 1.4, 0);

    const spoonCupGeo = new THREE.SphereGeometry(0.22, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    disposables.push(spoonCupGeo);
    const spoonCup = new THREE.Mesh(spoonCupGeo, brassMat);
    spoonCup.rotation.x = Math.PI;
    spoonGroup.add(spoonCup);

    const spoonHandleGeo = new THREE.CylinderGeometry(0.025, 0.03, 1.0, 12);
    disposables.push(spoonHandleGeo);
    const spoonHandle = new THREE.Mesh(spoonHandleGeo, brassMat);
    spoonHandle.rotation.z = Math.PI / 2.4;
    spoonHandle.position.set(0.48, 0.1, 0);
    spoonGroup.add(spoonHandle);
    rootGroup.add(spoonGroup);

    // Falling whole spices: mustard, cumin, green cardamom
    const spiceParticles: { mesh: THREE.Mesh; seedX: number; seedZ: number; speed: number; delay: number }[] = [];
    const mustardMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.5 });
    const cuminMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.65 });
    const cardamomMat = new THREE.MeshStandardMaterial({ color: 0x65a30d, roughness: 0.55 });
    disposables.push(mustardMat, cuminMat, cardamomMat);

    for (let i = 0; i < 28; i++) {
      let geo: THREE.BufferGeometry;
      let mat: THREE.Material;
      if (i % 3 === 0) {
        geo = new THREE.SphereGeometry(0.032, 8, 8);
        mat = mustardMat;
      } else if (i % 3 === 1) {
        geo = new THREE.CapsuleGeometry(0.026, 0.07, 4, 8);
        mat = cuminMat;
      } else {
        geo = new THREE.SphereGeometry(0.065, 8, 8);
        mat = cardamomMat;
      }
      disposables.push(geo);
      const mesh = new THREE.Mesh(geo, mat);
      const seedX = (Math.random() - 0.5) * 1.0;
      const seedZ = (Math.random() - 0.5) * 1.0;
      mesh.position.set(seedX, 1.3, seedZ);
      rootGroup.add(mesh);
      spiceParticles.push({
        mesh,
        seedX,
        seedZ,
        speed: 1.8 + Math.random() * 1.2,
        delay: Math.random() * 1.6
      });
    }

    const steam = createSteamSystem(8, new THREE.Vector3(0, 0.45, 0));
    rootGroup.add(steam.group);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      spoonGroup.rotation.z = Math.sin(elapsed * 2.8) * 0.38 + 0.32;

      spiceParticles.forEach((sp) => {
        const time = (elapsed * sp.speed + sp.delay) % 1.7;
        if (time < 1.0) {
          sp.mesh.position.y = 1.35 - time * time * 0.94;
          sp.mesh.position.x = 0.5 * (1 - time) + sp.seedX * time;
          sp.mesh.position.z = sp.seedZ * time;
        } else {
          // Sizzling bounce in hot oil
          sp.mesh.position.y = 0.41 + Math.abs(Math.sin((time - 1.0) * 14)) * 0.04;
          sp.mesh.position.x = sp.seedX;
          sp.mesh.position.z = sp.seedZ;
        }
      });

      steam.update(elapsed);
      kitchenBase.updateFlame?.(elapsed);
    };
  }

  // =============================================================
  // 5. STIR MASALA SCENE
  // Deep Kadai, rich Indian gravy texture with ghee swirls,
  // wooden spatula executing natural elliptical stirring loops
  // =============================================================
  else if (actionId === 'stir_masala') {
    // Deep Indian Kadai with brass loop handles
    const kadaiGeo = new THREE.SphereGeometry(1.3, 32, 16, 0, Math.PI * 2, Math.PI / 2.3, Math.PI / 2);
    disposables.push(kadaiGeo);
    const kadai = new THREE.Mesh(kadaiGeo, darkCastIronMat);
    kadai.rotation.x = Math.PI;
    kadai.position.set(0, 1.3, 0);
    kadai.castShadow = true;
    rootGroup.add(kadai);

    // Two brass loop handles
    [-1.32, 1.32].forEach((hx) => {
      const handleGeo = new THREE.TorusGeometry(0.18, 0.04, 12, 16);
      disposables.push(handleGeo);
      const hMesh = new THREE.Mesh(handleGeo, brassMat);
      hMesh.position.set(hx, 0.7, 0);
      rootGroup.add(hMesh);
    });

    // Rich Indian curry surface
    const curryGeo = new THREE.CircleGeometry(1.18, 32);
    const curryMat = new THREE.MeshStandardMaterial({
      map: getCurryTexture(),
      roughness: 0.32,
      metalness: 0.06
    });
    disposables.push(curryGeo, curryMat);
    const currySurface = new THREE.Mesh(curryGeo, curryMat);
    currySurface.rotation.x = -Math.PI / 2;
    currySurface.position.set(0, 0.44, 0);
    rootGroup.add(currySurface);

    // Wooden cooking ladle executing elliptical stirring
    const spatulaPivot = new THREE.Group();
    spatulaPivot.position.set(0, 0.44, 0);

    const spatulaHeadGeo = new THREE.BoxGeometry(0.26, 0.04, 0.45);
    disposables.push(spatulaHeadGeo);
    const spatulaHead = new THREE.Mesh(spatulaHeadGeo, woodMat);
    spatulaHead.position.set(0.48, 0.08, 0);
    spatulaHead.rotation.x = 0.35;
    spatulaPivot.add(spatulaHead);

    const spatulaHandleGeo = new THREE.CylinderGeometry(0.038, 0.038, 1.2, 16);
    disposables.push(spatulaHandleGeo);
    const spatulaHandle = new THREE.Mesh(spatulaHandleGeo, woodMat);
    spatulaHandle.position.set(0.8, 0.58, 0);
    spatulaHandle.rotation.z = -0.58;
    spatulaPivot.add(spatulaHandle);
    rootGroup.add(spatulaPivot);

    const steam = createSteamSystem(14, new THREE.Vector3(0, 0.55, 0));
    rootGroup.add(steam.group);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      // Elliptical figure-eight stirring path
      const stirAngle = elapsed * 3.4;
      spatulaPivot.position.x = Math.cos(stirAngle) * 0.34;
      spatulaPivot.position.z = Math.sin(stirAngle) * 0.28;
      spatulaPivot.rotation.y = -stirAngle;

      currySurface.rotation.z = elapsed * 0.35;
      steam.update(elapsed);
      kitchenBase.updateFlame?.(elapsed);
    };
  }

  // =============================================================
  // 6. FRY & SAUTÉ SCENE
  // Sauté pan, sliced onions & chilies, chef toss motion,
  // progressive Maillard browning from translucent to golden brown
  // =============================================================
  else if (actionId === 'fry_saute') {
    const panGroup = new THREE.Group();
    const panGeo = new THREE.CylinderGeometry(1.35, 1.15, 0.42, 32);
    disposables.push(panGeo);
    const pan = new THREE.Mesh(panGeo, brushedSteelMat);
    pan.position.set(0, 0.24, 0);
    pan.castShadow = true;
    panGroup.add(pan);

    const handleGeo = new THREE.CylinderGeometry(0.045, 0.055, 1.35, 16);
    disposables.push(handleGeo);
    const handle = new THREE.Mesh(handleGeo, darkCastIronMat);
    handle.rotation.z = Math.PI / 2;
    handle.position.set(1.72, 0.38, 0);
    panGroup.add(handle);

    // Sliced onions and chilies pieces
    const onionPieces: THREE.Mesh[] = [];
    const onionMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      roughness: 0.45,
      metalness: 0.08
    });
    disposables.push(onionMat);
    const onionGeo = new THREE.BoxGeometry(0.18, 0.035, 0.09);
    disposables.push(onionGeo);

    for (let i = 0; i < 32; i++) {
      const piece = new THREE.Mesh(onionGeo, onionMat.clone());
      disposables.push(piece.material as THREE.Material);
      const r = Math.random() * 0.9;
      const th = Math.random() * Math.PI * 2;
      piece.position.set(Math.cos(th) * r, 0.28, Math.sin(th) * r);
      piece.rotation.y = Math.random() * Math.PI;
      panGroup.add(piece);
      onionPieces.push(piece);
    }
    rootGroup.add(panGroup);

    const steam = createSteamSystem(10, new THREE.Vector3(0, 0.45, 0));
    rootGroup.add(steam.group);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      // Chef toss cadence every 3 seconds
      const flipCycle = elapsed % 3.0;
      if (flipCycle > 2.4) {
        const tossPhase = (flipCycle - 2.4) * 2 * Math.PI;
        panGroup.position.y = Math.sin(tossPhase) * 0.16;
        panGroup.rotation.z = -Math.sin(tossPhase) * 0.14;
      } else {
        panGroup.position.y = 0;
        panGroup.rotation.z = 0;
      }

      // Progressive Maillard browning transition
      const brownProgress = (Math.sin(elapsed * 0.8) + 1) / 2;
      onionPieces.forEach((p, idx) => {
        const mat = p.material as THREE.MeshStandardMaterial;
        mat.color.setRGB(
          0.96 - brownProgress * 0.28 + (idx % 3) * 0.02,
          0.86 - brownProgress * 0.48,
          0.54 - brownProgress * 0.42
        );
      });

      steam.update(elapsed);
      kitchenBase.updateFlame?.(elapsed);
    };
  }

  // =============================================================
  // 7. BOIL & SIMMER SCENE
  // Deep stainless stockpot with loop handles, bubbling water,
  // ascending popping bubbles, dense billowing steam
  // =============================================================
  else if (actionId === 'boil_simmer') {
    const potGeo = new THREE.CylinderGeometry(1.25, 1.15, 1.35, 32);
    disposables.push(potGeo);
    const pot = new THREE.Mesh(potGeo, brushedSteelMat);
    pot.position.set(0, 0.7, 0);
    pot.castShadow = true;
    rootGroup.add(pot);

    // Pot loop handles
    [-1.3, 1.3].forEach((hx) => {
      const handleGeo = new THREE.TorusGeometry(0.18, 0.04, 16, 16, Math.PI);
      disposables.push(handleGeo);
      const hMesh = new THREE.Mesh(handleGeo, brushedSteelMat);
      hMesh.position.set(hx, 1.05, 0);
      hMesh.rotation.y = hx > 0 ? -Math.PI / 2 : Math.PI / 2;
      rootGroup.add(hMesh);
    });

    // Boiling water surface
    const waterGeo = new THREE.CircleGeometry(1.18, 32);
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.08,
      metalness: 0.1,
      transparent: true,
      opacity: 0.82
    });
    disposables.push(waterGeo, waterMat);
    const waterSurface = new THREE.Mesh(waterGeo, waterMat);
    waterSurface.rotation.x = -Math.PI / 2;
    waterSurface.position.set(0, 1.22, 0);
    rootGroup.add(waterSurface);

    // Rising and popping bubble spheres
    const bubbleGeo = new THREE.SphereGeometry(0.065, 12, 12);
    disposables.push(bubbleGeo);
    const bubbles: { mesh: THREE.Mesh; seedX: number; seedZ: number; speed: number; phase: number }[] = [];
    for (let i = 0; i < 18; i++) {
      const bMesh = new THREE.Mesh(bubbleGeo, clearGlassMat);
      const seedX = (Math.random() - 0.5) * 1.6;
      const seedZ = (Math.random() - 0.5) * 1.6;
      bMesh.position.set(seedX, 0.6, seedZ);
      rootGroup.add(bMesh);
      bubbles.push({
        mesh: bMesh,
        seedX,
        seedZ,
        speed: 1.6 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2
      });
    }

    const steam = createSteamSystem(22, new THREE.Vector3(0, 1.35, 0));
    rootGroup.add(steam.group);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      waterSurface.position.y = 1.22 + Math.sin(elapsed * 6.5) * 0.018;

      bubbles.forEach((b) => {
        const cycle = ((elapsed * b.speed + b.phase) % 1);
        b.mesh.position.y = 0.55 + cycle * 0.72;
        b.mesh.position.x = b.seedX + Math.sin(elapsed * 4.5 + b.phase) * 0.06;
        b.mesh.position.z = b.seedZ + Math.cos(elapsed * 4.5 + b.phase) * 0.06;
        b.mesh.scale.setScalar(0.6 + cycle * 0.85);
      });

      steam.update(elapsed);
      kitchenBase.updateFlame?.(elapsed);
    };
  }

  // =============================================================
  // 8. MIXER GRINDER SCENE (grind_chutney)
  // Ergonomic contoured motor base, chrome waist trim, control dial,
  // stainless jar, 4-star cross blades, transparent dome lid,
  // multi-phase animation: ingredients drop -> lid closes -> motor hums ->
  // ingredients blend into silky Mysore red chutney
  // =============================================================
  else if (actionId === 'grind_chutney') {
    const mixerGroup = new THREE.Group();

    // 1. Motor Base Body: Sculpted contoured housing
    const motorBaseGeo = new THREE.CylinderGeometry(0.95, 1.25, 0.9, 32);
    const motorMat = new THREE.MeshStandardMaterial({
      color: 0x14532d, // Deep emerald forest green
      roughness: 0.32,
      metalness: 0.15
    });
    disposables.push(motorBaseGeo, motorMat);
    const motorBase = new THREE.Mesh(motorBaseGeo, motorMat);
    motorBase.position.set(0, 0.45, 0);
    motorBase.castShadow = true;
    mixerGroup.add(motorBase);

    // Chrome waist accent ring
    const waistGeo = new THREE.TorusGeometry(1.05, 0.035, 16, 32);
    disposables.push(waistGeo);
    const waist = new THREE.Mesh(waistGeo, polishedChromeMat);
    waist.rotation.x = Math.PI / 2;
    waist.position.set(0, 0.45, 0);
    mixerGroup.add(waist);

    // 4 rubber anti-skid suction feet
    for (let f = 0; f < 4; f++) {
      const footGeo = new THREE.CylinderGeometry(0.12, 0.14, 0.06, 16);
      disposables.push(footGeo);
      const foot = new THREE.Mesh(footGeo, darkCastIronMat);
      const angle = (f / 4) * Math.PI * 2;
      foot.position.set(Math.cos(angle) * 1.0, 0.03, Math.sin(angle) * 1.0);
      mixerGroup.add(foot);
    }

    // Front control panel & Speed Dial Knob
    const dialBackplateGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.04, 24);
    disposables.push(dialBackplateGeo);
    const dialBackplate = new THREE.Mesh(dialBackplateGeo, polishedChromeMat);
    dialBackplate.rotation.x = Math.PI / 2;
    dialBackplate.position.set(0, 0.42, 1.08);
    mixerGroup.add(dialBackplate);

    const knobGroup = new THREE.Group();
    knobGroup.position.set(0, 0.42, 1.11);
    const knobGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.08, 20);
    disposables.push(knobGeo);
    const knob = new THREE.Mesh(knobGeo, darkCastIronMat);
    knob.rotation.x = Math.PI / 2;
    knobGroup.add(knob);

    // Red indicator notch on knob
    const notchGeo = new THREE.BoxGeometry(0.025, 0.06, 0.04);
    const notchMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    disposables.push(notchGeo, notchMat);
    const notch = new THREE.Mesh(notchGeo, notchMat);
    notch.position.set(0, 0.08, 0.04);
    knobGroup.add(notch);
    mixerGroup.add(knobGroup);

    // 2. Stainless Steel Grinder Jar
    const jarGroup = new THREE.Group();
    jarGroup.position.set(0, 0.9, 0);

    // Fluted stainless jar body
    const jarGeo = new THREE.CylinderGeometry(0.82, 0.64, 1.25, 32);
    disposables.push(jarGeo);
    const jar = new THREE.Mesh(jarGeo, brushedSteelMat);
    jar.position.set(0, 0.62, 0);
    jar.castShadow = true;
    jarGroup.add(jar);

    // Top rolled rim
    const jarRimGeo = new THREE.TorusGeometry(0.82, 0.035, 16, 32);
    disposables.push(jarRimGeo);
    const jarRim = new THREE.Mesh(jarRimGeo, polishedChromeMat);
    jarRim.rotation.x = Math.PI / 2;
    jarRim.position.set(0, 1.25, 0);
    jarGroup.add(jarRim);

    // Ergonomic phenolic black handle with metallic bracket
    const jarHandleGeo = new THREE.BoxGeometry(0.1, 0.75, 0.26);
    disposables.push(jarHandleGeo);
    const jarHandle = new THREE.Mesh(jarHandleGeo, darkCastIronMat);
    jarHandle.position.set(0.96, 0.65, 0);
    jarHandle.castShadow = true;
    jarGroup.add(jarHandle);

    // 3. 4-Star Cross Blades inside jar
    const bladeGroup = new THREE.Group();
    bladeGroup.position.set(0, 0.15, 0);
    for (let b = 0; b < 4; b++) {
      const bGeom = new THREE.BoxGeometry(0.48, 0.025, 0.09);
      disposables.push(bGeom);
      const bMesh = new THREE.Mesh(bGeom, polishedChromeMat);
      bMesh.rotation.y = (b * Math.PI) / 2;
      bMesh.position.y = 0.01;
      bladeGroup.add(bMesh);
    }
    jarGroup.add(bladeGroup);

    // 4. Solid whole ingredients entering (red chilies, chana dal chunks)
    const ingredientChunksGroup = new THREE.Group();
    const chiliMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.5 });
    const dalMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.6 });
    const coconutMat = new THREE.MeshStandardMaterial({ color: 0xfffbeb, roughness: 0.7 });
    disposables.push(chiliMat, dalMat, coconutMat);

    const chunkMeshes: { mesh: THREE.Mesh; targetY: number; seedX: number; seedZ: number }[] = [];
    for (let c = 0; c < 8; c++) {
      let geo: THREE.BufferGeometry;
      let mat: THREE.Material;
      if (c < 3) {
        geo = new THREE.TorusGeometry(0.18, 0.05, 8, 12, Math.PI * 0.8);
        mat = chiliMat;
      } else if (c < 6) {
        geo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
        mat = coconutMat;
      } else {
        geo = new THREE.SphereGeometry(0.06, 8, 8);
        mat = dalMat;
      }
      disposables.push(geo);
      const m = new THREE.Mesh(geo, mat);
      const seedX = (Math.random() - 0.5) * 0.6;
      const seedZ = (Math.random() - 0.5) * 0.6;
      const targetY = 0.25 + Math.random() * 0.25;
      m.position.set(seedX, 1.8 + c * 0.15, seedZ);
      ingredientChunksGroup.add(m);
      chunkMeshes.push({ mesh: m, targetY, seedX, seedZ });
    }
    jarGroup.add(ingredientChunksGroup);

    // 5. Blended Silky Mysore Red Chutney Vortex inside jar
    const chutneyGeo = new THREE.CylinderGeometry(0.78, 0.62, 0.8, 32);
    const chutneyMat = new THREE.MeshStandardMaterial({
      color: 0xdc2626, // Vibrant Mysore Red
      roughness: 0.28,
      metalness: 0.05
    });
    disposables.push(chutneyGeo, chutneyMat);
    const chutney = new THREE.Mesh(chutneyGeo, chutneyMat);
    chutney.position.set(0, 0.55, 0);
    chutney.scale.set(0.01, 0.01, 0.01); // starts invisible, expands when blending
    jarGroup.add(chutney);

    mixerGroup.add(jarGroup);

    // 6. Transparent Polycarbonate Dome Lid
    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, 2.15, 0); // starts above jar, descends to lock

    const domeGeo = new THREE.SphereGeometry(0.84, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2.3);
    disposables.push(domeGeo);
    const dome = new THREE.Mesh(domeGeo, clearGlassMat);
    dome.castShadow = true;
    lidGroup.add(dome);

    // Rubber sealing gasket on lid
    const gasketGeo = new THREE.TorusGeometry(0.83, 0.04, 12, 32);
    disposables.push(gasketGeo);
    const gasket = new THREE.Mesh(gasketGeo, darkCastIronMat);
    gasket.rotation.x = Math.PI / 2;
    lidGroup.add(gasket);

    // Top measuring stopper
    const stopperGeo = new THREE.CylinderGeometry(0.18, 0.22, 0.15, 16);
    disposables.push(stopperGeo);
    const stopper = new THREE.Mesh(stopperGeo, polishedChromeMat);
    stopper.position.set(0, 0.65, 0);
    lidGroup.add(stopper);

    mixerGroup.add(lidGroup);
    rootGroup.add(mixerGroup);

    const steam = createSteamSystem(6, new THREE.Vector3(0, 2.3, 0));
    rootGroup.add(steam.group);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      // 8-second multi-phase animation cycle
      const cycle = ((elapsed * 0.125) % 1);

      if (cycle < 0.25) {
        // Phase 1: Ingredients drop into jar, lid hovers above
        const t = cycle / 0.25;
        lidGroup.position.y = 2.75;
        knobGroup.rotation.z = 0; // Off position
        mixerGroup.position.x = 0;

        chunkMeshes.forEach((c) => {
          c.mesh.visible = true;
          c.mesh.position.y = 1.8 * (1 - t) + c.targetY * t;
        });
        chutney.scale.set(0.01, 0.01, 0.01);
      } else if (cycle < 0.35) {
        // Phase 2: Lid closes & locks
        const t = (cycle - 0.25) / 0.1;
        lidGroup.position.y = 2.75 - t * 0.6;
        knobGroup.rotation.z = 0;
        mixerGroup.position.x = 0;
      } else if (cycle < 0.8) {
        // Phase 3: Knob turns to speed 2, motor micro-vibrates, blades whirl,
        // ingredients dissolve and chutney vortex expands into rich silky paste
        const t = (cycle - 0.35) / 0.45;
        lidGroup.position.y = 2.15;
        knobGroup.rotation.z = -0.9; // Speed 2

        // Realistic high-frequency motor vibration
        mixerGroup.position.x = Math.sin(elapsed * 70) * 0.009;
        jarGroup.position.z = Math.cos(elapsed * 65) * 0.007;

        // Ultra high speed blade whirr
        bladeGroup.rotation.y += 0.85;

        // Ingredients disintegrate
        chunkMeshes.forEach((c) => {
          c.mesh.visible = t < 0.3;
          c.mesh.rotation.y += 0.4;
        });

        // Chutney vortex expands and swirls
        const blendScale = Math.min(1.0, 0.1 + t * 1.1);
        chutney.scale.set(blendScale, blendScale, blendScale);
        chutney.rotation.y += 0.28;

        steam.update(elapsed);
      } else {
        // Phase 4: Motor slows and stops, lid lifts slightly to reveal finished paste
        const t = (cycle - 0.8) / 0.2;
        knobGroup.rotation.z = -0.9 * (1 - t);
        mixerGroup.position.x = 0;
        jarGroup.position.z = 0;
        lidGroup.position.y = 2.15 + t * 0.45;
        chutney.scale.set(1.0, 1.0, 1.0);
        chutney.rotation.y += 0.05 * (1 - t);
        steam.update(elapsed);
      }
    };
  }

  // =============================================================
  // 9. SOAK INGREDIENTS SCENE
  // Clear glass bowl, water surface, floating dried Byadagi chilies and chana dal
  // =============================================================
  else if (actionId === 'soak_ingredients') {
    const bowlGeo = new THREE.SphereGeometry(1.25, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
    disposables.push(bowlGeo);
    const glassBowl = new THREE.Mesh(bowlGeo, clearGlassMat);
    glassBowl.rotation.x = Math.PI;
    glassBowl.position.set(0, 1.15, 0);
    glassBowl.castShadow = true;
    rootGroup.add(glassBowl);

    const waterGeo = new THREE.CircleGeometry(1.1, 32);
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x67e8f9,
      roughness: 0.08,
      transparent: true,
      opacity: 0.72
    });
    disposables.push(waterGeo, waterMat);
    const water = new THREE.Mesh(waterGeo, waterMat);
    water.rotation.x = -Math.PI / 2;
    water.position.set(0, 0.75, 0);
    rootGroup.add(water);

    // Floating dried Byadagi red chilies
    const chilies: THREE.Mesh[] = [];
    const chiliMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.48 });
    disposables.push(chiliMat);
    for (let i = 0; i < 6; i++) {
      const chiliGeo = new THREE.TorusGeometry(0.28, 0.065, 12, 16, Math.PI * 0.85);
      disposables.push(chiliGeo);
      const chili = new THREE.Mesh(chiliGeo, chiliMat);
      chili.rotation.x = Math.PI / 2 + Math.random() * 0.4;
      chili.rotation.z = (i / 6) * Math.PI * 2;
      chili.position.set(
        Math.cos((i / 6) * Math.PI * 2) * 0.48,
        0.7,
        Math.sin((i / 6) * Math.PI * 2) * 0.48
      );
      rootGroup.add(chili);
      chilies.push(chili);
    }

    // Dal lentils at bottom
    const dalMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.6 });
    disposables.push(dalMat);
    for (let i = 0; i < 20; i++) {
      const dalGeo = new THREE.SphereGeometry(0.055, 8, 8);
      disposables.push(dalGeo);
      const dal = new THREE.Mesh(dalGeo, dalMat);
      dal.position.set(
        (Math.random() - 0.5) * 0.9,
        0.22 + Math.random() * 0.18,
        (Math.random() - 0.5) * 0.9
      );
      rootGroup.add(dal);
    }

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      chilies.forEach((c, idx) => {
        c.position.y = 0.7 + Math.sin(elapsed * 2.2 + idx) * 0.038;
        c.rotation.z += 0.006;
      });
      water.scale.setScalar(0.98 + Math.sin(elapsed * 3) * 0.02);
    };
  }

  // =============================================================
  // 10. KNEAD DOUGH SCENE
  // Wide bronze parat basin, pliable dough ball squashing & folding
  // =============================================================
  else if (actionId === 'knead_dough') {
    const paratGeo = new THREE.CylinderGeometry(1.65, 1.35, 0.24, 32);
    disposables.push(paratGeo);
    const parat = new THREE.Mesh(paratGeo, brassMat);
    parat.position.set(0, 0.12, 0);
    parat.castShadow = true;
    rootGroup.add(parat);

    const doughGeo = new THREE.SphereGeometry(0.68, 28, 28);
    const doughMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      roughness: 0.72,
      metalness: 0.05
    });
    disposables.push(doughGeo, doughMat);
    const dough = new THREE.Mesh(doughGeo, doughMat);
    dough.position.set(0, 0.48, 0);
    dough.scale.set(1.12, 0.78, 1.12);
    dough.castShadow = true;
    rootGroup.add(dough);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      const pressCycle = Math.sin(elapsed * 4.2);
      if (pressCycle > 0) {
        dough.scale.y = 0.78 - pressCycle * 0.3;
        dough.scale.x = 1.12 + pressCycle * 0.24;
        dough.scale.z = 1.12 + pressCycle * 0.24;
        dough.position.y = 0.48 - pressCycle * 0.09;
      } else {
        dough.scale.set(1.12, 0.78, 1.12);
        dough.position.y = 0.48;
      }
    };
  }

  // =============================================================
  // 11. ROLL ROTI SCENE
  // Turned wooden chakla with legs, shaped rolling pin (belan),
  // dough expanding into an even circle
  // =============================================================
  else if (actionId === 'roll_roti') {
    const chaklaGeo = new THREE.CylinderGeometry(1.25, 1.25, 0.14, 32);
    disposables.push(chaklaGeo);
    const chakla = new THREE.Mesh(chaklaGeo, woodMat);
    chakla.position.set(0, 0.24, 0);
    chakla.castShadow = true;
    rootGroup.add(chakla);

    for (let i = 0; i < 3; i++) {
      const footGeo = new THREE.CylinderGeometry(0.08, 0.06, 0.18, 12);
      disposables.push(footGeo);
      const foot = new THREE.Mesh(footGeo, woodMat);
      const angle = (i / 3) * Math.PI * 2;
      foot.position.set(Math.cos(angle) * 0.9, 0.09, Math.sin(angle) * 0.9);
      rootGroup.add(foot);
    }

    const rotiGeo = new THREE.CircleGeometry(0.92, 32);
    const rawRotiMat = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      roughness: 0.78,
      metalness: 0.05
    });
    disposables.push(rotiGeo, rawRotiMat);
    const roti = new THREE.Mesh(rotiGeo, rawRotiMat);
    roti.rotation.x = -Math.PI / 2;
    roti.position.set(0, 0.315, 0);
    rootGroup.add(roti);

    const belanGroup = new THREE.Group();
    belanGroup.position.set(0, 0.44, 0);

    const belanCenterGeo = new THREE.CylinderGeometry(0.095, 0.095, 1.35, 16);
    disposables.push(belanCenterGeo);
    const belanCenter = new THREE.Mesh(belanCenterGeo, woodMat);
    belanCenter.rotation.z = Math.PI / 2;
    belanGroup.add(belanCenter);

    [-0.9, 0.9].forEach((hx) => {
      const handleGeo = new THREE.CylinderGeometry(0.045, 0.075, 0.42, 12);
      disposables.push(handleGeo);
      const hMesh = new THREE.Mesh(handleGeo, woodMat);
      hMesh.rotation.z = Math.PI / 2;
      hMesh.position.set(hx, 0, 0);
      belanGroup.add(hMesh);
    });
    rootGroup.add(belanGroup);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      const rollPos = Math.sin(elapsed * 3.6) * 0.58;
      belanGroup.position.z = rollPos;
      belanCenter.rotation.x = elapsed * 10;

      const cycle = ((elapsed * 0.4) % 1);
      const scale = 0.35 + cycle * 0.65;
      roti.scale.set(scale, scale, 1);
    };
  }

  // =============================================================
  // 12. COOK & PUFF ON HOT TAWA / DOSA SCENE (cook_roti)
  // Heavy cast-iron tawa, golden puffed phulka / golden crisp dosa,
  // delicate aromatic steam, turning spatula
  // =============================================================
  else if (actionId === 'cook_roti') {
    // Heavy cast-iron flat tawa
    const tawaGeo = new THREE.CylinderGeometry(1.35, 1.3, 0.09, 32);
    disposables.push(tawaGeo);
    const tawa = new THREE.Mesh(tawaGeo, darkCastIronMat);
    tawa.position.set(0, 0.2, 0);
    tawa.castShadow = true;
    rootGroup.add(tawa);

    // Long stainless/wood handle
    const handleGeo = new THREE.CylinderGeometry(0.05, 0.05, 1.2, 16);
    disposables.push(handleGeo);
    const handle = new THREE.Mesh(handleGeo, woodMat);
    handle.rotation.z = Math.PI / 2;
    handle.position.set(1.75, 0.25, 0);
    rootGroup.add(handle);

    // Authentic Phulka / Dosa dome that puffs and transforms
    const rotiGeo = new THREE.SphereGeometry(0.88, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    const rotiMat = new THREE.MeshStandardMaterial({
      map: getRotiTexture(),
      roughness: 0.68,
      metalness: 0.05,
      side: THREE.DoubleSide
    });
    disposables.push(rotiGeo, rotiMat);
    const roti = new THREE.Mesh(rotiGeo, rotiMat);
    roti.position.set(0, 0.24, 0);
    rootGroup.add(roti);

    // Flat Turner Spatula resting nearby
    const spatulaGroup = new THREE.Group();
    spatulaGroup.position.set(-1.1, 0.26, 0.5);
    spatulaGroup.rotation.y = 0.7;

    const bladeGeo = new THREE.BoxGeometry(0.28, 0.02, 0.4);
    disposables.push(bladeGeo);
    const blade = new THREE.Mesh(bladeGeo, brushedSteelMat);
    spatulaGroup.add(blade);

    const sHandleGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.9, 12);
    disposables.push(sHandleGeo);
    const sHandle = new THREE.Mesh(sHandleGeo, woodMat);
    sHandle.rotation.x = Math.PI / 2.3;
    sHandle.position.set(0, 0.15, -0.55);
    spatulaGroup.add(sHandle);
    rootGroup.add(spatulaGroup);

    const steam = createSteamSystem(12, new THREE.Vector3(0, 0.55, 0));
    rootGroup.add(steam.group);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      // Dramatic ballooning puff cycle
      const puffCycle = ((elapsed * 0.65) % 1);
      let puffHeight = 0.05;
      if (puffCycle < 0.6) {
        puffHeight = 0.05 + Math.sin((puffCycle * Math.PI) / 0.6) * 0.58;
      } else {
        puffHeight = 0.05 + (1 - (puffCycle - 0.6) / 0.4) * 0.16;
      }
      roti.scale.set(1.0, puffHeight, 1.0);

      // Spatula flip nudge
      if (puffCycle > 0.55 && puffCycle < 0.75) {
        spatulaGroup.position.x = -1.1 + Math.sin((puffCycle - 0.55) * Math.PI * 5) * 0.3;
      } else {
        spatulaGroup.position.x = -1.1;
      }

      steam.update(elapsed);
      kitchenBase.updateFlame?.(elapsed);
    };
  }

  // =============================================================
  // SPREAD DOSA SCENE (spread_dosa)
  // Cast iron tawa, swirling stainless steel ladle, paper-thin spiral dosa expanding outwards
  // =============================================================
  else if (actionId === 'spread_dosa') {
    // 1. Cast-iron round tawa
    const tawaGroup = new THREE.Group();
    const tawaPlateGeo = new THREE.CylinderGeometry(1.5, 1.45, 0.06, 36);
    disposables.push(tawaPlateGeo);
    const tawaPlate = new THREE.Mesh(tawaPlateGeo, darkCastIronMat);
    tawaPlate.position.set(0, 0.12, 0);
    tawaPlate.castShadow = true;
    tawaGroup.add(tawaPlate);

    const rimGeo = new THREE.TorusGeometry(1.5, 0.035, 16, 36);
    disposables.push(rimGeo);
    const rim = new THREE.Mesh(rimGeo, darkCastIronMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(0, 0.15, 0);
    tawaGroup.add(rim);

    const handleBarGeo = new THREE.CylinderGeometry(0.045, 0.045, 1.4, 16);
    disposables.push(handleBarGeo);
    const handleBar = new THREE.Mesh(handleBarGeo, woodMat);
    handleBar.rotation.z = Math.PI / 2.3;
    handleBar.position.set(2.05, 0.35, 0);
    handleBar.castShadow = true;
    tawaGroup.add(handleBar);
    rootGroup.add(tawaGroup);

    // 2. Dosa disc on tawa with procedural batter/dosa texture
    const dosaGeo = new THREE.CircleGeometry(1.3, 36);
    const dosaMat = new THREE.MeshStandardMaterial({
      map: getDosaTexture(),
      roughness: 0.58,
      metalness: 0.05
    });
    disposables.push(dosaGeo, dosaMat);
    const dosa = new THREE.Mesh(dosaGeo, dosaMat);
    dosa.rotation.x = -Math.PI / 2;
    dosa.position.set(0, 0.155, 0);
    dosa.receiveShadow = true;
    rootGroup.add(dosa);

    // 3. Stainless steel ladle hovering & swirling
    const ladleGroup = new THREE.Group();
    const ladleCupGeo = new THREE.SphereGeometry(0.24, 20, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    disposables.push(ladleCupGeo);
    const ladleCup = new THREE.Mesh(ladleCupGeo, brushedSteelMat);
    ladleCup.rotation.x = Math.PI; // bowl pointing down to spread
    ladleGroup.add(ladleCup);

    const ladleHandleGeo = new THREE.CylinderGeometry(0.022, 0.022, 1.3, 12);
    disposables.push(ladleHandleGeo);
    const ladleHandle = new THREE.Mesh(ladleHandleGeo, brushedSteelMat);
    ladleHandle.rotation.z = -Math.PI / 3.2;
    ladleHandle.position.set(0.55, 0.45, 0);
    ladleGroup.add(ladleHandle);
    rootGroup.add(ladleGroup);

    const steam = createSteamSystem(10, new THREE.Vector3(0, 0.22, 0));
    rootGroup.add(steam.group);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      const cycle = (elapsed * 0.45) % 1; // 0 to 1 loop
      const spiralRadius = 0.05 + cycle * 0.95;
      const spiralTheta = cycle * Math.PI * 8; // 4 rotations outwards

      ladleGroup.position.set(
        Math.cos(spiralTheta) * spiralRadius,
        0.26 + Math.sin(cycle * Math.PI) * 0.06,
        Math.sin(spiralTheta) * spiralRadius
      );
      ladleGroup.rotation.y = spiralTheta;

      // Expand dosa disc from center
      const currentScale = Math.min(1.0, 0.15 + cycle * 0.95);
      dosa.scale.set(currentScale, currentScale, 1.0);

      steam.update(elapsed);
      kitchenBase.updateFlame?.(elapsed);
    };
  }

  // =============================================================
  // ROAST DOSA SCENE (roast_dosa)
  // Crispy golden laced dosa on hot tawa, ghee droplets sizzling, chef spatula sliding & folding
  // =============================================================
  else if (actionId === 'roast_dosa') {
    // 1. Cast-iron tawa
    const tawaGroup = new THREE.Group();
    const tawaPlateGeo = new THREE.CylinderGeometry(1.5, 1.45, 0.06, 36);
    disposables.push(tawaPlateGeo);
    const tawaPlate = new THREE.Mesh(tawaPlateGeo, darkCastIronMat);
    tawaPlate.position.set(0, 0.12, 0);
    tawaPlate.castShadow = true;
    tawaGroup.add(tawaPlate);

    const rimGeo = new THREE.TorusGeometry(1.5, 0.035, 16, 36);
    disposables.push(rimGeo);
    const rim = new THREE.Mesh(rimGeo, darkCastIronMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(0, 0.15, 0);
    tawaGroup.add(rim);

    const handleBarGeo = new THREE.CylinderGeometry(0.045, 0.045, 1.4, 16);
    disposables.push(handleBarGeo);
    const handleBar = new THREE.Mesh(handleBarGeo, woodMat);
    handleBar.rotation.z = Math.PI / 2.3;
    handleBar.position.set(2.05, 0.35, 0);
    tawaGroup.add(handleBar);
    rootGroup.add(tawaGroup);

    // 2. Fixed half of crispy golden dosa
    const dosaBaseGeo = new THREE.CircleGeometry(1.28, 36, 0, Math.PI);
    const roastedDosaMat = new THREE.MeshStandardMaterial({
      map: getDosaTexture(),
      roughness: 0.45,
      metalness: 0.12,
      color: 0xdf9a3f
    });
    disposables.push(dosaBaseGeo, roastedDosaMat);
    const dosaBase = new THREE.Mesh(dosaBaseGeo, roastedDosaMat);
    dosaBase.rotation.x = -Math.PI / 2;
    dosaBase.position.set(0, 0.155, 0);
    rootGroup.add(dosaBase);

    // 3. Foldable top flap of dosa
    const foldPivot = new THREE.Group();
    foldPivot.position.set(0, 0.158, 0);
    const foldFlapGeo = new THREE.CircleGeometry(1.28, 36, Math.PI, Math.PI);
    disposables.push(foldFlapGeo);
    const foldFlap = new THREE.Mesh(foldFlapGeo, roastedDosaMat);
    foldFlap.rotation.x = -Math.PI / 2;
    foldPivot.add(foldFlap);
    rootGroup.add(foldPivot);

    // 4. Sizzling golden ghee droplets around rim
    const gheeMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.3,
      roughness: 0.15,
      transparent: true,
      opacity: 0.9
    });
    disposables.push(gheeMat);
    const gheeGroup = new THREE.Group();
    for (let g = 0; g < 14; g++) {
      const dropGeo = new THREE.SphereGeometry(0.035, 8, 8);
      const drop = new THREE.Mesh(dropGeo, gheeMat);
      const angle = (g / 14) * Math.PI * 2;
      drop.position.set(Math.cos(angle) * 1.32, 0.16, Math.sin(angle) * 1.32);
      gheeGroup.add(drop);
    }
    rootGroup.add(gheeGroup);

    // 5. Flat stainless steel dosa turner spatula
    const spatulaGroup = new THREE.Group();
    const bladeGeo = new THREE.BoxGeometry(0.38, 0.015, 0.7);
    disposables.push(bladeGeo);
    const blade = new THREE.Mesh(bladeGeo, polishedChromeMat);
    spatulaGroup.add(blade);
    const spatHandleGeo = new THREE.CylinderGeometry(0.02, 0.025, 1.2, 12);
    disposables.push(spatHandleGeo);
    const spatHandle = new THREE.Mesh(spatHandleGeo, brushedSteelMat);
    spatHandle.rotation.x = -Math.PI / 3.5;
    spatHandle.position.set(0, 0.32, -0.7);
    spatulaGroup.add(spatHandle);
    rootGroup.add(spatulaGroup);

    const steam = createSteamSystem(16, new THREE.Vector3(0, 0.28, 0));
    rootGroup.add(steam.group);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      const cycle = (elapsed * 0.4) % 1; // 0 to 1 loop

      if (cycle < 0.45) {
        // Roasting phase: Spatula nudging the edge
        const slide = Math.sin(cycle * Math.PI * 4) * 0.12;
        spatulaGroup.position.set(slide, 0.18, 0.95);
        spatulaGroup.rotation.set(0.15, 0, 0);
        foldPivot.rotation.z = 0;
      } else {
        // Folding phase: Spatula lifts and folds the dosa in half
        const foldProgress = Math.min(1.0, (cycle - 0.45) / 0.4);
        const foldAngle = foldProgress * Math.PI; // fold over 180 degrees
        foldPivot.rotation.z = foldAngle;

        spatulaGroup.position.set(0, 0.22 + Math.sin(foldProgress * Math.PI) * 0.4, 0.8 * (1 - foldProgress * 0.5));
        spatulaGroup.rotation.set(0.15 - foldProgress * 0.5, 0, foldProgress * 0.3);
      }

      gheeGroup.children.forEach((drop, idx) => {
        drop.scale.setScalar(0.8 + Math.sin(elapsed * 12 + idx) * 0.25);
      });

      steam.update(elapsed);
      kitchenBase.updateFlame?.(elapsed);
    };
  }

  // =============================================================
  // POUR IDLI MOULDS SCENE (pour_idli_moulds)
  // Multi-tier stainless steel idli stand with 4 curved concave moulds, fluffy batter ladled smoothly
  // =============================================================
  else if (actionId === 'pour_idli_moulds') {
    const standGroup = new THREE.Group();

    // Central stainless rod and top loop handle
    const rodGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.6, 16);
    disposables.push(rodGeo);
    const rod = new THREE.Mesh(rodGeo, brushedSteelMat);
    rod.position.set(0, 0.8, 0);
    standGroup.add(rod);

    const loopGeo = new THREE.TorusGeometry(0.12, 0.028, 12, 24);
    disposables.push(loopGeo);
    const loop = new THREE.Mesh(loopGeo, brushedSteelMat);
    loop.position.set(0, 1.65, 0);
    standGroup.add(loop);

    // Circular plate with central hub
    const plateGeo = new THREE.CylinderGeometry(1.4, 1.35, 0.04, 32);
    disposables.push(plateGeo);
    const plate = new THREE.Mesh(plateGeo, brushedSteelMat);
    plate.position.set(0, 0.35, 0);
    plate.castShadow = true;
    standGroup.add(plate);

    // 4 concave cavities and soft pillowy batter mounds
    const batterMeshes: THREE.Mesh[] = [];
    const mouldPositions = [
      new THREE.Vector3(0.68, 0.37, 0.68),
      new THREE.Vector3(-0.68, 0.37, 0.68),
      new THREE.Vector3(-0.68, 0.37, -0.68),
      new THREE.Vector3(0.68, 0.37, -0.68)
    ];

    mouldPositions.forEach((pos) => {
      const dimpleGeo = new THREE.TorusGeometry(0.38, 0.02, 12, 24);
      disposables.push(dimpleGeo);
      const dimple = new THREE.Mesh(dimpleGeo, polishedChromeMat);
      dimple.rotation.x = Math.PI / 2;
      dimple.position.copy(pos);
      standGroup.add(dimple);

      const moundGeo = new THREE.SphereGeometry(0.36, 20, 16, 0, Math.PI * 2, 0, Math.PI / 2.1);
      disposables.push(moundGeo);
      const mound = new THREE.Mesh(moundGeo, idliMat);
      mound.position.copy(pos);
      mound.scale.set(0.2, 0.2, 0.2);
      standGroup.add(mound);
      batterMeshes.push(mound);
    });
    rootGroup.add(standGroup);

    // Ladle pouring thick batter
    const ladleGroup = new THREE.Group();
    const lBowlGeo = new THREE.SphereGeometry(0.2, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    disposables.push(lBowlGeo);
    const lBowl = new THREE.Mesh(lBowlGeo, brushedSteelMat);
    lBowl.rotation.x = Math.PI;
    ladleGroup.add(lBowl);

    const lHandleGeo = new THREE.CylinderGeometry(0.02, 0.025, 1.1, 12);
    disposables.push(lHandleGeo);
    const lHandle = new THREE.Mesh(lHandleGeo, brushedSteelMat);
    lHandle.rotation.z = Math.PI / 3;
    lHandle.position.set(-0.45, 0.38, 0);
    ladleGroup.add(lHandle);
    rootGroup.add(ladleGroup);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      const cycle = (elapsed * 0.35) % 1;
      const activeMouldIdx = Math.min(3, Math.floor(cycle * 4));
      const mouldProgress = (cycle * 4) % 1;
      const targetPos = mouldPositions[activeMouldIdx];

      ladleGroup.position.set(
        targetPos.x + Math.sin(mouldProgress * Math.PI) * 0.08,
        targetPos.y + 0.38 - Math.sin(mouldProgress * Math.PI) * 0.12,
        targetPos.z + Math.cos(mouldProgress * Math.PI) * 0.08
      );
      ladleGroup.rotation.z = Math.sin(mouldProgress * Math.PI) * 0.35;

      batterMeshes.forEach((mesh, idx) => {
        if (idx < activeMouldIdx) {
          mesh.scale.set(1.0, 1.0, 1.0);
        } else if (idx === activeMouldIdx) {
          const s = 0.2 + mouldProgress * 0.8;
          mesh.scale.set(s, s * 0.7, s);
        } else {
          mesh.scale.set(0.1, 0.1, 0.1);
        }
      });
    };
  }

  // =============================================================
  // STEAM IDLI SCENE (steam_idli)
  // Steamer pot on active flame, domed lid lifting to reveal cloud-soft fluffy white steamed idlis
  // =============================================================
  else if (actionId === 'steam_idli') {
    const cookerGeo = new THREE.CylinderGeometry(1.4, 1.3, 1.1, 36);
    disposables.push(cookerGeo);
    const cooker = new THREE.Mesh(cookerGeo, brushedSteelMat);
    cooker.position.set(0, 0.55, 0);
    cooker.castShadow = true;
    rootGroup.add(cooker);

    [-1.5, 1.5].forEach((xPos) => {
      const handleGeo = new THREE.BoxGeometry(0.22, 0.08, 0.35);
      disposables.push(handleGeo);
      const handle = new THREE.Mesh(handleGeo, darkCastIronMat);
      handle.position.set(xPos, 0.85, 0);
      rootGroup.add(handle);
    });

    const idliGroup = new THREE.Group();
    idliGroup.position.set(0, 0.88, 0);

    const plateGeo = new THREE.CylinderGeometry(1.22, 1.2, 0.04, 32);
    disposables.push(plateGeo);
    const plate = new THREE.Mesh(plateGeo, brushedSteelMat);
    idliGroup.add(plate);

    [
      new THREE.Vector3(0.55, 0.14, 0.55),
      new THREE.Vector3(-0.55, 0.14, 0.55),
      new THREE.Vector3(-0.55, 0.14, -0.55),
      new THREE.Vector3(0.55, 0.14, -0.55)
    ].forEach((pos) => {
      const idliGeo = new THREE.SphereGeometry(0.42, 24, 18);
      disposables.push(idliGeo);
      const idli = new THREE.Mesh(idliGeo, idliMat);
      idli.position.copy(pos);
      idli.scale.set(1.0, 0.48, 1.0);
      idli.castShadow = true;
      idliGroup.add(idli);
    });
    rootGroup.add(idliGroup);

    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, 1.12, 0);

    const domeGeo = new THREE.SphereGeometry(1.42, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2.3);
    disposables.push(domeGeo);
    const dome = new THREE.Mesh(domeGeo, brushedSteelMat);
    dome.castShadow = true;
    lidGroup.add(dome);

    const knobGeo = new THREE.CylinderGeometry(0.14, 0.18, 0.12, 16);
    disposables.push(knobGeo);
    const knob = new THREE.Mesh(knobGeo, darkCastIronMat);
    knob.position.set(0, 0.78, 0);
    lidGroup.add(knob);

    const ventGeo = new THREE.CylinderGeometry(0.035, 0.045, 0.1, 12);
    disposables.push(ventGeo);
    const vent = new THREE.Mesh(ventGeo, polishedChromeMat);
    vent.position.set(0.45, 0.65, 0);
    lidGroup.add(vent);
    rootGroup.add(lidGroup);

    const steam = createSteamSystem(22, new THREE.Vector3(0, 1.45, 0));
    rootGroup.add(steam.group);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      const cycle = (elapsed * 0.3) % 1;

      if (cycle < 0.45) {
        lidGroup.position.set(0, 1.12 + Math.sin(elapsed * 18) * 0.015, 0);
        lidGroup.rotation.set(0, 0, 0);
      } else {
        const liftProgress = Math.sin(((cycle - 0.45) / 0.55) * Math.PI);
        lidGroup.position.set(0, 1.12 + liftProgress * 1.1, liftProgress * -0.3);
        lidGroup.rotation.x = liftProgress * -0.35;
      }

      steam.update(elapsed);
      kitchenBase.updateFlame?.(elapsed);
    };
  }

  // =============================================================
  // ADD CHICKEN SCENE (add_chicken)
  // Deep kadai on active flame, bubbling onion-tomato masala base, succulent chicken pieces dropping in with sizzle
  // =============================================================
  else if (actionId === 'add_chicken') {
    const kadaiGroup = new THREE.Group();
    const kadaiGeo = new THREE.SphereGeometry(1.48, 36, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2.1);
    disposables.push(kadaiGeo);
    const kadai = new THREE.Mesh(kadaiGeo, darkCastIronMat);
    kadai.rotation.x = Math.PI;
    kadai.position.set(0, 0.62, 0);
    kadai.castShadow = true;
    kadaiGroup.add(kadai);

    [-1.52, 1.52].forEach((xPos, idx) => {
      const handleLoopGeo = new THREE.TorusGeometry(0.22, 0.038, 12, 24);
      disposables.push(handleLoopGeo);
      const handleLoop = new THREE.Mesh(handleLoopGeo, brassMat);
      handleLoop.position.set(xPos, 0.52, 0);
      handleLoop.rotation.y = idx === 0 ? -Math.PI / 2 : Math.PI / 2;
      kadaiGroup.add(handleLoop);
    });
    rootGroup.add(kadaiGroup);

    const gravyGeo = new THREE.CircleGeometry(1.28, 32);
    const baseGravyMat = new THREE.MeshStandardMaterial({
      map: getCurryTexture(),
      roughness: 0.38,
      color: 0x991b1b
    });
    disposables.push(gravyGeo, baseGravyMat);
    const gravy = new THREE.Mesh(gravyGeo, baseGravyMat);
    gravy.rotation.x = -Math.PI / 2;
    gravy.position.set(0, 0.34, 0);
    rootGroup.add(gravy);

    const chickenPieces: { mesh: THREE.Mesh; startY: number; targetPos: THREE.Vector3; delay: number }[] = [];
    const chickenTargets = [
      new THREE.Vector3(0.42, 0.36, 0.35),
      new THREE.Vector3(-0.45, 0.36, 0.32),
      new THREE.Vector3(0.0, 0.36, -0.42),
      new THREE.Vector3(-0.38, 0.36, -0.35),
      new THREE.Vector3(0.48, 0.36, -0.28),
      new THREE.Vector3(0.05, 0.36, 0.15)
    ];

    chickenTargets.forEach((tPos, idx) => {
      const pieceGeo = new THREE.DodecahedronGeometry(0.24, 1);
      disposables.push(pieceGeo);
      const piece = new THREE.Mesh(pieceGeo, chickenMat);
      piece.castShadow = true;
      piece.scale.set(1.2, 0.85, 1.1);
      rootGroup.add(piece);
      chickenPieces.push({
        mesh: piece,
        startY: 1.8 + idx * 0.25,
        targetPos: tPos,
        delay: idx * 0.15
      });
    });

    const spoonGroup = new THREE.Group();
    const spBowlGeo = new THREE.CylinderGeometry(0.24, 0.22, 0.04, 20);
    disposables.push(spBowlGeo);
    const spBowl = new THREE.Mesh(spBowlGeo, brushedSteelMat);
    spoonGroup.add(spBowl);
    const spHandleGeo = new THREE.CylinderGeometry(0.02, 0.025, 1.4, 12);
    disposables.push(spHandleGeo);
    const spHandle = new THREE.Mesh(spHandleGeo, woodMat);
    spHandle.rotation.z = Math.PI / 3.4;
    spHandle.position.set(-0.55, 0.45, 0);
    spoonGroup.add(spHandle);
    spoonGroup.position.set(0.65, 0.65, 0.3);
    rootGroup.add(spoonGroup);

    const steam = createSteamSystem(16, new THREE.Vector3(0, 0.52, 0));
    rootGroup.add(steam.group);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      const cycle = (elapsed * 0.35) % 1;

      chickenPieces.forEach((item) => {
        const pieceCycle = Math.max(0, Math.min(1.0, (cycle - item.delay) / 0.3));
        if (pieceCycle <= 0) {
          item.mesh.position.set(item.targetPos.x, item.startY, item.targetPos.z);
          item.mesh.visible = false;
        } else if (pieceCycle < 1.0) {
          item.mesh.visible = true;
          const y = item.startY + (item.targetPos.y - item.startY) * Math.sin(pieceCycle * Math.PI * 0.5);
          item.mesh.position.set(item.targetPos.x, y, item.targetPos.z);
          item.mesh.rotation.y = pieceCycle * Math.PI * 2;
        } else {
          item.mesh.visible = true;
          item.mesh.position.set(
            item.targetPos.x,
            item.targetPos.y + Math.sin(elapsed * 4 + item.delay * 10) * 0.015,
            item.targetPos.z
          );
        }
      });

      spoonGroup.position.x = 0.5 + Math.cos(elapsed * 2.2) * 0.35;
      spoonGroup.position.z = 0.2 + Math.sin(elapsed * 2.2) * 0.35;
      spoonGroup.rotation.y = elapsed * 2.2;

      steam.update(elapsed);
      kitchenBase.updateFlame?.(elapsed);
    };
  }

  // =============================================================
  // ADD PANEER SCENE (add_paneer)
  // Kadai with velvety orange-red makhani gravy, soft white paneer cubes dropping in, silky fresh cream swirl
  // =============================================================
  else if (actionId === 'add_paneer') {
    const kadaiGroup = new THREE.Group();
    const kadaiGeo = new THREE.SphereGeometry(1.45, 36, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2.1);
    disposables.push(kadaiGeo);
    const kadai = new THREE.Mesh(kadaiGeo, brushedSteelMat);
    kadai.rotation.x = Math.PI;
    kadai.position.set(0, 0.62, 0);
    kadai.castShadow = true;
    kadaiGroup.add(kadai);

    [-1.48, 1.48].forEach((xPos, idx) => {
      const handleLoopGeo = new THREE.TorusGeometry(0.2, 0.035, 12, 24);
      disposables.push(handleLoopGeo);
      const handleLoop = new THREE.Mesh(handleLoopGeo, brassMat);
      handleLoop.position.set(xPos, 0.52, 0);
      handleLoop.rotation.y = idx === 0 ? -Math.PI / 2 : Math.PI / 2;
      kadaiGroup.add(handleLoop);
    });
    rootGroup.add(kadaiGroup);

    const makhaniGeo = new THREE.CircleGeometry(1.24, 32);
    disposables.push(makhaniGeo);
    const makhaniSurface = new THREE.Mesh(makhaniGeo, makhaniMat);
    makhaniSurface.rotation.x = -Math.PI / 2;
    makhaniSurface.position.set(0, 0.34, 0);
    rootGroup.add(makhaniSurface);

    const creamCurve = new THREE.TorusGeometry(0.58, 0.038, 12, 32);
    const creamMat = new THREE.MeshStandardMaterial({
      color: 0xfffbeb,
      roughness: 0.15,
      metalness: 0.05
    });
    disposables.push(creamCurve, creamMat);
    const creamRibbon = new THREE.Mesh(creamCurve, creamMat);
    creamRibbon.rotation.x = Math.PI / 2;
    creamRibbon.position.set(0, 0.35, 0);
    rootGroup.add(creamRibbon);

    const paneerCubes: { mesh: THREE.Mesh; targetPos: THREE.Vector3; delay: number }[] = [];
    const paneerTargets = [
      new THREE.Vector3(0.38, 0.38, 0.35),
      new THREE.Vector3(-0.35, 0.38, 0.38),
      new THREE.Vector3(0.0, 0.38, -0.42),
      new THREE.Vector3(-0.42, 0.38, -0.28),
      new THREE.Vector3(0.42, 0.38, -0.25),
      new THREE.Vector3(-0.15, 0.38, 0.12),
      new THREE.Vector3(0.22, 0.38, -0.05)
    ];

    paneerTargets.forEach((tPos, idx) => {
      const cubeGeo = new THREE.BoxGeometry(0.26, 0.26, 0.26);
      disposables.push(cubeGeo);
      const cube = new THREE.Mesh(cubeGeo, paneerMat);
      cube.castShadow = true;
      rootGroup.add(cube);
      paneerCubes.push({
        mesh: cube,
        targetPos: tPos,
        delay: idx * 0.12
      });
    });

    const steam = createSteamSystem(14, new THREE.Vector3(0, 0.48, 0));
    rootGroup.add(steam.group);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      const cycle = (elapsed * 0.35) % 1;

      paneerCubes.forEach((item) => {
        const pCycle = Math.max(0, Math.min(1.0, (cycle - item.delay) / 0.28));
        if (pCycle <= 0) {
          item.mesh.position.set(item.targetPos.x, 1.8, item.targetPos.z);
          item.mesh.visible = false;
        } else if (pCycle < 1.0) {
          item.mesh.visible = true;
          const y = 1.8 + (item.targetPos.y - 1.8) * Math.sin(pCycle * Math.PI * 0.5);
          item.mesh.position.set(item.targetPos.x, y, item.targetPos.z);
          item.mesh.rotation.y = pCycle * Math.PI;
        } else {
          item.mesh.visible = true;
          item.mesh.position.set(
            item.targetPos.x,
            item.targetPos.y + Math.sin(elapsed * 3.5 + item.delay * 8) * 0.012,
            item.targetPos.z
          );
        }
      });

      creamRibbon.rotation.z = elapsed * 0.45;
      creamRibbon.scale.setScalar(0.95 + Math.sin(elapsed * 2) * 0.05);

      steam.update(elapsed);
      kitchenBase.updateFlame?.(elapsed);
    };
  }

  // =============================================================
  // COOK MEAT SCENE (cook_meat)
  // Handi on active flame, searing marinated spiced meat cuts with whole spices and sizzling oil
  // =============================================================
  else if (actionId === 'cook_meat') {
    const handiGeo = new THREE.CylinderGeometry(1.22, 1.4, 1.15, 32);
    disposables.push(handiGeo);
    const handi = new THREE.Mesh(handiGeo, copperMat);
    handi.position.set(0, 0.58, 0);
    handi.castShadow = true;
    rootGroup.add(handi);

    const rimGeo = new THREE.TorusGeometry(1.24, 0.065, 16, 32);
    disposables.push(rimGeo);
    const rim = new THREE.Mesh(rimGeo, brassMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(0, 1.15, 0);
    rootGroup.add(rim);

    const baseGeo = new THREE.CircleGeometry(1.15, 32);
    const meatBaseMat = new THREE.MeshStandardMaterial({
      map: getCurryTexture(),
      roughness: 0.4,
      color: 0x7f1d1d
    });
    disposables.push(baseGeo, meatBaseMat);
    const baseMesh = new THREE.Mesh(baseGeo, meatBaseMat);
    baseMesh.rotation.x = -Math.PI / 2;
    baseMesh.position.set(0, 0.45, 0);
    rootGroup.add(baseMesh);

    const meatChunks: THREE.Mesh[] = [];
    for (let m = 0; m < 7; m++) {
      const mGeo = new THREE.DodecahedronGeometry(0.22, 1);
      disposables.push(mGeo);
      const chunk = new THREE.Mesh(mGeo, chickenMat);
      const angle = (m / 7) * Math.PI * 2;
      chunk.position.set(Math.cos(angle) * 0.55, 0.48, Math.sin(angle) * 0.55);
      chunk.scale.set(1.2, 0.8, 1.1);
      chunk.castShadow = true;
      rootGroup.add(chunk);
      meatChunks.push(chunk);
    }

    const spatGroup = new THREE.Group();
    const sBarGeo = new THREE.CylinderGeometry(0.025, 0.03, 1.4, 12);
    disposables.push(sBarGeo);
    const sBar = new THREE.Mesh(sBarGeo, woodMat);
    sBar.rotation.z = Math.PI / 3.2;
    sBar.position.set(-0.45, 0.52, 0);
    spatGroup.add(sBar);
    spatGroup.position.set(0.4, 0.65, 0);
    rootGroup.add(spatGroup);

    const steam = createSteamSystem(18, new THREE.Vector3(0, 0.95, 0));
    rootGroup.add(steam.group);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      meatChunks.forEach((chunk, idx) => {
        chunk.position.y = 0.48 + Math.sin(elapsed * 6 + idx) * 0.015;
      });

      spatGroup.position.x = Math.cos(elapsed * 2.5) * 0.35;
      spatGroup.position.z = Math.sin(elapsed * 2.5) * 0.35;
      spatGroup.rotation.y = elapsed * 2.5;

      steam.update(elapsed);
      kitchenBase.updateFlame?.(elapsed);
    };
  }

  // =============================================================
  // PREPARE BATTER SCENE (prepare_batter)
  // Ceramic mixing bowl, thick airy fermented batter, wire balloon whisk churning smooth ripples
  // =============================================================
  else if (actionId === 'prepare_batter') {
    const bowlGeo = new THREE.CylinderGeometry(1.35, 0.85, 1.0, 32);
    disposables.push(bowlGeo);
    const bowl = new THREE.Mesh(bowlGeo, ceramicMat);
    bowl.position.set(0, 0.5, 0);
    bowl.castShadow = true;
    rootGroup.add(bowl);

    const batterGeo = new THREE.CircleGeometry(1.22, 32);
    disposables.push(batterGeo);
    const batter = new THREE.Mesh(batterGeo, idliMat);
    batter.rotation.x = -Math.PI / 2;
    batter.position.set(0, 0.85, 0);
    rootGroup.add(batter);

    const whiskGroup = new THREE.Group();
    whiskGroup.position.set(0, 1.1, 0);

    const wHandleGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.75, 12);
    disposables.push(wHandleGeo);
    const wHandle = new THREE.Mesh(wHandleGeo, brushedSteelMat);
    wHandle.position.set(0, 0.55, 0);
    whiskGroup.add(wHandle);

    for (let w = 0; w < 6; w++) {
      const wireGeo = new THREE.TorusGeometry(0.18, 0.012, 8, 24);
      disposables.push(wireGeo);
      const wire = new THREE.Mesh(wireGeo, polishedChromeMat);
      wire.rotation.y = (w / 6) * Math.PI;
      wire.scale.set(1.0, 1.6, 1.0);
      whiskGroup.add(wire);
    }
    rootGroup.add(whiskGroup);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      whiskGroup.position.x = Math.cos(elapsed * 4.5) * 0.35;
      whiskGroup.position.z = Math.sin(elapsed * 4.5) * 0.35;
      whiskGroup.rotation.y = elapsed * 8.0;
      whiskGroup.rotation.z = Math.sin(elapsed * 4.5) * 0.2;

      batter.scale.setScalar(0.98 + Math.sin(elapsed * 4.5) * 0.025);
    };
  }

  // =============================================================
  // SIMMER CURRY SCENE (simmer_curry)
  // Deep kadai on stove with active flame, rich spiced curry with popping simmer bubbles & aromatic steam
  // =============================================================
  else if (actionId === 'simmer_curry') {
    const kadaiGeo = new THREE.SphereGeometry(1.45, 36, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2.1);
    disposables.push(kadaiGeo);
    const kadai = new THREE.Mesh(kadaiGeo, darkCastIronMat);
    kadai.rotation.x = Math.PI;
    kadai.position.set(0, 0.62, 0);
    kadai.castShadow = true;
    rootGroup.add(kadai);

    [-1.48, 1.48].forEach((xPos, idx) => {
      const handleLoopGeo = new THREE.TorusGeometry(0.2, 0.035, 12, 24);
      disposables.push(handleLoopGeo);
      const handleLoop = new THREE.Mesh(handleLoopGeo, brassMat);
      handleLoop.position.set(xPos, 0.52, 0);
      handleLoop.rotation.y = idx === 0 ? -Math.PI / 2 : Math.PI / 2;
      rootGroup.add(handleLoop);
    });

    const currySurfaceGeo = new THREE.CircleGeometry(1.24, 32);
    const curryMat = new THREE.MeshStandardMaterial({
      map: getCurryTexture(),
      roughness: 0.36,
      color: 0x9a3412
    });
    disposables.push(currySurfaceGeo, curryMat);
    const currySurface = new THREE.Mesh(currySurfaceGeo, curryMat);
    currySurface.rotation.x = -Math.PI / 2;
    currySurface.position.set(0, 0.36, 0);
    rootGroup.add(currySurface);

    const bubbles: { mesh: THREE.Mesh; phase: number; basePos: THREE.Vector3 }[] = [];
    const bubbleGeo = new THREE.SphereGeometry(0.08, 12, 12, 0, Math.PI * 2, 0, Math.PI / 2);
    const bubbleMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.25,
      metalness: 0.1
    });
    disposables.push(bubbleGeo, bubbleMat);

    for (let b = 0; b < 8; b++) {
      const bMesh = new THREE.Mesh(bubbleGeo, bubbleMat);
      const angle = (b / 8) * Math.PI * 2;
      const radius = 0.25 + (b % 3) * 0.28;
      const bPos = new THREE.Vector3(Math.cos(angle) * radius, 0.36, Math.sin(angle) * radius);
      bMesh.position.copy(bPos);
      rootGroup.add(bMesh);
      bubbles.push({ mesh: bMesh, phase: (b / 8) * Math.PI * 2, basePos: bPos });
    }

    const steam = createSteamSystem(16, new THREE.Vector3(0, 0.55, 0));
    rootGroup.add(steam.group);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      bubbles.forEach((b) => {
        const cycle = ((elapsed * 2.2 + b.phase) % (Math.PI * 2));
        const scale = Math.max(0.1, Math.sin(cycle));
        b.mesh.scale.set(scale, scale * 0.8, scale);
      });

      steam.update(elapsed);
      kitchenBase.updateFlame?.(elapsed);
    };
  }

  // =============================================================
  // 13. LAYER BIRYANI SCENE
  // Royal copper handi, alternating layers of masala, basmati rice,
  // saffron rice, caramelized fried onions and fresh mint
  // =============================================================
  else if (actionId === 'layer_biryani') {
    const handiGeo = new THREE.CylinderGeometry(1.18, 1.38, 1.25, 32);
    disposables.push(handiGeo);
    const handi = new THREE.Mesh(handiGeo, copperMat);
    handi.position.set(0, 0.62, 0);
    handi.castShadow = true;
    rootGroup.add(handi);

    const rimGeo = new THREE.TorusGeometry(1.22, 0.08, 16, 32);
    disposables.push(rimGeo);
    const rim = new THREE.Mesh(rimGeo, brassMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(0, 1.25, 0);
    rootGroup.add(rim);

    // Bottom Masala Layer
    const masalaMat = new THREE.MeshStandardMaterial({
      map: getCurryTexture(),
      color: 0x991b1b,
      roughness: 0.42
    });
    disposables.push(masalaMat);
    const masalaLayer = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 0.26, 24), masalaMat);
    masalaLayer.position.set(0, 0.42, 0);
    rootGroup.add(masalaLayer);

    // Middle Rice Layer (Fluffy white basmati with authentic long-grain texture)
    const riceMat = new THREE.MeshStandardMaterial({
      map: getBiryaniRiceTexture(),
      color: 0xfffbeb,
      roughness: 0.58
    });
    disposables.push(riceMat);
    const riceLayer = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.26, 24), riceMat);
    riceLayer.position.set(0, 0.68, 0);
    rootGroup.add(riceLayer);

    // Top Layer (Saffron infused golden basmati)
    const saffronRiceMat = new THREE.MeshStandardMaterial({
      map: getBiryaniRiceTexture(),
      color: 0xfbbf24,
      roughness: 0.55
    });
    disposables.push(saffronRiceMat);
    const saffronLayer = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.08, 0.26, 24), saffronRiceMat);
    saffronLayer.position.set(0, 0.94, 0);
    rootGroup.add(saffronLayer);

    // Fried onion & mint sprig toppings
    const onionMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.7 });
    const mintMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.5 });
    disposables.push(onionMat, mintMat);

    const toppingsGroup = new THREE.Group();
    for (let i = 0; i < 16; i++) {
      const onion = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.025, 0.045), onionMat);
      onion.position.set((Math.random() - 0.5) * 1.4, 1.08, (Math.random() - 0.5) * 1.4);
      onion.rotation.y = Math.random() * Math.PI;
      toppingsGroup.add(onion);
    }
    for (let i = 0; i < 5; i++) {
      const mint = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), mintMat);
      mint.position.set((Math.random() - 0.5) * 1.1, 1.09, (Math.random() - 0.5) * 1.1);
      toppingsGroup.add(mint);
    }
    rootGroup.add(toppingsGroup);

    const steam = createSteamSystem(12, new THREE.Vector3(0, 1.2, 0));
    rootGroup.add(steam.group);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      saffronLayer.position.y = 0.94 + Math.sin(elapsed * 2.5) * 0.015;
      steam.update(elapsed);
      kitchenBase.updateFlame?.(elapsed);
    };
  }

  // =============================================================
  // 14. COVER POT (DUM COOK) SCENE
  // Royal handi with dough rope seal, heavy brass dome lid locking tight
  // =============================================================
  else if (actionId === 'cover_pot') {
    const handiGeo = new THREE.CylinderGeometry(1.18, 1.38, 1.25, 32);
    disposables.push(handiGeo);
    const handi = new THREE.Mesh(handiGeo, brassMat);
    handi.position.set(0, 0.62, 0);
    handi.castShadow = true;
    rootGroup.add(handi);

    // Dough seal ring around rim (Dum Pukht seal)
    const doughSealGeo = new THREE.TorusGeometry(1.2, 0.08, 16, 32);
    const doughMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.8 });
    disposables.push(doughSealGeo, doughMat);
    const doughSeal = new THREE.Mesh(doughSealGeo, doughMat);
    doughSeal.rotation.x = Math.PI / 2;
    doughSeal.position.set(0, 1.24, 0);
    rootGroup.add(doughSeal);

    // Heavy Brass Dome Lid
    const lidGroup = new THREE.Group();
    const domeGeo = new THREE.SphereGeometry(1.24, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2.2);
    disposables.push(domeGeo);
    const dome = new THREE.Mesh(domeGeo, brassMat);
    dome.castShadow = true;
    lidGroup.add(dome);

    const finialGeo = new THREE.SphereGeometry(0.14, 16, 16);
    disposables.push(finialGeo);
    const finial = new THREE.Mesh(finialGeo, polishedChromeMat);
    finial.position.set(0, 0.74, 0);
    lidGroup.add(finial);

    lidGroup.position.set(0, 1.85, 0);
    rootGroup.add(lidGroup);

    const steam = createSteamSystem(8, new THREE.Vector3(0, 1.3, 0));
    rootGroup.add(steam.group);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      const cycle = ((elapsed * 0.4) % 1);
      if (cycle < 0.6) {
        const t = cycle / 0.6;
        lidGroup.position.y = 1.85 - t * 0.6;
        lidGroup.rotation.z = (1 - t) * 0.15;
      } else {
        lidGroup.position.y = 1.25;
        lidGroup.rotation.z = 0;
      }
      steam.update(elapsed);
      kitchenBase.updateFlame?.(elapsed);
    };
  }

  // =============================================================
  // 15. GARNISH DISH SCENE
  // Fine porcelain serving bowl, shower of fresh herbs and fried onions
  // =============================================================
  else if (actionId === 'garnish_dish') {
    const bowlGeo = new THREE.CylinderGeometry(1.25, 0.85, 0.52, 32);
    disposables.push(bowlGeo);
    const bowl = new THREE.Mesh(bowlGeo, ceramicMat);
    bowl.position.set(0, 0.3, 0);
    bowl.castShadow = true;
    rootGroup.add(bowl);

    const foodGeo = new THREE.CircleGeometry(1.1, 32);
    const foodMat = new THREE.MeshStandardMaterial({
      map: getCurryTexture(),
      roughness: 0.38
    });
    disposables.push(foodGeo, foodMat);
    const food = new THREE.Mesh(foodGeo, foodMat);
    food.rotation.x = -Math.PI / 2;
    food.position.set(0, 0.48, 0);
    rootGroup.add(food);

    // Falling fresh coriander/mint leaves
    const leafGeo = new THREE.PlaneGeometry(0.09, 0.13);
    const leafMat = new THREE.MeshStandardMaterial({
      color: 0x16a34a,
      roughness: 0.48,
      side: THREE.DoubleSide
    });
    disposables.push(leafGeo, leafMat);
    const leaves: { mesh: THREE.Mesh; seedX: number; seedZ: number; speed: number; rotSpeed: number }[] = [];
    for (let i = 0; i < 22; i++) {
      const leaf = new THREE.Mesh(leafGeo, leafMat);
      const seedX = (Math.random() - 0.5) * 1.5;
      const seedZ = (Math.random() - 0.5) * 1.5;
      leaf.position.set(seedX, 1.45, seedZ);
      rootGroup.add(leaf);
      leaves.push({
        mesh: leaf,
        seedX,
        seedZ,
        speed: 0.85 + Math.random() * 0.6,
        rotSpeed: (Math.random() - 0.5) * 5
      });
    }

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      leaves.forEach((lf, idx) => {
        const cycle = ((elapsed * lf.speed + idx * 0.15) % 1);
        lf.mesh.position.y = 1.45 - cycle * 0.96;
        lf.mesh.position.x = lf.seedX + Math.sin(elapsed * 2 + idx) * 0.1;
        lf.mesh.position.z = lf.seedZ + Math.cos(elapsed * 2 + idx) * 0.1;
        lf.mesh.rotation.x = elapsed * lf.rotSpeed;
        lf.mesh.rotation.y = elapsed * lf.rotSpeed;
      });
    };
  }

  // =============================================================
  // 16. PLATE DISH & SERVE HOT SCENE
  // Wide fine ceramic platter, artfully plated warm delicacy,
  // silver dessert spoon, delicate aromatic steam
  // =============================================================
  else if (actionId === 'plate_dish') {
    const plateGeo = new THREE.CylinderGeometry(1.45, 1.15, 0.15, 32);
    disposables.push(plateGeo);
    const plate = new THREE.Mesh(plateGeo, ceramicMat);
    plate.position.set(0, 0.14, 0);
    plate.castShadow = true;
    rootGroup.add(plate);

    // Warm food mound
    const foodGeo = new THREE.SphereGeometry(0.85, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2.2);
    const foodMat = new THREE.MeshStandardMaterial({
      map: getCurryTexture(),
      roughness: 0.42
    });
    disposables.push(foodGeo, foodMat);
    const food = new THREE.Mesh(foodGeo, foodMat);
    food.position.set(0, 0.2, 0);
    rootGroup.add(food);

    // Fresh herb sprig on top
    const herbMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.5 });
    disposables.push(herbMat);
    const herb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), herbMat);
    herb.position.set(0, 1.0, 0);
    rootGroup.add(herb);

    // Silver dessert spoon resting on the plate
    const spoonGroup = new THREE.Group();
    spoonGroup.position.set(0.98, 0.24, 0.4);
    spoonGroup.rotation.y = -0.5;
    const sBowl = new THREE.Mesh(
      new THREE.SphereGeometry(0.15, 12, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      polishedChromeMat
    );
    sBowl.rotation.x = Math.PI;
    spoonGroup.add(sBowl);
    const sHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.85, 12), polishedChromeMat);
    sHandle.rotation.z = Math.PI / 2.2;
    sHandle.position.set(0.4, 0.08, 0);
    spoonGroup.add(sHandle);
    rootGroup.add(spoonGroup);

    const steam = createSteamSystem(12, new THREE.Vector3(0, 0.95, 0));
    rootGroup.add(steam.group);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      food.scale.y = 1.0 + Math.sin(elapsed * 2.2) * 0.018;
      steam.update(elapsed);
    };
  }

  // =============================================================
  // 17. GENERAL COOK FALLBACK SCENE (cook_general)
  // Sauté pan, simmering sauce, gentle heat & rising steam
  // =============================================================
  else {
    const panGeo = new THREE.CylinderGeometry(1.3, 1.1, 0.44, 32);
    disposables.push(panGeo);
    const pan = new THREE.Mesh(panGeo, brushedSteelMat);
    pan.position.set(0, 0.24, 0);
    pan.castShadow = true;
    rootGroup.add(pan);

    const gravyGeo = new THREE.CircleGeometry(1.15, 32);
    const gravyMat = new THREE.MeshStandardMaterial({
      map: getCurryTexture(),
      roughness: 0.38
    });
    disposables.push(gravyGeo, gravyMat);
    const gravy = new THREE.Mesh(gravyGeo, gravyMat);
    gravy.rotation.x = -Math.PI / 2;
    gravy.position.set(0, 0.42, 0);
    rootGroup.add(gravy);

    const steam = createSteamSystem(12, new THREE.Vector3(0, 0.48, 0));
    rootGroup.add(steam.group);

    updateFn = (elapsed, _delta, isPlaying) => {
      if (!isPlaying) return;
      gravy.rotation.z = elapsed * 0.22;
      steam.update(elapsed);
      kitchenBase.updateFlame?.(elapsed);
    };
  }

  return {
    rootGroup,
    update: updateFn,
    dispose: () => {
      disposables.forEach((item) => {
        if ('dispose' in item) item.dispose();
      });
      rootGroup.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          if (child.geometry) child.geometry.dispose();
          if (Array.isArray(child.material)) {
            child.material.forEach((m) => m.dispose());
          } else if (child.material) {
            child.material.dispose();
          }
        }
      });
    }
  };
}

import * as THREE from 'three';

// Cache generated procedural textures to avoid recreating them
const textureCache: Record<string, THREE.CanvasTexture> = {};

/**
 * Creates a rich procedural acacia / teak wood grain texture.
 */
export function getWoodTexture(): THREE.CanvasTexture {
  if (textureCache['wood']) return textureCache['wood'];

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Warm amber-honey wood base
  ctx.fillStyle = '#b7743d';
  ctx.fillRect(0, 0, 512, 512);

  // Soft wavy grain lines
  for (let y = 0; y < 512; y += 2) {
    const wave = Math.sin(y * 0.05) * 8 + Math.cos(y * 0.02) * 4;
    const darkness = Math.sin((y + wave) * 0.06) * 0.18 + (Math.random() - 0.5) * 0.06;
    ctx.fillStyle = darkness > 0 
      ? `rgba(110, 52, 16, ${darkness})` 
      : `rgba(225, 172, 115, ${-darkness * 0.8})`;
    ctx.fillRect(0, y, 512, 2);
  }

  // Fine organic wood fibers & annual ring streaks
  for (let i = 0; i < 350; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const w = 40 + Math.random() * 180;
    ctx.fillStyle = Math.random() > 0.4 ? 'rgba(78, 36, 10, 0.08)' : 'rgba(250, 210, 160, 0.07)';
    ctx.fillRect(x, y, w, 1.2);
  }

  // Subtle end-grain pore flecks
  for (let i = 0; i < 200; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = 'rgba(60, 28, 8, 0.12)';
    ctx.fillRect(x, y, 1.5, 1.5);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  textureCache['wood'] = texture;
  return texture;
}

/**
 * Creates a luxurious Italian Calacatta / Carrara marble countertop texture.
 */
export function getCountertopTexture(): THREE.CanvasTexture {
  if (textureCache['countertop']) return textureCache['countertop'];

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Warm cream stone base
  ctx.fillStyle = '#faf7f2';
  ctx.fillRect(0, 0, 512, 512);

  // Soft clouded mineral undertones
  for (let i = 0; i < 450; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 10 + Math.random() * 45;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(228, 221, 210, 0.28)' : 'rgba(242, 238, 230, 0.4)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Elegant golden-grey marble veins
  const drawVein = (startX: number, startY: number, strokeStyle: string, width: number) => {
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    let cx = startX;
    let cy = startY;
    ctx.moveTo(cx, cy);
    while (cy < 512 && cx < 512 && cx > 0) {
      cy += 12 + Math.random() * 25;
      cx += (Math.random() - 0.45) * 35;
      ctx.lineTo(cx, cy);
    }
    ctx.stroke();
  };

  // Primary dramatic veins
  for (let i = 0; i < 4; i++) {
    drawVein(Math.random() * 512, 0, 'rgba(150, 140, 130, 0.22)', 2.0);
  }
  // Delicate hairline veins with golden amber tint
  for (let i = 0; i < 6; i++) {
    drawVein(Math.random() * 512, 0, 'rgba(180, 155, 120, 0.15)', 1.0);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  textureCache['countertop'] = texture;
  return texture;
}

/**
 * Creates brushed stainless steel texture with subtle linear micro-grooves.
 */
export function getStainlessSteelTexture(): THREE.CanvasTexture {
  if (textureCache['steel']) return textureCache['steel'];

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Neutral silver base
  ctx.fillStyle = '#e2e4e8';
  ctx.fillRect(0, 0, 512, 512);

  // Micro brushed striations across x-axis
  for (let y = 0; y < 512; y += 1) {
    const brightness = (Math.random() - 0.5) * 0.18;
    ctx.fillStyle = brightness > 0 
      ? `rgba(255, 255, 255, ${brightness})` 
      : `rgba(140, 145, 155, ${-brightness})`;
    ctx.fillRect(0, y, 512, 1);
  }

  // Subtle directional specular gradient
  const grad = ctx.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.15)');
  grad.addColorStop(0.3, 'rgba(200, 205, 215, 0.05)');
  grad.addColorStop(0.6, 'rgba(255, 255, 255, 0.25)');
  grad.addColorStop(1, 'rgba(210, 215, 225, 0.1)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  textureCache['steel'] = texture;
  return texture;
}

/**
 * Creates cast iron stippled / micro-roughness texture.
 */
export function getCastIronTexture(): THREE.CanvasTexture {
  if (textureCache['castiron']) return textureCache['castiron'];

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#1c1f22';
  ctx.fillRect(0, 0, 256, 256);

  // Micro-stippling noise
  for (let i = 0; i < 3000; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const shade = Math.random() * 0.15;
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(255, 255, 255, ${shade})` : `rgba(0, 0, 0, ${shade})`;
    ctx.fillRect(x, y, 1.5, 1.5);
  }

  const texture = new THREE.CanvasTexture(canvas);
  textureCache['castiron'] = texture;
  return texture;
}

/**
 * Creates soft radial steam particle texture.
 */
export function getSteamTexture(): THREE.CanvasTexture {
  if (textureCache['steam']) return textureCache['steam'];

  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 0.7)');
  gradient.addColorStop(0.35, 'rgba(240, 248, 255, 0.35)');
  gradient.addColorStop(0.75, 'rgba(230, 242, 255, 0.08)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);

  const texture = new THREE.CanvasTexture(canvas);
  textureCache['steam'] = texture;
  return texture;
}

/**
 * Creates a rich Indian curry / masala gravy texture with ghee swirls and spice specks.
 */
export function getCurryTexture(): THREE.CanvasTexture {
  if (textureCache['curry']) return textureCache['curry'];

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Deep rich tomato-onion-turmeric masala gravy
  ctx.fillStyle = '#b93815';
  ctx.fillRect(0, 0, 256, 256);

  // Golden ghee / oil separation swirls
  for (let i = 0; i < 90; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const r = 6 + Math.random() * 26;
    ctx.fillStyle = 'rgba(245, 158, 11, 0.32)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Toasted spices, chili flakes & coriander flecks
  for (let i = 0; i < 200; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    ctx.fillStyle = Math.random() > 0.4 ? 'rgba(67, 10, 4, 0.5)' : 'rgba(254, 215, 170, 0.4)';
    ctx.fillRect(x, y, 2.2, 2.2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  textureCache['curry'] = texture;
  return texture;
}

/**
 * Creates a cooked roti surface texture with golden brown roasting blister spots.
 */
export function getRotiTexture(): THREE.CanvasTexture {
  if (textureCache['roti']) return textureCache['roti'];

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Pliable whole wheat dough base
  ctx.fillStyle = '#f6d89b';
  ctx.fillRect(0, 0, 256, 256);

  // Soft flour dusting
  for (let i = 0; i < 350; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    ctx.fillStyle = 'rgba(255, 252, 245, 0.28)';
    ctx.fillRect(x, y, 3, 3);
  }

  // Golden roasted blister spots (tandoor / tawa spots)
  for (let i = 0; i < 35; i++) {
    const x = 25 + Math.random() * 206;
    const y = 25 + Math.random() * 206;
    const r = 4 + Math.random() * 14;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, 'rgba(100, 42, 10, 0.88)');
    grad.addColorStop(0.65, 'rgba(180, 83, 9, 0.6)');
    grad.addColorStop(1, 'rgba(246, 216, 155, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  textureCache['roti'] = texture;
  return texture;
}

/**
 * Creates golden crispy dosa crepe texture with porous browned lattice and golden ghee gloss.
 */
export function getDosaTexture(): THREE.CanvasTexture {
  if (textureCache['dosa']) return textureCache['dosa'];

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Golden batter base
  ctx.fillStyle = '#fce4a6';
  ctx.fillRect(0, 0, 512, 512);

  // Concentric spiral browning rings from ladle spreading
  for (let r = 30; r < 240; r += 16) {
    ctx.strokeStyle = 'rgba(180, 83, 9, 0.22)';
    ctx.lineWidth = 4 + Math.random() * 4;
    ctx.beginPath();
    ctx.arc(256, 256, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Crisp golden roasted patches
  for (let i = 0; i < 180; i++) {
    const angle = Math.random() * Math.PI * 2;
    const dist = 30 + Math.random() * 210;
    const x = 256 + Math.cos(angle) * dist;
    const y = 256 + Math.sin(angle) * dist;
    const radius = 3 + Math.random() * 12;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
    grad.addColorStop(0, 'rgba(120, 53, 15, 0.7)');
    grad.addColorStop(0.7, 'rgba(217, 119, 6, 0.45)');
    grad.addColorStop(1, 'rgba(252, 228, 166, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  // Glistening ghee dots
  for (let i = 0; i < 60; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = 'rgba(255, 230, 150, 0.6)';
    ctx.beginPath();
    ctx.arc(x, y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  textureCache['dosa'] = texture;
  return texture;
}

/**
 * Creates subtle kitchen backsplash subway tile texture.
 */
export function getTileTexture(): THREE.CanvasTexture {
  if (textureCache['tile']) return textureCache['tile'];

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Warm cream glazed ceramic
  ctx.fillStyle = '#f4f0eb';
  ctx.fillRect(0, 0, 512, 512);

  // Subway tile grid (brick pattern)
  ctx.strokeStyle = 'rgba(190, 180, 170, 0.45)';
  ctx.lineWidth = 3;

  const tileH = 64;
  const tileW = 128;

  for (let y = 0; y <= 512; y += tileH) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();

    const row = Math.floor(y / tileH);
    const offsetX = (row % 2 === 0) ? 0 : tileW / 2;
    for (let x = offsetX; x <= 512; x += tileW) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + tileH);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  textureCache['tile'] = texture;
  return texture;
}

/**
 * Creates soft velvety white paneer texture with delicate micro-pores.
 */
export function getPaneerTexture(): THREE.CanvasTexture {
  if (textureCache['paneer']) return textureCache['paneer'];

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Fresh milk-curd ivory base
  ctx.fillStyle = '#fdfbf7';
  ctx.fillRect(0, 0, 256, 256);

  // Micro-pores and curd grain
  for (let i = 0; i < 400; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const r = 1 + Math.random() * 2.5;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(235, 230, 220, 0.5)' : 'rgba(255, 255, 255, 0.7)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft cream texture folds
  for (let i = 0; i < 30; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    ctx.strokeStyle = 'rgba(225, 218, 205, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() - 0.5) * 20, y + (Math.random() - 0.5) * 20);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  textureCache['paneer'] = texture;
  return texture;
}

/**
 * Creates realistic seasoned poultry texture with aromatic spice rub and golden roasted edges.
 */
export function getChickenTexture(): THREE.CanvasTexture {
  if (textureCache['chicken']) return textureCache['chicken'];

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Tender cooked chicken base with spice undertone
  ctx.fillStyle = '#e8ba87';
  ctx.fillRect(0, 0, 256, 256);

  // Muscle fiber striations
  for (let y = 0; y < 256; y += 3) {
    const darkness = Math.sin(y * 0.1) * 0.15 + (Math.random() - 0.5) * 0.1;
    ctx.fillStyle = darkness > 0
      ? `rgba(180, 110, 50, ${darkness})`
      : `rgba(250, 215, 180, ${-darkness * 0.6})`;
    ctx.fillRect(0, y, 256, 2);
  }

  // Golden-brown roasted / seared crust spots
  for (let i = 0; i < 80; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const r = 2 + Math.random() * 8;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, 'rgba(140, 55, 15, 0.7)');
    grad.addColorStop(0.6, 'rgba(195, 95, 30, 0.4)');
    grad.addColorStop(1, 'rgba(232, 186, 135, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Spices speckling (red chili & black pepper specks)
  for (let i = 0; i < 120; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    ctx.fillStyle = Math.random() > 0.4 ? 'rgba(185, 28, 28, 0.6)' : 'rgba(30, 20, 15, 0.5)';
    ctx.fillRect(x, y, 1.5, 1.5);
  }

  const texture = new THREE.CanvasTexture(canvas);
  textureCache['chicken'] = texture;
  return texture;
}

/**
 * Creates soft, aerated pillowy white steamed idli texture with natural micro-crevices.
 */
export function getIdliTexture(): THREE.CanvasTexture {
  if (textureCache['idli']) return textureCache['idli'];

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Pure pristine pearl white
  ctx.fillStyle = '#faf9f5';
  ctx.fillRect(0, 0, 256, 256);

  // Aerated micro-cavities from fermentation
  for (let i = 0; i < 450; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const r = 0.8 + Math.random() * 2.2;
    ctx.fillStyle = Math.random() > 0.4 ? 'rgba(215, 210, 200, 0.45)' : 'rgba(240, 235, 225, 0.6)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Gentle soft shaded curves
  for (let i = 0; i < 20; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    ctx.strokeStyle = 'rgba(220, 215, 205, 0.25)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(x, y, 10 + Math.random() * 20, 0, Math.PI);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  textureCache['idli'] = texture;
  return texture;
}

/**
 * Creates authentic saffron-infused long grain basmati biryani rice texture
 * with marbled orange-yellow and white rice, fried onions (birista) and fresh mint flecks.
 */
export function getBiryaniRiceTexture(): THREE.CanvasTexture {
  if (textureCache['biryani_rice']) return textureCache['biryani_rice'];

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Rice bed with rich ghee & saffron tones
  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(0, 0, 512, 512);

  // Draw hundreds of slender basmati rice grains (white & saffron yellow)
  for (let i = 0; i < 750; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const angle = Math.random() * Math.PI;
    const length = 12 + Math.random() * 14;
    const isSaffron = Math.random() > 0.45;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = isSaffron ? '#f59e0b' : '#ffffff';
    ctx.shadowColor = 'rgba(146, 64, 14, 0.25)';
    ctx.shadowBlur = 2;

    ctx.beginPath();
    ctx.ellipse(0, 0, length / 2, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Golden-brown fried onion shreds (birista)
  for (let i = 0; i < 110; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const angle = Math.random() * Math.PI;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 1.8 + Math.random() * 1.5;
    ctx.beginPath();
    ctx.moveTo(-10, 0);
    ctx.quadraticCurveTo(0, (Math.random() - 0.5) * 6, 12, 0);
    ctx.stroke();
    ctx.restore();
  }

  // Fresh green mint and coriander leaf flecks
  for (let i = 0; i < 90; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = Math.random() > 0.5 ? '#15803d' : '#16a34a';
    ctx.beginPath();
    ctx.ellipse(x, y, 3 + Math.random() * 3, 1.8, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  textureCache['biryani_rice'] = texture;
  return texture;
}

/**
 * Creates rich orange-red velvety makhani / butter masala gravy texture with butter sheen.
 */
export function getMakhaniGravyTexture(): THREE.CanvasTexture {
  if (textureCache['makhani']) return textureCache['makhani'];

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Velvety makhani tomato-butter base
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(0, 0, 512, 512);

  // Rich orange-red cashew-butter swirls
  for (let i = 0; i < 60; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 25 + Math.random() * 70;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, 'rgba(234, 88, 12, 0.7)');
    grad.addColorStop(0.6, 'rgba(194, 65, 12, 0.4)');
    grad.addColorStop(1, 'rgba(220, 38, 38, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cream swirl streams
  for (let i = 0; i < 12; i++) {
    const cx = 256 + (Math.random() - 0.5) * 160;
    const cy = 256 + (Math.random() - 0.5) * 160;
    ctx.strokeStyle = 'rgba(255, 250, 235, 0.75)';
    ctx.lineWidth = 3 + Math.random() * 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy, 30 + i * 8, 0, Math.PI * 1.4);
    ctx.stroke();
  }

  // Glossy butter sheen droplets
  for (let i = 0; i < 80; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = 'rgba(254, 240, 138, 0.65)';
    ctx.beginPath();
    ctx.arc(x, y, 2 + Math.random() * 3, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  textureCache['makhani'] = texture;
  return texture;
}

/**
 * Creates warm polished Indian hammered copper texture for traditional handi & kadai.
 */
export function getCopperTexture(): THREE.CanvasTexture {
  if (textureCache['copper']) return textureCache['copper'];

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Copper metallic base
  ctx.fillStyle = '#b85d34';
  ctx.fillRect(0, 0, 512, 512);

  // Hammered dimple reflections
  for (let y = 0; y < 512; y += 18) {
    for (let x = 0; x < 512; x += 18) {
      const offsetX = (Math.floor(y / 18) % 2 === 0) ? 0 : 9;
      const hx = x + offsetX + (Math.random() - 0.5) * 3;
      const hy = y + (Math.random() - 0.5) * 3;
      const r = 7 + Math.random() * 3;

      const grad = ctx.createRadialGradient(hx - 2, hy - 2, 1, hx, hy, r);
      grad.addColorStop(0, 'rgba(245, 175, 140, 0.6)');
      grad.addColorStop(0.7, 'rgba(160, 70, 35, 0.3)');
      grad.addColorStop(1, 'rgba(100, 40, 20, 0.2)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(hx, hy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  textureCache['copper'] = texture;
  return texture;
}

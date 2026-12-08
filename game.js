import * as THREE from 'three';

// ============================ DATA ============================
const CLASSES = {
  warrior: {
    id: 'warrior', name: 'Warrior', role: 'Melee Physical DPS', weapon: 'Pedang',
    color: 0xc23b2e, swatch: '#c23b2e', icon: '⚔️',
    stats: { hp: 340, mp: 80, atk: 30, matk: 10, def: 13, mdef: 8, critBonus: 0, speed: 6.8 },
    desc: 'HP tebal, damage fisik besar. Petarung garis depan.',
    skills: [
      { name: 'Sword Slash', short: 'Slash', icon: '🗡️', key: '1', mult: 1.50, kind: 'melee', cd: 4, mp: 10, range: 2.8, desc: 'Tebas 150%' },
      { name: 'Rising Blade', short: 'Rising', icon: '⬆️', key: '2', mult: 2.00, kind: 'melee', cd: 7, mp: 14, range: 2.8, desc: 'Tebas naik 200%' },
      { name: 'Whirlwind', short: 'Whirlwind', icon: '🌪️', key: '3', mult: 0.65, kind: 'spin', hits: 5, hitCd: 0.16, cd: 9, mp: 16, range: 3.6, desc: 'Putaran 5×65% (AoE)' },
      { name: 'Battle Cry', short: 'Cry', icon: '📣', key: '4', mult: 0, kind: 'buff', cd: 12, mp: 12, range: 0, desc: '+15% ATK selama 8 dtk' },
      { name: 'Piercing Strike', short: 'Pierce', icon: '🔱', key: '5', mult: 2.80, kind: 'melee', cd: 8, mp: 18, range: 2.8, desc: 'Tusuk 280%' },
      { name: 'Blade Storm', short: 'Storm', icon: '💥', key: '6', mult: 1.00, kind: 'storm', hits: 8, hitCd: 0.2, cd: 45, mp: 50, range: 2.8, desc: 'ULTIMATE 8×100%', ult: true },
    ],
  },
  mage: {
    id: 'mage', name: 'Mage', role: 'Magic DPS', weapon: 'Tongkat',
    color: 0x5b4bc4, swatch: '#5b4bc4', icon: '🔮',
    stats: { hp: 210, mp: 240, atk: 10, matk: 36, def: 6, mdef: 13, critBonus: 0, speed: 6.5 },
    desc: 'Damage sihir besar, HP tipis. Jaga jarak dan ledakkan!',
    skills: [
      { name: 'Fireball', short: 'Fireball', icon: '🔥', key: '1', mult: 2.00, kind: 'projectile', cd: 4, mp: 12, range: 18, desc: 'Bola api 200%' },
      { name: 'Ice Lance', short: 'Ice', icon: '❄️', key: '2', mult: 1.80, kind: 'projectile', cd: 6, mp: 14, range: 18, slow: 0.4, slowDur: 3, desc: 'Es 180% + slow' },
      { name: 'Lightning Chain', short: 'Chain', icon: '⚡', key: '3', mult: 1.10, kind: 'chain', cd: 9, mp: 16, range: 18, desc: 'Petir 4×110% berantai' },
      { name: 'Arcane Shield', short: 'Shield', icon: '🛡️', key: '4', mult: 0, kind: 'shield', cd: 14, mp: 14, range: 0, desc: 'Perisai serap 120 dmg, 8 dtk' },
      { name: 'Meteor', short: 'Meteor', icon: '☄️', key: '5', mult: 3.50, kind: 'aoe', cd: 10, mp: 20, range: 18, radius: 4.5, delay: 0.7, desc: 'Meteor 350% (AoE)' },
      { name: 'Cataclysm', short: 'Cataclysm', icon: '🌋', key: '6', mult: 1.50, kind: 'ult-aoe', hits: 5, hitCd: 0.3, cd: 45, mp: 50, range: 18, radius: 6, desc: 'ULTIMATE 5×150% (AoE besar)', ult: true },
    ],
  },
  archer: {
    id: 'archer', name: 'Archer', role: 'Ranged Physical DPS', weapon: 'Busur',
    color: 0x2e8b57, swatch: '#2e8b57', icon: '🏹',
    stats: { hp: 260, mp: 130, atk: 24, matk: 12, def: 8, mdef: 8, critBonus: 5, speed: 7.6 },
    desc: 'Serangan jarak jauh cepat, crit tinggi. Lincah dan mematikan.',
    skills: [
      { name: 'Quick Shot', short: 'Quick', icon: '🎯', key: '1', mult: 1.30, kind: 'projectile', cd: 3.5, mp: 10, range: 18, desc: 'Tembak cepat 130%' },
      { name: 'Multi Arrow', short: 'Multi', icon: '🏹', key: '2', mult: 0.60, kind: 'fan', hits: 5, cd: 8, mp: 16, range: 18, desc: 'Kipas 5×60%' },
      { name: 'Piercing Arrow', short: 'Pierce', icon: '➶', key: '3', mult: 2.50, kind: 'pierce', cd: 7, mp: 16, range: 18, desc: 'Panah tembus 250%' },
      { name: 'Wind Step', short: 'Wind', icon: '💨', key: '4', mult: 0, kind: 'dash', cd: 10, mp: 12, range: 0, desc: 'Lompat mundur + cepat 3 dtk' },
      { name: 'Hunter Trap', short: 'Trap', icon: '🪤', key: '5', mult: 1.80, kind: 'trap', cd: 12, mp: 14, range: 18, desc: 'Jebakan 180% + root 2 dtk' },
      { name: 'Rain of Arrows', short: 'Rain', icon: '🌧️', key: '6', mult: 0.70, kind: 'rain', hits: 10, hitCd: 0.2, cd: 45, mp: 50, range: 18, radius: 5, desc: 'ULTIMATE 10×70% (AoE)', ult: true },
    ],
  },
};
const CLASS_ORDER = ['warrior', 'mage', 'archer'];
const BASE_ATTR = { STR: 10, AGI: 10, INT: 10, VIT: 10, DEX: 10, WIS: 10, LUK: 10 };
const ARENA_R = 30;
const ENEMY_DEFS = [
  { kind: 'dummy', name: 'Dummy Latihan', lv: 1, hp: 2000, atk: 0, def: 0, mdef: 0, speed: 0, scale: 1, respawn: 3 },
  { kind: 'slime', name: 'Slime', lv: 3, hp: 120, atk: 8, def: 2, mdef: 2, speed: 2.2, scale: 1, respawn: 5 },
  { kind: 'slime', name: 'Slime', lv: 3, hp: 120, atk: 8, def: 2, mdef: 2, speed: 2.2, scale: 1, respawn: 5 },
  { kind: 'slime', name: 'Slime', lv: 4, hp: 140, atk: 9, def: 2, mdef: 2, speed: 2.4, scale: 1.1, respawn: 5 },
  { kind: 'goblin', name: 'Goblin Bandit', lv: 6, hp: 230, atk: 14, def: 5, mdef: 3, speed: 3.4, scale: 1, respawn: 5 },
  { kind: 'goblin', name: 'Goblin Bandit', lv: 7, hp: 260, atk: 16, def: 6, mdef: 3, speed: 3.6, scale: 1.05, respawn: 5 },
];

// ============================ AUDIO (tiny WebAudio synth) ============================
const AudioSys = {
  ctx: null, muted: false,
  ensure() { if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { /* no audio */ } } if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); },
  tone(freq, dur, type = 'sine', vol = 0.15, slide = 0) {
    if (this.muted || !this.ctx) return;
    const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(this.ctx.destination); o.start(t); o.stop(t + dur);
  },
  noise(dur, vol = 0.2, freq = 1200) {
    if (this.muted || !this.ctx) return;
    const t = this.ctx.currentTime, len = Math.floor(this.ctx.sampleRate * dur);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = this.ctx.createBufferSource(); src.buffer = buf;
    const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq;
    const g = this.ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(f); f.connect(g); g.connect(this.ctx.destination); src.start(t);
  },
  hit() { this.tone(180, 0.08, 'square', 0.12, -90); this.noise(0.06, 0.12, 900); },
  skill() { this.noise(0.25, 0.16, 2400); this.tone(520, 0.18, 'sine', 0.07, 320); },
  die() { this.tone(140, 0.35, 'sawtooth', 0.14, -100); this.noise(0.3, 0.14, 300); },
  click() { this.tone(660, 0.06, 'sine', 0.08); },
  hurt() { this.tone(110, 0.15, 'square', 0.1, -40); },
};

// ============================ STATE ============================
const canvas = document.getElementById('game-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x8ec9ee);
scene.fog = new THREE.Fog(0x9fd4f5, 45, 130);

const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 300);
let camYaw = 0, camPitch = 0.32, camDist = 9.5;

const clock = new THREE.Clock();
const game = {
  started: false, classId: null, classDef: null,
  player: null, enemies: [], projectiles: [], aoes: [], traps: [], timers: [],
  target: null, kills: 0, dmgEvents: [], dmgShown: 0,
  keys: {}, joy: { x: 0, y: 0, active: false },
  camDragging: false, lastPointer: { x: 0, y: 0 }, pointerMoved: 0, pointerDownAt: 0,
  respawnAt: 0, hintTimer: null, lastDpsUpdate: 0,
};
window.__astralis = game; // test/debug hook

// ============================ LIGHTS & SKY ============================
scene.add(new THREE.HemisphereLight(0xcfe8ff, 0x6fae5e, 0.9));
const sun = new THREE.DirectionalLight(0xfff2cc, 1.6);
sun.position.set(30, 45, 18);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -38; sun.shadow.camera.right = 38;
sun.shadow.camera.top = 38; sun.shadow.camera.bottom = -38;
sun.shadow.camera.far = 120; sun.shadow.bias = -0.0005;
scene.add(sun);

// drifting clouds
const clouds = [];
{
  const cm = new THREE.MeshLambertMaterial({ color: 0xffffff });
  for (let i = 0; i < 7; i++) {
    const g = new THREE.Group();
    const n = 3 + Math.floor(Math.random() * 2);
    for (let j = 0; j < n; j++) {
      const s = new THREE.Mesh(new THREE.SphereGeometry(2.2 + Math.random() * 2, 10, 8), cm);
      s.position.set(j * 3 - n, Math.random() * 0.8, Math.random() * 2 - 1);
      s.scale.y = 0.45; g.add(s);
    }
    g.position.set(Math.random() * 140 - 70, 26 + Math.random() * 10, Math.random() * 140 - 70);
    g.userData.speed = 0.4 + Math.random() * 0.5;
    scene.add(g); clouds.push(g);
  }
}

// ============================ ARENA ============================
{
  const grass = new THREE.Mesh(new THREE.CircleGeometry(60, 48), new THREE.MeshLambertMaterial({ color: 0x5fbf5a }));
  grass.rotation.x = -Math.PI / 2; grass.receiveShadow = true; scene.add(grass);

  const stone = new THREE.Mesh(new THREE.CylinderGeometry(9, 9.4, 0.3, 40), new THREE.MeshLambertMaterial({ color: 0xcfc8b8 }));
  stone.position.y = 0.15; stone.receiveShadow = true; scene.add(stone);
  const ring = new THREE.Mesh(new THREE.RingGeometry(9.2, 10, 48), new THREE.MeshBasicMaterial({ color: 0xffd75e, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.32; scene.add(ring);

  // stone pillars around the arena
  const pillarMat = new THREE.MeshLambertMaterial({ color: 0xb8b0a0 });
  const capMat = new THREE.MeshLambertMaterial({ color: 0x8a7f6a });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.9, 4.6, 8), pillarMat);
    p.position.set(Math.cos(a) * 27, 2.3, Math.sin(a) * 27);
    p.castShadow = true; p.receiveShadow = true; scene.add(p);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.5, 1.9), capMat);
    cap.position.set(p.position.x, 4.8, p.position.z); cap.castShadow = true; scene.add(cap);
  }
  // torches (4) with warm point lights
  const poleMat = new THREE.MeshLambertMaterial({ color: 0x6b4a2a });
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xffa02e });
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const x = Math.cos(a) * 19, z = Math.sin(a) * 19;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 2.6, 6), poleMat);
    pole.position.set(x, 1.3, z); pole.castShadow = true; scene.add(pole);
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.9, 8), flameMat);
    flame.position.set(x, 3.0, z); flame.name = 'flame'; scene.add(flame);
    const l = new THREE.PointLight(0xff9a3c, 14, 13, 1.6);
    l.position.set(x, 3.1, z); scene.add(l);
  }
  // pine trees outside the arena
  const trunkMat = new THREE.MeshLambertMaterial({ color: 0x7a5230 });
  const leafMat = new THREE.MeshLambertMaterial({ color: 0x2f8f4e });
  for (let i = 0; i < 14; i++) {
    const a = Math.random() * Math.PI * 2, r = 36 + Math.random() * 16;
    const x = Math.cos(a) * r, z = Math.sin(a) * r, s = 0.8 + Math.random() * 0.9;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.3 * s, 0.45 * s, 1.6 * s, 6), trunkMat);
    trunk.position.set(x, 0.8 * s, z); trunk.castShadow = true; scene.add(trunk);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(1.8 * s, 4.2 * s, 8), leafMat);
    cone.position.set(x, 3.4 * s, z); cone.castShadow = true; scene.add(cone);
  }
  // a few decorative flowers / stones
  const flowerCols = [0xff7eb6, 0xfff06a, 0xffffff, 0xff9d5c];
  for (let i = 0; i < 40; i++) {
    const a = Math.random() * Math.PI * 2, r = 12 + Math.random() * 20;
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.14, 6, 5), new THREE.MeshLambertMaterial({ color: flowerCols[i % 4] }));
    f.position.set(Math.cos(a) * r, 0.22, Math.sin(a) * r); scene.add(f);
  }
}

// ============================ CHARACTER BUILDERS ============================
function lambert(color) { return new THREE.MeshLambertMaterial({ color }); }

function buildPlayerMesh(classId) {
  const def = CLASSES[classId];
  const g = new THREE.Group();
  const skin = lambert(0xffd9b3);
  const bodyMat = lambert(def.color);
  const dark = lambert(new THREE.Color(def.color).multiplyScalar(0.55).getHex());
  let body;
  if (classId === 'mage') {
    body = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.58, 1.35, 10), bodyMat);
    body.position.y = 1.0;
    const hat = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.7, 10), dark);
    hat.position.y = 2.28; g.add(hat);
  } else {
    body = new THREE.Mesh(new THREE.CapsuleGeometry(0.36, 0.72, 4, 10), bodyMat);
    body.position.y = 1.08;
    if (classId === 'warrior') {
      const helm = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2.2), dark);
      helm.position.y = 1.92; g.add(helm);
      const plume = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.3), lambert(0xff5040));
      plume.position.set(0, 2.22, -0.05); g.add(plume);
    } else {
      const hood = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.5, 8), dark);
      hood.position.y = 2.16; g.add(hood);
    }
  }
  body.castShadow = true; g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), skin);
  head.position.y = 1.88; head.castShadow = true; g.add(head);
  // eyes
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x222233 });
  [-0.1, 0.1].forEach(x => {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 5), eyeMat);
    e.position.set(x, 1.9, 0.26); g.add(e);
  });
  // arms
  const armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.45, 3, 8), bodyMat);
  armL.position.set(-0.48, 1.25, 0); armL.castShadow = true; g.add(armL);
  const armR = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.45, 3, 8), bodyMat);
  armR.position.set(0.48, 1.25, 0); armR.castShadow = true; g.add(armR);
  g.userData.armR = armR; g.userData.armL = armL;
  // weapon pivot (right hand)
  const pivot = new THREE.Group();
  pivot.position.set(0.48, 1.05, 0.15); g.add(pivot);
  g.userData.weaponPivot = pivot;
  if (classId === 'warrior') {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.15, 0.02), lambert(0xdfe8f5));
    blade.position.y = 0.75; blade.castShadow = true; pivot.add(blade);
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.07, 0.05), lambert(0xffd75e));
    guard.position.y = 0.18; pivot.add(guard);
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.22, 6), dark);
    grip.position.y = 0.05; pivot.add(grip);
  } else if (classId === 'mage') {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 1.5, 6), lambert(0x6b4a2a));
    rod.position.y = 0.75; rod.castShadow = true; pivot.add(rod);
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), new THREE.MeshBasicMaterial({ color: 0x9d8cff }));
    orb.position.y = 1.6; pivot.add(orb);
  } else {
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.045, 6, 14, Math.PI * 0.9), lambert(0x8a5a2a));
    arc.position.y = 0.7; arc.rotation.z = Math.PI * 0.55; arc.castShadow = true; pivot.add(arc);
    const str = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.05, 4), lambert(0xeeeeee));
    str.position.set(-0.42, 0.72, 0); str.rotation.z = 0.35; pivot.add(str);
  }
  // class-colored name plate glow ring at feet
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.45, 0.6, 24), new THREE.MeshBasicMaterial({ color: def.color, transparent: true, opacity: 0.8, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03; g.add(ring);
  return g;
}

function buildSlimeMesh(scale) {
  const g = new THREE.Group();
  const mat = new THREE.MeshLambertMaterial({ color: 0x39d353, transparent: true, opacity: 0.92 });
  const blob = new THREE.Mesh(new THREE.SphereGeometry(0.62, 14, 10), mat);
  blob.scale.set(1, 0.72, 1); blob.position.y = 0.45; blob.castShadow = true; g.add(blob);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x113311 });
  [-0.2, 0.2].forEach(x => {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), eyeMat);
    e.position.set(x, 0.55, 0.5); g.add(e);
  });
  g.scale.setScalar(scale);
  return g;
}

function buildGoblinMesh(scale) {
  const g = new THREE.Group();
  const green = lambert(0x4da33f), dark = lambert(0x2c5e26);
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 0.5, 4, 8), green);
  body.position.y = 0.85; body.castShadow = true; g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), green);
  head.position.y = 1.5; head.castShadow = true; g.add(head);
  [-0.28, 0.28].forEach(x => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.42, 6), green);
    ear.position.set(x * 1.6, 1.62, 0); ear.rotation.z = x > 0 ? -1.1 : 1.1; g.add(ear);
  });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffdd33 });
  [-0.11, 0.11].forEach(x => {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 5), eyeMat);
    e.position.set(x, 1.55, 0.26); g.add(e);
  });
  const dagger = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.55, 0.02), lambert(0xdfe8f5));
  dagger.position.set(0.42, 0.95, 0.1); dagger.rotation.z = -0.5; g.add(dagger);
  const hat = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.45, 8), dark);
  hat.position.y = 1.82; g.add(hat);
  g.scale.setScalar(scale);
  return g;
}

function buildDummyMesh() {
  const g = new THREE.Group();
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.6, 8), lambert(0x7a5230));
  post.position.y = 0.8; post.castShadow = true; g.add(post);
  const straw = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.1, 10), lambert(0xd9b36a));
  straw.position.y = 1.5; straw.castShadow = true; g.add(straw);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 8), lambert(0xe8c98a));
  head.position.y = 2.3; head.castShadow = true; g.add(head);
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.05, 6, 14), lambert(0x8a5a2a));
  band.position.y = 1.15; band.rotation.x = Math.PI / 2; g.add(band);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 0.25, 10), lambert(0x9a8f7a));
  base.position.y = 0.12; g.add(base);
  return g;
}

// HP bar sprite above an enemy
function makeHpBar() {
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 18;
  const tex = new THREE.CanvasTexture(cv);
  const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: true, transparent: true }));
  spr.scale.set(2.0, 0.28, 1); spr.position.y = 2.5;
  return { spr, cv, tex };
}
function drawHpBar(bar, frac) {
  const c = bar.cv.getContext('2d');
  c.clearRect(0, 0, 128, 18);
  c.fillStyle = 'rgba(0,0,0,0.65)'; c.fillRect(0, 4, 128, 10);
  c.fillStyle = frac > 0.5 ? '#5dff7a' : frac > 0.25 ? '#ffcf4d' : '#ff5d5d';
  c.fillRect(2, 6, Math.max(0, 124 * frac), 6);
  bar.tex.needsUpdate = true;
}

// target ring on the ground
const targetRing = new THREE.Mesh(
  new THREE.RingGeometry(0.85, 1.05, 32),
  new THREE.MeshBasicMaterial({ color: 0xffd75e, transparent: true, opacity: 0.95, side: THREE.DoubleSide })
);
targetRing.rotation.x = -Math.PI / 2; targetRing.position.y = 0.06; targetRing.visible = false;
scene.add(targetRing);

// telegraph ring (AoE warning)
function makeTelegraph(radius, color) {
  const m = new THREE.Mesh(new THREE.RingGeometry(radius * 0.82, radius, 40),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.7, side: THREE.DoubleSide }));
  m.rotation.x = -Math.PI / 2; m.position.y = 0.08;
  const fill = new THREE.Mesh(new THREE.CircleGeometry(radius, 40),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.18, side: THREE.DoubleSide }));
  fill.rotation.x = -Math.PI / 2; fill.position.y = 0.07;
  const g = new THREE.Group(); g.add(m); g.add(fill);
  return g;
}

// ============================ DAMAGE NUMBERS ============================
const dmgLayer = document.getElementById('dmg-layer');
const dmgPool = [];
for (let i = 0; i < 28; i++) {
  const d = document.createElement('div');
  d.className = 'dmg-num'; dmgLayer.appendChild(d);
  dmgPool.push({ el: d, t: 0, life: 0, pos: new THREE.Vector3(), active: false });
}
const _v3 = new THREE.Vector3();
function spawnDmgNum(worldPos, text, cls = '') {
  const slot = dmgPool.find(p => !p.active) || dmgPool[0];
  slot.active = true; slot.t = 0; slot.life = 0.95;
  slot.pos.copy(worldPos); slot.pos.x += (Math.random() - 0.5) * 0.6; slot.pos.y += 0.4;
  slot.el.textContent = text; slot.el.className = 'dmg-num ' + cls;
  slot.el.style.opacity = '1';
  game.dmgShown++;
}
function updateDmgNums(dt) {
  for (const p of dmgPool) {
    if (!p.active) continue;
    p.t += dt;
    if (p.t >= p.life) { p.active = false; p.el.style.opacity = '0'; continue; }
    _v3.copy(p.pos); _v3.y += p.t * 1.6;
    _v3.project(camera);
    if (_v3.z > 1) { p.el.style.opacity = '0'; continue; }
    p.el.style.left = ((_v3.x * 0.5 + 0.5) * window.innerWidth) + 'px';
    p.el.style.top = ((-_v3.y * 0.5 + 0.5) * window.innerHeight) + 'px';
    p.el.style.opacity = String(1 - p.t / p.life);
  }
}

// ============================ HUD helpers ============================
const $ = id => document.getElementById(id);
let hintTimer = null;
function showHint(text, ms = 1600) {
  const h = $('hint'); h.textContent = text; h.style.opacity = '1';
  clearTimeout(hintTimer); hintTimer = setTimeout(() => { h.style.opacity = '0'; }, ms);
}
function logDmg(text) {
  const log = $('dmg-log');
  const div = document.createElement('div'); div.textContent = text;
  log.prepend(div);
  while (log.children.length > 5) log.removeChild(log.lastChild);
}

// ============================ PLAYER ============================
function createPlayer(classId) {
  const def = CLASSES[classId];
  const mesh = buildPlayerMesh(classId);
  mesh.position.set(0, 0, 6);
  scene.add(mesh);
  const s = def.stats;
  const p = {
    classId, def, mesh, s,
    hp: s.hp, maxHp: s.hp, mp: s.mp, maxMp: s.mp,
    pos: mesh.position, yaw: Math.PI, moving: false, walkT: 0,
    swingT: 0, attackCd: 0, skillCd: {}, buffs: {}, shield: 0, shieldUntil: 0,
    speedMul: 1, speedUntil: 0, alive: true, lastHurtAt: 0, flashT: 0,
  };
  game.player = p;
  return p;
}

function critChance(p) {
  return 0.05 + BASE_ATTR.DEX * 0.0005 + BASE_ATTR.LUK * 0.0005 + (p.s.critBonus || 0) / 100;
}
function rollCrit(p) { return Math.random() < critChance(p); }

function physDmg(p, mult, def) {
  const atk = p.s.atk * (p.buffs.atkMul || 1);
  return Math.max(1, Math.round(atk * mult * 1000 / (1000 + def)));
}
function magicDmg(p, mult, mdef) {
  return Math.max(1, Math.round(p.s.matk * mult * 1000 / (1000 + mdef)));
}
function isMagicSkill(skill) {
  return game.classId === 'mage';
}
function skillDamage(p, skill, enemy) {
  const magic = isMagicSkill(skill);
  let dmg = magic ? magicDmg(p, skill.mult, enemy.mdef) : physDmg(p, skill.mult, enemy.def);
  const crit = rollCrit(p);
  if (crit) dmg = Math.round(dmg * 1.5);
  return { dmg, crit };
}

function applyDamageToEnemy(enemy, dmg, crit, label) {
  if (!enemy.alive) return;
  enemy.hp -= dmg;
  enemy.flashT = 0.12;
  const wp = enemy.mesh.position.clone(); wp.y += 1.6;
  spawnDmgNum(wp, String(dmg), crit ? 'crit' : '');
  game.dmgEvents.push({ t: performance.now(), dmg });
  logDmg(`${label} → ${enemy.name}: ${dmg}${crit ? ' CRIT!' : ''}`);
  drawHpBar(enemy.hpBar, Math.max(0, enemy.hp / enemy.maxHp));
  AudioSys.hit();
  if (enemy.hp <= 0) killEnemy(enemy);
}
function killEnemy(enemy) {
  enemy.alive = false; enemy.hp = 0;
  enemy.deathT = 0; enemy.respawnAt = performance.now() / 1000 + enemy.respawnDelay;
  game.kills++;
  $('kill-count').textContent = game.kills;
  logDmg(`☠️ ${enemy.name} dikalahkan!`);
  AudioSys.die();
  if (game.target === enemy) setTarget(null);
}

function damagePlayer(amount, sourceName) {
  const p = game.player;
  if (!p || !p.alive) return;
  const now = performance.now() / 1000;
  if (now < p.shieldUntil && p.shield > 0) {
    const absorbed = Math.min(p.shield, amount);
    p.shield -= absorbed; amount -= absorbed;
    if (amount <= 0) { spawnDmgNum(p.pos.clone().add(new THREE.Vector3(0, 2, 0)), 'Serap!', 'heal'); return; }
  }
  p.hp -= amount; p.lastHurtAt = now; p.flashT = 0.15;
  const wp = p.pos.clone(); wp.y += 2;
  spawnDmgNum(wp, '-' + amount, 'miss');
  AudioSys.hurt();
  if (p.hp <= 0) { p.hp = 0; playerDie(); }
}
function playerDie() {
  const p = game.player; p.alive = false;
  $('death-screen').classList.remove('hidden');
  const btn = $('respawn-btn');
  let n = 3; btn.disabled = true; btn.textContent = `Bangkit (${n})`;
  const iv = setInterval(() => {
    n--;
    if (n <= 0) { clearInterval(iv); btn.disabled = false; btn.textContent = 'Bangkit Sekarang'; }
    else btn.textContent = `Bangkit (${n})`;
  }, 1000);
  logDmg('💀 Kamu gugur!');
}
function respawnPlayer() {
  const p = game.player;
  p.hp = p.maxHp; p.mp = p.maxMp; p.alive = true;
  p.pos.set(0, 0, 6); p.yaw = Math.PI;
  game.enemies.forEach(e => { e.aggro = false; });
  $('death-screen').classList.add('hidden');
  showHint('Kamu bangkit kembali!');
}

// ============================ ENEMIES ============================
const SPAWNS = [
  { x: 0, z: -8 }, { x: -10, z: -6 }, { x: 10, z: -4 }, { x: -7, z: 8 },
  { x: 9, z: 9 }, { x: -14, z: -12 },
];
function spawnEnemies() {
  ENEMY_DEFS.forEach((def, i) => {
    const sp = SPAWNS[i % SPAWNS.length];
    let mesh;
    if (def.kind === 'dummy') mesh = buildDummyMesh();
    else if (def.kind === 'slime') mesh = buildSlimeMesh(def.scale);
    else mesh = buildGoblinMesh(def.scale);
    mesh.position.set(sp.x, 0, sp.z);
    scene.add(mesh);
    const hpBar = makeHpBar();
    hpBar.spr.position.y = def.kind === 'dummy' ? 2.9 : 2.3;
    mesh.add(hpBar.spr);
    drawHpBar(hpBar, 1);
    game.enemies.push({
      ...def, mesh, hpBar, spawn: { x: sp.x, z: sp.z },
      hp: def.hp, maxHp: def.hp, alive: true, aggro: false,
      attackT: 0, wanderT: Math.random() * 4, wanderA: Math.random() * Math.PI * 2,
      flashT: 0, deathT: 0, respawnAt: 0, respawnDelay: def.respawn, slowUntil: 0, rootUntil: 0,
    });
  });
}
function respawnEnemy(e) {
  e.hp = e.maxHp; e.alive = true; e.aggro = false;
  e.mesh.position.set(e.spawn.x, 0, e.spawn.z);
  e.mesh.rotation.set(0, 0, 0); e.mesh.visible = true;
  e.mesh.children.forEach(c => { if (c.material) c.material.opacity = 1; });
  drawHpBar(e.hpBar, 1);
}
function updateEnemy(e, dt) {
  const now = performance.now() / 1000;
  if (!e.alive) {
    e.deathT += dt;
    e.mesh.position.y = -Math.min(1.2, e.deathT * 1.5);
    e.mesh.rotation.x = Math.min(Math.PI / 2, e.deathT * 2.2);
    if (now >= e.respawnAt) respawnEnemy(e);
    return;
  }
  if (e.flashT > 0) {
    e.flashT -= dt;
    const on = e.flashT > 0;
    e.mesh.traverse(o => { if (o.isMesh && o.material && o.material.emissive) o.material.emissive.setHex(on ? 0x881111 : 0x000000); });
  }
  const p = game.player;
  const dx = p.pos.x - e.mesh.position.x, dz = p.pos.z - e.mesh.position.z;
  const dist = Math.hypot(dx, dz);
  const speed = e.speed * (now < e.slowUntil ? 0.6 : 1);
  if (e.kind === 'dummy') {
    e.mesh.rotation.y += dt * 0.2;
    return;
  }
  if (!p.alive) { e.aggro = false; }
  else if (dist < 12) e.aggro = true;
  else if (dist > 16) e.aggro = false;

  if (e.aggro && p.alive) {
    e.mesh.lookAt(p.pos.x, e.mesh.position.y, p.pos.z);
    if (dist > 2) {
      const nx = dx / dist, nz = dz / dist;
      e.mesh.position.x += nx * speed * dt;
      e.mesh.position.z += nz * speed * dt;
      e.mesh.position.y = Math.abs(Math.sin(now * 8)) * 0.08;
    } else {
      e.attackT -= dt;
      if (e.attackT <= 0) {
        e.attackT = 1.2;
        const raw = Math.max(1, Math.round(e.atk * 1000 / (1000 + p.s.def) * (0.9 + Math.random() * 0.2)));
        damagePlayer(raw, e.name);
        // lunge
        e.mesh.position.x += (dx / dist) * 0.25;
        e.mesh.position.z += (dz / dist) * 0.25;
      }
    }
  } else {
    // idle wander around spawn
    e.wanderT -= dt;
    if (e.wanderT <= 0) { e.wanderT = 2 + Math.random() * 3; e.wanderA = Math.random() * Math.PI * 2; }
    const tx = e.spawn.x + Math.cos(e.wanderA) * 2, tz = e.spawn.z + Math.sin(e.wanderA) * 2;
    const ddx = tx - e.mesh.position.x, ddz = tz - e.mesh.position.z;
    const dd = Math.hypot(ddx, ddz);
    if (dd > 0.3) {
      e.mesh.position.x += (ddx / dd) * 0.8 * dt;
      e.mesh.position.z += (ddz / dd) * 0.8 * dt;
      e.mesh.lookAt(tx, e.mesh.position.y, tz);
    }
  }
  // separation: never overlap the player
  const pdx = e.mesh.position.x - p.pos.x, pdz = e.mesh.position.z - p.pos.z;
  const pd = Math.hypot(pdx, pdz);
  if (pd < 1.3 && pd > 0.001) {
    e.mesh.position.x = p.pos.x + (pdx / pd) * 1.3;
    e.mesh.position.z = p.pos.z + (pdz / pd) * 1.3;
  }
  // clamp inside arena
  const r = Math.hypot(e.mesh.position.x, e.mesh.position.z);
  if (r > ARENA_R) { e.mesh.position.x *= ARENA_R / r; e.mesh.position.z *= ARENA_R / r; }
}

// ============================ TARGETING ============================
function setTarget(e) {
  game.target = e;
  const f = $('target-frame');
  if (e) {
    f.classList.remove('hidden');
    $('target-name').textContent = e.name;
    $('target-lv').textContent = 'Lv ' + e.lv;
    targetRing.visible = true;
  } else {
    f.classList.add('hidden');
    targetRing.visible = false;
  }
}
function cycleTarget() {
  const alive = game.enemies.filter(e => e.alive);
  if (!alive.length) return;
  const i = game.target ? alive.indexOf(game.target) : -1;
  setTarget(alive[(i + 1) % alive.length]);
  AudioSys.click();
}
function nearestEnemyInRange(range) {
  const p = game.player; let best = null, bd = Infinity;
  for (const e of game.enemies) {
    if (!e.alive) continue;
    const d = e.mesh.position.distanceTo(p.pos);
    if (d <= range && d < bd) { bd = d; best = e; }
  }
  return best;
}

// ============================ SKILLS ============================
function skillReady(idx) {
  const p = game.player;
  const skill = p.def.skills[idx];
  if (!skill) return false;
  const now = performance.now() / 1000;
  if ((p.skillCd[idx] || 0) > now) return false;
  if (p.mp < skill.mp) return false;
  return true;
}
function faceTarget(e) {
  const p = game.player;
  const dx = e.mesh.position.x - p.pos.x, dz = e.mesh.position.z - p.pos.z;
  p.yaw = Math.atan2(dx, dz);
}
function schedule(fn, delaySec) {
  game.timers.push({ fn, at: performance.now() / 1000 + delaySec });
}
function runTimers() {
  const now = performance.now() / 1000;
  game.timers = game.timers.filter(t => {
    if (now >= t.at) { t.fn(); return false; }
    return true;
  });
}

function castSkill(idx) {
  const p = game.player;
  if (!p || !p.alive || !game.started) return;
  const skill = p.def.skills[idx];
  if (!skill) return;
  const now = performance.now() / 1000;
  if ((p.skillCd[idx] || 0) > now) { showHint(skill.name + ' masih cooldown'); return; }
  if (p.mp < skill.mp) { showHint('MP tidak cukup!'); return; }
  // self skills need no target
  if (skill.kind === 'buff' || skill.kind === 'shield' || skill.kind === 'dash') {
    p.mp -= skill.mp; p.skillCd[idx] = now + skill.cd;
    applySelfSkill(skill); AudioSys.skill(); updateSkillBar(); return;
  }
  if (skill.kind === 'trap') {
    const t = game.target || nearestEnemyInRange(skill.range);
    if (!t) { showHint('Tidak ada target di jangkauan'); return; }
    p.mp -= skill.mp; p.skillCd[idx] = now + skill.cd;
    placeTrap(t.mesh.position.clone(), skill); AudioSys.skill(); updateSkillBar(); return;
  }
  // targeted skills
  const t = game.target && game.target.alive ? game.target : nearestEnemyInRange(skill.range);
  if (!t) { showHint('Tidak ada target'); return; }
  const dist = t.mesh.position.distanceTo(p.pos);
  if (dist > skill.range) { showHint('Di luar jangkauan!'); return; }
  p.mp -= skill.mp; p.skillCd[idx] = now + skill.cd;
  p.swingT = 0.35;
  faceTarget(t);
  AudioSys.skill();
  applyTargetedSkill(p, skill, t);
  updateSkillBar();
}

function applySelfSkill(skill) {
  const p = game.player;
  if (skill.kind === 'buff') {
    p.buffs.atkMul = 1.15; p.buffs.atkUntil = performance.now() / 1000 + 8;
    const wp = p.pos.clone(); wp.y += 2.2;
    spawnDmgNum(wp, 'ATK +15%!', 'heal');
    logDmg(`📣 ${skill.name}: ATK +15% selama 8 dtk`);
  } else if (skill.kind === 'shield') {
    p.shield = 120; p.shieldUntil = performance.now() / 1000 + 8;
    const wp = p.pos.clone(); wp.y += 2.2;
    spawnDmgNum(wp, 'Perisai 120', 'heal');
    logDmg(`🛡️ ${skill.name}: perisai 120 selama 8 dtk`);
  } else if (skill.kind === 'dash') {
    const back = new THREE.Vector3(-Math.sin(p.yaw), 0, -Math.cos(p.yaw)).multiplyScalar(6);
    p.pos.add(back);
    clampPlayer();
    p.speedMul = 1.5; p.speedUntil = performance.now() / 1000 + 3;
    logDmg(`💨 ${skill.name}: mundur + kecepatan naik`);
  }
}

function applyTargetedSkill(p, skill, t) {
  const now = performance.now() / 1000;
  switch (skill.kind) {
    case 'melee': {
      const { dmg, crit } = skillDamage(p, skill, t);
      applyDamageToEnemy(t, dmg, crit, skill.name);
      break;
    }
    case 'projectile': {
      spawnProjectile(p, skill, t);
      break;
    }
    case 'spin': {
      for (let i = 0; i < skill.hits; i++) {
        schedule(() => {
          game.enemies.forEach(e => {
            if (e.alive && e.mesh.position.distanceTo(p.pos) <= skill.range) {
              const { dmg, crit } = skillDamage(p, skill, e);
              applyDamageToEnemy(e, dmg, crit, skill.name);
            }
          });
          spawnRingFx(p.pos, skill.range, 0xffd75e);
        }, i * skill.hitCd);
      }
      break;
    }
    case 'storm': {
      for (let i = 0; i < skill.hits; i++) {
        schedule(() => {
          if (t.alive && t.mesh.position.distanceTo(p.pos) <= skill.range + 1) {
            const { dmg, crit } = skillDamage(p, skill, t);
            applyDamageToEnemy(t, dmg, crit, skill.name);
          }
          spawnRingFx(p.pos, 3.2, 0xff5040);
        }, i * skill.hitCd);
      }
      break;
    }
    case 'chain': {
      const hitSet = new Set([t]);
      let targets = [t];
      let cur = t;
      for (let i = 0; i < 3; i++) {
        let nxt = null, bd = 7;
        for (const e of game.enemies) {
          if (!e.alive || hitSet.has(e)) continue;
          const d = e.mesh.position.distanceTo(cur.mesh.position);
          if (d < bd) { bd = d; nxt = e; }
        }
        if (!nxt) break;
        hitSet.add(nxt); targets.push(nxt); cur = nxt;
      }
      targets.forEach((e, i) => {
        schedule(() => {
          if (e.alive) {
            const { dmg, crit } = skillDamage(p, skill, e);
            applyDamageToEnemy(e, dmg, crit, skill.name);
            spawnBoltFx(p.pos, e.mesh.position);
          }
        }, i * 0.12);
      });
      break;
    }
    case 'fan': {
      for (let i = 0; i < skill.hits; i++) {
        const spread = (i - (skill.hits - 1) / 2) * 0.14;
        spawnProjectile(p, skill, t, spread);
      }
      break;
    }
    case 'pierce': {
      spawnPierce(p, skill, t);
      break;
    }
    case 'aoe': {
      const pos = t.mesh.position.clone();
      const tele = makeTelegraph(skill.radius, 0xff7a2e);
      tele.position.set(pos.x, 0, pos.z); scene.add(tele);
      schedule(() => {
        scene.remove(tele);
        spawnExplosionFx(pos, skill.radius);
        game.enemies.forEach(e => {
          if (e.alive && e.mesh.position.distanceTo(pos) <= skill.radius) {
            const { dmg, crit } = skillDamage(p, skill, e);
            applyDamageToEnemy(e, dmg, crit, skill.name);
          }
        });
        AudioSys.die();
      }, skill.delay || 0.5);
      break;
    }
    case 'ult-aoe': {
      const pos = t.mesh.position.clone();
      const tele = makeTelegraph(skill.radius, 0xff3d6e);
      tele.position.set(pos.x, 0, pos.z); scene.add(tele);
      schedule(() => { scene.remove(tele); }, skill.hits * skill.hitCd + 0.4);
      for (let i = 0; i < skill.hits; i++) {
        schedule(() => {
          spawnExplosionFx(pos, skill.radius);
          game.enemies.forEach(e => {
            if (e.alive && e.mesh.position.distanceTo(pos) <= skill.radius) {
              const { dmg, crit } = skillDamage(p, skill, e);
              applyDamageToEnemy(e, dmg, crit, skill.name);
            }
          });
        }, i * skill.hitCd);
      }
      break;
    }
    case 'rain': {
      const pos = t.mesh.position.clone();
      const tele = makeTelegraph(skill.radius, 0x7ab8ff);
      tele.position.set(pos.x, 0, pos.z); scene.add(tele);
      schedule(() => { scene.remove(tele); }, skill.hits * skill.hitCd + 0.4);
      for (let i = 0; i < skill.hits; i++) {
        schedule(() => {
          const rx = pos.x + (Math.random() - 0.5) * skill.radius * 1.4;
          const rz = pos.z + (Math.random() - 0.5) * skill.radius * 1.4;
          spawnArrowRain(new THREE.Vector3(rx, 0, rz));
          game.enemies.forEach(e => {
            if (e.alive && e.mesh.position.distanceTo(pos) <= skill.radius && Math.random() < 0.7) {
              const { dmg, crit } = skillDamage(p, skill, e);
              applyDamageToEnemy(e, dmg, crit, skill.name);
            }
          });
        }, i * skill.hitCd);
      }
      break;
    }
  }
}

// ---- projectiles & fx ----
function spawnProjectile(p, skill, target, spread = 0) {
  const isMage = p.classId === 'mage';
  const color = skill.name === 'Ice Lance' ? 0x7ae0ff : skill.name === 'Fireball' ? 0xff7a2e : 0xfff2a8;
  const geo = skill.name === 'Ice Lance'
    ? new THREE.ConeGeometry(0.12, 0.9, 6)
    : new THREE.SphereGeometry(0.22, 10, 8);
  const mat = new THREE.MeshBasicMaterial({ color });
  const m = new THREE.Mesh(geo, mat);
  const start = p.pos.clone(); start.y += 1.5;
  m.position.copy(start);
  scene.add(m);
  const dir = target.mesh.position.clone().sub(start); dir.y = 0;
  if (spread) {
    const rot = new THREE.Matrix4().makeRotationY(spread);
    dir.applyMatrix4(rot);
  }
  dir.normalize();
  game.projectiles.push({
    mesh: m, vel: dir.multiplyScalar(isMage ? 22 : 26), skill, target, from: p,
    life: 1.2, kind: 'projectile', spread,
  });
}
function spawnPierce(p, skill, target) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.4, 6), new THREE.MeshBasicMaterial({ color: 0xfff2a8 }));
  const start = p.pos.clone(); start.y += 1.4;
  m.position.copy(start);
  const dir = target.mesh.position.clone().sub(start); dir.y = 0; dir.normalize();
  m.rotation.z = Math.PI / 2; m.rotation.y = -Math.atan2(dir.z, dir.x);
  scene.add(m);
  game.projectiles.push({ mesh: m, vel: dir.multiplyScalar(30), skill, target, from: p, life: 1.0, kind: 'pierce', hitSet: new Set() });
}
function spawnArrowRain(pos) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.9, 5), new THREE.MeshBasicMaterial({ color: 0xffe9a8 }));
  m.position.set(pos.x, 7, pos.z);
  scene.add(m);
  game.projectiles.push({ mesh: m, vel: new THREE.Vector3(0, -26, 0), skill: null, target: null, from: game.player, life: 0.6, kind: 'rain', ground: pos });
}
function spawnRingFx(pos, radius, color) {
  const r = new THREE.Mesh(new THREE.RingGeometry(radius * 0.7, radius, 32),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.8, side: THREE.DoubleSide }));
  r.rotation.x = -Math.PI / 2; r.position.set(pos.x, 0.1, pos.z);
  scene.add(r);
  game.aoes.push({ mesh: r, t: 0, life: 0.35, grow: true, base: radius });
}
function spawnExplosionFx(pos, radius) {
  const s = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.55, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0xff8a2e, transparent: true, opacity: 0.75 }));
  s.position.set(pos.x, 0.8, pos.z);
  scene.add(s);
  game.aoes.push({ mesh: s, t: 0, life: 0.4, grow: false });
  spawnRingFx(pos, radius, 0xff8a2e);
}
function spawnBoltFx(from, to) {
  const dir = to.clone().sub(from); const len = dir.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, len, 5), new THREE.MeshBasicMaterial({ color: 0xbfe8ff }));
  m.position.copy(from).add(to).multiplyScalar(0.5); m.position.y = 1.4;
  m.lookAt(to.x, 1.4, to.z); m.rotateX(Math.PI / 2);
  scene.add(m);
  game.aoes.push({ mesh: m, t: 0, life: 0.18, grow: false });
}
function placeTrap(pos, skill) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 0.12, 10), lambert(0x8a5a2a));
  base.position.y = 0.06; g.add(base);
  const teeth = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.06, 6, 12), lambert(0xdfe8f5));
  teeth.rotation.x = Math.PI / 2; teeth.position.y = 0.14; g.add(teeth);
  g.position.set(pos.x, 0, pos.z);
  scene.add(g);
  game.traps.push({ mesh: g, skill, t: 0, life: 20, armed: true });
  logDmg(`🪤 ${skill.name} dipasang`);
}
function updateProjectiles(dt) {
  const p = game.player;
  game.projectiles = game.projectiles.filter(pr => {
    pr.life -= dt;
    pr.mesh.position.addScaledVector(pr.vel, dt);
    if (pr.kind === 'rain') {
      if (pr.mesh.position.y <= 0.2) { scene.remove(pr.mesh); return false; }
      return pr.life > 0;
    }
    // hit check (horizontal distance — projectiles fly at ~1.5m height, enemies stand on the ground)
    for (const e of game.enemies) {
      if (!e.alive) continue;
      if (pr.kind === 'pierce' && pr.hitSet.has(e)) continue;
      const d = Math.hypot(e.mesh.position.x - pr.mesh.position.x, e.mesh.position.z - pr.mesh.position.z);
      const hitR = e.kind === 'dummy' ? 1.1 : 0.9;
      if (d < hitR + 0.3) {
        if (pr.skill) {
          const { dmg, crit } = skillDamage(pr.from, pr.skill, e);
          applyDamageToEnemy(e, dmg, crit, pr.skill.name);
          if (pr.skill.slow) e.slowUntil = performance.now() / 1000 + (pr.skill.slowDur || 2);
        }
        if (pr.kind === 'pierce') { pr.hitSet.add(e); continue; }
        scene.remove(pr.mesh);
        return false;
      }
    }
    if (pr.life <= 0 || pr.mesh.position.length() > 60) { scene.remove(pr.mesh); return false; }
    return true;
  });
  game.aoes = game.aoes.filter(a => {
    a.t += dt;
    if (a.grow) { const s = 1 + a.t * 2; a.mesh.scale.setScalar(Math.min(s, 1.6)); }
    a.mesh.material.opacity = Math.max(0, 0.8 * (1 - a.t / a.life));
    if (a.t >= a.life) { scene.remove(a.mesh); return false; }
    return true;
  });
  game.traps = game.traps.filter(tr => {
    tr.t += dt;
    if (tr.t >= tr.life) { scene.remove(tr.mesh); return false; }
    if (tr.armed) {
      for (const e of game.enemies) {
        if (e.alive && e.mesh.position.distanceTo(tr.mesh.position) < 1.4) {
          tr.armed = false;
          const { dmg, crit } = skillDamage(p, tr.skill, e);
          applyDamageToEnemy(e, dmg, crit, tr.skill.name);
          e.rootUntil = performance.now() / 1000 + 2;
          logDmg(`🪤 Jebakan mengenai ${e.name}! (root 2 dtk)`);
          scene.remove(tr.mesh);
          return false;
        }
      }
    }
    return true;
  });
}

// ---- basic attack ----
function basicAttack() {
  const p = game.player;
  if (!p || !p.alive || !game.started) return;
  const now = performance.now() / 1000;
  if (now < p.attackCd) return;
  const t = game.target && game.target.alive ? game.target : nearestEnemyInRange(p.classId === 'warrior' ? 2.8 : 16);
  if (!t) { showHint('Tidak ada target'); return; }
  const range = p.classId === 'warrior' ? 2.8 : 16;
  const dist = t.mesh.position.distanceTo(p.pos);
  if (dist > range) { showHint('Di luar jangkauan!'); return; }
  p.attackCd = now + 0.8;
  p.swingT = 0.3;
  faceTarget(t);
  if (p.classId === 'warrior') {
    const { dmg, crit } = skillDamage(p, { mult: 1, kind: 'melee' }, t);
    applyDamageToEnemy(t, dmg, crit, 'Serangan Dasar');
  } else {
    spawnProjectile(p, { mult: 1, kind: 'projectile', name: p.classId === 'mage' ? 'Serangan Dasar' : 'Panah' }, t);
    AudioSys.skill();
  }
}
function clampPlayer() {
  const p = game.player;
  const r = Math.hypot(p.pos.x, p.pos.z);
  if (r > ARENA_R - 1) { p.pos.x *= (ARENA_R - 1) / r; p.pos.z *= (ARENA_R - 1) / r; }
}

// ============================ SKILL BAR UI ============================
function buildSkillBar() {
  const bar = $('skill-bar');
  bar.innerHTML = '';
  const p = game.player;
  const all = [{ name: 'Serangan Dasar', icon: p.classId === 'warrior' ? '⚔️' : p.classId === 'mage' ? '✨' : '🏹', key: 'SPC', mp: 0, basic: true }, ...p.def.skills];
  all.forEach((s, i) => {
    const d = document.createElement('div');
    d.className = 'skill-slot' + (s.ult ? ' ult' : '');
    d.innerHTML = `<span class="key">${s.key}</span><div class="ic">${s.icon}</div><div class="nm">${s.short || s.name}</div>${s.mp ? `<span class="cost">${s.mp}MP</span>` : ''}<div class="cd"></div><div class="cd-txt"></div>`;
    bar.appendChild(d);
  });
  // touch buttons
  const tb = $('touch-skills');
  tb.innerHTML = '';
  const row1 = document.createElement('div'); row1.className = 't-row';
  const row2 = document.createElement('div'); row2.className = 't-row';
  all.forEach((s, i) => {
    const b = document.createElement('button');
    b.className = 't-btn' + (s.ult ? ' ult' : '');
    b.innerHTML = `${s.icon}<div class="cd"></div>${s.mp ? `<span class="mp">${s.mp}</span>` : ''}`;
    b.addEventListener('touchstart', e => { e.preventDefault(); AudioSys.ensure(); fireSkillSlot(i); }, { passive: false });
    b.addEventListener('mousedown', e => { e.preventDefault(); fireSkillSlot(i); });
    (i < 4 ? row1 : row2).appendChild(b);
  });
  tb.appendChild(row1); tb.appendChild(row2);
}
function fireSkillSlot(i) {
  if (i === 0) basicAttack();
  else castSkill(i - 1);
}
function updateSkillBar() {
  const p = game.player; if (!p) return;
  const now = performance.now() / 1000;
  const slots = document.querySelectorAll('#skill-bar .skill-slot');
  const basicCd = Math.max(0, p.attackCd - now);
  slots.forEach((el, i) => {
    const cdEl = el.querySelector('.cd'), txt = el.querySelector('.cd-txt');
    let frac = 0, remain = 0, total = 1;
    if (i === 0) { remain = basicCd; total = 0.8; }
    else {
      const s = p.def.skills[i - 1];
      remain = Math.max(0, (p.skillCd[i - 1] || 0) - now); total = s.cd;
      el.classList.toggle('no-mp', p.mp < s.mp);
    }
    frac = total > 0 ? remain / total : 0;
    cdEl.style.height = (frac * 100) + '%';
    txt.textContent = remain > 0.05 ? remain.toFixed(remain < 3 ? 1 : 0) : '';
  });
  const tBtns = document.querySelectorAll('#touch-skills .t-btn');
  tBtns.forEach((el, i) => {
    const cdEl = el.querySelector('.cd');
    let remain = 0, total = 1;
    if (i === 0) { remain = basicCd; total = 0.8; }
    else { const s = p.def.skills[i - 1]; remain = Math.max(0, (p.skillCd[i - 1] || 0) - now); total = s.cd; }
    if (remain > 0.05) { cdEl.style.display = 'flex'; cdEl.textContent = remain.toFixed(remain < 3 ? 1 : 0); }
    else cdEl.style.display = 'none';
  });
}

// ============================ CLASS SELECT ============================
let selectedClass = null;
function buildClassCards() {
  const row = $('class-row');
  CLASS_ORDER.forEach(id => {
    const c = CLASSES[id];
    const card = document.createElement('div');
    card.className = 'class-card'; card.dataset.class = id;
    card.innerHTML = `
      <div class="swatch" style="background:${c.swatch}"></div>
      <h2>${c.icon} ${c.name}</h2>
      <div class="role">${c.role} • ${c.weapon}</div>
      <div class="stat"><span>HP</span><b>${c.stats.hp}</b></div>
      <div class="stat"><span>MP</span><b>${c.stats.mp}</b></div>
      <div class="stat"><span>ATK / MATK</span><b>${c.stats.atk} / ${c.stats.matk}</b></div>
      <div class="stat"><span>DEF / MDEF</span><b>${c.stats.def} / ${c.stats.mdef}</b></div>
      <div class="stat"><span>Kecepatan</span><b>${c.stats.speed} m/dtk</b></div>
      <div class="skills">${c.skills.map(s => `<b>${s.name}</b> — ${s.desc}`).join('<br>')}</div>`;
    card.addEventListener('click', () => {
      selectedClass = id;
      document.querySelectorAll('.class-card').forEach(el => el.classList.toggle('selected', el.dataset.class === id));
      const btn = $('start-btn');
      btn.disabled = false; btn.textContent = `Mulai Bertarung sebagai ${c.name}`;
      AudioSys.ensure(); AudioSys.click();
    });
    row.appendChild(card);
  });
}
function startGame() {
  if (!selectedClass) return;
  game.classId = selectedClass;
  game.classDef = CLASSES[selectedClass];
  createPlayer(selectedClass);
  spawnEnemies();
  buildSkillBar();
  $('start-screen').classList.add('hidden');
  $('hud').classList.remove('hidden');
  if (('ontouchstart' in window) || window.innerWidth < 820) $('touch-ui').classList.add('on');
  game.started = true;
  logDmg(`⚔️ Selamat datang, ${game.classDef.name}! Kalahkan monster di arena.`);
  showHint('Klik monster untuk menarget • Spasi untuk menyerang', 2600);
  setTarget(game.enemies[0]);
}
$('start-btn').addEventListener('click', () => { AudioSys.ensure(); startGame(); });
$('respawn-btn').addEventListener('click', () => { AudioSys.ensure(); AudioSys.click(); respawnPlayer(); });
$('mute-btn').addEventListener('click', () => {
  AudioSys.ensure(); AudioSys.muted = !AudioSys.muted;
  $('mute-btn').textContent = AudioSys.muted ? '🔇' : '🔊';
});

// ============================ INPUT ============================
window.addEventListener('keydown', e => {
  if (e.code === 'Tab') { e.preventDefault(); if (game.started) cycleTarget(); return; }
  game.keys[e.code] = true;
  if (!game.started) return;
  if (e.code === 'Space') { e.preventDefault(); basicAttack(); }
  if (e.code.startsWith('Digit')) {
    const n = parseInt(e.code.slice(5), 10);
    if (n >= 1 && n <= 6) castSkill(n - 1);
  }
  if (e.code === 'KeyR') castSkill(5);
});
window.addEventListener('keyup', e => { game.keys[e.code] = false; });

const raycaster = new THREE.Raycaster();
const pointerNdc = new THREE.Vector2();
function pickEnemy(cx, cy) {
  pointerNdc.x = (cx / window.innerWidth) * 2 - 1;
  pointerNdc.y = -(cy / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointerNdc, camera);
  const meshes = game.enemies.filter(e => e.alive).map(e => e.mesh);
  const hits = raycaster.intersectObjects(meshes, true);
  if (!hits.length) return null;
  let o = hits[0].object;
  while (o.parent && !game.enemies.some(e => e.mesh === o)) o = o.parent;
  return game.enemies.find(e => e.mesh === o) || null;
}
canvas.addEventListener('pointerdown', e => {
  AudioSys.ensure();
  game.camDragging = true; game.pointerMoved = 0; game.pointerDownAt = performance.now();
  game.lastPointer = { x: e.clientX, y: e.clientY };
});
canvas.addEventListener('pointermove', e => {
  if (!game.camDragging) return;
  const dx = e.clientX - game.lastPointer.x, dy = e.clientY - game.lastPointer.y;
  game.pointerMoved += Math.abs(dx) + Math.abs(dy);
  camYaw -= dx * 0.005;
  camPitch = THREE.MathUtils.clamp(camPitch + dy * 0.004, 0.08, 1.1);
  game.lastPointer = { x: e.clientX, y: e.clientY };
});
canvas.addEventListener('pointerup', e => {
  game.camDragging = false;
  if (game.started && game.pointerMoved < 6 && performance.now() - game.pointerDownAt < 400) {
    const hit = pickEnemy(e.clientX, e.clientY);
    if (hit) { setTarget(hit); AudioSys.click(); }
  }
});
canvas.addEventListener('wheel', e => {
  camDist = THREE.MathUtils.clamp(camDist + e.deltaY * 0.01, 6, 15);
}, { passive: true });

// joystick (touch)
const joy = $('joystick'), knob = $('joy-knob');
let joyId = null;
function joyMove(t) {
  const r = joy.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  let dx = (t.clientX - cx) / (r.width / 2), dy = (t.clientY - cy) / (r.height / 2);
  const len = Math.hypot(dx, dy);
  if (len > 1) { dx /= len; dy /= len; }
  game.joy.x = dx; game.joy.y = dy; game.joy.active = true;
  knob.style.transform = `translate(calc(-50% + ${dx * 34}px), calc(-50% + ${dy * 34}px))`;
}
joy.addEventListener('touchstart', e => { e.preventDefault(); joyId = e.changedTouches[0].identifier; joyMove(e.changedTouches[0]); }, { passive: false });
joy.addEventListener('touchmove', e => {
  e.preventDefault();
  for (const t of e.changedTouches) if (t.identifier === joyId) joyMove(t);
}, { passive: false });
function joyEnd(e) {
  for (const t of e.changedTouches) if (t.identifier === joyId) {
    joyId = null; game.joy.x = 0; game.joy.y = 0; game.joy.active = false;
    knob.style.transform = 'translate(-50%,-50%)';
  }
}
joy.addEventListener('touchend', joyEnd);
joy.addEventListener('touchcancel', joyEnd);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ============================ PLAYER MOVEMENT & CAMERA ============================
function updatePlayer(dt) {
  const p = game.player;
  if (!p || !p.alive) return;
  const now = performance.now() / 1000;
  // regen
  p.hp = Math.min(p.maxHp, p.hp + 2 * dt);
  p.mp = Math.min(p.maxMp, p.mp + 5 * dt);
  if (now > (p.buffs.atkUntil || 0)) p.buffs.atkMul = 1;
  if (now > p.speedUntil) p.speedMul = 1;
  if (now > p.shieldUntil) p.shield = 0;
  if (p.flashT > 0) {
    p.flashT -= dt;
    p.mesh.traverse(o => { if (o.isMesh && o.material && o.material.emissive) o.material.emissive.setHex(p.flashT > 0 ? 0x881111 : 0x000000); });
  }
  // movement input
  let mx = 0, mz = 0;
  if (game.keys.KeyW || game.keys.ArrowUp) mz -= 1;
  if (game.keys.KeyS || game.keys.ArrowDown) mz += 1;
  if (game.keys.KeyA || game.keys.ArrowLeft) mx -= 1;
  if (game.keys.KeyD || game.keys.ArrowRight) mx += 1;
  if (game.joy.active) { mx += game.joy.x; mz += game.joy.y; }
  const len = Math.hypot(mx, mz);
  p.moving = len > 0.1;
  if (p.moving) {
    mx /= Math.max(1, len); mz /= Math.max(1, len);
    const sin = Math.sin(camYaw), cos = Math.cos(camYaw);
    // gerak relatif kamera: kanan layar = (cos, -sin), maju layar = (-sin, -cos)
    const wx = mx * cos + mz * sin, wz = -mx * sin + mz * cos;
    const sp = p.s.speed * p.speedMul;
    p.pos.x += wx * sp * dt;
    p.pos.z += wz * sp * dt;
    clampPlayer();
    p.yaw = Math.atan2(wx, wz);
    p.walkT += dt * 11;
  }
  // animate
  const bob = p.moving ? Math.abs(Math.sin(p.walkT)) * 0.09 : Math.sin(now * 2) * 0.02;
  p.mesh.position.y = bob;
  p.mesh.rotation.y = p.yaw;
  if (p.swingT > 0) {
    p.swingT -= dt;
    const k = 1 - p.swingT / 0.35;
    const pivot = p.mesh.userData.weaponPivot;
    if (pivot) pivot.rotation.x = -Math.sin(k * Math.PI) * 1.8;
  } else {
    const pivot = p.mesh.userData.weaponPivot;
    if (pivot) pivot.rotation.x = 0;
  }
  if (p.moving) {
    const armL = p.mesh.userData.armL;
    if (armL) armL.rotation.x = Math.sin(p.walkT) * 0.5;
  }
}
function updateCamera(dt) {
  const p = game.player;
  if (!p) return;
  const tx = p.pos.x, ty = p.pos.y + 1.6, tz = p.pos.z;
  const cx = tx + Math.sin(camYaw) * Math.cos(camPitch) * camDist;
  const cz = tz + Math.cos(camYaw) * Math.cos(camPitch) * camDist;
  const cy = ty + Math.sin(camPitch) * camDist;
  camera.position.lerp(new THREE.Vector3(cx, cy, cz), Math.min(1, dt * 8));
  camera.lookAt(tx, ty, tz);
}

// ============================ HUD UPDATE ============================
function updateHUD() {
  const p = game.player; if (!p) return;
  $('hp-fill').style.width = (p.hp / p.maxHp * 100) + '%';
  $('mp-fill').style.width = (p.mp / p.maxMp * 100) + '%';
  $('hp-num').textContent = `${Math.ceil(p.hp)} / ${p.maxHp}`;
  $('mp-num').textContent = `${Math.floor(p.mp)} / ${p.maxMp}`;
  if (game.target && game.target.alive) {
    $('target-hp-fill').style.width = (game.target.hp / game.target.maxHp * 100) + '%';
    targetRing.position.set(game.target.mesh.position.x, 0.06, game.target.mesh.position.z);
  } else if (game.target) setTarget(null);
  const now = performance.now();
  if (now - game.lastDpsUpdate > 500) {
    game.lastDpsUpdate = now;
    const cutoff = now - 5000;
    game.dmgEvents = game.dmgEvents.filter(e => e.t > cutoff);
    const sum = game.dmgEvents.reduce((a, e) => a + e.dmg, 0);
    $('dps-val').textContent = Math.round(sum / 5);
  }
  updateSkillBar();
}

// ============================ MAIN LOOP ============================
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const now = performance.now() / 1000;
  // flames flicker
  scene.traverse(o => { if (o.name === 'flame') o.scale.y = 0.9 + Math.sin(now * 9 + o.position.x) * 0.15; });
  clouds.forEach(c => { c.position.x += c.userData.speed * dt; if (c.position.x > 80) c.position.x = -80; });
  if (game.started) {
    runTimers();
    updatePlayer(dt);
    updateCamera(dt);
    game.enemies.forEach(e => updateEnemy(e, dt));
    updateProjectiles(dt);
    updateDmgNums(dt);
    updateHUD();
  }
  renderer.render(scene, camera);
}

// ============================ TEST HOOKS ============================
game.api = {
  state() {
    return {
      started: game.started, classId: game.classId,
      hp: game.player ? Math.round(game.player.hp) : 0,
      mp: game.player ? Math.round(game.player.mp) : 0,
      kills: game.kills, dmgShown: game.dmgShown,
      target: game.target ? game.target.name : null,
      enemies: game.enemies.map(e => ({ name: e.name, kind: e.kind, hp: Math.round(e.hp), maxHp: e.maxHp, alive: e.alive })),
    };
  },
  start(classIdx) {
    selectedClass = CLASS_ORDER[classIdx];
    document.querySelectorAll('.class-card').forEach(el => el.classList.toggle('selected', el.dataset.class === selectedClass));
    $('start-btn').disabled = false;
    startGame();
  },
  screenPos(name) {
    const e = game.enemies.find(x => x.name === name && x.alive) || game.enemies.find(x => x.name === name);
    if (!e) return null;
    const v = e.mesh.position.clone(); v.y += 1.5; v.project(camera);
    return { x: (v.x * 0.5 + 0.5) * window.innerWidth, y: (-v.y * 0.5 + 0.5) * window.innerHeight, behind: v.z > 1 };
  },
  targetByName(name) { const e = game.enemies.find(x => x.name === name && x.alive); if (e) setTarget(e); return !!e; },
  useSkill(i) { if (i === 0) basicAttack(); else castSkill(i - 1); },
  playerPos() { return game.player ? { x: game.player.pos.x, z: game.player.pos.z } : null; },
};

buildClassCards();
animate();

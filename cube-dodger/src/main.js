import * as THREE from "three";
import "./styles.css";

const canvas = document.querySelector("#gameCanvas");
const scoreEl = document.querySelector("#score");
const bestEl = document.querySelector("#best");
const speedEl = document.querySelector("#speed");
const gameOverEl = document.querySelector("#gameOver");
const restartButton = document.querySelector("#restartButton");
const leftButton = document.querySelector("#leftButton");
const rightButton = document.querySelector("#rightButton");

const lanes = [-3.2, 0, 3.2];
const startSpeed = 10;
const obstacleGeometry = new THREE.BoxGeometry(1.65, 1.65, 1.65);
const obstacleMaterial = new THREE.MeshStandardMaterial({
  color: 0xf43f5e,
  roughness: 0.48,
  metalness: 0.08,
});

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x070a0f);
scene.fog = new THREE.Fog(0x070a0f, 14, 44);

const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
camera.position.set(0, 7.2, 11);
camera.lookAt(0, 0.8, -5);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

const timer = new THREE.Timer();
timer.connect(document);

const playerBounds = new THREE.Box3();
const obstacleBounds = new THREE.Box3();

const state = {
  laneIndex: 1,
  targetX: lanes[1],
  score: 0,
  best: Number(localStorage.getItem("cube-dodger-best") || 0),
  speed: startSpeed,
  spawnTimer: 0,
  spawnEvery: 1.05,
  playing: true,
  obstacles: [],
};

bestEl.textContent = state.best;

const player = createPlayer();
const floor = createFloor();
const rails = createRails();
const stars = createStars();

scene.add(player, floor, rails, stars);
scene.add(new THREE.HemisphereLight(0xcffafe, 0x172033, 2.8));
scene.add(createKeyLight());

resize();
resetGame();
requestAnimationFrame(tick);

window.addEventListener("resize", resize);
window.addEventListener("keydown", handleKeyDown);
restartButton.addEventListener("click", resetGame);
leftButton.addEventListener("click", () => moveBy(-1));
rightButton.addEventListener("click", () => moveBy(1));

function createPlayer() {
  const group = new THREE.Group();

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(1.35, 1.35, 1.35),
    new THREE.MeshStandardMaterial({
      color: 0x2dd4bf,
      roughness: 0.35,
      metalness: 0.18,
      emissive: 0x042f2e,
      emissiveIntensity: 0.7,
    }),
  );
  body.castShadow = true;
  body.position.y = 0.82;

  const cap = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 0.18, 1.15),
    new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      roughness: 0.42,
      metalness: 0.15,
    }),
  );
  cap.castShadow = true;
  cap.position.y = 1.58;

  group.add(body, cap);
  group.position.set(lanes[1], 0, 4.2);
  return group;
}

function createFloor() {
  const group = new THREE.Group();

  const base = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 72),
    new THREE.MeshStandardMaterial({
      color: 0x111827,
      roughness: 0.82,
      metalness: 0.03,
    }),
  );
  base.rotation.x = -Math.PI / 2;
  base.position.z = -18;
  base.receiveShadow = true;

  const grid = new THREE.GridHelper(12, 36, 0x5eead4, 0x1f2937);
  grid.position.y = 0.012;
  grid.position.z = -18;
  grid.material.transparent = true;
  grid.material.opacity = 0.48;

  group.add(base, grid);
  return group;
}

function createRails() {
  const group = new THREE.Group();
  const material = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    roughness: 0.35,
    metalness: 0.2,
    emissive: 0x082f49,
    emissiveIntensity: 0.65,
  });

  [-5.15, 5.15].forEach((x) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 72), material);
    rail.position.set(x, 0.13, -18);
    rail.receiveShadow = true;
    group.add(rail);
  });

  return group;
}

function createStars() {
  const positions = [];

  for (let i = 0; i < 160; i += 1) {
    positions.push(
      THREE.MathUtils.randFloatSpread(48),
      THREE.MathUtils.randFloat(6, 26),
      THREE.MathUtils.randFloat(-46, 10),
    );
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));

  return new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      color: 0xd9f99d,
      size: 0.08,
      transparent: true,
      opacity: 0.72,
    }),
  );
}

function createKeyLight() {
  const light = new THREE.DirectionalLight(0xffffff, 3.2);
  light.position.set(-4, 9, 6);
  light.castShadow = true;
  light.shadow.mapSize.set(1024, 1024);
  light.shadow.camera.near = 1;
  light.shadow.camera.far = 30;
  light.shadow.camera.left = -10;
  light.shadow.camera.right = 10;
  light.shadow.camera.top = 10;
  light.shadow.camera.bottom = -10;
  return light;
}

function handleKeyDown(event) {
  if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
    moveBy(-1);
  }

  if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
    moveBy(1);
  }

  if (event.key === " " && !state.playing) {
    resetGame();
  }
}

function moveBy(direction) {
  if (!state.playing) {
    return;
  }

  state.laneIndex = THREE.MathUtils.clamp(state.laneIndex + direction, 0, lanes.length - 1);
  state.targetX = lanes[state.laneIndex];
}

function resetGame() {
  state.obstacles.forEach((obstacle) => scene.remove(obstacle));
  state.obstacles = [];
  state.laneIndex = 1;
  state.targetX = lanes[1];
  state.score = 0;
  state.speed = startSpeed;
  state.spawnTimer = 0.25;
  state.spawnEvery = 1.05;
  state.playing = true;

  player.position.x = state.targetX;
  player.rotation.set(0, 0, 0);
  gameOverEl.hidden = true;
  updateHud();
}

function tick(timestamp) {
  timer.update(timestamp);
  const deltaTime = Math.min(timer.getDelta(), 0.05);

  if (state.playing) {
    updatePlayer(deltaTime);
    updateObstacles(deltaTime);
    updateDifficulty(deltaTime);
    checkCollision();
  } else {
    player.rotation.y += deltaTime * 0.8;
  }

  stars.rotation.y += deltaTime * 0.025;
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}

function updatePlayer(deltaTime) {
  player.position.x = THREE.MathUtils.damp(player.position.x, state.targetX, 14, deltaTime);
  player.rotation.z = THREE.MathUtils.damp(
    player.rotation.z,
    (state.targetX - player.position.x) * -0.12,
    10,
    deltaTime,
  );
}

function updateObstacles(deltaTime) {
  state.spawnTimer -= deltaTime;

  if (state.spawnTimer <= 0) {
    spawnObstacle();
    state.spawnTimer = state.spawnEvery;
  }

  for (let i = state.obstacles.length - 1; i >= 0; i -= 1) {
    const obstacle = state.obstacles[i];
    obstacle.position.z += state.speed * deltaTime;
    obstacle.rotation.x += deltaTime * 1.4;
    obstacle.rotation.y += deltaTime * 0.8;

    if (obstacle.position.z > 8) {
      scene.remove(obstacle);
      state.obstacles.splice(i, 1);
      state.score += 1;
      updateHud();
    }
  }
}

function updateDifficulty(deltaTime) {
  state.speed += deltaTime * 0.32;
  state.spawnEvery = THREE.MathUtils.clamp(state.spawnEvery - deltaTime * 0.006, 0.55, 1.05);
  speedEl.textContent = `${(state.speed / startSpeed).toFixed(1)}x`;
}

function spawnObstacle() {
  const obstacle = new THREE.Mesh(obstacleGeometry, obstacleMaterial);
  obstacle.castShadow = true;
  obstacle.receiveShadow = true;
  obstacle.position.set(lanes[randomLaneIndex()], 0.82, -30);
  obstacle.rotation.set(
    THREE.MathUtils.randFloat(0, Math.PI),
    THREE.MathUtils.randFloat(0, Math.PI),
    0,
  );

  state.obstacles.push(obstacle);
  scene.add(obstacle);
}

function randomLaneIndex() {
  let lane = Math.floor(Math.random() * lanes.length);
  const lastObstacle = state.obstacles.at(-1);

  if (lastObstacle && lanes[lane] === lastObstacle.position.x) {
    lane = (lane + 1) % lanes.length;
  }

  return lane;
}

function checkCollision() {
  playerBounds.setFromObject(player);

  const hit = state.obstacles.some((obstacle) => {
    obstacleBounds.setFromObject(obstacle);
    return playerBounds.intersectsBox(obstacleBounds);
  });

  if (hit) {
    endGame();
  }
}

function endGame() {
  state.playing = false;
  gameOverEl.hidden = false;

  if (state.score > state.best) {
    state.best = state.score;
    localStorage.setItem("cube-dodger-best", String(state.best));
  }

  updateHud();
}

function updateHud() {
  scoreEl.textContent = state.score;
  bestEl.textContent = state.best;
  speedEl.textContent = `${(state.speed / startSpeed).toFixed(1)}x`;
}

function resize() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const aspect = width / height;

  if (aspect < 0.7) {
    camera.position.set(0, 9.4, 17);
    camera.lookAt(0, 0.8, -8);
  } else {
    camera.position.set(0, 7.2, 11);
    camera.lookAt(0, 0.8, -5);
  }

  camera.aspect = aspect;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height, false);
}

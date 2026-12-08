# Cube Dodger

Cube Dodger is a small Three.js browser game where the player shifts between three lanes to avoid incoming cubes. It is intentionally compact, but it already has the core pieces used in larger WebGL games: a scene, camera, renderer, animation loop, collision checks, HUD state, and responsive controls.

## Features

- Three-lane dodging with keyboard controls and mobile touch buttons.
- Increasing speed and spawn rate as the run goes on.
- Score, best score, and speed multiplier HUD.
- Collision detection with `THREE.Box3`.
- Responsive camera positioning for mobile and desktop.
- Local best-score persistence with `localStorage`.

## What it teaches

- A Three.js scene is the world that holds everything.
- A camera decides what part of that world the player sees.
- A renderer draws the scene into the browser canvas.
- A mesh is a visible object made from geometry and material.
- The animation loop updates the game, then renders the next frame.
- Delta time keeps movement consistent across fast and slow machines.
- Collision checks decide when two objects touch.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL printed by the dev server.

## Controls

- Move left: `ArrowLeft` or `A`
- Move right: `ArrowRight` or `D`
- Restart after game over: `Space` or the restart button

## Files

- `index.html` creates the canvas and lightweight game UI.
- `src/styles.css` makes the game fill the browser window.
- `src/main.js` contains the Three.js scene and the game logic.

## Useful experiment ideas

- Change the player cube color in `createPlayer`.
- Change `startSpeed` to make the game easier or harder.
- Add a fourth lane by updating the `lanes` array.
- Make obstacles taller or wider by changing `obstacleGeometry`.

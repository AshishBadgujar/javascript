# Cube Dodger

This is the first browser game in the learning path. It is intentionally small, but it already has the pieces you will use again and again in Three.js games.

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

## Files

- `index.html` creates the canvas and lightweight game UI.
- `src/styles.css` makes the game fill the browser window.
- `src/main.js` contains the Three.js scene and the game logic.

## Useful experiment ideas

- Change the player cube color in `createPlayer`.
- Change `startSpeed` to make the game easier or harder.
- Add a fourth lane by updating the `lanes` array.
- Make obstacles taller or wider by changing `obstacleGeometry`.

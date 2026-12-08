# Three.js Basics

Three.js Basics is a minimal starter scene for learning the first moving pieces of Three.js. It creates a scene, camera, cube mesh, directional light, and WebGL renderer, then animates the cube with a simple render loop.

## Features

- Plain JavaScript Three.js setup with no framework.
- Perspective camera positioned in front of the scene.
- Green rotating cube built from `BoxGeometry` and `MeshStandardMaterial`.
- Directional light for basic shading.
- Full-window WebGL renderer appended directly to the page.

## Run it

```bash
npm install
npx vite --host 127.0.0.1
```

Then open the local URL printed by Vite.

## Files

- `index.html` loads the module script and removes the default body margin.
- `main.js` creates the Three.js scene, camera, mesh, light, renderer, and animation loop.
- `package.json` lists the Three.js and Vite dependencies.

## Useful experiment ideas

- Change the cube color in `cubeMaterial`.
- Try a different geometry, such as `SphereGeometry` or `TorusGeometry`.
- Move the camera closer or farther away with `camera.position.z`.
- Add a resize handler so the canvas updates when the browser window changes size.

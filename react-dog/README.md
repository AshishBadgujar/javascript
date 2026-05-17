# React Dog

React Dog is a React and Three.js scene built with Vite, React Three Fiber, and Drei. It renders an animated dog GLB model over a full-screen background and applies custom matcap and normal textures to the model at runtime.

## Features

- React-powered Three.js rendering through `@react-three/fiber`.
- Drei helpers for GLTF loading, texture loading, and animation playback.
- Animated compressed dog model loaded from `public/models/dog.drc.glb`.
- Custom dog material using a normal map and matcap texture.
- Branch material using diffuse and normal textures.
- Full-screen canvas with a fixed background image.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite.

## Scripts

- `npm run dev` starts the development server.
- `npm run build` creates a production build.
- `npm run preview` serves the production build locally.
- `npm run lint` runs ESLint.

## Files

- `src/App.jsx` owns the full-screen canvas and page structure.
- `src/components/Dog.jsx` loads the model, textures, animation, material setup, camera, and light.
- `src/App.css` contains the page reset and section layout.
- `public/models/dog.drc.glb` is the animated dog model.
- `public/` also contains the background, normal maps, branch textures, icons, and matcap textures.

## Useful experiment ideas

- Swap `/matcap/mat-2.png` for another matcap texture.
- Adjust the dog position or rotation in `Dog.jsx`.
- Add `OrbitControls` if you want to inspect the model interactively.
- Replace the fixed background image with another environment or scene backdrop.

# 3D CAD models

Drop web-ready 3D files into `public/models/`, then point a project at them in `src/data/projects.js`:

```js
modelUrl: "/models/thestral-aerothon-2026.glb",
modelUpAxis: "z",          // only if it loads lying on its side (common for STL from CAD)
modelCaption: "Fusion 360 assembly, simplified for web",
```

The project page picks it up automatically: orbit / zoom / pan, reset view,
auto-rotate, wireframe and fullscreen. Projects with `modelUrl: null` show the
cover image and a "CAD model in preparation" note instead.

## Formats

| Format | Use it for |
| --- | --- |
| `.glb` (preferred) | One file, keeps colours/materials, smallest. |
| `.gltf` | Works, but keep any `.bin` / textures next to it with the same relative paths. |
| `.stl` | Fine for single parts or small assemblies. No colours; shown in a neutral grey. |

## Keep it light (aim for < 5 MB, ideally < 2 MB)

1. Export from SolidWorks / Fusion 360 / Onshape as STEP, then convert to GLB
   (e.g. Blender: *File → Import STEP/STL → File → Export glTF 2.0 (.glb)*).
2. Remove fasteners, internal wiring and anything not visible from outside.
3. Reduce triangles (Blender *Decimate* modifier at 0.2–0.5 is usually invisible).
4. Optional: `npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt`
   gives big savings. (Draco compression is **not** enabled in the viewer; use meshopt
   or none.)

Units don't matter: the viewer centres and scales every model to fit.

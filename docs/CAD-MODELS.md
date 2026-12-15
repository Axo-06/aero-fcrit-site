# 3D CAD models

Each project page has a free-orbit 3D viewer: drag to rotate in **any** direction (over the
top, under the belly, nose to tail, no angle locks), right-drag / two-finger drag to pan,
scroll / pinch to zoom, with inertia. Toolbar: Reset View, Auto-Rotate (off by default;
any drag switches it off), Wireframe / Solid, Fullscreen.
Keyboard (click the viewer first): arrows rotate, Shift + arrows pan, + / - zoom.

## The two division models

| Division | Project | File to add |
| --- | --- | --- |
| Team Thestral (multirotor) | AeroTHON 2026 | `public/models/thestral.glb` |
| Team Garuda (fixed-wing) | DDC 2026 Fixed-Wing | `public/models/garuda.glb` |

Both are already wired in `src/data/projects.js`. **Until a file exists, the page shows the
cover photo with "CAD model in preparation"** and a clearly labelled placeholder preview, so
nothing breaks. Drop the file in, push, and the real model appears.

## Using a different file type or another project

In `src/data/projects.js`, on the project:

```js
modelUrl: "/models/garuda.stl",   // .glb (best) · .gltf · .stl · .obj
modelUpAxis: "z",                 // set for CAD exports that load lying on their side
modelRotation: [0, 180, 0],       // optional extra turn in degrees [x, y, z], e.g. if the nose faces backwards
modelCaption: "Fusion 360 assembly, simplified for web",   // optional line under the viewer
```

**Orientation:** glTF/GLB is Y-up and usually loads correctly. SolidWorks, Fusion 360 and
Onshape STL/OBJ exports are normally **Z-up**, so add `modelUpAxis: "z"`. If the nose then
points the wrong way, use `modelRotation` (90 / 180 / 270 around Y). The viewer centres the
model, sits it on the grid and frames the camera automatically; units don't matter.

## Formats

| Format | Notes |
| --- | --- |
| `.glb` (preferred) | One file, keeps colours/materials, smallest. Meshopt compression supported. |
| `.gltf` | Keep any `.bin` / textures next to it with the same relative paths. |
| `.stl` | Single parts or simple assemblies. No colours; shown in neutral grey. |
| `.obj` | Geometry only (an `.mtl` is ignored); shown in neutral grey. |

## Keep it light (aim for < 5 MB, ideally < 2 MB)

1. Export STEP from CAD, then convert to GLB (e.g. Blender: *File → Import → STL/OBJ*, or the
   STEP importer add-on → *File → Export → glTF 2.0 (.glb)*).
2. Delete fasteners, wiring and hidden internals.
3. Reduce triangles (Blender *Decimate* modifier 0.2–0.5 is usually invisible).
4. Optional: `npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt`.
   (Draco compression is not enabled in the viewer; use meshopt or none.)

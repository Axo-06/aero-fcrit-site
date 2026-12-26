# CAD videos

Project pages show rendered videos of the CAD model, so the geometry never reaches the visitor.
Never put CAD files (`.glb`, `.step`, `.stl`, ...) in `public/` or commit them: anything there can
be downloaded. `.gitignore` blocks the common formats.

## Files to add

Put these in `public/media/cad/`. The paths are already set in `src/data/projects.js`.

| Project | Turntable | Exploded view |
| --- | --- | --- |
| AeroTHON 2026 (Thestral) | `thestral-spin/000.webp` to `071.webp` | `thestral-exploded.mp4` + `.jpg` |
| DDC 2026 Fixed-Wing (Garuda) | `garuda-spin/000.webp` to `071.webp` | `garuda-exploded.mp4` + `.jpg` |

Until a clip exists, its view says "video in preparation". For another project, copy the
`cadVideos` block. If there is no clip for a view, leave that view out and its button disappears.

## Drag-to-spin turntable

Instead of a video, a turntable can be a folder of images that the visitor turns by dragging:

```js
turntable: { frames: "/media/cad/garuda-spin/", count: 72, start: 38 }
```

Render one full turn with the camera circling the level, assembled model (72 frames = every 5°),
16:10, transparent background, and save as `000.webp`, `001.webp`, ... `start` is the first view shown.
The images are only pictures of the outside, but treat them like the videos: they can be saved.

## Rendering

- 16:10 (1920 x 1200), dark background, 8-12 s, no sound.
- Vertical clip: crop it to 4:5 (`crop=1080:1350` before `drawtext`, without the `scale`) and add
  `portrait: true` to the clip in `projects.js`.
- To make the background disappear into the page, render on pure black (#000) and add `blend: true`.
  Keep the model away from the frame edges, or fade the edges to black, so nothing is cut off sharply.
- Turntable: one full 360° turn, so it loops cleanly.
- Exploded: assembled, move apart, hold 2-3 s, move back together, so it loops cleanly.
- Fusion 360: Animation workspace. SolidWorks: exploded view + Motion Study Animation Wizard.

## Before publishing an exploded view

It shows internal layout that a turntable does not. Hide parts you want kept private, group
subassemblies so they move as one block, and leave out dimensions, part names and close-ups.

## Compress, watermark and make the poster

```powershell
ffmpeg -i raw.mp4 -an -vf "scale=1600:-2,drawtext=fontfile='C\:/Windows/Fonts/arial.ttf':text='AeroFCRIT':fontcolor=white@0.35:fontsize=h/22:x=w-tw-40:y=40" -c:v libx264 -crf 24 -preset slow -pix_fmt yuv420p -movflags +faststart garuda-exploded.mp4
```

```powershell
ffmpeg -i garuda-exploded.mp4 -frames:v 1 -update 1 garuda-exploded.jpg
```

Aim for under 5 MB per clip; raise `-crf` to 28 if it is bigger.

<div align="center">

<a href="https://oybek2009-chess.github.io/reality-angel/">
  <img src="dist/assets/social-cover.jpg" width="100%" alt="R/A Signal Lab: REALITY, ANGEL and SPACE"/>
</a>

# R/A SIGNAL LAB

**An experimental optical, acoustic and spatial workstation for the browser, with a complete visual reference archive.**

[**Launch the laboratory ↗**](https://oybek2009-chess.github.io/reality-angel/) · [REALITY](https://oybek2009-chess.github.io/reality-angel/?mode=reality) · [ANGEL](https://oybek2009-chess.github.io/reality-angel/?mode=angel) · [SPACE](https://oybek2009-chess.github.io/reality-angel/?mode=space) · [ARCHIVE](https://oybek2009-chess.github.io/reality-angel/?mode=archive)

![Version](https://img.shields.io/badge/version-4.2-84e9f5?style=flat-square)
![Browser](https://img.shields.io/badge/platform-browser-161e2a?style=flat-square)
![Privacy](https://img.shields.io/badge/processing-local-84d9b3?style=flat-square)
![Dependencies](https://img.shields.io/badge/dependencies-zero-f4b2d6?style=flat-square)

</div>

## A signal becomes an environment

R/A translates pixels and frequencies into expressive visual systems. The interface combines the author's **Kayfiyat** Liquid Glass approach with original CRT-inspired optics, dimensional signal spaces, and restrained, responsive lighting. All effects are computed in the browser.

| Workspace | Purpose |
| --- | --- |
| **REALITY** / F1 | Manipulate images, inspect their pixels, and export the result. |
| **ANGEL** / F2 | Explore live microphone or local audio with analytical and artistic visualizations. |
| **SPACE** / F3 | Orbit procedural 3D environments driven by images, sound, or generated geometry. |
| **ARCHIVE** / F4 | Browse and use all nine supplied visual references. |

## REALITY — optical laboratory

- Six core presets: CRT, RGB shift, pixel array, monochrome, dithering, original.
- Nine additional presets: posterize, thermal, edge map, negative, crimson pixel, threshold, ASCII, halftone, archive smear.
- Thirteen adjustable optical parameters, including hue, gamma, chromatic shift, vignette and solarization.
- Local image upload, clipboard paste and drag-and-drop; interactive A/B comparison; undo/redo; randomize.
- Source RGB histogram, average luminance and contrast, color palette with hex copying, luminance map.
- Export image to PNG / JPEG / WebP, source analysis JSON, ASCII text or reusable JSON effect recipe. Import a saved recipe.
- Image processing is capped at 1800 pixels on the long edge.

## ANGEL — acoustic laboratory

- Local audio playback, seeking, loop, volume and microphone analysis (permission required, no microphone playback).
- FFT resolution from 1024 to 8192, adjustable smoothing, spectral bars, scrolling spectrogram, oscilloscope and band telemetry.
- Artistic Wave, Bars, Orbit, Ribbon and Dust modes; freeze and capture.
- Peak, RMS, dominant frequency and dBFS readouts; telemetry JSON export.
- A local command shell with history. Type `help` to discover commands, including `fft 4096`, `viz ribbon`, `space`, `status` and `capture`.
- A synthetic, **silent** visual demo when no audio file or microphone is active; it is not a recording.

## SPACE — spatial engine

| Scene | Data / geometry |
| --- | --- |
| Atmosphere | Procedural 3D cloud particles, perspective chamber and ambient light |
| Relief | Current image's luminance projected into a 3D mesh |
| Score | Live or demo frequency history rendered as a dimensional waterfall |
| Projection | Generated voxel structures and stylized floor shadows (not QR codes) |
| Diagnostics | Current image statistics and luminance-driven circuit geometry |
| Void | Procedural particle field and optical rings |
| Biosphere | Layered procedural clouds, luminance terrain and water plane |

Drag to orbit, scroll to zoom, or use the arrow keys. Adjust depth, light, speed, density, grid and lighting palette. Freeze or export the current scene as PNG.

## ARCHIVE — complete visual reference library

All nine original user-supplied WebP images are included unchanged: cloud chamber, layered biosphere, black field, archive poster, ASCII archive, crimson pixel graphics, spatial score, voxel projection and circuit atlas. Browse each image in an uncropped preview, expand to a full-size viewer, download the exact source, send it into REALITY for effects, use it as ANGEL's visual background, or explore its image luminance as a 3D relief. The supplied score is a silent visual reference only. All images remain individual assets under `dist/assets/archive/`.

## Appearance

Liquid Glass is enabled at startup. All interface panels and controls use exact square 90-degree corners, retaining translucency, reflections and lighting. Switch to a simpler opaque interface when desired. Choose adaptive, cyan, rose, crimson, amber, monochrome or void palettes; adjust reflection and ambient motion. The visual engine honors the system's reduced-motion preference for ambient animation.

## Run locally

```sh
git clone https://github.com/oybek2009-chess/reality-angel.git
cd reality-angel
python -m http.server 8080 --directory dist
```

Open `http://localhost:8080`. The public deployment is served by GitHub Pages; microphone access requires HTTPS or a trusted local context.

## Architecture

- HTML, CSS and modern JavaScript; no build step or external runtime dependencies.
- Canvas 2D pixel operations, Web Audio API analysis, and a custom perspective projection renderer with camera orbit.
- Responsive interface with keyboard shortcuts, adaptive layout and local file exports.
- No backend, file uploads to a server, or audio recording. Media and signal processing stay in your browser.
- `dist/index.html` — interface and metadata
- `dist/style.css` — adaptive glass materials and layout
- `dist/app.js` — image, audio and spatial engines
- `dist/assets/` — demonstration artwork and social cover

**Developed by [oybek2009-chess](https://github.com/oybek2009-chess).** The original user-provided visual references informed the creative direction; the new spatial scenes and effects are independent implementations.


<div align="center">

<a href="https://oybek2009-chess.github.io/reality-angel/">
  <img src="dist/assets/social-cover.jpg" width="100%" alt="R/A Signal Lab: REALITY, ANGEL and CORE PACK"/>
</a>

# R/A SIGNAL LAB

**An experimental optical, acoustic and pixel identity workstation for the browser.**

[**Launch the laboratory ↗**](https://oybek2009-chess.github.io/reality-angel/) · [REALITY](https://oybek2009-chess.github.io/reality-angel/?mode=reality) · [ANGEL](https://oybek2009-chess.github.io/reality-angel/?mode=angel) · [CORE PACK](https://oybek2009-chess.github.io/reality-angel/?mode=core)

![Version](https://img.shields.io/badge/version-5.3-84e9f5?style=flat-square)
![Browser](https://img.shields.io/badge/platform-browser-161e2a?style=flat-square)
![Privacy](https://img.shields.io/badge/processing-local-84d9b3?style=flat-square)
![Dependencies](https://img.shields.io/badge/dependencies-zero-f4b2d6?style=flat-square)

</div>

## A signal becomes an environment

R/A translates pixels and frequencies into expressive visual systems. The interface combines the author's **Kayfiyat** Liquid Glass approach with original CRT-inspired optics, and restrained, responsive lighting. All effects are computed in the browser.

| Workspace | Purpose |
| --- | --- |
| **REALITY** / F1 | Manipulate images, inspect their pixels, and export the result. |
| **ANGEL** / F2 | Explore live microphone or local audio with analytical and artistic visualizations. |
| **CORE PACK** / F3 | Construct, save and share pixel characters. |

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
- A local command shell with history. Type `help` to discover commands, including `fft 4096`, `viz ribbon`, `status` and `capture`.
- A synthetic, **silent** visual demo when no audio file or microphone is active; it is not a recording.

## CORE PACK — pixel identity workshop

- Fifteen visual categories with 100 individually rendered variants each (1,500 catalog entries; raster output uniqueness tested against the default character): hair, face, skin tone, eyes, brows, nose, lips, body, tops, bottoms, opaque base layers, footwear, headwear, eyewear and accessories.
- Searchable preview tiles, independent color controls, four palettes, background choice, outline and random character generator.
- Optional self-entered identity fields, including age, gender, nationality, ethnicity, heritage, country, interests and biography. No traits inferred from identity.
- Automatic local draft and up to 35 saved character slots; PNG (128 × 128), reversible JSON and appearance-only ASCII/NFO exports; JSON import.
- Shareable URL with appearance encoded in the fragment. Profile information is excluded unless explicitly opted in. Data remains on the device by default.
- Native 128 × 128 integer-raster pixel artwork generated in Canvas, inspired by monochrome terminal and NFO aesthetics.

### Photo and camera studio

- Import an image locally or capture a frame with a user-enabled camera (HTTPS and permission required). No microphone, uploads, or face recognition.
- Interactive square crop, zoom, horizontal/vertical positioning, 32–128 pixel detail, 16–128 adaptive colors, contrast, dithering and color styles.
- Create a matched, editable 128 × 128 character using a simplified 32 × 32 indexed face reference and sampled hair, skin, eye and clothing colors. Auto-fit suggests face alignment (native face localization when supported, local color-based fallback otherwise); adjust crop and zoom manually for best results. This is an artistic approximation, not identity recognition or full-body reconstruction.
- Live matched-character and portrait previews; optional Photo Face toggle and manual facial-feature editing. A separate pixel portrait workflow remains available.
- Switch between character and portrait; save either locally or export PNG/JSON. Shared character links omit both portrait and face-reference image data; local saves and JSON exports preserve them. Camera tracks stop on capture, closing the editor or leaving the page.


For best results, use a clear, front-facing photo and align the eyes and jaw with the face guide before creating the character. Camera permissions are requested only when the camera is opened.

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
- Canvas 2D pixel operations, Web Audio API analysis.
- Responsive interface with keyboard shortcuts, adaptive layout and local file exports.
- No backend, file uploads to a server, or audio recording. Media and signal processing stay in your browser.
- `dist/index.html` — interface and metadata
- `dist/style.css` — adaptive glass materials and layout
- `dist/app.js` — image and audio engines
- `dist/core.js`, `dist/core.css` — pixel identity editor and interface
- `dist/assets/` — demonstration artwork and social cover

**Developed by [oybek2009-chess](https://github.com/oybek2009-chess).** The original user-provided visual references informed the creative direction; the visual effects are independent implementations.


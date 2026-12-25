# R/A Signal Lab · v3.1
A browser-only image and audio workstation with a Liquid Glass interface inspired by the author's **Kayfiyat** project. No files are sent to a server.

[Open the live project](https://oybek2009-chess.github.io/reality-angel/)

## REALITY (F1)
Load, drop or paste an image. Choose six effect presets, tune glitch, scanlines, pixel size, exposure, saturation, contrast and noise. Undo/redo and randomize effects; drag the A/B divider to compare with the original. Inspect RGB histogram, luminance, channel levels, palette and signal map. Export PNG/JPEG/WebP or an analysis JSON. Image processing is capped at 1800 pixels on the long edge for responsiveness.

## ANGEL (F2)
Load local audio or enable the microphone (HTTPS and permission required; no microphone playback). Seek, loop, control volume, freeze visualizations, choose wave/bars/orbit, adjust FFT size and smoothing; view FFT, spectrogram, waveform, frequency bands and dBFS. Capture PNG graphs and art or export telemetry JSON. The silent demo is synthetic visualization only. Type `help` into the terminal for commands.

## Controls
F1 / F2 switches modes; F11 or the fullscreen button enters fullscreen where supported. CRT is optional and scoped to the artwork. Glass transparency can be toggled. Responsive layout works on smaller screens through natural page scrolling.

## Development
Serve `dist/` with any static HTTP server. GitHub Actions publishes it to GitHub Pages. No dependencies or backend.

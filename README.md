# REALITY / ANGEL
A browser-local, dual-mode CRT image and audio laboratory.
- F1 / F2 switch modes. Fullscreen button or F11.
- REALITY: upload/drop an image, change presets and controls, inspect histogram and channel metrics, export PNG. Processing is capped at 1800 pixels on the longest edge.
- ANGEL: load local audio, play/pause, or enable microphone (HTTPS and permission required). Inspect live FFT, waveform, spectrogram and frequency bands. Demo is silent synthetic visualization, not recorded audio. Type help in the terminal.
- The two user-supplied reference images are bundled as visual samples. All file processing happens locally.

## GitHub Pages
Push this directory to a GitHub repository's main branch. Open Settings > Pages and select GitHub Actions as the source. The included workflow publishes dist/.
For local use, open dist/index.html, or serve dist/ over HTTP. Microphone requires a secure context (HTTPS or localhost).

No dependencies or API keys.

## Version 2.0
- A/B wipe comparison, fit/fill view, exposure control, dithering, 1800px processing limit, source palette and luminance map.
- CRT overlay toggle, accessible focus states, improved compact layout.
- Log-frequency spectrum and spectrogram, visualization intensity, freeze/resume, loop, stop, and PNG capture of signal graphs.
- Terminal command history (Up/Down), freeze, capture, loop commands.

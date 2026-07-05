# 白判 · Shiro-ban

**小さな点から、美しい絵を。**  
*From tiny dots, beautiful pictures.*

---

## About

**白判 (Shiro-ban)** is a free, browser-based image-to-pixel-art converter with a calm Japanese-inspired design. Upload any picture, adjust pixel size and color palettes, and download crisp pixel art — all without AI and without sending your images to a server.

The name *白判* means “white block”: each pixel is a small, deliberate mark. That idea shapes both the tool and the minimal cream-and-ink interface.

---

## Features

### Core conversion
- **Client-side processing** — images are never uploaded; everything runs in your browser
- **Accurate pixel grids** — no AI; the pixel size you set is the grid you get
- **Supported formats** — PNG, JPG, WebP, SVG input
- **Pixel size** — adjustable from 1 to 64

### Palettes & color
- **Built-in palettes** — Pico-8, Lost Century, Sweetie 16
- **Lospec import** — paste a [Lospec](https://lospec.com/palette-list) palette URL to load custom palettes
- **Saved palettes** — imported palettes persist in your browser (`localStorage`)
- **Dithering** — optional Floyd–Steinberg when a palette is applied

### Customize
- **Brightness, contrast, saturation** — sliders from −100 to +100
- **Grayscale** — one-click monochrome
- **Live preview** — see original and result side by side

### Export
- **Formats** — PNG, JPEG, WebP
- **Size modes**
  - **Grid (1×)** — download at the exact pixel grid size
  - **Original** — scale back to the source image dimensions
  - **Custom scale** — multiply grid size from 1× to 64×
- **JPEG quality** — adjustable when exporting as JPEG
- **Background** — transparent PNG/WebP or solid background color

### Experience
- **English / 日本語** — language switcher in the header
- **Demo presets** — Art, Texture, and Setting examples with one click
- **Example chips** — Sunrise, Cobblestone, Mt. Fuji under the upload zone
- **Smooth scroll** — trying a demo scrolls you to the converter automatically

---

## How to use

1. **Open the app** and upload an image (click, drag-and-drop) or try a demo / example.
2. **Set pixel size** with the slider — smaller values = more detail, larger = chunkier blocks.
3. **Optional: apply a palette** — choose one from the dropdown and enable “Apply palette”.
4. **Optional: customize** — tweak brightness, contrast, saturation, grayscale, or dithering.
5. **Export** — pick format (PNG / JPEG / WebP), size mode, and background options, then click **Download**.

All processing stays on your device. Only Lospec palette imports contact the server (to fetch palette JSON from lospec.com — not your images).

---

## Getting started (development)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production

```bash
npm run build
npm start
```

---

## Tech stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 15 (App Router) |
| UI | React 19, Tailwind CSS 4 |
| Image processing | HTML5 Canvas (client-side) |
| i18n | Custom React context (EN / JA) |
| Palette import | Lospec API via `/api/lospec` |
| Deploy | Vercel-ready |

---

## Project structure

```
app/              Pages, layout, Lospec API route
components/       Upload, controls, preview, demos, FAQ, i18n UI
lib/              Pixel engine, palettes, settings, storage, translations
public/examples/  Demo images (Sunrise, Cobblestone, Mt. Fuji)
```

---

## License & usage

Generated images are **yours** to use for any purpose, including commercial use. Shiro-ban does not claim ownership over outputs.

You are responsible for ensuring your **source image** license allows derivative use.

---

Made with care · **白判 Shiro-ban**

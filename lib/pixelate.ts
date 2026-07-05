import type { ExportFormat, ProcessingOptions } from "./settings";

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const full =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

function colorDistance(
  r1: number,
  g1: number,
  b1: number,
  r2: number,
  g2: number,
  b2: number
): number {
  return (r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2;
}

function nearestPaletteColor(
  r: number,
  g: number,
  b: number,
  palette: string[]
): [number, number, number] {
  let best = hexToRgb(palette[0]);
  let bestDist = Infinity;

  for (const hex of palette) {
    const [pr, pg, pb] = hexToRgb(hex);
    const dist = colorDistance(r, g, b, pr, pg, pb);
    if (dist < bestDist) {
      bestDist = dist;
      best = [pr, pg, pb];
    }
  }

  return best;
}

function distributeError(
  buffer: Float32Array,
  width: number,
  height: number,
  x: number,
  y: number,
  errR: number,
  errG: number,
  errB: number
): void {
  const add = (nx: number, ny: number, factor: number) => {
    if (nx < 0 || ny < 0 || nx >= width || ny >= height) return;
    const i = (ny * width + nx) * 4;
    buffer[i] = Math.min(255, Math.max(0, buffer[i] + errR * factor));
    buffer[i + 1] = Math.min(255, Math.max(0, buffer[i + 1] + errG * factor));
    buffer[i + 2] = Math.min(255, Math.max(0, buffer[i + 2] + errB * factor));
  };

  add(x + 1, y, 7 / 16);
  add(x - 1, y + 1, 3 / 16);
  add(x, y + 1, 5 / 16);
  add(x + 1, y + 1, 1 / 16);
}

function quantizeToPalette(
  data: ImageData,
  palette: string[],
  dither: ProcessingOptions["dither"]
): void {
  const { width, height } = data;
  const buffer = new Float32Array(data.data.length);
  for (let i = 0; i < data.data.length; i++) {
    buffer[i] = data.data[i];
  }

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      if (buffer[idx + 3] === 0) continue;

      const [r, g, b] = nearestPaletteColor(
        buffer[idx],
        buffer[idx + 1],
        buffer[idx + 2],
        palette
      );

      if (dither === "floyd-steinberg") {
        const errR = buffer[idx] - r;
        const errG = buffer[idx + 1] - g;
        const errB = buffer[idx + 2] - b;
        distributeError(buffer, width, height, x, y, errR, errG, errB);
      }

      data.data[idx] = r;
      data.data[idx + 1] = g;
      data.data[idx + 2] = b;
    }
  }
}

function buildFilter(options: ProcessingOptions): string {
  const brightness = 100 + options.brightness;
  const contrast = 100 + options.contrast;
  const saturation = options.grayscale ? 0 : 100 + options.saturation;
  return `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`;
}

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = src;
  });
}

export function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return loadImage(URL.createObjectURL(file));
}

export type PixelateResult = {
  imageData: ImageData;
  gridWidth: number;
  gridHeight: number;
  originalWidth: number;
  originalHeight: number;
};

export function pixelateImage(
  source: HTMLImageElement,
  pixelSize: number,
  palette: string[] | null,
  applyPalette: boolean,
  options: ProcessingOptions
): PixelateResult {
  const originalWidth = source.naturalWidth;
  const originalHeight = source.naturalHeight;
  const gridWidth = Math.max(1, Math.floor(originalWidth / pixelSize));
  const gridHeight = Math.max(1, Math.floor(originalHeight / pixelSize));

  const small = document.createElement("canvas");
  small.width = gridWidth;
  small.height = gridHeight;
  const ctx = small.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");

  ctx.imageSmoothingEnabled = false;
  ctx.filter = buildFilter(options);
  ctx.drawImage(source, 0, 0, gridWidth, gridHeight);
  ctx.filter = "none";

  const data = ctx.getImageData(0, 0, gridWidth, gridHeight);

  if (applyPalette && palette && palette.length > 0) {
    quantizeToPalette(data, palette, options.dither);
  }

  return {
    imageData: data,
    gridWidth,
    gridHeight,
    originalWidth,
    originalHeight,
  };
}

export function renderToCanvas(
  imageData: ImageData,
  scale: number
): HTMLCanvasElement {
  const out = document.createElement("canvas");
  out.width = imageData.width * scale;
  out.height = imageData.height * scale;
  const ctx = out.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");

  const temp = document.createElement("canvas");
  temp.width = imageData.width;
  temp.height = imageData.height;
  const tempCtx = temp.getContext("2d");
  if (!tempCtx) throw new Error("Canvas not supported");
  tempCtx.putImageData(imageData, 0, 0);

  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(temp, 0, 0, out.width, out.height);
  return out;
}

export function compositeWithBackground(
  canvas: HTMLCanvasElement,
  backgroundColor: string
): HTMLCanvasElement {
  const out = document.createElement("canvas");
  out.width = canvas.width;
  out.height = canvas.height;
  const ctx = out.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");
  ctx.fillStyle = backgroundColor;
  ctx.fillRect(0, 0, out.width, out.height);
  ctx.drawImage(canvas, 0, 0);
  return out;
}

export function getExportScale(
  result: PixelateResult,
  sizeMode: "grid" | "original" | "custom",
  customScale: number
): number {
  if (sizeMode === "grid") return 1;
  if (sizeMode === "original") {
    return Math.max(
      1,
      Math.floor(result.originalWidth / result.gridWidth)
    );
  }
  return Math.max(1, customScale);
}

const MIME_TYPES: Record<ExportFormat, string> = {
  png: "image/png",
  jpeg: "image/jpeg",
  webp: "image/webp",
};

export function downloadCanvas(
  canvas: HTMLCanvasElement,
  filename: string,
  format: ExportFormat = "png",
  quality = 0.92,
  backgroundColor?: string,
  transparentBackground = true
): void {
  let output = canvas;
  const needsBackground =
    format === "jpeg" || !transparentBackground;

  if (needsBackground) {
    output = compositeWithBackground(
      canvas,
      backgroundColor ?? "#FAF6F0"
    );
  }

  const mime = MIME_TYPES[format];
  const ext = format === "jpeg" ? "jpg" : format;

  output.toBlob(
    (blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename.replace(/\.[^.]+$/, `.${ext}`);
      a.click();
      URL.revokeObjectURL(url);
    },
    mime,
    format === "png" ? undefined : quality
  );
}
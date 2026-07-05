export type DitherMode = "none" | "floyd-steinberg";
export type ExportFormat = "png" | "jpeg" | "webp";
export type ExportSizeMode = "grid" | "original" | "custom";

export type ImageAdjustments = {
  brightness: number;
  contrast: number;
  saturation: number;
  grayscale: boolean;
};

export type ProcessingOptions = ImageAdjustments & {
  dither: DitherMode;
};

export type ExportOptions = {
  format: ExportFormat;
  sizeMode: ExportSizeMode;
  customScale: number;
  jpegQuality: number;
  backgroundColor: string;
  transparentBackground: boolean;
};

export const DEFAULT_ADJUSTMENTS: ImageAdjustments = {
  brightness: 0,
  contrast: 0,
  saturation: 0,
  grayscale: false,
};

export const DEFAULT_PROCESSING: ProcessingOptions = {
  ...DEFAULT_ADJUSTMENTS,
  dither: "none",
};

export const DEFAULT_EXPORT: ExportOptions = {
  format: "png",
  sizeMode: "grid",
  customScale: 8,
  jpegQuality: 0.92,
  backgroundColor: "#FAF6F0",
  transparentBackground: true,
};

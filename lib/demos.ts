export type DemoPreset = {
  id: "art" | "texture" | "setting";
  image: string;
  pixelSize: number;
  paletteId: string;
};

export const DEMO_PRESETS: DemoPreset[] = [
  {
    id: "art",
    image: "/examples/sunrise.svg",
    pixelSize: 22,
    paletteId: "none",
  },
  {
    id: "texture",
    image: "/examples/cobblestone.svg",
    pixelSize: 8,
    paletteId: "lost-century",
  },
  {
    id: "setting",
    image: "/examples/mt-fuji.svg",
    pixelSize: 8,
    paletteId: "pico-8",
  },
];

export const EXAMPLE_CHIPS = [
  {
    id: "sunrise" as const,
    image: "/examples/sunrise.svg",
    pixelSize: 22,
    paletteId: "none",
  },
  {
    id: "cobblestone" as const,
    image: "/examples/cobblestone.svg",
    pixelSize: 8,
    paletteId: "lost-century",
  },
  {
    id: "mtFuji" as const,
    image: "/examples/mt-fuji.svg",
    pixelSize: 8,
    paletteId: "pico-8",
  },
];

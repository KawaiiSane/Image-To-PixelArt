export type PaletteEntry = {
  id: string;
  name: string;
  colors: string[];
  custom?: boolean;
};

export const BUILTIN_PALETTES: PaletteEntry[] = [
  {
    id: "none",
    name: "None",
    colors: [],
  },
  {
    id: "pico-8",
    name: "Pico-8",
    colors: [
      "#000000",
      "#1D2B53",
      "#7E2553",
      "#008751",
      "#AB5236",
      "#5F574F",
      "#C2C3C7",
      "#FFF1E8",
      "#FF004D",
      "#FFA300",
      "#FFEC27",
      "#00E436",
      "#29ADFF",
      "#83769C",
      "#FF77A8",
      "#FFCCAA",
    ],
  },
  {
    id: "lost-century",
    name: "Lost Century",
    colors: [
      "#191919",
      "#663931",
      "#A3472A",
      "#D27D2C",
      "#CCAD5F",
      "#E0C872",
      "#B5B59D",
      "#6E6E59",
      "#4A4A4A",
      "#2E2E2E",
      "#8B4513",
      "#CD853F",
      "#F4A460",
      "#DEB887",
      "#D2B48C",
      "#BC8F8F",
    ],
  },
  {
    id: "sweetie-16",
    name: "Sweetie 16",
    colors: [
      "#1a1c2c",
      "#5d275d",
      "#b13e53",
      "#ef7d57",
      "#ffcd75",
      "#a7f070",
      "#38b764",
      "#257179",
      "#29366f",
      "#3b5dc9",
      "#41a6f6",
      "#73eff7",
      "#f4f4f4",
      "#94b0c2",
      "#566c86",
      "#333c57",
    ],
  },
];

export function getPaletteById(
  id: string,
  customPalettes: PaletteEntry[] = []
): PaletteEntry | undefined {
  return [...BUILTIN_PALETTES, ...customPalettes].find((p) => p.id === id);
}

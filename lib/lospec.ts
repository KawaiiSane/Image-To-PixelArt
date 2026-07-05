import type { PaletteEntry } from "./palettes";

type LospecPalette = {
  name?: string;
  colors?: Array<{ hex: string } | string>;
};

function parseColors(colors: LospecPalette["colors"]): string[] {
  if (!colors) return [];
  return colors
    .map((c) => (typeof c === "string" ? c : c.hex))
    .filter(Boolean)
    .map((hex) => (hex.startsWith("#") ? hex : `#${hex}`));
}

function slugFromUrl(url: string): string | null {
  const match = url.match(/palette-list\/([^/?#]+)/);
  return match?.[1] ?? null;
}

export async function importLospecPalette(
  url: string
): Promise<PaletteEntry> {
  const slug = slugFromUrl(url.trim());
  if (!slug) {
    throw new Error("Invalid Lospec URL. Use a link from lospec.com/palette-list");
  }

  const res = await fetch(`/api/lospec?slug=${encodeURIComponent(slug)}`);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(
      (err as { error?: string }).error ?? "Failed to import palette"
    );
  }

  const data = (await res.json()) as LospecPalette;
  const colors = parseColors(data.colors);

  if (colors.length === 0) {
    throw new Error("No colors found in palette");
  }

  return {
    id: `lospec-${slug}`,
    name: data.name ?? slug,
    colors,
    custom: true,
  };
}

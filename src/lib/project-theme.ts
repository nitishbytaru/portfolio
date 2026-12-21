import type { ProjectTheme } from "@/lib/schema";

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** White text needs a luminance of at most 0.183 to reach 4.5:1. Above that, black always does. */
export const isDark = (hex: string) => luminance(hex) <= 0.183;

/** Inline colours for a themed tile, or undefined so the tile keeps its board tone. */
export const themeStyle = (theme?: ProjectTheme) =>
  theme && { backgroundColor: theme.background, color: isDark(theme.background) ? "#FFFFFF" : "#000000" };

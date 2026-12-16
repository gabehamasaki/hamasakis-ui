import { useState } from "react";

export type Theme = "light" | "dark";

/** Color set, independent of light/dark. "galaxy" is the default in tokens.css; the rest are in palettes.css. */
export type Palette = "galaxy" | "office" | "gameboy" | "sakura" | "ember";

export const PALETTES: readonly Palette[] = ["galaxy", "office", "gameboy", "sakura", "ember"];

const STORAGE_KEY = "theme";
const PALETTE_KEY = "palette";

/** The user's choice or, until there is one, the system's. */
function readTheme(): Theme {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function readPalette(): Palette {
  const saved = localStorage.getItem(PALETTE_KEY);
  return PALETTES.find((palette) => palette === saved) ?? "galaxy";
}

function showTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

function showPalette(palette: Palette) {
  document.documentElement.dataset.palette = palette;
}

/** Called before the first render, so that the app never flashes in the other theme or palette. */
export function startTheme() {
  showTheme(readTheme());
  showPalette(readPalette());
}

export function useTheme() {
  const [theme, setTheme] = useState(readTheme);

  function choose(next: Theme) {
    localStorage.setItem(STORAGE_KEY, next);
    showTheme(next);
    setTheme(next);
  }

  return [theme, choose] as const;
}

export function usePalette() {
  const [palette, setPalette] = useState(readPalette);

  function choose(next: Palette) {
    localStorage.setItem(PALETTE_KEY, next);
    showPalette(next);
    setPalette(next);
  }

  return [palette, choose] as const;
}

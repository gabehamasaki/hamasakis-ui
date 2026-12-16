import { createContext, useContext, type ReactNode } from "react";
import { usePalette, useTheme, type Palette, type Theme } from "../theme";

type ThemeContextValue = readonly [Theme, (next: Theme) => void];
type PaletteContextValue = readonly [Palette, (next: Palette) => void];

const ThemeContext = createContext<ThemeContextValue | null>(null);
const PaletteContext = createContext<PaletteContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useTheme();
  const palette = usePalette();
  return (
    <ThemeContext value={theme}>
      <PaletteContext value={palette}>{children}</PaletteContext>
    </ThemeContext>
  );
}

export function useThemeContext() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("useThemeContext must be used inside <ThemeProvider>");
  return value;
}

export function usePaletteContext() {
  const value = useContext(PaletteContext);
  if (!value) throw new Error("usePaletteContext must be used inside <ThemeProvider>");
  return value;
}

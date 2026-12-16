import { createContext, useContext, type ReactNode } from "react";
import { useTheme, type Theme } from "../theme";

type ThemeContextValue = readonly [Theme, (next: Theme) => void];

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const value = useTheme();
  return <ThemeContext value={value}>{children}</ThemeContext>;
}

export function useThemeContext() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("useThemeContext must be used inside <ThemeProvider>");
  return value;
}

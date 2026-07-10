import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  toggle: () => void;
  setTheme: (t: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = "aperture-theme";

function readInitial(): Theme {
  if (typeof document !== "undefined") {
    if (document.documentElement.classList.contains("dark")) return "dark";
    if (document.documentElement.classList.contains("light")) return "light";
  }
  return "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(readInitial);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const setTheme = useCallback((t: Theme) => setThemeState(t), []);
  const toggle = useCallback(
    () => setThemeState((t) => (t === "dark" ? "light" : "dark")),
    [],
  );

  const value = useMemo(
    () => ({ theme, toggle, setTheme }),
    [theme, toggle, setTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}

/**
 * Resolved chart tokens as concrete color strings, re-read whenever the theme
 * changes. Recharts needs literal colors for gradient stops and tooltips, so
 * we resolve the CSS custom properties here rather than passing `var(--x)`.
 */
export interface ChartTokens {
  viz: string[];
  ink: string;
  ink2: string;
  muted: string;
  line: string;
  lineStrong: string;
  surface: string;
  good: string;
  critical: string;
  brand: string;
  theme: Theme;
}

function rgbVar(styles: CSSStyleDeclaration, name: string): string {
  const raw = styles.getPropertyValue(name).trim();
  return raw ? `rgb(${raw.split(/\s+/).join(" ")})` : "#000";
}

// eslint-disable-next-line react-refresh/only-export-components
export function useChartTokens(): ChartTokens {
  const { theme } = useTheme();
  return useMemo<ChartTokens>(() => {
    const s = getComputedStyle(document.documentElement);
    return {
      viz: [1, 2, 3, 4, 5, 6].map((i) => rgbVar(s, `--viz-${i}`)),
      ink: rgbVar(s, "--ink"),
      ink2: rgbVar(s, "--ink-2"),
      muted: rgbVar(s, "--muted"),
      line: rgbVar(s, "--line"),
      lineStrong: rgbVar(s, "--line-strong"),
      surface: rgbVar(s, "--surface"),
      good: rgbVar(s, "--good"),
      critical: rgbVar(s, "--critical"),
      brand: rgbVar(s, "--brand"),
      theme,
    };
    // Re-resolve on every theme flip.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme]);
}

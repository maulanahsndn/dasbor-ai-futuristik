import React, {
  createContext,
  useState,
  useMemo,
  useContext,
  useEffect,
  ReactNode,
} from "react";
import type { Theme } from "../types";

/**
 * Struktur Context Theme:
 * - theme: nama tema aktif
 * - setTheme: fungsi update tema
 */
interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  /**
   * Tentukan tema awal:
   * 1. Prioritas localStorage
   * 2. Deteksi preferensi sistem
   * 3. Default: black-neon-emerald
   */
  const getInitialTheme = (): Theme => {
    const saved = localStorage.getItem("theme") as Theme | null;
    if (saved) return saved;

    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return prefersDark ? "black-neon-emerald" : "dark-orange-cinematic";
  };

  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  /**
   * Apply theme ke <html>
   * Tambahkan efek transisi cinematic & neon glow
   */
  useEffect(() => {
    const root = document.documentElement;

    // Tambahkan class untuk transisi cinematic
    root.style.transition =
      "background-color 0.8s ease, color 0.8s ease, box-shadow 0.8s ease, filter 0.8s ease";

    // Set atribut tema
    root.setAttribute("data-theme", theme);

    // Simpan ke localStorage
    localStorage.setItem("theme", theme);

    // Efek tambahan: glow adaptif (opsional)
    root.style.boxShadow = `0 0 40px rgba(var(--color-accent), 0.25)`;
  }, [theme]);

  /**
   * Value context yang diberikan ke seluruh komponen
   */
  const value = useMemo(() => ({ theme, setTheme }), [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

/**
 * Hook custom untuk akses theme context
 */
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

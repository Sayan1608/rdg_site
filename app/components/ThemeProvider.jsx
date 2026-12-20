"use client";

import { createContext, useContext, useEffect, useState } from "react";

const THEME_STORAGE_KEY = "rimjhim-site-theme";
const AVAILABLE_THEMES = new Set(["clinical", "field", "afterhours", "botanica"]);
const ThemeContext = createContext({ currentTheme: "clinical", chooseTheme: () => {} });

export function ThemeProvider({ children }) {
  const [currentTheme, setCurrentTheme] = useState("clinical");

  useEffect(() => {
    try {
      const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      const theme = AVAILABLE_THEMES.has(storedTheme) ? storedTheme : "clinical";
      document.documentElement.dataset.theme = theme;
      setCurrentTheme(theme);
    } catch {
      document.documentElement.dataset.theme = "clinical";
    }
  }, []);

  function chooseTheme(theme) {
    if (!AVAILABLE_THEMES.has(theme)) return;
    setCurrentTheme(theme);
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // The selected theme still applies for this page view if storage is unavailable.
    }
  }

  return <ThemeContext.Provider value={{ currentTheme, chooseTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}

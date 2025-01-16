"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Theme = "girl" | "boy" | "admin";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("girl");

  useEffect(() => {
    // Remove all theme classes first
    document.body.classList.remove("boy", "admin");

    // Add the appropriate class based on selected theme
    // Note: 'girl' theme is default (root) so no class needed
    if (theme !== "girl") {
      document.body.classList.add(theme);
    }

    if (theme !== "admin") {
      // Store theme preference in localStorage
      localStorage.setItem("theme", theme);
    }
  }, [theme]);

  // Load theme preference from localStorage on initial mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as Theme;
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

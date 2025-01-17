"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Theme = "girl" | "boy" | "admin";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("girl"); // Default to "girl"

  useEffect(() => {
    // Load theme from localStorage only on the client
    const savedTheme = localStorage.getItem("theme") as Theme;
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    // Update body class and localStorage when theme changes
    document.body.classList.remove("boy", "admin");

    if (theme !== "girl") {
      document.body.classList.add(theme);
    }

    if (theme !== "admin") {
      localStorage.setItem("theme", theme);
    }
  }, [theme]);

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
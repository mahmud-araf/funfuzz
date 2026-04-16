"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Theme = "girl" | "boy" | "admin";

interface ThemeContextType {
  theme: Theme | null;
  setTheme: (theme: Theme | null) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme | null>(null); 

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as Theme;
    if (savedTheme) {
      setTheme(savedTheme);
    }
    else{
      setTheme("girl");
    }
  }, []);

  useEffect(() => {
    document.body.classList.remove("boy", "admin");

    if (theme !== "girl" && theme !== null) {
      document.body.classList.add(theme);
    }

    if (theme !== "admin" && theme !== null) {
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
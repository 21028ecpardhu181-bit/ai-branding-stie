import React, { createContext, useContext, useState, useEffect } from "react";

export type UITheme = "brandforge" | "targo";

interface UIThemeContextType {
  theme: UITheme;
  setTheme: (theme: UITheme) => void;
}

const UIThemeContext = createContext<UIThemeContextType>({
  theme: "brandforge",
  setTheme: () => {},
});

export const UIThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setThemeState] = useState<UITheme>(() => {
    try {
      return (localStorage.getItem("bf_ui_theme") as UITheme) || "brandforge";
    } catch {
      return "brandforge";
    }
  });

  const setTheme = (t: UITheme) => {
    setThemeState(t);
    try {
      localStorage.setItem("bf_ui_theme", t);
    } catch {}
  };

  return (
    <UIThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </UIThemeContext.Provider>
  );
};

export const useUITheme = () => useContext(UIThemeContext);

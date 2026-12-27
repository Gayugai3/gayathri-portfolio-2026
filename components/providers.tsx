"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";

type Theme = { dark: boolean; toggleDark: () => void };
const ThemeCtx = createContext<Theme>({ dark: false, toggleDark: () => {} });
export const useTheme = () => useContext(ThemeCtx);

export function Providers({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);

  // The no-flash script in layout already applied the saved theme to <html>; read it back.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- must run after hydration to match server HTML
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("dark", next ? "1" : "0");
  };

  return <ThemeCtx.Provider value={{ dark, toggleDark }}><MotionConfig reducedMotion="user">{children}</MotionConfig></ThemeCtx.Provider>;
}

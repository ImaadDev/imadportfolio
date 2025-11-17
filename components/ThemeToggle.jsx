// components/ThemeToggle.jsx
"use client";
import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

const applyTheme = (theme) => {
  const root = document.documentElement;
  if (theme === "dark") {
    root.style.setProperty("--background", "#0a0a0a");
    root.style.setProperty("--foreground", "#ededed");
    root.classList.add("dark");
  } else {
    root.style.setProperty("--background", "#ffffff");
    root.style.setProperty("--foreground", "#171717");
    root.classList.remove("dark");
  }
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    // load saved theme or use system preference
    const saved = localStorage.getItem("theme");
    let initialTheme = saved;
    if (!saved) {
      initialTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    setTheme(initialTheme);
    applyTheme(initialTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    applyTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      className="px-3 py-1 border rounded hover:bg-gray-200 dark:hover:bg-gray-800 transition"
    >
      {theme === "light" ? "🌙" : "☀️"}
    </button>
  );
}

export default ThemeToggle;

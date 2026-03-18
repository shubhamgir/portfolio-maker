"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-10 h-10 p-2 rounded-full glass border border-white/10 shadow-sm" />;
  }

  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="p-2 rounded-full glass border border-white/10 shadow-sm transition-all hover:scale-105 active:scale-95 flex items-center justify-center relative w-10 h-10 z-[100]"
      aria-label="Toggle theme"
    >
      {theme === "light" ? (
        <Moon className="h-5 w-5 text-indigo-500 transition-transform" />
      ) : (
        <Sun className="h-5 w-5 text-yellow-400 transition-transform" />
      )}
    </button>
  );
}

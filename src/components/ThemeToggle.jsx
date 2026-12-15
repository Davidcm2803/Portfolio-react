import { Moon, Sun } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const getInitialDark = () => {
  if (typeof window === "undefined") return true;
  return localStorage.getItem("theme") !== "light";
};

export const ThemeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(getInitialDark);

  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }
      return next;
    });
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      className={cn(
        "fixed max-sm:hidden top-4 right-5 z-50 p-2 rounded-full border border-border bg-card text-foreground transition-colors duration-300",
        "hover:border-primary hover:text-primary focus:outline-none cursor-pointer"
      )}
    >
      {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
};
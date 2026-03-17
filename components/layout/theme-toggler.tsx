"use client";

import { useTheme } from "@/context/theme";
import { Sun, Moon, Monitor } from "lucide-react";
import { BiMoon, BiSun } from "react-icons/bi";
import { MdOutlineComputer } from "react-icons/md";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const cycleTheme = () => {
    if (theme === "light") setTheme("dark");
    else if (theme === "dark") setTheme("system");
    else setTheme("light");
  };

  return (
    <div className="flex items-center gap-1 bg-card dark:bg-foreground/10 rounded-full p-1">
      <button
        onClick={() => setTheme("light")}
        className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs transition-colors ${
           theme === "light" ? "bg-[#122536] dark:bg-white text-white dark:text-[#122536] shadow-sm" : "text-muted-foreground hover:text-foreground"
        }`}
      >
       <Sun className="h-3.5 w-3.5" />
       <span className="hidden md:inline">Light</span>
      </button>
      <button
        onClick={() => setTheme("system")}
        className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs transition-colors ${
         theme === "system" ? "bg-[#122536] dark:bg-white text-white dark:text-[#122536] shadow-sm" : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <Monitor className="h-3.5 w-3.5" />
        <span className="">System</span>
      </button>
      <button
        onClick={() => setTheme("dark")}
        className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs transition-colors ${
          theme === "dark" ? "bg-[#122536] dark:bg-white text-white dark:text-[#122536] shadow-sm" : "text-muted-foreground hover:text-foreground"
        }`}
      >
       <Moon className="h-3.5 w-3.5" />
       <span className="hidden md:inline">Dark</span>
      </button>
    </div>
  );
}
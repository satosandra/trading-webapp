"use client";

import { useTheme } from "@/context/theme";
import { BiMoon, BiSun } from "react-icons/bi";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button onClick={toggleTheme} className="" aria-label="Toggle theme">
      {theme === "light" ? (
        <BiMoon className="w-5 h-5 text-primary" />
      ) : (
        <BiSun className="w-5 h-5 text-primary" />
      )}
    </button>
  );
}

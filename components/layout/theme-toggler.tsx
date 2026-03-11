"use client";

import { useTheme } from "@/context/theme";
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
    <button
      onClick={cycleTheme}
      className="h-full w-full flex justify-center items-center cursor-pointer"
      aria-label="Toggle theme"
    >
      {theme === "light" ? (
        <BiMoon className="w-5 h-5" />
      ) : theme === "dark" ? (
        <MdOutlineComputer className="w-5 h-5" />
      ) : (
        <BiSun className="w-5 h-5" />
      )}
    </button>
  );
}
"use client";

import React from "react";
import ThemeToggle from "./theme-toggler";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();
  if (pathname.startsWith("/dashboard") || pathname.startsWith("/auth") || pathname === "/" || pathname === "/about-us" || pathname === "/contact-us" || pathname === "/privacy-policy" || pathname === "/terms" || pathname === "/faqs")
    return null;
  return (
    <div>
      <div className="p-2 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors w-10 h-10 flex justify-center items-center">
        <ThemeToggle />
      </div>
    </div>
  );
}

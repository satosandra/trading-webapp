"use client";

import { sidebarMenu } from "@/data/dashboard/sidebarData";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import SimpleBar from "simplebar-react";
import "simplebar-react/dist/simplebar.min.css";
import Logo from "../layout/logo";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogOutButton } from "./logout-button";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoMdClose } from "react-icons/io";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Set initial sidebar state based on screen size
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    setIsOpen(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => setIsOpen(e.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Toggle button - visible only on mobile */}
      <button
        onClick={toggleSidebar}
        className={cn(
          "md:hidden fixed top-4 left-4 z-[1000] h-[45px] w-[45px] flex justify-center items-center text-2xl bg-foreground text-background rounded hover:bg-gray-100 transition-all duration-300"
        )}
      >
        {isOpen ? <IoMdClose /> : <RxHamburgerMenu />}
      </button>

      {/* Sidebar content */}
      <div
        className={cn(
          "fixed md:static top-0 left-0 z-40 h-screen bg-background transition-transform duration-300 ease-in-out border-r border-foreground/10",
          isOpen ? "translate-x-0" : "-translate-x-full",
          "md:translate-x-0 w-[300px]",
          !isOpen && "md:w-0"
        )}
      >
        <div className="flex flex-col h-full p-4">
          {/* Logo section */}
          <div className="p-2 flex justify-between items-center">
            <Logo />
          </div>

          {/* Menu items */}
          <SimpleBar className="flex-1 overflow-y-auto space-y-1">
            {sidebarMenu.map((item) => (
              <Link
                key={item.id}
                href={item.link}
                className={cn(
                  item.link === pathname
                    ? "text-primary dark:text-background bg-card dark:bg-white"
                    : "text-content/50 dark:text-white/60",
                  "flex gap-2 items-center px-2 h-[50px] py-3 rounded text-base hover:bg-foreground hover:text-white hover:dark:text-background transition-colors"
                )}
              >
                <item.icon /> {item.text}
              </Link>
            ))}
            <Link
              href={"/dashboard/profile"}
              className={cn(
                pathname === "/dashboard/profile"
                  ? "text-primary dark:text-background bg-card dark:bg-white"
                  : "text-content/50 dark:text-white/60",
                "flex gap-2 items-center px-2 py-3 rounded h-[50px] text-base hover:bg-foreground hover:text-white hover:dark:text-background transition-colors"
              )}
            >
              <Avatar className="h-6 w-6">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              Profile
            </Link>
          </SimpleBar>

          {/* Logout button */}
          <div className="p-2">
            <LogOutButton />
          </div>
        </div>
      </div>

      {/* Overlay for mobile when sidebar is open */}
      {isOpen && (
        <div
          onClick={toggleSidebar}
          className="md:hidden fixed inset-0 bg-black/50 z-30 transition-opacity duration-300"
        />
      )}
    </>
  );
}

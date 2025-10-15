"use client";

import { sidebarMenu } from "@/data/dashboard/sidebarData";
import Link from "next/link";
import React, { useState } from "react";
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
  const [isOpen, setIsOpen] = useState(true);
  const pathname = usePathname();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="relative">
      {/* Toggle button - always visible */}
      <button
        onClick={toggleSidebar}
        className={cn(
          "absolute top-4 z-[1000] h-[45px] flex justify-center items-center text-2xl bg-foreground aspect-square text-background rounded hover:bg-gray-100 transition-all duration-300",
          isOpen ? "right-4" : "left-4"
        )}
      >
        {isOpen ? <IoMdClose /> : <RxHamburgerMenu />}
      </button>

      {/* Sidebar */}
      <div
        className={cn(
          "h-screen transition-all duration-300 ease-in-out border-r border-foreground/10",
          isOpen ? "w-[300px]" : "w-0",
          "overflow-hidden"
        )}
      >
        <div
          //   forceVisible="y"
          //   autoHide={false}
          className="h-full flex flex-col"
        >
          <div className="p-4 flex flex-col flex-1 justify-between h-full gap-4">
            {/* Logo section */}
            <div className="p-2 flex justify-between items-center">
              <Logo />
              <div className="w-[45px]"></div>
            </div>

            <div className="space-y-1 flex-1 overflow-y-auto">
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
            </div>

            {/* Logout button - stays at bottom */}
            <div className="p-2">
              <LogOutButton />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

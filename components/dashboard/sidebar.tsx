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

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const pathname = usePathname();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div
      className={`h-screen transition-all duration-300 ease-in-out border-r border-foreground/10 ${
        isOpen ? "w-[300px]" : "w-0"
      } overflow-hidden`}
    >
      {/* <div className="p-4">
        <button
          onClick={toggleSidebar}
          className="p-2 bg-white text-red-500 rounded-md hover:bg-gray-100 transition-colors"
        >
          {isOpen ? "Close" : "Open"} Sidebar
        </button>
      </div> */}
      <SimpleBar forceVisible="y" autoHide={false} className="h-full">
        <div className="p-4 flex flex-col gap-4 md:gap-6 lg:gap-8">
          <div className="p-2">
            <Logo />
          </div>

          <div className="space-y-1">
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
                <item.icon className="" /> {item.text}
              </Link>
            ))}
            <Link
              href={"/dashboard/profile"}
              className={cn(
                pathname === "/dashboard/profile"
                  ? "text-primary dark:text-background bg-card dark:bg-white"
                  : "text-content/50 dark:text-white/60",
                "flex gap-1 items-center px-2 py-3 rounded h-[50px] text-base hover:bg-foreground hover:text-white hover:dark:text-background transition-colors"
              )}
            >
              <Avatar className="h-6 w-6">
                <AvatarImage src="https://github.com/shadcn.png" className="" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              Profile
            </Link>
          </div>
        </div>
      </SimpleBar>
    </div>
  );
}

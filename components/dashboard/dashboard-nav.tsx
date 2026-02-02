"use client";

import React from "react";
import ThemeToggle from "../layout/theme-toggler";
import { GoBell } from "react-icons/go";
import { useGetNotifications } from "@/hooks/api/notification";
import { SidebarTrigger } from "@/components/ui/sidebar";
import Link from "next/link";

export default function DashboardNav() {
  const { data: notifications } = useGetNotifications(1, 100); // Fetch more to get 
  const unreadCount = notifications?.data?.filter(n => !n.read).length || 0;


  return (
    <div className="md:h-[100px] sticky bg-background top-0 border-b border-foreground/10 flex justify-between items-center py-4 px-4 lg:px-6">
      <div className="flex gap-2">
        <div className="">
          <SidebarTrigger className="h-[45px] w-[45px] bg-primary text-background rounded-none text-4xl" />
        </div>
        <div>
          <h1 className="text-primary text-base md:text-lg lg:text-xl font-medium">
            Hi, King!
          </h1>
          <p className="text-content dark:text-white/80 text-base md:text-lg lg:text-xl font-normal">
            It’s a good day to trade.
          </p>
        </div>
      </div>

      <div className="flex gap-2 items-center">
        <div className="h-8 w-8 md:h-12 md:w-12 lg:h-[64px] lg:w-[64px] hover:bg-primary hover:text-white/80 rounded-full bg-card dark:bg-foreground/10 text-primary transition-colors flex justify-center items-center">
          <ThemeToggle />
        </div>
        <Link
          href="/dashboard/notification"
          className="relative h-8 w-8 md:h-12 md:w-12 lg:h-[64px] lg:w-[64px] hover:bg-primary hover:text-white/80 rounded-full bg-card dark:bg-foreground/10 text-primary transition-colors flex justify-center items-center"
        >
          <GoBell className="text-lg" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-semibold">
             {unreadCount > 99 ? '99+' : unreadCount}
            </span>
          )}
        </Link>
      </div>
    </div>
  );
}

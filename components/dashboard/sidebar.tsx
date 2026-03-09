"use client";

import { sidebarMenu } from "@/data/dashboard/sidebarData";
import Link from "next/link";
import Logo from "../layout/logo";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogOutButton } from "./logout-button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { useAuthStore } from "@/context/auth";

export default function AppSidebar() {
  const { user } = useAuthStore();
  const pathname = usePathname();

  const isActive = (link: string) =>
    link === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(link);

  return (
    <Sidebar className="border-r border-foreground/10">
      <SidebarHeader className="md:h-[100px] border-b border-foreground/10 p-4 justify-center">
        <Logo />
      </SidebarHeader>
      <SidebarContent className="p-4">
        <div className="space-y-1 flex-1 overflow-y-auto">
          {sidebarMenu.map((item) => (
            <Link
              key={item.id}
              href={item.link}
              className={cn(
                isActive(item.link)
                  ? "text-primary dark:text-background bg-card dark:bg-white"
                  : "text-content/50 dark:text-white/60",
                "flex gap-2 items-center px-2 h-[50px] py-3 rounded text-base hover:bg-foreground hover:text-white hover:dark:text-background transition-colors"
              )}
            >
              <item.icon /> {item.text}
            </Link>
          ))}
          <Link
            href="/dashboard/profile"
            className={cn(
              isActive("/dashboard/profile")
                ? "text-primary dark:text-background bg-card dark:bg-white"
                : "text-content/50 dark:text-white/60",
              "flex gap-2 items-center px-2 py-3 rounded h-[50px] text-base hover:bg-foreground hover:text-white hover:dark:text-background transition-colors"
            )}
          >
            <Avatar className="h-6 w-6">
              <AvatarImage src={user?.avatar!} />
              <AvatarFallback>
                {user?.firstname?.[0] || "U"}
                {user?.lastname?.[0] || ""}
              </AvatarFallback>
            </Avatar>
            Profile
          </Link>
        </div>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <LogOutButton />
      </SidebarFooter>
    </Sidebar>
  );
}
"use client";

import React from "react";
import UserProfileCard from "./user-profile-card";
import { settingsLinks } from "@/data/dashboard/profileSettingsLinks";
import Link from "next/link";

export default function ProfileMenu() {
  return (
    <div className="w-full space-y-3 sm:max-w-[330px]">
      <UserProfileCard />
      <div className="space-y-1">
        {settingsLinks.map((link) => (
          <Link
            href={link.href}
            key={link.text}
            className="flex items-center gap-3 p-3 rounded hover:bg-card transition-colors text-content dark:text-foreground/70 dark:hover:text-foreground"
          >
            <span className="text-xl lg:text-2xl">
              <link.icon />
            </span>
            <span className="text-sm md:text-base lg:text-lg font-medium">
              {link.text}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

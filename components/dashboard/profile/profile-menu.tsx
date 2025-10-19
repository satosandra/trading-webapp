"use client";

import React from "react";
import UserProfileCard from "./user-profile-card";
import { settingsLinks } from "@/data/dashboard/profileSettingsLinks";
import { DeleteAccount } from "./delete-account";
import { useRouter } from "next/navigation";

interface ProfileMenuProps {
  onMobileItemClick?: () => void;
}

export default function ProfileMenu({ onMobileItemClick }: ProfileMenuProps) {
  const router = useRouter();

  const handleItemClick = (href: string) => {
    if (onMobileItemClick) {
      onMobileItemClick();
    }
    router.push(href);
  };

  return (
    <div className="w-full space-y-3 sm:max-w-[330px]">
      <UserProfileCard onMobileItemClick={onMobileItemClick} />
      <div className="space-y-1">
        {settingsLinks.map((link) => (
          <div
            key={link.text}
            onClick={() => handleItemClick(link.href)}
            className="flex items-center gap-3 p-3 rounded hover:bg-card dark:hover:bg-foreground/10 transition-colors text-content dark:text-foreground/70 dark:hover:text-foreground cursor-pointer"
          >
            <span className="text-xl lg:text-2xl">
              <link.icon />
            </span>
            <span className="text-sm md:text-base lg:text-lg font-medium">
              {link.text}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-8 p-4">
        <p className="text-content text-sm md:text-base dark:text-white/70">
          Others
        </p>
        <DeleteAccount />
      </div>
    </div>
  );
}

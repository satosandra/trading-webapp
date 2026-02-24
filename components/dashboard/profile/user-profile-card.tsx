"use client";

import Image from "next/image";
import React from "react";
import { IoMdArrowForward } from "react-icons/io";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/context/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface UserProfileCardProps {
  onMobileItemClick?: () => void;
}

export default function UserProfileCard({
  onMobileItemClick,
}: UserProfileCardProps) {
  const router = useRouter();
  const { user } = useAuthStore();

  const handleClick = () => {
    if (onMobileItemClick) {
      onMobileItemClick();
    }
    router.push("/dashboard/profile");
  };

  return (
    <div
      onClick={handleClick}
      className="bg-card dark:bg-foreground/10 p-4 min-h-[90px] rounded flex justify-between items-center cursor-pointer"
    >
      <div className="flex items-center gap-2">
        <Avatar className="h-12 w-12">
          <AvatarImage src={user?.avatar!} />
          <AvatarFallback>
            {user?.firstname?.[0]?.toUpperCase()}
            {user?.lastname?.[0]?.toUpperCase()}
          </AvatarFallback>
        </Avatar>

        <div>
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <h3 className="break-words text-foreground text-lg md:text-[20px] font-medium">
            {user?.firstname} {user?.lastname}
          </h3>
          </div>
          <p className="text-sm text-content dark:text-white/70">
            {user?.email}
          </p>
        </div>
      </div>
      <IoMdArrowForward className="text-content dark:text-white/70" />
    </div>
  );
}

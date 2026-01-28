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
          <h3 className="whitespace-nowrap text-foreground text-lg md:text-xl font-medium">
            {user?.firstname} {user?.lastname}
          </h3>
          <p className="text-sm text-content dark:text-white/70">
            {user?.email}
          </p>
        </div>
      </div>
      <IoMdArrowForward className="text-content dark:text-white/70" />
    </div>
  );
}

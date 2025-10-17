"use client";

import Image from "next/image";
import React from "react";
import { IoMdArrowForward } from "react-icons/io";
import { useRouter } from "next/navigation";

interface UserProfileCardProps {
  onMobileItemClick?: () => void;
}

export default function UserProfileCard({
  onMobileItemClick,
}: UserProfileCardProps) {
  const router = useRouter();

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
        <Image
          src="/rachel.png"
          height={48}
          width={48}
          alt=""
          className="h-full aspect-square object-cover rounded-full"
        />
        <div>
          <h3 className="text-foreground text-lg md:text-xl font-medium">
            King Daniel
          </h3>
          <p className="text-sm text-content dark:text-white/70">
            Kin***34@gmail.com
          </p>
        </div>
      </div>
      <IoMdArrowForward className="text-content dark:text-white/70" />
    </div>
  );
}

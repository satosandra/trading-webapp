"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import React from "react";
import { GoBell } from "react-icons/go";

export default function NotificationCard() {
  const router = useRouter();
  const unread = false;
  return (
    <div
      className={cn(
        unread ? "bg-card dark:bg-foreground/10" : "",
        "min-h-[100px] p-4 w-full flex gap-2 justify-between cursor-pointer"
      )}
      onClick={() =>
        router.push(`/dashboard/notification/${Math.ceil(Math.random() * 10)}`)
      }
    >
      <div className="h-[36px] w-[36px] bg-background aspect-square flex justify-center items-center rounded-full">
        <GoBell className="text-2xl" />
      </div>
      <div className="flex-1 space-y-2">
        <p className="text-sm text-content dark:text-foreground/70 font-medium">
          You just sold 4 UK google play cards ($60) for ₦100,000
        </p>
        <div className="flex gap-4 items-center">
          <Button className="px-0 text-[#FFA500]" variant={"link"}>
            Mark as read
          </Button>
          <Button className="px-0 text-red-500" variant={"link"}>
            Delete
          </Button>
        </div>
      </div>
      <p className="text-content dark:text-foreground/70 text-xs">1 hr ago.</p>
    </div>
  );
}

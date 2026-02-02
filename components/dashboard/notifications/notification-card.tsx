"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Notification } from "@/types/notification";
import { useMarkNotificationAsRead, useDeleteNotification } from "@/hooks/api/notification";
import { useRouter } from "next/navigation";
import React from "react";
import { GoBell } from "react-icons/go";

export default function NotificationCard({
  notification,
}: {
  notification: Notification;
}) {
  const router = useRouter();
  const markAsReadMutation = useMarkNotificationAsRead();
  const deleteMutation = useDeleteNotification();


  const handleMarkAsRead = (e: React.MouseEvent) => {
    e.stopPropagation();
    markAsReadMutation.mutate({ id: notification._id });
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteMutation.mutate({ id: notification._id });
  }

  return (
    <div
      className={cn(
        !notification.read ? "bg-card dark:bg-foreground/10" : "",
        "min-h-[140px] p-5 w-full flex gap-3 justify-between cursor-pointer hover:bg-card/50 dark:hover:bg-foreground/5 transition-colors"
      )}
      onClick={() => router.push(`/dashboard/notification/${notification._id}`)}
    >
    <div className="h-[36px] w-[36px] bg-background aspect-square flex justify-center items-center rounded-full">
      <GoBell className="text-2xl" />
    </div>
    <div className="flex-1 space-y-3">
     <div className="space-y-1">
     <p className="text-content dark:text-foreground/70 text-xs self-start mt-1 whitespace-nowrap">
      {new Date(notification.createdAt).toLocaleString()}
     </p>
    <h3 className="text-sm md:text-base font-semibold text-primary">
      {notification.title}
    </h3>
    <p className="text-xs md:text-sm text-content dark:text-foreground/70 line-clamp-2 leading-relaxed">
      {notification.message}
    </p>
  </div>
  <div className="flex gap-4 items-center">
    {!notification.read && (
      <Button 
        className="px-0 text-[#FFA500]"
        variant={"link"}
        onClick={handleMarkAsRead}
        disabled={markAsReadMutation.isPending}
      >
        Mark as read
      </Button>
    )} 
    <Button 
      className="px-0 text-red-500" 
      variant={"link"}
      onClick={handleDelete}
      disabled={deleteMutation.isPending}
    >
      Delete
    </Button>
  </div>
   </div>
  </div>
  );
}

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
    "p-3 w-full flex gap-3 cursor-pointer hover:bg-card/50 dark:hover:bg-foreground/5 transition-colors relative"
  )}
  onClick={() => router.push(`/dashboard/notification/${notification._id}`)}
>
  {/* Unread dot */}
  {!notification.read && (
    <span className="absolute top-3 left-3 h-2 w-2 rounded-full bg-red-900" />
  )}

  <div className="h-[32px] w-[32px] bg-background aspect-square flex justify-center items-center rounded-full flex-shrink-0">
    <GoBell className="text-lg" />
  </div>

  <div className="flex-1 space-y-1 min-w-0">
    <div className="flex items-start justify-between gap-2">
      <h3 className="text-sm font-semibold text-primary leading-tight">{notification.title}</h3>
      {/* Delete moved to top right */}
      <button
        onClick={handleDelete}
        disabled={deleteMutation.isPending}
        className="text-red-500 text-xs shrink-0 hover:underline"
      >
        Delete
      </button>
    </div>
    <p className="text-xs text-content dark:text-foreground/70 line-clamp-2">{notification.message}</p>
    <div className="flex items-center justify-between">
      <p className="text-[10px] text-content dark:text-foreground/70">
        {new Date(notification.createdAt).toLocaleDateString("en-US", {
          month: "short", day: "2-digit", year: "numeric"
        })} - {new Date(notification.createdAt).toLocaleTimeString("en-US", {
          hour: "2-digit", minute: "2-digit", hour12: true
        })}
      </p>
      {!notification.read && (
        <button
          onClick={handleMarkAsRead}
          disabled={markAsReadMutation.isPending}
          className="text-[10px] text-[#FFA500] hover:underline"
        >
          Mark as read
        </button>
      )}
    </div>
  </div>
</div>
  );
}

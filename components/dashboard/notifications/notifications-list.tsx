"use client";

import React, { useState} from "react";
import NotificationCard from "./notification-card";
import { useGetNotifications, useMarkAllNotificationsAsRead } from "@/hooks/api/notification";
import LoadingComponent from "@/components/loader";

export default function NotificationList() {
  const [page, setPage] = useState(1);
  const { isPending, data: notifications } = useGetNotifications(page, 20);
  const markAllMutation = useMarkAllNotificationsAsRead();
  const totalPages = notifications?.pagination?.totalPages || 1;

  return (
    <div 
      //className="space-y-4 md:space-y-6 lg:space-y-8 w-full h-full"
      className="w-full h-full flex flex-col gap-4"
      >
        <div className="flex items-center justify-between sticky top-0 bg-background z-10 py-1">
       <h2 className="text-lg md:text-xl font-medium text-primary tracking-tight">
        Notifications ({notifications?.pagination?.total || 0})
       </h2>
       <button
         onClick={() => markAllMutation.mutate()}
         disabled={markAllMutation.isPending}
         className="text-xs text-[#FFA500] hover:underline"
       >
        {markAllMutation.isPending ? "Marking..." : "Mark all as read"}
       </button>
      </div>
    

      {isPending ? (
        <LoadingComponent />
      ) : (
        <div className="space-y-2 md:space-y-4 divide-y-2 divide-foreground/10">
          {notifications?.data?.length! < 1 ? (
            <div className="text-sm md:text-base text-content dark:text-foreground/70">
              <p>You do not have any notification</p>
            </div>
          ) : (
            notifications?.data.map((notification, index) => (
              <NotificationCard key={index} notification={notification} />
            ))
          )}
        </div>
      )}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          <button
           onClick={() => setPage((p) => Math.max(1, p - 1))}
           disabled={page === 1}
           className="text-xs px-3 py-1.5 rounded border border-foreground/20 disabled:opacity-40 hover:bg-card transition-colors"
          >
           Previous 
          </button>
          <span className="text-xs text-content dark:text-foreground/70">
            {page} / {totalPages}
          </span>
          <button
           onClick={() => setPage((p) => Math.min(totalPages, p + 1 ))}
           disabled={page === totalPages}
           className="text-xs px-3 py-1.5 rounded border border-foreground/20 disabled:opacity-40 hover:bg-card transition-colors"
          >
           Next 
          </button>
        </div>
      )}
    </div>
  );
}

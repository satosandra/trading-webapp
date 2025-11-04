"use client";

import React from "react";
import NotificationCard from "./notification-card";
import { useGetNotifications } from "@/hooks/api/notification";
import LoadingComponent from "@/components/loader";

export default function NotificationList() {
  const { isPending, data: notifications } = useGetNotifications();

  return (
    <div className="space-y-4 md:space-y-6 lg:space-y-8 w-full h-full">
      <h2 className="text-lg md:text-xl font-medium text-primary tracking-tight">
        Notifications ({notifications?.data.length})
      </h2>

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
    </div>
  );
}

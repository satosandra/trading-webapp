import React from "react";
import NotificationCard from "./notification-card";

export default function NotificationList() {
  return (
    <div className="space-y-4 md:space-y-6 lg:space-y-8 w-full h-full">
      <h2 className="text-lg md:text-xl font-medium text-primary tracking-tight">
        Notifications (2)
      </h2>

      <div className="space-y-2 md:space-y-4 divide-y-2 divide-foreground/10">
        {Array.from({ length: 7 }).map((notification, index) => (
          <NotificationCard key={index} />
        ))}
      </div>
    </div>
  );
}

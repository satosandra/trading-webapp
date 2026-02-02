"use client";

import LoadingComponent from "@/components/loader";
import { Button } from "@/components/ui/button";
import { useGetNotificationDetails } from "@/hooks/api/notification";
import { useParams } from "next/navigation";
import React, { Suspense } from "react";

function NotificationContent() {
  const { id } = useParams<{ id: string }>();

  const { isPending, data: notification } = useGetNotificationDetails(id);

  if (isPending) return <LoadingComponent />;

  return (
    <div className="p-4">
      <div className="max-w-[480px] mx-auto bg-card dark:bg-foreground/10 rounded-md overflow-hidden">
        {/* Title */}
        <div className="min-h-[170px] bg-form-input dark:bg-foreground/10 p-4 flex flex-col gap-2 items-center justify-center text-center">
          <h1 className="font-semibold text-base md:text-lg lg:text-xl text-primary max-w-[300px]">
            {notification?.data.title}
          </h1>
          <p className="text-sm md:text-base text-content dark:text-foreground/70">
           {notification?.data.createdAt 
             ? `${new Date(notification.data.createdAt).toLocaleDateString()} ${new Date(notification.data.createdAt).toLocaleTimeString()}`
             : 'N/A'}
          </p>
        </div>

        {/* Body */}
        <div className="min-h-[300px] px-4 py-8 flex-col gap-4 flex justify-center text-center">
          <p className="text-content dark:text-foreground/70 text-base md:text-lg max-w-11/12">
            {notification?.data.message}
          </p>

          <Button
            type="submit"
            className="h-[50px] w-full bg-foreground text-background font-semibold rounded-full disabled:bg-primary/70"
          >
            Transaction details
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<LoadingComponent />}>
      <NotificationContent />
    </Suspense>
  );
}

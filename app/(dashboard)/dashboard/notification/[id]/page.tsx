
"use client";
import { useParams, useRouter } from "next/navigation";
import { useGetNotificationDetails } from "@/hooks/api/notification";
import LoadingComponent from "@/components/loader";
import { Button } from "@/components/ui/button";

export default function Page() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { isPending, data: notification } = useGetNotificationDetails(id);

  if (isPending) return <LoadingComponent />;

  return (
    <div className="p-4">
      <div className="max-w-[480px] mx-auto bg-card dark:bg-foreground/10 rounded-md overflow-hidden">
        <div className="min-h-[170px] bg-form-input dark:bg-foreground/10 p-4 flex flex-col gap-2 items-center justify-center text-center">
          <h1 className="font-semibold text-base md:text-lg lg:text-xl text-primary max-w-[300px]">
            {notification?.data.title}
          </h1>
          <p className="text-sm md:text-base text-content dark:text-foreground/70">
            {notification?.data.createdAt
              ? `${new Date(notification.data.createdAt).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })} - ${new Date(notification.data.createdAt).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true })}`
              : "N/A"}
          </p>
        </div>
        <div className="min-h-[300px] px-4 py-8 flex-col gap-4 flex justify-center text-center">
          <p className="text-content dark:text-foreground/70 text-base md:text-lg">
            {notification?.data.message}
          </p>
          <Button
            onClick={() => {
              const ref = notification?.data?.data?.reference || notification?.data?.data?.transactionId;
              if (ref) router.push(`/dashboard/transactions/${ref}`);
            }}
            className="h-[50px] w-full bg-foreground text-background font-semibold rounded-full"
          >
            Transaction details
          </Button>
        </div>
      </div>
    </div>
  );
}
"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import React from "react";
import { FaTimes } from "react-icons/fa";
import { FaCheck } from "react-icons/fa6";
import { LuLoaderCircle } from "react-icons/lu";

export default function TransactionStatus({
  status,
  displayReceipt,
}: {
  status: "successful" | "failed" | "pending";
  displayReceipt?: () => void;
}) {
  const router = useRouter();
  return (
    <div>
      {status === "pending" && (
        <div className="flex flex-col gap-2 items-center justify-center">
          <div className="h-[100px] w-[100px] bg-[#FFA500] text-white flex justify-center items-center rounded-full">
            <LuLoaderCircle className="text-5xl animate-spin" />
          </div>
          <div className="space-y-2">
            <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight text-center">
              Confirmation in progress!
            </h1>
            <p className="text-content dark:text-foreground/70 text-sm md:text-base text-center">
              Your payment is being confirmed. Your Card details will be sent to
              your wallet once it is done.
            </p>
          </div>
        </div>
      )}

      {status === "successful" && (
        <div className="flex flex-col gap-2 items-center justify-center">
          <div className="h-[100px] w-[100px] bg-[#008000] text-white flex justify-center items-center rounded-full">
            <FaCheck className="text-5xl" />
          </div>
          <div className="space-y-2">
            <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight text-center">
              Deposit received!
            </h1>
            <p className="text-content dark:text-foreground/70 text-sm md:text-base text-center">
              Your payment has been received. Your payment will reflect in your
              wallet.
            </p>
          </div>
          <div className="grid grid-cols-2 md:flex gap-2 items-center mt-4">
            <Button
              onClick={() => router.push("/dashboard")}
              className="rounded-full h-[50px] min-w-[150px] md:min-w-[180px] cursor-pointer"
            >
              Back home
            </Button>
            <Button
              variant={"outline"}
              onClick={displayReceipt}
              className="rounded-full h-[50px] min-w-[150px] md:min-w-[180px] bg-faded-yellow cursor-pointer"
            >
              Receipt
            </Button>
          </div>
        </div>
      )}

      {status === "failed" && (
        <div className="flex flex-col gap-2 items-center justify-center">
          <div className="h-[100px] w-[100px] bg-[#FF0000] text-white flex justify-center items-center rounded-full">
            <FaTimes className="text-5xl" />
          </div>
          <div className="space-y-2">
            <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight text-center">
              Deposit failed!
            </h1>
            <p className="text-content dark:text-foreground/70 text-sm md:text-base text-center">
              Your deposit could not be confirmed. Contact support with details
              if you think this is a mistake.
            </p>
          </div>
          <div className="grid grid-cols-2 md:flex gap-2 items-center mt-4">
            <Button className="rounded-full h-[50px] min-w-[150px] md:min-w-[180px] cursor-pointer">
              Retry
            </Button>
            <Button
              variant={"outline"}
              className="rounded-full h-[50px] min-w-[150px] md:min-w-[180px] bg-faded-yellow cursor-pointer"
            >
              Support
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

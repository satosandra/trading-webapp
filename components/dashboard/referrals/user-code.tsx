"use client";

import { Button } from "@/components/ui/button";
import { MdOutlineContentCopy } from "react-icons/md";
import React from "react";
import { FiUserPlus } from "react-icons/fi";
import { popup } from "@/hooks/custom-toast";

export default function UserReferrralCode({
  referralCode,
}: {
  referralCode?: string;
}) {
  return (
    <div className="w-full min-h-[130px] bg-primary dark:bg-foreground space-y-2 md:space-y-3 rounded p-4">
      <FiUserPlus className="text-background font-semibold text-2xl md:text-3xl" />
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-2 w-3/5">
          <h3 className="text-white dark:text-background font-semibold text-sm md:text-base">
            Refer & earn
          </h3>
          <p className="text-white/70 dark:text-background/70 text-xs">
            Earn ₦ 5,000 for every friend you refer and makes a deposit.
          </p>
        </div>
         <Button
          variant={"secondary"}
          onClick={() => {
           // navigator.clipboard.writeText(referralCode);
            popup.success("Referral code copied to clipboard");
          }}
          className="rounded bg-white dark:bg-background"
        >
          <MdOutlineContentCopy />
          Referral Code 
        </Button>
        {/* <Button
          variant={"secondary"}
          onClick={() => {
            navigator.clipboard.writeText(referralCode);
            popup.success("Referral code copied to clipboard");
          }}
          className="rounded bg-white dark:bg-background"
        >
          <MdOutlineContentCopy />
          {referralCode}
        </Button> */}
      </div>
    </div>
  );
}

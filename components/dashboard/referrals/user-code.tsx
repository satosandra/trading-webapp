"use client";

import { Button } from "@/components/ui/button";
import { MdOutlineContentCopy } from "react-icons/md";
import React, { useState} from "react";
import { FiUserPlus } from "react-icons/fi";
import { popup } from "@/hooks/custom-toast";
import { useAuthStore } from "@/context/auth";
import { IoMdCheckmark } from "react-icons/io";



export default function UserReferralCode() {
  const { user } = useAuthStore();
  const [copied, setCopied] = useState(false);

  const referralLink = `https://staging-site.ksbtech.com.ng/auth/signup?ref=${user?.refCode}`;

  const handleCopy = async () => {
     if (!user?.refCode) {
      popup.error("Referral code not available");
      return;
     }

     try {
      await navigator.clipboard.writeText(user.refCode);
      setCopied(true);
      popup.success("Referral code copied to clipboard!");

      // Reset copied state after 2 seconds 
      setTimeout(() => setCopied(false), 2000);
     } catch (error) {
      popup.error("Failed to copy referral code");
     }
  };

  const handleCopyLink = async () => {
  await navigator.clipboard.writeText(referralLink);
  popup.success("Referral link copied!");
};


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
          onClick={handleCopy}
          disabled={!user?.refCode}
          className="rounded bg-white dark:bg-background min-w-[100px] transition-all"
        >
         {copied ? (
          <>
            <IoMdCheckmark className="text-green-600" />
          </>
         ): (
          <>
           <MdOutlineContentCopy />
           {user?.refCode || "Loading..."}
          </>
         )}
        </Button>
      </div>
       <div className="flex justify-end">
         <button onClick={handleCopyLink} className="text-white/70 text-xs underline mt-1">
          Copy referral link
        </button>
       </div>
    </div>
  );
}

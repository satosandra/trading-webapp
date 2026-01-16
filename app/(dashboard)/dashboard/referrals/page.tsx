"use client";

import ReferralStats from "@/components/dashboard/referrals/referral-stats";
import UserReferralCode from "@/components/dashboard/referrals/user-code";
import ReferralsTable from "@/components/dashboard/tables/referral";
import LoadingComponent from "@/components/loader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useGetReferrals } from "@/hooks/api/referrals";
import { RefreshCcw, RefreshCw } from "lucide-react";
import React from "react";

export default function Page() {
  const { isPending: loading, data: referralsData, refetch, isRefetching } = useGetReferrals();

  // Extract data 
  const referralsInfo = referralsData?.data?.[0];
  const referrals = referralsInfo?.referrals || [];
  const totalEarned = referralsInfo?.totalReferralBonusEarned || 0;
  const totalReferrals = referrals.length;

  return (
    <div className="p-4 md:p-6 lg:p-8 min-h-full">
      {/* Referral component */}
      <div className="space-y-4 md:space-y-6 lg:space-y-8">
        <div className="flex items-center justify-between">
         <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight">
          Referrals
        </h1>
         <Button
          variant="outline"
          size="sm"
          onClick={() => refetch()}
          disabled={isRefetching}
          className="gap-2"
         >
          <RefreshCw className={`h-4 w-4 ${isRefetching ? "animate-spin" : ""}`} />
         </Button>
        </div>

         {/* Referral Stats Cards */}
        <div className="max-w-[770px] w-full grid md:grid-cols-2 gap-4 md:gap-6 lg:gap-8">
         <UserReferralCode />
         <ReferralStats 
          referralsCount={totalReferrals}
          earnedReferralReward={totalEarned}
          isLoading={loading}
         />
        </div>

        {/* Referral table */}
        <div className="border border-foreground/10 rounded-md">
          <div className="flex gap-2 items-center p-4">
            <h2 className="text-primary font-medium text-xl md:text-2xl">
              Users
            </h2>
            <Badge className="bg-foreground">
              {loading ? "Loading" : `${totalReferrals} user${totalReferrals !== 1 ? "s" : ""}`}
            </Badge>
          </div>
          <div className="w-full max-w-[92vw] overflow-x-auto">
            {loading ? (
              <LoadingComponent />
            ) : (
              <ReferralsTable 
               referrals={referrals}
               totalReferralBonusEarned={totalEarned}
               />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

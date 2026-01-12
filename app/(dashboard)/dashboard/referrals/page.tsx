"use client";

import ReferralStats from "@/components/dashboard/referrals/referral-stats";
import UserReferrralCode from "@/components/dashboard/referrals/user-code";
import ReferralsTable from "@/components/dashboard/tables/referral";
import LoadingComponent from "@/components/loader";
import { Badge } from "@/components/ui/badge";
import { useAuthStore } from "@/context/auth";
import { useGetReferrals } from "@/hooks/api/referrals";
import React from "react";

export default function Page() {
  const { user} = useAuthStore();
  const loading = false;
  const referrals = null;
  //const { isPending: loading, data: referrrals } = useGetReferrals();

  return (
    <div className="p-4 md:p-6 lg:p-8 min-h-full">
      {/* Referral component */}
      <div className="space-y-4 md:space-y-6 lg:space-y-8">
        <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight">
          Referrals
        </h1>

        <div className="max-w-[770px] w-full grid md:grid-cols-2 gap-4 md:gap-6 lg:gap-8">
          {/* <UserReferrralCode referralCode={referrrals?.data.ref_code!} /> */}
          <UserReferrralCode  />
          <ReferralStats />
          {/* <ReferralStats
            referralsCount={referrrals?.data.total_referrals!}
            earnedReferralReward={referrrals?.data.total_earnings!}
          /> */}
        </div>

        {/* Referral table */}
        <div className="border border-foreground/10 rounded-md">
          <div className="flex gap-2 items-center p-4">
            <h2 className="text-primary font-medium text-xl md:text-2xl">
              Users
            </h2>
              <Badge className="bg-foreground">
              Total Reffered users
            </Badge>
            {/* <Badge className="bg-foreground">
              {referrrals?.data.total_referrals} users
            </Badge> */}
          </div>
          <div className="w-full max-w-[92vw] overflow-x-auto">
            {loading ? (
              <LoadingComponent />
            ) : (
              <ReferralsTable referrals={[]} />
              // <ReferralsTable referrals={referrrals?.data.referrals!} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

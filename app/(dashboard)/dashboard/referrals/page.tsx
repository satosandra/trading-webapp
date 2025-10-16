import ReferralStats from "@/components/dashboard/referrals/referral-stats";
import UserReferrralCode from "@/components/dashboard/referrals/user-code";
import ReferralsTable from "@/components/dashboard/tables/referral";
import { Badge } from "@/components/ui/badge";
import React from "react";

export default function Page() {
  return (
    <div className="p-4 md:p-6 lg:p-8 flex justify-center md:items-center min-h-full">
      {/* Referral component */}
      <div className="max-w-[770px] w-full space-y-4 md:space-y-6 lg:space-y-8">
        <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight md:text-center">
          Referrals
        </h1>

        <div className="grid md:grid-cols-2 gap-4 md:gap-6 lg:gap-8">
          <UserReferrralCode />
          <ReferralStats />
        </div>

        {/* Referral table */}
        <div className="border border-foreground/10 rounded-md">
          <div className="flex gap-2 items-center p-4">
            <h2 className="text-primary font-medium text-xl md:text-2xl">
              Users
            </h2>
            <Badge className="bg-foreground">12 users</Badge>
          </div>
          <div className="w-full max-w-[92vw] overflow-x-auto">
            <ReferralsTable />
          </div>
        </div>
      </div>
    </div>
  );
}

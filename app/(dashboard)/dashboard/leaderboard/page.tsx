import UserRank from "@/components/dashboard/leaderboard/user-rank";
import UserStats from "@/components/dashboard/leaderboard/user-stats";
import LeaderboardTable from "@/components/dashboard/tables/leaderboard";
import ReferralsTable from "@/components/dashboard/tables/referral";
import { Badge } from "@/components/ui/badge";
import React from "react";

export default function Page() {
  return (
    <div className="p-4 md:p-6 lg:p-8 flex justify-center md:items-center min-h-full">
      {/* Leaderboard component */}
      <div className="max-w-[770px] w-full space-y-4 md:space-y-6 lg:space-y-8">
        <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight md:text-center">
          Leaderboard
        </h1>

        <div className="grid md:grid-cols-2 gap-4 md:gap-6 lg:gap-8">
          <UserRank />
          <UserStats />
        </div>

        {/* Leaderboard table */}
        <div className="border border-foreground/10 rounded-md">
          <div className="flex gap-2 items-center p-4">
            <h2 className="text-primary font-medium text-xl md:text-2xl">
              Leaderboard
            </h2>
          </div>
          <div className="w-full max-w-[92vw] overflow-x-auto">
            <LeaderboardTable />
          </div>
        </div>
      </div>
    </div>
  );
}

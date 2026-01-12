"use client";

import UserRank from "@/components/dashboard/leaderboard/user-rank";
import UserStats from "@/components/dashboard/leaderboard/user-stats";
import LeaderboardTable from "@/components/dashboard/tables/leaderboard";
import LoadingComponent from "@/components/loader";
import { useGetLeaderboard } from "@/hooks/api/leaderboard";
import React from "react";

export default function Page() {
  const loading = false;
  const leaderboard = null;
  //const { isPending: loading, data: leaderboard } = useGetLeaderboard();
  // console.log(leaderboard);

  return (
    <div className="p-4 md:p-6 lg:p-8 min-h-full">
      {/* Leaderboard component */}
      <div className="w-full space-y-4 md:space-y-6 lg:space-y-8">
        <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight">
          Leaderboard
        </h1>

        <div className="max-w-[770px] w-full grid md:grid-cols-2 gap-4 md:gap-6 lg:gap-8">
          <UserRank  />
          {/* <UserRank rank={leaderboard?.meta?.me?.rank || 0} /> */}
           <UserStats
          />
          {/* <UserStats
            tradeCount={leaderboard?.meta.me?.trade_count || 0}
            tradedAmount={leaderboard?.meta.me?.total_trade_volume || 0}
          /> */}
        </div>

        {/* Leaderboard table */}
        <div className="border border-foreground/10 rounded-md">
          <div className="flex gap-2 items-center p-4">
            <h2 className="text-primary font-medium text-xl md:text-2xl">
              Leaderboard
            </h2>
          </div>
          {loading ? (
            <LoadingComponent />
          ) : (
            <div className="w-full max-w-[92vw] overflow-x-auto">
               <LeaderboardTable leaderboard={[]} />
              {/* <LeaderboardTable leaderboard={leaderboard?.data || []} /> */}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

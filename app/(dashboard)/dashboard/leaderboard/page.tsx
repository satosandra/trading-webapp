"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import UserRank from "@/components/dashboard/leaderboard/user-rank";
import UserStats from "@/components/dashboard/leaderboard/user-stats";
import LeaderboardTable from "@/components/dashboard/tables/leaderboard";
import LoadingComponent from "@/components/loader";
import { useGetLeaderboard, useGetUserRank } from "@/hooks/api/leaderboard";

export default function Page() {
  const [limit, setLimit] = useState(20);
  const { isPending: loading, data: leaderboard  } = useGetLeaderboard(limit);
  const { data: userRank  } = useGetUserRank();

  const hasMore = (leaderboard?.data?.entries?.length ?? 0) >= limit;
 
  return (
    <div className="p-4 md:p-6 lg:p-8 min-h-full">
      {/* Leaderboard component */}
      <div className="w-full space-y-4 md:space-y-6 lg:space-y-8">
        <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight">
          Leaderboard
        </h1>

        <div className="max-w-[770px] w-full grid md:grid-cols-2 gap-4 md:gap-6 lg:gap-8">
          <UserRank  rank={userRank?.data?.rank} />
           <UserStats
             tradeCount={userRank?.data?.transactionCount || 0} 
             tradedAmount={userRank?.data?.totalAmount || 0}
             isRanked={userRank?.data?.ranked ?? false}
            />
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
               <LeaderboardTable leaderboard={leaderboard?.data?.entries || []} />
            </div>
          )}
          {!loading && hasMore && (
             <div className="p-4 flex justify-center border-t border-foreground/10">
              <Button
                onClick={() => setLimit(prev => prev + 20)}
                variant="outline"
                className="rounded-full"
              >
                Load More 
              </Button>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}

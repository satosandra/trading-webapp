import React from "react";
import { useGiftcardStats } from "@/hooks/api/transactions";
import { currencyFormatter } from "@/lib/utils";

export default function UserTransactionStats() {
  const { data: stats, isPending } = useGiftcardStats();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="w-full bg-card dark:bg-foreground/10 rounded border border-foreground/10 min-h-[80px] p-4 gap-1 flex flex-col justify-center">
        <p className="text-content dark:text-white/70 text-sm uppercase">
          Total Unit Bought 
        </p>
        <h2 className="text-primary font-bold text-lg md:text-xl tracking-tight">
          {isPending ? "..." : stats?.data.totalBuy || 0}
        </h2>
      </div>

      <div className="w-full bg-card dark:bg-foreground/10 rounded border border-foreground/10 min-h-[80px] p-4 gap-1 flex flex-col justify-center">
        <p className="text-content dark:text-white/70 text-sm uppercase">
          Total Unit Sold 
        </p>
        <h2 className="text-primary font-bold text-lg md:text-xl tracking-tight">
          {isPending ? "..." : stats?.data.totalSell || 0}
        </h2>
      </div>

      <div className="w-full bg-card dark:bg-foreground/10 rounded border border-foreground/10 min-h-[80px] p-4 gap-1 flex flex-col justify-center">
        <p className="text-content dark:text-white/70 text-sm uppercase">
          Total Giftcard Bought 
        </p>
        <h2 className="text-primary font-bold text-lg md:text-xl tracking-tight">
          {isPending ? "..." : currencyFormatter(stats?.data.totalBuyAmount || 0)}
        </h2>
      </div>

      <div className="w-full bg-card dark:bg-foreground/10 rounded border border-foreground/10 min-h-[80px] p-4 gap-1 flex flex-col justify-center">
        <p className="text-content dark:text-white/70 text-sm uppercase">
         Total Giftcard Sold 
        </p>
        <h2 className="text-primary font-bold text-lg md:text-xl tracking-tight">
          {isPending ? "..." : currencyFormatter(stats?.data.totalSellAmount || 0)}
        </h2>
      </div>
    </div>
  );
}

import { currencyFormatter } from "@/lib/utils";
import React from "react";

export default function UserStats({
  tradeCount,
  tradedAmount,
}: {
  tradeCount?: number;
  tradedAmount?: number;
}) {
  return (
    <div className="w-full min-h-[130px] bg-card dark:bg-foreground/10 space-y-2 md:space-y-3 rounded p-4 flex justify-between items-center">
      <div>
        <h3 className="text-primary font-medium text-lg md:text-xl">You</h3>
        <p className="text-content dark:text-white/70 text-xs md:text-sm">
          {tradeCount || 0} trades
        </p>
      </div>

      {/* Divider */}
      <div className="border h-3/5 border-foreground/10"></div>

      <div>
        <h3 className="text-primary font-medium text-lg md:text-xl">
          {currencyFormatter(tradedAmount ?? 0)}
        </h3>
      </div>
    </div>
  );
}

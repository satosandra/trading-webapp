"use client";

import { currencyFormatter } from "@/lib/utils";
import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { IoArrowUpCircleOutline } from "react-icons/io5";

export default function TradingVolume({
  tradeVolume,
  thisMonthIncrease,
}: {
  tradeVolume?: number;
  thisMonthIncrease?: number;
}) {
  const [displayAmount, setDisplayAmount] = useState(true);
  return (
    <div className="w-full bg-card dark:bg-foreground/10 rounded border border-foreground/10 min-h-[180px] p-4 md:p-6 flex flex-col items-center justify-center">
      <p className="text-content dark:text-white/70 text-sm md:text-base">
        Trading Volume
      </p>
      <div className="flex gap-2 items-center my-1">
        <h2 className="text-primary font-bold text-lg md:text-xl lg:text-3xl tracking-tight">
          {displayAmount 
            ? currencyFormatter(tradeVolume ?? 0)
            : "₦" + "*".repeat(String(tradeVolume ?? 0).replace(/[^0-9]/g, "").length)}
        </h2>{" "}
        <button onClick={() => setDisplayAmount(!displayAmount)}>
          {displayAmount ? <FaRegEyeSlash /> : <FaRegEye />}
        </button>
      </div>
      <p className="flex items-center gap-2 text-content dark:text-white/70 text-sm md:text-base">
        <span className="flex gap-1 items-center text-green-600">
          <IoArrowUpCircleOutline className="text-xl" />{" "}
          {currencyFormatter(thisMonthIncrease ?? 0)}
        </span>{" "}
        this month
      </p>
    </div>
  );
}

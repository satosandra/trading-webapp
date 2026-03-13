"use client";

import { Button } from "@/components/ui/button";
import { currencyFormatter } from "@/lib/utils";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { BiPlus } from "react-icons/bi";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { FiMinus } from "react-icons/fi";
import { MdPayment } from "react-icons/md";

export default function WalletBalance({ balance }: { balance: number }) {
  const router = useRouter();
  const [displayAmount, setDisplayAmount] = useState(true);
  return (
    <div className="w-full bg-card dark:bg-foreground/10 rounded border border-foreground/10 min-h-[180px] p-4 md:p-6 flex flex-col items-center justify-center">
      <p className="text-content dark:text-white/70 text-sm md:text-base">
        Wallet Balance
      </p>
      <div className="flex gap-2 items-center">
        <h2 className="text-primary font-bold text-lg md:text-xl lg:text-2xl tracking-tight">
          {displayAmount 
            ? currencyFormatter(balance ?? 0)
              : "₦" + "*".repeat(currencyFormatter(balance ?? 0).replace("₦", "").trim().length)}
        </h2>{" "}
        <button onClick={() => setDisplayAmount(!displayAmount)}>
          {displayAmount ? <FaRegEyeSlash /> : <FaRegEye />}
        </button>
      </div>
      <div className="flex gap-2 flex-col md:flex-row items-center mt-4">
        <Button
          onClick={() => router.push("/dashboard/fund-wallet")}
          className="rounded-full h-[40px] min-w-[180px] cursor-pointer"
        >
         <MdPayment /> Fund Wallet
        </Button>
        <Button
          variant={"outline"}
          onClick={() => router.push("/dashboard/withdraw")}
          className="rounded-full h-[40px] min-w-[180px] bg-faded-yellow cursor-pointer"
        >
          <FiMinus /> Withdraw
        </Button>
      </div>
    </div>
  );
}

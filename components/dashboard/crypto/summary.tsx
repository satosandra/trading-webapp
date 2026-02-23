import React from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { UseFormReturn } from "react-hook-form";
import { buyCryptoSchema } from "@/schemas/crypto";
import z from "zod";
import Image from "next/image";
import { IoRepeat } from "react-icons/io5";
import { currencyFormatter } from "@/lib/utils";

export default function TransactionSummary({
  transaction_type,
  form,
  showSummary,
  setShowSummary,
  processTransaction,
}: {
  transaction_type: "buy" | "sell";
  form: UseFormReturn<z.infer<any>>;
  showSummary: boolean;
  setShowSummary: (value: boolean) => void;
  processTransaction: () => void;
}) {
  const data = form.getValues();
  return (
    <div>
      <Sheet open={showSummary} onOpenChange={setShowSummary}>
        <SheetContent className="overflow-y-scroll gap-0">
          <SheetHeader className="">
            <SheetTitle className="text-base md:text-lg lg:text-xl font-medium text-primary tracking-tight">
              {transaction_type === "buy" ? "Buy" : "Sell"} crypto summary
            </SheetTitle>
          </SheetHeader>

          <div className="p-4 space-y-4 md:space-y-6 bg-form-input dark:bg-background md:flex flex-col justify-end h-full">
            <div className="w-full bg-background dark:bg-foreground/10 rounded md:min-h-[400px] p-4 flex flex-col justify-center text-center space-y-4 md:space-y-6 items-center">
              {/* Crypto */}
              <div className="flex justify-center items-center flex-col">
                <Image
                  src={form.watch("asset").icon}
                  height={80}
                  width={80}
                  alt=""
                  className="mb-4"
                />
                <p className="text-content dark:text-foreground">
                  you {transaction_type === "buy" ? "receive" : "send"}
                </p>
                <p className="text-primary font-semibold">
                  ${Number(data.amount).toLocaleString()} ({data.asset.name})
                </p>
              </div>

              <IoRepeat className="text-2xl" />

              <div>
                <p className="text-content dark:text-foreground">
                  you {transaction_type === "buy" ? "pay" : "receive"}
                </p>
                <p className="text-primary font-semibold">
                    ₦{data.price?.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="w-full bg-background dark:bg-foreground/10 rounded min-h-[80px] p-4 flex flex-col justify-center gap-2">  
             <div className="grid grid-cols-2">
              <p className="text-sm text-content dark:text-foreground/70">Rate</p>
               <p className="text-sm text-foreground text-right">
                 1 USD = ₦{data.asset.sellRate || data.asset.buyRate}
               </p>
             </div>
           <div className="grid grid-cols-2">
            <p className="text-sm text-content dark:text-foreground/70">Amount</p>
            <p className="text-sm text-foreground text-right">
             ${Number(data.amount).toLocaleString()}
           </p>
        </div>

        {data.asset?.serviceCharge > 0 && (
          <div className="grid grid-cols-2">
            <p className="text-sm text-content dark:text-foreground/70">Service Charge</p>
            <p className="text-sm text-foreground text-right">
               ₦{data.asset.serviceCharge?.toLocaleString()}
            </p>
          </div>
        )}
       <div className="grid grid-cols-2">
           <p className="text-sm text-content dark:text-foreground/70">You'll receive</p>
            <p className="text-sm text-foreground text-right">
             ₦{data.price?.toLocaleString()}
            </p>
           </div>
            </div>

            {transaction_type === "buy" && (
              <div className="w-full bg-background dark:bg-foreground/10 rounded min-h-[80px] p-4 flex flex-col justify-center">
                <div className="flex flex-col gap-1">
                  <p className="text-sm text-content dark:text-foreground/70">Your wallet address</p>
                  <p className="text-sm text-foreground break-all">{data.walletAddress}</p>
                </div>       
              </div>
            )}

            <Button
              type="submit"
              onClick={processTransaction}
              className="h-[45px] w-full bg-foreground text-background font-semibold rounded-full disabled:bg-primary/70"
            >
              {transaction_type === "buy" ? "Buy" : "Sell"} now
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

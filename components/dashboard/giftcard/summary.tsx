import React from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { UseFormReturn } from "react-hook-form";
import z from "zod";
import Image from "next/image";

export default function GiftcardTransactionSummary({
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
  return (
    <div>
      <Sheet open={showSummary} onOpenChange={setShowSummary}>
        <SheetContent className="overflow-y-scroll gap-0">
          <SheetHeader className="">
            <SheetTitle className="text-base md:text-lg capitalize lg:text-xl font-medium text-primary tracking-tight">
              {transaction_type} giftcard
            </SheetTitle>
          </SheetHeader>

          <div className="p-4 space-y-4 md:space-y-6 bg-form-input dark:bg-background md:flex flex-col justify-end h-full">
            <div className="w-full bg-background dark:bg-foreground/10 rounded md:min-h-[400px] p-4 flex flex-col justify-center text-center space-y-4 md:space-y-6 items-center">
              {/* Crypto */}
              <div className="flex justify-center items-center flex-col">
              {form.watch("provider").logo && (form.watch("provider").logo.startsWith('http') || form.watch("provider").logo.startsWith('/')) ? (
                <Image
                  src={form.watch("provider").logo}
                  height={80}
                  width={80}
                  alt=""
                  className="mb-4"
                />
              ) : (
              <div className="w-20 h-20 mb-4 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                 <span className="text-4xl">{form.watch("provider").logo || "🎁"}</span>
              </div>
             )}
             <p className="text-content dark:text-foreground">
              you {transaction_type === "buy" ? "pay" : "receive"}
            </p>
           <p className="text-primary font-semibold">
            ₦{form.watch("breakdown")?.totalNGN?.toLocaleString() || "0.00"}
           </p>
          </div>
          </div>

            <div className="w-full bg-background dark:bg-foreground/10 rounded  p-4 flex flex-col justify-center gap-2">
              <div className="grid grid-cols-2">
                <p className="text-sm text-content dark:text-foreground/70">
                  Rate
                </p>
                <p className="text-sm text-foreground text-right">
                  1 $ = ₦ {form.watch("breakdown")?.rate?.toLocaleString() || "0.00"}
                </p>
              </div>
              {/* <div className="grid grid-cols-2">
                <p className="text-sm text-content dark:text-foreground/70">
                  Fee
                </p>
                <p className="text-sm text-foreground text-right">
                 ₦{form.watch("breakdown")?.serviceCharge?.toLocaleString() || "0.00"} 
                </p>
              </div> */}
              <div className="grid grid-cols-2">
                <p className="text-sm text-content dark:text-foreground/70">
                  Card Type 
                </p>
                <p className="text-sm text-foreground text-right">
                  {form.watch("type") === "ecode" ? "E-code" : "Physical"}
                </p>
              </div>
              <div className="grid grid-cols-2">
               <p className="text-sm text-content dark:text-foreground/70">
                Quantity
               </p>
                <p className="text-sm text-foreground text-right">{form.watch("quantity") || "0"}</p>
              </div>
              <div className="grid grid-cols-2">
                <p className="text-sm text-content dark:text-foreground/70">
                  Amount in ₦
                </p>
                <p className="text-sm text-foreground text-right">
                    ₦{form.watch("breakdown")?.totalNGN?.toLocaleString() || "0.00"}
                </p>
              </div>
            </div>

            <Button
              type="submit"
              onClick={processTransaction}
              className="h-[45px] w-full bg-foreground capitalize text-background font-semibold rounded-full disabled:bg-primary/70"
            >
              {transaction_type} now
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

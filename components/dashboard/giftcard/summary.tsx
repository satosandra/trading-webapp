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
import { ArrowDownUp } from "lucide-react";

export default function GiftcardTransactionSummary({
  transaction_type,
  form,
  showSummary,
  setShowSummary,
  processTransaction,
  currencyCode,
}: {
  transaction_type: "buy" | "sell";
  form: UseFormReturn<z.infer<any>>;
  showSummary: boolean;
  setShowSummary: (value: boolean) => void;
  processTransaction: () => void;
  currencyCode?: string;
}) {
  const breakdown = form.watch("breakdown");
  const currency = currencyCode || "USD";

  console.log("Summary breakdown:", breakdown);
console.log("payableAmount:", breakdown?.payableAmount);
console.log("rate:", breakdown?.rate);

  return (
    <div>
      <Sheet open={showSummary} onOpenChange={setShowSummary}>
        <SheetContent className="overflow-y-scroll gap-0">
          <SheetHeader>
            <SheetTitle className="text-base md:text-lg capitalize lg:text-xl font-medium text-primary tracking-tight">
              {transaction_type} giftcard
            </SheetTitle>
          </SheetHeader>

          <div className="p-4 space-y-4 md:space-y-6 bg-form-input dark:bg-background md:flex flex-col justify-end h-full">

            {/* Top card */}
            <div className="w-full bg-background dark:bg-foreground/10 rounded p-4 flex flex-col justify-center text-center items-center gap-2">
              {form.watch("provider")?.logo &&
              (form.watch("provider").logo.startsWith("http") ||
                form.watch("provider").logo.startsWith("/")) ? (
                <Image
                  src={form.watch("provider").logo}
                  height={72}
                  width={72}
                  alt=""
                  className="rounded-full object-contain bg-white mb-2"
                />
              ) : (
                <div className="w-16 h-16 mb-2 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                  <span className="text-3xl">🎁</span>
                </div>
              )}

              {/* Amount to pay */}
              <p className="text-xs text-content dark:text-foreground/70 uppercase tracking-wide">
                Amount to pay
              </p>
              <p className="text-primary font-bold text-2xl">
                ₦{Number(breakdown?.totalNGN || 0).toLocaleString("en-NG", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>

              {/* Convert icon */}
              <div className="my-2 h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                <ArrowDownUp className="h-4 w-4 text-primary" />
              </div>

              {/* Giftcard to receive */}
              <p className="text-xs text-content dark:text-foreground/70 uppercase tracking-wide">
                Giftcard to receive
              </p>
              <p className="text-primary font-bold text-2xl">
                {currency} {breakdown?.giftCardAmount || form.watch("amount")}
              </p>
            </div>

            {/* Details card */}
            <div className="w-full bg-background dark:bg-foreground/10 rounded p-4 flex flex-col justify-center gap-3">

              {/* Category */}
              <div className="grid grid-cols-2">
                <p className="text-sm text-content dark:text-foreground/70">Category</p>
                <p className="text-sm text-foreground text-right">
                  {form.watch("provider")?.name || "—"}
                </p>
              </div>

              {/* Country */}
              <div className="grid grid-cols-2">
                <p className="text-sm text-content dark:text-foreground/70">Country</p>
                <p className="text-sm text-foreground text-right">
                  {form.watch("country")?.name || "—"}
                </p>
              </div>

              {/* Quantity */}
              <div className="grid grid-cols-2">
                <p className="text-sm text-content dark:text-foreground/70">Quantity</p>
                <p className="text-sm text-foreground text-right">
                  {form.watch("quantity") || "0"}
                </p>
              </div>

              {/* Rate */}
              <div className="grid grid-cols-2">
                <p className="text-sm text-content dark:text-foreground/70">Rate</p>
                <p className="text-sm text-foreground text-right">
                  1 {currency} = ₦{Number(breakdown?.exchangeRate || 0).toLocaleString()}
                </p>
              </div>

              {/* Giftcard Amount */}
              <div className="grid grid-cols-2">
                <p className="text-sm text-content dark:text-foreground/70">Giftcard Amount</p>
                <p className="text-sm text-foreground text-right">
                  {currency} {breakdown?.giftCardAmount || form.watch("amount")}
                </p>
              </div>

              {/* Service Charge */}
              <div className="grid grid-cols-2">
                <p className="text-sm text-content dark:text-foreground/70">Service Charge</p>
                <p className="text-sm text-foreground text-right">
                  ₦{Number(breakdown?.serviceFee || 0).toLocaleString()}
                </p>
              </div>

              {/* Total */}
              <div className="grid grid-cols-2 border-t border-foreground/10 pt-2 mt-1">
                <p className="text-sm font-semibold text-primary">Total</p>
                <p className="text-sm font-semibold text-primary text-right">
                  ₦{Number( breakdown?.totalAmount ||  0).toLocaleString("en-NG", {
                    minimumFractionDigits: 2,
                  })}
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
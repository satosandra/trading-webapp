"use client";

import React, { useState } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { fundWalletSchema } from "@/schemas/wallet";
import { FaNairaSign } from "react-icons/fa6";
import SubmitButton from "@/components/forms/submit-button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { MdAccountBalance } from "react-icons/md";
import PaymentInstruction from "@/components/dashboard/transaction/payment-instruction";
import TransactionStatus from "@/components/dashboard/transaction/transaction-status";
import TransactionReceipt from "@/components/dashboard/transaction/transaction-receipt";

export default function Page() {
  const [step, setStep] = useState<"amount" | "method" | "status" | "receipt">(
    "amount"
  );
  const [showInstruction, setShowInstruction] = useState(false);

  const form = useForm<z.infer<typeof fundWalletSchema>>({
    resolver: zodResolver(fundWalletSchema),
    defaultValues: {
      amount: 0,
      method: "virtual",
    },
    mode: "onChange",
  });

  const handleAmountSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep("method");
  };

  const handleMethodSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    setShowInstruction(true);
  };

  const handlePaymentMade = async () => {
    setShowInstruction(false);
    setStep("status");
  };

  const handleViewReceipt = async () => {
    setStep("receipt");
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 flex justify-center md:items-center h-full">
      <div className="w-full max-w-[370px]">
        <Form {...form}>
          {step === "amount" && (
            <form
              onSubmit={handleAmountSubmission}
              className="space-y-4 md:space-y-6 w-full"
            >
              <div>
                <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight md:text-center">
                  Fund wallet
                </h1>
                <p className="text-content dark:text-foreground/70 text-sm md:text-base md:text-center">
                  Enter your funding amount
                </p>
              </div>

              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel
                      className="text-content dark:text-white/80 text-sm"
                      htmlFor="amount"
                    >
                      Amount
                    </FormLabel>
                    <FormControl>
                      <>
                        <div className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded overflow-hidden flex items-center p-2">
                          <div className="h-full aspect-square flex justify-center items-center">
                            <FaNairaSign className="text-lg" />
                          </div>
                          <input
                            type={"text"}
                            className="h-full flex-1 w-full text-sm bg-none bg-transparent border-none outline-none outline-0 border-0 disabled:opacity-50 disabled:cursor-not-allowed text-primary placeholder:text-primary dark:placeholder:text-white/50 focus:ring-0 focus:border-none focus:outline-none"
                            placeholder=""
                            id="amount"
                            {...field}
                          />
                        </div>
                        <p className="text-content dark:text-white/80 text-sm">
                          Available balance : ₦ 1,230,095.00
                        </p>
                      </>
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <SubmitButton
                loading={form.formState.isSubmitting}
                loadingText={"Processing"}
                text="Next"
              />
            </form>
          )}

          {step === "method" && (
            <form
              onSubmit={handleMethodSubmission}
              className="space-y-3 md:space-y-6 w-full"
            >
              <div>
                <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight md:text-center">
                  Fund wallet
                </h1>
                <p className="text-content dark:text-foreground/70 text-sm md:text-base md:text-center">
                  Select your funding method
                </p>
              </div>

              <FormField
                control={form.control}
                name="method"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormControl>
                      <RadioGroup
                        defaultValue="virtual"
                        className="w-full bg-card rounded-md dark:bg-foreground/10 p-4 divide-y-2 divide-foreground/10 space-y-2"
                        {...field}
                      >
                        <div className="flex flex-row-reverse items-center gap-3 min-h-[50px] ">
                          <RadioGroupItem
                            value="virtual"
                            id="virtual"
                            className="h-[25px] w-[25px]"
                          />
                          <Label
                            htmlFor="virtual"
                            className="flex-1 text-sm font-medium text-foreground"
                          >
                            <div className="flex gap-1 items-center">
                              <MdAccountBalance className="text-xl" />
                              Virtual account
                            </div>
                          </Label>
                        </div>
                        <div className="flex flex-row-reverse items-center gap-3 min-h-[50px] ">
                          <RadioGroupItem
                            value="opay"
                            id="opay"
                            className="h-[25px] w-[25px]"
                          />
                          <Label
                            htmlFor="opay"
                            className="flex-1 text-sm font-medium text-foreground"
                          >
                            Opay
                          </Label>
                        </div>
                        <div className="flex flex-row-reverse items-center gap-3 min-h-[50px] ">
                          <RadioGroupItem
                            value="moniepoint"
                            id="moniepoint"
                            className="h-[25px] w-[25px]"
                          />
                          <Label
                            htmlFor="moniepoint"
                            className="flex-1 text-sm font-medium text-foreground"
                          >
                            Moniepoint
                          </Label>
                        </div>
                        {/* <div className="flex items-center gap-3">
                          <RadioGroupItem value="comfortable" id="r2" />
                          <Label htmlFor="r2">Comfortable</Label>
                        </div>
                        <div className="flex items-center gap-3">
                          <RadioGroupItem value="compact" id="r3" />
                          <Label htmlFor="r3">Compact</Label>
                        </div> */}
                      </RadioGroup>
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <SubmitButton
                loading={form.formState.isSubmitting}
                loadingText={"Processing"}
                text="Next"
              />
            </form>
          )}

          {step === "status" && (
            <TransactionStatus
              status="successful"
              displayReceipt={handleViewReceipt}
            />
          )}

          {step === "receipt" && <TransactionReceipt />}
          <PaymentInstruction
            setShowInstruction={setShowInstruction}
            showInstruction={showInstruction}
            assetTransferred={handlePaymentMade}
          />
        </Form>
      </div>
    </div>
  );
}

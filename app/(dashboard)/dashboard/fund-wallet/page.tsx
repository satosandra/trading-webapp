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
import { useGetWalletBalance } from "@/hooks/api/wallet";
import { currencyFormatter } from "@/lib/utils";
import { NumericInput } from "@/components/forms/numeric-input";

export default function Page() {
  const [step, setStep] = useState<"amount" | "method" | "status" | "receipt">(
    "amount"
  );
  const { isFetching: fetching, data: balance } = useGetWalletBalance();
  const [showInstruction, setShowInstruction] = useState(false);

  const form = useForm<z.infer<typeof fundWalletSchema>>({
    resolver: zodResolver(fundWalletSchema),
    defaultValues: {
      amount: undefined,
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
                        <NumericInput
                          prefix={<FaNairaSign className="text-lg" />}
                          placeholder="0.00"
                          id="amount"
                          {...field}
                          onBlur={(e) => {
                            const val = e.target.value;
                            if (val && !isNaN(parseFloat(val))) {
                              const num = parseFloat(val);
                              field.onChange(num.toString());
                            }
                          }}
                        />
                        <p className="text-content dark:text-white/80 text-sm mt-1">
                          Available balance :{" "}
                          {fetching
                            ? "Loading..."
                            : currencyFormatter(balance?.data.balance || 0)}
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
              text="Deposit received!"
              subText="Your payment has been received. Your payment will reflect in your wallet."
              status="successful"
              displayReceipt={handleViewReceipt}
            />
          )}

          {step === "receipt" && (
            <TransactionReceipt
              receipt_header="Fund deposit"
              receipt_type="funding"
            />
          )}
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

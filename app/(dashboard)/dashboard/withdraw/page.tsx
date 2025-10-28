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
import SubmitButton from "@/components/forms/submit-button";
import { withdrawFundsSchema } from "@/schemas/wallet";
import { FaNairaSign } from "react-icons/fa6";
import TextInput from "@/components/forms/text-input";
import SelectDropdown from "@/components/forms/select-dropdown";
import AddedBank from "@/components/dashboard/profile/added-bank";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import OTPInput from "@/components/forms/otp-input";
import TransactionStatus from "@/components/dashboard/transaction/transaction-status";
import TransactionReceipt from "@/components/dashboard/transaction/transaction-receipt";

export default function Page() {
  const [step, setStep] = useState<
    "amount" | "payoutDetails" | "transactionPIN" | "status" | "receipt"
  >("amount");

  const form = useForm<z.infer<typeof withdrawFundsSchema>>({
    resolver: zodResolver(withdrawFundsSchema),
    defaultValues: {
      amount: 0,
      accountDetails: {
        accountName: "ACCOUNT NAME",
        accountNumber: "",
        bank: "",
      },
      transactionPIN: "",
    },
    mode: "onChange",
  });

  const handleAmountSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep("payoutDetails");
  };

  const handlePayoutDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep("transactionPIN");
  };

  const handlePINSubmission = async () => {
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
                  Withdraw funds
                </h1>
                <p className="text-content dark:text-foreground/70 text-sm md:text-base md:text-center">
                  Enter your withdrawal amount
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

          {step === "payoutDetails" && (
            <div className="space-y-4">
              <div>
                <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight md:text-center">
                  Payout Details
                </h1>
                <p className="text-content dark:text-foreground/70 text-sm md:text-base md:text-center">
                  Enter your payout details
                </p>
              </div>

              <form
                onSubmit={handlePayoutDetails}
                className="space-y-3 md:space-y-6 w-full"
              >
                <FormField
                  control={form.control}
                  name="accountDetails.bank"
                  render={({ field }) => (
                    <FormItem className="-space-y-1 w-full">
                      <FormLabel
                        className="text-content dark:text-white/80 text-sm"
                        htmlFor="bank"
                      >
                        Select bank
                      </FormLabel>
                      <FormControl>
                        <SelectDropdown
                          placeholder="Select bank"
                          {...field}
                          data={[
                            { label: "First Bank", value: "first-bank", id: 1 },
                            { label: "GTBank", value: "gt-bank", id: 2 },
                          ]}
                        />
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="accountDetails.accountNumber"
                  render={({ field }) => (
                    <FormItem className="-space-y-1 w-full">
                      <FormLabel
                        className="text-content dark:text-white/80 text-sm"
                        htmlFor="accountNumber"
                      >
                        Account number
                      </FormLabel>
                      <FormControl>
                        <TextInput
                          type="text"
                          id="accountNumber"
                          placeholder=""
                          {...field}
                        />
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="accountDetails.accountName"
                  render={({ field }) => (
                    <FormItem className="-space-y-1 w-full">
                      <FormLabel
                        className="text-content dark:text-white/80 text-sm"
                        htmlFor="accountName"
                      >
                        Account name
                      </FormLabel>
                      <FormControl>
                        <TextInput
                          type="text"
                          id="accountName"
                          placeholder=""
                          disabled
                          {...field}
                        />
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />

                <SubmitButton
                  loading={false || form.formState.isSubmitting}
                  loadingText={"Processing..."}
                  text="Save"
                />
              </form>

              <div className="mt-8 md:mt-12 lg:mt-16 space-y-2 md:space-y-3">
                <div className="flex gap-2 items-center text-sm md:text-base">
                  <hr className="flex-1 border-foreground/10" />
                  Saved
                  <hr className="flex-1 border-foreground/10" />
                </div>

                <RadioGroup defaultValue="comfortable">
                  <div className="flex flex-row-reverse items-center gap-3 bg-card dark:bg-foreground/10 pr-4">
                    <RadioGroupItem
                      value="account-1"
                      id="account-1"
                      className=""
                    />
                    <Label htmlFor="account-1" className="flex-1">
                      <AddedBank avatarUrl="https://github.com/shadcn.png" />
                    </Label>
                  </div>
                  <div className="flex flex-row-reverse items-center gap-3 bg-card dark:bg-foreground/10 pr-4">
                    <RadioGroupItem
                      value="account-2"
                      id="account-2"
                      className=""
                    />
                    <Label htmlFor="account-2" className="flex-1">
                      <AddedBank />
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          )}

          {step === "transactionPIN" && (
            <div className="space-y-4">
              <div>
                <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight md:text-center">
                  Transaction PIN step
                </h1>
                <p className="text-content dark:text-foreground/70 text-sm md:text-base md:text-center">
                  Enter your pin to confirm transaction
                </p>
              </div>
              <form
                onSubmit={handlePINSubmission}
                className="space-y-3 md:space-y-6 w-full"
              >
                <FormField
                  control={form.control}
                  name="transactionPIN"
                  render={({ field }) => (
                    <FormItem className="-space-y-1 w-full">
                      <FormControl>
                        <OTPInput
                          id="transactionPIN"
                          onChange={field.onChange}
                          value={field.value}
                        />
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />
                <SubmitButton
                  loading={false}
                  loadingText={"Processing..."}
                  text="Confirm"
                />
              </form>
            </div>
          )}

          {step === "status" && (
            <TransactionStatus
              text="Withdrawal sent!"
              subText="Your payment has been sent. Your withdrawal will reflect in your bank immediately."
              status="successful"
              displayReceipt={handleViewReceipt}
            />
          )}

          {step === "receipt" && (
            <TransactionReceipt
              receipt_header="Fund Withdrawal"
              receipt_type="withdrawal"
            />
          )}
        </Form>
      </div>
    </div>
  );
}

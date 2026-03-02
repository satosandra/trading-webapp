"use client";

import React, { useState, useEffect } from "react";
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
import SubmitButton from "@/components/forms/submit-button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import PaymentInstruction from "@/components/dashboard/transaction/payment-instruction";
import TransactionStatus from "@/components/dashboard/transaction/transaction-status";
import TransactionReceipt from "@/components/dashboard/transaction/transaction-receipt";
import { useFundWallet, useGetWalletBalance } from "@/hooks/api/wallet";
import { useGetWalletProviders } from "@/hooks/api/general";
import Image from "next/image";
import { currencyFormatter } from "@/lib/utils";
import { NumericInput } from "@/components/forms/numeric-input";
import { FundWalletResponse } from "@/types/wallet";
import { popup } from "@/hooks/custom-toast";



export default function Page() {
  const [step, setStep] = useState<"amount" | "method" | "status" | "receipt">("amount");
  const [fundingData, setFundingData] = useState<FundWalletResponse | null>(null);
  const { mutateAsync: fundWallet, isPending: isFunding } = useFundWallet();
  const { isFetching: fetching, data: balance } = useGetWalletBalance();
  const { data: providersData, isLoading: loadingProviders } = useGetWalletProviders();
  const [showInstruction, setShowInstruction] = useState(false);
  const [serviceCharge, setServiceCharge] = useState(0);

  const [selectedOption, setSelectedOption] = useState<string>("");

  const form = useForm<z.infer<typeof fundWalletSchema>>({
    resolver: zodResolver(fundWalletSchema),
    defaultValues: { 
      amount: "",
      method: "bank_transfer",
      provider: "saveHaven",
    },
    mode: "onChange",
  });

  useEffect(() => {
    const checkPendingTransaction = () => {
      const pendingRef = localStorage.getItem("pending_wallet_funding");
      const pendingData = localStorage.getItem("pending_wallet_data");

      if (pendingRef && pendingData) {
        try {
          const data = JSON.parse(pendingData);
          setFundingData(data);
          setServiceCharge(data.data.serviceCharge);

          if (data.data.paymentDetails.method === "card") {
            setStep("status");
            popup.info("Checking your payment status...");
          } else {
            setShowInstruction(true);
            popup.info("You have a pending transaction. Please complete the payment.");
          }
        } catch (error) {
          localStorage.removeItem("pending_wallet_funding");
          localStorage.removeItem("pending_wallet_data");
        }
      }
    };

    checkPendingTransaction();
  }, []);

  const handleAmountSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = await form.trigger("amount");
    if (!isValid) return;
    setStep("method");
  };

  const handleMethodSubmission = async (e: React.FormEvent) => {
    e.preventDefault();

    const [providerName, method] = selectedOption.split("__");
    const matchedProvider = providersData?.data.find((p) => p.name === providerName);
    const provider = matchedProvider?.code ?? "saveHaven";
  //  const matchedProvider = providersData?.data.find((p) => p.name === providerName);
    //const provider = matchedProvider?.name ?? "saveHaven";

    const formData = form.getValues();

    await fundWallet(
      {
        amount: formData.amount,
        method: method as "bank_transfer" | "card",
        provider: provider,
      },
      {
        onSuccess: (data) => {
          setFundingData(data);
          setServiceCharge(data.data.serviceCharge);

          // Recovery if app closes
          localStorage.setItem("pending_wallet_funding", data.data.reference);
          localStorage.setItem("pending_wallet_data", JSON.stringify(data));

          // If card payment, open payment URL
          if (method === "card" && data.data.paymentDetails.paymentUrl) {
            window.open(data.data.paymentDetails.paymentUrl, "_blank");
            popup.success("Complete payment in the new window");
            setStep("status");
          } else {
            setShowInstruction(true);
          }
        },
        onError: (error: any) => {
          popup.error(
            error?.response?.data?.message ||
              error?.response ||
              "Failed to initialize payment"
          );
        },
      }
    );
  };

  const handlePaymentMade = async () => {
    localStorage.removeItem("pending_wallet_funding");
    localStorage.removeItem("pending_wallet_data");
    setShowInstruction(false);
    setStep("status");
  };

  const handleViewReceipt = async () => {
    localStorage.removeItem("pending_wallet_funding");
    localStorage.removeItem("pending_wallet_data");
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
                      <div className="space-y-1">
                        <NumericInput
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
                          Available Balance:{" "}
                          {fetching
                            ? "Loading..."
                            : currencyFormatter(balance?.data.balance || 0)}
                        </p>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <SubmitButton
                loading={form.formState.isSubmitting}
                loadingText="Processing"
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

              {/* RadioGroup is driven by selectedOption, NOT form field */}
              <RadioGroup
                value={selectedOption}
                onValueChange={setSelectedOption}
                className="w-full bg-card rounded-md dark:bg-foreground/10 p-4 divide-y-2 divide-foreground/10"
              >
              {loadingProviders ? (
                <p className="text-sm text-muted-foreground py-4 text-center">Loading providers...</p>
              ): (
                providersData?.data.flatMap((provider) => 
                  provider.paymentOptions.map((option) => {
                    const uniqueValue = `${provider.name}__${option}`;
                    return (
                      <div key={uniqueValue} className="py-3 first:pt-0 last:pb-0">
                       <div className="flex flex-row-reverse items-center gap-3 min-h-[50px]">
                         <RadioGroupItem
                           value={uniqueValue}
                           id={uniqueValue}
                           className="h-[25px] w-[25px] shrink-0"
                         />
                         <Label htmlFor={uniqueValue} className="flex-1 cursor-pointer">
                           <div className="flex gap-3 items-center">
                             <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-foreground/10 bg-white flex items-center justify-center p-1">
                               <Image
                                 src={provider.logo}
                                 alt={provider.name}
                                 width={32}
                                 height={32}
                                 className="w-full h-full object-contain" 
                               />
                             </div>
                             <div>
                              <p className="text-sm font-medium text-foreground">{provider.name}</p>
                              <p className="text-xs text-muted-foreground capitalize">
                                {option.replace("-", " ")}
                              </p>
                             </div>
                           </div>
                         </Label>
                       </div>
                      </div>
                    )
                  })
                )
              )}
              </RadioGroup>

              <SubmitButton
                loading={isFunding || form.formState.isSubmitting}
                loadingText="Processing"
                text="Next"
              />
            </form>
          )}

          {step === "status" && (
            <TransactionStatus
              text="Successfull..."
              subText={`Reference: ${fundingData?.data.reference || "N/A"}`}
              status="successful"
              displayReceipt={handleViewReceipt}
            />
          )}

          {step === "receipt" && (
            <TransactionReceipt
              receipt_header="Fund deposit"
              receipt_type="funding"
              fundingData={fundingData}
            />
          )}

          <PaymentInstruction
            setShowInstruction={setShowInstruction}
            showInstruction={showInstruction}
            assetTransferred={handlePaymentMade}
            fundingData={fundingData}
          />
        </Form>
      </div>
    </div>
  );
}
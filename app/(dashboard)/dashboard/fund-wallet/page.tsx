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
import { FaNairaSign } from "react-icons/fa6";
import SubmitButton from "@/components/forms/submit-button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { MdAccountBalance, MdCreditCard } from "react-icons/md";
import PaymentInstruction from "@/components/dashboard/transaction/payment-instruction";
import TransactionStatus from "@/components/dashboard/transaction/transaction-status";
import TransactionReceipt from "@/components/dashboard/transaction/transaction-receipt";
import { useFundWallet, useGetWalletBalance } from "@/hooks/api/wallet";
import Image from "next/image";
import { currencyFormatter } from "@/lib/utils";
import { NumericInput } from "@/components/forms/numeric-input";
import { FundWalletResponse } from "@/types/wallet";
import { popup } from "@/hooks/custom-toast";

// Maps UI option → what the backend expects
const OPTION_MAP: Record<string, { method: string; provider: string }> = {
  virtual:              { method: "bank_transfer", provider: "ksb" },
  ksb_transfer:         { method: "bank_transfer", provider: "ksb" },
  safeHaven_transfer:   { method: "bank_transfer", provider: "saveHaven" },
  flutterwave_transfer: { method: "bank_transfer", provider: "flutterwave" },
  flutterwave_card:     { method: "card",          provider: "flutterwave" },
};

const PAYMENT_OPTIONS = [
  {
    value: "virtual",
    label: "My KSB Bank Account",
    sub: "Your personalized KSB account number",
    icon: (
      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-[10px] font-bold shrink-0">
        KSB
      </div>
    ),
    warning: "Please verify your BVN to get a personalized bank account.",
  },
  {
    value: "ksb_transfer",
    label: "KSB Manual Transfer",
    sub: "Transfer directly to KSB bank account",
    icon: (
      <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center shrink-0">
        <MdAccountBalance className="text-white text-base" />
      </div>
    ),
  },
  {
    value: "safeHaven_transfer",
    label: "Safe Haven Bank Transfer",
    sub: "Powered by Safe Haven MFB",
    icon: (
      <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white text-[10px] font-bold shrink-0">
        SH
      </div>
    ),
  },
  {
    value: "flutterwave_transfer",
    label: "Flutterwave Bank Transfer",
    sub: "Powered by Flutterwave",
    icon: (
      <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-foreground/10 bg-white flex items-center justify-center p-1">
    <Image
      src="https://cdn.worldvectorlogo.com/logos/flutterwave-3.svg"
      alt="Flutterwave"
      width={32}
      height={32}
      className="w-full h-full object-contain"
    />
  </div>
    ),
  },
  {
    value: "flutterwave_card",
    label: "Flutterwave Card Payment",
    sub: "Pay with debit/credit card via Flutterwave",
    icon: (
      <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-foreground/10 bg-white flex items-center justify-center p-1">
    <Image
      src="https://cdn.worldvectorlogo.com/logos/flutterwave-3.svg"
      alt="Flutterwave"
      width={32}
      height={32}
      className="w-full h-full object-contain"
    />
  </div>
    ),
  },
];

export default function Page() {
  const [step, setStep] = useState<"amount" | "method" | "status" | "receipt">("amount");
  const [fundingData, setFundingData] = useState<FundWalletResponse | null>(null);
  const { mutateAsync: fundWallet, isPending: isFunding } = useFundWallet();
  const { isFetching: fetching, data: balance } = useGetWalletBalance();
  const [showInstruction, setShowInstruction] = useState(false);
  const [serviceCharge, setServiceCharge] = useState(0);

  // Separate local UI state — does NOT go to the backend directly
  const [selectedOption, setSelectedOption] = useState<string>("safeHaven_transfer");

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

    // Derive the correct method + provider from the UI selection
    const { method, provider } = OPTION_MAP[selectedOption] ?? {
       method: "bank_transfer" as const,
       provider: "saveHaven",
     };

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
                {PAYMENT_OPTIONS.map(({ value, label, sub, icon, warning }) => (
                  <div key={value} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex flex-row-reverse items-center gap-3 min-h-[50px]">
                      <RadioGroupItem
                        value={value}
                        id={value}
                        className="h-[25px] w-[25px] shrink-0"
                      />
                      <Label htmlFor={value} className="flex-1 cursor-pointer">
                        <div className="flex gap-3 items-center">
                          {icon}
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {label}
                            </p>
                            <p className="text-xs text-muted-foreground">{sub}</p>
                          </div>
                        </div>
                      </Label>
                    </div>

                    {/* Warning shown only when this option is selected */}
                    {warning && selectedOption === value && (
                      <p className="text-sm text-yellow-600 dark:text-yellow-400 mt-1 pl-11">
                        {warning}
                      </p>
                    )}
                  </div>
                ))}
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
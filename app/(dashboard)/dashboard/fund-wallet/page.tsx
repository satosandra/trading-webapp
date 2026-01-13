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
import TextInput from "@/components/forms/text-input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { MdAccountBalance } from "react-icons/md";
import PaymentInstruction from "@/components/dashboard/transaction/payment-instruction";
import TransactionStatus from "@/components/dashboard/transaction/transaction-status";
import TransactionReceipt from "@/components/dashboard/transaction/transaction-receipt";
import { useFundWallet, useGetWalletBalance } from "@/hooks/api/wallet";
import { currencyFormatter } from "@/lib/utils";
import { NumericInput } from "@/components/forms/numeric-input";
import { FundWalletResponse } from "@/types/wallet";
import { popup } from "@/hooks/custom-toast";
import OTPInput from "@/components/forms/otp-input";

export default function Page() {
  const [step, setStep] = useState<"amount" | "method" | "pin" | "status" | "receipt">(
    "amount"
  );
  const [fundingData, setFundingData] = useState<FundWalletResponse | null>(null);
  const { mutateAsync: fundWallet, isPending: isFunding } = useFundWallet();
  const { isFetching: fetching, data: balance } = useGetWalletBalance();
  const [showInstruction, setShowInstruction] = useState(false);
  const [pinAttempts, setPinAttempts] = useState(0);
  const [isPinBlocked, setIsPinBlocked] = useState(false);
  const [serviceCharge, setServiceCharge] = useState(0);

  const form = useForm<z.infer<typeof fundWalletSchema>>({
    resolver: zodResolver(fundWalletSchema),
    defaultValues: {
      amount: "",
      method: "bank_transfer",
      provider: "saveHaven",
      pin: "",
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
          setShowInstruction(true);
          popup.info("You have a pending transaction. Please complete the payment.");
        } catch (error) {
         // Clear invalid data 
         localStorage.removeItem('pending_wallet_funding');
         localStorage.removeItem('pending_wallet_data');
        }
      }
    };

    checkPendingTransaction();
  }, []);

  const handleAmountSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep("method");
  };

  const handleMethodSubmission = async (e: React.FormEvent) => {
     e.preventDefault();

     // Validate method selection 
     const isValid = await form.trigger("method");
     if (!isValid) return;

     // CHeck if PIN is blocked 
     const formData = form.getValues();

     const method = form.getValues("method");

     if (method === "card") {
       popup.info("Card payment coming soon!");
       return;
     }

      if (isPinBlocked) {
      popup.error("Too many incorrect PIN attempts. Please verify your email to continue.");
      return;
     }

     setStep("pin");

    //  await fundWallet(
    //   {
    //    amount: formData.amount,
    //    method: formData.method,
    //    provider: formData.provider || "safeHaven",
    //    pin: formData.pin
    //   },
    //   {
    //    onSuccess: (data) => {
    //     setFundingData(data);
    //     setShowInstruction(true);
    //    },
    //    onError: (error: any) => {
    //     popup.error(
    //       error?.response?.data?.message || 
    //       error?.message ||
    //       "Failed to initialize payment"
    //     );
    //    },
    //   }
    //  );
  };

  const handlePinSubmission = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isPinBlocked) {
      popup.error("Too many incorrect Pin attempts. Please verify your email to continue.");
      return;
    }

    const isValid = await form.trigger("pin");
    if (!isValid) return;

    const formData = form.getValues();

    await fundWallet(
      {
        amount: formData.amount,
        method: formData.method,
        provider: formData.provider || "saveHaven",
        pin: formData.pin,
      },
      {
        onSuccess: (data) => {
        setFundingData(data);
        setServiceCharge(data.data.serviceCharge);
        setPinAttempts(0);

        // Store for recovery if app closes 
        localStorage.setItem('pending_wallet_funding', data.data.reference);
        localStorage.setItem('pending_wallet_data', JSON.stringify(data));

        setShowInstruction(true);
      },
      onError: (error: any) => {
        popup.error(
          error?.response?.data?.message || 
          error?.message || 
          "Failed to initialize payment"
        );
      },
      }
    );
  };

  const handlePaymentMade = async () => {
    // Clear pending transaction when payment is confirmed 
    localStorage.removeItem('pending_wallet_funding');
    localStorage.removeItem('pending_wallet_data');


    setShowInstruction(false);
    setStep("status");
  };

  const handleViewReceipt = async () => {
    // clear on receipt view as transaction is complete 
    localStorage.removeItem('pending_wallet_funding');
    localStorage.removeItem('pending_wallet_data');

    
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
                         Available Balance :{" "}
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
                        value={field.value}
                        onValueChange={field.onChange}
                        className="w-full bg-card rounded-md dark:bg-foreground/10 p-4 divide-y-2 divide-foreground/10 space-y-2"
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
                            value="bank_transfer"
                            id="bank_transfer"
                            className="h-[25px] w-[25px]"
                          />
                          <Label
                            htmlFor="bank_transfer"
                            className="flex-1 text-sm font-medium text-foreground"
                          >
                            <div className="flex gap-1 items-center">
                              <MdAccountBalance className="text-xl" />
                              Bank Transfer
                            </div>
                          </Label>
                        </div>
                        <div className="flex flex-row-reverse items-center gap-3 min-h-[50px] ">
                          <RadioGroupItem
                            value="card"
                            id="card"
                            className="h-[25px] w-[25px]"
                          />
                          <Label
                            htmlFor="card"
                            className="flex-1 text-sm font-medium text-foreground"
                          >
                           Card Payment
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

          {step === "pin" && (  
            <form
              onSubmit={handlePinSubmission}
              className="space-y-3 md:space-y-6 w-full"
            >
              <div>
                <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight md:text-center">
                  Transaction Review
                </h1>
                <p className="text-content dark:text-foreground/70 text-sm md:text-base md:text-center">
                  Confirm your transaction
                </p>
              </div>

              {/* Transaction Summary */}
              <div className="w-full bg-card dark:bg-foreground/10 rounded-md p-4 space-y-2">
                <div className="flex justify-between">
                  <p className="text-content dark:text-white/70 text-sm">Amount</p>
                  <p className="text-foreground font-semibold">
                    {currencyFormatter(parseFloat(form.getValues("amount")) || 0)}
                  </p>
                </div>
                <div className="flex justify-between">
                  <p className="text-content dark:text-white/70 text-sm">Method</p>
                  <p className="text-foreground font-semibold capitalize">
                    {form.getValues("method").replace("_", " ")}
                  </p>
                </div>
                <div className="flex justify-between">
                  <p className="text-content dark:text-white/70 text-sm">Service Charge</p>
                  <p className="text-foreground font-semibold">
                      ₦{serviceCharge.toFixed(2)}
                  </p>
                </div>
                <hr className="border-foreground/10" />
                <div className="flex justify-between">
                  <p className="text-content dark:text-white/70 text-sm font-semibold">Total You'll Receive</p>
                  <p className="text-primary font-bold text-lg">
                    {currencyFormatter(parseFloat(form.getValues("amount")) - serviceCharge)}
                  </p>
                </div>
              </div>

              {/* PIN Input */}
              <FormField
                control={form.control}
                name="pin"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel
                      className="text-content dark:text-white/80 text-sm"
                      htmlFor="pin"
                    >
                      Enter Your Transaction PIN
                    </FormLabel>
                    <FormControl>
                      <OTPInput id="pin" {...field} />
                    </FormControl>
                    <p className="text-xs text-content dark:text-white/60 mt-1">
                      Enter the 4-digit PIN you created during signup
                    </p>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <SubmitButton
                loading={isFunding || form.formState.isSubmitting}
                loadingText={"Processing..."}
                text="Confirm Payment"
                disabled={(form.watch("pin") || "").length !== 4}
              />
            </form>
          )}

          {step === "status" && (
            <TransactionStatus
              text="Deposit received!"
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

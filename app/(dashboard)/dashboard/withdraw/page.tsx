"use client";

import React, { useEffect, useState } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { IoArrowBack } from "react-icons/io5";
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
import {
  useAddBankAccount,
  useGetUserBankAccounts,
  useVerifyBankAccount,
} from "@/hooks/api/bankAccounts";
import {
  useGetWalletBalance,
  useWalletWithdraw,
  useWithdrawToBank,
} from "@/hooks/api/wallet";
import { currencyFormatter } from "@/lib/utils";
import { NumericInput } from "@/components/forms/numeric-input";
import { useGetBankList } from "@/hooks/api/general";
import { popup } from "@/hooks/custom-toast";
import { WithdrawResponse } from "@/types/wallet";

export default function Page() {
  const [step, setStep] = useState<
    "amount" | "payoutDetails" | "transactionPIN" | "status" | "receipt"
  >("amount");
  const { isFetching: fetching, data: balance } = useGetWalletBalance();
  const [pinAttempts, setPinAttempts] = useState(0);
  const [isPinLocked, setIsPinLocked] = useState(false);
  const [lockExpiry, setLockExpiry] = useState<number | null>(null);
  const [withdrawData, setWithdrawData] = useState<WithdrawResponse | null>(null);
  const { isFetching, data: bankAccounts, refetch } = useGetUserBankAccounts();
  const { data: banksList } = useGetBankList();
  const { isPending: verifying, mutateAsync: verify } = useVerifyBankAccount();
  const { isPending: adding, mutateAsync: addBank } = useAddBankAccount();
  const {
    isPending: withdrawing,
    isError: errorWithdrawing,
    mutateAsync: withdraw,
  } = useWalletWithdraw();
  const {
    isPending: sending,
    isError,
    error,
    isSuccess,
    mutateAsync: withdrawToBank,
  } = useWithdrawToBank();

  // Form Default Value initiation
  const form = useForm<z.infer<typeof withdrawFundsSchema>>({
    resolver: zodResolver(withdrawFundsSchema),
    defaultValues: {
      amount: undefined,
      withdrawalType: "wallet",
      accountDetails: {
       // accountName: "ACCOUNT NAME",
       accountName: "",
        accountNumber: "",
        bank: "",
      },
      transactionPIN: "",
    },
    mode: "onChange",
  });

  // All Banks list
  // const allBanks = banksList?.data?.map((bank, index) => ({
  //   label: bank.name,
  //   value: bank.bankCode,
  //   id: `${bank.bankCode}-${index}`
  // })) || [];
  const allBanks = React.useMemo(() => {
  if (!banksList?.data) return [];
  

  const uniqueBanks = banksList.data.reduce((acc, bank) => {
    if (!acc.find(b => b.bankCode === bank.bankCode)) {
      acc.push(bank);
    }
    return acc;
  }, [] as typeof banksList.data);
  
  return uniqueBanks.map((bank, index) => ({
    label: bank.name,
    value: bank.bankCode,
    id: `${bank.bankCode}-${index}`
  }));
}, [banksList]);

  // Watch account number and bank dropdown list and Verify account number
  const accountNumber = form.watch("accountDetails.accountNumber");
  const bank = form.watch("accountDetails.bank");

  // useEffect(() => {
  //   if (accountNumber?.length === 10 && bank) {
  //     verifyBankAccountNumber();
  //   } else if (accountNumber?.length !== 10) {
  //     form.setValue("accountDetails.accountName", "");
  //   }
  // }, [accountNumber, bank]);

  useEffect(() => {
  const checkPinLock = () => {
    const lockTime = localStorage.getItem("withdraw_pin_lock");
    if (lockTime) {
      const expiryTime = parseInt(lockTime);
      if (Date.now() < expiryTime) {
        setIsPinLocked(true);
        setLockExpiry(expiryTime);
      } else {
        localStorage.removeItem("withdraw_pin_lock");
        localStorage.removeItem("withdraw_pin_attempts");
        setIsPinLocked(false);
      }
    }
  };

  checkPinLock();
  const interval = setInterval(checkPinLock, 1000);
  return () => clearInterval(interval);
}, []);

  const verifyBankAccountNumber = async () => {
    const bankId = form.getValues("accountDetails.bank");
    const accNumber = form.getValues("accountDetails.accountNumber");

    if (!bankId) {
      popup.error("Please select a bank");
      return;
    }

    if (accNumber.length !== 10) {
      return;
    }

    const isValid = await form.trigger([
      "accountDetails.bank",
      "accountDetails.accountNumber",
    ]);
    if (!isValid) return;

    try {
      const response = await verify({
        account_number: accNumber,
        bank_id: bankId,
      });

      popup.success("Account found");
      form.setValue("accountDetails.accountName", response?.data.account_name);
    } catch (error: any) {
      popup.error(
        error?.response?.data?.message ||
          error?.message ||
          "Unable to verify account number"
      );
      form.setValue("accountDetails.accountName", "");
    }
  };

  const handleAmountSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = await form.trigger("amount");

    if (!isValid) return;

    const amount = parseFloat(form.getValues("amount") || "0");
    const availableBalance  = balance?.data?.balance || 0;

    // Check for insufficient funds 
    if (amount > availableBalance) {
      popup.error("Insufficient funds. Your available balance is " + currencyFormatter(availableBalance));
      return;
    }

    setStep("payoutDetails");
  };

  const handlePayoutDetails = async (value: string) => {
    const selectedPayoutAccount = bankAccounts?.data?.find(
      (account) => account.accountNumber === value
    );
    if (!selectedPayoutAccount) return;

    
  form.setValue("withdrawalType", "wallet");
  form.setValue("accountDetails.accountName", selectedPayoutAccount.accountName);
  form.setValue("accountDetails.accountNumber", selectedPayoutAccount.accountNumber);
  form.setValue("accountDetails.bank", selectedPayoutAccount.bankCode);
  form.setValue("accountDetails.bankAccountId", selectedPayoutAccount._id.toString());

    setStep("transactionPIN");
  };

   const handlePINSubmission = async (e: React.FormEvent) => {
     e.preventDefault();

     //Prevent double submission 
     if (withdrawing || sending) {
      return;
     }

     // Check if pin is locked 
     if (isPinLocked) {
      const remainingTime = Math.ceil((lockExpiry! - Date.now()) / 1000 / 60);
       popup.error(`Too many incorrect attempts. Please try again in ${remainingTime} minutes.`);
       return;
     }

     const isValid = await form.trigger("transactionPIN");
     if (!isValid) return;

     const data = form.getValues();
      const selectedAccount = bankAccounts?.data?.find(
       (acc) => acc.accountNumber === data.accountDetails.accountNumber
     );

     try {
      let response;

      if (data.withdrawalType === "wallet" && selectedAccount) {
        // Withdraw using saved bank account 
        response = await withdrawToBank({
          amount: parseFloat(data.amount!),
          bankCode: data.accountDetails.bank!,
          accountNumber: data.accountDetails.accountNumber,
          accountName: data.accountDetails.accountName,
          pin: data.transactionPIN,
        });
      } else {
        // Withdraw to a new bank account 
         response = await withdrawToBank({
        amount: parseFloat(data.amount!),
        bankCode: data.accountDetails.bank!,
        accountNumber: data.accountDetails.accountNumber,
        accountName: data.accountDetails.accountName,
        pin: data.transactionPIN,
      });
      }

      // Success - reset attempts 
      setPinAttempts(0);
      localStorage.removeItem("withdraw_pin_attempts");
      setWithdrawData(response as any);
      popup.success("Withdrawal successful");
      setStep("status");
     } catch (error: any) {
      const errorMessage = error?.response?.data?.message || error?.message;
       if (errorMessage?.toLowerCase().includes("pin") || 
        errorMessage?.toLowerCase().includes("incorrect")) {
      
      const currentAttempts = pinAttempts + 1;
      setPinAttempts(currentAttempts);
      localStorage.setItem("withdraw_pin_attempts", currentAttempts.toString());

      if (currentAttempts >= 3) {
        // Lock for 24 hours
        const lockUntil = Date.now() + (24 * 60 * 60 * 1000);
        localStorage.setItem("withdraw_pin_lock", lockUntil.toString());
        setIsPinLocked(true);
        setLockExpiry(lockUntil);
        popup.error("Too many incorrect PIN attempts. Withdrawals locked for 24 hours.");
      } else {
        popup.error(`Incorrect PIN. ${3 - currentAttempts} attempt(s) remaining.`);
      }

      // Clear PIN field
      form.setValue("transactionPIN", "");
    } else {
      popup.error(errorMessage || "Withdrawal failed");
    }
     }
   }

  const handleViewReceipt = async () => {
    setStep("receipt");
  };

  const handleWithdrawToBank = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = form.getValues();

    // if (!data.accountDetails.accountName) {
    //   popup.error("Please verify your account number first");
    //   return;
    // }

    setStep("transactionPIN");

    // try {
    //   await addBank({
    //     account_number: data.accountDetails.accountNumber,
    //     account_name: data.accountDetails.accountName,
    //     bank_id: data.accountDetails.bank,
    //   });

    //   popup.success("Bank account added successfully");
    //   form.reset();
    //   refetch();
    // } catch (error: any) {
    //   popup.error(
    //     error?.response?.data?.message ||
    //       error?.message ||
    //       "Failed to add bank account"
    //   );
    // }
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
                    <div>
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
        <button
          type="button"
          onClick={() => window.history.back()}
          className="flex items-center gap-1 text-sm text-content dark:text-white/60 hover:text-primary transition-colors mx-auto">
           <IoArrowBack /> Go back
         </button>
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
                onSubmit={handleWithdrawToBank}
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
                          allowSearch={true}
                          {...field}
                          data={allBanks!}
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
                        <NumericInput
                          type="text"
                          id="accountNumber"
                          placeholder=""
                          allowDecimals={false}
                          {...field}
                        />
                        {/* <TextInput
                          type="text"
                          id="accountNumber"
                          placeholder=""
                          {...field}
                        /> */}
                      </FormControl>
                      {/* Until Backend is Live **/}
                      {/* {verifying && (
                        <p className="text-xs text-muted-foreground">
                          Verifying...
                        </p>
                      )} */}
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
                         // disabled
                          {...field}
                        />
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />

                <SubmitButton
                  loading={adding || form.formState.isSubmitting}
                  loadingText={"Processing..."}
                  text="Withdraw"
                />
              </form>

                <button
                 type="button"
                onClick={() => setStep("amount")}
                className="flex items-center gap-1 text-sm text-content dark:text-white/60 hover:text-primary transition-colors mx-auto"
                >
                 <IoArrowBack /> Go back
               </button>

              <div className="mt-8 md:mt-12 lg:mt-16 space-y-2 md:space-y-3">
                <div className="flex gap-2 items-center text-sm md:text-base">
                  <hr className="flex-1 border-foreground/10" />
                  Saved
                  <hr className="flex-1 border-foreground/10" />
                </div>

                {isFetching ? (
                  <p>Loading...</p>
                ) : (
                  <RadioGroup
                    defaultValue=""
                    onValueChange={handlePayoutDetails}
                  >
                    {bankAccounts?.data.map((bank) => (
                      <div
                        key={bank._id}
                        className="flex flex-row-reverse items-center gap-3 bg-card dark:bg-foreground/10 pr-4"
                      >
                        <RadioGroupItem
                          value={bank.accountNumber}
                          id={bank._id.toString()}
                          className=""
                        />
                        <Label
                          htmlFor={bank._id.toString()}
                          className="flex-1 cursor-pointer"
                        >
                          <AddedBank account={bank} />
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                )}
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

              {isPinLocked && lockExpiry && (
                <div className="bg-red-100 dark:bg-red-900/20 border border-red-500 rounded-md p-3 mb-4">
                  <p className="text-red-600 dark:text-red-400 text-sm text-center">
                    Too many incorrect attempts. Withdrawals locked for{" "}
                   {Math.ceil((lockExpiry - Date.now()) / 1000 / 60)} minutes.
                 </p>
                </div>
              )}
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

               <button
                type="button"
                onClick={() => setStep("payoutDetails")}
                className="flex items-center gap-1 text-sm text-content dark:text-white/60 hover:text-primary transition-colors mx-auto">
                 <IoArrowBack /> Go back
               </button>
               </form>
             </div>
            )}

          {step === "status" && withdrawData && (
           <div className="space-y-4">
            <TransactionStatus
              text={
               withdrawData.data.status === "processing"
                ? "Withdrawal Submitted!"
                : withdrawData.data.status === "completed" || withdrawData.data.status === "success"
                ? "Withdrawal Successful!"
                : withdrawData.data.status === "failed"
                ? "Withdrawal Failed"
                : "Withdrawal " + withdrawData.data.status
              }
             subText={
               withdrawData.data.status === "processing"
                ? "Your withdrawal request has been submitted successfully. The funds have been deducted from your wallet and will be processed shortly."
                : withdrawData.data.status === "completed" || withdrawData.data.status === "success"
                ? `Funds sent successfully. Reference: ${withdrawData.data.reference}`
                : withdrawData.data.status === "failed"
                ? "Your withdrawal could not be completed. Please try again or contact support."
                : `Reference: ${withdrawData.data.reference}`
                }
               status={
                 withdrawData.data.status === "processing" 
                 ? "pending" 
                 : withdrawData.data.status === "completed" || withdrawData.data.status === "success"
                 ? "successful"
                : "failed"
                }
               displayReceipt={handleViewReceipt}
              />
    
    {/* Transaction Details */}
    <div className="bg-card dark:bg-foreground/10 rounded-md p-4 space-y-2">
      <div className="flex justify-between">
        <p className="text-content dark:text-white/70 text-sm">Amount</p>
        <p className="text-foreground font-semibold">
          {currencyFormatter(withdrawData.data.amount)}
        </p>
      </div>
      <div className="flex justify-between">
        <p className="text-content dark:text-white/70 text-sm">Destination</p>
        <p className="text-foreground font-semibold">
          {withdrawData.data.meta.accountName}
        </p>
      </div>
      <div className="flex justify-between">
        <p className="text-content dark:text-white/70 text-sm">Bank</p>
        <p className="text-foreground font-semibold">
          {withdrawData.data.meta.bankName}
        </p>
      </div>
      <div className="flex justify-between">
        <p className="text-content dark:text-white/70 text-sm">Account Number</p>
        <p className="text-foreground font-semibold">
          {withdrawData.data.meta.accountNumber}
        </p>
      </div>
      <div className="flex justify-between">
        <p className="text-content dark:text-white/70 text-sm">Transaction ID</p>
        <p className="text-foreground font-semibold text-xs break-all">
          {withdrawData.data.reference}
        </p>
      </div>
      <div className="flex justify-between">
        <p className="text-content dark:text-white/70 text-sm">Status</p>
        <p className={`font-semibold text-sm ${
          withdrawData.data.status === "processing" ? "text-orange-600" :
          withdrawData.data.status === "completed" || withdrawData.data.status === "success" ? "text-green-600" :
          withdrawData.data.status === "failed" ? "text-red-600" :
          "text-gray-600"
        }`}>
          {withdrawData.data.status === "processing" ? "Pending" : 
           withdrawData.data.status === "completed" || withdrawData.data.status === "success" ? "Completed" :
           withdrawData.data.status === "failed" ? "Failed" :
           withdrawData.data.status.charAt(0).toUpperCase() + withdrawData.data.status.slice(1)}
        </p>
      </div>
      <div className="flex justify-between">
        <p className="text-content dark:text-white/70 text-sm">Fee</p>
        <p className="text-foreground font-semibold">₦0.00</p>
      </div>
      {withdrawData.data.status === "processing" && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-md p-3 mt-3">
          <p className="text-yellow-800 dark:text-yellow-200 text-xs">
            ⏱️ Your withdrawal is being processed. This usually takes a few minutes to 24 hours depending on your bank.
          </p>
        </div>
      )}
    </div>

    {/* Back to Dashboard Button (always show) */}
    {withdrawData.data.status === "processing" && (
      <button
        onClick={() => {
          window.location.href = "/dashboard";
        }}
        className="w-full py-3 bg-primary text-white rounded-md font-medium hover:bg-primary/90 transition"
      >
        Back to Dashboard
      </button>
    )}
  </div>
)}

          {step === "receipt" && (
            <TransactionReceipt
              receipt_header="Fund Withdrawal"
              receipt_type="withdrawal"
              withdrawData={withdrawData}
            />
          )}
        </Form>
      </div>
    </div>
  );
}

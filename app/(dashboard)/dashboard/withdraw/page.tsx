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

export default function Page() {
  const [step, setStep] = useState<
    "amount" | "payoutDetails" | "transactionPIN" | "status" | "receipt"
  >("amount");
  const { isFetching: fetching, data: balance } = useGetWalletBalance();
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
        accountName: "ACCOUNT NAME",
        accountNumber: "",
        bank: "",
      },
      transactionPIN: "",
    },
    mode: "onChange",
  });

  // All Banks list
  const allBanks = banksList?.data?.map((bank) => ({
    label: bank.name,
    value: bank.id.toString(),
    id: bank.code,
  }));

  // Watch account number and bank dropdown list and Verify account number
  const accountNumber = form.watch("accountDetails.accountNumber");
  const bank = form.watch("accountDetails.bank");

  useEffect(() => {
    if (accountNumber?.length === 10 && bank) {
      verifyBankAccountNumber();
    } else if (accountNumber?.length !== 10) {
      form.setValue("accountDetails.accountName", "");
    }
  }, [accountNumber, bank]);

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

    setStep("payoutDetails");
  };

  const handlePayoutDetails = async (value: string) => {
    const selectedPayoutAccount = bankAccounts?.data?.find(
      (account) => account.account_number === value
    );
    if (!selectedPayoutAccount) return;

    form.setValue("withdrawalType", "wallet");
    form.setValue(
      "accountDetails.accountName",
      selectedPayoutAccount.account_name
    );
    form.setValue(
      "accountDetails.accountNumber",
      selectedPayoutAccount.account_number
    );
    form.setValue("accountDetails.bank", selectedPayoutAccount.bank_id);

    setStep("transactionPIN");
  };

  const handlePINSubmission = async (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = await form.trigger("transactionPIN");
    if (!isValid) return;

    const data = form.getValues();

    setStep("status");

    if (data.withdrawalType === "wallet") {
      await withdraw(
        {
          amount: +data.amount!,
          bank_account_id: +data.accountDetails.bank,
          pin: data.transactionPIN,
        },
        {
          onSuccess: () => popup.success("Withdrawal complete"),
          onError: (error: any) =>
            popup.error(
              error?.response?.data?.message ||
                error?.message ||
                "Unable to withdraw funds"
            ),
        }
      );
      return;
    } else {
      await withdrawToBank(
        {
          account_number: data.accountDetails.accountNumber,
          amount: data.amount!,
          bank_id: data.accountDetails.bank!,
          pin: data.transactionPIN,
        },
        {
          onSuccess: () => popup.success("Withdrawal complete"),
          onError: (error: any) =>
            popup.error(
              error?.response?.data?.message ||
                error?.message ||
                "Unable to withdraw funds"
            ),
        }
      );
      return;
    }
  };

  const handleViewReceipt = async () => {
    setStep("receipt");
  };

  const handleWithdrawToBank = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = form.getValues();

    if (!data.accountDetails.accountName) {
      popup.error("Please verify your account number first");
      return;
    }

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
                      {verifying && (
                        <p className="text-xs text-muted-foreground">
                          Verifying...
                        </p>
                      )}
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
                  loading={adding || form.formState.isSubmitting}
                  loadingText={"Processing..."}
                  text="Withdraw"
                />
              </form>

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
                        key={bank.id}
                        className="flex flex-row-reverse items-center gap-3 bg-card dark:bg-foreground/10 pr-4"
                      >
                        <RadioGroupItem
                          value={bank.account_number}
                          id={bank.id.toString()}
                          className=""
                        />
                        <Label
                          htmlFor={bank.id.toString()}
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
              text={
                withdrawing || sending
                  ? "Processing..."
                  : isError || errorWithdrawing
                  ? "Withdrawal failed"
                  : "Withdrawal sent!"
              }
              subText={
                withdrawing || sending
                  ? "processing your withdrawal"
                  : isError || errorWithdrawing
                  ? "Unable to complete withdrawal"
                  : "Your payment has been sent. Your withdrawal will reflect in your bank immediately."
              }
              status={
                withdrawing || sending
                  ? "pending"
                  : isError || errorWithdrawing
                  ? "failed"
                  : "successful"
              }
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

"use client";

import React, { useEffect } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import TextInput from "@/components/forms/text-input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import SubmitButton from "@/components/forms/submit-button";
import SelectDropdown from "@/components/forms/select-dropdown";
import { bankAccountRecord } from "@/schemas/bank";
import AddedBank from "@/components/dashboard/profile/added-bank";
import {
  useGetUserBankAccounts,
  useVerifyBankAccount,
  useAddBankAccount,
  useVerifyBank,
  useSaveBankAccount,
} from "@/hooks/api/bankAccounts";
import { useGetBankList } from "@/hooks/api/general";
import { popup } from "@/hooks/custom-toast";

export default function Page() {
  const { isPending, data: bankAccounts, refetch } = useGetUserBankAccounts();
  const { data: banks } = useGetBankList();
  const { isPending: verifying, mutateAsync: verify } = useVerifyBank();
  const { isPending: adding, mutateAsync: addBank } = useSaveBankAccount();
  // const { isPending: verifying, mutateAsync: verify } = useVerifyBankAccount();
  // const { isPending: adding, mutateAsync: addBank } = useAddBankAccount();

const allBanks = React.useMemo(() => {
  if (!banks?.data) return [];
  
  const uniqueBanks = banks.data.reduce((acc, bank) => {
    if (!acc.find(b => b.bankCode === bank.bankCode)) {
      acc.push(bank);
    }
    return acc;
  }, [] as typeof banks.data);
  
  return uniqueBanks.map((bank, index) => ({
    label: bank.name,
    value: bank.bankCode,
    id: `${bank.bankCode}-${index}`
  }));
}, [banks]);

  const form = useForm<z.infer<typeof bankAccountRecord>>({
    resolver: zodResolver(bankAccountRecord),
    defaultValues: {
      accountName: "",
      accountNumber: "",
      bank: "",
    },
    mode: "onChange",
  });

  const accountNumber = form.watch("accountNumber");
  const bank = form.watch("bank");

  useEffect(() => {
    if (accountNumber?.length === 10 && bank) {
      verifyBankAccountNumber();
    } else if (accountNumber?.length !== 10) {
      form.setValue("accountName", "");
    }
  }, [accountNumber, bank]);

  const verifyBankAccountNumber = async () => {
    const bankId = form.getValues("bank");
    const accNumber = form.getValues("accountNumber");

    if (!bankId) {
      popup.error("Please select a bank");
      return;
    }

    if (accNumber.length !== 10) {
      return;
    }

    const isValid = await form.trigger(["bank", "accountNumber"]);
    if (!isValid) return;

    try {
      const response = await verify({
        accountNumber: accNumber,
        bankCode: bankId,
      });

      popup.success("Account found");
      form.setValue("accountName", response?.data.accountName);
    } catch (error: any) {
      popup.error(
        error?.response?.data?.message ||
          error?.message ||
          "Unable to verify account number"
      );
      form.setValue("accountName", "");
    }
  };

  const handleAddBankAccount = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = form.getValues();

    if (!data.accountName) {
      popup.error("Please verify your account number first");
      return;
    }

    try {
      await addBank({
       accountNumber: data.accountNumber,
  accountName: data.accountName,
  bankCode: data.bank,
      });

      popup.success("Bank account added successfully");
      form.reset();
      refetch();
    } catch (error: any) {
      popup.error(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to add bank account"
      );
    }
  };

  return (
    <div className="space-y-4 md:space-y-6 lg:space-y-8 w-full h-full">
      <h2 className="text-lg md:text-xl font-medium text-primary tracking-tight">
        Bank info
      </h2>
      <Form {...form}>
        <form
          onSubmit={handleAddBankAccount}
          className="space-y-3 md:space-y-6 w-full"
        >
          <FormField
            control={form.control}
            name="bank"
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
            name="accountNumber"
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
                    placeholder="0123456789"
                    maxLength={10}
                    {...field}
                  />
                </FormControl>
                {verifying && (
                  <p className="text-xs text-muted-foreground">Verifying...</p>
                )}
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="accountName"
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
            loadingText={"Saving..."}
            text="Save"
          />
        </form>
      </Form>

      {/* Saved accounts */}

      <div className="mt-8 md:mt-12 lg:mt-16 space-y-2 md:space-y-3">
        <div className="flex gap-2 items-center text-sm md:text-base">
          <hr className="flex-1 border-foreground/10" />
          Saved
          <hr className="flex-1 border-foreground/10" />
        </div>

        {isPending ? (
          <p className="text-content dark:text-foreground/70">Loading...</p>
        ) : (
          <>
            {bankAccounts?.data?.length! < 1 ? (
              <p className="text-content dark:text-foreground/70 text-sm md:text-base">
                No bank accounts added yet
              </p>
            ) : (
              bankAccounts?.data.map((account) => (
                <AddedBank key={account._id} account={account} isEditMode />
              ))
            )}
          </>
        )}
      </div>
    </div>
  );
}

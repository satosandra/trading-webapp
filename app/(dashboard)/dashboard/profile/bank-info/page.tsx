"use client";

import React from "react";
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

export default function Page() {
  const form = useForm<z.infer<typeof bankAccountRecord>>({
    resolver: zodResolver(bankAccountRecord),
    defaultValues: {
      accountName: "",
      accountNumber: "",
      bank: "",
    },
    mode: "onChange",
  });

  return (
    <div className="space-y-4 md:space-y-6 lg:space-y-8 w-full h-full">
      <h2 className="text-lg md:text-xl font-medium text-primary tracking-tight">
        Bank info
      </h2>
      <Form {...form}>
        <form className="space-y-3 md:space-y-6 w-full">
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
                    {...field}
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
                    placeholder=""
                    {...field}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <SubmitButton
            loading={false || form.formState.isSubmitting}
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

        <AddedBank avatarUrl="https://github.com/shadcn.png" isEditMode />
        <AddedBank isEditMode />
      </div>
    </div>
  );
}

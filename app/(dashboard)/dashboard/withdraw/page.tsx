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

export default function Page() {
  const [step, setStep] = useState<"amount" | "method">("amount");

  const form = useForm<z.infer<typeof withdrawFundsSchema>>({
    resolver: zodResolver(withdrawFundsSchema),
    defaultValues: {
      amount: 0,
    },
    mode: "onChange",
  });

  return (
    <div className="p-4 md:p-6 lg:p-8 flex justify-center md:items-center h-full">
      <div className="w-full max-w-[370px]">
        <Form {...form}>
          {step === "amount" && (
            <form
              //   onSubmit={handleAmountSubmission}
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
        </Form>
      </div>
    </div>
  );
}

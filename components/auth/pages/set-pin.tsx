"use client";

import Logo from "@/components/layout/logo";
import { signUpSchema } from "@/schemas/auth";
import React from "react";
import { UseFormReturn } from "react-hook-form";
import z from "zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import SubmitButton from "@/components/forms/submit-button";
import OTPInput from "@/components/forms/otp-input";

export default function SetPIN({
  form,
}: {
  form: UseFormReturn<z.infer<typeof signUpSchema>>;
}) {
  const isPending = false;

  const handleSetPIN = async (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="w-full max-w-[350px] flex flex-col items-center">
      <Logo />
      <div className="space-y-2 my-6 md:my-10 text-center">
        <h1 className="font-bold text-xl md:text-2xl lg:text-3xl text-primary">
          Set Pin
        </h1>
        <p className="text-content text-sm md:text-base max-w-[300px]">
          Enter 4 digit pin to authorize transactions
        </p>
      </div>
      <form onSubmit={handleSetPIN} className="space-y-3 md:space-y-6 w-full">
        <FormField
          control={form.control}
          name="pin"
          render={({ field }) => (
            <FormItem className="-space-y-1 mx-auto w-3/4 md:w-full">
              {/* <FormLabel
                className="text-content dark:text-white/80 text-sm"
                htmlFor="pin"
              >
                PIN
              </FormLabel> */}
              <FormControl>
                <OTPInput id="pin" {...field} />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        <SubmitButton
          loading={isPending || form.formState.isSubmitting}
          loadingText={"Processing..."}
          text="Next"
        />
      </form>
    </div>
  );
}

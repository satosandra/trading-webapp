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
import TextInput from "@/components/forms/text-input";
import SubmitButton from "@/components/forms/submit-button";
import { RegisterStepsProp } from "./register";

export default function VerifyEmail({
  form,
  setStep,
  step,
}: RegisterStepsProp) {
  const isPending = false;

  const handleEmailConfirmation = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep("inputPhone");
  };

  return (
    <div className="w-full max-w-[350px] flex flex-col items-center">
      <Logo />
      <div className="space-y-2 my-6 md:my-10 text-center">
        <h1 className="font-bold text-xl md:text-2xl lg:text-3xl text-primary">
          Verify email address
        </h1>
        <p className="text-content text-sm md:text-base">
          Enter the OTP send to your email address to verify email
          (kingdaniel1234@gmail.com)
        </p>
      </div>
      <form
        onSubmit={handleEmailConfirmation}
        className="space-y-3 md:space-y-6 w-full"
      >
        <FormField
          control={form.control}
          name="otp"
          render={({ field }) => (
            <FormItem className="-space-y-1 w-full">
              <FormLabel
                className="text-content dark:text-white/80 text-sm"
                htmlFor="otp"
              >
                OTP
              </FormLabel>
              <FormControl>
                <TextInput
                  type="text"
                  id="otp"
                  placeholder="- - - - - -"
                  {...field}
                />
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

        <p className="text-center text-sm md:text-base text-content dark:text-white/80">
          Resend OTP in <span className="text-primary font-bold">00:34</span>
        </p>
      </form>
    </div>
  );
}

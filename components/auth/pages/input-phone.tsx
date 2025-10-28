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
import { PhoneInput } from "@/components/forms/phone-input";
import { Button } from "@/components/ui/button";
import { RegisterStepsProp } from "./register";

export default function InputPhone({ form, setStep, step }: RegisterStepsProp) {
  const isPending = false;

  const handlePhoneInput = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep("verifyPhone");
  };

  return (
    <div className="w-full max-w-[350px] flex flex-col items-center">
      <Logo />
      <div className="space-y-2 my-6 md:my-10 text-center">
        <h1 className="font-bold text-xl md:text-2xl lg:text-3xl text-primary">
          Verify phone number
        </h1>
        <p className="text-content text-sm md:text-base">
          Enter an active phone number to receive an OTP
        </p>
      </div>
      <form
        onSubmit={handlePhoneInput}
        className="space-y-3 md:space-y-6 w-full"
      >
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem className="-space-y-1 w-full">
              <FormLabel
                className="text-content dark:text-white/80 text-sm"
                htmlFor="phone"
              >
                Enter phone number
              </FormLabel>
              <FormControl>
                <PhoneInput
                  placeholder=""
                  onChange={field.onChange}
                  value={field.value!}
                />
                {/* <TextInput
                  type="text"
                  id="phone"
                  placeholder="- - - - - -"
                  {...field}
                /> */}
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        <div className="space-y-3">
          <SubmitButton
            loading={isPending || form.formState.isSubmitting}
            loadingText={"Processing..."}
            text="Next"
          />

          <Button
            variant={"secondary"}
            className="h-[45px] text-center bg-card dark:bg-foreground/10 w-full rounded-full"
          >
            Skip
          </Button>
        </div>

        <p className="text-center text-sm md:text-base text-content dark:text-white/80">
          Resend OTP in <span className="text-primary font-bold">00:34</span>
        </p>
      </form>
    </div>
  );
}

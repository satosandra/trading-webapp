"use client";

import Logo from "@/components/layout/logo";
import { signUpSchema } from "@/schemas/auth";
import React, { useEffect, useState } from "react";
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
import { PhoneInput } from "@/components/forms/phone-input";
import { Button } from "@/components/ui/button";
import { RegisterStepsProp } from "./register";
import { useResendPhoneOtp, useVerifyPhone } from "@/hooks/api/auth";
import { popup } from "@/hooks/custom-toast";
import { formatTime } from "@/lib/utils";

export default function InputPhone({ form, setStep, step }: RegisterStepsProp) {
  const { isPending, mutateAsync: verify } = useResendPhoneOtp();

  const handlePhoneInput = async (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = await form.trigger(["phoneCode", "phoneNumber"]);

    if (!isValid) return;

    const data = form.getValues();

    await verify(
      { phone: data.phoneNumber, phone_code: data.phoneCode },
      {
        onError: (error: any) =>
          popup.error(
            error?.response?.data?.message ||
              error?.message ||
              "Soemthing went wrong"
          ),
        onSuccess: () => {
          popup.success("An OTP has been sent to your phone");
          setStep("verifyPhone");
        },
      }
    );
  };

  const skipPhoneVerification = async () => {};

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
        {/* <FormField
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
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        /> */}

        <div className="flex gap-2">
          <FormField
            control={form.control}
            name="phoneCode"
            render={({ field }) => (
              <FormItem className="hidden">
                <FormControl>
                  <input {...field} />
                </FormControl>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phoneNumber"
            render={({ field: phoneNumberField }) => (
              <FormItem className="-space-y-1 w-full">
                <FormLabel
                  className="text-content dark:text-white/80 text-sm"
                  htmlFor="phone"
                >
                  Enter phone number
                </FormLabel>
                <FormControl>
                  <PhoneInput
                    phoneCode={form.watch("phoneCode")}
                    phoneNumber={phoneNumberField.value}
                    onPhoneCodeChange={(value) =>
                      form.setValue("phoneCode", value)
                    }
                    onPhoneNumberChange={phoneNumberField.onChange}
                    placeholder=""
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="space-y-3">
          <SubmitButton
            loading={isPending || form.formState.isSubmitting}
            loadingText={"Processing..."}
            text="Next"
          />

          <Button
            type="button"
            onClick={skipPhoneVerification}
            variant={"secondary"}
            className="h-[45px] text-center bg-card dark:bg-foreground/10 w-full rounded-full"
          >
            Skip
          </Button>
        </div>
      </form>
    </div>
  );
}

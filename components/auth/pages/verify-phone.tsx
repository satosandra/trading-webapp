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
import TextInput from "@/components/forms/text-input";
import SubmitButton from "@/components/forms/submit-button";
import { RegisterStepsProp } from "./register";
import { Button } from "@/components/ui/button";
import { formatTime } from "@/lib/utils";
import { useResendPhoneOtp, useVerifyPhone } from "@/hooks/api/auth";
import { popup } from "@/hooks/custom-toast";

export default function VerifyPhone({
  form,
  setStepAction,
  step,
}: RegisterStepsProp) {
  const { isPending, mutateAsync: verifyPhone } = useVerifyPhone();
  const { mutateAsync: resendOtp, isPending: isResending } =
    useResendPhoneOtp();
  const [countDown, setCountDown] = useState(60);

 const handleVerifyPhone = async (e: React.FormEvent) => {
  e.preventDefault();

  const isValid = await form.trigger("phoneOTP");
  if (!isValid) return;

  const data = form.getValues();

  if (!data.phoneNumber || !data.phoneOTP) {
     popup.error("Phone number and OTP are required");
    return;
  }

  await verifyPhone(
    {
      phone: data.phoneNumber,
      otp: data.phoneOTP, 
    },
    {
      onSuccess: (response) => {
        popup.success(response.message || "Phone number verified");
        setStepAction("setPIN"); 
      },
      onError: (error: any) => {
        popup.error(
          error?.response?.data?.message ||
            error?.message ||
            "Error verifying phone number"
        );
      },
    }
  );
};

  useEffect(() => {
    if (countDown > 0) {
      const timer = setTimeout(() => {
        setCountDown(countDown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [countDown]);

 const handleResendOtp = async () => {
  const isValid = await form.trigger(["phoneCode", "phoneNumber"]);
  if (!isValid) return;

  const data = form.getValues();

  await resendOtp(
    {
      phone: data.phoneNumber,
      phoneCode: data.phoneCode, 
    },
    {
      onSuccess: (data) => {
        setCountDown(60);
        popup.success(data.message || "OTP resent successfully");
      },
      onError: (error: any) => {
        popup.error(
          error?.response?.data?.message ||
            error?.message ||
            "Error resending OTP"
        );
      },
    }
  );
};

  return (
    <div className="w-full max-w-[350px] flex flex-col items-center">
      <Logo />
      <div className="space-y-2 my-6 md:my-10 text-center">
        <h1 className="font-bold text-xl md:text-2xl lg:text-3xl text-primary">
          Verify phone number
        </h1>
        <p className="text-content text-sm md:text-base">
          Enter the OTP send to your phone number to verify phone (
          {`${form.getValues("phoneCode") ?? ""}${form.getValues("phoneNumber") ?? ""}`})
        </p>
      </div>
      <form
        onSubmit={handleVerifyPhone}
        className="space-y-3 md:space-y-6 w-full"
      >
        <FormField
          control={form.control}
          name="phoneOTP"
          render={({ field }) => (
            <FormItem className="-space-y-1 w-full">
              <FormLabel
                className="text-content dark:text-white/80 text-sm"
                htmlFor="phoneOTP"
              >
                OTP
              </FormLabel>
              <FormControl>
                <TextInput
                  type="text"
                  id="phoneOTP"
                  placeholder="- - - - - -"
                  maxLength={6}
                  autoFocus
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

        {countDown > 0 ? (
          <p className="text-center text-sm md:text-base text-content dark:text-white/80">
            Resend OTP in{" "}
            <span className="text-primary font-bold">
              {formatTime(countDown)}
            </span>
          </p>
        ) : (
          <Button
            type="button"
            variant={"outline"}
            onClick={handleResendOtp}
            disabled={isResending}
            className="rounded-full h-[50px] w-full bg-faded-yellow cursor-pointer"
          >
            {isResending ? "Resending..." : "Resend OTP"}
          </Button>
        )}
      </form>
    </div>
  );
}

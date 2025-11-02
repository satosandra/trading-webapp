"use client";

import Logo from "@/components/layout/logo";
import { signUpSchema } from "@/schemas/auth";
import React, { useState, useEffect } from "react";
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
import { useVerifyEmail, useResendEmailOtp } from "@/hooks/api/auth";
import { popup } from "@/hooks/custom-toast";
import { Button } from "@/components/ui/button";
import { formatTime } from "@/lib/utils";

export default function VerifyEmail({
  form,
  setStep,
  step,
}: RegisterStepsProp) {
  const { isPending, mutateAsync: verifyEmail } = useVerifyEmail();
  const { mutateAsync: resendOtp, isPending: isResending } =
    useResendEmailOtp();
  const [countDown, setCountDown] = useState(45);

  // Countdown timer effect
  useEffect(() => {
    if (countDown > 0) {
      const timer = setTimeout(() => {
        setCountDown(countDown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [countDown]);

  const handleResendOtp = async () => {
    await resendOtp(undefined, {
      onSuccess: () => {
        setCountDown(45);
        popup.success("OTP resent successfully");
      },
      onError: (error: any) => {
        popup.error(
          error?.response?.data?.message ||
            error?.message ||
            "Error resending OTP"
        );
      },
    });
  };

  const handleEmailConfirmation = async (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = await form.trigger("otp");

    if (!isValid) return;

    const verificationData = {
      token: form.getValues("otp")!,
    };

    await verifyEmail(verificationData, {
      onSuccess: () => {
        popup.success("Email verified");
        setStep("inputPhone");
      },
      onError: (error: any) => {
        popup.error(
          error?.response?.data?.message ||
            error?.message ||
            "Error verifying email"
        );
      },
    });
  };

  return (
    <div className="w-full max-w-[350px] flex flex-col items-center">
      <Logo />
      <div className="space-y-2 my-6 md:my-10 text-center">
        <h1 className="font-bold text-xl md:text-2xl lg:text-3xl text-primary">
          Verify email address
        </h1>
        <p className="text-content text-sm md:text-base">
          Enter the OTP send to your email address to verify email (
          {form.getValues("email")})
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
            className="rounded-full h-[40px] min-w-[180px] bg-faded-yellow cursor-pointer"
          >
            {isResending ? "Resending..." : "Resend OTP"}
          </Button>
        )}
      </form>
    </div>
  );
}

"use client";
import React from "react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import SubmitButton from "@/components/forms/submit-button";
import OTPInput from "@/components/forms/otp-input";
import { useResetPin, useResendPinOtp } from "@/hooks/api/auth";
import { popup } from "@/hooks/custom-toast";
import VerifyOTPInput from "@/components/forms/verify-otp";

const resetPinSchema = z.object({
  newPin: z.string().length(4, "PIN must be 4 digits"),
  otp: z.string().length(6, "OTP must be 6 digits"),
});

export default function Page() {
  const { isPending, mutateAsync: resetPin } = useResetPin();
  const { isPending: sendingOtp, mutateAsync: sendOtp } = useResendPinOtp();

  const form = useForm<z.infer<typeof resetPinSchema>>({
    resolver: zodResolver(resetPinSchema),
    defaultValues: { newPin: "", otp: "" },
    mode: "onChange",
  });

  const handleSendOtp = async () => {
    await sendOtp(undefined, {
      onSuccess: () => popup.success("OTP sent to your email"),
      onError: (error: any) =>
        popup.error(error?.response?.data?.message || error?.message || "Error sending OTP"),
    });
  };

  const handleResetPin = async (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = await form.trigger(["newPin", "otp"]);
    if (!isValid) return;
    const { newPin, otp } = form.getValues();
    await resetPin(
      { newPin, otp },
      {
        onSuccess: () => { popup.success("PIN reset successfully"); form.reset(); },
        onError: (error: any) =>
          popup.error(error?.response?.data?.message || error?.message || "Error resetting PIN"),
      }
    );
  };

  return (
    <div className="space-y-4 md:space-y-6 lg:space-y-8 w-full h-full">
      <h2 className="text-lg md:text-xl font-medium text-primary tracking-tight">Reset PIN</h2>
      <Form {...form}>
        <form onSubmit={handleResetPin} className="space-y-3 md:space-y-6 w-full">

          <FormField control={form.control} name="newPin" render={({ field }) => (
            <FormItem className="-space-y-1 w-full">
              <FormLabel className="text-content dark:text-white/80 text-sm justify-center">New PIN</FormLabel>
              <FormControl><OTPInput id="newPin" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={form.control} name="otp" render={({ field }) => (
            <FormItem className="-space-y-1 w-full">
              <div className="flex items-center justify-between">
                <FormLabel className="text-content dark:text-white/80 text-sm justify-center">OTP Code</FormLabel>
                <button
                  type="button"
                  onClick={handleSendOtp}
                  disabled={sendingOtp}
                  className="text-xs text-primary underline disabled:opacity-50"
                >
                  {sendingOtp ? "Sending..." : "Send OTP to email"}
                </button>
              </div>
              <FormControl><VerifyOTPInput id="otp" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <SubmitButton
            loading={isPending || form.formState.isSubmitting}
            loadingText="Resetting..."
            text="Reset PIN"
          />
        </form>
      </Form>
    </div>
  );
}
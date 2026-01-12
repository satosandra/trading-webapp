"use client";

import SubmitButton from "@/components/forms/submit-button";
import Logo from "@/components/layout/logo";
import { resetPasswordSchema } from "@/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect, useState } from "react";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import z from "zod";
import TextInput from "@/components/forms/text-input";
import PasswordInput from "@/components/forms/password-input";
import { useForgotPassword, useResetPassword } from "@/hooks/api/auth";
import { popup } from "@/hooks/custom-toast";
import { formatTime } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { error } from "console";

export default function Page()  {
  const [step, setStep] = useState<"provideEmail" | "otp" | "resetPassword">(
    "provideEmail"
  );
  const router = useRouter();
  const [countDown, setCountDown] = useState(60);

  const { isPending: sendingOTP, mutateAsync: forgotPassword } = useForgotPassword();
  const { isPending: resetting, mutateAsync: resetPassword } = useResetPassword();

  useEffect(() => {
    if (countDown > 0) {
      const timer = setTimeout(() => {
        setCountDown(countDown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [countDown]);

  const form = useForm<z.infer<typeof resetPasswordSchema>>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      email: "",
      otp: "",
      confirmPassword: "",
      password: "",
    },
    mode: "onSubmit",
  });

 const handleEmailSubmission = async (e: React.FormEvent) => {
   e.preventDefault();
   const isValid = await form.trigger("email");

   if (!isValid) return;

   const email = form.getValues("email");

   await forgotPassword(
    { email },
    {
      onError: (error: any) => {
        popup.error(
          error?.response?.data?.message || error?.message || "An error occurred"
        );
      },
      onSuccess: (data) => {
        popup.success(data.message || "OTP sent to your email");
        setStep("resetPassword");
        setCountDown(60);
      },
    }
   );
 };

 // Resend OTP
 const handleOTPResend = async () => {
  const email = form.getValues("email");

  if (!email) {
    popup.error("Email is required!");
    return;
  }

  await forgotPassword(
    { email },
    {
      onError: (error: any) => {
        popup.error(
          error?.response?.data?.message || error?.message || "An error occurred"
        );
      },
      onSuccess: (data) => {
        popup.success(data.message || "OTP resent to your email");
        setCountDown(60);
      },
    }
  );
 };

 // Verify OTP + Reset Password 
 const handlePasswordReset = async (e: React.FormEvent) => {
   e.preventDefault();

   const isValid = await form.trigger(["otp", "password", "confirmPassword"]);

   if (!isValid) return;

   const data = form.getValues();
    
   await resetPassword(
     {
      otp: data.otp!,
      email: data.email,
      password: data.password!,
     },
     {
      onError: (error: any) => {
        popup.error(
          error?.response?.data?.message || 
            error?.message || 
              "Error resetting password"
        );
      },
      onSuccess: (data) => {
        popup.success(data.message || "Password reset successful", {
          action: {
            label: "Login in",
            onClick: () => router.push("/auth/signin"),
          },
        });
        router.push("/auth/signin");
      },
     }
   );
 };

 return (
    <div className="flex items-center justify-center flex-1 h-full min-h-screen">
      <div className="w-full max-w-[350px] flex flex-col items-center">
        <Logo />
        <h1 className="font-bold text-xl md:text-2xl lg:text-3xl mb-1 text-primary mt-6 md:mt-10">
          Reset password
        </h1>
        <Form {...form}>
          {step === "provideEmail" && (
            <>
              <p className="text-center text-sm md:text-base text-primary/70 mb-8">
                Please provide your email address
              </p>
              <form
                onSubmit={handleEmailSubmission}
                className="space-y-3 md:space-y-6 w-full"
              >
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="-space-y-1 w-full">
                      <FormLabel
                        className="text-content dark:text-white/80 text-sm"
                        htmlFor="email"
                      >
                        Email address
                      </FormLabel>
                      <FormControl>
                        <TextInput
                          type="email"
                          id="email"
                          placeholder=""
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <SubmitButton
                  loading={form.formState.isSubmitting || sendingOTP}
                  loadingText={"Processing..."}
                  text="Next"
                />
              </form>
            </>
          )}
          
          {step === "resetPassword" && (
            <>
              <p className="text-center text-sm md:text-base text-primary/70 mb-8">
                Enter the OTP sent to {form.getValues("email")} and set your new password
              </p>
              <form
                onSubmit={handlePasswordReset}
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
                          placeholder="123456"
                          maxLength={6}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem className="-space-y-1 w-full">
                      <FormLabel
                        className="text-content dark:text-white/80 text-sm"
                        htmlFor="password"
                      >
                        New Password
                      </FormLabel>
                      <FormControl>
                        <PasswordInput
                          id="password"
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
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem className="-space-y-1 w-full">
                      <FormLabel
                        className="text-content dark:text-white/80 text-sm"
                        htmlFor="confirmPassword"
                      >
                        Confirm Password
                      </FormLabel>
                      <FormControl>
                        <PasswordInput
                          id="confirmPassword"
                          placeholder=""
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <SubmitButton
                  loading={form.formState.isSubmitting || resetting}
                  loadingText={"Processing..."}
                  text="Reset Password"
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
                    onClick={handleOTPResend}
                    disabled={sendingOTP}
                    className="rounded-full h-[50px] w-full bg-faded-yellow cursor-pointer"
                  >
                    {sendingOTP ? "Resending..." : "Resend OTP"}
                  </Button>
                )}
              </form>
            </>
          )}
        </Form>
      </div>
    </div>
  );
}
"use client";

import SubmitButton from "@/components/forms/submit-button";
import Logo from "@/components/layout/logo";
import { resetPasswordSchema } from "@/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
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

export default function Page() {
  const [step, setStep] = useState<"provideEmail" | "otp" | "resetPassword">(
    "provideEmail"
  );

  const form = useForm<z.infer<typeof resetPasswordSchema>>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      email: "",
      otp: "",
      confirmPassword: "",
      password: "",
    },
    mode: "onChange",
  });

  const handleEmailSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("otp");
  };

  const handleOTPSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("resetPassword");
  };

  const handlePasswordReset = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="flex items-center justify-center flex-1 h-full">
      <div className="w-full max-w-[350px] flex flex-col items-center">
        <Logo />
        <h1 className="font-bold text-xl md:text-2xl lg:text-3xl mb-1 text-primary mt-6 md:mt-10">
          Reset password
        </h1>
        <Form {...form}>
          {step === "provideEmail" && (
            <>
              <p className="text-center text-sm md:text-base text-primary/70 mb-8">
                Please provide your email adddress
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
                  loading={form.formState.isSubmitting}
                  loadingText={"Processing..."}
                  text="Next"
                />
              </form>
            </>
          )}
          {step === "otp" && (
            <>
              <p className="text-center text-sm md:text-base text-primary/70  mb-8">
                Enter the OTP send to your email address to verify email
                (kingdaniel1234@gmail.com)
              </p>
              <form
                onSubmit={handleOTPSubmission}
                className="space-y-3 md:space-y-6 w-full"
              >
                <FormField
                  control={form.control}
                  name="otp"
                  render={({ field }) => (
                    <FormItem className="-space-y-1 w-full">
                      <FormLabel
                        className="text-content dark:text-white/80 text-sm"
                        htmlFor="email"
                      >
                        OTP
                      </FormLabel>
                      <FormControl>
                        <TextInput
                          type="text"
                          id="otp"
                          placeholder=""
                          {...field}
                        />
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />

                <SubmitButton
                  loading={form.formState.isSubmitting}
                  loadingText={"Processing..."}
                  text="Next"
                />
              </form>
            </>
          )}
          {step === "resetPassword" && (
            <>
              <p className="text-center text-sm md:text-base text-primary/70 mb-8">
                Input and confirm new passsword
              </p>
              <form
                onSubmit={handlePasswordReset}
                className="space-y-3 md:space-y-6 w-full"
              >
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem className="-space-y-1 w-full">
                      <FormLabel
                        className="text-content dark:text-white/80 text-sm"
                        htmlFor="password"
                      >
                        Password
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
                  loading={form.formState.isSubmitting}
                  loadingText={"Processing..."}
                  text="Submit"
                />
              </form>
            </>
          )}
        </Form>
      </div>
    </div>
  );
}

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
import {
  useResendPasswordResetOtp,
  useResetPassword,
  useVerifyPasswordToken,
} from "@/hooks/api/auth";
import { popup } from "@/hooks/custom-toast";
import { formatTime } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function Page() {
  const [step, setStep] = useState<"provideEmail" | "otp" | "resetPassword">(
    "provideEmail"
  );
  const router = useRouter();
  const [countDown, setCountDown] = useState(0);
  const { isPending, mutateAsync: reset } = useResendPasswordResetOtp();
  const { isPending: verifying, mutateAsync: verifyToken } =
    useVerifyPasswordToken();
  const { isPending: resetting, mutateAsync: setNewPassword } =
    useResetPassword();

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
    mode: "onChange",
  });

  const handleEmailSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = form.trigger("email");

    if (!isValid) return;

    const email = form.getValues("email");

    await reset(email, {
      onError: (error: any) => {
        popup.error(
          error?.response?.data?.message || error?.message || "An error occured"
        );
      },
      onSuccess: () => {
        popup.success("Password reset OTP has been sent to your email");
        setStep("otp");
        setCountDown(45);
      },
    });
  };

  const handleOTPresend = async () => {
    const email = form.getValues("email");

    if (!email) popup.error("Email is required!");

    await reset(email, {
      onError: (error: any) => {
        popup.error(
          error?.response?.data?.message || error?.message || "An error occured"
        );
      },
      onSuccess: () => {
        popup.success("OTP has been resent to your email");
        setCountDown(45);
      },
    });
  };

  const handleOTPSubmission = async (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = await form.trigger("otp");

    if (!isValid) return;

    const data = form.getValues();

    await verifyToken(
      { email: data.email, token: data.otp! },
      {
        onSuccess: () => {
          popup.success("OTP confirmed");
          setStep("resetPassword");
        },
        onError: (error: any) =>
          popup.error(
            error?.response?.data?.message ||
              error?.message ||
              "Error confirming OTP"
          ),
      }
    );
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = form.trigger(["password", "confirmPassword"]);

    if (!isValid) return;

    const data = form.getValues();

    await setNewPassword(
      {
        email: data.email,
        password: data.password!,
        token: data.otp!,
      },
      {
        onError: (error: any) => {
          popup.error(
            error?.message ||
              error?.response?.data?.message ||
              "Error setting new password"
          );
        },
        onSuccess: () => {
          popup.success("Password reset, proceed to Login", {
            action: {
              label: "Log in",
              onClick: () => router.push("/auth/signin"),
            },
          });
        },
      }
    );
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
                  loading={form.formState.isSubmitting || isPending}
                  loadingText={"Processing..."}
                  text="Next"
                />
              </form>
            </>
          )}
          {step === "otp" && (
            <>
              <p className="text-center text-sm md:text-base text-primary/70  mb-8">
                Enter the OTP send to your email address to verify email (
                {form.getValues("email")})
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
                  loading={form.formState.isSubmitting || verifying}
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
                    onClick={handleOTPresend}
                    disabled={isPending}
                    className="rounded-full h-[50px] w-full bg-faded-yellow cursor-pointer"
                  >
                    {isPending ? "Resending..." : "Resend OTP"}
                  </Button>
                )}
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
                  loading={form.formState.isSubmitting || resetting}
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

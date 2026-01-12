"use client";

import Logo from "@/components/layout/logo";
import { useEffect, useState } from "react";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import TextInput from "@/components/forms/text-input";
import SubmitButton from "@/components/forms/submit-button";
import { useVerifyEmail, useResendEmailOtp } from "@/hooks/api/auth";
import { popup } from "@/hooks/custom-toast";
import { Button } from "@/components/ui/button";
import { formatTime } from "@/lib/utils";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { Form } from "@/components/ui/form";

const verifyEmailSchema = z.object({
  otp: z.string().min(6, "OTP must be 6 digits"),
  email: z.string().email(),
});

export default function VerifyEmailGooglePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";
  
  const { isPending, mutateAsync: verifyEmail } = useVerifyEmail();
  const { mutateAsync: resendOtp, isPending: isResending } = useResendEmailOtp();
  const [countDown, setCountDown] = useState(60);

  const form = useForm<z.infer<typeof verifyEmailSchema>>({
    resolver: zodResolver(verifyEmailSchema),
    defaultValues: {
      email: email,
      otp: "",
    },
  });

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
    await resendOtp(
      { email },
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

  const handleEmailConfirmation = async (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = await form.trigger("otp");
    if (!isValid) return;

    const verificationData = {
      otp: form.getValues("otp"),
      email: form.getValues("email"),
    };

    await verifyEmail(verificationData, {
      onSuccess: (data) => {
        popup.success(data.message || "Email verified successfully");
        // Redirect to phone verification
        router.push("/auth/verify-phone-google");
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
    <div className="flex items-center justify-center flex-1 h-full min-h-screen">
      <div className="w-full max-w-[350px] flex flex-col items-center">
        <Logo />
        <div className="space-y-2 my-6 md:my-10 text-center">
          <h1 className="font-bold text-xl md:text-2xl lg:text-3xl text-primary">
            Verify email address
          </h1>
          <p className="text-content text-sm md:text-base">
            Enter the OTP sent to your email address ({email})
          </p>
        </div>
        <Form {...form}>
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
              text="Verify Email"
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
                className="rounded-full h-[40px] w-full bg-faded-yellow cursor-pointer"
              >
                {isResending ? "Resending..." : "Resend OTP"}
              </Button>
            )}

            <Button
              type="button"
              variant={"ghost"}
              onClick={() => router.push("/auth/signup")}
              className="w-full text-sm text-content dark:text-white/70 hover:text-primary"
            >
              Back to Sign Up
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
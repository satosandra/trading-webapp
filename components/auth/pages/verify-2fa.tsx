"use client";

import { useState, useEffect } from "react";
import Logo from "@/components/layout/logo";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { otpSchema } from "@/schemas/auth";
import { useRouter, useSearchParams } from "next/navigation";
import { useVerify2FA, useResend2FA } from "@/hooks/api/auth";
import { popup } from "@/hooks/custom-toast";
import Cookies from "js-cookie";
import { useAuthStore } from "@/context/auth";
import { useQueryClient } from "@tanstack/react-query";
import VerifyOTPInput from "@/components/forms/verify-otp";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const verify2FASchema = z.object({
  otp: otpSchema,
});

export default function TwoFactorVerifyPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const { setAuthData } = useAuthStore();
  
  const email = searchParams.get("email");
  const [countdown, setCountdown] = useState(0);

  const { mutateAsync: verify2FA, isPending: verifying } = useVerify2FA();
  const { mutateAsync: resend2FA, isPending: resending } = useResend2FA();

  const form = useForm<z.infer<typeof verify2FASchema>>({
    resolver: zodResolver(verify2FASchema),
    defaultValues: {
      otp: "",
    },
    mode: "onChange",
  });

  // Countdown timer for resend button
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  // Redirect if no email
  useEffect(() => {
    if (!email) {
      popup.error("Email is required for 2FA verification");
      router.push("/auth/signin");
    }
  }, [email, router]);

  const handleVerify = async (data: { otp: string }) => {
    if (!email) {
      popup.error("Email is required");
      return;
    }

    try {
      const response = await verify2FA({
        email: email,
        otp: data.otp,
      });

      // Store tokens
      Cookies.set("ksb_access_token", response.data.accessToken, { expires: 1 });
      Cookies.set("refresh_token", response.data.refreshToken, { expires: 7 });

      // Update auth state
      setAuthData(
        response.data.user,
        response.data.accessToken,
        response.data.refreshToken
      );

      popup.success(response.message || "2FA verified successfully");
      queryClient.clear();

      // Redirect to dashboard
      window.location.href = "/dashboard";
    } catch (error: any) {
      popup.error(
        error?.response?.data?.message || 
        "Invalid OTP code. Please try again."
      );
      form.reset({ otp: "" });
    }
  };

  const handleResend = async () => {
    if (!email) return;

    try {
      const response = await resend2FA({ email });
      popup.success(response.message || "OTP code resent successfully");
      setCountdown(60); 
    } catch (error: any) {
      popup.error(
        error?.response?.data?.message || 
        "Error resending OTP code"
      );
    }
  };

  if (!email) {
    return null; 
  }

  return (
    <div className="flex items-center justify-center flex-1 h-full min-h-screen">
      <div className="w-full max-w-[350px] flex flex-col items-center">
        <Logo />
        <div className="spacce-y-2 my-6 md:my-10 text-center">
         <h1 className="font-bold text-xl md:text-2xl lg:text-3xl text-primary">
           Two-Factor Authentication
        </h1>
       <p className="text-content text-sm md:text-base">
         Enter the OTP sent to your email address ({email})
        </p>
        </div>
        <Form {...form}>
          <form 
            onSubmit={form.handleSubmit(handleVerify)} 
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
                    Enter OTP Code
                  </FormLabel>
                  <FormControl>
                    <VerifyOTPInput
                      id="otp" 
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-center" />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              disabled={verifying || !form.formState.isValid}
              className="w-full h-[45px] rounded-full"
            >
              {verifying ? "Verifying..." : "Verify & Login"}
            </Button>

            <div className="flex flex-col items-center gap-3 pt-2 w-full">
              <p className="text-content dark:text-white/70 text-sm text-center">
                Didn't receive the code?
              </p>
              
              <Button
                type="button"
                variant="outline"
                onClick={handleResend}
                disabled={resending || countdown > 0}
                className="w-full h-[45px] rounded-full"
              >
                {resending 
                  ? "Resending..." 
                  : countdown > 0 
                  ? `Resend OTP (${countdown}s)` 
                  : "Resend OTP"
                }
              </Button>
            </div>

            <div className="text-center pt-4 w-full">
              <Link
                href="/auth/signin"
                className="text-sm text-content dark:text-white/70 hover:text-primary dark:hover:text-primary transition-colors"
              >
                ← Back to login
              </Link>
            </div>
          </form>
        </Form>

        <div className="mt-8 p-4 bg-faded-yellow dark:bg-foreground/10 rounded-lg border border-primary/20 w-full">
          <p className="text-xs text-content dark:text-white/70 text-center">
            <span className="font-semibold text-primary">Security Tip:</span> Never share your OTP code with anyone. 
            Our team will never ask for your verification code.
          </p>
        </div>
      </div>
    </div>
  );
}
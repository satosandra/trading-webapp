"use client";

import React, { useState, useEffect  } from "react";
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
import { toggle2FASchema } from "@/schemas/auth";
import OTPInput from "@/components/forms/otp-input";
import { Switch } from "@/components/ui/switch";
import { useToggle2FA, useVerify2FA, useResend2FA } from "@/hooks/api/auth";
import { popup } from "@/hooks/custom-toast";
import { Button } from "@/components/ui/button";
import { Toggle2FARequest } from "@/types/auth";
import { useAuthStore } from "@/context/auth";
import Cookies from "js-cookie";


export default function Page() {
  const { user, setUser } = useAuthStore();
  const [pendingEnable, setPendingEnable] = useState<boolean | null>(null);
  const { isPending: toggling, mutateAsync: toggle2FA } = useToggle2FA();
  const { mutateAsync: verify2FA, isPending: verifying } = useVerify2FA();
  const { mutateAsync: resend2FA, isPending: resending } = useResend2FA();
  const [is2FAEnabled, setIs2FAEnabled] = useState(user?.twoFactorEnabled || false);
  const [showOTPInput, setShowOTPInput] = useState(false);

  useEffect(() => {
  setIs2FAEnabled(user?.twoFactorEnabled || false);
}, [user?.twoFactorEnabled]);

  const form = useForm<z.infer<typeof toggle2FASchema>>({
    resolver: zodResolver(toggle2FASchema),
    defaultValues: {
     enable: user?.twoFactorEnabled  || false,
    },
    mode: "onChange",
  });

 const handleToggleSwitch = async (checked: boolean) => {
   if (checked) {
    // When enabling, call toggle to trigger OTP send 
    setPendingEnable(true);

    try {
     const response = await toggle2FA({ enable: true });
     popup.success(response.message || "OTP sent to your email");
     setShowOTPInput(true);
    } catch (error: any) {
     setIs2FAEnabled(false);
     setPendingEnable(null);
     popup.error(
      error?.response?.data?.message || 
      "Error sending OTP"
     );
    }
   } else {
    // When disabling, directly call toggle 
    try {
     const response = await toggle2FA({ enable: false });
     popup.success(response.message || "2FA disabled successfully");
     setIs2FAEnabled(false);

     if (response.data?.user) {
      setUser(response.data.user);
     }
    } catch (error: any) {
      setIs2FAEnabled(true);
      popup.error(
        error?.response?.data?.message || 
        "Error disabling 2FA"
      );
    }
   }
 };

 const handleVerifyOTP = async (data: { otp?: string }) => {
   if (!data.otp || !user?.email) {
    popup.error("OTP is required");
    return;
   }

   try {
    const response = await verify2FA({
      email: user.email,
      otp: data.otp,
    });

    popup.success(response.message || "2FA enabled successfully");

    // Update tokens and user 
    Cookies.set("ksb_access_token", response.data.accessToken, { expires: 1 });
    Cookies.set("refresh_token", response.data.refreshToken, { expires: 7 });

    setUser(response.data.user);
    setIs2FAEnabled(true);
    setShowOTPInput(false);
    form.reset({ enable: true });


   } catch (error: any) {
    popup.error(
      error?.response?.data?.message || 
      "Invalid OTP"
    );
   }
 };

 const handleResendOTP = async () => {
  if (!user?.email) return;

  try {
   const response = await resend2FA({ email: user.email });
   popup.success(response.message || "OTP resent successfully");
  } catch (error: any) {
    popup.error(
      error?.response?.data?.message || 
      "Error resending OTP"
    );
  }
 };

  return (
    <div className="space-y-4 md:space-y-6 lg:space-y-8 w-full h-full">
      <h2 className="text-lg md:text-xl font-medium text-primary tracking-tight">
        2FA
      </h2>
      <Form {...form}>
        <div className="flex items-center justify-between space-x-2 min-h-[100px] w-full bg-form-input rounded dark:bg-foreground/10 p-4">
          <div>
            <h2 className="text-base md:text-lg font-medium">
              {is2FAEnabled ? "Deactivate" : "Activate"} 2FA
            </h2>
            <p className="text-sm">
              2FA is currently {is2FAEnabled ? "enabled" : "disabled"}
            </p>
          </div>
          <Switch 
            id="toggle-2fa"
            checked={is2FAEnabled}
            onCheckedChange={handleToggleSwitch}
          />
        </div>

        {showOTPInput && (
          <form 
            className="space-y-3 md:space-y-6 w-full"
            onSubmit={form.handleSubmit(handleVerifyOTP)}
            >
            <FormField
               control={form.control}
               name="otp"
               render={({ field }) => (
                 <FormItem className="-space-y-1 w-full">
                    <FormLabel
                     className="text-content dark:text-white/80 text-sm justify-center"
                     htmlFor="otp"
                    >
                     Enter OTP sent to your email
                    </FormLabel>
                    <FormControl>
                      <OTPInput id="otp" {...field} />
                    </FormControl>
                    <FormMessage />
                 </FormItem>
               )}
            />

            <div className="flex gap-3">
             <Button
               type="submit"
               disabled={verifying}
               className="flex-1"
             >
              {verifying ? "Verifying..." : "Verify & Enable 2FA"}
             </Button>

             <Button
               type="button"
               variant="outline"
               onClick={handleResendOTP}
               disabled={resending}
              >
              {resending ? "Resending..." : "Resent OTP"}
             </Button>
            </div>
          </form>
        )}
      </Form>
    </div>
  );
}

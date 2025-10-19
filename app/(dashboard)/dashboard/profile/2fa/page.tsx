"use client";

import React, { useState } from "react";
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
import SubmitButton from "@/components/forms/submit-button";
import OTPInput from "@/components/forms/otp-input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function Page() {
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);
  const [showOTPInput, setShowOTPInput] = useState(false);

  const form = useForm<z.infer<typeof toggle2FASchema>>({
    resolver: zodResolver(toggle2FASchema),
    defaultValues: {
      is2FAEnabled: false,
      otp: "",
    },
    mode: "onChange",
  });

  const handleToggleSwitch = (checked: boolean) => {
    if (checked) {
      setIs2FAEnabled(checked);
      setShowOTPInput(checked);
      return;
    }
    setIs2FAEnabled(checked);
    // setShowOTPInput(false);
  };

  return (
    <div className="space-y-4 md:space-y-6 lg:space-y-8 w-full h-full">
      <h2 className="text-lg md:text-xl font-medium text-primary md:text-center tracking-tight">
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
          <Switch id="toggle-2fa" onCheckedChange={handleToggleSwitch} />
        </div>

        {showOTPInput && (
          <form className="space-y-3 md:space-y-6 w-full">
            <FormField
              control={form.control}
              name="otp"
              render={({ field }) => (
                <FormItem className="-space-y-1 w-full">
                  <FormLabel
                    className="text-content dark:text-white/80 text-sm justify-center"
                    htmlFor="otp"
                  >
                    OTP
                  </FormLabel>
                  <FormControl>
                    <OTPInput id="otp" {...field} />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <SubmitButton
              loading={false || form.formState.isSubmitting}
              loadingText={"Updating..."}
              text="Save"
            />
          </form>
        )}
      </Form>
    </div>
  );
}

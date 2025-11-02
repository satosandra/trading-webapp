"use client";

import Logo from "@/components/layout/logo";
import { signUpSchema } from "@/schemas/auth";
import React from "react";
import { UseFormReturn } from "react-hook-form";
import z from "zod";
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import SubmitButton from "@/components/forms/submit-button";
import OTPInput from "@/components/forms/otp-input";
import { useSetPin } from "@/hooks/api/auth";
import { popup } from "@/hooks/custom-toast";
import { useRouter } from "next/navigation";

export default function SetPIN({
  form,
}: {
  form: UseFormReturn<z.infer<typeof signUpSchema>>;
}) {
  const { isPending, mutateAsync: setPIN } = useSetPin();
  const router = useRouter();

  const handleSetPIN = async (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = await form.trigger("pin");

    if (!isValid) return;

    const pin = form.getValues("pin");

    await setPIN(
      { pin: pin! },
      {
        onSuccess: () => {
          popup.success("Your PIN has been set successfully");
          window.location.href = "/dashboard";
          // router.push("/dashboard");
        },
        onError: (error: any) => {
          popup.error(
            error?.response?.data?.messgae ||
              error?.message ||
              "Error setting pin"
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
          Set Pin
        </h1>
        <p className="text-content text-sm md:text-base max-w-[300px]">
          Enter 4 digit pin to authorize transactions
        </p>
      </div>
      <form onSubmit={handleSetPIN} className="space-y-3 md:space-y-6 w-full">
        <FormField
          control={form.control}
          name="pin"
          render={({ field }) => (
            <FormItem className="-space-y-1 mx-auto w-3/4 md:w-full">
              <FormControl>
                <OTPInput id="pin" {...field} />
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
      </form>
    </div>
  );
}

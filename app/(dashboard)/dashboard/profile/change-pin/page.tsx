"use client";

import React from "react";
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
import { changePINSchema } from "@/schemas/auth";
import SubmitButton from "@/components/forms/submit-button";
import OTPInput from "@/components/forms/otp-input";
import { useChangePin } from "@/hooks/api/auth";
import { useAuthStore } from "@/context/auth";
import { popup } from "@/hooks/custom-toast";
import Link from "next/link";

export default function Page() {
  const { isPending: changing, mutateAsync: changePIN } = useChangePin();

  const { user } = useAuthStore();

  const form = useForm<z.infer<typeof changePINSchema>>({
    resolver: zodResolver(changePINSchema),
    defaultValues: {
      newPIN: "",
      oldPIN: "",
    },
    mode: "onChange",
  });

  const handleChangePIN = async (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = await form.trigger(["newPIN", "oldPIN"]);

    if (!isValid) return;

    const data = form.getValues();

    await changePIN(
      {
       oldPin: data.oldPIN,
       newPin: data.newPIN,
      },
      {
        onSuccess: () => {
         popup.success("PIN updated successfully");
         form.reset();
        },
        onError: (error: any) =>
          popup.error(
            error?.response?.data?.message ||
              error?.message ||
              "Error changing PIN"
          ),
      }
    );
  };

  return (
    <div className="space-y-4 md:space-y-6 lg:space-y-8 w-full h-full">
      <h2 className="text-lg md:text-xl font-medium text-primary tracking-tight">
        Change pin
      </h2>
      <Form {...form}>
        <form
          onSubmit={handleChangePIN}
          className="space-y-3 md:space-y-6 w-full"
        >
          <FormField
            control={form.control}
            name="oldPIN"
            render={({ field }) => (
              <FormItem className="-space-y-1 w-full">
                <FormLabel
                  className="text-content dark:text-white/80 text-sm justify-center"
                  htmlFor="oldPIN"
                >
                  Old pin
                </FormLabel>
                <FormControl>
                  <OTPInput id="oldPIN" {...field} />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="newPIN"
            render={({ field }) => (
              <FormItem className="-space-y-1 w-full">
                <FormLabel
                  className="text-content dark:text-white/80 text-sm justify-center"
                  htmlFor="newPIN"
                >
                  New pin
                </FormLabel>
                <FormControl>
                  <OTPInput id="newPIN" {...field} />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <SubmitButton
            loading={changing || form.formState.isSubmitting}
            loadingText={"Updating..."}
            text="Change"
          />
        </form>
      </Form>

      <div className="text-content dark:text-foreground/70 space-y-2">
        {!user?.hasPin && (
          <p>
          Don't have a PIN yet?{" "}
          <Link
            href="/dashboard/profile/set-pin"
            className="font-medium text-foreground underline"
          >
            Set PIN
          </Link>
        </p>
        )}
        <p>
          Forgot PIN?{" "}
          <Link
            href="/dashboard/profile/reset-pin"
            className="font-medium text-foreground underline"
          >
            Reset PIN
          </Link>
        </p>
      </div>
    </div>
  );
}

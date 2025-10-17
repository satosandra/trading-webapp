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

export default function Page() {
  const form = useForm<z.infer<typeof changePINSchema>>({
    resolver: zodResolver(changePINSchema),
    defaultValues: {
      newPIN: "",
      oldPIN: "",
    },
    mode: "onChange",
  });

  return (
    <div className="space-y-4 md:space-y-6 lg:space-y-8 w-full h-full">
      <h2 className="text-lg md:text-xl font-medium text-primary md:text-center tracking-tight">
        Change pin
      </h2>
      <Form {...form}>
        <form className="space-y-3 md:space-y-6 w-full">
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
                  <OTPInput id="oldPIN" {...field} />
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
      </Form>
    </div>
  );
}

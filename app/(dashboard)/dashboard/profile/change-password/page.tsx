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
import TextInput from "@/components/forms/text-input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { changePasswordSchema } from "@/schemas/auth";
import SubmitButton from "@/components/forms/submit-button";
import PasswordInput from "@/components/forms/password-input";

export default function Page() {
  const form = useForm<z.infer<typeof changePasswordSchema>>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
    mode: "onChange",
  });

  return (
    <div className="space-y-4 md:space-y-6 lg:space-y-8 w-full h-full">
      <h2 className="text-lg md:text-xl font-medium text-primary tracking-tight">
        Change password
      </h2>
      <Form {...form}>
        <form className="space-y-3 md:space-y-6 w-full">
          <FormField
            control={form.control}
            name="oldPassword"
            render={({ field }) => (
              <FormItem className="-space-y-1 w-full">
                <FormLabel
                  className="text-content dark:text-foreground/70 text-sm"
                  htmlFor="oldPassword"
                >
                  Old password
                </FormLabel>
                <FormControl>
                  <PasswordInput id="oldPassword" placeholder="" {...field} />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="newPassword"
            render={({ field }) => (
              <FormItem className="-space-y-1 w-full">
                <FormLabel
                  className="text-content dark:text-foreground/70 text-sm"
                  htmlFor="newPassword"
                >
                  New password
                </FormLabel>
                <FormControl>
                  <PasswordInput id="newPassword" placeholder="" {...field} />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="confirmNewPassword"
            render={({ field }) => (
              <FormItem className="-space-y-1 w-full">
                <FormLabel
                  className="text-content dark:text-foreground/70 text-sm"
                  htmlFor="confirmNewPassword"
                >
                  Confirm new password
                </FormLabel>
                <FormControl>
                  <TextInput
                    type="text"
                    id="confirmNewPassword"
                    placeholder=""
                    {...field}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <SubmitButton
            loading={false || form.formState.isSubmitting}
            loadingText={"Updating..."}
            text="Save changes"
          />
        </form>
      </Form>
    </div>
  );
}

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
import Cookies from "js-cookie";
import { useAuthStore } from "@/context/auth";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { changePasswordSchema } from "@/schemas/auth";
import SubmitButton from "@/components/forms/submit-button";
import PasswordInput from "@/components/forms/password-input";
import { useChangePassword } from "@/hooks/api/auth";
import { popup } from "@/hooks/custom-toast";

export default function Page() {
  const { logout } = useAuthStore(); 
  const router = useRouter();
  const { isPending: changing, mutateAsync: changePassword } =
    useChangePassword();

  const form = useForm<z.infer<typeof changePasswordSchema>>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
    mode: "onChange",
  });

 const handleChangePassword = async (e: React.FormEvent) => {
   e.preventDefault();

   // Validate all fields including confirmNewPassword 
   const isValid = await form.trigger(["oldPassword", "newPassword", "confirmNewPassword"]);
   if (!isValid) return;

   const data = form.getValues();

   await changePassword(
    { oldPassword: data.oldPassword, newPassword: data.newPassword },
    {
     onSuccess: () => {
      popup.success("Password updated successfully");
      form.reset(); // Reset form after sucessful password change 

      // Logout user 
      Cookies.remove("ksb_access_token");
      Cookies.remove("refresh_token");
      logout();

      // Redirect to login page 
      setTimeout(() => {
        router.push("/auth/signin");
      }, 1500);
     },
     onError: (error: any) => 
      popup.error(
        error?.response?.data?.message || 
         error?.message || 
         "Error changing password"
      ),
    }
   );
 };

  return (
    <div className="space-y-4 md:space-y-6 lg:space-y-8 w-full h-full">
      <h2 className="text-lg md:text-xl font-medium text-primary tracking-tight">
        Change password
      </h2>
      <Form {...form}>
        <form
          onSubmit={handleChangePassword}
          className="space-y-3 md:space-y-6 w-full"
        >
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
                  <PasswordInput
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
            loading={changing || form.formState.isSubmitting}
            loadingText={"Updating..."}
            text="Save changes"
          />
        </form>
      </Form>
    </div>
  );
}

"use client";

import Logo from "@/components/layout/logo";
import React, { useState } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { UseFormReturn } from "react-hook-form";
import z from "zod";
import { signUpSchema } from "@/schemas/auth";
import TextInput from "@/components/forms/text-input";
import GoogleSignInButton from "./google-signin-button";
import PasswordInput from "@/components/forms/password-input";
import SubmitButton from "@/components/forms/submit-button";
import Link from "next/link";
import { popup } from "@/hooks/custom-toast";
import { RegisterRequest } from "@/types/auth";
import { useRegister } from "@/hooks/api/auth";

// export interface RegisterStepsProp {
//   form: UseFormReturn<z.infer<typeof signUpSchema>>;
//   step: "register" | "verifyEmail" | "inputPhone" | "verifyPhone" | "setPIN";
//   setStep: React.Dispatch<
//     React.SetStateAction<
//       "register" | "verifyEmail" | "inputPhone" | "verifyPhone" | "setPIN"
//     >
//   >;
// }

export interface RegisterStepsProp {
  form: UseFormReturn<z.infer<typeof signUpSchema>>;
  step: "register" | "verifyEmail" | "inputPhone" | "verifyPhone" | "setPIN";
  setStepAction: React.Dispatch<
    React.SetStateAction<
      "register" | "verifyEmail"  | "inputPhone" | "verifyPhone" | "setPIN"
    >
  >;
}

export default function SignUp({ step, setStepAction, form }: RegisterStepsProp) {
  const { isPending, mutateAsync: register } = useRegister();

  
  const handleDataSubmission = async (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = await form.trigger([
      "firstName",
      "lastName",
      "email",
      "password",
      "confirmPassword",
    ]);
    if (!isValid) return;

    const formValues = form.getValues();

    const registrationData: RegisterRequest = {
       firstname: formValues.firstName,
       lastname: formValues.lastName,
       email: formValues.email,
       password: formValues.password,
       referralCode: formValues.referralCode || undefined, // Optional 
    }

    await register(registrationData, {
      onSuccess: (data) => {
        popup.success(data.message || "Account created successfully! A Verification code has been sent to your email");
       form.setValue("email", formValues.email);
       setStepAction("verifyEmail");
      },
      onError: (error: any) => {
        popup.error(
          error?.response?.data?.message ||
            error?.message ||
            "Registration failed"
        );
      },
    });
  };

  return (
    <div className="w-full max-w-[350px] flex flex-col items-center">
      <Logo />
      <h1 className="font-bold text-xl md:text-2xl lg:text-3xl text-primary my-6 md:my-10">
        Create account
      </h1>

      <form
        onSubmit={handleDataSubmission}
        className="space-y-3 md:space-y-6 w-full"
      >
        <FormField
          control={form.control}
          name="firstName"
          render={({ field }) => (
            <FormItem className="-space-y-1 w-full">
              <FormLabel
                className="text-content dark:text-white/80 text-sm"
                htmlFor="firstName"
              >
                First Name
              </FormLabel>
              <FormControl>
                <TextInput
                  type="text"
                  id="firstName"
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
          name="lastName"
          render={({ field }) => (
            <FormItem className="-space-y-1 w-full">
              <FormLabel
                className="text-content dark:text-white/80 text-sm"
                htmlFor="lastName"
              >
                Last Name
              </FormLabel>
              <FormControl>
                <TextInput
                  type="text"
                  id="lastName"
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
                <TextInput type="email" id="email" placeholder="" {...field} />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />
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
                <PasswordInput id="password" placeholder="" {...field} />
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
                <PasswordInput id="confirmPassword" placeholder="" {...field} />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="referralCode"
          render={({ field }) => (
            <FormItem className="-space-y-1 w-full">
              <FormLabel
                className="text-content dark:text-white/80 text-sm"
                htmlFor="referralCode"
              >
                Referral code (optional)
              </FormLabel>
              <FormControl>
                <TextInput
                  type="text"
                  id="referralCode"
                  placeholder=""
                  {...field}
                />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        {/* As Terms & Conditions here */}
        <FormField
           control={form.control}
           name="acceptTerms"
           render={({ field }) => (
            <FormItem className="flex items-start space-x-2 space-y-0">
              <FormControl>
                <input 
                  type="checkbox"
                  id="acceptTerms"
                  checked={field.value}
                  onChange={field.onChange}
                  className="mt-1 h-4 w-4 rounded border-gray-300"
                />
              </FormControl>
              <div className="leading-none">
                <FormLabel
                 htmlFor="acceptTerms"
                 className="text-xs text-content dark:text-white/70 font-normal cursor-pointer"
                >
                I agree to the {" "}
                <Link
                  href="/terms"
                  target="_blank"
                  className="text-primary underline"
                >
                 Terms & Conditions 
                </Link> 
                </FormLabel>
              </div>
            </FormItem>
           )}
        />
        <SubmitButton
          loading={isPending || form.formState.isSubmitting}
          loadingText={isPending ? "Please wait..." : "Signing in..."}
          text="Create account"
        />
        <div className="flex gap-2 items-center">
          <hr className="border flex-1" />
          Or
          <hr className="border flex-1" />
        </div>

        <GoogleSignInButton />
        <Link
          href="/auth/signin"
          className="bg-[#FFFBED] dark:bg-white/10 border w-full flex justify-center items-center text-sm rounded-full text-center h-[45px] py-3 text-primary border-[#D0D5DD] dark:border-white/5"
        >
          Sign in
        </Link>{" "}
      </form>
    </div>
  );
}

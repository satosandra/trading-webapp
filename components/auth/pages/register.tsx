"use client";

import Logo from "@/components/layout/logo";
import React, { useState, useEffect, useCallback } from "react";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { UseFormReturn } from "react-hook-form";
import z from "zod";
import { signUpSchema } from "@/schemas/auth";
import TextInput from "@/components/forms/text-input";
import PasswordInput from "@/components/forms/password-input";
import SubmitButton from "@/components/forms/submit-button";
import Link from "next/link";
import UsernameInput from "@/components/forms/username-input";
import { popup } from "@/hooks/custom-toast";
import { RegisterRequest } from "@/types/auth";
import { useRegister } from "@/hooks/api/auth";
import { useCheckUsernameAvailability } from "@/hooks/api/general";

export interface RegisterStepsProp {
  form: UseFormReturn<z.infer<typeof signUpSchema>>;
  step: "register" | "verifyEmail" | "inputPhone" | "verifyPhone" | "setPIN";
  setStep: React.Dispatch<
    React.SetStateAction<
      "register" | "verifyEmail" | "inputPhone" | "verifyPhone" | "setPIN"
    >
  >;
}

export default function SignUp({ step, setStep, form }: RegisterStepsProp) {
  const { isPending, mutateAsync: register } = useRegister();
  const { mutateAsync: checkUsername } = useCheckUsernameAvailability();
  const [isUsernameValid, setIsUsernameValid] = useState(false);
  const [usernameValidationState, setUsernameValidationState] = useState<
    "idle" | "checking" | "valid" | "invalid"
  >("idle");

  const checkUsernameAvailability = useCallback(
    async (username: string) => {
      const isValid = await form.trigger("username");

      if (!isValid) {
        setUsernameValidationState("invalid");
        setIsUsernameValid(false);
        return;
      }

      setUsernameValidationState("checking");

      await checkUsername(username, {
        onSuccess: (data) => {
          setUsernameValidationState("valid");
          setIsUsernameValid(true);
        },
        onError: (error: any) => {
          console.log(error);
          setUsernameValidationState("invalid");
          setIsUsernameValid(false);
          form.setError("username", {
            type: "manual",
            message:
              error?.response?.data?.message ||
              error?.message ||
              "Username is not available",
          });
        },
      });
    },
    [form, checkUsername]
  );

  const usernameValue = form.watch("username");

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (usernameValue) {
        checkUsernameAvailability(usernameValue);
      } else {
        setUsernameValidationState("idle");
        setIsUsernameValid(false);
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [usernameValue, checkUsernameAvailability]);

  const handleDataSubmission = async (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = await form.trigger([
      "firstName",
      "lastName",
      "email",
      "username",
      "password",
      "confirmPassword",
    ]);
    if (!isValid) return;

    if (!isUsernameValid) {
      popup.error("Please choose a valid username");
      return;
    }

    const formValues = form.getValues();

    const registrationData: RegisterRequest = {
      email: formValues.email,
      firstname: formValues.firstName,
      lastname: formValues.lastName,
      password: formValues.password,
      username: formValues.username,
      ref_code: formValues.referralCode!,
      phone: "",
      phone_code: "",
    };

    await register(registrationData, {
      onSuccess: (data) => {
        popup.success(data.message || "Account created successfully");
        setStep("verifyEmail");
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
          name="username"
          render={({ field }) => (
            <FormItem className="-space-y-1 w-full">
              <FormLabel
                className="text-content dark:text-white/80 text-sm"
                htmlFor="username"
              >
                Username
              </FormLabel>
              <FormControl>
                <UsernameInput
                  type="text"
                  id="username"
                  placeholder=""
                  validationState={usernameValidationState}
                  {...field}
                />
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

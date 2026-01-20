"use client";

import Logo from "@/components/layout/logo";
import React, { useEffect } from "react";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { loginSchema } from "@/schemas/auth";
import Link from "next/link";
import TextInput from "@/components/forms/text-input";
import GoogleSignInButton from "./google-signin-button";
import PasswordInput from "@/components/forms/password-input";
import SubmitButton from "@/components/forms/submit-button";
import { useRouter } from "next/navigation";
import { useLogin } from "@/hooks/api/auth";

export default function LoginComponent() {
  const router = useRouter();
  const { isPending, mutateAsync: signIn } = useLogin();
  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
      otp: "",
    },
    mode: "onSubmit",
  });

  useEffect(() => {
    const rememberedEmail = localStorage.getItem("remembered_email");
    if (rememberedEmail) {
      form.setValue("email", rememberedEmail);
      form.setValue("rememberMe", true);
    }
  }, [form]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = await form.trigger(["email", "password"]);

    if (!isValid) return;

    const formValue = form.getValues();

    const credentials = {
      email: formValue.email,
      password: formValue.password,
      rememberMe: formValue.rememberMe,
    };

    await signIn(credentials);
  };

  return (
    <div className="w-full max-w-[350px] flex flex-col items-center">
      <Logo />
      <h1 className="font-bold text-xl md:text-2xl lg:text-3xl text-primary my-6 md:my-10">
        Login
      </h1>
      <Form {...form}>
        <form onSubmit={handleLogin} className="space-y-3 md:space-y-6 w-full">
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
                  <TextInput
                    type="email"
                    id="email"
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
            name="rememberMe"
            render={({ field }) => (
              <FormItem className="flex items-center space-x-2">
                <FormControl>
                  <input 
                    type="checkbox"
                    checked={field.value}
                    onChange={field.onChange}
                    className="h-4 w-4"
                  />
                </FormControl>
                <FormLabel htmlFor="remeberMe" className="text-sm cursor-pointer">
                  Remember me
                </FormLabel>
              </FormItem>
            )}
          >

          </FormField>
          <p className="text-right">
            <Link
              href="/auth/reset-password"
              className="text-sm md:text-base text-primary text-right"
            >
              Forgot Password?
            </Link>
          </p>
          <SubmitButton
            loading={isPending || form.formState.isSubmitting}
            loadingText={isPending ? "Please wait..." : "Signing in..."}
            text="Sign in"
          />
          <div className="flex gap-2 items-center">
            <hr className="border flex-1" />
            Or
            <hr className="border flex-1" />
          </div>

          <GoogleSignInButton />
          
          <Link
            href="/auth/signup"
            className="bg-[#FFFBED] dark:bg-white/10 border w-full flex justify-center items-center text-sm rounded-full text-center h-[45px] py-3 text-primary border-[#D0D5DD] dark:border-white/5"
          >
            Create account
          </Link>{" "}
        </form>
      </Form>
    </div>
  );
}

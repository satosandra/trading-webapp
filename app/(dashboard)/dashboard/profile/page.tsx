"use client";

import React, { useEffect, useState, useCallback } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import TextInput from "@/components/forms/text-input";
import UsernameInput from "@/components/forms/username-input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { editProfileSchema } from "@/schemas/auth";
import SubmitButton from "@/components/forms/submit-button";
import { useGetUserProfile, useUpdateProfile } from "@/hooks/api/user";
import { useCheckUsernameAvailability } from "@/hooks/api/general";
import LoadingComponent from "@/components/loader";
import { PhoneInput } from "@/components/forms/phone-input";
import { popup } from "@/hooks/custom-toast";

export default function Page() {
  const { isLoading, data: userdata } = useGetUserProfile();
  const { mutateAsync: checkUsername } = useCheckUsernameAvailability();
  const { isPending: updating, mutateAsync: update } = useUpdateProfile();

  const [isUsernameValid, setIsUsernameValid] = useState(true);
  const [usernameValidationState, setUsernameValidationState] = useState<
    "idle" | "checking" | "valid" | "invalid"
  >("idle");

  const form = useForm<z.infer<typeof editProfileSchema>>({
    resolver: zodResolver(editProfileSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      username: "",
      phoneCode: "+234",
      phoneNumber: "",
    },
    mode: "onChange",
  });

  useEffect(() => {
    if (userdata) {
      form.reset({
        email: userdata?.data?.email || "",
        firstName: userdata?.data?.firstname || "",
        lastName: userdata?.data?.lastname || "",
        username: userdata?.data?.username || "",
        phoneCode: userdata?.data?.phone_code || "",
        phoneNumber: userdata?.data?.phone || "",
      });
    }
  }, [userdata, form]);

  const checkUsernameAvailability = useCallback(
    async (username: string) => {
      // Don't check if username hasn't changed
      if (username === userdata?.data?.username) {
        setUsernameValidationState("valid");
        setIsUsernameValid(true);
        return;
      }

      if (!username || username.trim().length === 0) {
        setUsernameValidationState("idle");
        setIsUsernameValid(false);
        return;
      }

      // Validate against form schema first
      const isValid = await form.trigger("username");
      if (!isValid) {
        setUsernameValidationState("invalid");
        setIsUsernameValid(false);
        return;
      }

      setUsernameValidationState("checking");

      await checkUsername(username, {
        onSuccess: (data) => {
          console.log(data);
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
    [form, checkUsername, userdata?.data?.username]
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

  const habdleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = form.trigger(["firstName", "lastName", "username"]);

    if (!isValid) return;

    const data = form.getValues();

    if (!isUsernameValid && data.username !== userdata?.data?.username) {
      return;
    }

    console.log({
      firstname: data.firstName,
      lastname: data.lastName,
      phone_code: data.phoneCode,
      phone: data.phoneNumber,
      username: data.username,
    });

    await update(
      {
        firstname: data.firstName,
        lastname: data.lastName,
        phone_code: data.phoneCode,
        phone: data.phoneNumber,
        username: data.username,
      },
      {
        onSuccess: () => popup.success("Account details updated"),
        onError: (error: any) =>
          popup.error(
            error?.response?.data?.message ||
              error?.message ||
              "Error updating profile"
          ),
      }
    );
  };

  if (isLoading) {
    return <LoadingComponent />;
  }

  return (
    <div className="space-y-4 md:space-y-6 lg:space-y-8 w-full h-full">
      <h2 className="text-lg md:text-xl font-medium text-primary tracking-tight">
        Edit profile
      </h2>
      <Form {...form}>
        <form
          onSubmit={habdleProfileUpdate}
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
                  htmlFor="firstName"
                >
                  Last Name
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
                    disabled
                    {...field}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex gap-2">
            <FormField
              control={form.control}
              name="phoneCode"
              render={({ field }) => (
                <FormItem className="hidden">
                  <FormControl>
                    <input {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phoneNumber"
              render={({ field: phoneNumberField }) => (
                <FormItem className="-space-y-1 w-full">
                  <FormLabel
                    className="text-content dark:text-white/80 text-sm"
                    htmlFor="phone"
                  >
                    Enter phone number
                  </FormLabel>
                  <FormControl>
                    <PhoneInput
                      phoneCode={form.watch("phoneCode")}
                      phoneNumber={phoneNumberField.value}
                      onPhoneCodeChange={(value) =>
                        form.setValue("phoneCode", value)
                      }
                      onPhoneNumberChange={phoneNumberField.onChange}
                      placeholder=""
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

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

          <SubmitButton
            disabled={
              usernameValidationState === "checking" ||
              usernameValidationState === "invalid"
            }
            loading={updating || form.formState.isSubmitting}
            loadingText={"Updating..."}
            text="Save changes"
          />
        </form>
      </Form>
    </div>
  );
}

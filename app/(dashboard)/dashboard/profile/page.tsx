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
import { BiLoader } from "react-icons/bi";
import { MdEdit } from "react-icons/md";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { editProfileSchema } from "@/schemas/auth";
import SubmitButton from "@/components/forms/submit-button";
import { useGetUserProfile, useUpdateProfile, useUpdateAvatar } from "@/hooks/api/user";
import { useCheckUsernameAvailability } from "@/hooks/api/general";
import { useUploadToImageKit } from "@/hooks/api/general";
import LoadingComponent from "@/components/loader";
import { PhoneInput } from "@/components/forms/phone-input";
import { popup } from "@/hooks/custom-toast";

export default function Page() {
  const [avatarUrl, setAvatarUrl] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);
  const [currentFileName, setCurrentFileName]= useState<string | null>(null);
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
      phoneCode: "+234",
      phoneNumber: "",
      username: "",
      avatar: "",
    },
    mode: "onChange",
  });

  useEffect(() => {
    if (userdata) {
      form.reset({
        email: userdata?.data?.email || "",
        firstName: userdata?.data?.firstname || "",
        lastName: userdata?.data?.lastname || "",
        phoneCode: userdata?.data?.phoneCode || "",
        phoneNumber: userdata?.data?.phone || "",
        username: userdata?.data?.username || "",
        avatar: userdata?.data?.avatar || "",
      });
    }
  }, [userdata, form]);

 const { mutateAsync: uploadToImageKit } = useUploadToImageKit();
 const { mutateAsync: updateAvatar } = useUpdateAvatar();


 const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  setIsUploading(true);
  try {
    const urls = await uploadToImageKit([file]);
    const imageUrl = urls[0];

    // Update avatar via dedicated endpoint 
    await updateAvatar({ avatar: imageUrl });

    setAvatarUrl(imageUrl);
    form.setValue("avatar", imageUrl);
  } catch (error) {
     popup.error("Failed to upload avatar");
  } finally {
    setIsUploading(false);
  }
 };

  
  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = form.trigger(["firstName", "lastName"]);

    if (!isValid) return;

    const data = form.getValues();

    console.log({
      firstname: data.firstName,
      lastname: data.lastName,
      phone_code: data.phoneCode,
      phone: data.phoneNumber,
      username: data.username,
      avatar: data.avatar,
    });

    await update(
      {
       firstname: data.firstName,
       lastname: data.lastName,
       phoneCode: data.phoneCode,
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
          onSubmit={handleProfileUpdate}
          className="space-y-3 md:space-y-6 w-full"
        >
        {/* Avatar Upload */}
        <div className="flex justify-center">
           <div className="relative">
             <div className="h-24 w-24 rounded-full overflow-hidden bg-muted border-2 border-border">
               {(avatarUrl || form.watch("avatar")) ? (
                <img 
                  src={avatarUrl || form.watch("avatar")}
                  alt="Avatar"
                  className="h-full w-full object-cover"
                />
               ): (
                <div className="h-full w-full flex items-center justify-center text-2xl font-bold text-muted-foreground">
                  {userdata?.data?.firstname?.[0]?.toUpperCase()}
                  {userdata?.data?.lastname?.[0]?.toUpperCase()}
                </div>
               )}
             </div>
             <label
               htmlFor="avatar-upload"
               className="absolute bottom-0 right-0 bg-primary text-white rounded-full p-1.5 cursor-pointer hover:bg-primary/80"
             >
              {isUploading ? (
                <BiLoader className="text-sm animate-spin" />
              ) : (
                <MdEdit className="text-sm" />
              )}
             </label>
             <input 
              id="avatar-upload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarChange}
              disabled={isUploading}
             />
           </div>
        </div>

        {/* Username */}
        <FormField 
           control={form.control}
           name="username"
           render={({ field }) => (
            <FormItem className="-space-y-1 w-full">
             <FormLabel className="text-content dark:text-white/80 text-sm">
               Username 
             </FormLabel>
             <FormControl>
               <TextInput type="text" id="username" placeholder="" {...field} />
             </FormControl>
             <FormMessage />
            </FormItem>
           )}
        />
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

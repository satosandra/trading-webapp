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
import { contactSupportSchema } from "@/schemas/auth";
import SubmitButton from "@/components/forms/submit-button";
import TextAreaInput from "@/components/forms/textarea-input";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GoArrowRight } from "react-icons/go";

export default function Page() {
  const form = useForm<z.infer<typeof contactSupportSchema>>({
    resolver: zodResolver(contactSupportSchema),
    defaultValues: {
      email: "",
      message: "",
      name: "",
    },
    mode: "onChange",
  });

  return (
    <div className="space-y-4 md:space-y-6 lg:space-y-8 w-full h-full">
      <h2 className="text-lg md:text-xl font-medium text-primary md:text-center tracking-tight">
        Support
      </h2>
      <Form {...form}>
        <form className="space-y-3 md:space-y-6 w-full">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="-space-y-1 w-full">
                <FormLabel
                  className="text-content dark:text-white/80 text-sm"
                  htmlFor="name"
                >
                  Name
                </FormLabel>
                <FormControl>
                  <TextInput type="text" id="name" placeholder="" {...field} />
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
                    {...field}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem className="-space-y-1 w-full">
                <FormLabel
                  className="text-content dark:text-white/80 text-sm"
                  htmlFor="message"
                >
                  Message
                </FormLabel>
                <FormControl>
                  <TextAreaInput
                    type="text"
                    id="message"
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
            loadingText={"Sending..."}
            text="Send message"
          />
        </form>
      </Form>

      <Button
        variant={"outline"}
        className="rounded-full h-[40px] w-full bg-faded-yellow"
      >
        Go to Whatsapp <GoArrowRight />
      </Button>
    </div>
  );
}

"use client";

import InputPhone from "@/components/auth/pages/input-phone";
import VerifyPhone from "@/components/auth/pages/verify-phone";
import SetPIN from "@/components/auth/pages/set-pin";
import { Form } from "@/components/ui/form";
import { signUpSchema } from "@/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";

export default function GoogleVerificationPage() {
  const [step, setStep] = useState<"inputPhone" | "verifyPhone" | "setPIN">("inputPhone");

  const form = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      phoneCode: "+234",
      phoneNumber: "",
      phoneOTP: "",
      pin: "",
      email: "",
      firstName: "",
      lastName: "",
      password: "",
      confirmPassword: "",
      referralCode: "",
      otp: "",
      acceptTerms: false,
    },
    mode: "onSubmit",
  });

  return (
    <div className="flex items-center justify-center flex-1 h-full min-h-screen">
      <Form {...form}>
        {step === "inputPhone" && (
          <InputPhone 
            form={form} 
            setStepAction={setStep as any} 
            step={step as any} 
          />
        )}
        {step === "verifyPhone" && (
          <VerifyPhone 
            form={form} 
            setStepAction={setStep as any} 
            step={step as any} 
          />
        )}
        {step === "setPIN" && <SetPIN form={form} />}
      </Form>
    </div>
  );
}
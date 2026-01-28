"use client";
import SignUp from "@/components/auth/pages/register";
import VerifyEmail from "@/components/auth/pages/verify-email";
import { Form } from "@/components/ui/form";
import { signUpSchema } from "@/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import InputPhone from "@/components/auth/pages/input-phone";
import VerifyPhone from "@/components/auth/pages/verify-phone";
import { useSearchParams } from "next/navigation";
import SetPIN from "@/components/auth/pages/set-pin";

export default function SignUpContent() {
  const searchParams = useSearchParams();
  const isGoogleUser = searchParams.get('googleUser') === 'true';
  const urlStep = searchParams.get('step');
  const validSteps = ["register", "verifyEmail", "inputPhone", "verifyPhone", "setPIN"] as const;
  type StepType = typeof validSteps[number];
  
  const [step, setStep] = useState<StepType>(() => {
    if (urlStep && validSteps.includes(urlStep as StepType)) {
      return urlStep as StepType;
    }
    return "register";
  });

  const form = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      confirmPassword: "",
      password: "",
      referralCode: "",
      otp: "",
      phoneCode: "+234",
      phoneNumber: "",
      phoneOTP: "",
      pin: "",
    },
    mode: "onSubmit",
  });

  return (
    <div className="flex items-center justify-center flex-1 h-full">
      <Form {...form}>
        {step === "register" && (
          <SignUp form={form} setStepAction={setStep} step={step} />
        )}
        {step === "verifyEmail" && (
          <VerifyEmail form={form} setStepAction={setStep} step={step} />
        )}
        {step === "inputPhone" && (
          <InputPhone form={form} setStepAction={setStep} step={step} />
        )}
        {step === "verifyPhone" && (
          <VerifyPhone form={form} setStepAction={setStep} step={step} />
        )}
        {step === "setPIN" && <SetPIN form={form} />}
      </Form>
    </div>
  );
}
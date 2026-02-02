"use client";

import React from "react";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../ui/input-otp";

interface VerifyOTPInputProps {
  id?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export default function VerifyOTPInput({ id, value, onChange }: VerifyOTPInputProps) {
  return (
    <div className="w-full flex justify-center">
      <InputOTP maxLength={6} value={value || ""} onChange={onChange} pattern="[0-9]*">
        <InputOTPGroup className="flex gap-2 sm:gap-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <InputOTPSlot
              key={index}
              index={index}
              className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-form-input dark:bg-white/10 rounded text-lg md:text-xl lg:text-2xl font-semibold"
            />
          ))}
        </InputOTPGroup>
      </InputOTP>
    </div>
  );
}   
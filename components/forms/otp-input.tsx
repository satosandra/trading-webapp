"use client";

import React from "react";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../ui/input-otp";

interface OTPInputProps {
  id?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export default function OTPInput({ id, value, onChange }: OTPInputProps) {
  return (
    <div className="w-full max-w-md">
      <InputOTP maxLength={4} value={value || ""} onChange={onChange} pattern="[0-9]*">
        <InputOTPGroup className="grid grid-cols-4 w-full gap-2 sm:gap-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <InputOTPSlot
              key={index}
              index={index}
              className="w-full h-auto aspect-square bg-form-input dark:bg-white/10 rounded text-lg md:text-xl lg:text-2xl font-semibold"
            />
          ))}
        </InputOTPGroup>
      </InputOTP>
    </div>
  );
}
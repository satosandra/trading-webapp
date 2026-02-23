"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { countryCodes } from "@/utils/countryCodes";

interface PhoneInputProps {
  phoneCode: string | undefined;
  phoneNumber: string | undefined;
  onPhoneCodeChange: (value: string) => void;
  onPhoneNumberChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function PhoneInput({
  phoneCode,
  phoneNumber,
  onPhoneCodeChange,
  onPhoneNumberChange,
  placeholder = "Enter phone number",
  className,
}: PhoneInputProps) {
  const countryCode = React.useMemo(() => {
    if (!phoneCode) return "NG";

    const country = Object.entries(countryCodes).find(([_, info]) => {
      const dialCode = info.split(": ")[1];
      return dialCode === phoneCode;
    });
    return country ? country[0] : "NG";
  }, [phoneCode]);

  const handleCountryCodeChange = (newCode: string) => {
    const dialCode = countryCodes[newCode].split(": ")[1];
    onPhoneCodeChange(dialCode);
  };

  const handleLocalNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onPhoneNumberChange(e.target.value);
  };

  return (
    <div className="w-full gap-2 bg-none bg-transparent rounded flex overflow-hidden">
      <Select value={countryCode} onValueChange={handleCountryCodeChange}>
        <SelectTrigger
          className="w-[100px] border-none bg-form-input dark:bg-white/10 h-[45px] shadow-none outline-none text-foreground dark:text-white"
          aria-label="Select country code"
        >
          <SelectValue placeholder="Select country" />
        </SelectTrigger>
        <SelectContent>
          {Object.entries(countryCodes).map(([code, info]) => {
            const [countryName, dialCode] = info.split(": ");
            return (
              <SelectItem key={code} value={code}>
                {dialCode}
              </SelectItem>
            );
          })}
        </SelectContent>
      </Select>
      <Input
        type="tel"
        placeholder={placeholder}
        className="flex-grow border-none bg-form-input dark:bg-white/10 h-[45px] text-sm text-foreground dark:text-white placeholder:text-muted-foreground outline-none shadow-none"
        value={phoneNumber || ""}
        onChange={handleLocalNumberChange}
        aria-label="Phone number"
      />
    </div>
  );
}

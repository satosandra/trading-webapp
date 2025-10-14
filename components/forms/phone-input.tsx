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
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function PhoneInput({
  value,
  onChange,
  placeholder = "Enter phone number",
  className,
}: PhoneInputProps) {
  const [countryCode, localNumber] = React.useMemo(() => {
    if (!value) {
      return ["NG", ""];
    }

    // Find the country code that matches the start of the value (with or without +)
    const selectedCountry = Object.entries(countryCodes).find(([_, info]) => {
      const dialCode = info.split(": ")[1];
      const dialCodeDigits = dialCode.replace("+", "");
      return value.startsWith(dialCode) || value.startsWith(dialCodeDigits);
    });

    // If a matching country code is found, extract the local number
    if (selectedCountry) {
      const dialCode = selectedCountry[1].split(": ")[1];
      const dialCodeDigits = dialCode.replace("+", "");
      // Check if value starts with +dialCode or just dialCodeDigits
      const prefixLength = value.startsWith(dialCode)
        ? dialCode.length
        : dialCodeDigits.length;
      return [selectedCountry[0], value.slice(prefixLength)];
    }

    // If no match, default to Nigeria (+234) and use the full value as local number
    return ["NG", value];
  }, [value]);

  const handleCountryCodeChange = (newCode: string) => {
    const dialCode = countryCodes[newCode].split(": ")[1];
    onChange(dialCode + localNumber);
  };

  const handleLocalNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const dialCode = countryCodes[countryCode].split(": ")[1];
    const newLocalNumber = e.target.value;
    onChange(dialCode + newLocalNumber);
  };

  return (
    <div
      className={`w-full gap-2 bg-none bg-transparent rounded flex overflow-hidden`}
    >
      <Select value={countryCode} onValueChange={handleCountryCodeChange}>
        <SelectTrigger
          className="w-[100px] border-none bg-form-input dark:bg-white/10 h-[45px] shadow-none outline-none"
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
        className="flex-grow border-none bg-form-input dark:bg-white/10 h-[45px] text-sm text-content outline-none shadow-none"
        value={localNumber}
        onChange={handleLocalNumberChange}
        aria-label="Phone number"
      />
    </div>
  );
}

"use client";

import { cn } from "@/lib/utils";
import React from "react";
import { BiLoader } from "react-icons/bi";
import { LuUserCheck } from "react-icons/lu";
import { TbUserCancel } from "react-icons/tb";

export default function UsernameInput({
  id,
  placeholder,
  type,
  className,
  disabled = false,
  validationState = "idle",
  ...field
}: {
  id?: string;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  type: "text";
  validationState?: "idle" | "checking" | "valid" | "invalid";
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="h-[45px] flex w-full bg-form-input dark:bg-white/10 rounded overflow-hidden">
      <input
        type={type}
        className={cn(
          className,
          "h-full px-2 w-full text-sm bg-none bg-transparent border-none outline-none outline-0 border-0 disabled:opacity-50 disabled:cursor-not-allowed text-primary placeholder:text-primary dark:placeholder:text-white/50 focus:ring-0 focus:border-none focus:outline-none"
        )}
        placeholder={placeholder}
        disabled={disabled}
        id={id}
        {...field}
      />
      <div className="h-full aspect-square flex justify-center items-center bg-none bg-transparent">
        {validationState === "checking" && (
          <BiLoader className="text-gray-400 text-2xl animate-spin" />
        )}
        {validationState === "valid" && (
          <LuUserCheck className="text-green-600 text-2xl" />
        )}
        {validationState === "invalid" && (
          <TbUserCancel className="text-red-600 text-2xl" />
        )}
      </div>
    </div>
  );
}

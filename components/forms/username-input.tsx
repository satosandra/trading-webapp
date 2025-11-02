"use client";

import { useCheckUsernameAvailability } from "@/hooks/api/general";
import { popup } from "@/hooks/custom-toast";
import { cn } from "@/lib/utils";
import React, { useState, useEffect, useCallback } from "react";
import { BiLoader } from "react-icons/bi";
import { LuUserCheck } from "react-icons/lu";
import { TbUserCancel } from "react-icons/tb";

export default function UsernameInput({
  id,
  placeholder,
  type,
  className,
  disabled = false,
  onValidationChange,
  ...field
}: {
  id?: string;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  type: "text";
  onValidationChange?: (isValid: boolean) => void;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const { isPending, mutateAsync: check } = useCheckUsernameAvailability();
  const [validationState, setValidationState] = useState<
    "idle" | "checking" | "valid" | "invalid"
  >("idle");

  const checkUsernameAvailability = useCallback(
    async (username: string) => {
      setValidationState("idle");

      if (!username || username.trim().length === 0) {
        setValidationState("idle");
        onValidationChange?.(false);
        return;
      }

      if (username.length < 4) return;

      setValidationState("checking");

      await check(username, {
        onSuccess: (data) => {
          console.log(data);
          popup.success(data?.message);
          setValidationState("valid");
          onValidationChange?.(true);
        },
        onError: (error) => {
          console.log(error);
          setValidationState("invalid");
          onValidationChange?.(false);
        },
      });
    },
    [onValidationChange]
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (field.value) {
        checkUsernameAvailability(field.value as string);
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [field.value, checkUsernameAvailability]);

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
        {(validationState === "checking" || isPending) && (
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

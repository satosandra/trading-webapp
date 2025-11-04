import { cn } from "@/lib/utils";
import React from "react";

export default function TextInput({
  id,
  placeholder,
  type,
  className,
  disabled = false,
  ...field
}: {
  id?: string;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  type: "tel" | "text" | "email" | "date" | "datetime-local" | "number";
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded overflow-hidden">
      <input
        type={type}
        className={cn(
          className,
          "h-full px-2 w-full text-sm bg-none bg-transparent border-none outline-none outline-0 border-0 disabled:opacity-50 disabled:cursor-not-allowed text-primary placeholder:text-primary/50 dark:placeholder:text-white/50 focus:ring-0 focus:border-none focus:outline-none"
        )}
        placeholder={placeholder}
        disabled={disabled}
        id={id}
        {...field}
      />
    </div>
  );
}

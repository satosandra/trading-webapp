import { cn } from "@/lib/utils";
import React from "react";

export default function TextAreaInput({
  id,
  placeholder,
  className,
  disabled = false,
  ...field
}: {
  id?: string;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="h-[150px] w-full bg-form-input dark:bg-white/10 rounded overflow-hidden">
      <textarea
        className={cn(
          className,
          "h-full px-2 w-full text-sm resize-none p-2 bg-none bg-transparent border-none outline-none outline-0 border-0 disabled:opacity-50 disabled:cursor-not-allowed text-primary placeholder:text-primary dark:placeholder:text-white/50 focus:ring-0 focus:border-none focus:outline-none"
        )}
        placeholder={placeholder}
        name={field.name}
        onChange={(e) => field.onChange}
        id={id}
      />
    </div>
  );
}

// components/forms/NumericInput.tsx
import { forwardRef, InputHTMLAttributes, useRef } from "react";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface NumericInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "prefix"> {
  prefix?: ReactNode;
  allowDecimals?: boolean;
  decimalPlaces?: number;
}

export const NumericInput = forwardRef<HTMLInputElement, NumericInputProps>(
  (
    {
      prefix,
      className,
      onChange,
      onBlur,
      value,
      allowDecimals = true,
      decimalPlaces = 2,
      ...props
    },
    ref
  ) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      const allowed = [
        "Backspace",
        "Delete",
        "Tab",
        "Escape",
        "Enter",
        "Home",
        "End",
        "ArrowLeft",
        "ArrowRight",
      ];
      if (allowed.includes(e.key)) return;
      if (e.ctrlKey || e.metaKey) return;

      if (allowDecimals && e.key === "." && !value?.toString().includes("."))
        return;

      if (!/[0-9]/.test(e.key)) e.preventDefault();
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
      const paste = e.clipboardData.getData("text");
      const pattern = allowDecimals ? /^\d*\.?\d*$/ : /^\d*$/;
      if (!pattern.test(paste)) e.preventDefault();
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      let raw = e.target.value;

      if (allowDecimals) {
        raw = raw.replace(/[^0-9.]/g, "");
        const parts = raw.split(".");
        if (parts.length > 2) raw = parts[0] + "." + parts.slice(1).join("");

        if (parts.length === 2 && parts[1].length > decimalPlaces) {
          raw = parts[0] + "." + parts[1].slice(0, decimalPlaces);
        }
      } else {
        raw = raw.replace(/[^0-9]/g, "");
      }

      onChange?.({ ...e, target: { ...e.target, value: raw } });
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      let val = e.target.value.trim();

      if (allowDecimals && val && !isNaN(parseFloat(val))) {
        const num = parseFloat(val);
        onChange?.({
          ...e,
          target: { ...e.target, value: num.toFixed(decimalPlaces) },
        } as any);
      }

      onBlur?.(e);
    };

    return (
      <div className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded overflow-hidden flex items-center p-2">
        {prefix && (
          <div className="h-full aspect-square flex justify-center items-center">
            {prefix}
          </div>
        )}
        <input
          ref={(node) => {
            if (typeof ref === "function") ref(node);
            else if (ref) ref.current = node;
            inputRef.current = node;
          }}
          type="text"
          inputMode={allowDecimals ? "decimal" : "numeric"}
          value={value ?? ""}
          className={cn(
            "h-full flex-1 bg-transparent border-none outline-none text-sm text-primary placeholder:text-primary dark:placeholder:text-white/50 focus:ring-0",
            className
          )}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          onChange={handleChange}
          onBlur={allowDecimals ? handleBlur : onBlur}
          {...props}
        />
      </div>
    );
  }
);

NumericInput.displayName = "NumericInput";

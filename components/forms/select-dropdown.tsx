import { cn } from "@/lib/utils";
import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function SelectDropdown({
  id,
  placeholder,
  className,
  data,
  disabled = false,
  value,
  onChange,
  ...props
}: {
  id?: string;
  placeholder?: string;
  className?: string;
  data: { id?: string | number; value: string; label: string }[];
  disabled?: boolean;
  value?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <Select value={value} onValueChange={onChange} disabled={disabled}>
      <SelectTrigger
        id={id}
        className={cn(
          "h-[45px] w-full bg-form-input dark:bg-white/10 rounded",
          className
        )}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className="bg-form-input dark:bg-content">
        {data?.map((option, index) => (
          <SelectItem key={option.id || index} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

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
  ...field
}: {
  id?: string;
  placeholder?: string;
  className?: string;
  data: { id?: string | number; value: string; label: string }[];
  disabled?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <Select>
      <SelectTrigger className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded">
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

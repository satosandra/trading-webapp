import { cn } from "@/lib/utils";
import React, { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function SelectDropdown({
  id,
  placeholder,
  className,
  data,
  disabled = false,
  value,
  onChange,
  allowSearch = false,
  searchPlaceholder = "Search...",
  ...props
}: {
  id?: string;
  placeholder?: string;
  className?: string;
  data?: { id?: string | number; value: string; label: string }[]; // ← Make optional
  disabled?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  allowSearch?: boolean;
  searchPlaceholder?: string;
}) {
  const [searchQuery, setSearchQuery] = useState("");

  // const filteredData = React.useMemo(() => {
  //   if (!allowSearch || !searchQuery) return data;

  //   return data.filter((option) =>
  //     option.label.toLowerCase().includes(searchQuery.toLowerCase())
  //   );
  // }, [data, searchQuery, allowSearch]);

  const filteredData = React.useMemo(() => {
  if (!data) return []; 
  if (!allowSearch || !searchQuery) return data;
  return data.filter((option) =>
    option.label.toLowerCase().includes(searchQuery.toLowerCase())
  );
}, [data, searchQuery, allowSearch]);


  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setSearchQuery("");
    }
  };

  return (
    <Select
      value={value}
      onValueChange={onChange}
      disabled={disabled}
      onOpenChange={handleOpenChange}
    >
      <SelectTrigger
        id={id}
        className={cn(
          "h-[45px] w-full bg-form-input dark:bg-white/10 rounded",
          className
        )}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className="bg-form-input dark:bg-content w-[var(--radix-select-trigger-width)]">
        {allowSearch && (
          <div className="flex items-center border-b border-border px-3 pb-2 sticky top-0 bg-form-input dark:bg-content z-10">
            <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
            <Input
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-8 w-full border-0 bg-transparent p-0 placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
              onKeyDown={(e) => {
                e.stopPropagation();
              }}
            />
          </div>
        )}
        <div className={allowSearch ? "max-h-[200px] overflow-y-auto" : ""}>
          {filteredData.length === 0 ? (
            <div className="py-6 text-center text-sm text-muted-foreground">
              No results found.
            </div>
          ) : (
             filteredData.map((option, index) => (
              <SelectItem key={`${option.value}-${index}`} value={option.value}>
                {option.label}
              </SelectItem>
            ))
          )}
        </div>
      </SelectContent>
    </Select>
  );
}

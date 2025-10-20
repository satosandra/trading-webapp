import React from "react";
import { FaMagnifyingGlass } from "react-icons/fa6";

export default function SearchTable({ placeholder }: { placeholder?: string }) {
  return (
    <div className="w-[300px] bg-background border border-foreground/10 h-[36px] rounded-full p-2 flex gap-2 items-center">
      <FaMagnifyingGlass className="text-lg text-content dark:text-foreground/70" />
      <input
        type="search"
        name="search"
        id="search"
        placeholder={placeholder || "Search"}
        autoComplete="off"
        className="bg-none flex-1 bg-transparent h-full w-full border-none outline-none text-sm"
      />
    </div>
  );
}

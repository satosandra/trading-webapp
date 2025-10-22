import React from "react";
import { LuBellOff } from "react-icons/lu";

export default function Page() {
  return (
    <div className="flex-1 h-full min-h-[80dvh] flex flex-col gap-2 items-center justify-center">
      <LuBellOff className="text-6xl text-foreground/40" />
      <h2 className="text-lg md:text-xl lg:text-2xl font-medium text-foreground/40 tracking-tight">
        No notification to show
      </h2>
      <p className="text-sm md:text-base text-foreground/40 font-medium">
        Click on a notification to view it.
      </p>
    </div>
  );
}

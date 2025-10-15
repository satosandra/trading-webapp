import React from "react";
import ThemeToggle from "../layout/theme-toggler";
import { Button } from "../ui/button";
import { GoBell } from "react-icons/go";

export default function DashboardNav() {
  return (
    <div className="h-[100px] border-b border-foreground/10 flex justify-between items-center py-4 px-4 lg:px-6">
      <div className="flex gap-2">
        {/* <div className="w-[45px]"></div> */}
        <div>
          <h1 className="text-primary text-base md:text-lg lg:text-xl font-medium">
            Hi, King!
          </h1>
          <p className="text-content dark:text-white/80 text-base md:text-lg lg:text-xl font-normal">
            It’s a good day to trade.
          </p>
        </div>
      </div>

      <div className="flex gap-2 items-center">
        <div className="h-[64px] w-[64px] hover:bg-primary hover:text-white/80 rounded-full bg-card dark:bg-foreground/10 text-primary transition-colors flex justify-center items-center">
          <ThemeToggle />
        </div>
        <Button className="h-[64px] w-[64px] hover:bg-primary hover:text-white/80 rounded-full bg-card dark:bg-foreground/10 text-primary transition-colors flex justify-center items-center">
          <GoBell className="text-3xl" />
        </Button>
      </div>
    </div>
  );
}

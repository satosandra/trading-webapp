import React from "react";

export default function ReferralStats() {
  return (
    <div className="w-full min-h-[130px] bg-card dark:bg-foreground/10 space-y-2 md:space-y-3 rounded p-4 flex justify-between items-center">
      <div>
        <h3 className="text-primary font-medium text-lg md:text-xl">12</h3>
        <p className="text-content dark:text-white/70 text-xs md:text-sm">
          Friends referred
        </p>
      </div>

      {/* Divider */}
      <div className="border h-3/5 border-foreground/10"></div>

      <div>
        <h3 className="text-primary font-medium text-lg md:text-xl">
          #60, 000
        </h3>
        <p className="text-content dark:text-white/70 text-xs md:text-sm">
          Amount earned
        </p>
      </div>
    </div>
  );
}

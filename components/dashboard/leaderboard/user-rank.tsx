"use client";

export default function UserRank({ rank }: { rank?: number }) {
  return (
    <div className="w-full min-h-[130px] bg-primary flex dark:bg-foreground items-center rounded p-4">
      <div className="">
        <h3 className="text-white dark:text-background font-semibold text-lg md:text-xl">
          Your rank
        </h3>
        <p className="text-white/70 dark:text-content/60 text-base md:text-lg">
          {rank && rank > 0 ? `#${rank}` : "Not ranked"}
        </p>
      </div>
    </div>
  );
}

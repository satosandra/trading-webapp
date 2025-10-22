import { Button } from "@/components/ui/button";
import React from "react";

export default function Page() {
  return (
    <div className="p-4">
      <div className="max-w-[480px] mx-auto bg-card dark:bg-foreground/10 rounded-md overflow-hidden">
        {/* Title */}
        <div className="min-h-[170px] bg-form-input dark:bg-foreground/10 p-4 flex flex-col gap-2 items-center justify-center text-center">
          <h1 className="font-semibold text-base md:text-lg lg:text-xl text-primary max-w-[300px]">
            You just sold 4 UK google play cards($60) for ₦100,000
          </h1>
          <p className="text-sm md:text-base text-content dark:text-foreground/70">
            Thursday, 17/10/24 09:16 PM
          </p>
        </div>

        {/* Body */}
        <div className="min-h-[300px] px-4 py-8 flex-col gap-4 flex justify-center text-center">
          <p className="text-content dark:text-foreground/70 text-base md:text-lg max-w-11/12">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make aaaa type specimen book. It has survived
            not only five centuries, yeah that is very correct!
          </p>

          <Button
            type="submit"
            className="h-[50px] w-full bg-foreground text-background font-semibold rounded-full disabled:bg-primary/70"
          >
            Transaction details
          </Button>
        </div>
      </div>
    </div>
  );
}

import React from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import SubmitButton from "@/components/forms/submit-button";

export default function PaymentInstruction({
  showInstruction,
  setShowInstruction,
}: {
  showInstruction: boolean;
  setShowInstruction: (value: boolean) => void;
}) {
  return (
    <div>
      <Sheet open={showInstruction} onOpenChange={setShowInstruction}>
        <SheetContent className="overflow-y-scroll gap-0">
          <SheetHeader className="">
            <SheetTitle className="text-base md:text-lg lg:text-xl font-medium text-primary tracking-tight">
              Payment Instruction
            </SheetTitle>
          </SheetHeader>

          <div className="p-4 space-y-4 md:space-y-6 bg-form-input md:flex flex-col justify-end h-full">
            <div className="w-full bg-background rounded min-h-[80px] p-4 flex flex-col justify-center text-center">
              <p className="text-content dark:text-white/70 text-sm">
                Send exactly
              </p>
              <h2 className="text-primary font-bold text-lg md:text-xl tracking-tight">
                1,920,966.44
              </h2>
            </div>

            <div className="w-full bg-background rounded min-h-[80px] p-4 flex flex-col justify-center text-center">
              <p className="text-content dark:text-white/70 text-sm">
                Bank name
              </p>
              <h2 className="text-primary font-bold text-lg md:text-xl tracking-tight">
                Paystack Titan
              </h2>
            </div>

            <div className="w-full bg-background rounded min-h-[80px] p-4 flex flex-col justify-center text-center">
              <p className="text-content dark:text-white/70 text-sm">
                Account name
              </p>
              <h2 className="text-primary font-bold text-lg md:text-xl tracking-tight">
                KSBTech deposit
              </h2>
            </div>

            <div className="w-full bg-background rounded min-h-[80px] p-4 flex flex-col justify-center text-center">
              <p className="text-content dark:text-white/70 text-sm">
                Account number
              </p>
              <h2 className="text-primary font-bold text-lg md:text-xl tracking-tight">
                0091238560
              </h2>
            </div>
            <SubmitButton
              loading={false}
              loadingText={"Processing"}
              text="I have sent the asset"
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

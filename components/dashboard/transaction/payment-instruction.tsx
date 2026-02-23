'use client';
import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { FundWalletResponse } from "@/types/wallet";
import { IoCopyOutline, IoCheckmarkOutline } from "react-icons/io5";
import { currencyFormatter } from "@/lib/utils";

export default function PaymentInstruction({
  showInstruction,
  setShowInstruction,
  assetTransferred,
  fundingData
}: {
  showInstruction: boolean;
  setShowInstruction: (value: boolean) => void;
  assetTransferred: () => void;
  fundingData: FundWalletResponse | null;
}) {
  const [copiedAmount, setCopiedAmount] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState(false);


  const handleCopyAmount = () => {
    navigator.clipboard.writeText(String(fundingData?.data.amount || ""));
    setCopiedAmount(true);
    setTimeout(() => setCopiedAmount(false), 2000);
  };

  const handleCopyAccount = () => {
    navigator.clipboard.writeText(fundingData?.data.paymentDetails.accountNumber || "");
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2000);
  };


  return (
    <div>
      <Sheet open={showInstruction} onOpenChange={setShowInstruction}>
        <SheetContent className="overflow-y-scroll gap-0">
          <SheetHeader className="">
            <SheetTitle className="text-base md:text-lg lg:text-xl font-medium text-primary tracking-tight">
              Payment Instruction
            </SheetTitle>
          </SheetHeader>

          <div className="p-4 space-y-4 md:space-y-6 bg-form-input dark:bg-background md:flex flex-col justify-end h-full">
            <div className="w-full bg-background dark:bg-foreground/10 rounded min-h-[80px] p-4 flex flex-col justify-center text-center">
              <p className="text-content dark:text-white/70 text-sm">
                Send exactly
              </p>
              <div className='flex items-center justify-center gap-2'>
                <h2 className='text-primary font-bold text-lg md:text-xl tracking-tight'>
                  {currencyFormatter(fundingData?.data.amount || 0)}
                </h2>
                <button onClick={handleCopyAmount}>
                 {copiedAmount ? <IoCheckmarkOutline className='text-green-500' /> : <IoCopyOutline />}
              </button>
              </div>
            </div>

             <div className="w-full bg-background dark:bg-foreground/10 rounded min-h-[80px] p-4 flex flex-col justify-center text-center">
              <p className="text-content dark:text-white/70 text-sm">
                Bank name
              </p>
              <h2 className="text-primary font-bold text-lg md:text-xl tracking-tight">
                {fundingData?.data.paymentDetails.bankName|| "N/A"}
              </h2>
            </div>

            <div className="w-full bg-background dark:bg-foreground/10 rounded min-h-[80px] p-4 flex flex-col justify-center text-center">
              <p className="text-content dark:text-white/70 text-sm">
                Account name
              </p>
              <h2 className="text-primary font-bold text-lg md:text-xl tracking-tight">
                {fundingData?.data.paymentDetails.accountName || "N/A"}
              </h2>
              {/* <h2 className="text-primary font-bold text-lg md:text-xl tracking-tight">
                KSBTech deposit
              </h2> */}
            </div>

             <div className="w-full bg-background dark:bg-foreground/10 rounded min-h-[80px] p-4 flex flex-col justify-center text-center">
              <p className="text-content dark:text-white/70 text-sm">
                Account number
              </p>
              <div className='flex items-center justify-center gap-2'>
               <h2 className="text-primary font-bold text-lg md:text-xl tracking-tight">
               {fundingData?.data.paymentDetails.accountNumber || "N/A"}
               </h2>
               <button onClick={handleCopyAccount}>
                 {copiedAccount ? <IoCheckmarkOutline className='text-green-500' />: <IoCopyOutline /> }
               </button>
               </div>
            </div>
            <Button
              type="submit"
              onClick={assetTransferred}
              className="h-[45px] w-full bg-foreground text-background font-semibold rounded-full disabled:bg-primary/70"
            >
              I have transferred 
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

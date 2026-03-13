"use client";

import { useState } from "react";
import { IoCopyOutline, IoCheckmarkOutline } from "react-icons/io5";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { FaTimes } from "react-icons/fa";
import { FaCheck } from "react-icons/fa6";
import { LuLoaderCircle } from "react-icons/lu";

export default function TransactionStatus({
  text,
  subText,
  status,
  displayReceipt,
  showCopy = true,
}: {
  text: string;
  subText: string;
  status: "successful" | "failed" | "pending";
  displayReceipt?: () => void;
  showCopy?: boolean;
}) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  const handleCopy =  () => {
    navigator.clipboard.writeText(subText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="py-20">
      {status === "pending" && (
        <div className="flex flex-col gap-2 items-center justify-center">
          <div className="h-[100px] w-[100px] bg-[#FFA500] text-white flex justify-center items-center rounded-full">
            <LuLoaderCircle className="text-5xl animate-spin" />
          </div>
          <div className="space-y-2">
            <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight text-center">
              {text}
            </h1>
            <div className="flex items-center gap-2 justify-center">
             <p className="text-content dark:text-foreground/70 text-sm md:text-base text-center">
              {subText}
             </p>
             {showCopy && (
               <button onClick={handleCopy} className="text-content dark:text-white/60 hover:text-primary transition-colors">
                 {copied ? <IoCheckmarkOutline className="text-green-500" /> : <IoCopyOutline />}
             </button>
             )}
            </div>
          </div>
        </div>
      )}

      {status === "successful" && (
        <div className="flex flex-col gap-2 items-center justify-center">
          <div className="h-[100px] w-[100px] bg-[#008000] text-white flex justify-center items-center rounded-full">
            <FaCheck className="text-5xl" />
          </div>
          <div className="space-y-2">
            <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight text-center">
              {text}
            </h1>
           <div className="flex items-center gap-2 justify-center">
             <p className="text-content dark:text-foreground/70 text-sm md:text-base text-center">
              {subText}
             </p>
             {showCopy && (
               <button onClick={handleCopy} className="text-content dark:text-white/60 hover:text-primary transition-colors">
                 {copied ? <IoCheckmarkOutline className="text-green-500" /> : <IoCopyOutline />}
             </button>
             )}
            </div>
          </div>
          <div className="grid grid-cols-2 md:flex gap-2 items-center mt-4">
            <Button
              onClick={() => router.push("/dashboard")}
              className="rounded-full h-[50px] min-w-[150px] md:min-w-[180px] cursor-pointer"
            >
              Back home
            </Button>
            <Button
              variant={"outline"}
              onClick={displayReceipt}
              className="rounded-full h-[50px] min-w-[150px] md:min-w-[180px] bg-faded-yellow cursor-pointer"
            >
              Receipt
            </Button>
          </div>
        </div>
      )}

      {status === "failed" && (
        <div className="flex flex-col gap-2 items-center justify-center">
          <div className="h-[100px] w-[100px] bg-[#FF0000] text-white flex justify-center items-center rounded-full">
            <FaTimes className="text-5xl" />
          </div>
          <div className="space-y-2">
            <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight text-center">
              {text}
            </h1>
             <div className="flex items-center gap-2 justify-center">
             <p className="text-content dark:text-foreground/70 text-sm md:text-base text-center">
              {subText}
             </p>
            {showCopy && (
               <button onClick={handleCopy} className="text-content dark:text-white/60 hover:text-primary transition-colors">
                 {copied ? <IoCheckmarkOutline className="text-green-500" /> : <IoCopyOutline />}
             </button>
             )}
            </div>
          </div>
          <div className="grid grid-cols-2 md:flex gap-2 items-center mt-4">
            <Button className="rounded-full h-[50px] min-w-[150px] md:min-w-[180px] cursor-pointer">
              Retry
            </Button>
            <Button
              variant={"outline"}
              className="rounded-full h-[50px] min-w-[150px] md:min-w-[180px] bg-faded-yellow cursor-pointer"
            >
              Support
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

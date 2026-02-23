'use client';
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { currencyFormatter } from "@/lib/utils";
import Image from "next/image";
import React from "react";
import { FaCheck } from "react-icons/fa6";
import { IoCheckmarkOutline, IoCopyOutline, IoRepeat } from "react-icons/io5";

export default function TransactionReceipt({
  receipt_header,
  receipt_type,
  fundingData,
  withdrawData,
  giftcardData,
  cryptoData,
}: {
  receipt_header: string;
  receipt_type: "deposit" | "withdrawal" | "giftcard" | "crypto" | "funding";
  fundingData?: any;
  withdrawData?: any;
  giftcardData?: any;
  cryptoData?: any;
}) {
  const [copiedTxId, setCopiedTxId] = useState(false);

  const txId = fundingData?.data?.reference || withdrawData?.data?.reference || 
               giftcardData?.data?.transaction?.reference || cryptoData?.reference || "N/A";


  const handleCopyTxId = () => {
    navigator.clipboard.writeText(txId);
    setCopiedTxId(true);
    setTimeout(() => setCopiedTxId(false), 2000);
  };


  const formateDate = (dateStr?: string) => {
    if (!dateStr) return new Date().toLocaleDateString("en-US", {
       day: "2-digit", month: "short", year: "numeric",
       hour: "2-digit", minute: "2-digit", hour12: true
    }).replace(",", " -");

    const d = new Date(dateStr);
    const date = d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric"});
    const time = d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
    return `${date} - ${time}`;
  };

  return (
    <div className="flex flex-col md:w-[500px] gap-2 md:gap-4 items-center justify-center">
      <div className="h-[60px] w-[60px] bg-[#008000] text-white flex justify-center items-center rounded-full">
        <FaCheck className="text-3xl" />
      </div>
      <div className="space-y-1">
        <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight text-center">
          {receipt_header}
        </h1>
        <p className="text-content dark:text-foreground/70 text-base md:text-lg text-center">
           {currencyFormatter(
            parseFloat(
              fundingData?.data?.amount || 
              withdrawData?.data?.amount || 
              giftcardData?.data?.breakdown?.totalAmount || 
              "0")
          )}
        </p>
      </div>

  {receipt_type === "crypto" && cryptoData && (
  <div className="bg-form-input dark:bg-foreground/10 p-2 space-y-2 md:p-4 rounded-md min-h-[70px] w-full">
    <div className="flex gap-8 items-center justify-center">
      <div className="flex gap-4 items-center">
        <Image
          src={cryptoData.crypto.icon}
          height={40}
          width={40}
          alt={cryptoData.crypto.name}
          className="rounded-full"
        />
        <div>
          <p className="text-content dark:text-foreground">
            you {cryptoData.tradeType === "sell" ? "send" : "receive"}
          </p>
          <p className="text-primary font-semibold">
            {cryptoData.cryptoAmount} {cryptoData.crypto.code}
          </p>
        </div>
      </div>

      <IoRepeat className="text-2xl" />

      <div>
        <p className="text-content dark:text-foreground">
          you {cryptoData.tradeType === "sell" ? "receive" : "send"}
        </p>
        <p className="text-primary font-semibold">
          ₦{cryptoData.totalAmount?.toLocaleString()}
        </p>
      </div>
    </div>
    
    {/* Add breakdown */}
    <div className="border-t pt-2 space-y-2">
      <div className="grid grid-cols-2">
        <p className="text-sm text-content dark:text-foreground/70">Exchange Rate</p>
        <p className="text-sm text-foreground text-right">
          ₦{cryptoData.exchangeRate?.toLocaleString()}/USD
        </p>
      </div>
      <div className="grid grid-cols-2">
        <p className="text-sm text-content dark:text-foreground/70">Network Fee</p>
        <p className="text-sm text-foreground text-right">
          {cryptoData.networkFee} {cryptoData.crypto.code}
        </p>
      </div>
      <div className="grid grid-cols-2">
        <p className="text-sm text-content dark:text-foreground/70">Service Fee</p>
        <p className="text-sm text-foreground text-right">
          ₦{cryptoData.serviceFee?.toLocaleString()}
        </p>
      </div>
    </div>
  </div>
)}

     {receipt_type === "giftcard" && giftcardData && (
      <div className="bg-form-input dark:bg-foreground/10 p-2 space-y-2 md:p-4 rounded-md min-h-[70px] w-full">
        <div className="grid grid-cols-2">
          <p className="text-sm text-content dark:text-foreground/70">Rate</p>
          <p className="text-sm text-foreground text-right">
            1 $ ₦ {giftcardData?.data?.transaction?.rate?.toLocaleString() || "0"}
          </p>
        </div>
        <div className="grid grid-cols-2">
          <p className="text-sm text-content dark:text-foreground/70">Service Charge</p>
          <p className="text-sm text-foreground text-right">
           ₦{giftcardData?.data?.breakdown?.serviceCharge?.toLocaleString() || "0"}  
          </p>
        </div>
        <div className="grid grid-cols-2">
          <p className="text-sm text-content dark:text-foreground/70">Quantity</p>
          <p className="text-sm text-foreground text-right">
            {giftcardData?.data?.transaction?.quantity || "0"}
          </p>
        </div>
        <div className="grid grid-cols-2">
          <p className="text-sm text-content dark:text-foreground/70">Card Type</p>
          <p className="text-sm text-foreground text-right capitalize">
            {giftcardData?.data?.transaction?.cardType || "N/A"}
          </p>
        </div>
        <div className="grid grid-cols-2">
          <p className="text-sm text-content dark:text-foreground/70">Total Amount</p>
          <p className="text-sm text-foreground text-right">
           ₦{giftcardData?.data?.breakdown?.totalAmount?.toLocaleString() || "0"}
          </p>
        </div>
      </div>
     )}
   

      {receipt_type === "funding" && (
        <div className="bg-form-input dark:bg-foreground/10 p-2 space-y-2 md:p-4 rounded-md min-h-[70px] w-full">
         <div className="grid grid-cols-2">
           <p className="text-sm text-content dark:text-foreground/70">Service Charge</p>
           <p className="text-sm text-foreground text-right">
             ₦{fundingData?.data?.serviceCharge || 0}
           </p>
         </div>
         <div className="grid grid-cols-2">
          <p className="text-sm text-context dark:text-foreground/70">
          Amount You'll Receive 
          </p>
          <p className="text-sm text-foreground text-right">
            {currencyFormatter(fundingData?.data?.amountYouWillReceive || 0)}
          </p>
          </div>
        </div>
      )}

      {receipt_type === "withdrawal" && withdrawData && (
  <div className="bg-form-input dark:bg-foreground/10 p-2 space-y-2 md:p-4 rounded-md min-h-[70px] w-full">
    <div className="grid grid-cols-2">
      <p className="text-sm text-content dark:text-foreground/70">Destination Account</p>
      <p className="text-sm text-foreground text-right">
        {withdrawData.data.meta.accountName}
      </p>
    </div>
    <div className="grid grid-cols-2">
      <p className="text-sm text-content dark:text-foreground/70">Bank</p>
      <p className="text-sm text-foreground text-right">
        {withdrawData.data.meta.bankName}
      </p>
    </div>
    <div className="grid grid-cols-2">
      <p className="text-sm text-content dark:text-foreground/70">Account Number</p>
      <p className="text-sm text-foreground text-right">
        {withdrawData.data.meta.accountNumber}
      </p>
    </div>
  </div>
)}

      <div className="bg-form-input dark:bg-foreground/10 p-2 space-y-2 md:p-4 rounded-md min-h-[70px] w-full">
        <div className="grid grid-cols-2">
          <p className="text-sm text-content dark:text-foreground/70">
            Transaction Type
          </p>
          <p className="text-sm text-foreground text-right capitalize">
            {receipt_type}
          </p>
        </div>
        <div className="grid grid-cols-2">
          <p className="text-sm text-content dark:text-foreground/70">Payment Method</p>
          <p className="text-sm text-foreground text-right capitalize">
            {fundingData?.data?.paymentDetails?.method || 
              withdrawData?.data?.method || 
              giftcardData?.data?.transaction?.paymentMethod || 
            "N/A"}
          {/* {fundingData?.data?.paymentDetails?.expiresAt 
            ? new Date(fundingData.data.paymentDetails.expiresAt).toLocaleString()
            : giftcardData?.data?.transaction?.createdAt
            ? new Date(giftcardData.data.transaction.createdAt).toLocaleString()
            : new Date().toLocaleString()} */}
          </p>
        </div>
        <div className="grid grid-cols-2">
          <p className="text-sm text-content dark:text-foreground/70">
            Provider
          </p>
          <p className="text-sm text-foreground text-right">
            {fundingData?.data?.provider || 
             giftcardData?.data?.transaction?.meta?.giftCardName || 
             "N/A"}
          </p>
        </div>
      </div>

      <div className="bg-form-input dark:bg-foreground/10 p-2 space-y-2 md:p-4 rounded-md min-h-[70px] w-full">
        <div className="grid grid-cols-2">
          <p className="text-sm text-content dark:text-foreground/70">Status</p>
          <p className="text-sm text-green-600 text-right">Successful</p>
        </div>
        {/* <div className="grid grid-cols-2">
          <p className="text-sm text-content dark:text-foreground/70">
            Discount
          </p>
          <p className="text-sm text-foreground text-right">0.00</p>
        </div> */}
        <div className="grid grid-cols-2">
          <p className="text-sm text-content dark:text-foreground/70">
            Transaction ID
          </p>
          <div className="flex items-center justify-end gap-1">
             <p className="text-sm text-foreground text-right break-all">{txId}</p>
             <button onClick={handleCopyTxId}>
              {copiedTxId ? <IoCheckmarkOutline /> : <IoCopyOutline />}
             </button>
          </div>
        </div>
        <div className="grid grid-cols-2">
          <p className="text-sm text-content dark:text-foreground/70">
            Date & Time
          </p>
          <p className="text-sm text-foreground text-right">
            {formateDate(
              fundingData?.data?.paymentDetails?.expiresAt || 
              giftcardData?.data?.transaction?.createdAt 
            )}
          </p>
        </div>
      </div>
      <Button
        type="submit"
        className="h-[45px] w-full bg-foreground text-background font-semibold rounded-full mt-4 disabled:bg-primary/70"
      >
        Share Transaction
      </Button>
    </div>
  );
}

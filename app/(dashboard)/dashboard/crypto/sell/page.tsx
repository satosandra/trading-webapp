"use client";

import React, { useState } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { sellCryptoSchema } from "@/schemas/crypto";
import SubmitButton from "@/components/forms/submit-button";
import TransactionSummary from "@/components/dashboard/crypto/summary";
import MultiImageUpload from "@/components/forms/multiimage-uploader";
import OTPInput from "@/components/forms/otp-input";
import { IoArrowBack } from "react-icons/io5";
import { useGetBankList } from "@/hooks/api/general";
import { Button } from "@/components/ui/button";
import { RiBankLine, RiFolderUploadFill } from "react-icons/ri";
import TransactionStatus from "@/components/dashboard/transaction/transaction-status";
import TransactionReceipt from "@/components/dashboard/transaction/transaction-receipt";
import { Label } from "@/components/ui/label";
import AddedBank from "@/components/dashboard/profile/added-bank";
import { useGetUserBankAccounts } from "@/hooks/api/bankAccounts";
import { 
   useCryptoBreakdown,
   useFetchCrypto,
   useFetchCryptoNetworks, 
   useFetchCryptoRates, 
   useSellCrypto 
  } from "@/hooks/api/trades";
import { popup } from "@/hooks/custom-toast";
import { generateSignature, useUploadImages } from "@/hooks/api/upload";

export default function Page() {
  const [step, setStep] = useState<
    | "details"
    | "payoutDetails"
    | "proof"
    | "transactionPIN"
    | "status"
    | "confirmation"
    | "receipt"
  >("details");
   const [selectedNetworkId, setSelectedNetworkId] = useState<string>("");
  const [transactionData, setTransactionData] = useState<any>(null);
  const [dollarAmount, setDollarAmount] = useState<string>("");
  const [nairaAmount, setNairaAmount] = useState<number>(0);
  const [currentRate, setCurrentRate] = useState<number>(0);
  const [showSummary, setShowSummary] = useState(false);
  const { isFetching, data: banks } = useGetUserBankAccounts();
const [currencyMode, setCurrencyMode] = useState<"$" | "₦">("$");

  const form = useForm<z.infer<typeof sellCryptoSchema>>({
    resolver: zodResolver(sellCryptoSchema),
    defaultValues: {
      amount: undefined,
      asset: {
        _id: "",
        assetId: "",
        icon: "",
        name: "",
        symbol: "",
        sellRate: 0,
        buyRate: 0,
      },
      network: {
        _id: "",
        networkId: "",
        name: "",
        code: "",
        platformDepositAddress: "",
      },
      price: undefined,
      transactionPIN: "",
      accountDetails: {
        bankId: "",
        accountName: "",
        accountNumber: "",
        bank: "",
      },
      proof: [],
    },
    mode: "onChange",
  });

  const onProofImageUpload = (data: { url: string; fileId: string }) => {
    // Empty - the actual upload handling is in uploadSingleProof
   };

    const { data: allBanks } = useGetBankList();
    const { data: cryptos } = useFetchCrypto({ page: 1, limit: 100 });
  const { data: rates } = useFetchCryptoRates();
  const { mutateAsync: calculateBreakdown  } = useCryptoBreakdown();
  const { mutateAsync: sellCrypto } = useSellCrypto();
  const { mutateAsync: uploadProof } = useUploadImages(onProofImageUpload);


const handleProofSubmission = async (e: React.FormEvent) => {
  e.preventDefault();
  
  const proofValue = form.watch("proof");
  if (!proofValue || proofValue.length === 0) {
    popup.error("Please upload at least one proof image");
    return;
  }
  
  setStep("transactionPIN");
};
   

 const initiateTransaction = async (e: React.FormEvent) => {
  e.preventDefault();
  setShowSummary(true);  
};

const handlePayoutDetails = async (e: React.FormEvent) => {
  e.preventDefault();

   setStep("proof");
};
 

  const processTransaction = () => {
    setShowSummary(false);
    setStep("payoutDetails");
  };

const handlePINSubmission = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    // Convert files to base64 or URLs for backend
    const proofValue = form.watch("proof");
    let proofUrl = "";
    
    if (proofValue && proofValue.length > 0) {
      const firstProof = proofValue[0];
      if (typeof firstProof === "string") {
        proofUrl = firstProof;
      } else {
        // Convert File to base64
        proofUrl = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(firstProof);
        });
      }
    }

    const payload: any = {
      cryptoId: form.watch("asset._id"),
      cryptoAmount: form.watch("amount"),
      networkId: form.watch("network._id"),
      proof: proofUrl
    };

    if (form.watch("accountDetails.bankId")) {
      payload.bankAccountId = form.watch("accountDetails.bankId");
    }
    
    if (form.watch("transactionPIN")) {
      payload.pin = form.watch("transactionPIN");
    }

    const response = await sellCrypto(payload);
    setTransactionData(response.data);
    popup.success("Transaction submitted successfully!");
    setStep("status");
  } catch (error: any) {
    popup.error(error?.response?.data?.message || "Transaction failed");
    console.error("Sell crypto error:", error);
  }
};
  const handleViewReceipt = async () => {
    setStep("receipt");
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 flex justify-center md:items-center h-full">
      <div className="w-full max-w-[370px]">
        <Form {...form}>
          {step === "details" && (
            <form
              onSubmit={initiateTransaction}
              className="space-y-4 md:space-y-6 w-full"
            >
              <div>
                <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight md:text-center">
                  Sell crypto
                </h1>
                <p className="text-content dark:text-foreground/70 text-sm md:text-base md:text-center">
                  Enter your details to Sell any asset.
                </p>
              </div>

               <FormField
                control={form.control}
                name="asset"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel
                      className="text-content dark:text-white/80 text-sm"
                      htmlFor="asset"
                    >
                      Choose Asset
                    </FormLabel>
                    <FormControl>
                      <Select
                        onValueChange={(value) => {
                           const selected = cryptos?.data.find((c) => c._id === value);
                           if (!selected) return;
                           
                           const rateData = rates?.data?.find((r) => r._id === selected._id);
                           const sellRate = rateData?.sellRate || selected.sellRate;


                           form.setValue("asset", {
                             _id: selected._id,
                             assetId: selected.assetId,
                             name: selected.name,
                             symbol: selected.symbol,
                             icon: selected.icon,
                             sellRate: sellRate,
                             buyRate: rateData?.buyRate || selected.buyRate
                           });

                           // Update current rate 
                           setCurrentRate(sellRate);
                        }}
                      >
                        <SelectTrigger className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded">
                          <SelectValue placeholder="Select asset" />
                        </SelectTrigger>
                        <SelectContent className="bg-form-input dark:bg-content">
                          {cryptos?.data.map((crypto) => (
                            <SelectItem key={crypto._id} value={crypto._id}>
                              <img src={crypto.icon} alt={crypto.name} className="w-6 h-6 inline mr-2" />
                              {crypto.name} ({crypto.symbol})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    {form.watch("asset._id") && cryptos?.data && (
                      <p className="text-xs text-content dark:text-foreground/70 mt-1">
                         MIN (${cryptos.data.find(c => c._id === form.watch("asset._id"))?.sellMinAmount}) - 
                         MAX (${cryptos.data.find(c  => c._id === form.watch("asset._id"))?.sellMaxAmount})
                      </p> 
                    )}
                    <p className="text-xs text-[#FFA500]">
                      Selecting wrong asset will result in asset loss!
                    </p>
                    <FormMessage />
                  </FormItem>
                )}
              />

           <FormField
           control={form.control}
           name="network"
          render={({ field }) => {
          const selectedAsset = cryptos?.data.find((c) => c._id === form.watch("asset._id"));
         const availableNetworks = selectedAsset?.networks || [];
    
        return (
         <FormItem className="-space-y-1 w-full">
           <FormLabel className="text-content dark:text-white/80 text-sm">
            Choose Network
          </FormLabel>
          <FormControl>
            <Select
              value={selectedNetworkId}
              onValueChange={(value) => {
                const selected = availableNetworks.find((n) => n._id === value);
               if (!selected) return;

              setSelectedNetworkId(value); 

              form.setValue("network", {
                _id: selected._id,
                networkId: selected.networkId,
                name: selected.name,
                code: selected.code,
                platformDepositAddress: selected.platformDepositAddress
              });
            }}
            disabled={!form.watch("asset._id")}
          >
            <SelectTrigger className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded">
              <SelectValue placeholder="Select network" />
            </SelectTrigger>
            <SelectContent className="bg-form-input dark:bg-content">
              {availableNetworks.map((network) => (
                <SelectItem key={network._id} value={network._id}>
                  {network.name} ({network.code})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormControl>
        {!form.watch("asset._id") && (
          <p className="text-xs text-muted-foreground mt-1">
            Please select an asset first
          </p>
        )}
        <p className="text-xs text-[#FFA500]">
          Selecting a wrong network will result in asset loss!
        </p>
        <FormMessage />
      </FormItem>
    );
  }}
/>
            

              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel
                      className="text-content dark:text-white/80 text-sm"
                      htmlFor="amount"
                    >
                      Amount
                    </FormLabel>
                    <FormControl>
                      <div>
                        <div className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded overflow-hidden flex items-center p-2">
                          <input
                            type="text"
                            value={dollarAmount}
                            onChange={async (e) => {
                              const value = e.target.value;
                              setDollarAmount(value);
                              form.setValue("amount", value);

                              // Calculate break down when amount changes 
                              if (value && form.watch("asset._id") && form.watch("network._id")) {
                                try {
                                 const breakdown = await calculateBreakdown({
                                  cryptoId: form.watch("asset._id"),
                                  cryptoAmount: value,
                                  tradeType: "sell",
                                  networkId: form.watch("network._id"),
                                 });

                                 setNairaAmount(breakdown.data.fiatAmount);
                                 form.setValue("price", breakdown.data.fiatAmount);
                                 setCurrentRate(breakdown.data.exchangeRate);
                                } catch (error) {
                                 console.error("Breakdown error:", error);
                                }
                              }
                            }}
                            className="h-full flex-1 w-full text-sm bg-none bg-transparent border-none outline-none outline-0 border-0 disabled:opacity-50 disabled:cursor-not-allowed text-primary placeholder:text-primary dark:placeholder:text-white/50 focus:ring-0 focus:border-none focus:outline-none"
                            placeholder="Enter dollar amount"
                          />
                          <div className="h-full aspect-square flex justify-center text-content dark:text-white/80 items-center">
                            $
                          </div>
                        </div>
                        <p className="text-content dark:text-white/80 text-sm">
                          Rate: $1 = ₦{currentRate.toLocaleString()}
                          {/* ${dollarAmount || "0"} =  ₦{nairaAmount.toLocaleString()} */}
                        </p>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              /> 

            <FormField
              control={form.control}
             name="price"
             render={({ field }) => (
            <FormItem className="-space-y-1 w-full">
            <FormLabel className="text-content dark:text-white/80 text-sm">
              Amount in Naira
           </FormLabel>
          <FormControl>
           <div className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded overflow-hidden flex items-center p-2">
            <input
              type="text"
              value={nairaAmount || ""}
              onChange={async (e) => {
              const value = e.target.value;
              const numValue = parseFloat(value) || 0;
              setNairaAmount(numValue);
              form.setValue("price", numValue);

              // Calculate dollar amount from naira
              if (numValue && currentRate > 0) {
                const dollarValue = (numValue / currentRate).toFixed(2);
                setDollarAmount(dollarValue);
                form.setValue("amount", dollarValue);
              }
            }}
            className="h-full flex-1 w-full text-sm bg-transparent border-none outline-none"
            placeholder="Enter naira amount"
          />
          <div className="h-full aspect-square flex justify-center text-content dark:text-white/80 items-center">
            ₦
          </div>
        </div>
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
           
              <SubmitButton
                loading={form.formState.isSubmitting}
                loadingText={"Processing"}
                text="Next"
              />
            </form>
          )}

          {step === "payoutDetails" && (
            <div className="space-y-4">
               <Button
                type="button"
                variant="ghost"
                onClick={() => setStep("details")}
                className="flex items-center gap-2 text-sm p-0 h-auto hover:bg-transparent">
                 <IoArrowBack className="text-lg" />
                 <span>Back</span>
              </Button>
              <div>
                <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight md:text-center">
                  Payout Details
                </h1>
                <p className="text-content dark:text-foreground/70 text-sm md:text-base md:text-center">
                 Select your bank account for payout 
                </p>
              </div>

              <form
                onSubmit={handlePayoutDetails}
                className="space-y-3 md:space-y-6 w-full"
              >
               <FormField 
                 control={form.control}
                 name="accountDetails.bankId"
                 render={({ field }) => (
                   <FormItem className="-space-y-1 w-full">
                    <FormLabel className="text-content dark:text-white/80 text-sm">
                      Select Bank Account
                    </FormLabel>
                    <FormControl>
                      <Select
                        value={field.value}
                        onValueChange={(value) => {
                          const selected = banks?.data?.find((b) => b._id === value);
                          if (!selected) return;

                          field.onChange(value);

                          form.setValue("accountDetails.bank", selected.bankName);
                          form.setValue("accountDetails.accountNumber", selected.accountNumber);
                          form.setValue("accountDetails.accountName", selected.accountName);
                        }}
                       >
                        <SelectTrigger className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded">
                         <SelectValue placeholder={isFetching ? "Loading..." : "Select bank account"} />
                        </SelectTrigger>
                        <SelectContent className="bg-form-input dark:bg-content max-h-[200px]">
                          {banks?.data?.map((bank) => (
                            <SelectItem key={bank._id} value={bank._id}>
                             {bank.bankName} - {bank.accountNumber}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                   </FormItem>
                 )}
               />

               {/* Displayed selected account details */}
               {form.watch("accountDetails.bankId") && (
                <div className="bg-form-input dark:bg-foreground/10 p-4 rounded-lg space-y-2">
                 <div className="grid grid-cols-2">
                   <p className="text-sm text-content dark:text-foreground/70">Bank</p>
                   <p className="text-sm text-foreground text-right">
                    {form.watch("accountDetails.bank")}
                   </p>
                 </div>
                 <div className="grid grid-cols-2">
                   <p className="text-sm text-content dark:text-foreground/70">Account Number</p>
                   <p className="text-sm text-foreground text-right">
                    {form.watch("accountDetails.accountNumber")}
                   </p>
                 </div>
                 <div className="grid grid-cols-2">
                   <p className="text-sm text-content dark:text-foreground/70">Account Name</p>
                   <p className="text-sm text-foreground text-right">
                    {form.watch("accountDetails.accountName")}
                   </p>
                 </div>
                </div>
               )}
              

                <SubmitButton
                  loading={false || form.formState.isSubmitting}
                  loadingText={"Processing..."}
                  text="Continue"
                />
              </form>
            </div>
          )}

          {step === "proof" && (
  <form
    onSubmit={handleProofSubmission}
    className="space-y-4 md:space-y-6 w-full"
  >
     <Button
      type="button"
      variant="ghost"
      onClick={() => setStep("payoutDetails")}
      className="flex items-center gap-2 text-sm p-0 h-auto hover:bg-transparent"
    >
      <IoArrowBack className="text-lg" />
      <span>Back</span>
    </Button>
    <div>
      <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight md:text-center">
        Sell crypto
      </h1>
      <p className="text-content dark:text-foreground/70 text-sm md:text-base md:text-center">
        Add your image proof here, 5 files max
      </p>
    </div>

    <FormField
      control={form.control}
      name="proof"
      render={({ field }) => (
        <FormItem className="-space-y-1 w-full">
          <FormControl>
            <MultiImageUpload
              value={field.value || []}
              onChange={field.onChange}
              maxImages={5}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />

    <SubmitButton
      loading={form.formState.isSubmitting}
      loadingText="Processing"
      text="Next"
    />
  </form>
)}

          {step === "transactionPIN" && (
            <div className="space-y-4">
                <Button
                type="button"
               variant="ghost"
               onClick={() => setStep("proof")}
               className="flex items-center gap-2 text-sm p-0 h-auto hover:bg-transparent">
                 <IoArrowBack className="text-lg" />
                 <span>Back</span>
            </Button>
              <div>
                <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight md:text-center">
                  Transaction PIN step
                </h1>
                <p className="text-content dark:text-foreground/70 text-sm md:text-base md:text-center">
                  Enter your pin to confirm transaction
                </p>
              </div>
              
              <form
                onSubmit={handlePINSubmission}
                className="space-y-3 md:space-y-6 w-full"
              >
                <FormField
                  control={form.control}
                  name="transactionPIN"
                  render={({ field }) => (
                    <FormItem className="-space-y-1 w-full">
                      <FormControl>
                        <OTPInput
                          id="transactionPIN"
                          onChange={field.onChange}
                          value={field.value}
                        />
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />
                <SubmitButton
                  loading={false}
                  loadingText={"Processing..."}
                  text="Confirm"
                />
              </form>
            </div>
          )}

         {step === "status" && transactionData &&  (
            <TransactionStatus 
              text={
                transactionData.status === "pending" 
                 ? "Transaction Pending!" 
                 : transactionData.status === "completed"
                 ? "Transaction Successful!"
                 : "Transaction Failed!"
              }
              subText={
                transactionData.status === "pending"
                 ? "Your transaction is being processed. You'll be notified once completed."
                 : transactionData.status === "completed"
                 ? `Your payment of ₦${transactionData.totalAmount?.toLocaleString()} will be sent to your bank immediately.`
                 : "Your transaction could not be completed. Please contact support."
              }
              status={
                transactionData.status === "pending" 
                ? "pending" 
                : transactionData.status === "completed"
                ? "successful"
                 : "failed"
              }
              displayReceipt={handleViewReceipt}
            />
         )}

          {step === "receipt" && transactionData &&  (
            <TransactionReceipt
              receipt_header={`${transactionData.cryptoAmount} ${transactionData.crypto.code}`}
              receipt_type="crypto"
             cryptoData={transactionData}
            />
          )}

          <TransactionSummary
            transaction_type="sell"
            form={form}
            processTransaction={processTransaction}
            setShowSummary={setShowSummary}
            showSummary={showSummary}
          />
        </Form>{" "}
      </div>
    </div>
  );
}

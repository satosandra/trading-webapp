"use client";

import React, { useEffect, useState, useCallback } from "react";
import { IoArrowBack } from "react-icons/io5";
import debounce from "lodash/debounce";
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
import { buyCryptoSchema } from "@/schemas/crypto";
import SubmitButton from "@/components/forms/submit-button";
import SelectDropdown from "@/components/forms/select-dropdown";
import TextInput from "@/components/forms/text-input";
import TransactionSummary from "@/components/dashboard/crypto/summary";
import MultiImageUpload from "@/components/forms/multiimage-uploader";
import OTPInput from "@/components/forms/otp-input";
import { Button } from "@/components/ui/button";
import { useBuyCrypto, useCryptoBreakdown } from "@/hooks/api/trades";
import { RiFolderUploadFill } from "react-icons/ri";
import { BiLoader } from "react-icons/bi";
import TransactionStatus from "@/components/dashboard/transaction/transaction-status";
import TransactionReceipt from "@/components/dashboard/transaction/transaction-receipt";
import { useFetchCrypto, } from "@/hooks/api/trades";
import { generateSignature, useUploadImages } from "@/hooks/api/upload";
import { popup } from "@/hooks/custom-toast";

interface UploadResponse {
  url: string;
  fileId: string;
}

export default function Page() {
  const [step, setStep] = useState<
    | "details"
    | "transactionPIN"
    | "status"
    | "confirmation"
    | "receipt"
  >("details");
  const [dollarAmount, setDollarAmount] = useState<string>("");
  const [nairaAmount, setNairaAmount] = useState<number>(0);
  const [currentRate, setCurrentRate] = useState<number>(0);
  const [coinToDollarRate, setCoinToDollarRate] = useState<number>(0);
  const [selectedNetworkId, setSelectedNetworkId] = useState<string>("");
  const [transactionData, setTransactionData] = useState<any>(null);
  const [showSummary, setShowSummary] = useState(false);
  const { mutateAsync: calculateBreakdown } = useCryptoBreakdown();
  const { isFetching, data: cryptos } = useFetchCrypto();
  const { mutateAsync: buyCrypto } = useBuyCrypto();
  

  // --- Proof Upload State ---
  const [proofImageUrls, setProofImageUrls] = useState<string[]>([]);
  const [proofUploadState, setProofUploadState] = useState({
    isUploading: false,
    uploadedCount: 0,
    totalImages: 0,
  });
  const [currentFileName, setCurrentFileName] = useState<string | null>(null);

  const form = useForm<z.infer<typeof buyCryptoSchema>>({
    resolver: zodResolver(buyCryptoSchema),
    defaultValues: {
      amount: "",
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
      walletAddress: "",
      transactionPIN: "",
    },
    mode: "onChange",
  });



  // Sync existing uploaded URLs on mount
  useEffect(() => {
    const existing = form.getValues("proof") || [];
    const urls = existing.filter((i): i is string => typeof i === "string");
    if (urls.length) setProofImageUrls(urls);
  }, [form]);

  // --- Upload Hook ---
  const onProofImageUpload = (data: UploadResponse) => {
    const imageUrl = data?.url;
    const fileName = currentFileName;
    if (!imageUrl || !fileName) {
      popup.error(`Failed to process upload for ${fileName || "file"}`);
      return;
    }

    setProofImageUrls((prev) => [...prev, imageUrl]);

    const currentProof = form.getValues("proof") || [];
    const newProof = currentProof.map((item: File | string) =>
      item instanceof File && item.name === fileName ? imageUrl : item
    );
    form.setValue("proof", newProof, { shouldValidate: true });

    setProofUploadState((prev) => {
      const newCount = prev.uploadedCount + 1;
      const isComplete = newCount >= prev.totalImages;
      if (isComplete) {
        popup.success("All proof images uploaded successfully!");
      }
      return {
        ...prev,
        uploadedCount: newCount,
        isUploading: !isComplete,
      };
    });
  };

  useEffect(() => {
  // Reset network selection when asset changes
  const subscription = form.watch((value, { name }) => {
    if (name === "asset" || name === "network") {
      setNairaAmount(0);
      setCurrentRate(0);
      setCoinToDollarRate(0);

      if (name === "asset") {
        setSelectedNetworkId("");
        form.setValue("network", {
          _id: "",
          networkId: "",
          name: "",
          code: "",
          platformDepositAddress: "",
        });
        form.setValue("amount", "");
      }
    }

    // Recalculate if amount exists 
    // const amount = form.watch("amount");
    // if (amount && form.watch("asset._id") && form.watch("network._id")) {
    //   calculateBreakdown({
    //     cryptoId: form.watch("asset._id"),
    //     cryptoAmount: amount,
    //     tradeType: "buy",
    //     networkId: form.watch("network._id"),
    //   }).then(breakdown => {
    //     setNairaAmount(breakdown.data.totalAmount);
    //     form.setValue("price", breakdown.data.totalAmount);
    //     setCurrentRate(breakdown.data.exchangeRate);

    //     const coinValue = parseFloat(amount) || 0;
    //     if (coinValue > 0) {
    //        setCoinToDollarRate(breakdown.data.fiatAmount / coinValue);
    //     }
    //   }).catch(console.error);
    // }
  });
  return () => subscription.unsubscribe();
}, [form, calculateBreakdown]);

  const { mutateAsync: uploadProof } = useUploadImages(onProofImageUpload);


  const uploadSingleProof = async (file: File) => {
    try {
      const signatureData = await generateSignature();

      if (
        !signatureData?.token ||
        !signatureData?.signature ||
        !signatureData?.expire
      ) {
        throw new Error("Failed to generate upload signature");
      }

      const { expire, signature, token } = signatureData;

      const formData = new FormData();
      formData.append("publicKey", process.env.NEXT_PUBLIC_IMAGEKIT_URL!);
      formData.append("file", file);
      formData.append("fileName", file.name);
      formData.append("token", token);
      formData.append("signature", signature);
      formData.append("expire", expire.toString());

      setCurrentFileName(file.name);
      await uploadProof(formData);
    } catch (error) {
      popup.error(`Failed to upload ${file.name}`);
      throw error;
    } finally {
      setCurrentFileName(null);
    }
  };

  const uploadProofImages = async () => {
    const proof = form.getValues("proof") || [];
    const filesToUpload = proof.filter((i): i is File => i instanceof File);

    if (filesToUpload.length === 0) {
      popup.error("No new images to upload");
      return;
    }

    if (proof.length < 1) {
      popup.error("Please select at least 1 proof image");
      return;
    }

    const totalSize = filesToUpload.reduce((sum, file) => sum + file.size, 0);
    const maxTotalSize = 50 * 1024 * 1024; // 50MB

    if (totalSize > maxTotalSize) {
      popup.error("Total file size exceeds 50MB. Please reduce file sizes.");
      return;
    }

    for (const file of filesToUpload) {
      if (file.size > 10 * 1024 * 1024) {
        popup.error(`${file.name} is too large. Max 10MB per image.`);
        return;
      }
      if (!file.type.startsWith("image/")) {
        popup.error(`${file.name} is not a valid image file.`);
        return;
      }
    }

    setProofUploadState({
      isUploading: true,
      uploadedCount: 0,
      totalImages: filesToUpload.length,
    });

    try {
      for (const file of filesToUpload) {
        await uploadSingleProof(file);
        await new Promise((resolve) => setTimeout(resolve, 300));
      }
    } catch (error) {
      console.error("Proof upload error:", error);
      popup.error("Upload failed. Please try again.");
    } finally {
      setProofUploadState((prev) => ({ ...prev, isUploading: false }));
    }
  };

  const handleFileChange = (items: (File | string)[]) => {
    const uniqueItems = Array.from(
      new Map(
        items.map((item) => [typeof item === "string" ? item : item.name, item])
      ).values()
    );
    form.setValue("proof", uniqueItems, { shouldValidate: true });
    const newUrls = uniqueItems.filter(
      (item): item is string => typeof item === "string"
    );
    setProofImageUrls(newUrls);
  };

  const initiateTransaction = async (e: React.FormEvent) => {
    e.preventDefault();
    setShowSummary(true);
  };

  const handleProofSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep("transactionPIN");
  };

  const processTransaction = () => {
    setShowSummary(false);
    setStep("transactionPIN");
  };

const handlePINSubmission = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const response = await buyCrypto({
      cryptoId: form.watch("asset._id"),
      cryptoAmount: form.watch("amount"),
      walletAddress: form.watch("walletAddress"),
      networkId: form.watch("network._id"),
      pin: form.watch("transactionPIN")
    });

    // Store response for receipt
    setTransactionData(response.data);

    popup.success("Transaction submitted successfully!");
    setStep("status");
  } catch (error: any) {
    popup.error(error?.response?.data?.message || "Transaction failed");
    console.error("Buy crypto error:", error);
  }
};

  const handleViewReceipt = async () => {
    setStep("receipt");
  };

const debouncedCalculateBreakdown = useCallback(
  debounce(async (amount: string, cryptoId: string, networkId: string) => {
    if (!amount || !cryptoId || !networkId) return;
    
    try {
      const breakdown = await calculateBreakdown({
        cryptoId,
        cryptoAmount: amount,
        tradeType: "buy",
        networkId,
      });

      setNairaAmount(breakdown.data.totalAmount);
      form.setValue("price", breakdown.data.totalAmount);
      setCurrentRate(breakdown.data.exchangeRate);
      
      const coinValue = parseFloat(amount) || 0;
      if (coinValue > 0) {
        setCoinToDollarRate(breakdown.data.fiatAmount / coinValue);
      }
    } catch (error) {
      console.error("Breakdown error:", error);
    }
  }, 500), 
  [calculateBreakdown, form]
);

  return (
    <div className="p-4 md:p-6 lg:p-8 flex justify-center md:items-center h-full">
      <div className="w-full max-w-[370px]">
        <Form {...form}>
          {/* === DETAILS STEP === */}
          {step === "details" && (
            <form
              onSubmit={initiateTransaction}
              className="space-y-4 md:space-y-6 w-full"
            >
              <div>
                <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight md:text-center">
                  Buy crypto
                </h1>
                <p className="text-content dark:text-foreground/70 text-sm md:text-base md:text-center">
                  Enter your details to buy any asset.
                </p>
              </div>

          <FormField
          control={form.control}
          name="asset"
         render={({ field }) => (
        <FormItem className="-space-y-1 w-full">
          <FormLabel className="text-content dark:text-white/80 text-sm">
            Choose Asset
          </FormLabel>
         <FormControl>
          <Select
            onValueChange={(value) => {
             const selected = cryptos?.data.find((c) => c._id === value);
              if (!selected) return;
              form.setValue("asset", {
                _id: selected._id,
                assetId: selected.assetId,
                name: selected.name,
                symbol: selected.symbol,
                icon: selected.icon,
                sellRate: selected.sellRate,
                buyRate: selected.buyRate
            });
          }}
        >
          <SelectTrigger className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded">
            <SelectValue placeholder="Select asset" />
          </SelectTrigger>
          <SelectContent className="bg-form-input dark:bg-content">
            {cryptos?.data.map((crypto) => (
              <SelectItem key={crypto._id} value={crypto._id}>
                <img
                  src={crypto.icon}
                  alt={crypto.name}
                  className="w-[40px] h-[40px] rounded-full mr-2 inline-block"
                />
                {crypto.name} ({crypto.symbol})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FormControl>

      {form.watch("asset._id") && cryptos?.data && (
        <p className="text-xs text-content dark:text-foreground/70 mt-1">
          MIN (${cryptos.data.find(c => c._id === form.watch("asset._id"))?.buyMinAmount}) - 
          MAX (${cryptos.data.find(c => c._id === form.watch("asset._id"))?.buyMaxAmount})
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
    // Get networks from the selected asset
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
        <p className="text-xs text-[#FFA500] mt-1">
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
      <FormLabel className="text-content dark:text-white/80 text-sm">
        Amount ({form.watch("asset").symbol})
      </FormLabel>
      <FormControl>
        <div>
          <div className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded overflow-hidden flex items-center p-2">
            <input
              type="text"
              value={field.value}
             onChange={(e) => {
             const value = e.target.value; 
             field.onChange(value);

            if (value && form.watch("asset._id") && form.watch("network._id")) {
             debouncedCalculateBreakdown(
             value,
              form.watch("asset._id"),
              form.watch("network._id")
            );
         }
        }}
              className="h-full flex-1 w-full text-sm bg-transparent border-none outline-none text-primary placeholder:text-primary dark:placeholder:text-white/50"
              placeholder="0.00"
            />
            <div className="h-full aspect-square flex justify-center text-content dark:text-white/80 items-center">
              {form.watch("asset").symbol}
            </div>
          </div>
          {/* <p className="text-content dark:text-white/80 text-sm mt-1">
            1 {form.watch("asset").symbol} = ${coinToDollarRate.toFixed(2)}
          </p> */}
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
        You Pay
      </FormLabel>
      <FormControl>
        <div className="space-y-2">
          <div className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded overflow-hidden flex items-center px-3">
            <span className="text-lg font-semibold text-foreground">
              ₦{nairaAmount.toLocaleString()}
            </span>
          </div>
          {currentRate > 0 && (
            <div className="flex justify-between text-xs text-content dark:text-foreground/70">
              <span>Rate: $1 = ₦{currentRate.toLocaleString()}</span>
              <span>≈ ${(nairaAmount / currentRate).toFixed(2)}</span>
            </div>
          )}
        </div>
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>

{/* <FormField
  control={form.control}
  name="price"
  render={({ field }) => (
    <FormItem className="-space-y-1 w-full">
      <FormLabel className="text-content dark:text-white/80 text-sm">
        Price
      </FormLabel>
      <FormControl>
        <div className="h-[45px] w-full bg-form-input dark:bg-white/10 grid grid-cols-2 rounded overflow-hidden items-center p-2">
          <div className="text-sm text-foreground">
            ₦{nairaAmount.toLocaleString()}
          </div>
          <div className="text-right text-content dark:text-foreground/70 text-sm">
            ${currentRate > 0 ? (nairaAmount / currentRate).toFixed(2) : "0.00"}
          </div>
        </div>
      </FormControl>
      <p className="text-content dark:text-white/80 text-sm mt-1">
        $1 = ₦{currentRate.toLocaleString()}
      </p>
      <FormMessage />
    </FormItem>
  )}
/> */}
              <FormField
                control={form.control}
                name="walletAddress"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel className="text-content dark:text-white/80 text-sm">
                      Your wallet address
                    </FormLabel>
                    <FormControl>
                      <TextInput type="text" id="walletAddress" {...field} />
                    </FormControl>
                    <p className="text-xs text-[#FFA500]">
                      wrong wallet address will result in asset loss!
                    </p>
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

          {/* === TRANSACTION PIN === */}
          {step === "transactionPIN" && (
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
                  Transaction PIN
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
                  loadingText="Processing..."
                  text="Confirm"
                />
              </form>
            </div>
          )}

          {/* === STATUS & RECEIPT === */}
          {step === "status" && (
            <TransactionStatus
              text="Payment received!"
              subText="Your payment has been received. Your BTC will be sent to your wallet immediately."
              status="successful"
              displayReceipt={handleViewReceipt}
            />
          )}

         {step === "receipt" && transactionData && (
           <TransactionReceipt
            receipt_header={`${transactionData.cryptoAmount} ${transactionData.crypto.code}`}
            receipt_type="crypto"
            cryptoData={transactionData}
        />
       )}

          <TransactionSummary
            transaction_type="buy"
            form={form}
            processTransaction={processTransaction}
            setShowSummary={setShowSummary}
            showSummary={showSummary}
          />
        </Form>
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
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
import { RiFolderUploadFill } from "react-icons/ri";
import { BiLoader } from "react-icons/bi";
import TransactionStatus from "@/components/dashboard/transaction/transaction-status";
import TransactionReceipt from "@/components/dashboard/transaction/transaction-receipt";
import { useFetchCrypto, useFetchCryptoNetworks } from "@/hooks/api/trades";
import { CryptoNetwork } from "@/types/trades";
import { generateSignature, useUploadImages } from "@/hooks/api/upload";
import { popup } from "@/hooks/custom-toast";

interface UploadResponse {
  url: string;
  fileId: string;
}

export default function Page() {
  const [step, setStep] = useState<
    | "details"
    | "proof"
    | "transactionPIN"
    | "status"
    | "confirmation"
    | "receipt"
  >("details");
  const [showSummary, setShowSummary] = useState(false);
  const { isFetching, data: cryptos } = useFetchCrypto();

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
      amount: undefined,
      asset: {
        id: "",
        icon: "",
        name: "",
        symbol: "",
      },
      network: {
        id: "",
        name: "",
        wallet_address: "",
      },
      price: undefined,
      walletAddress: "",
      proof: [],
      transactionPIN: "",
    },
    mode: "onChange",
  });

  const { data: networks, isLoading: isLoadingNetworks } =
    useFetchCryptoNetworks({
      id: form.watch("asset.id"),
    });

  // Reset network when asset changes
  useEffect(() => {
    const subscription = form.watch((value, { name }) => {
      if (name === "asset") {
        form.setValue("network", {
          id: "",
          name: "",
          wallet_address: "",
        });
      }
    });
    return () => subscription.unsubscribe();
  }, [form]);

  // Sync existing uploaded URLs on mount
  useEffect(() => {
    const existing = form.getValues("proof") || [];
    const urls = existing.filter((i): i is string => typeof i === "string");
    if (urls.length) setProofImageUrls(urls);
  }, [form]);

  // const assetOptions = cryptos?.data.map((crypto) => ({
  //   id: crypto.id.toString(),
  //   icon: crypto.icon,
  //   name: crypto.name,
  //   symbol: crypto.code,
  // }));

  const networkOptions = networks?.data?.map((network: CryptoNetwork) => ({
    id: network.id.toString(),
    label: network.name,
    value: network.id.toString(),
  }));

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
    setStep("proof");
  };

  const handlePINSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep("status");
  };

  const handleViewReceipt = async () => {
    setStep("receipt");
  };

  const currentlyUploading = proofUploadState.isUploading;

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
                      {/* <Select
                        value={field.value?.symbol}
                        onValueChange={(value) => {
                          const selected = assetOptions?.find(
                            (asset) => asset.symbol === value
                          );
                          if (!selected) return;
                          field.onChange(selected);
                        }}
                      >
                        <SelectTrigger className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded">
                          <SelectValue placeholder="Select asset" />
                        </SelectTrigger>
                        <SelectContent className="bg-form-input dark:bg-content">
                          {assetOptions?.map((asset, index) => (
                            <SelectItem
                              key={asset.id || index}
                              value={asset.symbol}
                            >
                              <img
                                src={asset.icon}
                                alt={asset.name}
                                className="w-[40px] h-[40px] rounded-full mr-2 inline-block"
                              />
                              {asset.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select> */}
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="network"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel className="text-content dark:text-white/80 text-sm">
                      Choose Network
                    </FormLabel>
                    <FormControl>
                      <SelectDropdown
                        data={networkOptions || []}
                        placeholder="Select network"
                        value={field.value?.id}
                        disabled={!form.watch("asset.id")}
                        onChange={(value) => {
                          const selected = networks?.data?.find(
                            (n: CryptoNetwork) => n.id.toString() === value
                          );
                          if (!selected) return;
                          field.onChange({
                            id: selected.id.toString(),
                            name: selected.name,
                            wallet_address: selected.wallet_address,
                          });
                        }}
                      />
                    </FormControl>
                    {!form.watch("asset.id") && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Please select an asset first
                      </p>
                    )}
                    <p className="text-xs text-[#FFA500] mt-1">
                      Selecting a wrong network will result in asset loss!
                    </p>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel className="text-content dark:text-white/80 text-sm">
                      Amount
                    </FormLabel>
                    <FormControl>
                      <div className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded overflow-hidden flex items-center p-2">
                        <input
                          type="text"
                          className="h-full flex-1 w-full text-sm bg-transparent border-none outline-none text-primary placeholder:text-primary dark:placeholder:text-white/50"
                          placeholder=""
                          id="amount"
                          {...field}
                        />
                        <div className="h-full aspect-square flex justify-center text-content dark:text-white/80 items-center">
                          {form.watch("asset").symbol}
                        </div>
                      </div>
                    </FormControl>
                    <p className="text-content dark:text-white/80 text-sm">
                      1 {form.watch("asset").symbol} = $120,092.34
                    </p>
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
                      Price
                    </FormLabel>
                    <FormControl>
                      <div className="h-[45px] w-full bg-form-input dark:bg-white/10 grid grid-cols-2 rounded overflow-hidden items-center p-2">
                        <div className="text-sm text-foreground">
                          ₦ 22,082,762.62
                        </div>
                        <div className="text-right text-content dark:text-foreground/70 text-sm">
                          $14,404.81
                        </div>
                      </div>
                    </FormControl>
                    <p className="text-content dark:text-white/80 text-sm">
                      1 USD = ₦ 1,533.40
                    </p>
                    <FormMessage />
                  </FormItem>
                )}
              />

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

          {/* === PROOF STEP === */}
          {step === "proof" && (
            <form
              onSubmit={handleProofSubmission}
              className="space-y-4 md:space-y-6 w-full"
            >
              <div>
                <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight md:text-center">
                  Buy crypto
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
                        onChange={(items) => {
                          field.onChange(items);
                          handleFileChange(items);
                        }}
                        maxImages={5}
                        disabled={currentlyUploading}
                      />
                    </FormControl>

                    {/* Progress Bar */}
                    {currentlyUploading && (
                      <div className="mt-4 p-4 bg-primary/10 border border-primary rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <BiLoader className="animate-spin text-primary" />
                          <span className="text-primary font-medium">
                            Uploading Proof Images...
                          </span>
                        </div>
                        <div className="w-full bg-primary/30 rounded-full h-2">
                          <div
                            className="bg-primary/70 h-2 rounded-full transition-all duration-300"
                            style={{
                              width: `${
                                (proofUploadState.uploadedCount /
                                  proofUploadState.totalImages) *
                                100
                              }%`,
                            }}
                          />
                        </div>
                        <p className="text-sm text-primary mt-1">
                          {proofUploadState.uploadedCount} of{" "}
                          {proofUploadState.totalImages} uploaded
                        </p>
                      </div>
                    )}

                    <FormMessage />

                    <p className="text-sm text-muted-foreground mt-2">
                      {field.value?.length || 0}/5 images selected
                      {proofImageUrls.length > 0 && (
                        <span className="text-green-600 ml-2">
                          • {proofImageUrls.length} uploaded
                        </span>
                      )}
                    </p>

                    {field.value && field.value.length > 0 && (
                      <div className="flex items-center gap-2 mt-4">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={uploadProofImages}
                          disabled={
                            currentlyUploading ||
                            field.value.every(
                              (item: File | string) => typeof item === "string"
                            )
                          }
                          className="rounded-full h-[45px] w-full bg-faded-yellow"
                        >
                          {currentlyUploading ? (
                            <>
                              <BiLoader className="animate-spin mr-2" />
                              Uploading {proofUploadState.uploadedCount}/
                              {proofUploadState.totalImages}
                            </>
                          ) : (
                            <>
                              <RiFolderUploadFill className="mr-2" /> Upload
                            </>
                          )}
                        </Button>
                      </div>
                    )}

                    {proofImageUrls.length >= (field.value?.length ?? 0) &&
                      proofImageUrls.length > 0 && (
                        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                          <p className="text-green-700 font-medium text-sm">
                            All proof images uploaded! You can proceed.
                          </p>
                        </div>
                      )}
                  </FormItem>
                )}
              />

              <SubmitButton
                loading={form.formState.isSubmitting}
                loadingText="Processing"
                text="Next"
                disabled={
                  !form.watch("proof")?.length ||
                  proofImageUrls.length < form.watch("proof")?.length
                }
              />
            </form>
          )}

          {/* === TRANSACTION PIN === */}
          {step === "transactionPIN" && (
            <div className="space-y-4">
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

          {step === "receipt" && (
            <TransactionReceipt
              receipt_header="0.1924 BITCOIN"
              receipt_type="crypto"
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

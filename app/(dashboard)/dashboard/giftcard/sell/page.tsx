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
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { sellGiftcardSchema } from "@/schemas/giftcard";
import { ChevronLeft } from "lucide-react";
import SubmitButton from "@/components/forms/submit-button";
import TextInput from "@/components/forms/text-input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import SelectDropdown from "@/components/forms/select-dropdown";
import GiftcardTransactionSummary from "@/components/dashboard/giftcard/summary";
import {
  useGetGiftcardCategories,
  useGiftcardBreakdown,
  useGiftcardTrade,
  useGetGiftcardsByType,
} from "@/hooks/api/trades";
import { useUploadToImageKit } from "@/hooks/api/general";
import MultiImageUpload from "@/components/forms/multiimage-uploader";
import OTPInput from "@/components/forms/otp-input";
import TransactionStatus from "@/components/dashboard/transaction/transaction-status";
import TransactionReceipt from "@/components/dashboard/transaction/transaction-receipt";
import { popup } from "@/hooks/custom-toast";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Page() {
  const router = useRouter();
     const [step, setStep] = useState<
    | "details"
    | "payoutDetails"
    | "proof"
    | "transactionPIN"
    | "status"
    | "confirmation"
    | "receipt"
  >("details");

  const form = useForm<z.infer<typeof sellGiftcardSchema>>({
    resolver: zodResolver(sellGiftcardSchema),
    defaultValues: {
      category: { id: "", name: "" },
      country: { flag: "", id: "", name: "" },
      provider: { id: "", name: "", logo: "" },
      amount: "",
      quantity: 1,
      type: "physical",
      comment: "",
      transactionPIN: "",
    },
    mode: "onChange",
  });

  const selectedProviderId = form.watch("provider")?.id;
  const selectedCountryId = form.watch("country")?.id;

  const [showSummary, setShowSummary] = useState(false);
  const [giftcardData, setGiftcardData] = useState<any>(null);
  const [breakdown, setBreakdown] = useState<any>(null);
  const [loadingBreakdown, setLoadingBreakdown] = useState(false);
  const [uploadedUrls, setUploadedUrls] = useState<string[]>([]);

  const { data: categoriesData, isPending: loadingCategories } =
    useGetGiftcardCategories("sell");
  const breakdownMutation = useGiftcardBreakdown();
  const tradeMutation = useGiftcardTrade();
  const uploadMutation = useUploadToImageKit();

  const providerOptions = React.useMemo(() => {
    if (!categoriesData?.data) return [];
    return categoriesData.data.map((category: any) => ({
      id: category._id,
      name: category.name,
      logo: category.icon,
    }));
  }, [categoriesData]);

  const countryOptions = React.useMemo(() => {
    if (!categoriesData?.data || !selectedProviderId) return [];
    const selectedCategory = categoriesData.data.find(
      (c: any) => c._id === selectedProviderId
    );
    if (!selectedCategory) return [];
    return (selectedCategory.countries || []).map((country: any) => ({
      id: country._id,
      name: country.name,
      flag: country.flag,
      iso2: country.iso2 || "",
      currency: country.currency || "USD",
    }));
  }, [categoriesData, selectedProviderId]);

  const { data: giftcardsData, isPending: loadingGiftcards } =
    useGetGiftcardsByType("sell", selectedCountryId, selectedProviderId);

  const selectedCard = giftcardsData?.data?.find(
    (c: any) => c._id === form.watch("category")?.id
  );

  const currencyCode =
    countryOptions.find((c) => c.id === form.watch("country")?.id)
      ?.currency || "USD";

  const fetchBreakdown = async (categoryId: string) => {
    const quantity = form.watch("quantity") || 1;
    const amount = form.watch("amount");
    const amountToUse = amount ? parseFloat(amount) : 1;
    if (!categoryId) return;

    setLoadingBreakdown(true);
    try {
      const result = await breakdownMutation.mutateAsync({
        giftCardId: categoryId,
        quantity: quantity.toString(),
        amount: amountToUse,
        tradeType: "sell",
      });
      const data = result.data ?? result.data;
      setBreakdown(data);
      form.setValue("breakdown", data);
    } catch (error: any) {
      const message = error?.response?.data?.message || "Failed to get rate. Please try again.";
      popup.error(message);
    } finally {
      setLoadingBreakdown(false);
    }
  };

  const initiateTransaction = async (e: React.FormEvent) => {
    e.preventDefault();

    const amountVal = parseFloat(form.getValues("amount"));
    if (selectedCard && (amountVal < selectedCard.sellMinAmount || amountVal > selectedCard.sellMaxAmount)) {
      popup.error(`Amount must be between. $${selectedCard.sellMinAmount} and $${selectedCard.sellMaxAmount}`);
      return;
    }

    if (!breakdown) {
      popup.error("Please select a giftcard product to get the rate first");
      return;
    }
    setShowSummary(true);
  };

  const processTransaction = () => {
    setShowSummary(false);
    setStep("proof");
  };

  const handleProofSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep("transactionPIN");
  };

  const handlePINSubmission = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const formData = form.getValues();

    try {
      const allUrls = [
        ...uploadedUrls,
        ...((formData.proof || []).filter(  
          (item: any): item is string => typeof item === "string"
        )),
      ];

      const result = await tradeMutation.mutateAsync({
        giftCardId: formData.category.id,
        amount: formData.amount,
        quantity: formData.quantity.toString(),
        cardType: formData.type,
        cards: allUrls,
        pin: formData.transactionPIN,
        comment: formData.comment || "",
        //bankAccountId: "",
      });

      setGiftcardData(result);
      setStep("status");
    } catch (error: any) {
      popup.error(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to submit giftcard. Please try again."
      );
    }
  };

  const handleViewReceipt = async () => {
    setStep("receipt");
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 flex justify-center md:items-center h-full">
      <div className="w-full max-w-[370px]">
        <Form {...form}>
          {/* ─── DETAILS STEP ─── */}
          {step === "details" && (
            <form
              onSubmit={initiateTransaction}
              className="space-y-4 md:space-y-6 w-full"
            >
              <button
                type="button"
                onClick={() => router.back()}
                className="flex items-center gap-1 text-content dark:text-foreground/70 text-sm"
              >
                <ChevronLeft className="h-4 w-4" /> Go back
              </button>

              <div>
                <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight md:text-center">
                  Sell giftcard
                </h1>
                <p className="text-content dark:text-foreground/70 text-sm md:text-base md:text-center">
                  Enter your details to sell any giftcard
                </p>
              </div>

              {/* 1. Giftcard Category */}
              <FormField
                control={form.control}
                name="provider"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel className="text-content dark:text-white/80 text-sm">
                      Giftcard Category
                    </FormLabel>
                    <FormControl>
                      <Select
                        onValueChange={(value) => {
                          const selected = providerOptions.find(
                            (p) => p.id === value
                          );
                          if (!selected) return;
                          form.setValue("provider", selected);
                          form.setValue("country", { flag: "", id: "", name: "" });
                          form.setValue("category", { id: "", name: "" });
                          setBreakdown(null);
                        }}
                      >
                        <SelectTrigger className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded">
                          <SelectValue
                            placeholder={
                              loadingCategories ? "Loading..." : "Select category"
                            }
                          />
                        </SelectTrigger>
                        <SelectContent className="bg-form-input dark:bg-content">
                          {providerOptions?.map((provider, index) => (
                            <SelectItem key={provider.id || index} value={provider.id}>
                              <div className="flex items-center gap-2">
                                {provider.logo &&
                                (provider.logo.startsWith("http") ||
                                  provider.logo.startsWith("/")) ? (
                                  <img
                                    src={provider.logo}
                                    alt={provider.name}
                                    className="w-7 h-7 rounded-xl"
                                  />
                                ) : (
                                  <div className="w-7 h-7 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center flex-shrink-0">
                                    <span className="text-xs font-bold">
                                      {provider.name.charAt(0)}
                                    </span>
                                  </div>
                                )}
                                <span>{provider.name}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* 2. Giftcard Country */}
              <FormField
                control={form.control}
                name="country"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel className="text-content dark:text-white/80 text-sm">
                      Giftcard Country
                    </FormLabel>
                    <FormControl>
                      <Select
                        disabled={!selectedProviderId}
                        onValueChange={(value) => {
                          const selected = countryOptions.find(
                            (c) => c.id === value
                          );
                          if (!selected) return;
                          form.setValue("country", selected);
                          form.setValue("category", { id: "", name: "" });
                          setBreakdown(null);
                        }}
                      >
                        <SelectTrigger className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded">
                          <SelectValue
                            placeholder={
                              !selectedProviderId
                                ? "Select category first"
                                : "Select country"
                            }
                          />
                        </SelectTrigger>
                        <SelectContent className="bg-form-input dark:bg-content">
                          {countryOptions?.map((country, index) => (
                            <SelectItem key={country.id || index} value={country.id}>
                              <div className="flex items-center gap-2">
                                <img
                                  src={country.flag}
                                  alt={country.name}
                                  className="w-5 h-4 object-cover flex-shrink-0"
                                />
                                <span>{country.name}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* 3. Giftcard Product */}
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel className="text-content dark:text-white/80 text-sm">
                      Giftcard Product
                    </FormLabel>
                    <FormControl>
                      <div className="space-y-1">
                        <SelectDropdown
                          id="category"
                          data={
                            giftcardsData?.data?.map((card: any) => ({
                              id: card._id,
                              label: card.name,
                              value: card._id,
                            })) || []
                          }
                          placeholder={
                            !selectedCountryId
                              ? "Select country first"
                              : loadingGiftcards
                              ? "Loading..."
                              : "Select product"
                          }
                          value={field.value?.id}
                          onChange={(value) => {
                            const selected = giftcardsData?.data?.find(
                              (card: any) => card._id === value
                            );
                            if (selected) {
                              field.onChange({ id: selected._id, name: selected.name });
                              fetchBreakdown(selected._id);
                            }
                          }}
                        />
                        {/* Rate display after product selected */}
                        {loadingBreakdown && (
                          <p className="text-xs text-content dark:text-foreground/70">
                            Getting rate...
                          </p>
                        )}
                        {breakdown && !loadingBreakdown && (
                          <p className="text-xs text-content dark:text-foreground/70">
                            Rate: 1 {currencyCode} = ₦{Number(breakdown.exchangeRate || breakdown.rate || 0).toLocaleString()}
                          </p>
                        )}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* 4. Type */}
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel className="text-content dark:text-white/80 text-sm">
                      Type
                    </FormLabel>
                    <FormControl>
                      <SelectDropdown
                        id="type"
                        data={[
                          { id: 1, label: "Physical", value: "physical" },
                          { id: 2, label: "E-code", value: "ecode" },
                        ]}
                        placeholder="Select type"
                        value={field.value}
                        onChange={field.onChange}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* 5. Amount */}
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel className="text-content dark:text-white/80 text-sm">
                      Amount ($)
                    </FormLabel>
                    <FormControl>
                      <TextInput
                        type="number"
                        id="amount"
                        placeholder="Enter amount"
                        {...field}
                        onChange={(e) => {
                          field.onChange(e);
                          const val = parseFloat(e.target.value);
                          if (selectedCard && val >= selectedCard.sellMinAmount && val <= selectedCard.sellMaxAmount) {
                            const catId = form.watch("category")?.id;
                            if (catId) fetchBreakdown(catId);
                          }
                        }}
                      />
                    </FormControl>
                     {selectedCard && (
                      <p className={cn(
                        "text-xs mt-1",
                        form.watch("amount") && (
                          parseFloat(form.watch("amount")) < selectedCard.sellMinAmount || 
                          parseFloat(form.watch("amount")) > selectedCard.sellMaxAmount
                        )
                         ? "text-red-500"
                         : "text-content dark:text-foreground/70"
                      )}>
                       Range: ${selectedCard.sellMinAmount.toLocaleString()} - ${selectedCard.sellMaxAmount.toLocaleString()}    
                      </p>
                     )}
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* 6. Quantity */}
              <FormField
                control={form.control}
                name="quantity"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel className="text-content dark:text-white/80 text-sm">
                      Quantity
                    </FormLabel>
                    <FormControl>
                      <TextInput
                        type="number"
                        id="quantity"
                        {...field}
                        onChange={(e) => {
                          field.onChange(e);
                          const catId = form.watch("category")?.id;
                          if (catId) fetchBreakdown(catId);
                        }}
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

          {/* ─── PROOF STEP ─── */}
          {step === "proof" && (
            <form
              onSubmit={handleProofSubmission}
              className="space-y-4 md:space-y-6 w-full"
            >
              <button
                type="button"
                onClick={() => setStep("details")}
                className="flex items-center gap-1 text-content dark:text-foreground/70 text-sm"
              >
                <ChevronLeft className="h-4 w-4" /> Go back
              </button>

              <div>
                <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight md:text-center">
                  Upload Card Images
                </h1>
                <p className="text-content dark:text-foreground/70 text-sm md:text-base md:text-center">
                  Upload your card images here, 10 files max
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
                        onChange={async (files) => {
                          field.onChange(files);
                          // Upload new File objects immediately
                          const newFiles = files.filter(
                            (f): f is File => f instanceof File
                          );
                          if (newFiles.length > 0) {
                            try {
                              const urls = await uploadMutation.mutateAsync(newFiles);
                              setUploadedUrls((prev) => [...prev, ...urls]);
                              // Replace File objects with uploaded URLs in form
                              const existingUrls = files.filter(
                                (f): f is string => typeof f === "string"
                              );
                              field.onChange([...existingUrls, ...urls]);
                            } catch {
                              popup.error("Image upload failed. Please try again.");
                            }
                          }
                        }}
                        maxImages={10}
                      />
                    </FormControl>
                    {uploadMutation.isPending && (
                      <p className="text-xs text-content dark:text-foreground/70 mt-1">
                        Uploading images...
                      </p>
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />

              <SubmitButton
                loading={uploadMutation.isPending}
                loadingText="Uploading..."
                text="Next"
              />
            </form>
          )}

          {/* ─── PIN STEP ─── */}
          {step === "transactionPIN" && (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => setStep("proof")}
                className="flex items-center gap-1 text-content dark:text-foreground/70 text-sm"
              >
                <ChevronLeft className="h-4 w-4" /> Go back
              </button>

              <div>
                <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight md:text-center">
                  Transaction PIN
                </h1>
                <p className="text-content dark:text-foreground/70 text-sm md:text-base md:text-center">
                  Enter your pin to confirm transaction
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handlePINSubmission();
                }}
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
                  loading={tradeMutation.isPending}
                  loadingText="Processing..."
                  text="Confirm"
                />
              </form>
            </div>
          )}

          {/* ─── STATUS STEP ─── */}
          {step === "status" && (
            <TransactionStatus
              text={
                giftcardData?.data?.transaction?.status === "pending"
                  ? "Card Submitted!"
                  : "Card received!"
              }
              subText={
                giftcardData?.data?.transaction?.status === "pending"
                  ? "Your card has been submitted for review. You'll be notified once it's approved."
                  : "Your card has been received. Your payment will be sent to your bank immediately."
              }
              status={
                giftcardData?.data?.transaction?.status === "pending"
                  ? "pending"
                  : "successful"
              }
              displayReceipt={handleViewReceipt}
            />
          )}

          {/* ─── RECEIPT STEP ─── */}
          {step === "receipt" && (
            <TransactionReceipt
              receipt_header={`${form.watch("provider")?.name || "Giftcard"} - ${form.watch("country")?.name || ""}`}
              receipt_type="giftcard"
              giftcardData={giftcardData}
              formValues={form.getValues()}
            />
          )}
        </Form>

        <GiftcardTransactionSummary
          transaction_type="sell"
          form={form}
          processTransaction={processTransaction}
          setShowSummary={setShowSummary}
          showSummary={showSummary}
          currencyCode={currencyCode}
        />
      </div>
    </div>
  );
}
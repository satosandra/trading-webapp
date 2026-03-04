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
import { IoArrowBack } from "react-icons/io5";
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
import Image from "next/image";
import GiftcardTransactionSummary from "@/components/dashboard/giftcard/summary";
import {
  useGetGiftcardCategories,
  useGiftcardBreakdown,
  useGiftcardTrade,
  useGetGiftcardsByType,
} from "@/hooks/api/trades";
import { useGetUserBankAccounts } from "@/hooks/api/bankAccounts";
import { useUploadToImageKit } from "@/hooks/api/general";
import MultiImageUpload from "@/components/forms/multiimage-uploader";
import { Button } from "@/components/ui/button";
import { RiFolderUploadFill } from "react-icons/ri";
import OTPInput from "@/components/forms/otp-input";
import TransactionStatus from "@/components/dashboard/transaction/transaction-status";
import TransactionReceipt from "@/components/dashboard/transaction/transaction-receipt";
import { popup } from "@/hooks/custom-toast";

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

  const form = useForm<z.infer<typeof sellGiftcardSchema>>({
    resolver: zodResolver(sellGiftcardSchema),
    defaultValues: {
      category: {
        id: "",
        name: "",
      },
      country: {
        flag: "",
        id: "",
        name: "",
      },
      provider: {
        id: "",
        name: "",
        logo: "",
      },
      amount: "",
      quantity: 1,
      type: "physical",
      bankAccountId: "",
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

  const { data: categoriesData, isPending: loadingCategories } = useGetGiftcardCategories("sell");
  const { data: bankAccounts, isPending: loadingBankAccounts } = useGetUserBankAccounts();
  const breakdownMutation = useGiftcardBreakdown();
  const tradeMutation = useGiftcardTrade();
  const uploadMutation = useUploadToImageKit();

  // Derive provider/category options from categories response
  const providerOptions = React.useMemo(() => {
    if (!categoriesData?.data) return [];
    return categoriesData.data.map((category) => ({
      id: category._id,
      name: category.name,
      logo: category.icon,
    }));
  }, [categoriesData]);

  // Derive country options from the selected provider's embedded countries
  const countryOptions = React.useMemo(() => {
    if (!categoriesData?.data || !selectedProviderId) return [];
    const selectedCategory = categoriesData.data.find(
      (c) => c._id === selectedProviderId
    );
    if (!selectedCategory) return [];
    return selectedCategory.countries.map((country) => ({
      id: country._id,
      name: country.name,
      flag: country.flag,
      iso2: country.iso2,
    }));
  }, [categoriesData, selectedProviderId]);

  const { data: giftcardsData, isPending: loadingGiftcards } =
    useGetGiftcardsByType("sell", selectedCountryId, selectedProviderId);

  const fetchBreakdown = async () => {
    const quantity = form.watch("quantity");
    const amount = form.watch("amount");
    const categoryId = form.watch("category")?.id;

    if (!quantity || !amount || !categoryId) return;

    setLoadingBreakdown(true);
    try {
      const result = await breakdownMutation.mutateAsync({
        giftCardId: categoryId,
        quantity: quantity.toString(),
        amount: parseFloat(amount),
        tradeType: "sell",
      });
      console.log("Breakdown result:", result);
      setBreakdown(result.data);
      form.setValue("breakdown", result.data);
    } catch (error) {
      console.error("Breakdown Error:", error);
    } finally {
      setLoadingBreakdown(false);
    }
  };

  const initiateTransaction = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!breakdown) {
      popup.error("Please get the rate first by clicking 'Get Rate' button");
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
      const existingUrls = formData.proof.filter(
        (item): item is string => typeof item === "string"
      );
      const newFiles = formData.proof.filter(
        (item): item is File => item instanceof File
      );

      let newUploadedUrls: string[] = [];
      if (newFiles.length > 0) {
        newUploadedUrls = await uploadMutation.mutateAsync(newFiles);
      }

      const uploadedImageUrls = [...existingUrls, ...newUploadedUrls];

      const result = await tradeMutation.mutateAsync({
        giftCardId: formData.category.id,
        amount: formData.amount,
        quantity: formData.quantity.toString(),
        cardType: formData.type,
        cards: uploadedImageUrls,
        pin: formData.transactionPIN,
        comment: formData.comment || "",
        bankAccountId: formData.bankAccountId || "",
      });

      console.log("Trade Result:", result);
      setGiftcardData(result);
      setStep("status");
    } catch (error: any) {
      console.error("Trade submission error:", error);
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "Failed to submit giftcard. Please try again.";
      popup.error(errorMessage);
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
                  Sell giftcard
                </h1>
                <p className="text-content dark:text-foreground/70 text-sm md:text-base md:text-center">
                  Enter your details to sell any giftcard
                </p>
              </div>

              {/* STEP 1: Choose Provider first */}
              <FormField
                control={form.control}
                name="provider"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel
                      className="text-content dark:text-white/80 text-sm"
                      htmlFor="provider"
                    >
                      Choose Provider
                    </FormLabel>
                    <FormControl>
                      <Select
                        onValueChange={(value) => {
                          const selected = providerOptions.find(
                            (provider) => provider.id === value
                          );
                          if (!selected) return;
                          form.setValue("provider", selected);
                          // Reset country and category when provider changes
                          form.setValue("country", { flag: "", id: "", name: "" });
                          form.setValue("category", { id: "", name: "" });
                        }}
                      >
                        <SelectTrigger className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded">
                          <SelectValue
                            placeholder={
                              loadingCategories ? "Loading..." : "Select provider"
                            }
                          />
                        </SelectTrigger>
                        <SelectContent className="bg-form-input dark:bg-content">
                          {providerOptions?.map((provider, index) => (
                            <SelectItem
                              key={provider.id || index}
                              value={provider.id}
                            >
                              {provider.logo &&
                              (provider.logo.startsWith("http") ||
                                provider.logo.startsWith("/")) ? (
                                <Image
                                  src={provider.logo}
                                  alt={provider.name}
                                  className="w-[40px] h-[40px] mr-2 inline-block"
                                  height={40}
                                  width={40}
                                />
                              ) : (
                                <div className="w-[40px] h-[40px] mr-2 inline-block bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                                  <span className="text-2xl">
                                    {provider.logo || provider.name.charAt(0)}
                                  </span>
                                </div>
                              )}
                              {provider.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* STEP 2: Choose Country (filtered from selected provider's countries) */}
              <FormField
                control={form.control}
                name="country"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel
                      className="text-content dark:text-white/80 text-sm"
                      htmlFor="country"
                    >
                      Choose Country
                    </FormLabel>
                    <FormControl>
                      <Select
                        disabled={!selectedProviderId}
                        onValueChange={(value) => {
                          const selected = countryOptions.find(
                            (country) => country.id === value
                          );
                          if (!selected) return;
                          form.setValue("country", selected);
                          // Reset category when country changes
                          form.setValue("category", { id: "", name: "" });
                        }}
                      >
                        <SelectTrigger className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded">
                          <SelectValue
                            placeholder={
                              !selectedProviderId
                                ? "Select provider first"
                                : "Select country"
                            }
                          />
                        </SelectTrigger>
                        <SelectContent className="bg-form-input dark:bg-content">
                          {countryOptions?.map((country, index) => (
                            <SelectItem key={country.id || index} value={country.id}>
                              <img
                                src={country.flag}
                                alt={country.name}
                                className="w-5 h-4 inline-block mr-2"
                              />
                              {country.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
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
                      Amount (USD)
                    </FormLabel>
                    <FormControl>
                      <TextInput type="text" id="amount" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel
                      className="text-content dark:text-white/80 text-sm"
                      htmlFor="type"
                    >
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
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* STEP 3: Category (filtered by country + provider) */}
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel
                      className="text-content dark:text-white/80 text-sm"
                      htmlFor="category"
                    >
                      Category
                    </FormLabel>
                    <FormControl>
                      <div className="space-y-2">
                        <SelectDropdown
                          id="category"
                          data={
                            giftcardsData?.data?.map((card) => ({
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
                              : "Select category"
                          }
                          value={field.value?.id}
                          onChange={(value) => {
                            const selected = giftcardsData?.data?.find(
                              (card) => card._id === value
                            );
                            if (selected) {
                              field.onChange({
                                id: selected._id,
                                name: selected.name,
                              });
                            }
                          }}
                        />
                        {field.value?.id && giftcardsData?.data && (
                          <p className="text-xs text-foreground mt-1">
                            MIN ($
                            {giftcardsData.data.find(
                              (c) => c._id === field.value.id
                            )?.sellMinAmount}
                            ) - MAX ($
                            {giftcardsData.data.find(
                              (c) => c._id === field.value.id
                            )?.sellMaxAmount}
                            )
                          </p>
                        )}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="bankAccountId"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel
                      className="text-content dark:text-white/80 text-sm"
                      htmlFor="bankAccountId"
                    >
                      Bank Account
                    </FormLabel>
                    <FormControl>
                      <SelectDropdown
                        id="bankAccountId"
                        data={
                          bankAccounts?.data?.map((account) => ({
                            id: account._id,
                            label: `${account.bankName} - ${account.accountNumber}`,
                            value: account._id,
                          })) || []
                        }
                        placeholder={
                          loadingBankAccounts
                            ? "Loading..."
                            : "Select bank account"
                        }
                        value={field.value}
                        onChange={field.onChange}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="quantity"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel
                      className="text-content dark:text-white/80 text-sm"
                      htmlFor="quantity"
                    >
                      Quantity
                    </FormLabel>
                    <FormControl>
                      <div className="space-y-2">
                        <div className="flex gap-2">
                          <TextInput
                            type="number"
                            id="quantity"
                            {...field}
                            className="flex-1"
                          />
                          <Button
                            type="button"
                            onClick={fetchBreakdown}
                            disabled={
                              loadingBreakdown ||
                              !form.watch("amount") ||
                              !form.watch("category")?.id
                            }
                            className="h-[45px] px-4"
                          >
                            {loadingBreakdown ? "Loading..." : "Get Rate"}
                          </Button>
                        </div>
                        {breakdown && (
                          <p className="text-xs text-foreground mt-1">
                            $1 = ₦ {breakdown.rate?.toLocaleString() || "0"}
                          </p>
                        )}
                      </div>
                    </FormControl>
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

          {step === "proof" && (
            <form
              onSubmit={handleProofSubmission}
              className="space-y-4 md:space-y-6 w-full"
            >
              <Button
                type="button"
                variant="ghost"
                onClick={() => setStep("details")}
                className="flex items-center gap-2 text-sm p-0 h-auto hover:bg-transparent self-start"
              >
                <IoArrowBack className="text-lg" />
                <span>Back</span>
              </Button>
              <div>
                <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight md:text-center">
                  Sell giftcard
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
              <div className="space-y-3">
                <Button
                  variant={"outline"}
                  className="rounded-full h-[45px] w-full bg-faded-yellow cursor-pointer"
                >
                  <RiFolderUploadFill /> Upload
                </Button>
                <SubmitButton
                  loading={form.formState.isSubmitting}
                  loadingText={"Processing"}
                  text="Next"
                />
              </div>
            </form>
          )}

          {step === "transactionPIN" && (
            <div>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setStep("proof")}
                className="flex items-center gap-2 text-sm p-0 h-auto hover:bg-transparent self-start"
              >
                <IoArrowBack className="text-lg" />
                <span>Back</span>
              </Button>
              <div className="mt-5 space-y-4">
                <div>
                  <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight md:text-center">
                    Transaction PIN step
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
                    loading={tradeMutation.isPending || uploadMutation.isPending}
                    loadingText={
                      uploadMutation.isPending
                        ? "Uploading images..."
                        : "Processing..."
                    }
                    text="Confirm"
                  />
                </form>
              </div>
            </div>
          )}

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

          {step === "receipt" && (
            <TransactionReceipt
              receipt_header="$250 AMAZON CARD"
              receipt_type="giftcard"
              giftcardData={giftcardData}
            />
          )}
        </Form>
        <GiftcardTransactionSummary
          transaction_type="sell"
          form={form}
          processTransaction={processTransaction}
          setShowSummary={setShowSummary}
          showSummary={showSummary}
        />
      </div>
    </div>
  );
}
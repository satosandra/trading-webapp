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
import { buyGiftcardSchema } from "@/schemas/giftcard";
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
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import GiftcardTransactionSummary from "@/components/dashboard/giftcard/summary";
import { Button } from "@/components/ui/button";
import { popup } from "@/hooks/custom-toast";
import OTPInput from "@/components/forms/otp-input";
import TransactionStatus from "@/components/dashboard/transaction/transaction-status";
import TransactionReceipt from "@/components/dashboard/transaction/transaction-receipt";
import { cn } from "@/lib/utils";
import {
  useBuyGiftcard,
  useGetGiftcardCategories,
  useGetGiftcardsByType,
  useGiftcardBreakdown,
  useGetGiftcardCategoryCountries,
} from "@/hooks/api/trades";

export default function Page() {
  const router = useRouter();
 const [step, setStep] = useState<
    | "details"
    | "transactionPIN"
    | "status"
    | "receipt"
  >("details");

  const form = useForm<z.infer<typeof buyGiftcardSchema>>({
    resolver: zodResolver(buyGiftcardSchema),
    defaultValues: {
      category: { id: "", name: "" },
      country: { flag: "", id: "", name: "" },
      provider: { id: "", name: "", logo: "" },
      amount: "",
      quantity: 1,
      transactionPIN: "",
    },
    mode: "onChange",
  });

  const selectedProviderId = form.watch("provider")?.id;
  const selectedCountryId = form.watch("country")?.id;

  const [showSummary, setShowSummary] = useState(false);
  const [breakdown, setBreakdown] = useState<any>(null);
  const [loadingBreakdown, setLoadingBreakdown] = useState(false);
  const [giftcardData, setGiftcardData] = useState<any>(null);

  const { data: categoriesData, isPending: loadingCategories } =
    useGetGiftcardCategories("buy");

  const { data: categoryCountriesData, isPending: loadingCountries } =
    useGetGiftcardCategoryCountries(selectedProviderId);

  const breakdownMutation = useGiftcardBreakdown();
  const buyMutation = useBuyGiftcard();

  const providerOptions = React.useMemo(() => {
    if (!categoriesData?.data) return [];
    return categoriesData.data.map((category: any) => ({
      id: category._id,
      name: category.name,
      logo: category.icon,
    }));
  }, [categoriesData]);

  const countryOptions = React.useMemo(() => {
    if (!categoryCountriesData?.data) return [];
    return categoryCountriesData.data.map((country: any) => ({
      id: country._id,
      name: country.name,
      flag: country.flag,
      iso2: country.iso2 || "",
      currency: country.currency || "USD",
    }));
  }, [categoryCountriesData]);

  const { data: giftcardsData, isPending: loadingGiftcards } =
    useGetGiftcardsByType("buy", selectedCountryId, selectedProviderId);

  // Derived state
  const selectedCard = giftcardsData?.data?.[0];
  // const selectedCard = giftcardsData?.data?.find(
  //   (c: any) => c._id === form.watch("category")?.id
  // );
  const currencyCode =
    countryOptions.find((c) => c.id === form.watch("country")?.id)?.currency ||
    "USD";
  const priceList: number[] = selectedCard?.priceList || [];
  const hasFixedPrices = priceList.length > 0;
  const minPrice = selectedCard?.sellMinAmount ?? selectedCard?.buyMinAmount ?? null;
  const maxPrice = selectedCard?.sellMaxAmount ?? selectedCard?.buyMaxAmount ?? null;
  //const minPrice = hasFixedPrices ? Math.min(...priceList) : null;
  //const maxPrice = hasFixedPrices ? Math.max(...priceList) : null;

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
    setStep("transactionPIN");
  };

const fetchBreakdown = async () => {
  const quantity = form.watch("quantity");
  const amount = form.watch("amount");
  const providerId = form.watch("provider")?.id;
  const countryId = form.watch("country")?.id;

  // Get the first (or selected) giftcard for this provider+country
  const giftcard = giftcardsData?.data?.[0];
  if (!quantity || !amount || !providerId || !countryId || !giftcard) return;

  setLoadingBreakdown(true);
  try {
    const result = await breakdownMutation.mutateAsync({
      giftCardId: giftcard._id,   
      quantity: quantity.toString(),
      amount: parseFloat(amount),
      tradeType: "buy",
    });
    console.log("Breakdown result:", result);
    console.log("Breakdown data:", result.data)
    setBreakdown(result.data);
    form.setValue("breakdown", result.data);
    form.setValue("category", { id: giftcard._id, name: giftcard.name });
  } catch (error: any) {
     const message = error?.response?.data?.message || "Failed to get rate. Please try again.";
     popup.error(message);
  } finally {
    setLoadingBreakdown(false);
  }
};

  const handlePINSubmission = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const formData = form.getValues();
    try {
      const result = await buyMutation.mutateAsync({
        giftCardId: formData.category.id,
        quantity: formData.quantity.toString(),
        pin: formData.transactionPIN,
        amount: formData.amount,
      });
      setGiftcardData(result);
      setStep("status");
    } catch (error: any) {
      popup.error(error?.response?.data?.message || "Failed to buy giftcard");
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
              <button
                type="button"
                onClick={() => router.back()}
                className="flex items-center gap-1 text-content dark:text-foreground/70 text-sm"
              >
                <ChevronLeft className="h-4 w-4" /> Go back
              </button>

              <div>
                <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight md:text-center">
                  Buy giftcard
                </h1>
                <p className="text-content dark:text-foreground/70 text-sm md:text-base md:text-center">
                  Enter your details to buy any giftcard
                </p>
              </div>

              {/* Giftcard Category or Product */}
              <FormField
                control={form.control}
                name="provider"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel className="text-content dark:text-white/80 text-sm">
                      Giftcard Category or Product
                    </FormLabel>
                    <FormControl>
                      <Select
                      value={form.watch('provider')?.id || ""}
                        onValueChange={(value) => {
                          const selected = providerOptions.find(
                            (p) => p.id === value
                          );
                          if (!selected) return;
                          form.setValue("provider", selected);
                          form.setValue("country", { flag: "", id: "", name: "" });
                          form.setValue("category", { id: "", name: "" });
                        }}
                      >
                        <SelectTrigger className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded">
                          <SelectValue
                            placeholder={
                              loadingCategories ? "Loading..." : "Select category or product"
                            }
                          />
                        </SelectTrigger>
                        <SelectContent className="bg-form-input dark:bg-content">
                          {providerOptions?.map((provider, index) => (
                            <SelectItem key={provider.id || index} value={provider.id}>
                              <div className="flex items-center gap-2">
                                {provider.logo ? (
                                  <img
                                    src={provider.logo}
                                    alt={provider.name}
                                    className="w-8 h-8 rounded-full object-contain bg-white flex-shrink-0"
                                  />
                                ) : (
                                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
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

              {/* Giftcard Country */}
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
                      value={form.watch("country")?.id || ""}
                        disabled={!selectedProviderId}
                        onValueChange={(value) => {
                          const selected = countryOptions.find(
                            (c) => c.id === value
                          );
                          if (!selected) return;
                          form.setValue("country", selected);
                          form.setValue("category", { id: "", name: "" });
                          setBreakdown(null);
                          setTimeout(fetchBreakdown, 300);
                        }}
                      >
                        <SelectTrigger className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded">
                          <SelectValue
                            placeholder={
                              !selectedProviderId
                                ? "Select category first"
                                : loadingCountries
                                ? "Loading..."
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
                                  className="w-8 h-8 rounded-full object-cover flex-shrink-0"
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

              {/* Amount */}
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel className="text-content dark:text-white/80 text-sm">
                      Amount ({currencyCode})
                    </FormLabel>
                    <FormControl>
                      <div className="w-full">
                        {/* If fixed price list with 8 or fewer — show badges */}
                        {hasFixedPrices && priceList.length <= 8 ? (
                          <div className="flex flex-wrap gap-2 mt-1">
                            {priceList.map((price) => (
                              <button
                                key={price}
                                type="button"
                                onClick={() => {
                                  form.setValue("amount", price.toString());
                                  setTimeout(fetchBreakdown, 0);
                                }}
                                className={cn(
                                  "px-3 py-1 rounded-full text-xs border transition-colors",
                                  form.watch("amount") === price.toString()
                                    ? "bg-primary text-white border-primary"
                                    : "border-foreground/20 text-content hover:border-primary"
                                )}
                              >
                                {currencyCode} {price}
                              </button>
                            ))}
                          </div>
                        ) : hasFixedPrices ? (
                          // More than 8 fixed prices — show as dropdown
                          <SelectDropdown
                            id="amount-select"
                            data={priceList.map((p) => ({
                              id: p,
                              label: `${currencyCode} ${p}`,
                              value: p.toString(),
                            }))}
                            placeholder="Select amount"
                            value={form.watch("amount")}
                            onChange={(val) => {
                              form.setValue("amount", val);
                              setTimeout(fetchBreakdown, 0)
                            }}
                          />
                        ) : (
                          // Free input
                          <TextInput
                            id="amount"
                            type="number"
                            placeholder="Enter amount"
                            {...field}
                            onChange={(e) => {
                              field.onChange(e);
                              setTimeout(fetchBreakdown, 0);
                            }}
                          />
                        )}
                      </div>
                    </FormControl>
                    {/* Range hint for free input */}
                     {minPrice && maxPrice && !hasFixedPrices && (
                      <p className={cn(
                        "text-xs mt-1",
                        form.watch("amount") && (
                          parseFloat(form.watch("amount")) < minPrice || 
                          parseFloat(form.watch("amount")) > maxPrice 
                        )
                         ? "text-red-500"
                         : "text-content dark:text-foreground/70"
                      )}>
                        Range: {currencyCode} {minPrice} - {currencyCode} {maxPrice}
                      </p>
                     )}
                     {loadingBreakdown && (
                      <p className="text-xs text-content dark:text-foreground/70 mt-1">Getting rate...</p>
                     )}
                     {breakdown && !loadingBreakdown && (
                      <p className="text-xs text-content dark:text-foreground/70 mt-1">
                         Rate: 1 {currencyCode} ₦{breakdown.exchangeRate?.toLocaleString() || "0"} • You pay ₦{Number(breakdown.amountInNaira ?? breakdown.totalAmount ?? 0).toLocaleString()}
                      </p>
                     )}
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Quantity + Get Rate */}
              <FormField
                control={form.control}
                name="quantity"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel className="text-content dark:text-white/80 text-sm">
                      Quantity
                    </FormLabel>
                    <FormControl>
                      {/* <div className="flex gap-2">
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
                            !form.watch("provider")?.id || 
                            !form.watch("country")?.id || 
                            !giftcardsData?.data?.length ||
                            (!hasFixedPrices && !!minPrice && !!maxPrice && (
                              parseFloat(form.watch("amount") || "0") < minPrice ||
                              parseFloat(form.watch("amount") || "0") > maxPrice 
                            ))
                          }
                          className="h-[45px] px-4"
                        >
                          {loadingBreakdown ? "Loading..." : "Get Rate"}
                        </Button>
                      </div> */}
                      <TextInput 
                       type='number'
                       id="quantity"
                       {...field}
                       className="w-full"
                       onChange={(e) => {
                        field.onChange(e);
                        setTimeout(fetchBreakdown, 0);
                       }}
                      />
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

          {step === "transactionPIN" && (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setStep("details");
                  setShowSummary(true);
                }}
                className="flex items-center gap-1 text-content dark:text-foreground/70 text-sm"
              >
               <ChevronLeft className="h-4 w-4" /> Go Back 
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
                  loading={buyMutation.isPending}
                  loadingText={"Processing..."}
                  text="Confirm"
                />
              </form>
            </div>
          )}

          {step === "status" && (
            <TransactionStatus
              text="Payment received!"
              subText="Your payment has been received. Check your email for your card details"
              status="successful"
              displayReceipt={handleViewReceipt}
            />
          )}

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
          transaction_type="buy"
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
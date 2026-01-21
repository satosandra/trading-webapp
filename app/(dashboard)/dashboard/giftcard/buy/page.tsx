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
import GiftcardTransactionSummary from "@/components/dashboard/giftcard/summary";
import MultiImageUpload from "@/components/forms/multiimage-uploader";
import { Button } from "@/components/ui/button";
import { useGetAllCountries } from "@/hooks/api/general";
import { popup } from "@/hooks/custom-toast";
import { RiFolderUploadFill } from "react-icons/ri";
import OTPInput from "@/components/forms/otp-input";
import TransactionStatus from "@/components/dashboard/transaction/transaction-status";
import TransactionReceipt from "@/components/dashboard/transaction/transaction-receipt";
import { useBuyGiftcard, useGetGiftcardCategories, useGetGiftcardsByType, useGiftcardBreakdown, useGiftcardTrade } from "@/hooks/api/trades";
import { BiCategory } from "react-icons/bi";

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
  const [showSummary, setShowSummary] = useState(false);
  const { data: categoriesData, isPending: loadingCategories } = useGetGiftcardCategories("buy");
  const { data: countriesData, isPending: loadingCountries } = useGetAllCountries(); 
  const { data: giftcardsData, isPending: loadingGiftcards } = useGetGiftcardsByType("buy");
  const [breakdown, setBreakdown] = useState<any>(null);
  const [loadingBreakdown, setLoadingBreakdown] = useState(false);
  const [giftcardData, setGiftcardData] = useState<any>(null);
  const breakdownMutation = useGiftcardBreakdown();
   const  buyMutation = useBuyGiftcard();

  const form = useForm<z.infer<typeof buyGiftcardSchema>>({
    resolver: zodResolver(buyGiftcardSchema),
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
      transactionPIN: "",
    },
    mode: "onChange",
  });

 const countryOptions = React.useMemo(() => {
    if (!countriesData?.data) return [];

    return countriesData.data.map(country => ({
      id: country._id,
      name: country.name,
      flag: country.flag,
      iso2: country.iso2,
    }));
  }, [countriesData]);

  const selectedCountryId = form.watch("country")?.id;

const providerOptions = React.useMemo(() => {
  if (!categoriesData?.data || !selectedCountryId) return [];

  return categoriesData.data
    .filter(category => 
      category.countries.some(country => country._id === selectedCountryId)
    )
    .map(category => ({
      id: category._id,
      name: category.name,
      logo: category.icon,
    }));
}, [categoriesData, selectedCountryId]);

// const providerOptions = React.useMemo(() => {
//   if (!categoriesData?.data) return [];
//   const selectedCountryId = form.watch("country")?.id;

//   if (!selectedCountryId) return [];

//   // Filter categories that have the selected country
//   return categoriesData.data
//     .filter(category => 
//       category.countries.some(country => country._id === selectedCountryId)
//     )
//     .map(category => ({
//       id: category._id,
//       name: category.name,
//       logo: category.icon,
//     }));
// }, [categoriesData, form.watch("country")?.id]);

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
        amount: amount,
        tradeType: "buy"
      });
      setBreakdown(result.data);
      form.setValue("breakdown", result.data);
     } catch (error) {
       console.error("Breakdown Error:", error);
     } finally {
      setLoadingBreakdown(false);
     }
  }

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
    
    console.log("Buy Result:", result);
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
              <div>
                <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight md:text-center">
                  Buy giftcard
                </h1>
                <p className="text-content dark:text-foreground/70 text-sm md:text-base md:text-center">
                  Enter your details to buy any giftcard
                </p>
              </div>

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
                        onValueChange={(value) => {
                          const selected = countryOptions.find(
                            (country) => country.id === value
                          );
                          if (!selected) return;
                          form.setValue("country", selected);
                        }}
                      >
                        <SelectTrigger className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded">
                          <SelectValue placeholder={loadingCountries ? "Loading..." : "Select country"} />
                        </SelectTrigger>
                        <SelectContent className="bg-form-input dark:bg-content">
                          {countryOptions?.map((country, index) => (
                           <SelectItem key={country.id || index} value={country.id}>
                            <img src={country.flag} alt={country.name} className="w-5 h-4 inline-block mr-2" />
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
                        }}
                      >
                        <SelectTrigger className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded">
                          <SelectValue placeholder={loadingCategories ? "Loading..." : "Select Provider"} />
                        </SelectTrigger>
                        <SelectContent className="bg-form-input dark:bg-content">
                          {providerOptions?.map((provider, index) => (
                            <SelectItem
                              key={provider.id || index}
                              value={provider.id}
                            >
                              <Image
                                src={provider.logo}
                                alt={provider.name}
                                className="w-[40px] h-[40px] mr-2 inline-block"
                                height={40}
                                width={40}
                              />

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
                          { id: 2, label: "Virtual", value: "virtual" },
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

              <FormField 
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel className="text-content dark:text-white/80 text-sm" htmlFor="amount">
                      Amount (USD)
                    </FormLabel>
                    <FormControl>
                      <TextInput
                       id="amount"
                      type="number"
                      placeholder="Enter amount"
                       {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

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
                          data={giftcardsData?.data
                            ?.filter(card => card.categoryId._id === form.watch("provider")?.id && card.countryId._id === form.watch("country")?.id)
                            ?.map(card => ({
                              id: card._id,
                              label: card.name,
                              value: card._id,
                            })) || []
                          }
                          placeholder={loadingGiftcards ? "Loading..." : "Select category"}
                          value={field.value?.id}
                          onChange={(value) => {
                            const selected = giftcardsData?.data?.find(card => card._id === value);
                            if (selected) {
                              field.onChange({
                                id: selected._id,
                                name: selected.name
                              });
                            }
                          }}
                        />
              </div>
            </FormControl>
                    {field.value?.id && giftcardsData?.data && (() => {
                         const selectedCard = giftcardsData.data.find(c => c._id === field.value.id);
  
                          // For buy giftcards with priceList
                          if (selectedCard?.priceList && selectedCard.priceList.length > 0) {
                           const minPrice = Math.min(...selectedCard.priceList);
                           const maxPrice = Math.max(...selectedCard.priceList);
                           return (
                             <p className="text-xs text-foreground mt-1">
                                MIN (${minPrice}) - MAX (${maxPrice})
                             </p>
                        );
                      }
                   return (
                   <p className="text-xs text-foreground mt-1">
                    Available amounts: ${selectedCard?.priceList?.join(', $') || 'N/A'}
                  </p>
                );
                })()}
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
                          disabled={loadingBreakdown || !form.watch("amount") || !form.watch("category")?.id}
                          className="h-[45px] px-4"
                        >
                         {loadingBreakdown ? "Loading..." : "Get Rate"}
                        </Button>
                      </div>
                    </FormControl>
                    {breakdown && (
                      <p className="text-xs text-foreground mt-1">
                        1 USD  ₦ {breakdown.rate?.toLocaleString() || "0"}  
                      </p>
                    )}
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

          {step === "proof" && (
            <form
              onSubmit={handleProofSubmission}
              className="space-y-4 md:space-y-6 w-full"
            >
              <div>
                <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight md:text-center">
                  Buy giftcard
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
            <div className="space-y-4">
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
              receipt_header="$250 AMAZON CARD"
              receipt_type="giftcard"
            />
          )}
        </Form>{" "}
        <GiftcardTransactionSummary
          transaction_type="buy"
          form={form}
          processTransaction={processTransaction}
          setShowSummary={setShowSummary}
          showSummary={showSummary}
        />
      </div>
    </div>
  );
}

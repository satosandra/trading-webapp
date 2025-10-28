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
import { RiFolderUploadFill } from "react-icons/ri";
import OTPInput from "@/components/forms/otp-input";
import TransactionStatus from "@/components/dashboard/transaction/transaction-status";
import TransactionReceipt from "@/components/dashboard/transaction/transaction-receipt";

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
      quantity: 1,
      type: "physical",
    },
    mode: "onChange",
  });

  const countryOptions = [
    { flag: "🇬🇧", name: "United Kingdom", id: "1234" },
    { flag: "🇺🇸", name: "United States", id: "1235" },
  ];

  const providerOptions = [
    { id: "123", logo: "/amazon.png", name: "Amazon" },
    { id: "124", logo: "/amazon.png", name: "AMEX" },
  ];

  const initiateTransaction = async (e: React.FormEvent) => {
    e.preventDefault();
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

  const handlePINSubmission = async () => {
    setStep("status");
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
                          <SelectValue placeholder="Select country" />
                        </SelectTrigger>
                        <SelectContent className="bg-form-input dark:bg-content">
                          {countryOptions?.map((country, index) => (
                            <SelectItem
                              key={country.id || index}
                              value={country.id}
                            >
                              {/* <img
                                src={country.icon}
                                alt={country.name}
                                className="w-[40px] h-[40px] mr-2 inline-block"
                              /> */}
                              {country.flag} &nbsp;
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
                          <SelectValue placeholder="Select provider" />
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
                          data={[
                            {
                              id: 1,
                              label: "USA Amazon with no receipt ($25-50)",
                              value: "usa25",
                            },
                            {
                              id: 2,
                              label: "USA Amazon with no receipt ($75-100)",
                              value: "usa75",
                            },
                          ]}
                          placeholder="Select category"
                        />
                        <p className="text-xs text-foreground mt-1">
                          MIN ($25) - MAX ($500)
                        </p>
                      </div>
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
                      <div>
                        <TextInput type="number" id="quantity" {...field} />
                        <p className="text-xs text-foreground mt-1">
                          1 USD = ₦ 1,533.40
                        </p>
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

          {step === "proof" && (
            <form
              onSubmit={handleProofSubmission}
              className="space-y-4 md:space-y-6 w-full"
            >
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
              text="Card received!"
              subText="Your card has been received. Your payment will be sent to your bank immediately."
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

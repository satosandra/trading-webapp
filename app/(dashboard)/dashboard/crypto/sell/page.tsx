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
import SelectDropdown from "@/components/forms/select-dropdown";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import TextInput from "@/components/forms/text-input";
import TransactionSummary from "@/components/dashboard/crypto/summary";
import MultiImageUpload from "@/components/forms/multiimage-uploader";
import OTPInput from "@/components/forms/otp-input";
import { Button } from "@/components/ui/button";
import { RiFolderUploadFill } from "react-icons/ri";
import TransactionStatus from "@/components/dashboard/transaction/transaction-status";
import TransactionReceipt from "@/components/dashboard/transaction/transaction-receipt";
import { Label } from "@/components/ui/label";
import AddedBank from "@/components/dashboard/profile/added-bank";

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

  const form = useForm<z.infer<typeof sellCryptoSchema>>({
    resolver: zodResolver(sellCryptoSchema),
    defaultValues: {
      amount: undefined,
      asset: {
        id: "",
        icon: "",
        name: "",
        symbol: "",
      },
      network: {
        chainId: undefined,
        explorerUrl: "",
        name: "",
        rpcUrl: "",
      },
      price: undefined,
      walletAddress: "",
      proof: [],
      transactionPIN: "",
      accountDetails: {
        accountName: "",
        accountNumber: "",
        bank: "",
      },
    },
    mode: "onChange",
  });

  const assetOptions = [
    { id: "1", icon: "/trade-crypto.png", name: "Bitcoin", symbol: "BTC" },
    { id: "2", icon: "/trade-crypto.png", name: "Ethereum", symbol: "ETH" },
  ];

  const networkOptions = [{ id: 1, label: "BTC", value: "BTC" }];

  const initiateTransaction = async (e: React.FormEvent) => {
    e.preventDefault();
    setShowSummary(true);
  };

  const handlePayoutDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep("proof");
  };

  const handleProofSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep("transactionPIN");
  };

  const processTransaction = () => {
    setShowSummary(false);
    setStep("payoutDetails");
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
                          const selected = assetOptions.find(
                            (asset) => asset.symbol === value
                          );
                          if (!selected) return;
                          form.setValue("asset", selected);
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
                                className="w-[40px] h-[40px] mr-2 inline-block"
                              />
                              {asset.name}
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
                name="network"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel
                      className="text-content dark:text-white/80 text-sm"
                      htmlFor="network"
                    >
                      Choose Network
                    </FormLabel>
                    <FormControl>
                      <div>
                        <SelectDropdown
                          data={networkOptions}
                          placeholder="Select network"
                        />
                        <p className="text-xs text-[#FFA500]">
                          Selecting a wrong network will result in asset loss!
                        </p>
                      </div>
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
                      Amount
                    </FormLabel>
                    <FormControl>
                      <div>
                        <div className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded overflow-hidden flex items-center p-2">
                          <input
                            type={"text"}
                            className="h-full flex-1 w-full text-sm bg-none bg-transparent border-none outline-none outline-0 border-0 disabled:opacity-50 disabled:cursor-not-allowed text-primary placeholder:text-primary dark:placeholder:text-white/50 focus:ring-0 focus:border-none focus:outline-none"
                            placeholder=""
                            id="amount"
                            {...field}
                          />
                          <div className="h-full aspect-square flex justify-center text-content dark:text-white/80 items-center">
                            {form.watch("asset").symbol}
                          </div>
                        </div>
                        <p className="text-content dark:text-white/80 text-sm">
                          1 {form.watch("asset").symbol} = $120,092.34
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
                    <FormLabel
                      className="text-content dark:text-white/80 text-sm"
                      htmlFor="price"
                    >
                      Price
                    </FormLabel>
                    <FormControl>
                      <div>
                        <div className="h-[45px] w-full bg-form-input dark:bg-white/10 grid grid-cols-2 rounded overflow-hidden items-center p-2">
                          <div className="text-sm text-foreground">
                            ₦ 22,082,762.62
                          </div>
                          <div className="text-right text-content dark:text-foreground/70 text-sm">
                            $14,404.81
                          </div>
                        </div>
                        <p className="text-content dark:text-white/80 text-sm">
                          1 USD = ₦ 1,533.40
                        </p>
                      </div>
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="walletAddress"
                render={({ field }) => (
                  <FormItem className="-space-y-1 w-full">
                    <FormLabel
                      className="text-content dark:text-white/80 text-sm"
                      htmlFor="walletAddress"
                    >
                      Your wallet address
                    </FormLabel>
                    <FormControl>
                      <div>
                        <TextInput type="text" id="walletAddress" {...field} />
                        <p className="text-xs text-[#FFA500]">
                          wrong wallet address will result in asset loss!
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

          {step === "payoutDetails" && (
            <div className="space-y-4">
              <div>
                <h1 className="text-primary font-bold text-xl md:text-2xl lg:text-3xl tracking-tight md:text-center">
                  Payout Details
                </h1>
                <p className="text-content dark:text-foreground/70 text-sm md:text-base md:text-center">
                  Enter your payout details
                </p>
              </div>

              <form
                onSubmit={handlePayoutDetails}
                className="space-y-3 md:space-y-6 w-full"
              >
                <FormField
                  control={form.control}
                  name="accountDetails.bank"
                  render={({ field }) => (
                    <FormItem className="-space-y-1 w-full">
                      <FormLabel
                        className="text-content dark:text-white/80 text-sm"
                        htmlFor="bank"
                      >
                        Select bank
                      </FormLabel>
                      <FormControl>
                        <SelectDropdown
                          placeholder="Select bank"
                          {...field}
                          data={[
                            { label: "First Bank", value: "first-bank", id: 1 },
                            { label: "GTBank", value: "gt-bank", id: 2 },
                          ]}
                        />
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="accountDetails.accountNumber"
                  render={({ field }) => (
                    <FormItem className="-space-y-1 w-full">
                      <FormLabel
                        className="text-content dark:text-white/80 text-sm"
                        htmlFor="accountNumber"
                      >
                        Account number
                      </FormLabel>
                      <FormControl>
                        <TextInput
                          type="text"
                          id="accountNumber"
                          placeholder=""
                          {...field}
                        />
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="accountDetails.accountName"
                  render={({ field }) => (
                    <FormItem className="-space-y-1 w-full">
                      <FormLabel
                        className="text-content dark:text-white/80 text-sm"
                        htmlFor="accountName"
                      >
                        Account name
                      </FormLabel>
                      <FormControl>
                        <TextInput
                          type="text"
                          id="accountName"
                          placeholder=""
                          disabled
                          {...field}
                        />
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />

                <SubmitButton
                  loading={false || form.formState.isSubmitting}
                  loadingText={"Processing..."}
                  text="Save"
                />
              </form>

              <div className="mt-8 md:mt-12 lg:mt-16 space-y-2 md:space-y-3">
                <div className="flex gap-2 items-center text-sm md:text-base">
                  <hr className="flex-1 border-foreground/10" />
                  Saved
                  <hr className="flex-1 border-foreground/10" />
                </div>

                <RadioGroup defaultValue="comfortable">
                  <div className="flex flex-row-reverse items-center gap-3 bg-card dark:bg-foreground/10 pr-4">
                    <RadioGroupItem
                      value="account-1"
                      id="account-1"
                      className=""
                    />
                    <Label htmlFor="account-1" className="flex-1">
                      <AddedBank avatarUrl="https://github.com/shadcn.png" />
                    </Label>
                  </div>
                  <div className="flex flex-row-reverse items-center gap-3 bg-card dark:bg-foreground/10 pr-4">
                    <RadioGroupItem
                      value="account-2"
                      id="account-2"
                      className=""
                    />
                    <Label htmlFor="account-2" className="flex-1">
                      <AddedBank />
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          )}

          {step === "proof" && (
            <form
              onSubmit={handleProofSubmission}
              className="space-y-4 md:space-y-6 w-full"
            >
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
              text="Asset received!"
              subText="Your asset has been received. Your payment will be sent to your bank immediately."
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

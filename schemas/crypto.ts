import z from "zod";
import { bankAccountRecord } from "./bank";

export const cryptoAsset = z.object({
  _id: z.string().min(1, "ID is required"),
  name: z.string().min(1, "Name is required"),
  symbol: z.string().min(1, "Symbol is required"),
  icon: z.url("Icon must be a valid URL"),
  assetId: z.string(),
  sellRate: z.number().optional(),
  buyRate: z.number().optional(),
});

export const cryptoNetwork = z.object({
  _id: z.string().min(1, "Network ID is required"),
  name: z.string().min(1, "Name is required"),
  networkId: z.string(),
  code: z.string(),
  platformDepositAddress: z.string(),
});

export const sellCryptoSchema = z.object({
  asset: cryptoAsset,
  network: cryptoNetwork,
  amount: z
      .string()
      .min(1, "Amount is required")
      .refine((val) => !isNaN(Number(val)), {
        message: "Amount must be a valid number",
      })
      .refine((val) => Number(val) > 0, {
        message: "Amount must be greater than 0",
      })
      .refine((val) => Number(val) >= 1, {
        message: "Minimum amount is $1",
      })
      .refine((val) => Number(val) <= 1000000, {
        message: "Maximum amount is $1,000, 000",
      }),

      // Price in Naira (calculated from breakdown API)
  price: z.number().min(0.01, "Price must be at least 0.01").optional(),
  transactionPIN: z.string().length(4, "Transaction PIN must be 4 digits").regex(/^\d{4}$/, "Transaction PIN must contain only numbers"),
  // Bank account details (for receiving payment)
  accountDetails: z.object({
    bankId: z.string().optional(),
    bank: z.string().min(1, "Bank is required"),
    accountNumber: z.string().min(10, "Account number must be at least 10 digits"),
    accountName: z.string().min(1, "Account name is required"),
  }),
  proof: z.array(
  z.union([
    z.instanceof(File),
    z.string().url("Invalid proof image URL"),
  ])
).min(1, "Please upload at least 1 proof image").max(5, "Maximum 5 images allowed").optional(),
});

export type sellCryptoSchema = z.infer<typeof sellCryptoSchema>;

export const buyCryptoSchema = z.object({
  asset: cryptoAsset,
  network: cryptoNetwork,
 
  // Amount in dollars (string because it's user input)
  amount: z
       .string()
       .min(1, "Amount is required")
       .refine((val) => !isNaN(Number(val)), {
          message: "Amount must be a valid number",
       })
       .refine((val) => Number(val) > 0, {
         message: "Amount must be greater than 0",
       })
       .refine((val) => Number(val) >= 1, {
         message: "Minimum amount is $1",
       })
       .refine((val) => Number(val) <= 1000000, {
        message: "Maximum amount is $1,000,000",
       }),


  price: z.number().min(0.01, "Price must be at least 0.01").optional(),
  walletAddress: z
        .string()
        .min(1, "Wallet address is required")
        .refine((val) => {
          // Basic validation - you can make this more specific per network
          return val.length >= 26 && val.length <= 62;
        }, {
          message: "Invalid wallet address format"
        }),
  transactionPIN: z
     .string()
     .length(4, "Transaction PIN must be 4 digits")
     .regex(/^\d{4}$/, "Transaction PIN must contain only numbers"),
  proof: z
    .array(
      z.union([
        z.instanceof(File).refine((file) => file.size <= 10 * 1024 * 1024, {
          message: "Each portfolio image must be less than 10MB",
        }),
        z.string().url("Invalid portfolio image URL"),
      ])
    )
    .refine((images) => Array.isArray(images) && images.length >= 1, {
      message: "Please upload at least 1 proof image",
    })
    .refine((images) => Array.isArray(images) && images.length <= 5, {
      message: "You can upload a maximum of 5 proof images",
    }),
});

export type BuyCryptoFormData = z.infer<typeof buyCryptoSchema>;

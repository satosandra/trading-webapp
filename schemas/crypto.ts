import z from "zod";
import { bankAccountRecord } from "./bank";

export const cryptoAsset = z.object({
  name: z.string().min(1, "Name is required"),
  symbol: z.string().min(1, "Symbol is required"),
  icon: z.string().url("Icon must be a valid URL"),
  id: z.string().min(1, "ID is required"),
});

export const cryptoNetwork = z.object({
  name: z.string().min(1, "Name is required"),
  chainId: z.number().min(1, "Chain ID is required"),
  rpcUrl: z.string().url("RPC URL must be a valid URL"),
  explorerUrl: z.string().url("Explorer URL must be a valid URL"),
});

export const sellCryptoSchema = z.object({
  asset: cryptoAsset,
  network: cryptoNetwork,
  amount: z.number().min(0.0001, "Amount must be at least 0.0001"),
  price: z.number().min(0.01, "Price must be at least 0.01"),
  walletAddress: z.string().min(1, "Wallet address is required"),
  transactionPIN: z.string(),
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
  accountDetails: bankAccountRecord,
});

export const buyCryptoSchema = z.object({
  asset: cryptoAsset,
  network: cryptoNetwork,
  amount: z.number().min(0.0001, "Amount must be at least 0.0001"),
  price: z.number().min(0.01, "Price must be at least 0.01"),
  walletAddress: z.string().min(1, "Wallet address is required"),
  transactionPIN: z.string(),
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

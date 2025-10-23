import z from "zod";
import { addBankSchema } from "./bank";

export const fundWalletSchema = z.object({
  amount: z.number().min(1, "Amount must be at least 1"),
  method: z.enum(["virtual", "bank_transfer", "paypal"]),
});

export const withdrawFundsSchema = z.object({
  amount: z.number().min(1, "Amount must be at least 1"),
  accountDetails: addBankSchema,
  transactionPIN: z.string().length(4, "PIN must be 4 digits"),
});

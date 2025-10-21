import z from "zod";

export const fundWalletSchema = z.object({
  amount: z.number().min(1, "Amount must be at least 1"),
  method: z.enum(["virtual", "bank_transfer", "paypal"]),
});

export const withdrawFundsSchema = z.object({
  amount: z.number().min(1, "Amount must be at least 1"),
});

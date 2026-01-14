import z from "zod";
import { bankAccountRecord } from "./bank";

// export const fundWalletSchema = z.object({
//   amount: z
//     .string()
//     .min(1, "Amount is required")
//     .refine((val) => !isNaN(parseFloat(val)), {
//       message: "Amount must be a valid number",
//     })
//     .refine((val) => parseFloat(val) >= 1, {
//       message: "Amount must be at least 1",
//     }),
//   method: z.enum(["virtual", "bank_transfer", "paypal"]),
// });

export const fundWalletSchema = z.object({
  amount: z.string().min(1, "Amount is required")
    .refine((val) => !isNaN(parseFloat(val)) && parseFloat(val) >= 100, {
      message: "Minimum deposit is ₦100",
    }),
  method: z.enum(["card", "bank_transfer", "virtual"], {
    message: "Please select a payment method",
  }),
  provider: z.string().optional(),
  // pin: z.string().length(4, "PIN must be 4 digits").regex(/^\d+$/, "PIN must contain only digits"),
})

export const withdrawFundsSchema = z.object({
  amount: z
    .string()
    .min(1, "Amount is required")
    .refine((val) => !isNaN(parseFloat(val)), {
      message: "Amount must be a valid number",
    })
    .refine((val) => parseFloat(val) >= 1, {
      message: "Amount must be at least 1",
    }),
  withdrawalType: z.enum(["wallet", "withdrawToBank"]),
  accountDetails: bankAccountRecord,
  transactionPIN: z.string().regex(/^\d{4}$/, "PIN must be exactly 4 digits"),
});

export type WithdrawFundsFormValues = z.infer<typeof withdrawFundsSchema>;

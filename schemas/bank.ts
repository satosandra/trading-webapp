import z from "zod";

export const bankAccountRecord = z.object({
  bank: z.string().min(1, "Select a bank"),
  accountNumber: z
    .string()
    .regex(/^\d{10}$/, "Must be exactly 10 digits")
    .refine((v) => v.length === 10, "Invalid length"),
  accountName: z.string().min(1, "Account name is required"),
});

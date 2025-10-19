import z from "zod";

export const addBankSchema = z.object({
  bank: z.string(),
  accountNumber: z.string(),
  accountName: z.string(),
});

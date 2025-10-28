import z from "zod";

export const bankAccountRecord = z.object({
  bank: z.string(),
  accountNumber: z.string(),
  accountName: z.string(),
});

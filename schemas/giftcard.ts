import z from "zod";

export const giftCardSchema = z.object({
  recipientName: z.string().min(1, "Recipient name is required"),
  recipientEmail: z.string().email("Invalid email address"),
  amount: z.number().min(5, "Amount must be at least 5"),
  message: z
    .string()
    .max(200, "Message cannot exceed 200 characters")
    .optional(),
});

export const buyGiftcardSchema = z.object({
  country: z.object({
    name: z.string(),
    id: z.string(),
    flag: z.string(),
  }),
  provider: z.object({
    logo: z.string(),
    name: z.string(),
    id: z.string(),
  }),
  type: z.enum(["physical", "virtual"]),
  category: z.object({
    name: z.string(),
    id: z.string(),
  }),
  amount: z.string().min(1, "Amount is required"),
  breakdown: z.any().optional(),
  quantity: z.number().min(1, "Quantity must be at least 1"),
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

export const sellGiftcardSchema = z.object({
  country: z.object({
    name: z.string(),
    id: z.string(),
    flag: z.string(),
  }),
  provider: z.object({
    logo: z.string(),
    name: z.string(),
    id: z.string(),
  }),
  type: z.enum(["physical", "ecode"]),  
  category: z.object({
    name: z.string(),
    id: z.string(),
  }),
  amount: z.string().min(1, "Amount is required"),  
  quantity: z.number().min(1, "Quantity must be at least 1"),
  transactionPIN: z.string(),
  bankAccountId: z.string().min(1, "Bank account is required"),  
  comment: z.string().optional(),  
  breakdown: z.any().optional(),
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


 
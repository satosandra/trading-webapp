import z, { email } from "zod";

export const passwordSchema = z.string().min(6, {
  message: "Password must be at least 6 characters.",
});
//   .regex(/[A-Z]/, {
//     message: "Password must contain at least one uppercase letter.",
//   })
//   .regex(/[a-z]/, {
//     message: "Password must contain at least one lowercase letter.",
//   })
//   .regex(/[0-9]/, {
//     message: "Password must contain at least one number.",
//   });

export const emailSchema = z.email("Invalid email address");

export const otpSchema = z
  .string()
  .min(6, "OTP should be minimum of 6 characters");

export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  otp: otpSchema.optional(),
});

export const signUpSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  email: emailSchema,
  password: passwordSchema,
  confirmPassword: passwordSchema,
  username: z.string(),
  referralCode: z.string().optional(),
  otp: z.string().min(6, "OTP should be at least 6 characters").optional(),
  phone: z.string().optional(),
  pin: z.string().min(4, "PIN should be at least 4 characters").optional(),
});

export const resetPasswordSchema = z.object({
  email: emailSchema,
  otp: otpSchema.optional(),
  password: passwordSchema.optional(),
  confirmPassword: passwordSchema.optional(),
});

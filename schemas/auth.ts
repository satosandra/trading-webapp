import z from "zod";

// Reusable password schema
export const passwordSchema = z
  .string()
  .min(6, { message: "Password must be at least 6 characters." })
  .regex(/[A-Z]/, {
    message: "Password must contain at least one uppercase letter.",
  })
  .regex(/[a-z]/, {
    message: "Password must contain at least one lowercase letter.",
  });
// .regex(/[0-9]/, { message: "Password must contain at least one number." });

// Email schema
export const emailSchema = z.email({ message: "Invalid email address" });

// OTP schema
export const otpSchema = z
  .string()
  .length(6, { message: "OTP must be exactly 6 characters" })
  .regex(/^\d+$/, { message: "OTP must contain only digits" });

// Username schema: alphanumeric + underscore, 3–20 chars
export const usernameSchema = z
  .string()
  .min(3, { message: "Username must be at least 3 characters." })
  .max(20, { message: "Username must not exceed 20 characters." })
  .regex(/^[a-zA-Z0-9_]+$/, {
    message: "Username can only contain letters, numbers, and underscores.",
  });

// PIN schema
export const pinSchema = z
  .string()
  .length(4, { message: "PIN must be exactly 4 digits" })
  .regex(/^\d+$/, { message: "PIN must contain only digits" });

// Login Schema
export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  otp: otpSchema.optional(),
});

// Sign-Up Schema with password confirmation match
export const signUpSchema = z
  .object({
    firstName: z
      .string()
      .min(1, { message: "First name is required." })
      .regex(/^[a-zA-Z\s-]+$/, {
        message: "First name can only contain letters, spaces, and hyphens.",
      }),
    lastName: z
      .string()
      .min(1, { message: "Last name is required." })
      .regex(/^[a-zA-Z\s-]+$/, {
        message: "Last name can only contain letters, spaces, and hyphens.",
      }),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string(),
    username: usernameSchema,
    referralCode: z.string().optional(),
    otp: otpSchema.optional(),
    phoneOTP: otpSchema.optional(),
    phoneCode: z.string().min(1, "Phone code is required"),
    phoneNumber: z
      .string()
      .min(1, "Phone number is required")
      .regex(/^\d{6,14}$/, {
        message: "Invalid phone number.",
      }),
    pin: pinSchema.optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

// Reset Password Schema with
export const resetPasswordSchema = z
  .object({
    email: emailSchema,
    otp: otpSchema.optional(),
    password: passwordSchema.optional(),
    confirmPassword: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.password && data.confirmPassword) {
        return data.password === data.confirmPassword;
      }
      return true;
    },
    {
      message: "Passwords do not match.",
      path: ["confirmPassword"],
    }
  )
  .refine(
    (data) => {
      if (data.password) return passwordSchema.safeParse(data.password).success;
      return true;
    },
    {
      message: "Password does not meet requirements.",
      path: ["password"],
    }
  );

export const editProfileSchema = z.object({
  firstName: z
    .string()
    .min(1, { message: "First name is required." })
    .regex(/^[a-zA-Z\s-]+$/, {
      message: "First name can only contain letters, spaces, and hyphens.",
    }),
  lastName: z
    .string()
    .min(1, { message: "Last name is required." })
    .regex(/^[a-zA-Z\s-]+$/, {
      message: "Last name can only contain letters, spaces, and hyphens.",
    }),
  email: emailSchema,
  phoneCode: z.string().min(1, "Phone code is required"),
  phoneNumber: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^\d{6,14}$/, {
      message: "Invalid phone number.",
    }),
  username: usernameSchema,
});

export const changePasswordSchema = z
  .object({
    oldPassword: passwordSchema,
    newPassword: passwordSchema,
    confirmNewPassword: passwordSchema,
  })
  .refine(
    (data) => {
      if (data.newPassword && data.confirmNewPassword) {
        return data.newPassword === data.confirmNewPassword;
      }
      return true;
    },
    {
      message: "Passwords do not match.",
      path: ["confirmNewPassword"],
    }
  )
  .refine(
    (data) => {
      if (data.newPassword)
        return passwordSchema.safeParse(data.newPassword).success;
      return true;
    },
    {
      message: "Password does not meet requirements.",
      path: ["newpassword"],
    }
  );

export const changePINSchema = z.object({
  oldPIN: z
    .string()
    .regex(/^\d{4}$/, "Old PIN must be exactly 4 digits (0-9 only)"),

  newPIN: z
    .string()
    .regex(/^\d{4}$/, "New PIN must be exactly 4 digits (0-9 only)"),
});

export const toggle2FASchema = z.object({
  otp: otpSchema,
  is2FAEnabled: z.boolean(),
});

export const contactSupportSchema = z.object({
  name: z.string(),
  email: emailSchema,
  message: z.string(),
});

// Types for user API

export interface User {
  id: number;
  firstname: string;
  lastname: string;
  username: string;
  email: string;
  phone_code: string;
  phone: string;
  gender: string;
  avatar?: string;
  country?: string;
  refCode?: string;
  state?: string;
  status: string;
  email_verified: boolean;
  two_factor_enabled: boolean;
  pin_activated: boolean;
  login_biometric_activated: boolean;
  transaction_biometric_activated: boolean;
  created_at: string;
  // other fields as revealed by the API
}

export interface AuthUser {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
  refCode: string;
  status: string;
  authType: string;
  createdAt: string;
  updatedAt: string;
  twoFactorEnabled?: boolean;
  avatar?: string;
}

export interface UserProfileResponse {
  message: string;
  data: User;
}

export interface UpdateProfileRequest {
  firstname?: string;
  lastname?: string;
  username?: string;
  email?: string;
  phone_code?: string;
  phone?: string;
  gender?: string;
  avatar?: string;
  country?: string;
  state?: string;
}

export interface UpdateProfileResponse {
  message: string;
  data: User;
}

export interface AvatarUpdateRequest {
  avatar: File | string; // Base64 or file
}

export interface ApiResponse {
  message: string;
  // May include optional data for some endpoints
  data?: any;
}

export interface IdentityChargeResponse {
  message: string;
  data: { charge: number };
}

export interface IdentityStatusResponse {
  message: string;
  data: {
    status: "pending" | "approved" | "rejected" | string;
    reason?: string;
    updated_at: string;
  };
}

export interface IdentityValidateRequest {
  type: string;
  value: string;
}

export interface IdentityValidateOtpRequest {
  otp: string;
}

export interface IdentityValidateResponse {
  message: string;
  data?: {
    verified: boolean;
    reason?: string;
  };
}

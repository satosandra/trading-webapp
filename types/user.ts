// Types for user API

export interface User {
  id: string;
  firstname: string;
  lastname: string;
  username: string;
  email: string;
  phoneCode: string;
  phone: string;
  gender:  | null;
  avatar?: string | null;
  country?: string | null;
  refCode?: string;
  state?: string  | null;
  hasPin?: boolean;
  status: string;
  emailVerifiedAt?: string;
  phoneVerifiedAt?: string;
  bvnVerified?: boolean;
  twofactorEnabled?: boolean;
  createdAt: string;
  updatedAt: string;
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
  hasPin?: boolean;
   twofactorEnabled?: boolean; 
  avatar?: string;
}

export interface UserProfileResponse {
  success: boolean;
  message: string;
  data: User;
  timestamp?: string;
  path?: string;
}

export interface UpdateProfileRequest {
 firstname?: string;
 lastname?: string;
 username?: string;
 phoneCode?: string;
 phone?: string;
 gender?: string;
 avatar?: string;
 country?: string;
 fcmToken?: string;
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

export interface ContactFormRequest {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormResponse {
  success: boolean;
  message: string;
  timestamp: string;
  path: string;
}

export interface SupportContactResponse {
   success: boolean;  
  message: string;
  data: {
    _id: string;
    emailAddress: string;
    phoneNumber: number;
    whatsappNumber: string;
    __v: number;
  }
}
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiUtils } from "@/lib/api";
import { useEffect } from "react";
import Cookies from "js-cookie";
import { API_ENDPOINTS } from "@/lib/urls";
import {
  UserProfileResponse,
  UpdateProfileRequest,
  UpdateProfileResponse,
  AvatarUpdateRequest,
  ApiResponse,
  IdentityChargeResponse,
  IdentityStatusResponse,
  IdentityValidateRequest,
  IdentityValidateOtpRequest,
  IdentityValidateResponse,
  ContactFormResponse,
  ContactFormRequest,
  SupportContactResponse,
} from "@/types/user";
import { useAuthStore } from "@/context/auth";
import { useRouter } from "next/navigation";
import { popup } from "../custom-toast";


export const useGetUserProfile = () => {
  const { setUser } = useAuthStore();
  
  const query = useQuery<UserProfileResponse>({
    queryKey: ["user-profile"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.user.get),
  });

  // Sync user data to auth store when query succeeds
  useEffect(() => {
    if (query.data?.data) {
      setUser(query.data.data);
    }
  }, [query.data, setUser]);

  return query;
};


export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  return useMutation<UpdateProfileResponse, unknown, UpdateProfileRequest>({
    mutationFn: (payload) =>
      apiUtils.put(API_ENDPOINTS.user.updateProfile, payload),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });

      popup.success(data.message || "Profile updated successfully");
    },
    onError: (error: any) => {
      popup.error(
        error?.response?.data?.message || 
        error?.message || 
        "Failed to update profile"
      );
    },
  });
};

export const useUpdateAvatar = () => {
  const queryClient = useQueryClient();
  return useMutation<UpdateProfileResponse, unknown, AvatarUpdateRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.user.updateAvatar, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
    },
  });
};

export const useToggleBiometrics = () => {
  const queryClient = useQueryClient();
  return useMutation<ApiResponse, unknown, void>({
    mutationFn: () => apiUtils.post(API_ENDPOINTS.user.toggleBiometrics),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
    },
  });
};

export const useDeactivateUser = () => {
   const { logout } = useAuthStore();
   const router = useRouter();
   const queryClient = useQueryClient();
   return useMutation<ApiResponse, unknown, void>({
     mutationFn: () => apiUtils.post(API_ENDPOINTS.user.deactivate),
     onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
      Cookies.remove("ksb_access_token");
      Cookies.remove("refresh_token");
      logout();
      router.push("/auth/signin");
     },
   });
};

export const useIdentityCharge = () => {
  return useQuery<IdentityChargeResponse>({
    queryKey: ["identity-charge"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.user.identity.getServiceCharge),
  });
};

export const useIdentityStatus = () => {
  return useQuery<IdentityStatusResponse>({
    queryKey: ["identity-status"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.user.identity.checkStatus),
  });
};

export const useIdentityValidate = () => {
  return useMutation<
    IdentityValidateResponse,
    unknown,
    IdentityValidateRequest
  >({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.user.identity.validate, payload),
  });
};

export const useIdentityValidateOtp = () => {
  return useMutation<
    IdentityValidateResponse,
    unknown,
    IdentityValidateOtpRequest
  >({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.user.identity.validateOtp, payload),
  });
};

export const useContactForm = () => {
   return useMutation<ContactFormResponse, unknown, ContactFormRequest>({
       mutationFn: (payload) => 
        apiUtils.post(API_ENDPOINTS.general.contactForm, payload),
     onSuccess: (data) => {
       popup.success(data.message || "Message sent successfully");
     },
     onError: (error: any) => {
      popup.error(
        error?.response?.data?.message || 
        error?.message || 
        "Failed to send message"
      );
     },
   });
};

export const useSupportContact = () => {
  return useQuery<SupportContactResponse>({
     queryKey: ["support-contact"],
     queryFn: () => apiUtils.get(API_ENDPOINTS.general.supportContact),
  });
};

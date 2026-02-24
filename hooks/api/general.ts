"use client";

import { useQuery, useMutation } from "@tanstack/react-query";
import { apiUtils } from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/urls";
import {
  VirtualAccountProvidersResponse,
  UsernameCheckResponse,
  AllBanksResponse,
  AllCountriesResponse,
  ImageKitSignatureResponse,
  GetBannerResponse,
  GetFAQsResponse,
  WalletProvidersResponse
} from "@/types/general";

export const useGetVirtualAccountProviders = () =>
  useQuery<VirtualAccountProvidersResponse>({
    queryKey: ["virtual-account-providers"],
    queryFn: () =>
      apiUtils.get(API_ENDPOINTS.general.getVirtualAccountProviders),
  });

export const useCheckUsernameAvailability = () => {
  return useMutation<UsernameCheckResponse, unknown, string>({
    mutationFn: async (username: string) => {
      return apiUtils.get(
        `${
          API_ENDPOINTS.general.checkUsernameAvailability
        }?username=${encodeURIComponent(username)}`
      );
    },
  });
};

export const useGetBankList = () => 
   useQuery<AllBanksResponse>({
    queryKey: ["all-banks"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.general.allBanks),
});

export const useGetAllCountries = () => 
  useQuery<AllCountriesResponse>({
    queryKey: ["all-countries"],
    queryFn: () => apiUtils.get(`${API_ENDPOINTS.general.allCountries}?page=1&limit=300`),
  });

export const useGetImageKitSignature = () => 
   useQuery<ImageKitSignatureResponse>({
    queryKey: ["imagekit-signature"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.general.getImageKitSignature),
    staleTime: 5 * 60 * 1000, //  minutes 
});

export const useGetBanners = () => 
   useQuery<GetBannerResponse>({
      queryKey: ["banners"],
      queryFn: () => apiUtils.get(API_ENDPOINTS.general.getBanners),
      staleTime: 10 * 60 * 1000, // 10 minutes 
});

export const useGetFAQ = () => 
   useQuery<GetFAQsResponse>({
     queryKey: ["faqs"],
     queryFn: () => apiUtils.get(API_ENDPOINTS.general.faqs),
     staleTime: 10 * 60 * 1000,
});


export const useGetWalletProviders = () => 
    useQuery<WalletProvidersResponse>({
       queryKey: ["wallet-providers"],
       queryFn: () => apiUtils.get(API_ENDPOINTS.wallet.providers),
       staleTime: 5 * 60 * 1000,
});

// Upload to ImageKit
export const useUploadToImageKit = () => {
   return useMutation<string[], unknown, File[]>({
     mutationFn: async (files: File[]) => {
       // Get signature first 
       const signatureResponse = await apiUtils.get(API_ENDPOINTS.general.getImageKitSignature) as ImageKitSignatureResponse;
       console.log('ImageKit Signature Response:', signatureResponse);
       
       const uploadPromises = files.map(async (file) => {
         const formData = new FormData();
         formData.append('file', file);
         formData.append('publicKey', process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY || '');
         formData.append('signature', signatureResponse.signature);
         formData.append('expire', signatureResponse.expire.toString());
         formData.append('token', signatureResponse.token);
         formData.append('folder', 'giftcard-proofs');
         formData.append('fileName', file.name);

         const response = await fetch('https://upload.imagekit.io/api/v1/files/upload', {
           method: 'POST',
           body: formData
         });

         if (!response.ok) {
           throw new Error('ImageKit upload failed');
         }

         const data = await response.json();
         return data.url;
       });

       return Promise.all(uploadPromises);
     }
   });
};
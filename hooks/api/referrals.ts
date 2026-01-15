import { useQuery } from "@tanstack/react-query";
import { apiUtils } from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/urls";
import { 
   ReferralsResponse, 
   ReferralTermsResponse,
   ReferralUplineResponse
  } from "@/types/referrals";

export const useGetReferrals = () => 
   useQuery<ReferralsResponse>({
     queryKey: ["referrals"],
     queryFn: () => apiUtils.get(API_ENDPOINTS.referrals.get),
     refetchInterval: 30000, // Auth-refetch every 30 seconds for real-time updates 
});


export const useGetReferralTerms = () => 
   useQuery<ReferralTermsResponse>({
      queryKey: ["referral-terms"],
      queryFn: () => apiUtils.get(API_ENDPOINTS.referrals.getTerms),
});

export const useGetReferralUpline = () => 
  useQuery<ReferralUplineResponse>({
    queryKey: ["referral-upline"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.referrals.getUpline),
});
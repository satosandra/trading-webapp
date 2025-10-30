import { useQuery } from "@tanstack/react-query";
import { apiUtils } from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/urls";
import { ReferralsResponse, ReferralTermsResponse } from "@/types/referrals";

export const useGetReferrals = () =>
  useQuery<ReferralsResponse>({
    queryKey: ["referrals"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.referrals.get),
  });

export const useGetReferralTerms = (params?: Record<string, any>) => {
  const queryString = params
    ? `?${new URLSearchParams(params).toString()}`
    : "";
  return useQuery<ReferralTermsResponse>({
    queryKey: ["referral-terms", params],
    queryFn: () =>
      apiUtils.get(`${API_ENDPOINTS.referrals.getTerms}${queryString}`),
  });
};

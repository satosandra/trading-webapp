import { useQuery, useMutation } from "@tanstack/react-query";
import { apiUtils } from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/urls";
import {
  VirtualAccountProvidersResponse,
  UsernameCheckResponse,
  AllBanksResponse,
  AllCountriesResponse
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
  
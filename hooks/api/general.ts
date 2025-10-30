import { useQuery } from "@tanstack/react-query";
import { apiUtils } from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/urls";
import { VirtualAccountProvidersResponse } from "@/types/general";

export const useGetVirtualAccountProviders = () =>
  useQuery<VirtualAccountProvidersResponse>({
    queryKey: ["virtual-account-providers"],
    queryFn: () =>
      apiUtils.get(API_ENDPOINTS.general.getVirtualAccountProviders),
  });

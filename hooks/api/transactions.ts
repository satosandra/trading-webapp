import { useQuery } from "@tanstack/react-query";
import { apiUtils } from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/urls";
import {
  TransactionListResponse,
  TransactionDetailResponse,
  GiftcardTransactionListResponse,
  GiftcardsStatsResponse,
  GiftcardTransactionDetailRespsonse,
  CryptoTransactionListResponse,
  CryptoTransactionDetailResponse,
  MonthlyVolumeResponse,
  YearlyVolumeResponse,
  CryptoStatsResponse,
} from "@/types/transactions";

// --- CRYPTO ---
export const useCryptoTransactions = (params?: Record<string, any>) => {
   const queryString = params
    ? `?${new URLSearchParams(params).toString()}`
    : "";
  return useQuery<CryptoTransactionListResponse>({
     queryKey: ["transactions-crypto", params],
     queryFn: () => 
      apiUtils.get(`${API_ENDPOINTS.transactions.crypto.get}${queryString}`),
  });
};

export const useGetCryptos = () => 
   useQuery({
    queryKey: ["cryptos"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.transactions.crypto.get),
    staleTime: 10 * 60 * 1000,
   })


export const useCryptoTransactionDetails = (reference: string) => 
   useQuery<CryptoTransactionDetailResponse>({
     queryKey: ["transaction-crypto-detail", reference],
     queryFn: () => 
      apiUtils.getWithParams(API_ENDPOINTS.transactions.crypto.getDetails, {
         reference: String(reference),
      }),
      enabled: !!reference
   });

   export const useCryptoStats = () => {
     return useQuery<CryptoStatsResponse>({
        queryKey: ["crypto-stats"],
        queryFn: () => apiUtils.get(API_ENDPOINTS.transactions.crypto.getStats),
     });
   };

// --- GIFTCARD ---
export const useGiftcardTransactions = (params?: Record<string, any>) => {
  const queryString = params 
     ? `?${new URLSearchParams(params).toString()}` 
     : "";
  return useQuery<GiftcardTransactionListResponse>({
    queryKey: ["transaction-giftcard", params],
    queryFn: () => 
      apiUtils.get(`${API_ENDPOINTS.transactions.giftcard.get}${queryString}`),
  });
};


export const useGiftcardTransactionDetails = (reference: string) => 
   useQuery<GiftcardTransactionDetailRespsonse>({
     queryKey: ["transaction-giftcard", reference],
     queryFn: () => 
      apiUtils.getWithParams(API_ENDPOINTS.transactions.giftcard.getDetails, {
         reference: String(reference),
      }),
      enabled: !!reference,
   });

  export const useGiftcardStats = () => {
   return useQuery<GiftcardsStatsResponse>({
      queryKey: ["giftcard-stats"],
      queryFn: () => 
        apiUtils.get(API_ENDPOINTS.transactions.giftcard.getStats)
    });
  }

// --- SERVICES ---
export const useServicesTransactions = (params?: Record<string, any>) => {
  const queryString = params
    ? `?${new URLSearchParams(params).toString()}`
    : "";
  return useQuery<TransactionListResponse>({
    queryKey: ["transactions-services", params],
    queryFn: () =>
      apiUtils.get(`${API_ENDPOINTS.transactions.services.get}${queryString}`),
  });
};
export const useServicesTransactionDetails = (id: string | number) =>
  useQuery<TransactionDetailResponse>({
    queryKey: ["transactions-services", id],
    queryFn: () =>
      apiUtils.getWithParams(API_ENDPOINTS.transactions.services.getDetails, {
        id: String(id),
      }),
    enabled: !!id,
  });

// --- VOLUME STATS ---
export const useMonthlyVolume = () => 
  useQuery<MonthlyVolumeResponse>({
    queryKey: ["monthly-volume"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.transactions.monthlyVolume),
    staleTime: 5 * 60 * 1000, // 5 Minutes 
});

export const useYearlyVolume = () => 
  useQuery<YearlyVolumeResponse>({
     queryKey: ["yearly-volume"],
     queryFn: () => apiUtils.get(API_ENDPOINTS.transactions.yearlyVolume),
     staleTime: 10 * 60 * 1000, // 10 minutes 
});

export const useGetTransactionDetails = (reference: string) => 
   useQuery<TransactionDetailResponse>({
     queryKey: ["transaction-detail", reference],
     queryFn: () => 
        apiUtils.getWithParams(API_ENDPOINTS.transactions.getDetails, {
          reference: String(reference),
        }),
        enabled: !!reference,
   });
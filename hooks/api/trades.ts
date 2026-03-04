import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiUtils } from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/urls";
import {
  CryptoFetchResponse,
  CryptoBreakdownRequest,
  CryptoBreakdownResponse,
  CryptoTradeRequest,
  CryptoTradeResponse,
  CryptoMarkTransferredRequest,
  GiftcardCategory,
  GiftcardRate,
  Giftcard,
  GiftcardBreakdownRequest,
  GiftcardBreakdownResponse,
  GiftcardTradeRequest,
  GiftcardTradeResponse,
  FlightAirline,
  FlightClass,
  FlightCity,
  FlightOffersResponse,
  FlightValidateOfferResponse,
  FlightBookRequest,
  FlightBookResponse,
  CryptoNetworkResponse,
  GiftcardsByTypeResponse,
  BuyGiftcardRequest,
  BuyGiftcardResponse,
  CryptoBuyRequest,
  CryptoSellRequest,
} from "@/types/trades";

// --- CRYPTO HOOKS ---
export const useFetchCrypto = (params?: { page?: number; limit?: number}) => {
  const queryString = params
    ? `?${new URLSearchParams(params as any).toString()}`
    : "?page=1&limit=10";  

  return useQuery<CryptoFetchResponse>({
    queryKey: ["crypto-currencies", params],
    queryFn: () => apiUtils.get(`${API_ENDPOINTS.trades.crypto.fetchCrypto}${queryString}`),
  });
};

export const useFetchCryptoRates = () =>
  useQuery<CryptoFetchResponse>({
    queryKey: ["crypto-rates"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.trades.crypto.fetchRates),
  });

 
export const useFetchCryptoNetworks = (payload: { cryptoId: string }) => 
    useQuery<CryptoNetworkResponse>({
      queryKey: ["crypto-networks", payload.cryptoId],
      queryFn: () => 
        apiUtils.getWithParams(API_ENDPOINTS.trades.crypto.fetchNetworks, {
          cryptoId: payload.cryptoId,
        }),
        enabled: !!payload.cryptoId,
    });


export const useCryptoBreakdown = () =>
  useMutation<CryptoBreakdownResponse, unknown, CryptoBreakdownRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.trades.crypto.breakdown, payload),
  });

export const useBuyCrypto = () => 
   useMutation<CryptoTradeResponse, unknown, CryptoBuyRequest>({
    mutationFn: (payload) => 
      apiUtils.post(API_ENDPOINTS.trades.crypto.buy, payload),
});

export const useSellCrypto = () => 
   useMutation<CryptoTradeResponse, unknown, CryptoSellRequest>({
     mutationFn: (payload) => 
       apiUtils.post(API_ENDPOINTS.trades.crypto.sell, payload),
});

export const useCryptoTrade = () =>
  useMutation<CryptoTradeResponse, unknown, CryptoTradeRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.trades.crypto.buy, payload),
  });

export const useMarkCryptoAsTransferred = () =>
  useMutation<CryptoTradeResponse, unknown, CryptoMarkTransferredRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.trades.crypto.markAsTransferred, payload),
  });

// --- GIFTCARD HOOKS ---
export const useGetGiftcardCategories = (type?: "sell" | "buy") => {
  const params = new URLSearchParams();
  if (type) params.append("type", type);

  return useQuery<{ message: string; data: GiftcardCategory[] }>({
    queryKey: ["giftcard-categories", type],
    queryFn: () =>
      apiUtils.get(
        `${API_ENDPOINTS.trades.giftcard.getCategories}?${params.toString()}`
      ),
  });
};


export const useGetGiftcardRates = () =>
  useQuery<{ message: string; data: GiftcardRate[] }>({
    queryKey: ["giftcard-rates"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.trades.giftcard.getRates),
  });

export const useGetGiftcards = () =>
  useQuery<{ message: string; data: Giftcard[] }>({
    queryKey: ["giftcards-all"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.trades.giftcard.getGiftcards),
  });

export const useGetGiftcardsByType = (type?: "sell" | "buy", countryId?: string, categoryId?: string) => {
  const params = new URLSearchParams();
  if (type) params.append("type", type);
  if (countryId) params.append("countryId", countryId);
  if (categoryId) params.append("categoryId", categoryId);
  
  return useQuery<GiftcardsByTypeResponse>({
    queryKey: ["giftcards-by-type", type, countryId, categoryId],
    queryFn: () => apiUtils.get(`${API_ENDPOINTS.trades.giftcard.getGiftcards}?${params.toString()}`),
    enabled: !!countryId, 
  });
};

//  export const useGetGiftcardsByType = (type?: "sell" | "buy") => {
//      const queryString = type ? `?type=${type}` : "";
//      return useQuery<GiftcardsByTypeResponse>({
//       queryKey: ["giftcards-by-type", type],
//       queryFn: () => apiUtils.get(`${API_ENDPOINTS.trades.giftcard.getGiftcards}${queryString}`),
//      });
//  };

export const useGetHottestGiftcards = () =>
  useQuery<{ message: string; data: Giftcard[] }>({
    queryKey: ["giftcards-hottest"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.trades.giftcard.getHottest),
  });


  export const useGetGiftcardCountries = (
  type?: "sell" | "buy",
  categoryId?: string
) => {
  const params = new URLSearchParams();
  if (type) params.append("type", type);
  if (categoryId) params.append("categoryId", categoryId);

  return useQuery<{
    success: boolean;
    message: string;
    data: Array<{
      giftCardCount: number;
      _id: string;
      id: number;
      name: string;
      iso2: string;
      iso3: string;
      flag: string;
      currency: string;
      currency_name: string;
      currency_symbol: string;
    }>;
  }>({
    queryKey: ["giftcard-countries", type, categoryId],
    queryFn: () =>
      apiUtils.get(
        `${API_ENDPOINTS.trades.giftcard.getCountries}?${params.toString()}`
      ),
    enabled: !!categoryId, 
  });
};

export const useGiftcardBreakdown = () =>
  useMutation<GiftcardBreakdownResponse, unknown, GiftcardBreakdownRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.trades.giftcard.breakdown, payload),
  });

  export const useBuyGiftcard = () => 
     useMutation<BuyGiftcardResponse, unknown, BuyGiftcardRequest>({
       mutationFn: (payload) => 
        apiUtils.post(API_ENDPOINTS.trades.giftcard.buy, payload),
 });

export const useGiftcardTrade = () =>
  useMutation<GiftcardTradeResponse, unknown, GiftcardTradeRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.trades.giftcard.trade, payload),
  });

  // For buy giftcard only — fetches countries for a specific category/provider
export const useGetGiftcardCategoryCountries = (categoryId?: string) => {
  return useQuery<{
    success: boolean;
    message: string;
    data: Array<{
      _id: string;
      name: string;
      iso2: string;
      iso3: string;
      flag: string;
    }>;
  }>({
    queryKey: ["giftcard-category-countries", categoryId],
    queryFn: () =>
      apiUtils.get(
        API_ENDPOINTS.trades.giftcard.getCategoryCountries.replace(
          ":categoryId",
          categoryId!
        )
      ),
    enabled: !!categoryId,
  });
};

  // --- GET GIFT CARD RATES ---
  export const useGetGiftcardRatesByType = (params?: { page?: number; limit?: number; type?: "buy" | "sell" }) => {
     const queryString = params
      ? `?${new URLSearchParams(params as any).toString()}`
      : "?page=1&limit=10";

      return useQuery<{ message: string; data: any[]}>({
        queryKey: ["giftcard-rates-by-type", params],
        queryFn: () => apiUtils.get(`${API_ENDPOINTS.trades.giftcard.getGiftcardRates}${queryString}`),
      });
  }

// --- FLIGHT HOOKS ---
export const useGetFlightAirlines = () =>
  useQuery<{ message: string; data: FlightAirline[] }>({
    queryKey: ["flight-airlines"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.trades.flight.getAirlines),
  });

export const useGetFlightClasses = () =>
  useQuery<{ message: string; data: FlightClass[] }>({
    queryKey: ["flight-classes"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.trades.flight.getFlightClasses),
  });

export const useSearchFlightCities = (search: string) =>
  useQuery<{ message: string; data: FlightCity[] }>({
    queryKey: ["flight-cities", search],
    queryFn: () =>
      apiUtils.get(
        `${
          API_ENDPOINTS.trades.flight.searchCities
        }?search=${encodeURIComponent(search)}`
      ),
    enabled: !!search,
  });

export const useGetFlightOffers = (params?: Record<string, any>) => {
  const queryString = params
    ? `?${new URLSearchParams(params).toString()}`
    : "";
  return useQuery<FlightOffersResponse>({
    queryKey: ["flight-offers", params],
    queryFn: () =>
      apiUtils.get(`${API_ENDPOINTS.trades.flight.getOffers}${queryString}`),
  });
};

export const useValidateFlightOffer = () =>
  useMutation<FlightValidateOfferResponse, unknown, { offer: string }>({
    mutationFn: (payload) =>
      apiUtils.getWithParams(
        API_ENDPOINTS.trades.flight.validateOfferPrice,
        payload
      ),
  });

export const useBookFlight = () =>
  useMutation<FlightBookResponse, unknown, FlightBookRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.trades.flight.bookFlight, payload),
  });

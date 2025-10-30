import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiUtils } from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/urls";
import {
  AirtimeProvider,
  AirtimeBuyRequest,
  AirtimeBuyResponse,
  BettingProvider,
  BettingVerifyWalletRequest,
  BettingFundWalletRequest,
  DataProvider,
  DataPlan,
  DataBuyRequest,
  DataBuyResponse,
  EducationProvider,
  EducationProduct,
  EducationBuyPinRequest,
  ElectricityProvider,
  ElectricityBuyUnitRequest,
  TVProvider,
  TVProduct,
  TVSubscribeRequest,
  ForeignCountry,
  InternationalAirtimeBuyRequest,
  InternationalDataBuyRequest,
  BaseServiceResponse,
} from "@/types/services";

// ------ Airtime ------
export const useGetAirtimeProviders = () =>
  useQuery<BaseServiceResponse<AirtimeProvider[]>>({
    queryKey: ["airtime-providers"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.services.airtime.getProvider),
  });

export const useBuyAirtime = () =>
  useMutation<AirtimeBuyResponse, unknown, AirtimeBuyRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.services.airtime.buy, payload),
  });

export const useVerifyAirtimePhoneCopy = () =>
  useMutation<BaseServiceResponse, unknown, { phone: string }>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.services.airtime.verifyPhoneCopy, payload),
  });

// ------ Betting ------
export const useGetBettingProviders = () =>
  useQuery<BaseServiceResponse<BettingProvider[]>>({
    queryKey: ["betting-providers"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.services.betting.getProviders),
  });

export const useVerifyBettingWallet = () =>
  useMutation<BaseServiceResponse, unknown, BettingVerifyWalletRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.services.betting.verifyWalletNumber, payload),
  });

export const useFundBettingWallet = () =>
  useMutation<BaseServiceResponse, unknown, BettingFundWalletRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.services.betting.fundWallet, payload),
  });

// ------ Data ------
export const useGetDataProviders = () =>
  useQuery<BaseServiceResponse<DataProvider[]>>({
    queryKey: ["data-providers"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.services.data.getProviders),
  });

export const useGetDataPlans = (provider_code: string) =>
  useQuery<BaseServiceResponse<DataPlan[]>>({
    queryKey: ["data-plans", provider_code],
    queryFn: () =>
      apiUtils.get(
        `${API_ENDPOINTS.services.data.getPlans}?provider_code=${provider_code}`
      ),
    enabled: !!provider_code,
  });

export const useBuyData = () =>
  useMutation<DataBuyResponse, unknown, DataBuyRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.services.data.buy, payload),
  });

// ------ Education ------
export const useGetEducationProviders = () =>
  useQuery<BaseServiceResponse<EducationProvider[]>>({
    queryKey: ["education-providers"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.services.education.getProviders),
  });

export const useGetEducationProducts = (provider_code: string) =>
  useQuery<BaseServiceResponse<EducationProduct[]>>({
    queryKey: ["education-products", provider_code],
    queryFn: () =>
      apiUtils.get(
        `${API_ENDPOINTS.services.education.getProducts}?provider_code=${provider_code}`
      ),
    enabled: !!provider_code,
  });

export const useVerifyEducationJambReg = () =>
  useMutation<BaseServiceResponse, unknown, { reg_no: string }>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.services.education.verifyJambReg, payload),
  });

export const useBuyEducationPin = () =>
  useMutation<BaseServiceResponse, unknown, EducationBuyPinRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.services.education.buyPin, payload),
  });

// ------ Electricity ------
export const useGetElectricityProviders = () =>
  useQuery<BaseServiceResponse<ElectricityProvider[]>>({
    queryKey: ["electricity-providers"],
    queryFn: () =>
      apiUtils.get(API_ENDPOINTS.services.electricity.getProviders),
  });

export const useVerifyMeterNumber = () =>
  useMutation<BaseServiceResponse, unknown, { meter_no: string }>({
    mutationFn: (payload) =>
      apiUtils.post(
        API_ENDPOINTS.services.electricity.verifyMeterNumber,
        payload
      ),
  });

export const useBuyElectricityUnit = () =>
  useMutation<BaseServiceResponse, unknown, ElectricityBuyUnitRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.services.electricity.buyUnit, payload),
  });

// ------ TV ------
export const useGetTVProviders = () =>
  useQuery<BaseServiceResponse<TVProvider[]>>({
    queryKey: ["tv-providers"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.services.tv.getProviders),
  });

export const useGetTVProducts = (provider_code: string) =>
  useQuery<BaseServiceResponse<TVProduct[]>>({
    queryKey: ["tv-products", provider_code],
    queryFn: () =>
      apiUtils.get(
        `${API_ENDPOINTS.services.tv.getProducts}?provider_code=${provider_code}`
      ),
    enabled: !!provider_code,
  });

export const useVerifyTVSmartcard = () =>
  useMutation<BaseServiceResponse, unknown, { smartcard_no: string }>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.services.tv.verifySmartcard, payload),
  });

export const useTVSubscribe = () =>
  useMutation<BaseServiceResponse, unknown, TVSubscribeRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.services.tv.subscribe, payload),
  });

// ------ International Airtime ------
export const useGetInternationalAirtimeCountries = () =>
  useQuery<BaseServiceResponse<ForeignCountry[]>>({
    queryKey: ["intl-airtime-countries"],
    queryFn: () =>
      apiUtils.get(API_ENDPOINTS.services.internationalAirtime.getCountries),
  });

export const useGetInternationalAirtimeProvider = () =>
  useQuery<BaseServiceResponse<AirtimeProvider[]>>({
    queryKey: ["intl-airtime-provider"],
    queryFn: () =>
      apiUtils.get(API_ENDPOINTS.services.internationalAirtime.getProvider),
  });

export const useBuyInternationalAirtime = () =>
  useMutation<BaseServiceResponse, unknown, InternationalAirtimeBuyRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.services.internationalAirtime.buy, payload),
  });

// ------ International Data ------
export const useGetInternationalDataCountries = () =>
  useQuery<BaseServiceResponse<ForeignCountry[]>>({
    queryKey: ["intl-data-countries"],
    queryFn: () =>
      apiUtils.get(API_ENDPOINTS.services.internationalData.getCountries),
  });

export const useGetInternationalDataProviders = (country_code: string) =>
  useQuery<BaseServiceResponse<DataProvider[]>>({
    queryKey: ["intl-data-providers", country_code],
    queryFn: () =>
      apiUtils.get(
        `${API_ENDPOINTS.services.internationalData.getProviders}?country_code=${country_code}`
      ),
    enabled: !!country_code,
  });

export const useGetInternationalDataPlans = (provider_code: string) =>
  useQuery<BaseServiceResponse<DataPlan[]>>({
    queryKey: ["intl-data-plans", provider_code],
    queryFn: () =>
      apiUtils.get(
        `${API_ENDPOINTS.services.internationalData.getPlans}?provider_code=${provider_code}`
      ),
    enabled: !!provider_code,
  });

export const useBuyInternationalData = () =>
  useMutation<BaseServiceResponse, unknown, InternationalDataBuyRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.services.internationalData.buy, payload),
  });

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiUtils } from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/urls";
import {
  WalletBalanceResponse,
  WalletTransactionsResponse,
  FundWalletRequest,
  FundWalletResponse,
  WithdrawRequest,
  WithdrawResponse,
  BeneficiariesResponse,
  Beneficiary,
  WithdrawToBankResponse,
  withdrawToBankRequest,
} from "@/types/wallet";

export const useGetWalletBalance = () => {
  return useQuery<WalletBalanceResponse>({
    queryKey: ["wallet-balance"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.wallet.balance),
  });
};

export const useGetWalletTransactions = (params?: Record<string, any>) => {
  const queryString = params
    ? `?${new URLSearchParams(params).toString()}`
    : "";
  return useQuery<WalletTransactionsResponse>({
    queryKey: ["wallet-transactions", params],
    queryFn: () =>
      apiUtils.get(`${API_ENDPOINTS.wallet.transactions}${queryString}`),
  });
};

export const useGetRecentBeneficiaries = () => {
  return useQuery<BeneficiariesResponse>({
    queryKey: ["wallet-beneficiaries"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.wallet.recentBeneficiaries),
  });
};

export const useFindBeneficiary = (payload: Partial<Beneficiary>) => {
  return useQuery<BeneficiariesResponse>({
    queryKey: ["wallet-find-beneficiary", payload],
    queryFn: () => apiUtils.post(API_ENDPOINTS.wallet.findBeneficiary, payload),
    enabled: !!payload,
  });
};

export const useWalletTransfer = () => {
  const queryClient = useQueryClient();
  return useMutation<WithdrawResponse, unknown, WithdrawRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.wallet.transfer, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wallet-balance"] });
    },
  });
};

export const useWalletWithdraw = () => {
  const queryClient = useQueryClient();
  return useMutation<WithdrawResponse, unknown, WithdrawRequest>({
     mutationFn: (payload) => 
       apiUtils.post(API_ENDPOINTS.wallet.withdraw, payload),
    onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ["wallet-balance"] });
    },
  });
};

export const useWithdrawToBank = () => {
  const queryClient = useQueryClient();
  return useMutation<WithdrawToBankResponse, unknown, withdrawToBankRequest>({
     mutationFn: (payload) => 
       apiUtils.post(API_ENDPOINTS.wallet.withdrawToBank, payload),
     onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ["wallet-balance"] });
     },
  });
};


export const useGetVirtualAccounts = () => {
  return useQuery<any>({
    queryKey: ["wallet-virtual-accounts"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.wallet.getVirtualAccounts),
  });
};

export const useGenerateVirtualAccount = () => {
  return useMutation<any, unknown, any>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.wallet.generateVirtualAccount, payload),
  });
};

export const useFundWallet = ()  => {
  const queryClient = useQueryClient();

  return useMutation<FundWalletResponse, unknown, FundWalletRequest>({
    mutationFn: (payload) => apiUtils.post(API_ENDPOINTS.wallet.fund, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wallet-balance"] });
    },
  });
};

export const useDepositRequest = () => {
  return useMutation<any, unknown, any>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.wallet.depositRequest, payload),
  });
};

export const useVerifyWalletTransaction = () => {
  return useMutation<any, unknown, { reference: string }>({
    mutationFn: (payload) =>
      apiUtils.getWithParams(API_ENDPOINTS.wallet.verifyTransaction, payload),
  });
};

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiUtils } from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/urls";
import {
  UserBankAccount,
  UserBankAccountsResponse,
  VerifyBankAccountRequest,
  VerifyBankAccountResponse,
  AddBankAccountRequest,
  AddBankAccountResponse,
  DeleteBankAccountRequest,
  DeleteBankAccountResponse,
  VerifyBankResponse,
  SaveBankAccountResponse,
  VerifyBankRequest,
  SaveBankAccountRequest
} from "@/types/bankAccounts";


export const useGetUserBankAccounts = () => {
  return useQuery<SaveBankAccountResponse>({
    queryKey: ["user-bank-accounts"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.bankAccounts.get),
  });
};

export const useVerifyBankAccount = () =>
  useMutation<VerifyBankAccountResponse, unknown, VerifyBankAccountRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.bankAccounts.verify, payload),
  });

export const useVerifyBankAccountCopy = () =>
  useMutation<VerifyBankAccountResponse, unknown, VerifyBankAccountRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.bankAccounts.verifyCopy, payload),
  });

export const useAddBankAccount = () => {
  const queryClient = useQueryClient();
  return useMutation<AddBankAccountResponse, unknown, AddBankAccountRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.bankAccounts.add, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-bank-accounts"] });
    },
  });
};

export const useVerifyBank = () => 
   useMutation<VerifyBankResponse, unknown, VerifyBankRequest>({
     mutationFn: (payload) => 
      apiUtils.post(API_ENDPOINTS.bankAccounts.verify, payload),
});

export const useSaveBankAccount = () => {
  const queryClient = useQueryClient();
  return useMutation<SaveBankAccountResponse, unknown, SaveBankAccountRequest>({
    mutationFn: (payload) => 
      apiUtils.post(API_ENDPOINTS.bankAccounts.add, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-bank-accounts"] });
    },
  });
};

export const useDeleteBankAccount = () => {
  const queryClient = useQueryClient();
  return useMutation<
    DeleteBankAccountResponse,
    unknown,
    DeleteBankAccountRequest
  >({
    mutationFn: (payload) =>
      apiUtils.deleteWithParams(API_ENDPOINTS.bankAccounts.delete, {
        id: String(payload.id),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-bank-accounts"] });
    },
  });
};

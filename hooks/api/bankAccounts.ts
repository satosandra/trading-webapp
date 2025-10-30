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
} from "@/types/bankAccounts";

export const useGetUserBankAccounts = () => {
  return useQuery<UserBankAccountsResponse>({
    queryKey: ["user-bank-accounts"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.bankAccounts.get),
  });
};

export const useVerifyBankAccount = () => {
  return useMutation<
    VerifyBankAccountResponse,
    unknown,
    VerifyBankAccountRequest
  >((payload) => apiUtils.post(API_ENDPOINTS.bankAccounts.verify, payload));
};

export const useVerifyBankAccountCopy = () => {
  return useMutation<
    VerifyBankAccountResponse,
    unknown,
    VerifyBankAccountRequest
  >((payload) => apiUtils.post(API_ENDPOINTS.bankAccounts.verifyCopy, payload));
};

export const useAddBankAccount = () => {
  const queryClient = useQueryClient();
  return useMutation<AddBankAccountResponse, unknown, AddBankAccountRequest>(
    (payload) => apiUtils.post(API_ENDPOINTS.bankAccounts.add, payload),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(["user-bank-accounts"]);
      },
    }
  );
};

export const useDeleteBankAccount = () => {
  const queryClient = useQueryClient();
  return useMutation<
    DeleteBankAccountResponse,
    unknown,
    DeleteBankAccountRequest
  >(
    (payload) =>
      apiUtils.deleteWithParams(API_ENDPOINTS.bankAccounts.delete, {
        id: String(payload.id),
      }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(["user-bank-accounts"]);
      },
    }
  );
};

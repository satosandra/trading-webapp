import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BiLoader, BiTrash } from "react-icons/bi";
import { SavedBankAccount, UserBankAccount } from "@/types/bankAccounts";
import { useDeleteBankAccount } from "@/hooks/api/bankAccounts";
import { popup } from "@/hooks/custom-toast";

export default function AddedBank({
  account,
  isEditMode,
}: {
  account: SavedBankAccount;
  isEditMode?: boolean;
}) {
  const { isPending: deleting, mutateAsync: deleteAccount } =
    useDeleteBankAccount();

  const deleteBankAccount = async () => {
    await deleteAccount(
      { id: account._id },
      {
        onSuccess: () => popup.success("Bank account deleted"),
        onError: (error: any) =>
          popup.error(
            error?.response?.data.message ||
              error?.message ||
              "Error deleting bank account"
          ),
      }
    );
  };

  return (
    <div className="bg-card dark:bg-foreground/10 min-h-[70px] w-full rounded flex gap-2 items-center p-2 md:p-3 lg:p-4">
      <Avatar className="h-[60px] w-[60px] aspect-square">
        <AvatarImage src={account.avatar_url} />
        <AvatarFallback className="text-2xl font-semibold bg-background text-foreground">
            {account.accountName.split(" ")[0][0]}
            {account.accountName.split(" ")[1]?.[0]}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <h3 className="text-sm font-medium text-foreground">
          {account.accountName}
        </h3>
        <p className="text-content/70 dark:text-foreground/70 text-sm font-medium">
          {account.bankName} | {account.accountNumber}
        </p>
      </div>
      {isEditMode && (
        <button onClick={deleteBankAccount} disabled={deleting}>
          {deleting ? <BiLoader /> : <BiTrash className="text-red-500" />}
        </button>
      )}
    </div>
  );
}

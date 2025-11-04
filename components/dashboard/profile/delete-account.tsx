"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useDeactivateUser } from "@/hooks/api/user";
import { popup } from "@/hooks/custom-toast";
import { BiLoader } from "react-icons/bi";
import { FiDelete } from "react-icons/fi";
import { IoIosLogOut } from "react-icons/io";

export function DeleteAccount() {
  const { isPending, mutateAsync: deactivate } = useDeactivateUser();

  const deactivateAccount = async () => {
    deactivate(undefined, {
      onError: (error: any) =>
        popup.error(
          error?.response?.data?.message ||
            error?.message ||
            "Error deactivating account"
        ),
      onSuccess: () => popup.success("Account deactivated!"),
    });
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger className="flex gap-2 w-full justify-start py-2 text-left shadow-none rounded h-[45px] items-center text-sm md:text-base text-red-500 font-semibold border-none">
        <FiDelete className="text-2xl" />
        Delete account
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Deactivate account</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to deactivate this account?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="rounded">Cancel</AlertDialogCancel>
          <Button
            variant={"destructive"}
            onClick={deactivateAccount}
            className="rounded"
            disabled={false}
          >
            {isPending ? (
              <>
                <BiLoader className="text-2xl animate-spin" /> Deactivating...
              </>
            ) : (
              <>
                <IoIosLogOut className="text-2xl" /> Deactivate
              </>
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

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
import { BiLoader } from "react-icons/bi";
import { FiDelete } from "react-icons/fi";
import { IoIosLogOut } from "react-icons/io";

export function DeleteAccount() {
  return (
    <AlertDialog>
      <AlertDialogTrigger className="flex gap-2 w-full justify-start py-2 text-left shadow-none rounded h-[45px] items-center text-sm md:text-base text-red-500 font-semibold border-none">
        <FiDelete className="text-2xl" />
        Delete account
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete account</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete this account?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="rounded">Cancel</AlertDialogCancel>
          <Button variant={"destructive"} className="rounded" disabled={false}>
            {false ? (
              <>
                <BiLoader className="text-2xl animate-spin" /> Deleting...
              </>
            ) : (
              <>
                <IoIosLogOut className="text-2xl" /> Delete
              </>
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

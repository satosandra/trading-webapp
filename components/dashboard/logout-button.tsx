"use client";
import { useState } from "react";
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
import { useLogout } from "@/hooks/api/auth";
import { BiLoader, BiLogOut } from "react-icons/bi";
import { IoIosLogOut } from "react-icons/io";

export function LogOutButton() {
  const { mutateAsync: logOut, isPending } = useLogout();
  const [open, setOpen] = useState(false);

  const signOut = async () => {
    await logOut();
    setOpen(false);
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger className="flex gap-2 w-full justify-start px-4 py-2 text-left shadow-none bg-card dark:bg-white/90 rounded h-[45px] items-center text-sm text-content dark:text-background hover:bg-white hover:text-primary border-none">
        <BiLogOut className="text-2xl" />
        Log Out
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Log Out</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to log out from this account?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="rounded">Cancel</AlertDialogCancel>
          <Button className="rounded" disabled={false} onClick={signOut}>
            {isPending ? (
              <>
                <BiLoader className="text-2xl animate-spin" /> Logging out...
              </>
            ) : (
              <>
                <IoIosLogOut className="text-2xl" /> Log Out
              </>
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

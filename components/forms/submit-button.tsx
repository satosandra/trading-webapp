"use client";

import React from "react";
import { Button } from "../ui/button";
import { BiLoader } from "react-icons/bi";
import { UseFormReturn } from "react-hook-form";

export default function SubmitButton({
  loadingText,
  text,
  loading,
}: {
  loadingText: string;
  text: string;
  loading: boolean;
}) {
  return (
    <Button
      disabled={loading}
      type="submit"
      className="h-[45px] w-full bg-foreground text-background font-semibold rounded-full disabled:bg-primary/70"
    >
      {loading ? (
        <>
          <BiLoader className="text-2xl animate-spin" /> {loadingText}
        </>
      ) : (
        <>{text}</>
      )}
    </Button>
  );
}

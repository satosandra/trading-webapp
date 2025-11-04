// TransactionTable.jsx
"use client";

import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Referral } from "@/types/referrals";
import { currencyFormatter } from "@/lib/utils";
import EmptyTable from "./empty-table";

export default function ReferralTable({
  referrals,
}: {
  referrals: Referral[];
}) {
  if (referrals.length < 1)
    return <EmptyTable message="No referrals to show" />;

  return (
    <div className="w-full overflow-x-auto">
      <Table className="min-w-[350px] w-full">
        <TableHeader>
          <TableRow className="bg-card dark:bg-foreground/10 h-[45px]">
            <TableHead>Name</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Email address</TableHead>
            <TableHead>Date joined</TableHead>
            <TableHead>Amount earned</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {referrals.map((referral) => (
            <TableRow>
              <TableCell className="min-w-[200px] md:w-auto">
                <div className="flex items-center gap-2">
                  <Image src="/rachel.png" height={50} width={50} alt="" />
                  <div>
                    <p className="text-sm text-foreground">
                      {referral.referred.firstname} {referral.referred.lastname}
                    </p>
                    <p className="text-xs text-content dark:text-white/70">
                      @{referral.referred.username}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="default" className="bg-green-600">
                  {referral.paid}
                </Badge>
              </TableCell>
              <TableCell>{referral.referred.email}</TableCell>
              <TableCell>
                {new Date().toLocaleDateString(referral.referred.created_at)}
              </TableCell>
              <TableCell>{currencyFormatter(referral.amount)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

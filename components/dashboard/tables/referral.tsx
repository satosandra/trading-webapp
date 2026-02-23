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
  totalReferralBonusEarned,
}: {
  referrals: Referral[];
  totalReferralBonusEarned: number;
}) {
  if (!referrals || referrals.length === 0) {
    return <EmptyTable message="No referrals yet. Share your referral code to start earning!" />;
  }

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
          {referrals.filter((referral) => referral.refereeId).map((referral) => (
              <TableRow key={referral._id}>
              <TableCell className="min-w-[200px] md:w-auto">
                <div className="flex items-center gap-2">
                  <Image src="/rachel.png" height={50} width={50} alt="" />
                  <div>
                    <p className="text-sm text-foreground">
                     {referral.referredId?.firstname ?? "Deleted User"} {referral.referredId?.lastname ?? ""}
                   </p>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge 
                 variant="default" 
                 className={
                  referral.status === "paid"
                  ? "bg-green-600"
                  : "bg-yellow-600"
                 }
                 >
                  {referral.referredId?.status ?? "N/A"}
                </Badge>
              </TableCell>
              <TableCell>{referral.referredId?.email ?? "N/A"}</TableCell>
              <TableCell>
                 {referral.referredId?.createdAt 
                  ? new Date(referral.referredId.createdAt).toLocaleDateString()
                 : "N/A"}
               </TableCell>
              <TableCell>
                {currencyFormatter(referral.totalAmount)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

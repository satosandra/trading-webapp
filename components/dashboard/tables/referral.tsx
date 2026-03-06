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
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden flex-shrink-0">
                    {referral?.referredId?.avatar ? (
                      <img src={referral.referredId.avatar} className="h-full w-full object-cover" alt="" />
                    ): (
                     <span className="text-xs font-bold text-primary">
                       {referral.referredId?.firstname?.[0]?.toUpperCase()}
                     </span>
                    )}
                  </div>
                  <p className="text-sm text-foreground">
                  {referral.referredId?.username || referral.referredId?.firstname || "Deleted User"}
                  </p>
                </div>
              </TableCell>
              <TableCell>
                <Badge 
                 variant="default" 
                 className={referral.referredId?.status === "active" ? "!bg-greed-600 text-white" : "!bg-yellow-600 text-white"}
                 >
                  {referral.referredId?.status ?? "N/A"}
                </Badge>
              </TableCell>
              <TableCell>{referral.referredId?.email ?? "N/A"}</TableCell>
              <TableCell>
                 {referral.referredId?.createdAt
                   ? new Date(referral.referredId.createdAt).toLocaleDateString("en-US", {
                     month: "short", day: "2-digit", year: "numeric"
                    }) + " - " + new Date(referral.referredId.createdAt).toLocaleTimeString("en-US", {
                    hour: "2-digit", minute: "2-digit", hour12: true
                  })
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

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
          {referrals.map((referral) => (
            <TableRow key={referral._id}>
              <TableCell className="min-w-[200px] md:w-auto">
                <div className="flex items-center gap-2">
                  <Image src="/rachel.png" height={50} width={50} alt="" />
                  <div>
                    <p className="text-sm text-foreground">
                      {referral.refereeId.firstname.charAt(0)} {referral.refereeId.lastname.charAt(0)}
                    </p>
                    {referral.refereeId.username && (
                      <p className="text-xs text-content dark:text-white/70">
                        @{referral.refereeId.username}
                      </p>
                    )}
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
                  {referral.status === "paid" ? "Paid" : "Pending"}
                </Badge>
              </TableCell>
              <TableCell>{referral.refereeId.email}</TableCell>
              <TableCell>
                {new Date(referral.refereeId.createdAt).toLocaleDateString()}
              </TableCell>
              <TableCell>
                {referral.status === "paid" 
                  ? currencyFormatter(referral.bonusAmount || 5000)
                  : "Pending"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

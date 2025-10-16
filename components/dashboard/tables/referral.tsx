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

export default function ReferralTable() {
  return (
    <div className="w-full overflow-x-auto">
      <Table className="min-w-[350px] rounded-md overflow-hidden">
        {/* <TableCaption>A list of your recent invoices.</TableCaption> */}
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
          <TableRow>
            <TableCell className="min-w-[200px] md:w-auto">
              <div className="flex items-center gap-2">
                <Image src="/rachel.png" height={50} width={50} alt="" />
                <div>
                  <p className="text-sm text-foreground">Adefemi Rachel</p>
                  <p className="text-xs text-content dark:text-white/70">
                    @Arachel
                  </p>
                </div>
              </div>
            </TableCell>
            <TableCell>
              <Badge variant="default" className="bg-green-600">
                Active
              </Badge>
            </TableCell>
            <TableCell>adefemi@gmail.com</TableCell>
            <TableCell>{new Date().toLocaleDateString()}</TableCell>
            <TableCell>$250.00</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}

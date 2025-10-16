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

export default function TransactionTable() {
  return (
    <div className="w-full overflow-x-auto">
      <Table className="min-w-[350px] rounded-md overflow-hidden">
        {/* <TableCaption>A list of your recent invoices.</TableCaption> */}
        <TableHeader>
          <TableRow className="bg-card dark:bg-foreground/10 h-[45px]">
            <TableHead>Transaction Type</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Action</TableHead>
            <TableHead>Date | Time</TableHead>
            <TableHead>Quantity</TableHead>
            <TableHead>Amount (#)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>
              <div className="flex items-center gap-2">
                <Image src="/trade-crypto.png" height={50} width={50} alt="" />
                <div>
                  <p className="text-sm text-foreground">Bitcoin</p>
                  <p className="text-xs text-content dark:text-white/70">BTC</p>
                </div>
              </div>
            </TableCell>
            <TableCell>
              <Badge variant="default" className="bg-green-600">
                Success
              </Badge>
            </TableCell>
            <TableCell>Buy</TableCell>
            <TableCell>
              {new Date().toLocaleDateString()} |{" "}
              {new Date().toLocaleTimeString()}
            </TableCell>
            <TableCell>2</TableCell>
            <TableCell>$250.00</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}

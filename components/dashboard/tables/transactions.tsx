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
import EmptyTable from "./empty-table";
import { TransactionItem } from "@/types/transactions";
import { cn, currencyFormatter } from "@/lib/utils";

export default function TransactionTable({
  transactions,
}: {
  transactions: TransactionItem[];
}) {
  if (transactions.length < 1)
    return <EmptyTable message="No transactions found" />;

  const getStatusColor = (
    status: "successful" | "failed" | "pending" | "reversed"
  ) => {
    switch (status) {
      case "failed":
        return "bg-red-500";
      case "pending":
        return "bg-yellow-600";
      case "reversed":
        return "bg-red-600";
      case "successful":
        return "bg-green-600";
      default:
        return "bg-green-500";
    }
  };

  return (
    <div className="w-full overflow-x-auto">
      <Table className="min-w-[350px] rounded-md overflow-hidden">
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
          {transactions.map((transaction) => (
            <TableRow>
              <TableCell>
                {transaction.type === "crypto" ? (
                  <div className="flex items-center gap-2">
                    <Image
                      src="/trade-crypto.png"
                      height={50}
                      width={50}
                      alt=""
                    />
                    <div>
                      <p className="text-sm text-foreground">Bitcoin</p>
                      <p className="text-xs text-content dark:text-white/70">
                        BTC
                      </p>
                    </div>
                  </div>
                ) : transaction.type === "giftcard" ? (
                  <div className="flex items-center gap-2">
                    <Image
                      src="/trade-giftcard.png"
                      height={50}
                      width={50}
                      alt=""
                    />
                    <div>
                      <p className="text-sm text-foreground">Amazon</p>
                      <p className="text-xs text-content dark:text-white/70">
                        Amazon Giftcard $25
                      </p>
                    </div>
                  </div>
                ) : (
                  transaction.type
                )}
              </TableCell>
              <TableCell>
                <Badge
                  variant="default"
                  className={cn(getStatusColor(transaction.status as any))}
                >
                  {transaction.status}
                </Badge>
              </TableCell>
              <TableCell>{transaction.type}</TableCell>
              <TableCell>
                {new Date(transaction.created_at).toLocaleDateString()} |{" "}
                {new Date(transaction.created_at).toLocaleTimeString()}
              </TableCell>
              <TableCell>N/A</TableCell>
              <TableCell>{currencyFormatter(transaction.amount)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

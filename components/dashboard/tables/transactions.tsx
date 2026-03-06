// TransactionTable.jsx
"use client";

import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import EmptyTable from "./empty-table";
import { TransactionItem } from "@/types/transactions";
import { cn, currencyFormatter } from "@/lib/utils";
import { IoCopyOutline, IoCheckmarkOutline } from "react-icons/io5";

export default function TransactionTable({
  transactions,
  onRowClick,
  showCardType = false,
  tableType,
}: {
  transactions: TransactionItem[];
  onRowClick?: (reference: string) => void;
  showCardType?: boolean;
  tableType?: "crypto" | "giftcard" | "default";
}) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (e: React.MouseEvent, reference: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(reference);
    setCopiedId(reference);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (transactions.length < 1)
    return <EmptyTable message="No recent transactions" />;

  const getStatusColor = (
    status: "success" | "failed" | "processing" | "pending"
  ) => {
    switch (status) {
      case "failed":
        return "bg-red-500";
      case "processing":
      case "pending":
        return "bg-yellow-600";
      case "success":
        return "bg-green-600";
      default:
        return "bg-gray-500";
    }
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    const date = d.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    const time = d.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
    return { date, time };
  };

  return (
    <div>
      <Table className="rounded-md">
        <TableHeader>
          <TableRow className="bg-card dark:bg-foreground/10 h-[45px]">
            {/* Col 1 - Asset Name */}
            {tableType === "crypto" && <TableHead>Asset Name</TableHead>}

            {/* Col 2 - Type */}
            <TableHead>Transaction Type</TableHead>

            {/* Col 3 - Transaction ID (crypto only) */}
            {tableType === "crypto" && (
              <TableHead>Transaction ID</TableHead>
            )}

            {/* Col 4 - Amount NGN */}
            <TableHead>Amount (₦)</TableHead>

            {/* Col 5 - Amount USD (crypto only) */}
            {tableType === "crypto" && (
              <TableHead>Amount ($)</TableHead>
            )}

            {/* Col 6 - Card Type (giftcard only) */}
            {showCardType && (
              <TableHead>Card Type</TableHead>
            )}

            {/* Col 7 - Date & Time */}
            <TableHead>Date & Time</TableHead>

            {/* Col 8 - Status */}
            <TableHead>Status</TableHead>

            {/* Col 9 - Action */}
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {transactions.map((transaction) => (
            <TableRow
              key={transaction.id}
              className="cursor-pointer hover:bg-muted/50"
            >
              {/* Col 1 - Asset Name + Icon */}
             {tableType === "crypto" && (
               <TableCell>
                <div className="flex items-center gap-2">
                  {transaction.iconUrl ? (
                    <Image
                      src={transaction.iconUrl}
                      height={32}
                      width={32}
                      alt="Asset Logo"
                      className="rounded-full"
                    />
                  ) : (
                    <div className={cn(
                      "h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0",
                      transaction.direction === "CREDIT"
                        ? "bg-green-100"
                        : "bg-red-100"
                    )}>
                      <span className="text-base">
                        {transaction.direction === "CREDIT" ? "↓" : "↑"}
                      </span>
                    </div>
                  )}
                  <p className="text-sm font-medium text-foreground capitalize">
                    {transaction.provider}
                  </p>
                </div>
              </TableCell>
             )}

              {/* Col 2 - Type */}
              <TableCell>
                <p className="text-sm capitalize">
                 {transaction.type
                   .replace(/_/g, " ")
                   .toLowerCase()
                   .replace(/\b\w/g, (c) => c.toUpperCase())}
                </p>
              </TableCell>

              {/* Col 3 - Transaction ID with copy (crypto only) */}
              {tableType === "crypto" && (
                <TableCell>
                  <div className="flex items-center gap-1">
                    <p className="text-xs text-foreground truncate max-w-[100px]">
                      {transaction.reference}
                    </p>
                    <button onClick={(e) => handleCopy(e, transaction.reference)}>
                      {copiedId === transaction.reference ? (
                        <IoCheckmarkOutline className="text-green-500 text-sm" />
                      ) : (
                        <IoCopyOutline className="text-content dark:text-white/60 hover:text-primary text-sm" />
                      )}
                    </button>
                  </div>
                </TableCell>
              )}

              {/* Col 4 - Amount NGN */}
              <TableCell className="font-semibold">
                <span
                  className={
                    transaction.direction === "CREDIT"
                      ? "text-green-600"
                      : "text-red-600"
                  }
                >
                  {transaction.direction === "CREDIT" ? "+" : "-"}
                  {currencyFormatter(transaction.amount)}
                </span>
              </TableCell>

              {/* Col 5 - Amount USD (crypto only) */}
              {tableType === "crypto" && (
                <TableCell className="text-sm">
                  {transaction.amountUSD 
                    ? `$${transaction.amountUSD.toLocaleString()}`
                    : "N/A"}
                </TableCell>
              )}

              {/* Col 6 - Card Type (giftcard only) */}
              {showCardType && (
                <TableCell>
                  <p className="text-sm capitalize">
                    {transaction.cardType || "N/A"}
                  </p>
                </TableCell>
              )}

              {/* Col 7 - Date & Time */}
              <TableCell className="text-sm">
                <p>{formatDate(transaction.createdAt).date}</p>
                <p className="text-content dark:text-white/50 text-xs">{formatDate(transaction.createdAt).time}</p>
              </TableCell>

              {/* Col 8 - Status */}
              <TableCell>
                <Badge className={getStatusColor(transaction.status as any)}>
                  {transaction.status}
                </Badge>
              </TableCell>

              {/* Col 9 - View Button */}
              <TableCell>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>  onRowClick?.(transaction.reference)}
                  className="rounded-full text-xs h-[30px] px-3"
                >
                  View
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
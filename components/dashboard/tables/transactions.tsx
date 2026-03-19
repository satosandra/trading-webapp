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
import TransactionDetailModal from "@/components/modals/transaction-details-modal";
import GiftcardTransactionDetailModal from "@/components/modals/giftcard-details-modal";
import CryptoTransactionDetailModal from "@/components/modals/crypto-details-modal";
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
  const [selectedRef, setSelectedRef] = useState<string | null>(null);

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

  const isGiftcard = tableType === "giftcard" || showCardType;
  const isCrypto = tableType === "crypto";

  return (
    <div className="w-full overflow-x-auto">
      <Table className="rounded-md table-auto w-full min-w-max">
        <TableHeader>
          <TableRow className="bg-card dark:bg-foreground/10 h-[45px]">

            {/* Giftcard: Logo + Name */}
            {isGiftcard && <TableHead className="min-w-[160px]">Giftcard</TableHead>}

            {/* Crypto: Asset Name */}
            {isCrypto && <TableHead className="min-w-[140px]">Asset Name</TableHead>}

            {/* Giftcard: Quantity */}
            {isGiftcard && <TableHead className="min-w-[80px]">Qty</TableHead>}

            {/* Giftcard: Giftcard Type (buy/sell) */}
            {isGiftcard && <TableHead className="min-w-[110px]">Type</TableHead>}

            {/* Default + Crypto: Transaction Type */}
            {!isGiftcard && <TableHead className="min-w-[130px]">Transaction Type</TableHead>}

            {/* Default: Transaction ID */}
            {!isGiftcard && !isCrypto && (
              <TableHead className="min-w-[220px]">Transaction ID</TableHead>
            )}

            {/* Crypto: Transaction ID */}
            {isCrypto && <TableHead className="min-w-[220px]">Transaction ID</TableHead>}

            {/* All: Amount NGN */}
            <TableHead className="min-w-[120px]">Amount (₦)</TableHead>

            {/* Crypto: Amount USD */}
            {isCrypto && <TableHead className="min-w-[100px]">Amount ($)</TableHead>}

            {/* All: Date & Time */}
            <TableHead className="min-w-[110px]">Date & Time</TableHead>

            {/* All: Status */}
            <TableHead className="min-w-[90px]">Status</TableHead>

            {/* All: Action */}
            <TableHead className="min-w-[70px]">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {transactions.map((transaction) => (
            <TableRow 
              key={transaction.id} 
              className="hover:bg-muted/50"
              onClick={() => setSelectedRef(transaction.reference)}
              >

              {/* Giftcard: Logo + Name cell */}
              {isGiftcard && (
                <TableCell className="py-2">
                  <div className="flex items-center gap-2">
                    {transaction.iconUrl ? (
                      <img
                        src={transaction.iconUrl}
                        className="h-6 w-6 rounded-full object-cover flex-shrink-0"
                        alt=""
                      />
                    ) : (
                      <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs">🎁</span>
                      </div>
                    )}
                    <p className="text-xs font-medium capitalize">
                      {transaction.provider}
                    </p>
                  </div>
                </TableCell>
              )}

              {/* Crypto: Asset Name + Icon cell */}
              {isCrypto && (
                <TableCell className="py-2">
                  <div className="flex items-center gap-2">
                    {transaction.iconUrl ? (
                      <Image
                        src={transaction.iconUrl}
                        height={28}
                        width={28}
                        alt="Asset Logo"
                        className="rounded-full flex-shrink-0"
                      />
                    ) : (
                      <div className={cn(
                        "h-7 w-7 rounded-full flex items-center justify-center flex-shrink-0",
                        transaction.direction === "CREDIT" ? "bg-green-100" : "bg-red-100"
                      )}>
                        <span className="text-sm">
                          {transaction.direction === "CREDIT" ? "↓" : "↑"}
                        </span>
                      </div>
                    )}
                    <p className="text-xs font-medium text-foreground capitalize">
                      {transaction.provider}
                    </p>
                  </div>
                </TableCell>
              )}

              {/* Giftcard: Quantity cell */}
              {isGiftcard && (
                <TableCell className="py-2 text-xs">
                  {transaction.description || "1"}
                </TableCell>
              )}

              {/* Giftcard: Type cell (buy/sell) */}
              {isGiftcard && (
                <TableCell className="py-2">
                  <p className="text-xs capitalize">
                    {transaction.purpose || transaction.type}
                  </p>
                </TableCell>
              )}

              {/* Default + Crypto: Transaction Type cell */}
              {!isGiftcard && (
                <TableCell className="py-2">
                  <p className="text-xs capitalize">
                    {(transaction.displayType && transaction.displayType.trim() !== "") 
                       ? transaction.displayType
                       : transaction.purpose
                        ? transaction.purpose
                        : transaction.type 
                           .replace(/_/g, " ")
                           .toLowerCase()
                           .replace(/\b\w/g, (c) => c.toUpperCase())}
                  </p>
                </TableCell>
              )}

              {/* Default: Transaction ID — full, no truncation */}
              {!isGiftcard && !isCrypto && (
                <TableCell className="py-2">
                  <div className="flex items-center gap-1.5">
                    <p className="text-xs text-foreground font-mono">
                      {transaction.reference}
                    </p>
                    <button onClick={(e) => handleCopy(e, transaction.reference)}>
                      {copiedId === transaction.reference ? (
                        <IoCheckmarkOutline className="text-green-500 text-sm flex-shrink-0" />
                      ) : (
                        <IoCopyOutline className="text-content dark:text-white/60 hover:text-primary text-sm flex-shrink-0" />
                      )}
                    </button>
                  </div>
                </TableCell>
              )}

              {/* Crypto: Transaction ID — full, no truncation */}
              {isCrypto && (
                <TableCell className="py-2">
                  <div className="flex items-center gap-1.5">
                    <p className="text-xs text-foreground font-mono">
                      {transaction.reference}
                    </p>
                    <button onClick={(e) => handleCopy(e, transaction.reference)}>
                      {copiedId === transaction.reference ? (
                        <IoCheckmarkOutline className="text-green-500 text-sm flex-shrink-0" />
                      ) : (
                        <IoCopyOutline className="text-content dark:text-white/60 hover:text-primary text-sm flex-shrink-0" />
                      )}
                    </button>
                  </div>
                </TableCell>
              )}

              {/* All: Amount NGN */}
              {/* <TableCell className="py-2 font-semibold">
                <span className={transaction.direction === "CREDIT" ? "text-green-600 text-xs" : "text-red-600 text-xs"}>
                  {transaction.direction === "CREDIT" ? "+" : "-"}
                  {currencyFormatter(transaction.amount)}
                </span>
              </TableCell> */}
              <TableCell className="py-2 font-semibold">
               {transaction.reviewAmount ? (
                <div className="flex flex-col gap-0.5">
                <span className="text-red-500 text-xs line-through">
                 {currencyFormatter(transaction.amount)}
                </span>
               <span className="text-green-600 text-xs">
                +{currencyFormatter(transaction.reviewAmount)}
              </span>
              </div>
             ) : (
             <span className={transaction.direction === "CREDIT" ? "text-green-600 text-xs" : "text-red-600 text-xs"}>
               {transaction.direction === "CREDIT" ? "+" : "-"}
                {currencyFormatter(transaction.amount)}
             </span>
            )}
          </TableCell>

              {/* Crypto: Amount USD */}
              {isCrypto && (
                <TableCell className="py-2 text-xs">
                  {transaction.amountUSD
                    ? `$${transaction.amountUSD.toLocaleString()}`
                    : "N/A"}
                </TableCell>
              )}

              {/* All: Date & Time */}
              <TableCell className="py-2 text-xs">
                <p>{formatDate(transaction.createdAt).date}</p>
                <p className="text-content dark:text-white/50 text-[10px]">
                  {formatDate(transaction.createdAt).time}
                </p>
              </TableCell>

              {/* All: Status */}
              <TableCell className="py-2">
                <Badge className={`${getStatusColor(transaction.status as any)} text-[10px] px-2 py-0.5`}>
                  {transaction.status}
                </Badge>
              </TableCell>

              <TableCell className="py-2">
                <button
                  onClick={(e) => { e.stopPropagation(); setSelectedRef(transaction.reference); }}
                  className="text-xs bg-[#122536] dark:bg-white text-white dark:text-[#122536] px-3 py-1.5 rounded-full font-medium hover:opacity-90 transition-opacity cursor-pointer"
                >
                 View 
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      
        {/* Modal Implementation */}
        {selectedRef && (
         isGiftcard  
          ? <GiftcardTransactionDetailModal reference={selectedRef} onClose={() => setSelectedRef(null)} />
          : isCrypto 
            ? <CryptoTransactionDetailModal reference={selectedRef} onClose={() => setSelectedRef(null)} />
            : <TransactionDetailModal reference={selectedRef} onClose={() => setSelectedRef(null)} />
        )}
    </div>
  );
}
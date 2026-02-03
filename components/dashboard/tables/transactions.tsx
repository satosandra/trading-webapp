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
  onRowClick,
  showCardType = false,
}: {
  transactions: TransactionItem[];
  onRowClick?: (reference: string) => void;
  showCardType?: boolean;
}) {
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

  return (
    <>
    <div className="w-full overflow-x-auto">
      <Table className="min-w-[350px] rounded-md overflow-hidden">
        <TableHeader>
          <TableRow className="bg-card dark:bg-foreground/10 h-[45px]">
            <TableHead>Transaction Type</TableHead>
            <TableHead>Status</TableHead>
            {/* <TableHead>Description</TableHead> */}
            {showCardType && <TableHead>Card Type</TableHead> }
            <TableHead>Date | Time</TableHead>
            {/* <TableHead>Quantity</TableHead> */}
            <TableHead>Amount (₦)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((transaction) => 
            <TableRow 
              key={transaction.id}
              onClick={() => onRowClick?.(transaction.reference)}
              className="cursor-pointer hover:bg-muted/50"
              >
              <TableCell className="min-w-[200px]">
                 <div className="flex items-center gap-2">
                <div className={cn(
                  "h-10 w-10 rounded-full flex items-center justify-center",
                  transaction.direction === "CREDIT" ? "bg-green-100" : "bg-red-100"
                )}>
                <span className="text-xl">
                    {transaction.direction === "CREDIT" ? "↓" : "↑"}
                 </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground capitalize">
                     {transaction.type.replace(/_/g, " ")}
                  </p>
                  <p className="text-xs text-content dark:text-white/70">
                    {transaction.provider}
                  </p>
                </div>
               </div>
              </TableCell>

              <TableCell>
                <Badge className={getStatusColor(transaction.status as any)}>
                   {transaction.status}
                </Badge>
              </TableCell>

              {/* <TableCell className="max-w-[250px]">
                <p className="text-sm truncate">{transaction.description}</p>
              </TableCell> */}

             {showCardType && (
               <TableCell className="max-w-[250px]">
                   <p className="text-sm capitalize">{transaction.cardType || "N/A"}</p>
               </TableCell>
             )}

              <TableCell className="text-sm">
               {new Date(transaction.createdAt).toLocaleDateString()} |{" "}
               {new Date(transaction.createdAt).toLocaleTimeString()}
              </TableCell>

              <TableCell className="font-semibold">
                <span className={
                  transaction.direction === "CREDIT" 
                   ? "text-green-600"
                   : "text-red-600"
                }>
                  {transaction.direction === "CREDIT" ? "+" : "-"}
                  {currencyFormatter(transaction.amount)}
                </span>
              </TableCell>
            </TableRow>
          )}
          {/* {transactions.map((transaction) => (
            <TableRow key={transaction.id}>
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
          ))} */}
        </TableBody>
      </Table>
    </div>
    
    </>
  );
}

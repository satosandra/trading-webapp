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
import { Badge } from "@/components/ui/badge";
import { LeaderboardUser } from "@/types/leaderboard";
import EmptyTable from "./empty-table";
import { currencyFormatter } from "@/lib/utils";

export default function LeaderboardTable({
  leaderboard,
}: {
  leaderboard: LeaderboardUser[];
}) {
  if (leaderboard.length < 1)
    return <EmptyTable message="No leaderboard statistic available" />;

  return (
    <div className="w-full overflow-x-auto">
      <Table className="min-w-[350px] md:w-full">
        <TableHeader>
          <TableRow className="bg-card dark:bg-foreground/10 h-[45px]">
            <TableHead>S/N</TableHead>
            <TableHead>User</TableHead>
            <TableHead>Trades</TableHead>
            <TableHead>Volume traded</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {leaderboard.map((user, index) => (
            <TableRow key={index}>
              <TableCell>{index + 1}</TableCell>
              <TableCell>
                {user.firstname} {user.lastname}
              </TableCell>
              <TableCell>
                {user.crypto_amount +
                  user.total_gift_card_amount +
                  user.total_service_amount}
              </TableCell>
              <TableCell>
                {currencyFormatter(user.total_trade_volume)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

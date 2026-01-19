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
import { LeaderboardEntry } from "@/types/leaderboard";
import EmptyTable from "./empty-table";
import { currencyFormatter } from "@/lib/utils";

export default function LeaderboardTable({
  leaderboard,
}: {
  leaderboard: LeaderboardEntry[];
}) {
   if (leaderboard.length < 1)
     return <EmptyTable message="No leaderboard statistics available" />;

  return (
    <div className="w-full overflow-x-auto">
      <Table className="min-w-[350px] md:w-full">
        <TableHeader>
          <TableRow className="bg-card dark:bg-foreground/10 h-[45px]">
            {/* <TableHead>S/N</TableHead> */}
            <TableHead>Rank</TableHead>
            <TableHead>User</TableHead>
            <TableHead>Trades</TableHead>
            <TableHead>Volume traded</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {leaderboard.map((entry, index) => (
            <TableRow key={entry.user.id}>
              <TableCell>#{entry.rank}</TableCell>
              <TableCell>
                {entry.user.firstname} {entry.user.lastname}
              </TableCell>
              <TableCell>{entry.transactionCount}</TableCell>
              <TableCell>
                {currencyFormatter(entry.totalAmount)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

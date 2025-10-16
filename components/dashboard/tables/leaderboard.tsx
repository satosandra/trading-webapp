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

export default function LeaderboardTable() {
  return (
    <div className="w-full overflow-x-auto">
      <Table className="min-w-[350px] md:w-full">
        {/* <TableCaption>A list of your recent invoices.</TableCaption> */}
        <TableHeader>
          <TableRow className="bg-card dark:bg-foreground/10 h-[45px]">
            <TableHead>S/N</TableHead>
            <TableHead>User</TableHead>
            <TableHead>Trades</TableHead>
            <TableHead>Volume traded</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>1</TableCell>
            <TableCell>Adefemi Rachel</TableCell>
            <TableCell>5,689</TableCell>
            <TableCell>#120,000,000</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}

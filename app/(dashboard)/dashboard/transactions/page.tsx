import SearchTable from "@/components/dashboard/tables/search-table";
import TransactionTable from "@/components/dashboard/tables/transactions";
import React from "react";

export default function Page() {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-4 md:space-y-6">
      <div className="flex gap-4 items-center">
        <h2 className="text-lg md:text-xl font-medium text-primary tracking-tight">
          Recent transactions
        </h2>
        <SearchTable />
      </div>

      {/* Table */}

      <TransactionTable />
    </div>
  );
}

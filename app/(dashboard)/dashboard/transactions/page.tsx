"use client";

import FilterTable from "@/components/dashboard/tables/filter-table";
import SearchTable from "@/components/dashboard/tables/search-table";
import TransactionTable from "@/components/dashboard/tables/transactions";
import LoadingComponent from "@/components/loader";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useGetWalletTransactions } from "@/hooks/api/wallet";
import React, { useState } from "react";
import { IoFilterSharp } from "react-icons/io5";

export default function Page() {
  const router = useRouter();
  const [showFilter, setShowFilter] = useState(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterParams, setFilterParams] = useState<Record<string, any>>({});
  const { isPending: loading, data: transactions } = useGetWalletTransactions({
      page, 
      limit,
      ...filterParams
    });

   const handleFilter = (filters: any) => {
    const params: Record<string, any> = {};
    if (filters.status) params.status = filters.status;
    if (filters.type) params.type = filters.type;
    if (filters.startDate) params.startDate = filters.startDate;
    if (filters.endDate) params.endDate = filters.endDate;
    if (filters.startAmount) params.startAmount = filters.startAmount;
    if (filters.endAmount) params.endAmount = filters.endAmount;
    setFilterParams(params);
    setPage(1); // reset to page 1 on filter 
   }

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-4 md:space-y-6">
      <div className="flex gap-4 md:items-center justify-between">
        <div className="flex gap-4 md:items-center flex-col md:flex-row">
          <h2 className="text-lg md:text-xl font-medium text-primary tracking-tight">
            Recent transactions
          </h2>
          <SearchTable 
            placeholder="Search transaction history" 
            onSearch={(value) => setSearchQuery(value)}
            />
        </div>
        <Button
          onClick={() => setShowFilter(true)}
          className="h-[40px] w-[40px] flex justify-center rounded items-center"
        >
          <IoFilterSharp className="text-2xl" />
        </Button>
      </div>

      {/* Table */}
      {loading ? (
        <LoadingComponent />
      ) : (
        <div className="w-full max-w-[92vw] overflow-x-auto">
            <TransactionTable 
            transactions={(transactions?.data?.data || []).filter((tx: any) => 
              !searchQuery || 
               tx.reference?.toLowerCase().includes(searchQuery.toLowerCase()) ||
               tx.type?.toLowerCase().includes(searchQuery.toLowerCase()) ||
               tx.amount?.toString().includes(searchQuery) ||
               tx.purpose?.toLowerCase().includes(searchQuery.toLowerCase())
            )} 
           // onRowClick={(reference) => router.push(`/dashboard/transactions/${reference}`)}
            />
        </div>
      )}

      <FilterTable 
        setShowFilter={setShowFilter} 
        showFilter={showFilter} 
        onFilter={handleFilter}
      />
    </div>
  );
}

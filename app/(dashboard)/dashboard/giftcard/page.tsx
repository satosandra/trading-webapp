"use client";

import UserTransactionStats from "@/components/dashboard/stats/giftcard/user-transaction-stats";
import FilterTable from "@/components/dashboard/tables/filter-table";
import SearchTable from "@/components/dashboard/tables/search-table";
import TransactionTable from "@/components/dashboard/tables/transactions";
import LoadingComponent from "@/components/loader";
import { Button } from "@/components/ui/button";
import { useGiftcardTransactions } from "@/hooks/api/transactions";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { IoFilterSharp } from "react-icons/io5";

export default function Page() {
  const [showFilter, setShowFilter] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({});
  const { isPending: loading, data: giftcardTransactions } = useGiftcardTransactions(filters);
  const router = useRouter();

  const handleRowClick = (reference: string) => {
     router.push(`/dashboard/giftcard/transactions/${reference}`);
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-4 md:space-y-6">
      <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
        <div className="flex gap-4 md:items-center flex-col md:flex-row">
          <h2 className="text-lg md:text-xl font-medium text-primary tracking-tight">
            Trade giftcard
          </h2>
          <SearchTable 
            placeholder="Search transaction history"
            onSearch={(value) => setSearchQuery(value)}
           />
        </div>

        <div className="grid grid-cols-2 md:flex gap-2">
          <Button
            className="rounded-full h-[40px] min-w-[180px] cursor-pointer"
            onClick={() => router.push("/dashboard/giftcard/buy")}
          >
            Buy giftcard
          </Button>
          <Button
            variant={"outline"}
            onClick={() => router.push("/dashboard/giftcard/sell")}
            className="rounded-full h-[40px] min-w-[180px] bg-faded-yellow cursor-pointer"
          >
            Sell giftcard
          </Button>

          <Button
            onClick={() => setShowFilter(true)}
            className="h-[40px] w-[40px] flex justify-center rounded items-center"
          >
            <IoFilterSharp className="text-2xl" />
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-content uppercase text-sm dark:text-white/70">
          Giftcard Stats
        </p>
        <UserTransactionStats />
      </div>

      {/* Table */}
      {loading ? (
        <LoadingComponent />
      ) : (
        <div className="w-full max-w-[92vw] overflow-x-auto">
        <TransactionTable 
          transactions={(giftcardTransactions?.data?.map(tx => ({
            id: tx._id,
          reference: tx.reference,
          amount: tx.payableAmount,
         direction: (tx.tradeType === "sell" ? "CREDIT" : "DEBIT") as "CREDIT" | "DEBIT",
          type: `giftcard_${tx.tradeType}`,
         status: (tx.status === "approved" ? "success" : tx.status === "rejected" ? "failed" : tx.status) as "success" | "failed" | "processing" | "pending",
          purpose: tx.tradeType,
          iconUrl: tx.giftCardId?.categoryId?.icon || tx.giftCardId?.logo || null,
          provider: tx.giftCardId?.name || tx.meta?.giftCardName || "Unknown",
         description: `${tx.quantity} ${tx.quantity === 1 ? "unit" : "units"}`, 
          balanceBefore: 0,
          balanceAfter: 0,
          createdAt: tx.createdAt,
          updatedAt: tx.updatedAt,
          metadata: tx.meta
          })) || []).filter(tx => 
            !searchQuery || 
            tx.provider?.toLowerCase().includes(searchQuery.toLowerCase()) || 
            tx.reference?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            tx.type?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            tx.amount?.toString().includes(searchQuery)
          )}
        onRowClick={handleRowClick}
         showCardType={true}
        />
        </div>
      )}

      <FilterTable 
         setShowFilter={setShowFilter} 
         showFilter={showFilter} 
         filterType="giftcard"
         onFilter={(filterParams) => {
           const cleanedFilters = Object.fromEntries(
           Object.entries(filterParams).filter(([_, v]) => v !== undefined && v !== '')
         );
        setFilters(cleanedFilters);
        }}
        // onFilter={(filterParams) => setFilters(filterParams)}
         />
    </div>
  );
}

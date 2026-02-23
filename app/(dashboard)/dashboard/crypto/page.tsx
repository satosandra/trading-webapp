"use client";
import FilterTable from "@/components/dashboard/tables/filter-table";
import SearchTable from "@/components/dashboard/tables/search-table";
import TransactionTable from "@/components/dashboard/tables/transactions";
import LoadingComponent from "@/components/loader";
import { Button } from "@/components/ui/button";
import { useCryptoTransactions } from "@/hooks/api/transactions";
import { FilterParams } from "@/types/transactionFilter.types";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { IoFilterSharp } from "react-icons/io5";

export default function Page() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [filterParams, setFilterParams] = useState<FilterParams>({});
  const [showFilter, setShowFilter] = useState(false);
  const { tradeType: _filterTradeType, ...restFilterParams } = filterParams;
  const { isPending: loadingBuy, data: buyTransactions } = useCryptoTransactions({ tradeType: "buy", ...restFilterParams });
  const { isPending: loadingSell, data: sellTransactions } = useCryptoTransactions({ tradeType: "sell",  ...restFilterParams  });

  const loading = loadingBuy || loadingSell;

  // Mapping function 
  const mappedTransactions = [
    ...(buyTransactions?.data || []).map(tx => ({ ...tx, _tradeType: 'buy' })),
    ...(sellTransactions?.data || []).map(tx => ({ ...tx, _tradeType: 'sell' })),
  ]
  .map((tx) => ({
       id: `${tx._tradeType}-${tx._id}`,
    reference: tx.reference,
    amount: tx.fiatAmount,
    amountUSD: tx.cryptoAmount || null,
    iconUrl: tx.crypto?.icon || null,
    direction: tx.tradeType === "sell" ? "CREDIT" : "DEBIT" as "CREDIT" | "DEBIT",
    type: tx.tradeType,
    status: (tx.status === "approved" || tx.status === "s.approved" ? "success" : tx.status) as "success" | "processing" | "failed" | "pending",
    purpose: `${tx.tradeType} ${tx.meta.cryptoName}`,
    provider: tx.meta?.cryptoName || "Unknown",
    description: `${tx.tradeType.toUpperCase()} ${tx.cryptoAmount} ${tx.meta.cryptoCode}`,
    balanceBefore: tx.balanceBefore,
    balanceAfter: tx.balanceAfter,
    createdAt: tx.createdAt,
    updatedAt: tx.updatedAt,
    metadata: tx.meta,
  }))
    .filter((tx) => 
      !search || 
      tx.provider?.toLowerCase().includes(search.toLowerCase()) || 
      tx.reference?.toLowerCase().includes(search.toLowerCase())
    )
   .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

   const handleRowClick = (reference: string) => {
    router.push(`/dashboard/crypto/${reference}`);
   };

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-4 md:space-y-6">
      <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
        <div className="flex gap-4 md:items-center flex-col md:flex-row">
          <h2 className="text-lg md:text-xl font-medium text-primary tracking-tight">
            Trade cryptocurrency
          </h2>
          <SearchTable placeholder="Search transaction history" onSearch={(value) => setSearch(value)} />
        </div>

        <div className="grid grid-cols-2 md:flex gap-2">
          <Button
            className="rounded-full h-[40px] min-w-[180px] cursor-pointer"
            onClick={() => router.push("/dashboard/crypto/buy")}
          >
            Buy crypto
          </Button>
          <Button
            variant={"outline"}
            className="rounded-full h-[40px] min-w-[180px] bg-faded-yellow cursor-pointer"
            onClick={() => router.push("/dashboard/crypto/sell")}
          >
            Sell crypto
          </Button>

          <Button
            className="h-[40px] w-[40px] flex justify-center rounded items-center"
            onClick={() => setShowFilter(true)}
          >
            <IoFilterSharp className="text-2xl" />
          </Button>
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <LoadingComponent />
      ) : (
        <div className="w-full max-w-[92vw] overflow-x-auto">
          <TransactionTable 
             transactions={mappedTransactions} 
             onRowClick={handleRowClick}
             showCardType={false}
             tableType="crypto"
             />
        </div>
      )}

      <FilterTable
         setShowFilter={setShowFilter} 
         showFilter={showFilter}
         filterType="crypto"
         onFilter={(filterParams) => {
          const cleanedFilters = Object.fromEntries(
            Object.entries(filterParams).filter(([_, v]) => v !== undefined && v !== '')
          );
          setFilterParams(cleanedFilters);
         }}
         />
    </div>
  );
}

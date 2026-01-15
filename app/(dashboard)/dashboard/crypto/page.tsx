"use client";

import FilterTable from "@/components/dashboard/tables/filter-table";
import SearchTable from "@/components/dashboard/tables/search-table";
import TransactionTable from "@/components/dashboard/tables/transactions";
import LoadingComponent from "@/components/loader";
import { Button } from "@/components/ui/button";
import { useCryptoTransactions } from "@/hooks/api/transactions";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { IoFilterSharp } from "react-icons/io5";

export default function Page() {
  const router = useRouter();
  const [showFilter, setShowFilter] = useState(false);
  const { isPending: loading, data: cryptoTransactions } =
    useCryptoTransactions();

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-4 md:space-y-6">
      <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
        <div className="flex gap-4 md:items-center flex-col md:flex-row">
          <h2 className="text-lg md:text-xl font-medium text-primary tracking-tight">
            Trade cryptocurrency
          </h2>
          <SearchTable placeholder="Search transaction history" />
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

          {/* <Button
            onClick={() => setShowFilter(true)}
            className="h-[40px] w-[40px] flex justify-center rounded items-center"
          >
            <IoFilterSharp className="text-2xl" />
          </Button> */}
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <LoadingComponent />
      ) : (
        <div className="w-full max-w-[92vw] overflow-x-auto">
          {/* <TransactionTable transactions={cryptoTransactions?.data!} /> */}
          <TransactionTable transactions={[]} />
        </div>
      )}

      <FilterTable setShowFilter={setShowFilter} showFilter={showFilter} />
    </div>
  );
}

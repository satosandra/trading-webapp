"use client";

import TradingVolume from "@/components/dashboard/stats/trading-volume";
import WalletBalance from "@/components/dashboard/stats/wallet-balanace";
import PaginationComponent from "@/components/dashboard/tables/pagination";
import TransactionTable from "@/components/dashboard/tables/transactions";
import LoadingComponent from "@/components/loader";
import { useGetLeaderboard } from "@/hooks/api/leaderboard";
import { useGetWalletBalance, useGetWalletTransactions } from "@/hooks/api/wallet";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FiArrowRightCircle } from "react-icons/fi";

export default function Page() {
  const { isPending: loading, data: wallet } = useGetWalletBalance();
  const { isPending: loadingTransactions, data: transactionsData } = useGetWalletTransactions({ limit: 5 });
  const { data: leaderboard } = useGetLeaderboard();

  const actions = [
    {
      id: 1,
      image: "/trade-crypto.png",
      title: "Trade Crypto",
      description: "Buy/Sell bitcoin, ethereum, solana binance coin and more",
      link: "/dashboard/crypto",
    },
    {
      id: 2,
      image: "/trade-giftcard.png",
      title: "Trade Giftcard",
      description: "Buy/Sell amazon, apple, iTunes, AmEx, and more",
      link: "/dashboard/giftcard",
    },
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-4 md:space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="md:col-span-2 space-y-4 md:space-y-6">
          <WalletBalance balance={wallet?.data?.balance || 0} />
          {/* <TradingVolume
            tradeVolume={leaderboard?.meta.me.total_trade_volume}
            thisMonthIncrease={leaderboard?.meta.me.this_month_trade_amount}
          /> */}
           <TradingVolume
            tradeVolume={0}
            thisMonthIncrease={0}
          />

          {/* Sctions */}

          <div className="space-y-2">
            <p className="text-content text-sm md:text-base dark:text-white/70">
              Actions
            </p>
            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
              {actions.map((action) => (
                <Link
                  href={action.link}
                  key={action.id}
                  className="bg-primary dark:bg-foreground/10 space-y-2 rounded px-4 py-8"
                >
                  <img
                    src={action.image}
                    alt={action.title}
                    className="w-[40px] h-[40px] object-contain"
                  />
                  <div className="flex items-center justify-between gap-4">
                    <div className="space-y-2 w-4/5">
                      <h3 className="text-white font-semibold text-lg md:text-xl">
                        {action.title}
                      </h3>
                      <p className="text-white/70 text-sm">
                        {action.description}
                      </p>
                    </div>
                    <FiArrowRightCircle className="text-2xl text-white/70" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-content text-sm md:text-base dark:text-white/70">
            Promos
          </p>
          <Image
            width={300}
            height={150}
            alt="Promos"
            src="/promo-1.jpg"
            className="w-full h-[170px] object-center object-cover rounded"
          />
          <Image
            width={300}
            height={150}
            alt="Promos"
            src="/promo-2.jpg"
            className="w-full h-[170px] object-center object-cover rounded"
          />
        </div>
      </div>

      {/* Table */}

      <div className="space-y-2">
        <div className="flex justify-between md:items-center">
          <p className="text-content text-sm md:text-base dark:text-white/70">
            Recent transactions
          </p>

          <Link
            href="/dashboard/transactions"
            className="text-foreground text-sm md:text-base hover:underline tracking-tight"
          >
            See all
          </Link>
        </div>
        <div className="w-full max-w-[92vw] overflow-x-auto">
          {loadingTransactions ? (
            <LoadingComponent />
          ) : (
           <TransactionTable transactions={transactionsData?.data?.data || []} />
          )}
          {/* <PaginationComponent currentPage={} itemPerPage={} paginate={} totalItems={}/> */}
        </div>
      </div>
    </div>
  );
}

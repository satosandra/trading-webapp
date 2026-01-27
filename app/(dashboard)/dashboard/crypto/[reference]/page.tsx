"use client";
import { use } from 'react';
import { useCryptoTransactionDetails } from "@/hooks/api/transactions";
import LoadingComponent from "@/components/loader";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { IoArrowBack } from "react-icons/io5";
import { currencyFormatter } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";


export default function CryptoTransactionDetailPage({
  params,
}: {
 params: Promise<{ reference: string }>;
}) {
  const router = useRouter();
  const { reference } = use(params);
  const { data, isPending: loading } = useCryptoTransactionDetails(reference);

  if (loading) return <LoadingComponent />;

  if (!data?.data) {
    return (
     <div className="p-4 md:p-6 lg:p-8">
       <p>Transaction not found</p>
     </div>
    );
  }

  const transaction = data.data;
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
      case "s.approved":
        return "bg-green-600";
      case "rejected":
        return "bg-red-500";
      case "pending":
        return "bg-yellow-600";
      default:
        return "bg-gray-500";
    }
  };

  return (
   <div className="p-4 md:p-6 lg:p-8 space-y-6">
     {/* Header */}
     <div className="flex items-center gap-4">
      <Button
        variant="ghost"
        onClick={() => router.back()}
        className="flex items-center gap-2"
      >
        <IoArrowBack className="text-lg" />
        <span>Back</span>
      </Button>
      <h1 className="text-xl md:text-2xl font-bold text-primary">
        Transaction Details
      </h1>
     </div>

     {/* Transaction Cards */}
     <div className="bg-card dark:bg-foreground/5 rounded-lg p-6 space-y-6">
      {/* Status Badge */}
      <div className="flex items-center justify-between">
       <Badge className={getStatusColor(transaction.status)}>
        {transaction.status}
       </Badge>
       <span className="text-sm text-muted-foreground">
        {transaction.reference}
      </span>
      </div>

      {/* Amount Section */}
      <div className="text-center py-6 border-y">
        <p className="text-sm text-muted-foreground mb-2">
         {transaction.tradeType === "sell" ? "Amount Received" : "Amount Paid"}
        </p>
        <h2 className="text-3xl font-bold text-primary">
         {currencyFormatter(transaction.fiatAmount)}
        </h2>
        <p className="text-sm text-muted-foreground mt-2">
         {transaction.cryptoAmount} {transaction.meta.cryptoCode}
        </p>
      </div>

      {/* Transaction Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <DetailRow label="Transaction Type" value={transaction.tradeType.toUpperCase()} />
        <DetailRow label="Crypto" value={`${transaction.meta.cryptoName} (${transaction.meta.cryptoCode})`} />
        <DetailRow label="Netowk" value={`${transaction.network.name} (${transaction.network.code})`} />
        <DetailRow label="Wallet Address" value={transaction.walletAddress} mono />
        <DetailRow label="Exchange Rate" value={`₦${transaction.exchangeRate.toLocaleString()}`} />
        <DetailRow label="Service Fee" value={currencyFormatter(transaction.serviceFee)} />
        <DetailRow label="Network Fee" value={`${transaction.networkFee} ${transaction.meta.cryptoCode}`} />
        <DetailRow label="Total Amount" value={currencyFormatter(transaction.totalAmount)} />
        <DetailRow label="Balance Before" value={currencyFormatter(transaction.balanceBefore)} />
        <DetailRow label="Balance After" value={currencyFormatter(transaction.balanceAfter)} />
        <DetailRow
          label="Date"
          value={new Date(transaction.createdAt).toLocaleString()} 
        />
        {transaction.reviewedAt && (
            <DetailRow
             label="Review At"
             value={new Date(transaction.reviewedAt).toLocaleString()}
            />
        )}
      </div>

      {/* Proof Image */}
      {transaction.proof && transaction.proof !== "" && (
        <div className="space-y-2">
            <p className="text-sm font-medium">Proof of Transaction</p>
            <img 
             src={transaction.proof}
             alt="Transaction Proof"
             className="w-full max-w-md rounded-lg border"
            />
        </div>
      )}
     </div>
   </div>
  );
}


function DetailRow({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="space-y-1">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className={`text-sm font-medium ${mono ? "font-mono text-xs" : ""}`}>
       {value}
      </p>
    </div>
  );
}
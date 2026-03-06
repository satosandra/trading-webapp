"use client";
import LoadingComponent from "@/components/loader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IoCopyOutline, IoCheckmarkOutline } from 'react-icons/io5';
import { useGetTransactionDetails } from "@/hooks/api/transactions";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { currencyFormatter } from "@/lib/utils";
import { IoArrowBack } from "react-icons/io5";

export default function Page() {
  const router = useRouter();
  const params = useParams();
  const reference = params.reference as string;
  const [copied, setCopied] = useState(false);

  const { data, isPending } = useGetTransactionDetails(reference);
  const tx = data?.data;

   const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
       return "bg-green-600";
      case "failed":
        return "bg-red-500";
       case "pending":
      case "processing":
     return "bg-yellow-600";
    }
  };

  if (isPending) return <LoadingComponent />;

  if (!tx) {
    return (
      <div className="p-4 md:p-6 lg:p-8">
       <p>Transaction not found</p>
      </div>
    );
  }

    const handleCopy = () => {
    navigator.clipboard.writeText(tx.reference);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
       <div className="bg-card dark:bg-foreground/5 rounded-lg p-6 space-y-6 max-w-[50%] mx-auto">
        {/* Status Badge */}
        <div className="flex items-center justify-between">
          <Badge className={getStatusColor(tx.status)}>
             {tx.status}
          </Badge>
          <div className="flex items-center gap-1">
            <span className="text-sm text-muted-foreground">{tx.reference}</span>
            <button onClick={handleCopy}>
              {copied ? <IoCheckmarkOutline className="text-green-500 text-sm" /> : <IoCopyOutline className="text-sm text-muted-foreground" />}
            </button>
          </div>
        </div>

        {/* Amount Section */}
        <div className="text-center py-6 border-y">
          <p className="text-sm text-muted-foreground mb-2 capitalize">
            {tx?.type}
          </p>
          <p className={`text-base font-medium ${tx?.direction === "CREDIT" ? "text-green-600" : "text-red-600"}`}>
            {tx?.direction === "CREDIT" ? "+" : "-"}{currencyFormatter(tx?.amount)}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <DetailRow label="Direction" value={tx?.direction} />
          <DetailRow label="Purpose" value={tx?.purpose} />
          <DetailRow label="Provider" value={tx?.provider} />
          <DetailRow label="Description" value={tx?.description} />
          <DetailRow label="Balance Before" value={currencyFormatter(tx?.balanceBefore)} />
          <DetailRow label="Balance After" value={currencyFormatter(tx?.balanceAfter)} />
          <DetailRow label="Date" value={tx?.createdAt ? new Date(tx.createdAt).toLocaleString() : "N/A"} />
        </div>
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
      <p className={`text-sm capitalize font-medium ${mono ? "font-mono text-xs" : ""}`}>
       {value}
      </p>
    </div>
  );
}
"use client";
import LoadingComponent from "@/components/loader";
import { Button } from "@/components/ui/button";
import { IoArrowBack } from "react-icons/io5";
import { useState } from "react";
import { useGiftcardTransactionDetails } from "@/hooks/api/transactions";
import { useParams, useRouter } from "next/navigation";
import { IoCheckmarkOutline, IoCopyOutline } from "react-icons/io5";
import { Badge } from "@/components/ui/badge";
import { currencyFormatter } from "@/lib/utils";

export default function Page() {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  const params = useParams();
  const reference = params.reference as string;
  const { data, isPending } = useGiftcardTransactionDetails(reference);

  if (isPending) return <LoadingComponent />;

  if (!data?.data) {
    return (
      <div className="p-4 md:p-6 lg:p-8">
        <p>Transaction not found</p>
      </div>
    );
  }

  const gc = data?.data;

  const handleCopy = () => {
    navigator.clipboard.writeText(gc.reference);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "!bg-green-600 text-white";
      case "rejected":
        return "!bg-red-500 text-white";
      case "pending":
        return "!bg-yellow-600 text-white";
      default:
        return "!bg-gray-500 text-white";
    }
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => router.back()} className="flex items-center gap-2">
          <IoArrowBack className="text-lg" />
        </Button>
        <h1 className="text-xl md:text-2xl font-bold text-primary">Transaction Details</h1>
      </div>

      {/* Transaction Card */}
      <div className="bg-card dark:bg-foreground/5 rounded-lg p-6 space-y-6 max-w-[50%] mx-auto">

        {/* Status + Reference */}
        <div className="flex items-center justify-between">
          <Badge className={getStatusColor(gc.status)}>{gc.status}</Badge>
          <div className="flex items-center gap-1">
            <span className="text-sm text-muted-foreground">{gc.reference}</span>
            <button onClick={handleCopy}>
              {copied
                ? <IoCheckmarkOutline className="text-green-500 text-sm" />
                : <IoCopyOutline className="text-sm text-muted-foreground" />}
            </button>
          </div>
        </div>

        {/* Amount Section */}
        <div className="text-center py-6 border-y">
          <p className="text-sm text-muted-foreground mb-2 capitalize">
            {gc.tradeType} • {gc.meta?.giftCardName}
          </p>
          <p className={`text-3xl font-bold ${gc.direction === "CREDIT" ? "text-green-600" : "text-red-600"}`}>
            {gc.direction === "CREDIT" ? "+" : "-"}{currencyFormatter(gc.payableAmount)}
          </p>
        </div>

        {/* Detail Rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <DetailRow label="Trade Type" value={gc.tradeType} />
          <DetailRow label="Card Type" value={gc.cardType || "N/A"} />
          <DetailRow label="Quantity" value={String(gc.quantity)} />
          <DetailRow label="Amount (USD)" value={`$${gc.amount}`} />
          <DetailRow label="Rate" value={currencyFormatter(gc.rate)} />
          <DetailRow label="Service Charge" value={currencyFormatter(gc.serviceCharge)} />
          <DetailRow label="Balance Before" value={currencyFormatter(gc.balanceBefore)} />
          <DetailRow label="Balance After" value={currencyFormatter(gc.balanceAfter)} />
          <DetailRow label="Currency" value={gc.meta?.giftCardCurrency || "N/A"} />
          <DetailRow label="Date" value={gc.createdAt ? new Date(gc.createdAt).toLocaleString() : "N/A"} />
          {gc.reviewNote && (
            <div className="col-span-2">
              <DetailRow label="Review Note" value={gc.reviewNote} />
            </div>
          )}
        </div>

        {/* Card Images */}
        {gc.cards && gc.cards.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Uploaded Cards</p>
            <div className="flex flex-wrap justify-center gap-2">
              {gc.cards.map((url: string, i: number) => (
                <img
                  key={i}
                  src={url}
                  alt={`card-${i}`}
                  className="rounded-lg w-full h-[150px] object-cover cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => setZoomedImage(url)}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {zoomedImage && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setZoomedImage(null)}
        >
          <img
            src={zoomedImage}
            alt="Zoomed card"
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
          />
        </div>
      )}
    </div>
  );
}

function DetailRow({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="space-y-1">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className={`text-sm capitalize font-medium ${mono ? "font-mono text-xs" : ""}`}>{value}</p>
    </div>
  );
}
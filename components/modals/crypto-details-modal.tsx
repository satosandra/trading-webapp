"use client";

import { useCryptoTransactionDetails } from "@/hooks/api/transactions";
import { currencyFormatter } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import LoadingComponent from "@/components/loader";
import { IoCopyOutline, IoCheckmarkOutline, IoCloseOutline } from "react-icons/io5";
import { useState, useEffect } from "react";

interface CryptoTransactionDetailModalProps {
  reference: string;
  onClose: () => void;
}

function DetailRow({ label, value, mono = false }: { label: string; value?: string; mono?: boolean }) {
  return (
    <div className="space-y-1">
      <p className="text-xs text-muted-foreground uppercase tracking-wide">{label}</p>
      <p className={`text-sm font-medium text-foreground break-all ${mono ? "font-mono text-xs" : ""}`}>
        {value || "N/A"}
      </p>
    </div>
  );
}

export default function CryptoTransactionDetailModal({ reference, onClose }: CryptoTransactionDetailModalProps) {
  const [copied, setCopied] = useState(false);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  const { data, isPending: loading } = useCryptoTransactionDetails(reference);
  const transaction = data?.data;

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") { if (zoomedImage) setZoomedImage(null); else onClose(); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, zoomedImage]);

  // Prevent background scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleCopy = () => {
    if (!transaction?.reference) return;
    navigator.clipboard.writeText(transaction.reference);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
      case "s.approved": return "bg-green-600";
      case "rejected":   return "bg-red-500";
      case "pending":    return "bg-yellow-600";
      default:           return "bg-gray-500";
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      >
        {/* Modal Panel */}
        <div className="relative w-full max-w-lg bg-background dark:bg-[#122536] border border-border dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in-0 zoom-in-95 duration-200">

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-border dark:border-white/10">
            <h2 className="text-base font-bold text-foreground">Crypto Transaction Details</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-muted dark:hover:bg-white/10 transition-colors text-muted-foreground hover:text-foreground"
            >
              <IoCloseOutline className="text-xl" />
            </button>
          </div>

          {/* Body */}
          <div className="overflow-y-auto max-h-[80vh]">
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <LoadingComponent />
              </div>
            ) : !transaction ? (
              <div className="flex items-center justify-center py-16">
                <p className="text-sm text-muted-foreground">Transaction not found.</p>
              </div>
            ) : (
              <div className="p-6 space-y-6">

                {/* Status + Reference row */}
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <Badge className={`${getStatusColor(transaction.status)} text-white text-xs px-3 py-1 capitalize`}>
                    {transaction.status}
                  </Badge>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors group"
                  >
                    <span className="font-mono">{transaction.reference}</span>
                    {copied
                      ? <IoCheckmarkOutline className="text-green-500 text-sm flex-shrink-0" />
                      : <IoCopyOutline className="text-sm flex-shrink-0 group-hover:text-primary" />
                    }
                  </button>
                </div>

                {/* Amount hero */}
                <div className="text-center py-6 rounded-xl bg-muted/40 dark:bg-white/5 border border-border dark:border-white/10 space-y-1">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">
                    {transaction.tradeType === "sell" ? "Amount Received" : "Amount Paid"}
                  </p>
                   {transaction.reviewAmount ? (
                     <div className="space-y-1">
                        <p className="text-2xl font-black text-red-500 line-through">
                         {currencyFormatter(transaction.fiatAmount + (transaction.serviceFee || 0))}
                        </p>
                        <p className="text-2xl font-black text-green-600">
                          {currencyFormatter(transaction.reviewAmount)}
                        </p>
                      </div>
                   ): (
                    <p className="text-3xl font-black text-foreground">
                      {currencyFormatter(transaction.fiatAmount + (transaction.serviceFee || 0))}
                    </p>
                   )}
                  <p className="text-sm text-muted-foreground">
                    ${transaction.cryptoAmount?.toLocaleString()} {transaction.meta?.cryptoCode}
                  </p>
                </div>

                {/* Detail grid */}
                <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                  <DetailRow label="Transaction Type" value={transaction.tradeType?.toUpperCase()} />
                  <DetailRow label="Asset Name"       value={transaction.meta?.cryptoName || transaction.crypto?.name} />
                  <DetailRow label="Amount (₦)"       value={currencyFormatter(transaction.fiatAmount)} />
                  <DetailRow label="Amount ($)"       value={`$${transaction.cryptoAmount?.toLocaleString()}`} />
                  <DetailRow label="Network"          value={`${transaction.network?.name} (${transaction.network?.code})`} />
                  <DetailRow label="Exchange Rate"    value={`₦${transaction.exchangeRate?.toLocaleString()}`} />
                  <DetailRow label="Service Fee"      value={currencyFormatter(transaction.serviceFee)} />
                  <DetailRow label="Total Amount"     value={currencyFormatter(transaction.totalAmount)} />
                  <DetailRow label="Balance Before"   value={currencyFormatter(transaction.balanceBefore)} />
                  <DetailRow label="Balance After"    value={currencyFormatter(transaction.balanceAfter)} />
                  <DetailRow label="Date" value={transaction.createdAt ? new Date(transaction.createdAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) + " • " + new Date(transaction.createdAt).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true }) : "N/A"} />
                  {transaction.reviewedAt && (
                    <DetailRow label="Reviewed At" value={new Date(transaction.reviewedAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) + " • " + new Date(transaction.reviewedAt).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true })} />
                  )}
                  {/* Wallet address spans full width due to length */}
                  <div className="col-span-2">
                    <DetailRow label="Wallet Address" value={transaction.walletAddress} mono />
                  </div>
                  {transaction.reviewNote && (
                    <div className="col-span-2">
                      <DetailRow label="Comment" value={transaction.reviewNote} />
                    </div>
                  )}
                </div>

                {/* Proof image */}
                {transaction.proof && transaction.proof !== "" && (
                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Proof of Transaction</p>
                    <img
                      src={transaction.proof}
                      alt="Transaction Proof"
                      className="rounded-lg w-[300px] h-[140px] object-cover cursor-pointer hover:opacity-90 transition-opacity"
                      onClick={() => setZoomedImage(transaction.proof)}
                    />
                  </div>
                )}

                {/* Close button */}
                <button
                  onClick={onClose}
                  className="w-full mt-2 h-11 rounded-xl border border-border dark:border-white/10 text-sm font-medium text-foreground hover:bg-muted dark:hover:bg-white/5 transition-colors"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox — sits above modal */}
      {zoomedImage && (
        <div
          className="fixed inset-0 bg-black/80 z-[60] flex items-center justify-center p-4"
          onClick={() => setZoomedImage(null)}
        >
          <img
            src={zoomedImage}
            alt="Zoomed proof"
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
          />
        </div>
      )}
    </>
  );
}
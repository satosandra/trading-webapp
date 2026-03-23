"use client";

import { useGetTransactionDetails } from "@/hooks/api/transactions";
import { currencyFormatter } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import LoadingComponent from "@/components/loader";
import { IoCopyOutline, IoCheckmarkOutline, IoCloseOutline } from "react-icons/io5";
import { useState, useEffect } from "react";

interface TransactionDetailModalProps {
  reference: string;
  onClose: () => void;
}

function DetailRow({ label, value, mono = false }: { label: string; value?: string; mono?: boolean }) {
  return (
    <div className="space-y-1">
      <p className="text-xs text-muted-foreground uppercase tracking-wide">{label}</p>
      <p className={`text-sm font-medium capitalize text-foreground ${mono ? "font-mono text-xs" : ""}`}>
        {value || "N/A"}
      </p>
    </div>
  );
}

export default function TransactionDetailModal({ reference, onClose }: TransactionDetailModalProps) {
  const [copied, setCopied] = useState(false);
  const { data, isPending } = useGetTransactionDetails(reference);
  const tx = data?.data;

  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Prevent background scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleCopy = () => {
    if (!tx?.reference) return;
    navigator.clipboard.writeText(tx.reference);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":   return "bg-green-600";
      case "failed":    return "bg-red-500";
      case "pending":
      case "processing": return "bg-yellow-600";
      default:          return "bg-gray-500";
    }
  };

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Modal Panel */}
      <div className="relative w-full max-w-lg bg-background dark:bg-[#122536] border border-border dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in-0 zoom-in-95 duration-200">

        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border dark:border-white/10">
          <h2 className="text-base font-bold text-foreground">Transaction Details</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-muted dark:hover:bg-white/10 transition-colors text-muted-foreground hover:text-foreground"
          >
            <IoCloseOutline className="text-xl" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto max-h-[80vh]">
          {isPending ? (
            <div className="flex items-center justify-center py-16">
              <LoadingComponent />
            </div>
          ) : !tx ? (
            <div className="flex items-center justify-center py-16">
              <p className="text-sm text-muted-foreground">Transaction not found.</p>
            </div>
          ) : (
            <div className="p-6 space-y-6">

              {/* Status + Reference row */}
              <div className="flex items-center justify-between flex-wrap gap-3">
                <Badge className={`${getStatusColor(tx.status)} text-white text-xs px-3 py-1 capitalize`}>
                  {tx.status}
                </Badge>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors group"
                >
                  <span className="font-mono">{tx.reference}</span>
                  {copied
                    ? <IoCheckmarkOutline className="text-green-500 text-sm flex-shrink-0" />
                    : <IoCopyOutline className="text-sm flex-shrink-0 group-hover:text-primary" />
                  }
                </button>
              </div>

              {/* Amount hero */}
              <div className="text-center py-6 rounded-xl bg-muted/40 dark:bg-white/5 border border-border dark:border-white/10 space-y-1">
                <p className="text-xs uppercase tracking-widest text-muted-foreground capitalize">
                  {tx.type?.replace(/_/g, " ")}
                </p>
                <p className={`text-3xl font-black ${tx.direction === "CREDIT" ? "text-green-500" : "text-red-500"}`}>
                  {tx.direction === "CREDIT" ? "+" : "−"}
                  {currencyFormatter(tx.metadata?.chargeInfo?.totalDeduction ?? tx.amount)}
                </p>
                {tx.metadata?.chargeInfo && (
                  <p className="text-xs text-muted-foreground">
                    {currencyFormatter(tx.metadata.chargeInfo.baseAmount ?? tx.amount)} + {currencyFormatter(tx.metadata.chargeInfo.chargeAmount ?? 0)} fee
                  </p>
                )}
              </div>

              {/* Detail grid */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                <DetailRow label="Direction"      value={tx.direction} />
                <DetailRow label="Purpose"        value={tx.purpose} />
                <DetailRow label="Provider"       value={tx.provider} />
                <DetailRow label="Description"    value={tx.description} />
                {/* {tx.metadata?.remark && (
                  <DetailRow label="Comment" value={tx.metadata.remark} />
                )} */}
                {tx.metadata?.accountName && (
                  <DetailRow label="Account Name" value={tx.metadata.accountName} />
                )}
                {tx.metadata?.accountNumber && (
                  <DetailRow label="Account Number" value={tx.metadata.accountNumber} />
                )}
                {tx.metadata?.bankName && (
                  <DetailRow label="Bank Name" value={tx.metadata.bankName} />
                )}
                 {tx.metadata?.chargeInfo?.baseAmount !== undefined  && (
                  <DetailRow label="Base Amount" value={currencyFormatter(tx.metadata.chargeInfo.baseAmount)} />
                 )}
                 {tx.metadata?.chargeInfo?.chargeAmount !== undefined  && (
                  <DetailRow label="Service Charge"  value={currencyFormatter(tx.metadata.chargeInfo.chargeAmount)} />
                 )}
                 {tx.metadata?.chargeInfo?.totalDeduction !== undefined && (
                  <DetailRow label="Amount withdrawn" value={currencyFormatter(tx.metadata.chargeInfo.baseAmount ?? tx.amount)} />
                 )}
                <DetailRow label="Date" value={tx.createdAt ? new Date(tx.createdAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) + " • " + new Date(tx.createdAt).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true }) : "N/A"} />
              </div>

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
  );
}
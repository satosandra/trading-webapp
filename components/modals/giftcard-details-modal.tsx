"use client";

import { useGiftcardTransactionDetails } from "@/hooks/api/transactions";
import { currencyFormatter } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import LoadingComponent from "@/components/loader";
import { IoCopyOutline, IoCheckmarkOutline, IoCloseOutline } from "react-icons/io5";
import { useState, useEffect } from "react";

interface GiftcardTransactionDetailModalProps {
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

export default function GiftcardTransactionDetailModal({ reference, onClose }: GiftcardTransactionDetailModalProps) {
  const [copied, setCopied] = useState(false);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  const { data, isPending } = useGiftcardTransactionDetails(reference);
  const gc = data?.data;

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") { if (zoomedImage) setZoomedImage(null); else onClose(); } };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, zoomedImage]);

  // Prevent background scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleCopy = () => {
    if (!gc?.reference) return;
    navigator.clipboard.writeText(gc.reference);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-green-600";
      case "rejected": return "bg-red-500";
      case "pending":  return "bg-yellow-600";
      default:         return "bg-gray-500";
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
            <h2 className="text-base font-bold text-foreground">Giftcard Transaction Details</h2>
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
            ) : !gc ? (
              <div className="flex items-center justify-center py-16">
                <p className="text-sm text-muted-foreground">Transaction not found.</p>
              </div>
            ) : (
              <div className="p-6 space-y-6">

                {/* Status + Reference row */}
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <Badge className={`${getStatusColor(gc.status)} text-white text-xs px-3 py-1 capitalize`}>
                    {gc.status}
                  </Badge>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors group"
                  >
                    <span className="font-mono">{gc.reference}</span>
                    {copied
                      ? <IoCheckmarkOutline className="text-green-500 text-sm flex-shrink-0" />
                      : <IoCopyOutline className="text-sm flex-shrink-0 group-hover:text-primary" />
                    }
                  </button>
                </div>

                {/* Amount hero */}
                <div className="text-center py-6 rounded-xl bg-muted/40 dark:bg-white/5 border border-border dark:border-white/10 space-y-1">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">
                    {gc.tradeType} • {gc.meta?.giftCardName} • {gc.meta?.giftCardCurrency}
                  </p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mt-1">Total Amount</p>
                  {(gc as any).reviewedAmount ? (
                    <div className="space-y-1">
                     <p className="text-3xl font-black text-green-500">
                        +{currencyFormatter((gc as any).reviewedAmount)}
                     </p>
                     <p className="text-sm text-red-400 line-through"> 
                        {currencyFormatter(gc.meta?.chargeInfo?.totalAmount ?? gc.payableAmount)}
                     </p>
                    </div>
                  ): (
                    <p className={`text-3xl font-black ${gc.direction === "CREDIT" ? "text-green-500" : "text-red-500"}`}>
                       {gc.direction === "CREDIT" ? "+" : "−"}
                       {currencyFormatter(gc.meta?.chargeInfo?.totalAmount ?? gc.payableAmount)}
                    </p>
                  )}
                  {/* <p className={`text-3xl font-black ${gc.direction === "CREDIT" ? "text-green-500" : "text-red-500"}`}>
                    {gc.direction === "CREDIT" ? "+" : "−"}
                     {currencyFormatter(gc.meta?.chargeInfo?.totalAmount ?? gc.payableAmount)}
                  </p> */}
                </div>

                {/* Detail grid */}
                <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                  <DetailRow label="Trade Type"      value={gc.tradeType} />
                  <DetailRow label="Card Type"       value={gc.cardType || "N/A"} />
                  <DetailRow label="Quantity"        value={String(gc.quantity)} />
                  <DetailRow label="Amount (USD)"    value={`$${gc.amount}`} />
                  <DetailRow label="Rate"            value={currencyFormatter(gc.rate)} />
                  <DetailRow label="Service Charge"  value={currencyFormatter(gc.serviceCharge)} />
                  <DetailRow label="Payable Amount" value={currencyFormatter(gc.payableAmount)} />
                  <DetailRow label="Currency" value={gc.meta?.giftCardCurrency || "N/A"} />
                  {gc?.meta?.processedBy && (
                    <DetailRow label="Processed By" value={gc.meta.processedBy} />
                  )}
                  {typeof gc.giftCardId === "object" && gc.giftCardId?.countryId?.name && (
                    <DetailRow label="Country" value={gc.giftCardId.countryId.name} />
                  )}
                  {gc.meta?.chargeInfo?.baseAmount !== undefined && (
                    <DetailRow label="Base Amount" value={currencyFormatter(gc.meta.chargeInfo.baseAmount)} />
                  )}
                  {gc.meta?.chargeInfo?.serviceCharge !== undefined && (
                    <DetailRow label="Charge Value" value={`${gc.meta.chargeInfo.chargeValue}% (${gc.meta.chargeInfo.chargeType})`} />
                  )}
                  {gc.meta?.chargeInfo?.totalDeduction !== undefined && (
                    <DetailRow label="Total Deduction" value={currencyFormatter(gc.meta.chargeInfo.totalDeduction)} />
                  )}
                  <DetailRow label="Date"       value={gc.createdAt ? new Date(gc.createdAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) + " • " + new Date(gc.createdAt).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true }) : "N/A"} />
                  {gc.reviewNote && (
                    <div className="col-span-2">
                      <DetailRow label="Review Note" value={gc.reviewNote} />
                    </div>
                  )}
                </div>

                {/* Uploaded card images */}
                {gc.cards && gc.cards.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Uploaded Cards</p>
                     <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {gc.cards.map((url: string, i: number) => (
                        <img 
                          key={i}
                          src={url}
                          alt={`card-${i}`}
                          className="rounded-lg w-full h-[90px] object-cover cursor-pointer hover:opacity-90 transition-opacity"
                          onClick={() => setZoomedImage(url)}
                        />
                      ))}
                     </div>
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
            alt="Zoomed card"
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
          />
        </div>
      )}
    </>
  );
}
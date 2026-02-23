import React, { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { DatePicker } from "./date-picker";
import { FaNairaSign } from "react-icons/fa6";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { FilterParams } from "@/types/transactionFilter.types";

export default function FilterTable({
  showFilter,
  setShowFilter,
  onFilter,
  filterType
}: {
  showFilter: boolean;
  setShowFilter: (value: boolean) => void;
  onFilter?: (filters: FilterParams) => void;
  filterType?: "giftcard" | "crypto" | "services";
}) {
  const [type, setType] = useState("");
  const [tradeType, setTradeType] = useState("");
  const [cardType, setCardType] = useState("");
  const [minAmount, setMinAmount] = useState("");
  const [maxAmount, setMaxAmount] = useState("");
  const [status, setStatus] = useState("");
  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);
  return (
    <div>
      <Sheet open={showFilter} onOpenChange={setShowFilter}>
        <SheetContent className="overflow-y-scroll gap-0">
          <SheetHeader className="">
            <SheetTitle className="text-base md:text-lg lg:text-xl font-medium text-primary tracking-tight">
              Filter
            </SheetTitle>
          </SheetHeader>

          <div className="p-4 space-y-4 md:space-y-6 lg:space-y-8">
            {/* Price range */}
            <div className="space-y-2">
              <p className="text-content text-sm dark:text-white/70">
                Price range
              </p>
              <div className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded overflow-hidden flex items-center p-2">
                <input
                  type="text"
                  value={minAmount}
                  className="h-full flex-1 w-full text-sm bg-none bg-transparent border-none outline-none outline-0 border-0 disabled:opacity-50 disabled:cursor-not-allowed text-primary placeholder:text-primary dark:placeholder:text-white/50 focus:ring-0 focus:border-none focus:outline-none"
                  placeholder="Min Price"
                  onChange={(e) => setMinAmount(e.target.value)}
                  id="min-price"
                />
                <FaNairaSign className="text-lg" />
              </div>
              <div className="h-[45px] w-full bg-form-input dark:bg-white/10 rounded overflow-hidden flex items-center p-2">
                <input
                  type="text"
                  value={maxAmount}
                  className="h-full flex-1 w-full text-sm bg-none bg-transparent border-none outline-none outline-0 border-0 disabled:opacity-50 disabled:cursor-not-allowed text-primary placeholder:text-primary dark:placeholder:text-white/50 focus:ring-0 focus:border-none focus:outline-none"
                  placeholder="Max Price"
                  onChange={(e) => setMaxAmount(e.target.value)}
                  id="max-price"
                />
                <FaNairaSign className="text-lg" />
              </div>
            </div>

            {/* Date Range */}
            <div className="space-y-2">
              <p className="text-content text-sm dark:text-white/70">Date</p>
              <DatePicker date={startDate} onDateChangeAction={setStartDate} />
              <DatePicker date={endDate} onDateChangeAction={setEndDate} />
            </div>

            {/* Status */}
            {/* <div className="space-y-2">
              <p className="text-content text-sm dark:text-white/70">Status</p>
              <div className="flex items-center gap-3">
                <Checkbox id="successful" />
                <Label
                  className="font-normal text-sm md:text-base"
                  htmlFor="successful"
                >
                  Successful
                </Label>
              </div>
              <div className="flex items-center gap-3">
                <Checkbox id="pending" />
                <Label
                  className="font-normal text-sm md:text-base"
                  htmlFor="pending"
                >
                  Pending
                </Label>
              </div>
              <div className="flex items-center gap-3">
                <Checkbox id="failed" />
                <Label
                  className="font-normal text-sm md:text-base"
                  htmlFor="failed"
                >
                  Failed
                </Label>
              </div>
              <div className="flex items-center gap-3">
                <Checkbox id="reversed" />
                <Label
                  className="font-normal text-sm md:text-base"
                  htmlFor="reversed"
                >
                  Reversed
                </Label>
              </div>
            </div> */}
            <div className="space-y-2">
               <p className="text-content text-sm dark:text-white/70">Status</p>
               {["pending", "approved", "rejected", "s.approved"].map((statusItem) => (
                 <div key={statusItem} className="flex items-center gap-3">
                   <Checkbox 
                     id={statusItem}
                     checked={status === statusItem}
                     onCheckedChange={(checked) => {
                       setStatus(checked ? statusItem : "");
                     }}
                   />
                   <Label className="font-normal text-sm md:text-base" htmlFor={statusItem}>
                     {statusItem.charAt(0).toUpperCase() + statusItem.slice(1)}
                   </Label>
                 </div>
               ))}
            </div>

            {/* Services */}
            {/* <div className="space-y-2">
              <p className="text-content text-sm dark:text-white/70">Service</p>
              {["Cryptocurrency", "Giftcard", "Funding", "Withdrawal"].map(
                (service, index) => (
                  <div
                    key={index}
                    className="bg-card dark:bg-foreground/10 h-[40px] md:h-[50px] p-2 flex justify-center items-center text-sm"
                  >
                    {service}
                  </div>
                )
              )}
            </div> */}
           {filterType !== "crypto" && (
             <div className="space-y-2">
              <p className="text-content text-sm dark:text-white/70">Transaction Type</p>
              {["bank_transfer", "wallet_funded"].map((typeItem) => (
                <div key={typeItem} className="flex items-center gap-3">
                  <Checkbox
                    id={typeItem}
                    checked={type === typeItem}
                    onCheckedChange={(checked) => {
                      setType(checked ? typeItem : "");
                    }}
                  />
                  <Label className="font-normal text-sm md:text-base" htmlFor={typeItem}>
                    {typeItem.replace(/_/g, " ").charAt(0).toUpperCase() + typeItem.replace(/_/g, " ").slice(1)}
                  </Label>
                </div>
              ))}
            </div>
           )}

           {(filterType === "crypto" || filterType === "giftcard") && (
             <div className="space-y-2">
              <p className="text-content text-sm dark:text-white/70">Trade Type</p>
              {["sell", "buy"].map((typeItem) => (
                <div key={typeItem} className="flex items-center gap-3">
                  <Checkbox
                    id={typeItem}
                    checked={tradeType === typeItem}
                    onCheckedChange={(checked) => {
                      setTradeType(checked ? typeItem : "");
                    }}
                   />
                   <Label className="font-normal text-sm md:text-base" htmlFor={typeItem}>
                     {typeItem.charAt(0).toUpperCase()  + typeItem.slice(1)}
                   </Label>
                </div>
              ))}
            </div>
           )}

           {filterType === "giftcard" && (
              <div className="space-y-2">
             <p className="text-content text-sm dark:text-white/70">Card Type</p>
             {["physical", "ecode"].map((cardTypeItem) => (
               <div key={cardTypeItem} className="flex items-center gap-3">
                 <Checkbox
                  id={cardTypeItem}
                  checked={cardType === cardTypeItem}
                  onCheckedChange={(checked) => {
                    setCardType(checked ? cardTypeItem : "");
                  }}
                 />
                 <Label className="font-normal text-sm md:text-base" htmlFor={cardTypeItem}>
                   {cardTypeItem.charAt(0).toUpperCase() + cardTypeItem.slice(1)}
                 </Label>
               </div>
             ))}
            </div>
           )}

            <div className="space-y-2">
              <Button
                onClick={() => {
                  onFilter?.({
                    tradeType: tradeType || undefined,
                    cardType: cardType || undefined,
                    status: status || undefined,
                    startDate: startDate ? `${startDate.getFullYear()}-${String(startDate.getMonth() +1).padStart(2, '0')}-${String(startDate.getDate()).padStart(2, '0')}` : undefined,
                    endDate: endDate ? `${endDate.getFullYear()}-${String(endDate.getMonth() + 1).padStart(2, '0')}-${String(endDate.getDate()).padStart(2, '0')}` : undefined,
                    //startDate: startDate?.toISOString().split('T')[0],
                    //endDate: endDate ? new Date(endDate.setHours(23, 59, 59, 999)).toISOString().split('T')[0] : undefined,
                  //  endDate: endDate?.toISOString().split('T')[0],
                    startAmount: minAmount || undefined,
                    endAmount: maxAmount || undefined,
                  });
                  setShowFilter(false);
                }}
                className="rounded-full w-full h-[40px] md:h-[50px]"
              >
               Apply 
              </Button>
              <Button
                onClick={() => {
                 setTradeType("");
                 setCardType("");
                 setStatus("");
                 setMinAmount("");
                 setMaxAmount("");
                 setStartDate(undefined);
                 setEndDate(undefined);
                 onFilter?.({});
                }}
                variant={"outline"}
                className="rounded-full w-full h-[40px] md:h-[50px] border-primary text-primary dark:border-foreground"
              >
                Reset filters
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

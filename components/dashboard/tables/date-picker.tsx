"use client";

import * as React from "react";
import { ChevronDownIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CiCalendar } from "react-icons/ci";

export function DatePicker({
  date, 
  onDateChangeAction,
}: {
  date: Date | undefined;
  onDateChangeAction: (date: Date | undefined) => void;
}) {
  const [open, setOpen] = React.useState(false);
   return (
    <div className="flex flex-col gap-3 w-full">
      {/* <Label htmlFor="date" className="px-1">
        Date of birth
      </Label> */}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            id="date"
            className="w-full rounded h-[45px] justify-between font-normal"
          >
            {date ? date.toLocaleDateString() : "Select date"}
            <CiCalendar />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            captionLayout="dropdown"
            onSelect={(selectedDate) => {
              onDateChangeAction(selectedDate);
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}


import { Button } from "@/components/ui/button";
import React from "react";
import { TiArrowLeft, TiArrowRight } from "react-icons/ti";

export default function PaginationComponent() {
  return (
    <div className="mt-6 w-full h-[50px] border-y border-foreground/5 flex justify-between items-center gap-2">
      <Button className="rounded" variant={"outline"}>
        <span className="hidden md:block"></span>
        <TiArrowLeft /> <span className="hidden md:block">Prev</span>
      </Button>

      <div className="flex gap-2">
        <Button className="rounded" variant={"outline"}>
          1
        </Button>
        <Button className="rounded" variant={"outline"}>
          ...
        </Button>
        <Button className="rounded" variant={"outline"}>
          7
        </Button>
      </div>

      <Button className="rounded" variant={"outline"}>
        <TiArrowRight /> <span className="hidden md:block">Next</span>
      </Button>
    </div>
  );
}

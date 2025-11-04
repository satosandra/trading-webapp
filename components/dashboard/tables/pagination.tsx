import { Button } from "@/components/ui/button";
import React from "react";
import { TiArrowLeft, TiArrowRight } from "react-icons/ti";
import { HiChevronDoubleLeft, HiChevronDoubleRight } from "react-icons/hi";

interface PaginationComponentProps {
  itemPerPage: number;
  totalItems: number;
  currentPage: number;
  paginate: (page: number) => void;
}

export default function PaginationComponent({
  itemPerPage,
  totalItems,
  currentPage,
  paginate,
}: PaginationComponentProps) {
  const pageNumbers: number[] = [];

  for (let i = 1; i <= Math.ceil(totalItems / itemPerPage); i++) {
    pageNumbers.push(i);
  }

  const paginationNumber = (): (number | string)[] => {
    if (pageNumbers.length <= 5) {
      return pageNumbers;
    } else if (pageNumbers.length >= 5 && currentPage <= 4) {
      return [1, 2, 3, 4, 5, "...", pageNumbers[pageNumbers.length - 1]];
    } else if (
      pageNumbers.length >= 5 &&
      currentPage >= pageNumbers[pageNumbers.length - 4]
    ) {
      return [
        1,
        "...",
        pageNumbers[pageNumbers.length - 5],
        pageNumbers[pageNumbers.length - 4],
        pageNumbers[pageNumbers.length - 3],
        pageNumbers[pageNumbers.length - 2],
        pageNumbers[pageNumbers.length - 1],
      ];
    } else if (
      pageNumbers.length > 5 &&
      currentPage > 4 &&
      currentPage < pageNumbers[pageNumbers.length - 4]
    ) {
      return [
        1,
        "...",
        currentPage - 1,
        currentPage,
        currentPage + 1,
        "...",
        pageNumbers[pageNumbers.length - 1],
      ];
    }
    return pageNumbers;
  };

  const paginationItems = paginationNumber();

  const firstPage = () => {
    paginate(1);
  };

  const lastPage = () => {
    paginate(pageNumbers[pageNumbers.length - 1]);
  };

  const nextPage = () => {
    paginate(currentPage + 1);
  };

  const prevPage = () => {
    paginate(currentPage - 1);
  };

  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === pageNumbers[pageNumbers.length - 1];

  return (
    <div className="mt-6 w-full h-[50px] border-y border-foreground/5 flex justify-between items-center gap-2">
      <div className="flex gap-2">
        <Button
          className="rounded"
          variant={"outline"}
          onClick={firstPage}
          disabled={isFirstPage}
        >
          <HiChevronDoubleLeft />
        </Button>
        <Button
          className="rounded"
          variant={"outline"}
          onClick={prevPage}
          disabled={isFirstPage}
        >
          <TiArrowLeft /> <span className="hidden md:inline">Prev</span>
        </Button>
      </div>

      <div className="hidden md:flex gap-2">
        {paginationItems.map((item, index) => {
          const isNumber = typeof item === "number";
          const isActive = currentPage === item;

          return (
            <Button
              key={`${item}-${index}`}
              className="rounded"
              variant={isActive ? "default" : "outline"}
              onClick={() => isNumber && paginate(item)}
              disabled={!isNumber}
            >
              {item}
            </Button>
          );
        })}
      </div>

      <div className="flex md:hidden">
        <span className="text-sm text-muted-foreground">
          Page {currentPage} of {pageNumbers.length}
        </span>
      </div>

      <div className="flex gap-2">
        <Button
          className="rounded"
          variant={"outline"}
          onClick={nextPage}
          disabled={isLastPage}
        >
          <span className="hidden md:inline">Next</span> <TiArrowRight />
        </Button>
        <Button
          className="rounded"
          variant={"outline"}
          onClick={lastPage}
          disabled={isLastPage}
        >
          <HiChevronDoubleRight />
        </Button>
      </div>
    </div>
  );
}

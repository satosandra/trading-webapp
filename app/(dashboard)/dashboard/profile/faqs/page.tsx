"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useGetFAQ } from "@/hooks/api/general";

export default function Page() {
  const { data, isLoading, isError } = useGetFAQ();
  
  // ADD LOADING STATE
  if (isLoading) {
    return (
      <div className="space-y-4 md:space-y-6 lg:space-y-8 w-full h-full">
        <h2 className="text-lg md:text-xl font-medium text-primary tracking-light">
           FAQs
        </h2>
        <p>Loading FAQs</p>
      </div>
    );
  }

  // ADD ERROR STATE 
  if (isError ||  !data?.data) {
    return (
       <div className="space-y-4 md:space-y-6 lg:space-y-8 w-full h-full">
        <h2 className="text-lg md:text-xl font-medium text-primary tracking-tight">
          FAQs
        </h2>
        <p>Failed to load FAQs</p>
      </div>
    );
  }

  return (
     <div className="space-y-4 md:space-y-6 lg:space-y-8 w-full h-full">
      <h2 className="text-lg md:text-xl font-medium text-primary tracking-tight">
        FAQs
      </h2>

      <Accordion
        type="single"
        collapsible
        className="w-full space-y-2"
        defaultValue={data.data[0]?._id} 
      >
        {data.data.map((faq) => ( 
          <AccordionItem
            key={faq._id} 
            value={faq._id}
            className="bg-card dark:bg-foreground/10 p-2 md:p-4 rounded md:rounded-md w-full"
          >
            <AccordionTrigger className="hover:no-underline font-semibold text-sm md:text-base text-foreground">
              {faq.question} 
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-content dark:text-foreground/70">
              <p>{faq.answer}</p> 
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

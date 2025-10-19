import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Page() {
  return (
    <div className="space-y-4 md:space-y-6 lg:space-y-8 w-full h-full">
      <h2 className="text-lg md:text-xl font-medium text-primary md:text-center tracking-tight">
        FAQs
      </h2>

      <Accordion
        type="single"
        collapsible
        className="w-full"
        defaultValue="item-1"
      >
        <AccordionItem
          value="item-1"
          className="bg-card dark:bg-foreground/10 p-2 md:p-4 rounded md:rounded-md w-full"
        >
          <AccordionTrigger className="hover:no-underline font-semibold text-sm md:text-base text-foreground">
            How to create an account?
          </AccordionTrigger>
          <AccordionContent className="flex flex-col gap-4 text-content dark:text-foreground/70">
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make aaaa type specimen book. It has
              survived not only five centuries, yeah that is very correct!
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

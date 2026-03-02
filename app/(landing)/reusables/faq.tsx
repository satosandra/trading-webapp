'use client';

import { useState } from "react";
import Link from "next/link";
import { 
  Accordion,
  AccordionTrigger,
  AccordionItem,
  AccordionContent
} from "@/components/ui/landing-accordion";
import { useGetFAQ } from "@/hooks/api/general";

export default function FaqPage() {
  const [showAll, setShowAll] = useState(false);
  const { data, isLoading, isError } = useGetFAQ();

    if (isLoading) {
        return (
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start max-w-7xl mx-auto">
                        <div className="lg:sticky lg:top-24">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#142035] leading-tight">
                                Frequently Asked
                                <br />
                                Questions
                            </h2>
                        </div>
                        <div className="flex items-center justify-center py-12">
                            <div className="text-[#42484D]">Loading FAQs...</div>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    if (isError) {
        return (
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start max-w-7xl mx-auto">
                        <div className="lg:sticky lg:top-24">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#142035] leading-tight">
                                Frequently Asked
                                <br />
                                Questions
                            </h2>
                        </div>
                        <div className="flex items-center justify-center py-12">
                            <div className="text-red-500">Error loading FAQs. Please try again later.</div>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

      return (
          <section className="py-16 md:py-24">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start max-w-7xl mx-auto">
                    {/* Left Column - Title */}
                    <div className="lg:sticky lg:top-24">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#142035] leading-tight">
                            Frequently Asked
                            <br />
                            Questions
                        </h2>
                    </div>

                    {/* Right Column - Accordion */}
                    <div>
                        {data && data.data.length > 5 && (
                          <div className='flex justify-end mb-2'>
                             <Link
                                href="/faqs"
                              className="text-[#FFB114] font-medium text-[18px]"
                             >
                              See All 
                             </Link>
                         </div>
                        )}
                        <Accordion
                            type='single'
                            collapsible
                            className='w-full space-y-4'
                        >
                        {((showAll ? data?.data : data?.data?.slice(0, 5)) ?? [])?.map((item) => (
                           <AccordionItem
                                    key={item._id}
                                    value={item._id}
                                    className='bg-white border border-[#E5E5E5] rounded-[20px] px-6 overflow-hidden'
                                >
                                    <AccordionTrigger className='group hover:no-underline py-6'>
                                        <div className='flex items-start lg:items-center gap-4 pr-4'>
                                            <span className='text-left text-base md:text-lg font-bold text-[#282722] leading-relaxed'>
                                                {item.question}
                                            </span>
                                        </div>
                                    </AccordionTrigger>
                                        <AccordionContent 
                                    className='text-[#42484D] text-sm md:text-[14px] leading-relaxed font-normal'>                                       
                                       <div className='bg-[#FFFBED] rounded-[12px] px-6 py-5'>
                                         {item?.answer}
                                       </div>
                                    </AccordionContent>    
                                </AccordionItem>
                        ))}
                        </Accordion>
                    </div>
                </div>
            </div>
        </section>
    );
}
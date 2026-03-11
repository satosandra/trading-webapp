'use client';
import { 
  Accordion, 
  AccordionTrigger, 
  AccordionItem, 
  AccordionContent 
} from "@/components/ui/landing-accordion";
import CtaSection from "../reusables/CtaSection";
import { useGetFAQ } from "@/hooks/api/general";


export default function FAQPage() {
    const { data, isLoading, isError } = useGetFAQ();

    if (isLoading) {
        return (
            <main className="relative">
                <section className="py-16 md:py-24">
                    <div className="container mx-auto px-4 md:px-6">
                        <div className="max-w-4xl mx-auto">
                            {/* FAQ Label */}
                            <div className="flex justify-center mb-6">
                                <span className="text-[#EE0B7F] font-normal text-[12px] bg-white dark:bg-white/10 rounded-[20px] h-[28px] w-[87px] pt-[7px] pr-[10px] pb-[7px] pl-[10px] inline-flex items-center justify-center shadow-[0_4px_10px_#C4056140]">
                                    FAQ
                                </span>
                            </div>

                            {/* Heading */}
                            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#142035] dark:text-white text-center mb-12 md:mb-16 leading-tight">
                                Frequently Asked Questions
                            </h1>

                            <div className="flex items-center justify-center py-12">
                                <div className="text-[#42484D] dark:text-white/60">Loading FAQs...</div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        );
    }

    if (isError) {
        return (
            <main className="relative">
                <section className="py-16 md:py-24">
                    <div className="container mx-auto px-4 md:px-6">
                        <div className="max-w-4xl mx-auto">
                            {/* FAQ Label */}
                            <div className="flex justify-center mb-6">
                                <span className="text-[#EE0B7F] font-normal text-[12px] bg-white dark:bg-white/10 rounded-[20px] h-[28px] w-[87px] pt-[7px] pr-[10px] pb-[7px] pl-[10px] inline-flex items-center justify-center shadow-[0_4px_10px_#C4056140]">
                                    FAQ
                                </span>
                            </div>

                            {/* Heading */}
                            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#142035] dark:text-white text-center mb-12 md:mb-16 leading-tight">
                                Frequently Asked Questions
                            </h1>

                            <div className="flex items-center justify-center py-12">
                                <div className="text-red-500">Error loading FAQs. Please try again later.</div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        );
    }

    return (
        <main className="relative">
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="max-w-4xl mx-auto">
                        {/* FAQ Label */}
                        <div className="flex justify-center mb-6">
                            <span className="text-[#FFB114] font-normal text-[12px] bg-white dark:bg-white/10 rounded-[20px] h-[28px] w-[87px] pt-[7px] pr-[10px] pb-[7px] pl-[10px] inline-flex items-center justify-center shadow-[0_2px_2px_0_#C4056140]">
                                FAQs
                            </span>
                        </div>

                        {/* Heading */}
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#142035] dark:text-white text-center mb-12 md:mb-16 leading-tight">
                            Frequently Asked 
                            <br />
                            Questions
                        </h1>

                        {/* Accordion */}
                        <Accordion
                            type='single'
                            collapsible
                            className='w-full space-y-4'
                        >
                            {data?.data?.map((item) => (
                                <AccordionItem
                                    key={item._id}
                                    value={item._id}
                                    className='bg-white dark:bg-white/5 border border-[#E5E5E5] dark:border-white/10 rounded-[20px] px-6 overflow-hidden shadow-[0_4px_10px_#00000012]'
                                >
                                    <AccordionTrigger className='group hover:no-underline py-6'>
                                        <div className='flex items-start gap-4 pr-4'>
                                            <span className='text-left text-base md:text-lg font-bold text-[#282722] dark:text-white leading-relaxed'>
                                                {item.question}
                                            </span>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className='text-[#42484D] dark:text-white/70 text-sm md:text-[14px] leading-relaxed font-normal'>
                                        <div className='bg-[#FFFBED] dark:bg-white/10 rounded-[12px] px-6 py-5'>
                                            {item?.answer}
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </div>
            </section>
            <CtaSection />
        </main>
    );
}
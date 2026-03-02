'use client';
import Image from "next/image";
import { motion } from "framer-motion";

export  function StepPage() {
    return (
        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">
                    {/* Left Column - Text Content */}
                    <div className="order-1 lg:order-1">
                        {/* Heading */}
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#142035] mb-8 md:mb-12">
                            Get Started in a few quick steps
                        </h2>

                        {/* Steps Container */}
                        <div className="relative">
                            {/* Step 1 - Create Your Account */}
                            <div className="flex gap-6 relative mb-8 md:mb-10">
                                {/* Number Indicator with Line */}
                                <div className="relative flex flex-col items-center flex-shrink-0">
                                    <div className="w-12 h-12 rounded-[7px] bg-[#FFFBED] border border-[#D0D5DD] flex items-center justify-center font-bold text-lg z-10">
                                    <span className="text-[#122536]">01</span>
                                    </div>
                                    {/* Connecting Line - extends to next indicator */}
                                    <div className="absolute top-12 left-1/2 -translate-x-1/2 w-0.5 h-32 md:h-40 bg-[#D9D9D9]"></div>
                                </div>
                                
                                {/* Content */}
                                <div className="flex-1 pt-2">
                                    <h3 className="text-xl md:text-2xl font-bold text-[#142035] mb-3">
                                        Create Your Account
                                    </h3>
                                    <p className="text-[#42484D] font-normal text-sm md:text-base leading-relaxed">
                                     Sign up in minutes by creating your KSBTech account and completing a quick verification process. THis keeps transactions secure and ensures a safe trading experience for every user.
                                    </p>
                                </div>
                            </div>

                            {/* Step 2 - Fund Your Wallet */}
                            <div className="flex gap-6 relative mb-8 md:mb-10">
                                {/* Number Indicator with Line */}
                                <div className="relative flex flex-col items-center flex-shrink-0">
                                    <div className="w-12 h-12 rounded-[7px] bg-[#FFFBED] border border-[#D0D5DD] flex items-center justify-center font-bold text-lg z-10">
                                     <span className="text-[#122536]">02</span>
                                    </div>
                                    {/* Connecting Line - extends to next indicator */}
                                    <div className="absolute top-12 left-1/2 -translate-x-1/2 w-0.5 h-32 md:h-40 bg-[#D9D9D9]"></div>
                                </div>
                                
                                {/* Content */}
                                <div className="flex-1 pt-2">
                                    <h3 className="text-xl md:text-2xl font-bold text-[#142035] mb-3">
                                        Fund Your Wallet
                                    </h3>
                                    <p className="text-[#42484D] font-normal text-sm md:text-base leading-relaxed">
                                       Sell your crypto or gift cards and receive instant payment in Naira through our secure payout options. Once completed, your funds are sent directly to your bank account without delay.
                                    </p>
                                </div>
                            </div>

                            {/* Step 3 - Trade or Invest */}
                            <div className="flex gap-6 relative">
                                {/* Number Indicator (No Line) */}
                                <div className="relative flex flex-col items-center flex-shrink-0">
                                    <div className="w-12 h-12 rounded-[7px] bg-[#FFFBED] border border-[#D0D5DD] flex items-center justify-center  font-bold text-lg z-10">
                                     <span className="text-[#122536]">03</span>
                                    </div>
                                </div>
                                
                                {/* Content */}
                                <div className="flex-1 pt-2">
                                    <h3 className="text-xl md:text-2xl font-bold text-[#142035] mb-3">
                                        Trade With Confidence 
                                    </h3>
                                    <p className="text-[#42484D] font-normal text-sm md:text-base leading-relaxed">
                                     Sell your crypto and gift cards at competitive rates and receive fast payouts in Naira. Track your transactions, monitor your trade history, and manage everything easily from your dashboard. 
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Phone Mockup with Ellipse */}
                    <div className="order-2 lg:order-2 relative flex justify-center lg:justify-end items-center min-h-[500px] lg:min-h-[600px]">
                        {/* Ellipse Background */}
                        <div className="absolute right-0 translate-x-[30%] w-[400px] h-[400px] md:w-[480px] md:h-[480px] lg:w-[550px] lg:h-[550px] rounded-full bg-[#FFFBED]"></div>
                        
                        {/* Phone Mockup */}
                        <motion.div
                          className="relative z-10 lg:absolute lg:right-[30%]"
                          initial={{ y: 150, opacity: 0 }}
                          whileInView={{ y: 0, opacity: 1 }}
                          viewport={{ once: true, amount: 0.5 }}
                          transition={{ duration: 1.5, ease: 'easeOut' }}
                        >
                        <Image 
                         src={'/landing/trading-phone.svg'}
                         alt="Trading Phone"
                         width={275.13}
                         height={572.01}
                         className="w-[280px] h-auto"
                            />
                        </motion.div>
                    </div>
                </div>
            </div>  
        </section>
    );
}
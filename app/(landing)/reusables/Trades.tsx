import Image from "next/image";

export function TradePage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        {/* Heading and description */}
        <div className="text-center mb-12 md:mb-16 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#142035] dark:text-white mb-4 md:mb-6">
            Everything you need to
            <br />
            trade and earn smarter
          </h2>
          <p className="text-[#42484D] dark:text-white/70 font-normal text-base md:text-[16px]">
            Trade your crypto and gift cards at competitive rates with fast payouts. Enjoy secure transactions, smooth processing, and reliable support every time you sell.
          </p>
        </div>

        {/* Three Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">

          {/* Card 1 */}
          <div className="relative w-full rounded-2xl overflow-hidden">
            {/* Desktop Image */}
            <Image
              src={'/landing/desktopTrade1.svg'}
              alt="Desktop Trade"
              width={337}
              height={373}
              className="hidden md:block w-full h-auto"
            />
            {/* Mobile Image */}
            <Image
              src={'/landing/mobileTrade1.svg'}
              alt="Mobile Trade"
              width={360}
              height={340}
              className="block md:hidden w-full h-auto"
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-[#122536]/60 opacity-0 dark:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl" />
          </div>

          {/* Card 2 */}
          <div className="relative w-full rounded-2xl overflow-hidden">
            {/* Desktop Image */}
            <Image
              src={'/landing/tradeDesktop2.svg'}
              alt="Trade Desktop"
              width={337}
              height={373}
              className="hidden md:block w-full h-auto"
            />
            {/* Mobile Image */}
            <Image
              src={'/landing/tradeMobile2.svg'}
              alt="Trade Mobile"
              width={360}
              height={340}
              className="block md:hidden w-full h-auto"
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-[#122536]/60 opacity-0 dark:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl" />
          </div>

          {/* Card 3 */}
          <div className="relative w-full rounded-2xl overflow-hidden">
            {/* Desktop Image */}
            <Image
              src={'/landing/tradeDesktop3.png'}
              alt="Trade Desktop"
              width={337}
              height={373}
              className="hidden md:block w-full h-auto"
            />
            {/* Mobile Image */}
            <Image
              src={'/landing/tradeMobile3.png'}
              alt="Mobile Desktop"
              width={360}
              height={340}
              className="block md:hidden w-full h-auto"
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-[#122536]/60 opacity-0 dark:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl" />
          </div>

        </div>
      </div>
    </section>
  );
}
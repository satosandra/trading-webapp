import Image from "next/image";
import Link from "next/link";
import { TradePage } from "./reusables/Trades";
import { StepPage } from "./reusables/Step";
import FaqPage from "./reusables/faq";
import CtaSection from "./reusables/CtaSection";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'KsbTech - Trade Crypto & Giftcards Get Paid Instantly',
    description: 'KSBTech is a secure platform for trading cryptocurrency and gift cards with fast payouts in Naira. Sell your digital assets at competitive rates, receive instant payments, and trade with confidence anytime, anywhere.',
    keywords: ['digital gold', 'silver trading', 'investment platform', 'rare assets', 'wealth building'],
    openGraph: {
        title: 'Raregems - Trade Rare Assets, Build Real Wealth',
        description: 'Secure platform to trade digital gold and silver while making smart, long-term investments.',
        type: 'website',
    },
};


export default function Home() {
  return (
    <main className="relative">
    <div className="relative">
       <section className="relative overflow-hidden">
        <div>
          <div
            className="hero-gradient relative z-10 pt-5 md:pt-5 pb-0 dark:[background:linear-gradient(to_bottom,#122536_0%,#0d1e2e_100%)]"
          >
            <div className="container mx-auto px-4 md:px-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4 md:mb-6 leading-tight text-[#070A09] dark:text-foreground/70">
                Trade Crypto & Giftcards.
                <br />
                Get Paid Instantly.
              </h1>

              <p className="text-content dark:text-white/70 font-normal text-[14px] md:text-[16px] text-center max-w-3xl mx-auto mb-6 md:mb-8 leading-relaxed px-4">
                KSBTech is a secure platform for trading cryptocurrency and gift cards with fast payouts in Naira.
                Sell your digital assets at competitive rates, receive instant payments, and trade with confidence anytime, anywhere.
              </p>

              {/* App Store Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 md:mb-16">
                <Link
                  href='https://apps.apple.com'
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label='Download Raregems on the App Store'
                  className="flex items-center gap-3 bg-[#070A09] dark:bg-white/10 dark:border dark:border-white/20 rounded-[13px] w-full max-w-[165px] h-[61px] pt-[10px] pr-[10px] pb-[10px] pl-[6px] transition-transform hover:scale-105"
                >
                  <Image
                    src="/app-store-icon.svg"
                    alt="App Store icon"
                    width={27}
                    height={27}
                  />
                  <div className="flex flex-col text-white text-left">
                    <span className="text-[11px] whitespace-nowrap">Download on</span>
                    <span className="text-sm font-medium text-[16px]">App Store</span>
                  </div>
                </Link>

                <Link
                  href='https://play.google.com'
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label="Get Raregems on Google Play"
                  className="flex items-center gap-3 bg-[#070A09] dark:bg-white/10 dark:border dark:border-white/20 rounded-[13px] w-full max-w-[165px] h-[61px] pt-[10px] pr-[10px] pb-[10px] pl-[6px] transition-transform hover:scale-105"
                >
                  <Image
                    src="/google-play-icon.svg"
                    alt="Google play icon"
                    width={27}
                    height={27}
                  />
                  <div className="flex flex-col text-white text-left">
                    <span className="text-[11px] whitespace-nowrap">Get it on</span>
                    <span className="text-sm font-medium text-[16px]">Google Play</span>
                  </div>
                </Link>
              </div>

              {/* Phone Mockups */}
              <div className="flex items-center justify-center -mb-32 md:-mb-40 relative z-20 md:z-10">
                <div className="max-w-5xl mx-auto px-4 relative pb-0">
                  {/* Blur shadow background */}
                  <div className="absolute inset-0 bg-[#4800100D] dark:bg-white/5 blur-[46px] -z-10"></div>

                  {/* Single Frame Image */}
                  <div className="flex justify-center z-30 md:z-20 relative">
                    <Image
                      src="/phoneMock.svg"
                      alt="Ksb App Mockups"
                      width={700}
                      height={630}
                      className="w-full h-auto"
                      priority
                    />
                    <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#FFFBED] dark:from-[#0d1e2e] to-transparent pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div
            className="bg-[#FFFBED] dark:bg-[#0d1e2e] -mt-64 md:-mt-80 pt-20 md:pt-24 pb-16 md:pb-24 relative z-10"
          >
            <div className="container mx-auto px-4 md:px-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 max-w-6xl mx-auto">
                {/* Feature 1 */}
                <div className="flex flex-col items-center text-center border-b sm:border-b-0 sm:border-r border-[#8989891A] dark:border-white/10 pb-8 sm:pb-0 sm:pr-6 lg:pr-12">
                  <div className="mb-4">
                    <Image
                      src="/settings1.svg"
                      alt=""
                      width={48}
                      height={48}
                      className="w-12 h-12 dark:invert dark:opacity-80"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-[#070A09] dark:text-white/90 font-bold text-sm md:text-[18px] leading-snug">
                    Create an account and
                    <br />
                    start trading in just
                    <br />
                    minutes.
                  </p>
                </div>

                {/* Feature 2 */}
                <div className="flex flex-col items-center text-center border-b sm:border-b-0 sm:border-r border-[#8989891A] dark:border-white/10 pb-8 sm:pb-0 sm:pr-6 lg:pr-12">
                  <div className="mb-4">
                    <Image
                      src="/settings2.svg"
                      alt=""
                      width={48}
                      height={48}
                      className="w-12 h-12 dark:invert dark:opacity-80"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-[#070A09] dark:text-white/90 font-bold text-sm md:text-[18px] leading-snug">
                    Trade crypto and gift
                    <br />
                    cards with speed and
                    <br />
                    simplicity.
                  </p>
                </div>

                {/* Feature 3 */}
                <div className="flex flex-col items-center text-center border-b sm:border-b-0 sm:border-r border-[#8989891A] dark:border-white/10 pb-8 sm:pb-0 sm:pr-6 lg:pr-12">
                  <div className="mb-4">
                    <Image
                      src="/settings3.svg"
                      alt=""
                      width={48}
                      height={48}
                      className="w-12 h-12 dark:invert dark:opacity-80"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-[#070A09] dark:text-white/90 font-bold text-sm md:text-lg leading-snug">
                    <span className="block">Your digital trades are</span>
                    <span className="block">protected with industry</span>
                    <span className="block">grade security.</span>
                  </p>
                </div>

                {/* Feature 4 */}
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4">
                    <Image
                      src="/settings4.svg"
                      alt=""
                      width={48}
                      height={48}
                      className="w-12 h-12 dark:invert dark:opacity-80"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-[#070A09] dark:text-white/90 font-bold text-sm md:text-[18px] leading-snug">
                    Execute trades instantly
                    <br />
                    with fast, reliable
                    <br />
                    transactions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
       </section>
    </div>

    <TradePage />
    <StepPage />
    <FaqPage />
    <CtaSection />
    </main>
  );
}
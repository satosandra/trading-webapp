import Image from "next/image";
import Link from "next/link";

export default function CtaSection() {
    return (
        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4 md:px-6">
                {/* Gradient Background Container */}
                <div className="max-w-6xl mx-auto bg-[#122536] rounded-[30px] px-8 md:px-16 py-12 md:py-16">
                    {/* Content - Centered */}
                    <div className="flex flex-col items-center text-center">
                        {/* Heading */}
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 md:mb-6">
                            Start Building Wealth Today
                        </h2>

                        {/* Description */}
                        <p className="text-white font-normal text-base md:text-[16px] leading-relaxed max-w-3xl mb-8 md:mb-10">
                            Neque integer enim duis proin tellus volutpat commodo. Turpis aliquam arcu tortor porta vulput ate vel nisl viverra tincidunt. Iaculis
                        </p>

                        {/* App Store Buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link 
                                href='https://apps.apple.com'
                                target='_blank'
                                rel='noopener noreferrer'
                                aria-label='Download Raregems on the App Store'
                                className="flex items-center gap-3 bg-white 
					   rounded-[13px] w-full max-w-[165px] h-[61px] pt-[10px] pr-[10px] pb-[10px] pl-[6px] transition-transform hover:scale-105"
                            >
                                <Image 
                                    src={'/landing/apple-wealth.svg'}
                                    alt="App Store icon"
                                    width={27}
                                    height={27}
                                />
                                <div className="flex flex-col text-gradient-pink text-left">
                                    <span className="text-[13px] font-normal whitespace-nowrap mr-4">Download on</span>
                                    <span className="text-[16px] font-medium">App Store</span>
                                </div>
                            </Link>

                            <Link
                                href='https://play.google.com'
                                target='_blank'
                                rel='noopener noreferrer'
                                aria-label="Get Raregems on Google Play"
                                className="flex items-center gap-3 bg-white rounded-[13px] w-full max-w-[165px] h-[61px] pt-[10px] pr-[10px] pb-[10px] pl-[6px] transition-transform hover:scale-105"
                            >
                                <Image 
                                    src={'/landing/playstore-wealth.svg'}
                                    alt="Google play icon"
                                    width={20.25}
                                    height={24.72}
                                />
                                <div className="flex flex-col text-gradient-pink text-left">
                                    <span className="text-[13px] font-normal">Get it on</span>
                                    <span className="text-[16px] font-medium">Google Play</span>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
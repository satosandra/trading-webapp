import Image from 'next/image';
import MissionSection from '../reusables/Missionsection';
import FaqPage from '../reusables/faq';
import CtaSection from '../reusables/CtaSection';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About Us - Ksb Tech  | Trade Crypto Buy Crypto, Buy & Sell Gift cards',
    description: 'KSBTech is a secure platform for trading cryptocurrency and gift cards with fast payouts in Naira. Sell your digital assets at competitive rates, receive instant payments, and trade with confidence anytime, anywhere.',
};

export default function AboutUs() {
	return (
	 <main className='relative'>
      <section className='relative overflow-hidden'>
        {/* Top Section - Gradient Background */}
		<div className='hero-gradient z-10 pt-5 md:pt-5 pb-8 md:pb-12'>
          <div className='container mx-auto px-4 md:px-6'>
			<div className='max-w-7xl ml-8 md:ml-12 lg:ml-16'>
			   <span className='text-[#FFB114] font-normal text-[12px] bg-white dark:bg-white/10
		     rounded-[20px] h-[28px] w-[87px] 
			 pt-[7px] pr-[10px] pb-[7px] pl-[10px] mb-6 inline-flex items-center justify-center shadow-[0_2px_2px_0_#C4056140]'>
			 About us 
		   </span>
		   <h1 className='text-3xl md:text-4xl lg:text-5xl text-[#142035] dark:text-white font-black mb-4 leading-tight'>
             About KSB Tech
		   </h1>
		   <p className='text-[#42484D] dark:text-white/70 font-normal text-[14px] md:text-[16px] max-w-3xl mb-6  leading-relaxed'>
             At KSBTECH, we are aware of how every day, our activities impact people's lives. We adhere to the 
             principles of morality, sincerity, and integrity. It permeates everything we do as a company and how we 
			 interact with our customers. In terms of innovation, we continuously research to foresee our customers' 
             needs and use our in-depth understanding of the cryptocurrency market to offer cutting-edge products 
			 and services aimed at meeting their specific requirements. 
		   </p>
		    <p className='text-[#42484D] dark:text-white/70 font-normal text-[14px] md:text-[16px] max-w-3xl mb-6 md:mb-6 leading-relaxed'>
            We work to ensure that our clients realize their maximum potential because we understand that they are 
			our most valuable asset. We treat each person as an individual because we recognize and admire their 
			distinctive skill, style, and experience. To support the vision and financial goals of our clients, strengthen 
			the organization, and ensure that your cryptocurrency experience is top-notch, we take necessary efforts 
			to fulfill our strategic objectives. 
		   </p>
		   {/* Blur shadow background */}
			<div className="absolute inset-0 bg-[#4800100D] dark:bg-transparent blur-[46px] -z-10"></div>
		   <div className='mx-auto mb-0'>
			{/* Desktop Image */}
             <Image 
			   src={'/landing/ksb-trade-about.svg'}
			   alt="About KSB Trade"
			   width={1060}
			   height={403}
			   className='hidden md:block h-auto rounded-[20px] drop-shadow-2xl'
			   priority
			 />
			 {/* Mobile Image */}
			 <Image 
			   src={'/landing/gold-hero-mobile.svg'}
			   alt="Gold Hero"
			   width={360}
			   height={403}
			   className='block md:hidden w-full h-auto rounded-[20px] drop-shadow-2xl'
			 />
		   </div>
			</div>   
		  </div>
		</div>

		{/* Why KSBTech Stands Out Section */}
		<div className='bg-[#FFFBED] dark:bg-[#0d1e2e] pt-16 md:pt-20 pb-16 md:pb-24 -mt-12'>
          <div className='container mx-auto px-4  md:px-6 '>
          <h2 className='text-2xl md:text-3xl lg:text-4xl text-[#142035] dark:text-white font-black text-center mb-4 md:mb-6'>
			Why KSBTech Stands Out 
		  </h2>
		  <p className='text-[#42484D] dark:text-white/70 font-normal text-sm md:text-base text-center max-w-3xl mx-auto mb-12 md:mb-16 leading-relaxed px-4'>
			We are a platform with extensive experience, which is the key to earning trust. 
			We are partners you can rely on when it comes to your
			digital assets. We are KSBTECH! 
		  </p>

		   {/* Featured Grid */}
		   <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 max-w-6xl mx-auto'>
            {/* Feature 1 */}
			<div className='flex flex-col items-center text-center border-b sm:border-b-0 sm:border-r border-[#8989891A] dark:border-white/10 pb-8 sm:pb-0 sm:pr-6 lg:pr-12'>
              <div className='mb-4'>
              <Image 
			    src={'/settings1.svg'}
				alt=""
				width={32}
				height={32}
				className='w-12 h-12 dark:invert dark:opacity-80'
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
			<div className='flex flex-col items-center text-center border-b sm:border-b-0 sm:border-r border-[#8989891A] dark:border-white/10 pb-8 sm:pb-0 sm:pr-6 lg:pr-12'>
             <div className='mb-4'>
               <Image 
			     src={'/settings2.svg'}
				 alt=""
				 width={32}
                 height={32}
				 className='w-12 h-12 dark:invert dark:opacity-80'
				 aria-hidden="true"
			   />
			 </div>
			 <p className='text-[#070A09] dark:text-white/90 font-bold text-sm md:text-base leading-snug'>
			  Trade and invest 
			   <br />
			   effortlessly with a clean,
			   <br />
			   intitive experience.
			 </p>
			</div>

			{/* Feature 3 */}
			<div className='flex flex-col items-center text-center border-b sm:border-b-0 sm:border-r border-[#8989891A] dark:border-white/10 pb-8 sm:pb-0 sm:pr-6 lg:pr-12'>
              <div className='mb-4'>
               <Image
			     src={'/settings3.svg'} 
				 alt=""
				 width={32}
				 height={32}
				 className='w-12 h-12 dark:invert dark:opacity-80'
				 aria-hidden="true"
			   />
			  </div>
			  <p className='text-[#070A09] dark:text-white/90 font-bold text-sm md:text-base leading-snug'>
                Your digital assets are 
				<br />
				protected with industry-
				<br />
				grade security.
			  </p>
			</div>

			{/* Feature 4 */}
			<div className='flex flex-col items-center text-center'>
              <div className='mb-4'>
               <Image 
			     src={'/settings4.svg'}
				 alt=""
				 width={32}
				 height={32}
				 className='w-12 h-12 dark:invert dark:opacity-80'
				 aria-hidden="true"
			   />
			  </div>
			  <p className='text-[#070A09] dark:text-white/90 font-bold text-sm md:text-base leading-snug'>
				Execute trades instantly 
				<br />
				with fase, reliable 
				<br />
				transactions.
			  </p>
			</div>
		   </div>
		  </div>
		</div>
	  </section>
	  <MissionSection />
	  <FaqPage  />
	  <CtaSection />
	 </main>
	);
}
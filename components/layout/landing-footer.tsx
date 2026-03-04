'use client';
import Image from 'next/image';
import Link from 'next/link';
import Logo from './logo';

const footerLinks = [
  { title: 'Home', path: '/' },
  { title: 'About Us', path: '/about-us' },
  { title: 'Contact Us', path: '/contact-us' },
  { title: 'FAQs', path: '/faqs' },
  { title: 'Terms of Service', path: '/terms' },
  { title: 'Privacy Policy', path: '/privacy-policy' },
];

const socialMediaIcons = [
  { src: '/landing-instagram.svg', alt: 'Instagram', path: '#' },
  { src: '/landing-facebook.svg', alt: 'Facebook', path: '#' },
  { src: '/x.svg', alt: 'Twitter', path: '#' },
  { src: '/snapchat.svg', alt: 'Snapchat', path: '#' },
  { src: '/tiktok.svg', alt: 'Tiktok', path: '#' },
];

export default function LandingFooter() {
  return (
    <footer 
      className='bg-transparent text-foreground'>
      <div 
       className='container py-10 lg:py-20'
       >
        <div className='flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 pb-8'>
          {/* Logo */}
          <div className='flex-shrink-0'>
            <Logo />
          </div>

          <ul className='grid grid-cols-2 lg:flex lg:flex-row lg:items-center gap-6 lg:gap-10 w-full lg:w-auto list-none'>
            {footerLinks?.map((item, index) => (
              <li className='list-none' key={index}>
                <Link href={item.path} className='text-[14px] font-normal text-[#42484D] transition-colors'>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className='border-b border-[#9A9A9A26] hidden lg:block'></div>


        <div className='flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 lg:mt-8'>
          <div className='flex items-center gap-x-4 order-1 lg:order-2'>
            {socialMediaIcons?.map((icon, index) => (
              <Link key={index} href={icon.path} className='hover:opacity-80 transition-opacity'>
                <Image
                  src={icon.src}
                  alt={icon.alt}
                  width={24}
                  height={24}
                />
              </Link>
            ))}
          </div>

          <div className='border-b border-border/30 w-full lg:hidden order-2'></div>

          <p className='text-[14px] text-[#42484D] font-normal order-3 lg:order-1'>
            &copy; All rights reserved. KSBTech 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
'use client';
import { useTheme } from '@/context/theme';
import { Sun, Moon, Monitor } from 'lucide-react';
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
  const { theme, setTheme } = useTheme();

  return (
    <footer className='bg-transparent text-foreground'>
      <div className='container py-10 lg:py-20'>

        {/* Top row — Logo + Nav links */}
        <div className='flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 pb-8'>
          <div className='flex-shrink-0'>
            <Logo />
          </div>
          <ul className='grid grid-cols-2 lg:flex lg:flex-row lg:items-center gap-6 lg:gap-10 w-full lg:w-auto list-none'>
            {footerLinks?.map((item, index) => (
              <li className='list-none' key={index}>
                <Link
                  href={item.path}
                  className='text-[14px] font-normal text-[#42484D] dark:text-white/70 transition-colors'
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Divider */}
        <div className='border-b border-[#9A9A9A26] dark:border-white/10 hidden lg:block'></div>

        {/* Bottom row — Copyright + Social icons + Theme switcher */}
        <div className='flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 lg:mt-8'>

          {/* Copyright */}
          <p className='text-[14px] text-[#42484D] dark:text-white/60 font-normal order-3 lg:order-1'>
            &copy; All rights reserved. KSBTech 2026
          </p>

          {/* Social icons + Theme switcher stacked together */}
          <div className='flex flex-col gap-3 order-1 lg:order-2'>
            {/* Social icons */}
            <div className='flex items-center gap-x-4'>
              {socialMediaIcons?.map((icon, index) => (
                <Link key={index} href={icon.path} className='hover:opacity-80 transition-opacity'>
                  <Image
                    src={icon.src}
                    alt={icon.alt}
                    width={24}
                    height={24}
                    className='dark:invert dark:opacity-80'
                  />
                </Link>
              ))}
            </div>

            {/* Theme switcher — sits directly below social icons */}
            <div className='flex items-center gap-1 bg-muted dark:bg-foreground/10 rounded-full p-1 w-fit mt-5'>
              <button
                onClick={() => setTheme("light")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-colors ${
                  theme === "light"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Sun className="h-3.5 w-3.5" />
                Light
              </button>
              <button
                onClick={() => setTheme("system")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-colors ${
                  theme === "system"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
                System
              </button>
              <button
                onClick={() => setTheme("dark")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-colors ${
                  theme === "dark"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Moon className="h-3.5 w-3.5" />
                Dark
              </button>
            </div>
          </div>

          {/* Mobile divider */}
          <div className='border-b border-border/30 w-full lg:hidden order-2'></div>

        </div>
      </div>
    </footer>
  );
}
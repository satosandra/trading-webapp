'use client';

import { Sheet, SheetContent, SheetTitle } from '../ui/landingSheet';
import { navlinks } from '@/lib/static-data';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Logo from './logo';
import { useState } from 'react';
import LandingLogo from './landingLogo';
import { buttonVariants } from '../ui/button';

const LandingNavbar = ({ isLoggedIn }: { isLoggedIn?: boolean }) => {
	const pathname = usePathname();
	const [isNavOpen, setIsNavOpen] = useState(false);

	return (
		<header 
		 className='nav-gradient  sticky z-[1000] top-0 left-0 w-full text-secondary-foreground bg-transparent'
            style={{
			 height: '120px',
			 paddingTop: '20px',
			 paddingBottom: '8px'
			}}>
			<div className='container'>
				<div className='flex items-center justify-between gap-x-4 bg-white dark:bg-foreground/10 dark:border-white/10 rounded-full px-4 md:px-8 py-3 border'
					style={{
						boxShadow: '0px 0px 1px 0px #00000026',
						borderWidth: 1,
						borderColor: '#DFDFDFB2',
						height: '57px'
					}}
				>
					{/* Logo */}
					<div className='flex-shrink-0'>
					 <LandingLogo />
					</div>

					{/* Desktop Navigation */}
					<ul className='hidden lg:flex items-center gap-x-5'>
						{navlinks.map((link) => (
							<li className='list-none' key={link.path}>
								<Link
									href={link.path}
									className={cn('text-[14px] text-[#284473] dark:text-white/70', {
										'text-[#122536] dark:text-white font-bold':
											(pathname.includes(link.path) && link.path !== '/') ||
											pathname === link.path,
									})}
								>
									{link.name}
								</Link>
							</li>
						))}
					</ul>

					{/* Desktop Auth Buttons */}
					{isLoggedIn ? (
						<Link
							href='/dashboard'
							className='hidden lg:block rounded-[50px] bg-white text-primary px-4 !py-1.5 border border-border'
						>
							Dashboard
						</Link>
					) : (
						<div className='gap-x-6 hidden lg:flex items-center'>
							<Link
								href="/auth/signin"
								className='text-[#122536] dark:text-white text-[14px] font-bold'
							>
								Sign In
							</Link>
							<Link
								href='/auth/signup'
								className={buttonVariants({ className: 'whitespace-nowrap !rounded-[20px]' })}
							>
								Get Started
							</Link>
						</div>
					)}

					{/* Mobile - Auth Buttons + Menu */}
					<div className='flex lg:hidden items-center gap-x-3'>
						{!isLoggedIn && (
							<>
								<Link
									href="/auth/sign-in"
									className='text-gradient-pink text-[12px] font-bold whitespace-nowrap'
								>
									Sign In
								</Link>
								<Link
									href='/auth/sign-up'
									className={buttonVariants({ size: 'sm', className: 'whitespace-nowrap text-[12px] h-8 px-3' })}
								>
									Get Started
								</Link>
							</>
						)}

						{/* Menu Button with Pink Background */}
						<button
							className='relative w-[37px] h-[37px] bg-[#FCE9F1] rounded-[20px] flex items-center justify-center focus:outline-none'
							onClick={() => setIsNavOpen((prev) => !prev)}
							aria-label='Toggle menu'
						>
							<span className='sr-only'>Open main menu</span>
							<div className='flex items-center justify-center w-5 h-5'>
								<span
									aria-hidden='true'
									className={`absolute block h-0.5 w-4 transform rounded bg-[#142035] transition duration-300 ease-in-out ${
										isNavOpen ? 'translate-y-0 rotate-45' : '-translate-y-1.5'
									}`}
								/>
								<span
									aria-hidden='true'
									className={`absolute block h-0.5 w-4 transform rounded bg-[#142035] transition duration-300 ease-in-out ${
										isNavOpen ? 'opacity-0' : 'opacity-100'
									}`}
								/>
								<span
									aria-hidden='true'
									className={`absolute block h-0.5 w-4 transform rounded bg-[#142035] transition duration-300 ease-in-out ${
										isNavOpen ? 'translate-y-0 -rotate-45' : 'translate-y-1.5'
									}`}
								/>
							</div>
						</button>
					</div>

					{/* Mobile Sheet Menu */}
					<Sheet open={isNavOpen} onOpenChange={setIsNavOpen}>
						<SheetContent
							side={'right'}
							hideOverlay
							className='lg:hidden bg-background w-full top-[5.5rem] border-t border-border pt-8'
						>
							<SheetTitle className='sr-only'>Mobile Navigation bar</SheetTitle>
							<div className='flex flex-col gap-y-4'>
								<ul className='flex flex-col gap-y-6 text-base mb-8'>
									{navlinks.map((link) => (
										<li key={link.name}>
											<Link
												href={link.path}
												className={cn('text-foreground/80 font-normal', {
													'text-gradient-pink font-bold': pathname === link.path,
												})}
												onClick={() => setIsNavOpen(false)}
											>
												{link.name}
											</Link>
										</li>
									))}
								</ul>

								{isLoggedIn && (
							     <Link 
								   href="/dashboard"
								   className='btn-primary bg-white text-primary font-bold text-center text-sm border border-border mt-8 !py-[13px]'
								   onClick={() => setIsNavOpen(false)}
								 >
								 Dashboard
								 </Link>
								)}
							</div>
						</SheetContent>
					</Sheet>
				</div>
			</div>
		</header>
	);
};

export default LandingNavbar;
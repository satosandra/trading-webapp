'use client';

import * as AccordionPrimitive from '@radix-ui/react-accordion';
import * as React from 'react';

import { cn } from '@/lib/utils';
import { Icons } from './icons';

const Accordion = AccordionPrimitive.Root;

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn('border-b', className)}
    {...props}
  />
));
AccordionItem.displayName = 'AccordionItem';

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className='flex'>
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        'flex flex-1 items-center justify-between py-6 font-medium transition-all hover:underline text-[#282722] dark:text-white [&[data-state=open]_.show]:opacity-0 [&[data-state=open]_.hide]:opacity-100',
        className
      )}
      {...props}
    >
      {children}

      <div className='relative mb-3 lg:mb-0 mx-4 [&_svg]:text-[#FFB114] dark:[&_.show_rect]:fill-white/10 dark:[&_.hide_rect]:fill-white/10'>
        <Icons.addCiricle className='show shrink-0 absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 ' />
        <Icons.minusCircle className='hide opacity-0 shrink-0 absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2' />
      </div>
      {/* <div className=' grid place-content-center'> */}
      {/* </div>{' '} */}
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className='overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down'
    {...props}
  >
    <div className={cn('pb-4 pt-0', className)}>{children}</div>
  </AccordionPrimitive.Content>
));

AccordionContent.displayName = AccordionPrimitive.Content.displayName;

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };

'use client';
import React from 'react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import z from 'zod';
import { z as zod } from "zod";
import SubmitButton from '@/components/forms/submit-button';
import OTPInput from '@/components/forms/otp-input';
import { useSetPin } from '@/hooks/api/auth';
import { popup } from '@/hooks/custom-toast';

const setPinSchema = zod.object({
   pin: zod.string().length(4, "PIN must be 4 digits"),
});


export default function Page() {
  const { isPending, mutateAsync: setPin } = useSetPin();

  const form = useForm<z.infer<typeof setPinSchema>>({
     resolver: zodResolver(setPinSchema),
     defaultValues: { pin: "" },
     mode: "onChange",
  });

  const handleSetPin = async (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = await form.trigger(['pin']);
    if (!isValid) return;
    const data = form.getValues();
    await setPin(
      { pin: data.pin },
      {
       onSuccess: () => { popup.success('PIN set successfully'); form.reset(); },
       onError: (error: any) => popup.error(error?.response?.data?.message || error?.message || "Error setting PIN"),
      }
    );
  };

  return (
    <div className='space-y-4 md:space-y-6 lg:space-y-8 w-full h-full'>
      <h2 className='text-lg md:text-xl font-medium text-primary tracking-light'>Set PIN</h2>
      <Form {...form}>
       <form onSubmit={handleSetPin} className='space-y-3 md:space-y-6 w-full'>
        <FormField
          control={form.control}
          name="pin"
          render={({ field }) => 
            <FormItem className='-space-y-1 w-full'>
              <FormLabel className='text-content dark:text-white/80 text-sm justify-center'>NEW PIN</FormLabel>
              <FormControl>
                <OTPInput id="pin" {...field}  />
              </FormControl>
            </FormItem>
          }
        />
        <SubmitButton 
          loading={isPending || form.formState.isSubmitting}
          loadingText='Setting...'
          text="Set PIN"
        />
       </form>
      </Form>
    </div>
  )
}

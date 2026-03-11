'use client';

import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input, PhoneNumberInput } from "@/components/ui/PhoneInput";
import { Textarea } from "@/components/ui/textarea";
import FaqSection from "../reusables/faq";
import CtaSection from "../reusables/CtaSection";
import { Button } from "@/components/ui/button";

const contactFormSchema = z.object({
    email: z.string().email("Please enter a valid email"),
    fullName: z.string().min(2, "Full name must be at least 2 characters"),
    phoneNumber: z.string().min(10, "Please enter a valid phone number"),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function ContactUs() {
    const form = useForm<ContactFormValues>({
        resolver: zodResolver(contactFormSchema),
        defaultValues: {
            email: "",
            fullName: "",
            phoneNumber: "",
            message: "",
        },
    });

    const onSubmit = (data: ContactFormValues) => {
      console.log('Submitting form');
    };

    return (
        <main> 
            <section className="relative overflow-hidden py-4 md:py-8">
              <div className="hero-gradient z-10 pt-5 md:pt-5 pb-8 md:pb-12">
				  <div className="container mx-auto px-4 md:px-6">
                    <div className="max-w-7xl ml-8 md:ml-12 lg:ml-16">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

                            {/* Left Column - Contact Info */}
                            <div className="space-y-3">
                                {/* Contact Us Label */}
                                <div className="flex justify-center lg:justify-start">
                                  <span className="text-[#FFB114] font-normal text-[12px] bg-white dark:bg-white/10 rounded-[20px] h-[28px] w-[97px] pt-[7px] pr-[10px] pb-[7px] pl-[10px] inline-flex items-center justify-center shadow-[0_2px_2px_0_#C4056140]">
                                    CONTACT US
                                   </span>
								</div>

                                {/* Heading */}
                                <h1 className="text-4xl md:text-5xl lg:text-6xl text-center lg:text-left font-black text-[#142035] dark:text-white md:mb-4">
                                    Get In Touch
                                </h1>

                                {/* Description */}
                                <p className="text-[#42484D] dark:text-white/70 font-normal text-[14px] md:text-[16px] text-center lg:text-left leading-relaxed">
                                    Have a question, need assistance, or just want to share feedback
                                </p>

								<div className="mt-8 border-b border-[#F0F0F0] dark:border-white/10"></div>

                                {/* Contact Methods */}
                                <div className="mt-5 divide-y divide-[#F0F0F0] dark:divide-white/10">

                                    {/* Give Us a Call */}
                                    <div className="flex gap-4 items-start py-8">
                                        <div className="flex-shrink-0 w-[36px] h-[36px] rounded-full bg-white dark:bg-white/10 flex items-center justify-center shadow-[0_4px_10px_#A5A5A580]">
                                            <Image 
                                                src={'/landing/phone-icon.svg'}
                                                alt="Phone"
                                                width={20}
                                                height={20}
                                                className="dark:invert dark:opacity-80"
                                            />
                                        </div>
                                        <div>
                                            <h3 className="text-lg md:text-[20px] font-medium text-[#070A09] dark:text-white mb-2">
                                                Give Us a Call
                                            </h3>
                                            <p className="text-[#42484D] dark:text-white/70 font-normal text-[14px] md:text-[16px] leading-relaxed">
                                                Kindly make a phone call to us via{" "}
                                                <span className="text-gradient-pink font-semibold">
                                                    +234 813- (197-7963){" "}
                                                </span>
                                                <br />
                                                if you have any complaints or questions
                                            </p>
                                        </div>
                                    </div>

                                    {/* Chat with us on Whatsapp */}
                                    <div className="flex gap-4 items-start py-8">
                                        <div className="flex-shrink-0 w-[36px] h-[36px] rounded-full bg-white dark:bg-white/10 flex items-center justify-center shadow-[0_4px_10px_#A5A5A580]">
                                            <Image 
                                                src={'/landing/whatapp-icon-touch.svg'}
                                                alt="WhatsApp"
                                                width={20}
                                                height={20}
                                                className="dark:invert dark:opacity-80"
                                            />
                                        </div>
                                        <div>
                                            <h3 className="text-lg md:text-[20px] font-medium text-[#070A09] dark:text-white mb-2">
                                                Chat with us on Whatsapp
                                            </h3>
                                            <p className="text-[#42484D] dark:text-white/70 font-normal text-[14px] md:text-[16px] leading-relaxed">
                                                Kindly make a chat with us via{" "}
                                                <span className="text-gradient-pink font-semibold">
                                                    +234 813- (197-7963)
                                                </span>{" "} 
												on whatsapp if you have any complaints or questions
                                            </p>
                                        </div>
                                    </div>

                                    {/* Send us an Email */}
                                    <div className="flex gap-4 items-start py-8">
                                        <div className="flex-shrink-0 w-[36px] h-[36px] rounded-full bg-white dark:bg-white/10 flex items-center justify-center shadow-[0_4px_10px_#A5A5A580]">
                                            <Image 
                                                src={'/landing/email-icon-new.svg'}
                                                alt="Email"
                                                width={20}
                                                height={20}
                                                className="dark:invert dark:opacity-80"
                                            />
                                        </div>
                                        <div>
                                            <h3 className="text-lg md:text-[20px] font-medium text-[#070A09] dark:text-white mb-2">
                                                Send us an Email
                                            </h3>
                                            <p className="text-[#42484D] dark:text-white/70 font-normal text-[14px] md:text-[16px] leading-relaxed">
                                                Kindly send us an email via{" "}
                                                <span className="text-gradient-pink font-semibold">
                                                    support@KSBTech.com
                                                </span>{" "}
                                                if 
												<br />
												you have any complaints or questions
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column - Form */}
                            <div className="w-full">
                                <div className="bg-[#FCFEFF] dark:bg-white/5 dark:border dark:border-white/10 rounded-[40px] p-8 md:p-10 shadow-[0_0_4px_0_rgba(0,0,0,0.25)] w-full max-w-[507px] mx-auto overflow-hidden">
                                    <h2 className="text-[18px] md:text-[24px] font-bold text-[#142035] dark:text-white mb-8">
                                        Submit a Request Form
                                    </h2>

									<div className="border-t border-[#2844730F] dark:border-white/10 -mx-6 md:-mx-10 mb-8"></div>

                                    <Form {...form}>
                                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                            {/* Email and Full Name Row */}
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <FormField
                                                    control={form.control}
                                                    name="email"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Email</FormLabel>
                                                            <FormControl>
                                                                <Input 
                                                                    placeholder="aramidetope@yahoo.com" 
                                                                    {...field} 
                                                                />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="fullName"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Full Name</FormLabel>
                                                            <FormControl>
                                                                <Input 
                                                                    placeholder="Aramide Temitope" 
                                                                    {...field} 
                                                                />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            </div>

                                            {/* Phone Number */}
                                            <FormField
                                                control={form.control}
                                                name="phoneNumber"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Phone Number</FormLabel>
                                                        <FormControl>
                                                            <PhoneNumberInput
                                                                value={field.value}
                                                                onChange={field.onChange}
                                                                placeholder="9012771717"
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />

                                            {/* Message */}
                                            <FormField
                                                control={form.control}
                                                name="message"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Message</FormLabel>
                                                        <FormControl>
                                                            <Textarea
                                                                placeholder=""
                                                                className="min-h-[120px] resize-none rounded-[20px] border-[#E8E8E8] dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/40 focus-visible:ring-[#122536]"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />

                                            {/* Submit Button */}
                                            <div className="flex justify-center">
                                                <Button className="w-[330px] md:w-[447px] h-[56px] rounded-[123px]">
                                                    Submit 
                                                </Button>
                                            </div>
                                        </form>
                                    </Form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
			  </div>
            </section>
			<FaqSection />
			<CtaSection />
        </main>
    );
}
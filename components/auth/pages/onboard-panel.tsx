"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import React from "react";

export default function OnboardPanel() {
  const pathname = usePathname();
  const authPaths = [
    {
      path: "/auth/signin",
      panel: 1,
    },
    {
     path: "/auth/2fa-verify",
     panel: 1,
    },
    {
      path: "/auth/signup",
      panel: 2,
    },
    {
      path: "/auth/reset-password",
      panel: 2,
    },
  ];

  const panel = authPaths.find((authpath) => authpath.path === pathname)?.panel;

  return (
    <div className="flex flex-col h-full">
      {/* Onboard Panel 1 */}
      {panel === 1 && (
        <div className="flex-1 bg-[url('/crypto.png')] bg-no-repeat bg-cover relative">
          <div className="absolute top-0 left-0 right-0 bottom-0 py-16 bg-black/10 flex justify-center items-end">
            <div className="max-w-[460px] rounded-md bg-background p-4 md:p-6 text-center space-y-1">
              <h1 className="text-xl md:text-2xl lg:text-3xl font-bold tracking-tight text-primary">
                Trade crypto instantly
              </h1>
              <p className="text-sm md:text-base text-content dark:text-white/40 leading-tight tracking-tighter">
                Buy and sell crypto with competitive rates and instant
                transactions.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Onboard Panel 2 */}
      {panel === 2 && (
        <div className="flex-1 flex flex-col justify-center items-center bg-[#FFF279] relative">
          <Image src={"/giftcards.png"} height={700} width={450} alt="" />
          <div className="absolute top-0 left-0 right-0 bottom-0 py-16 bg-black/10 flex justify-center items-end">
            <div className="max-w-[460px] rounded-md bg-background p-4 md:p-6 text-center">
              <h1 className="text-xl md:text-2xl lg:text-3xl font-bold tracking-tight">
                Trade crypto instantly
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                Buy and sell crypto with competitive rates and instant
                transactions.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

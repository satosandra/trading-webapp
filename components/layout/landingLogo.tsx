// "use client";

// import { useTheme } from "@/context/theme";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function LandingLogo() {
  // const { theme } = useTheme();

  return (
    <Link href="/">
      <div className="h-[35px] w-[35px]">
        <Image
          src="/logo.png"
          height={35}
          width={35}
          alt="KSB"
          className="dark:hidden"
          priority
        />
        <Image
          src="/dark-logo.png"
          height={50}
          width={45}
          alt="KSB"
          className="hidden dark:block"
          priority
        />
      </div>
      {/* <Image
        src={theme === "dark" ? "/dark-logo.png" : "/logo.png"}
        height={50}
        width={45}
        alt="KSB"
      /> */}
    </Link>
  );
}

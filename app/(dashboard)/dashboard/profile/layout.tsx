"use client";

import ProfileMenu from "@/components/dashboard/profile/profile-menu";
import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { ChevronLeft } from "lucide-react";

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMobile, setIsMobile] = useState(false);
  const [showMenuMobile, setShowMenuMobile] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (
      isMobile &&
      pathname?.startsWith("/dashboard/profile/") &&
      pathname !== "/dashboard/profile"
    ) {
      setShowMenuMobile(false);
    } else if (isMobile) {
      setShowMenuMobile(true);
    } else {
      setShowMenuMobile(true);
    }
  }, [isMobile, pathname]);

  const toggleMenuMobile = () => {
    setShowMenuMobile(!showMenuMobile);
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 flex justify-center md:items-center min-h-full">
      <div className="flex flex-col md:grid w-full md:divide-x-2 divide-foreground/10 md:grid-cols-2 gap-4">
        <div className="w-full flex justify-center items-center">
          <div className="max-w-[350px] w-full space-y-2">
            {isMobile && !showMenuMobile && (
              <button
                onClick={toggleMenuMobile}
                className="rounded-md self-start flex text-content dark:text-foreground/70 items-center"
              >
                <ChevronLeft className="h-6 w-6" /> Back
              </button>
            )}

            {(isMobile && showMenuMobile) || !isMobile ? (
              <div>
                <ProfileMenu
                  onMobileItemClick={() => setShowMenuMobile(false)}
                />
              </div>
            ) : null}
          </div>
        </div>

        <div
          className={`${
            isMobile && !showMenuMobile ? "block" : "hidden md:block"
          }`}
        >
          <div className="w-full flex justify-center items-center">
            <div className="max-w-[350px] w-full">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

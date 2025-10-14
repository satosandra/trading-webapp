import OnboardPanel from "@/components/auth/pages/onboard-panel";
import React from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid md:min-h-screen grid-cols-1 md:grid-cols-2">
      <div className="hidden md:block">
        <OnboardPanel />
      </div>
      <div className="py-8 lg:py-20 px-4 sm:px-12 md:px-16 lg:px-24">
        {children}
      </div>
    </div>
  );
}

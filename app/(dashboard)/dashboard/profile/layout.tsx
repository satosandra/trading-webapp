import ProfileMenu from "@/components/dashboard/profile/profile-menu";
import React from "react";

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="p-4 md:p-6 lg:p-8 flex justify-center md:items-center min-h-full">
      <div className="grid max-w-[770px] w-full  md:grid-cols-2">
        <ProfileMenu />
        <div>{children}</div>
      </div>
    </div>
  );
}

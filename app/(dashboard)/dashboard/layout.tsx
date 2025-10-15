import DashboardNav from "@/components/dashboard/dashboard-nav";
import Sidebar from "@/components/dashboard/sidebar";
import React from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex">
      <Sidebar />

      <div className="flex-1">
        <DashboardNav />
        {children}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";
import Header from "./Header";
import BottomNav from "./BottomNav";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isFullScreen = pathname === "/" || pathname?.startsWith("/onboarding");

  const [isCollapsed, setIsCollapsed] = useState(false);

  if (isFullScreen) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex font-sans bg-[#f9fafb] overflow-x-hidden">
      <Sidebar isCollapsed={isCollapsed} toggleSidebar={() => setIsCollapsed(!isCollapsed)} />
      <div
        className={`flex-1 flex flex-col min-h-screen pb-20 md:pb-0 transition-all duration-300 ${
          isCollapsed ? "md:ml-20" : "md:ml-64"
        }`}
      >
        <Header />
        <main className="flex-1 p-4 md:p-8 max-w-6xl mx-auto w-full pb-10">
          {children}
        </main>
      </div>
      <BottomNav />
    </div>
  );
}
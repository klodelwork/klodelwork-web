"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { hasCompletedOnboarding } from "@/lib/onboarding-storage";

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    if (hasCompletedOnboarding()) {
      router.replace("/library");
    } else {
      router.replace("/onboarding");
    }
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f9fafb]">
      <div className="text-center">
        <div className="w-12 h-12 bg-[#FFC107] rounded-full mx-auto mb-4 animate-pulse" />
        <p className="text-slate-500 text-sm">Chargement...</p>
      </div>
    </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { hasCompletedOnboarding } from "@/lib/onboarding-storage";

export default function RootPage() {
  const router = useRouter();
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const fadeOut = setTimeout(() => setFade(true), 1400);
    const redirect = setTimeout(() => {
      if (hasCompletedOnboarding()) router.replace("/library");
      else router.replace("/onboarding");
    }, 1700);
    return () => { clearTimeout(fadeOut); clearTimeout(redirect); };
  }, [router]);

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center bg-white px-6 text-center transition-opacity duration-300 ${
        fade ? "opacity-0" : "opacity-100"
      }`}
    >
      <img
        src="/klodework-logo.png"
        alt="KlodeWork"
        className="w-44 md:w-56 h-auto object-contain select-none"
        draggable={false}
      />

      {/* Slogan complet */}
      <p className="mt-4 text-sm md:text-base text-slate-500 max-w-sm leading-relaxed">
        Créez, vendez et achetez vos livres numériques avec une audience mondiale.
      </p>

      <div className="mt-8 w-6 h-6 border-2 border-[#6C00FF] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}